// import Vitals from "../model/Vitals.js";
// import { analyzeVitalsWithGemini } from "../services/geminiService.js";

// export const createVitals = async (req, res) => {
//   try {
//     const {
//       patientName,
//       age,
//       gender,
//       date,
//       systolic,
//       diastolic,
//       sugarValue,
//       sugarUnit,
//       weightValue,
//       weightUnit,
//       heartRate,
//       tempValue,
//       tempUnit,
//       notes
//     } = req.body;

//     if (!systolic && !diastolic && !sugarValue && !weightValue && !heartRate && !tempValue) {
//       return res.status(400).json({ message: "At least one vital sign is required." });
//     }
  
//       const aiResponse = await analyzeVitalsWithGemini(newVitals);


//     const newVitals = new Vitals({
//       userId: req.user._id, 
//       patientName,
//       age,
//       gender,
//       date: date || Date.now(),
//       bloodPressure: {
//         systolic: systolic || undefined,
//         diastolic: diastolic || undefined,
//       },
//       sugar: {
//         value: sugarValue || undefined,
//         unit: sugarUnit || "mg/dL",
//       },
//       weight: {
//         value: weightValue || undefined,
//         unit: weightUnit || "kg",
//       },
//       heartRate: heartRate || undefined,
//       temperature: {
//         value: tempValue || undefined,
//         unit: tempUnit || "F",
//       },
//       notes,
//       aiSummary: aiResponse,
//       aiRecommendations: aiResponse,
//     });

//     const savedVitals = await newVitals.save();
    
//     res.status(201).json({
//       success: true,
//       message: "Vitals recorded successfully!",
//       data: savedVitals,
//     });

//   } catch (error) {
//     console.error("Vitals Save Error:", error);
//     res.status(500).json({ message: "Internal Server Error", error: error.message });
//   }
// };










import Vitals from "../model/Vitals.js";
import { analyzeVitalsWithGemini } from "../services/geminiService.js";

// Add Vitals 
export const createVitals = async (req, res) => {
  try {
    const {
      patientName,
      age,
      gender,
      date,
      systolic,
      diastolic,
      sugarValue,
      sugarUnit,
      weightValue,
      weightUnit,
      heartRate,
      tempValue,
      tempUnit,
      notes
    } = req.body;

    // At least one vital required
    if (!systolic && !diastolic && !sugarValue && !weightValue && !heartRate && !tempValue) {
      return res.status(400).json({ 
        success: false,
        message: "At least one vital sign is required." 
      });
    }
    
    const newVitals = new Vitals({
      userId: req.user._id,
      patientName,
      age,
      gender,
      date: date || Date.now(),
      bloodPressure: {
        systolic: systolic || undefined,
        diastolic: diastolic || undefined,
      },
      sugar: {
        value: sugarValue || undefined,
        unit: sugarUnit || "mg/dL",
      },
      weight: {
        value: weightValue || undefined,
        unit: weightUnit || "kg",
      },
      heartRate: heartRate || undefined,
      temperature: {
        value: tempValue || undefined,
        unit: tempUnit || "F",
      },
      notes,
    });


    const aiResponse = await analyzeVitalsWithGemini(newVitals);


    newVitals.aiSummary = aiResponse;
    newVitals.aiRecommendations = aiResponse;


    const savedVitals = await newVitals.save();

    res.status(201).json({
      success: true,
      message: "Vitals recorded and analyzed successfully!",
      data: savedVitals,
    });

  } catch (error) {
    console.error("Vitals Save Error:", error.message);

    res.status(500).json({
      success: false,
      message: error.message.includes("quota")
        ? "AI limit reached. Please try again after 1 minute."
        : "Internal Server Error",
      error: error.message,
    });
  }
};


// Get Vitals
export const getVitals = async (req, res) => {
  try {
    
        const userId = req.user._id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated",
      });
    }

    const vitals = await Vitals.find({ userId }).sort({ createdAt: -1 }); 
    
    res.status(200).json({
      success: true,
      message: " Check all Vitals record",
      data: vitals,
    });


  } catch (error) {
     console.error("Vitals Get Error:", error.message);

    res.status(500).json({
      success: false,
      message: error.message.includes("quota")
        ? "AI limit reached. Please try again after 1 minute."
        : "Internal Server Error",
      error: error.message,
    });
  }
}