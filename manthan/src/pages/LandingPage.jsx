import React, { useState, useCallback } from 'react';
import { motion } from "framer-motion";
import { Zap, BookOpen, Scale, Clock, Award, CheckCircle, Brain, Target, DollarSign, Loader2, Gauge, TrendingUp, ShieldCheck } from 'lucide-react';

// --- Global Constants and Utilities ---

const LLM_MODEL = "gemini-2.5-flash-preview-05-20";
// NOTE: Your API Key is currently hardcoded for immediate testing.
// For production, this should be secured.
const apiKey = "AIzaSyA_sNcFFKKl9CncGmKtEpYFEmQ6lfT04m4"; 

/**
 * Utility function to handle API calls with exponential backoff.
 */
const exponentialBackoffFetch = async (url, options, maxRetries = 5, initialDelay = 1000) => {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const response = await fetch(url, options);
      if (response.ok) {
        return response;
      }

      // Handle specific status codes that might warrant a retry
      if (response.status === 429 || response.status >= 500) {
        throw new Error(`Server error: ${response.status}`);
      }

      // If non-retryable error (e.g., 400 Bad Request), throw immediately
      const errorData = await response.json();
      console.error("API Non-Retryable Error:", errorData);
      throw new Error(`API error: ${response.status} - ${errorData.error?.message || response.statusText}`);

    } catch (error) {
      if (attempt < maxRetries - 1) {
        const delay = initialDelay * Math.pow(2, attempt);
        console.warn(`Attempt ${attempt + 1} failed. Retrying in ${delay / 1000}s...`);
        await new Promise(resolve => setTimeout(resolve, delay));
      } else {
        throw new Error(`API call failed after ${maxRetries} attempts: ${error.message}`);
      }
    }
  }
};


// --- Configuration and Data ---
const featuresData = [
  {
    icon: BookOpen,
    title: "Semantic Novelty Assessment",
    description: "Utilizes advanced NLP to benchmark proposals against all past and ongoing CIL/MoC projects, ensuring zero duplication and high originality.",
    delay: 0.2
  },
  {
    icon: Scale,
    title: "Financial Compliance & Viability",
    description: "Automated verification of budgets against S&T funding guidelines, checking overhead caps, co-funding requirements, and financial feasibility.",
    delay: 0.4
  },
  {
    icon: Zap,
    title: "Technical Alignment Scoring",
    description: "Quantifiably measures proposal relevance against CIL's strategic Thrust Areas (Safety, Waste-to-Wealth, Clean Coal Tech) for objective prioritization.",
    delay: 0.6
  },
];

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100
    }
  }
};

// --- New Component 1: Header (Sticky Navigation) ---
const Header = () => (
  <motion.header 
    className="sticky top-0 z-10 bg-white/95 dark:bg-gray-950/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800 shadow-md"
    initial={{ y: -100 }}
    animate={{ y: 0 }}
    transition={{ type: "spring", stiffness: 120 }}
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
      <div className="flex items-center space-x-2">
        <Brain className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
        <span className="text-xl font-bold text-gray-900 dark:text-white">NaCCER AI Review</span>
      </div>
      <nav className="hidden md:flex space-x-8">
        {['Features', 'Dashboard', 'Analyzer'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition duration-150"
          >
            {item}
          </a>
        ))}
      </nav>
    </div>
  </motion.header>
);

// --- Sub-Component 2: Hero Section (The former HeroSection) ---
const HeroSection = () => (
  <section id="hero" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
    <motion.div
      className="max-w-7xl mx-auto text-center"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.h1 
        className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white mb-4 leading-tight"
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        Intelligent R&D Proposal <span className="text-indigo-600 dark:text-indigo-400">Auto-Evaluation</span>
      </motion.h1>
      <motion.p 
        className="mt-6 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        Streamline NaCCER's review process with **AI/ML**, eliminating manual bias, ensuring compliance, and accelerating funding decisions for critical coal sector innovation.
      </motion.p>
      
      <motion.div 
        className="mt-10 flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.button 
          className="px-8 py-3 text-lg font-medium text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 transition duration-300 shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50"
          variants={itemVariants}
        >
          Start Evaluation Demo
        </motion.button>
        <motion.button 
          className="px-8 py-3 text-lg font-medium text-indigo-600 bg-white border border-indigo-600 rounded-xl hover:bg-indigo-50 transition duration-300 shadow-md hover:shadow-lg dark:bg-gray-800 dark:text-indigo-400 dark:hover:bg-gray-700"
          variants={itemVariants}
        >
          View Technical Specification
        </motion.button>
      </motion.div>
      
      <motion.div 
        className="mt-12 flex justify-center space-x-8 text-gray-500 dark:text-gray-400"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.5 }}
      >
        <div className="flex items-center space-x-2">
          <Clock className="w-5 h-5 text-indigo-500" />
          <span className="font-medium">95% Time Reduction</span>
        </div>
        <div className="flex items-center space-x-2">
          <Award className="w-5 h-5 text-indigo-500" />
          <span className="font-medium">Minimized Subjectivity</span>
        </div>
        <div className="flex items-center space-x-2">
          <CheckCircle className="w-5 h-5 text-indigo-500" />
          <span className="font-medium">Full Compliance Audit</span>
        </div>
      </motion.div>
    </motion.div>
  </section>
);

// --- Sub-Component 3: Features Section (The former FeaturesSection) ---
const FeaturesSection = () => (
  <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-950">
    <div className="max-w-7xl mx-auto">
      <motion.h2 
        className="text-4xl font-extrabold text-center text-gray-900 dark:text-white mb-16"
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
      >
        Three Pillars of Automated Evaluation
      </motion.h2>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        {featuresData.map((feature) => (
          <motion.div
            key={feature.title}
            className="p-8 bg-gray-50 dark:bg-gray-800 rounded-2xl shadow-xl border-t-4 border-indigo-500 transform hover:scale-[1.02] transition duration-300"
            variants={itemVariants}
            transition={{ delay: feature.delay, duration: 0.5 }}
          >
            <feature.icon className="w-12 h-12 text-indigo-600 dark:text-indigo-400 mb-6" />
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              {feature.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

// --- New Component 4: Mock Metrics Dashboard ---
const DashboardSection = () => {
  const metrics = [
    { name: "AI Composite Score", value: "85/100", icon: Gauge, color: "text-indigo-500", detail: "Weighted score combining all evaluation factors." },
    { name: "Novelty Index", value: "9.2/10", icon: TrendingUp, color: "text-green-500", detail: "Semantic comparison against 500+ past projects." },
    { name: "Compliance Status", value: "PASS (Minor Flags)", icon: ShieldCheck, color: "text-yellow-500", detail: "Automated audit passed critical financial rules." },
    { name: "Alignment to MoC Thrust", value: "4.5/5", icon: Target, color: "text-red-500", detail: "Strong relevance to Clean Coal Tech and Safety." },
  ];

  const MetricCard = ({ name, value, icon: Icon, color, detail, delay }) => (
    <motion.div
      className="p-6 bg-white dark:bg-gray-700 rounded-xl shadow-lg border border-gray-100 dark:border-gray-600"
      initial={{ scale: 0.9, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true, amount: 0.5 }}
    >
      <div className="flex items-center space-x-4">
        <Icon className={`w-8 h-8 ${color}`} />
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{name}</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
        </div>
      </div>
      <p className="mt-4 text-sm text-gray-500 dark:text-gray-400 border-t pt-3 mt-3 border-gray-100 dark:border-gray-600">
        {detail}
      </p>
    </motion.div>
  );

  return (
    <section id="dashboard" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          className="text-4xl font-extrabold text-center text-gray-900 dark:text-white mb-16"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          AI Metrics Dashboard (Simulated)
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, index) => (
            <MetricCard 
              key={metric.name}
              {...metric}
              delay={0.1 * index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Sub-Component 5: AI Proposal Analyzer (Gemini API Integration) ---
const AIProposalAnalyzer = () => {
  const [proposalAbstract, setProposalAbstract] = useState('');
  const [llmResult, setLlmResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const makeLlmCall = useCallback(async (userQuery, systemPrompt, useSearch = false) => {
    if (!proposalAbstract.trim()) {
      setError("Please paste a proposal abstract to analyze.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setLlmResult(null);

    const fullQuery = `Analyze the following R&D Proposal Abstract:\n\n--- ABSTRACT ---\n${proposalAbstract}\n\n--- INSTRUCTIONS ---\n${userQuery}`;

    const payload = {
      contents: [{ parts: [{ text: fullQuery }] }],
      systemInstruction: { parts: [{ text: systemPrompt }] },
      tools: useSearch ? [{ "google_search": {} }] : undefined,
    };

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${LLM_MODEL}:generateContent?key=${apiKey}`;

    try {
      const response = await exponentialBackoffFetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      const result = await response.json();
      const text = result.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!text) {
        throw new Error("Received an empty response from the AI model.");
      }

      setLlmResult(text);
    } catch (err) {
      console.error("LLM API Error:", err);
      setError(`AI Analysis Failed: ${err.message}. Please try again.`);
    } finally {
      setIsLoading(false);
    }
  }, [proposalAbstract]);

  const handleAnalyzeThrust = () => {
    const systemPrompt = `You are the AI Semantic Novelty Assessor for NaCCER. Your role is to critically analyze R&D proposals for alignment with CIL's strategic thrust areas (e.g., Underground Mining, Clean Coal Tech, Safety, Waste to Wealth) and evaluate the clarity of the proposed solution. 
    Output a detailed, formatted summary consisting of two sections:
    1. **TECHNICAL ALIGNMENT (SCORE 1-5):** Give a numerical score (1-5, where 5 is excellent) based on technical focus and novelty potential, followed by a brief, three-sentence justification.
    2. **KEY TERMS & THRUST AREA:** List 3 key technical terms and identify the primary CIL Thrust Area the proposal addresses.`;
    
    makeLlmCall("Provide the technical alignment score, justification, and key terms as requested in the system prompt.", systemPrompt, false);
  };

  const handleGenerateComplianceQ = () => {
    const systemPrompt = `You are the AI Financial Compliance Assistant. Your task is to read the R&D proposal abstract provided by the user and **generate ONE pointed, critical question** that a human NaCCER reviewer should immediately investigate regarding the proposal's financial compliance or feasibility, based on standard S&T guidelines (e.g., manpower cost, equipment need, overhead limits, co-funding). 
    The output must be only the question, formatted as a single, bolded line.`;
    
    makeLlmCall("Generate one critical financial compliance investigation question based on this abstract.", systemPrompt, false);
  };
  
  return (
    <section id="analyzer" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-950">
      <div className="max-w-4xl mx-auto p-8 rounded-2xl shadow-2xl bg-gray-50 dark:bg-gray-800 border border-indigo-200 dark:border-indigo-700">
        <motion.h2 
          className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4 flex items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Brain className="w-8 h-8 text-indigo-600 mr-3" />
          <span className="text-indigo-600">AI Proposal Pre-Screener</span>: Instant Review
        </motion.h2>
        <p className="text-gray-600 dark:text-gray-300 mb-8">Paste the R&D proposal abstract or executive summary below to get an instant, objective LLM-powered assessment.</p>
        
        <textarea
          className="w-full p-4 border border-gray-300 rounded-lg text-gray-900 dark:text-white bg-white dark:bg-gray-700 focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 resize-y min-h-40"
          placeholder="Paste full proposal abstract here (e.g., 'This project proposes a novel deep learning framework for real-time methane gas detection in underground mines, requiring a budget of ₹50 Lakh for GPU cluster and 2 full-time researchers...')"
          value={proposalAbstract}
          onChange={(e) => {
            setProposalAbstract(e.target.value);
            setError(null);
            setLlmResult(null);
          }}
        />

        <div className="mt-6 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <motion.button 
            onClick={handleAnalyzeThrust}
            disabled={isLoading || !proposalAbstract.trim()}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 px-6 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 disabled:bg-gray-400 transition duration-300 shadow-md flex items-center justify-center"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Target className="w-5 h-5 mr-2" />}
            ✨ Novelty & Clarity Analysis
          </motion.button>
          
          <motion.button 
            onClick={handleGenerateComplianceQ}
            disabled={isLoading || !proposalAbstract.trim()}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 px-6 py-3 bg-yellow-600 text-white font-semibold rounded-xl hover:bg-yellow-700 disabled:bg-gray-400 transition duration-300 shadow-md flex items-center justify-center"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <DollarSign className="w-5 h-5 mr-2" />}
            ✨ Financial Compliance Query
          </motion.button>
        </div>
        
        {(llmResult || error) && (
          <motion.div
            className={`mt-8 p-6 rounded-xl border-l-4 ${error ? 'border-red-500 bg-red-50 dark:bg-red-900' : 'border-indigo-500 bg-indigo-50 dark:bg-gray-700'}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h3 className={`text-xl font-bold mb-3 ${error ? 'text-red-700 dark:text-red-300' : 'text-indigo-700 dark:text-indigo-400'}`}>
              {error ? 'Analysis Error' : 'AI Analysis Result'}
            </h3>
            <div 
              className={`prose max-w-none dark:text-gray-200 ${error ? 'text-red-600 dark:text-red-200' : 'text-gray-700'}`}
              dangerouslySetInnerHTML={{ __html: llmResult || error }} 
            />
          </motion.div>
        )}

        {isLoading && (
          <motion.div
            className="mt-8 p-6 bg-indigo-100 dark:bg-indigo-900/50 rounded-xl flex items-center justify-center space-x-3 border border-indigo-300 dark:border-indigo-600 shadow-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Loader2 className="w-8 h-8 text-indigo-700 dark:text-indigo-300 animate-spin" />
            <span className="text-lg font-bold text-indigo-700 dark:text-indigo-300">Analyzing proposal... Please wait.</span>
          </motion.div>
        )}
      </div>
    </section>
  );
};


// --- Main App Component (Replacing the user's LandingPage) ---
const App = () => {
  return (
    <div className="min-h-screen font-sans bg-white dark:bg-gray-950">
      <Header />
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ duration: 0.5 }}
      >
        <HeroSection />
        <FeaturesSection />
        <DashboardSection />
        <AIProposalAnalyzer />
      </motion.div>
    </div>
  );
}

export default App;
