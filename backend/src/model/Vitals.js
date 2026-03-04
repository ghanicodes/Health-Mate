import mongoose from "mongoose";

const vitalsSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // Patient Info
    patientName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    age: {
      type: Number,
      required: true,
      min: 0,
      max: 120,
    },

    gender: {
      type: String,
      enum: ["male", "female", "other"],
      lowercase: true,
    },

    //  Date of Reading
    date: {
      type: Date,
      required: true,
      default: Date.now,
    },

    // Blood Pressure (Better Structured)
    bloodPressure: {
      systolic: {
        type: Number,
        min: 50,
        max: 250,
      },
      diastolic: {
        type: Number,
        min: 30,
        max: 150,
      },
    },

    // Sugar Level
    sugar: {
      value: {
        type: Number,
        min: 0,
      },
      unit: {
        type: String,
        default: "mg/dL",
      },
    },

    // Weight
    weight: {
      value: {
        type: Number,
        min: 0,
      },
      unit: {
        type: String,
        default: "kg",
      },
    },

    // Heart Rate
    heartRate: {
      type: Number,
      min: 0,
    },

    // 🌡 Temperature
    temperature: {
      value: Number,
      unit: {
        type: String,
        default: "F",
      },
    },

    // Extra Notes
    notes: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    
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


vitalsSchema.index({ userId: 1, date: -1 });

export default mongoose.model("Vitals", vitalsSchema);