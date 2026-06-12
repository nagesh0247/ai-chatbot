const { GoogleGenerativeAI } = require('@google/generative-ai');

// In-memory student career guidance database for robust fallback (Demo Mode)
const CAREER_DATABASE = {
  software: {
    title: "Software Engineering & Computer Science",
    content: `A career in **Software Engineering** or **Computer Science** is one of the fastest-growing and highest-paying paths globally.

### 🎓 Educational Pathway
* **University Degree**: Bachelor's in Computer Science, Software Engineering, or Information Technology.
* **Self-Study / Bootcamps**: Platforms like freeCodeCamp, Coursera, or Udemy are excellent for practical coding projects.

### 🛠️ Core Skills Required
1. **Programming**: JavaScript/TypeScript, Python, Java, or C++.
2. **Logic & Data Structures**: Analytical problem-solving and algorithms.
3. **Development Tools**: Version control (Git/GitHub), Databases (SQL/NoSQL), and API architecture.

### 📈 Job Outlook & Salaries
* **Job Growth**: Projected to grow by **25%** over the next decade.
* **Median Salary**: $110,000 - $140,000/year (US average).`
  },
  biology: {
    title: "Biology, Healthcare & Medicine",
    content: `Healthcare, Biotechnology, and Medical fields offer highly stable, rewarding careers dedicated to human health and research.

### 🩺 Key Career Options
1. **Physician / Surgeon**: Requires medical school (MD/DO) and residency training.
2. **Biomedical Engineer**: Designs medical devices, artificial organs, and diagnostic equipment.
3. **Bioinformatics Specialist**: Analyzes large biological datasets (like DNA sequencing) using Python and SQL.

### 🎓 Educational Pathway
* **Undergraduate**: Major in Biology, Chemistry, or Biochemistry (Pre-Med track).
* **Post-Graduation**: Medical School, Master's, or PhD programs depending on the specialization.`
  },
  react: {
    title: "Explain React Hooks",
    content: `**React Hooks** are built-in functions introduced in React 16.8 that allow you to use state and lifecycle methods inside functional components without writing a class.

### 🔑 Core Hooks to Learn
* **\`useState\`**: Adds state properties to a functional component.
  \`\`\`javascript
  const [count, setCount] = useState(0);
  \`\`\`
* **\`useEffect\`**: Handles side effects (e.g., data fetching, subscriptions, DOM manipulation).
  \`\`\`javascript
  useEffect(() => {
    fetchUserData();
  }, []); // Empty dependency array runs once on mount
  \`\`\`
* **\`useContext\`**: Easily subscribes to React context to share data globally.

### 💡 Why use Hooks?
* **Clean Code**: Reduces boilerplate compared to class components.
* **Reusability**: Stateful logic can be extracted and shared via Custom Hooks.
* **Maintainability**: Makes test suites easier to compile and run.`
  },
  node: {
    title: "Write a Node.js API",
    content: `Building RESTful APIs with **Node.js** and **Express.js** is straightforward. Here is a production-ready template:

\`\`\`javascript
const express = require('express');
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: "OK", database: "Connected", ai: "Ready" });
});

// GET query endpoint
app.get('/api/greet', (req, res) => {
  res.status(200).json({ success: true, message: "Welcome to the API!" });
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(\`Server is running on port \${PORT}\`);
});
\`\`\`

### 🚀 Next Steps
1. Add validation using middleware (e.g., Joi or express-validator).
2. Connect to a database (MongoDB using Mongoose or PostgreSQL using pg/Sequelize).`
  },
  interview: {
    title: "Generate Interview Questions",
    content: `Here are typical questions you will encounter during student tech internships or entry-level job interviews:

### 🤝 Behavioral Questions
1. *"Tell me about a time you ran into a technical obstacle in a school project and how you solved it."*
2. *"How do you prioritize your time when handling multiple deadlines or academic workloads?"*

### 💻 Technical Questions
1. **React**: *"What is the Virtual DOM, and how does React's reconciliation algorithm work?"*
2. **Node.js**: *"What is the Event Loop in Node, and how does it handle non-blocking asynchronous operations?"*
3. **Databases**: *"What is the difference between SQL and NoSQL databases? When should you choose MongoDB over PostgreSQL?"*`
  },
  aggregation: {
    title: "Explain MongoDB Aggregation",
    content: `**MongoDB Aggregation** is a pipeline-based framework used for processing and analyzing documents. It processes data sequentially in stages, similar to a physical assembly line.

### ⛓️ Major Pipeline Stages
1. **\`$match\`**: Filters documents to pass only matching ones (like SQL \`WHERE\`).
2. **\`$group\`**: Groups documents by a specific key and runs accumulations (like SQL \`GROUP BY\` and \`SUM\`).
3. **\`$sort\`**: Sorts documents in ascending or descending order.
4. **\`$project\`**: Reshapes documents, including, excluding, or renaming fields.

### 📝 Code Example
\`\`\`javascript
const UserStats = await Chat.aggregate([
  // Step 1: Filter to user questions only
  { $match: { role: 'user' } },
  // Step 2: Group by message content and count occurrences
  { $group: { _id: '$message', count: { $sum: 1 } } },
  // Step 3: Sort by count descending
  { $sort: { count: -1 } }
]);
\`\`\`
This aggregation counts how many times users have asked duplicate questions, sorted by popularity.`
  }
};

/**
 * Main AI Generation service function
 * @param {string} userMessage - User query text
 * @param {Array} chatHistory - Previous chat history from MongoDB
 * @returns {Promise<string>} Generative response
 */
const getAIResponse = async (userMessage, chatHistory = []) => {
  const query = userMessage.toLowerCase().trim();

  // Try to call Gemini API if key is present
  if (process.env.GEMINI_API_KEY) {
    try {
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
      
      // Use model: gemini-3.5-flash
      const model = genAI.getGenerativeModel({
        model: 'gemini-3.5-flash',
        systemInstruction: 'You are an expert Student Career Counselor and Advisor. Help students discover careers, choose college majors, learn salaries, and educational steps. Support markdown formatting.',
      });

      // Format previous messages
      const formattedHistory = chatHistory.map((chat) => ({
        role: chat.role === 'model' ? 'model' : 'user',
        parts: [{ text: chat.message }],
      }));

      const chatSession = model.startChat({
        history: formattedHistory,
      });

      const result = await chatSession.sendMessage(userMessage);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Gemini API call failed, falling back to local guidance engine. Error:', error.message);
    }
  }

  // FALLBACK MOCK CARRIER ADVISOR (when API key is missing, rate-limited, or invalid)
  console.log(`[Service] Processing user query "${userMessage}" in local Career Advisor mode.`);

  // Find matching keyword category
  let matchedContent = '';
  if (query.includes('react') || query.includes('hook')) {
    matchedContent = CAREER_DATABASE.react.content;
  } else if (query.includes('node') || query.includes('api') || query.includes('express')) {
    matchedContent = CAREER_DATABASE.node.content;
  } else if (query.includes('interview') || query.includes('question')) {
    matchedContent = CAREER_DATABASE.interview.content;
  } else if (query.includes('aggregation') || query.includes('mongodb') || query.includes('aggregate')) {
    matchedContent = CAREER_DATABASE.aggregation.content;
  } else if (query.includes('math') || query.includes('tech') || query.includes('software') || query.includes('computer')) {
    matchedContent = CAREER_DATABASE.software.content;
  } else if (query.includes('biolog') || query.includes('medicine') || query.includes('health') || query.includes('doctor')) {
    matchedContent = CAREER_DATABASE.biology.content;
  } else {
    matchedContent = `Choosing a career path is an exciting journey! Identifying your interests (such as technical design, biology, science, writing, or statistics) is the first step.

### 📌 Quick Career Resources
* **Technology**: Software Engineering, Data Analysis, and Cybersecurity.
* **Healthcare**: Medicine, Nursing, and Bioinformatics.
* **Business**: Marketing Analytics, Product Management, and Finance.

*Please try asking one of the suggested prompts (e.g. "Explain React Hooks" or "How do I become a software engineer?") to explore structured career data.*`;
  }

  const demoNotice = `> ⚠️ **Demo Mode Active**
> *The configured Gemini API key is invalid, missing, or unauthorized. Using local Student Career database.*
> *To enable live Gemini AI, add a valid **GEMINI_API_KEY** starting with \`AIza\` to your backend \`.env\` file.*

`;

  return `${demoNotice}${matchedContent}`;
};

module.exports = {
  getAIResponse,
};
