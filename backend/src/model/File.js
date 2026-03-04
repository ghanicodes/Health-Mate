import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    fileUrl: {
      type: String,
      required: true,
    },

    fileType: {
      type: String,
    },

    patientName: {
      type: String,
      required: true,
      minLength: [3, "Name must be at least 3 characters"],
      maxLength: [50, "Name cannot exceed 50 characters"],
      trim: true,
      lowercase: true,
    },

    age: {
      type: Number,
      required: true,
      min: [0, "Age cannot be negative"],
      max: [120, "Age seems invalid"],

    },

    gender: {
      type: String,
      required: true,
       enum: {
        values: ["male", "female"],
        message: "Gender must be male or female",
      },
       lowercase: true,
      trim: true
    }, 
     
    dob: {
      type: Date,
      required: true,
      validate: {
        validator: function (value) {
          return value < new Date(); 
        },
        message: "Date of birth cannot be in the future",
      },
    },

    // Future AI Analysis Data (Best Practice Add Kar Diya)
    aiSummary: {
      type: String,
      default: "",
      trim: true,
    },

    aiRecommendations: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

const File = mongoose.model("File", fileSchema);

export default File;