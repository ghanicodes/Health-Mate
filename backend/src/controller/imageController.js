import cloudinary from "../config/cloudinary.js";
import File from "../model/File.js";
import { analyzeReportWithGemini } from "../services/geminiService.js";

// Upload & Analyze File
const uploadFile = async (req, res) => {
  try {

    if (!req.file) {
      return res.status(400).json({ success: false, message: "File required" });
    }

    const userId = req.user?.id;
    const { patientName, age, gender, dob } = req.body;

    const aiSummary = await analyzeReportWithGemini(req.file.buffer, req.file.mimetype);

    //  Cloudinary Upload Stream
    const uploadStream = cloudinary.uploader.upload_stream(
      { 
        resource_type: "auto",
        folder: "medical_reports" 
      },
      async (error, result) => {
        if (error) {
          return res.status(500).json({ 
            success: false, 
            message: "Cloudinary Upload Error: " + error.message 
          });
        }

        try {
          // Database Save 
          const newFile = await File.create({
            userId,
            fileUrl: result.secure_url,
            fileType: result.resource_type,
            patientName,
            age,
            gender: gender?.toLowerCase(),
            dob,
            aiSummary: aiSummary,
          });

          return res.status(201).json({
            success: true,
            message: "Report uploaded and analyzed successfully!",
            data: newFile
          });

        } catch (dbError) {
          if (dbError.name === "ValidationError") {
            return res.status(400).json({
              success: false,
              message: "Validation failed",
              errors: dbError.errors,
            });
          }
          return res.status(500).json({
            success: false,
            message: "Database Save Error: " + dbError.message,
          });
        }
      }
    );

    uploadStream.end(req.file.buffer);

  } catch (error) {
    console.error("Controller Error:", error.message);
    return res.status(500).json({
      success: false,
      message: error.message.includes("quota") 
        ? "AI limit reached. Please try again after 1 minute." 
        : "Server Error: " + error.message,
    });
  }
};

// Get User Files
const getUserFiles = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: "User not authenticated" });
    }

    // Sirf files list nahi, latest reports pehle dikhayen
    const files = await File.find({ userId }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: files.length,
      files,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export { uploadFile, getUserFiles };