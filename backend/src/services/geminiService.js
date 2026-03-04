import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMENI_API_KEY);

// export const analyzeReportWithGemini = async (fileBuffer, mimeType) => {
//   try {
//     const model = genAI.getGenerativeModel({
//       model: "gemini-2.5-flash", 
//       systemInstruction: "You are a professional medical lab analyst. Use a helpful, professional tone."
//     });

//     const fileData = {
//       inlineData: {
//         data: fileBuffer.toString("base64"),
//         mimeType: mimeType,
//       },
//     };

//     const prompt = `
//       Task: Analyze this medical report image/file.
      
//       Provide the following in a professional format:
//       1. **English Summary:** A high-level overview of the health status.
//       2. **Roman Urdu Explanation:** Explain the results in simple Roman Urdu (e.g., 'Aapka cholesterol thora barha hua hai').
//       3. **Abnormal Values Table:** List parameters that are high or low. 
//          - Format: | Parameter | Value | Reference Range |
//       4. **Doctor Consultation:** 3 specific questions to ask a doctor based on these results.
//       5. **Lifestyle Advice:** Dietary and exercise suggestions.
//       6. **Safety Note:** Standard medical disclaimer.
//     `;

//     const result = await model.generateContent([prompt, fileData]);
//     return result.response.text();

//   } catch (error) {
//     if (error.status === 429) {
//         throw new Error("Gemini quota exceeded. Please wait a minute before trying again.");
//     }
//     console.error("Gemini Error:", error);
//     throw error;
//   }
// };


export const analyzeReportWithGemini = async (fileBuffer, mimeType) => {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash", // Updated to stable version
      systemInstruction: "You are a professional medical lab analyst. Keep explanations strictly concise, brief, and easy to understand. Avoid long paragraphs."
    });

    const fileData = {
      inlineData: {
        data: fileBuffer.toString("base64"),
        mimeType: mimeType,
      },
    };

    const prompt = `
      Task: Analyze this medical report.
      
      IMPORTANT: Keep the English Summary and Roman Urdu Explanation very short (maximum 2 sentences each). 

      Provide the response in this structured format:
      1. **English Summary:** (Concise overview, max 2 sentences)
      2. **Roman Urdu Explanation:** (Simple summary, max 2 sentences)
      3. **Abnormal Values Table:** | Parameter | Value | Reference Range |
      4. **Doctor Consultation:** (3 short questions)
      5. **Lifestyle Advice:** (1 Diet tip + 1 Exercise tip)
      6. **Safety Note:** (Short 1-liner disclaimer)
    `;

    const result = await model.generateContent([prompt, fileData]);
    return result.response.text();

  } catch (error) {
    if (error.status === 429) {
        throw new Error("Gemini quota exceeded. Please wait a minute before trying again.");
    }
    console.error("Gemini Error:", error);
    throw error;
  }
};









// Vitals analysis - Updated for Concise Responses
export const analyzeVitalsWithGemini = async (vitalsData) => {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash", // Note: Ensure version is correct (1.5 is standard stable)
      systemInstruction:
        "You are a professional clinical health assistant. Provide safe, practical medical guidance. Keep explanations strictly concise and brief. Avoid long paragraphs. Never diagnose diseases."
    });

    const prompt = `
Task: Analyze the following patient vitals. 

IMPORTANT: Keep the English Summary and Roman Urdu Explanation very short (maximum 2 sentences each). Use bullet points for other sections.

Provide response in this structured format:

1. **English Summary**: (Concise, max 2 sentences)
2. **Roman Urdu Explanation**: (Short, max 2 sentences)
3. **Risk Level**: (Low / Moderate / High)
4. **Key Concerns**: (Max 3 bullet points)
5. **Health Tips**: (1 diet tip + 1 exercise tip)
6. **When To See A Doctor**: (1 clear condition)
7. **Safety Disclaimer**: (Short 1-liner)

Patient Details:
Name: ${vitalsData.patientName} | Age: ${vitalsData.age} | Gender: ${vitalsData.gender}

Vitals Data:
- BP: ${vitalsData.bloodPressure?.systolic || "N/A"}/${vitalsData.bloodPressure?.diastolic || "N/A"}
- Sugar: ${vitalsData.sugar?.value || "N/A"}
- Heart Rate: ${vitalsData.heartRate || "N/A"}
- Temp: ${vitalsData.temperature?.value || "N/A"}
- Notes: ${vitalsData.notes || "None"}

Language Style: Simple, non-medical, and very brief.
`;

    const result = await model.generateContent(prompt);
    return result.response.text();

  } catch (error) {
    if (error.status === 429) {
      throw new Error("Gemini quota exceeded. Please wait a minute.");
    }
    console.error("Vitals Gemini Error:", error);
    throw error;
  }
};