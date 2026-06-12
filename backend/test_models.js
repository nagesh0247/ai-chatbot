require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

if (!process.env.GEMINI_API_KEY) {
  console.error("ERROR: GEMINI_API_KEY is missing in your .env file!");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function run() {
  const models = [
    'gemini-1.5-flash',
    'gemini-1.5-flash-latest',
    'gemini-1.5-pro',
    'gemini-pro'
  ];

  console.log("Starting model compatibility tests...");
  
  for (const modelName of models) {
    try {
      console.log(`Testing model "${modelName}"...`);
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent("Say 'hello' in one word.");
      console.log(`✅ SUCCESS for ${modelName}: "${result.response.text().trim()}"`);
    } catch (err) {
      console.error(`❌ FAILED for ${modelName}: ${err.message}\n`);
    }
  }
}

run();
