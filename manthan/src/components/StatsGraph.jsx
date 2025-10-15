import React, { useState, useCallback } from 'react';
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid } from "recharts";
import { Brain, TrendingUp, Loader2 } from 'lucide-react';
import Spline from "@splinetool/react-spline";

// NOTE: Using the API key provided previously. Please secure this key 
// if you move this component to a production environment.
const LLM_MODEL = "gemini-2.5-flash-preview-05-20";
const apiKey = "AIzaSyA_sNcFFKKl9CncGmKtEpYFEmQ6lfT04m4"; 

// --- Richer Mock Data for Analysis ---
const initialData = [
  { month: "Jan", proposals: 30, approved: 12 },
  { month: "Feb", proposals: 50, approved: 18 },
  { month: "Mar", proposals: 80, approved: 35 },
  { month: "Apr", proposals: 75, approved: 30 },
  { month: "May", proposals: 90, approved: 42 },
  { month: "Jun", proposals: 110, approved: 55 },
];

/**
 * Utility function to handle API calls with exponential backoff. (Copied for component independence)
 */
const exponentialBackoffFetch = async (url, options, maxRetries = 5, initialDelay = 1000) => {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const response = await fetch(url, options);
      if (response.ok) {
        return response;
      }
      if (response.status === 429 || response.status >= 500) {
        throw new Error(`Server error: ${response.status}`);
      }
      const errorData = await response.json();
      throw new Error(`API error: ${response.status} - ${errorData.error?.message || response.statusText}`);

    } catch (error) {
      if (attempt < maxRetries - 1) {
        const delay = initialDelay * Math.pow(2, attempt);
        await new Promise(resolve => setTimeout(resolve, delay));
      } else {
        throw new Error(`API call failed after ${maxRetries} attempts: ${error.message}`);
      }
    }
  }
};


/**
 * Custom Tooltip Component for better aesthetics.
 */
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-3 bg-gray-800/90 text-white rounded-lg shadow-xl border border-indigo-500">
        <p className="font-bold text-sm mb-1">{`Month: ${label}`}</p>
        {payload.map((item, index) => (
            <p key={index} style={{ color: item.color }} className="text-xs">
                {`${item.name}: ${item.value}`}
            </p>
        ))}
        <p className="text-xs text-gray-400 mt-1">Click 'Get AI Insight' for strategic analysis.</p>
      </div>
    );
  }
  return null;
};


export default function StatsGraph() {
  const [llmResult, setLlmResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerateInsight = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setLlmResult(null);

    const dataString = JSON.stringify(initialData, null, 2);
    
    const systemPrompt = `You are a strategic R&D Portfolio Analyst. Your task is to analyze the provided monthly submission and approval data to identify key trends, specifically focusing on the increasing submission volume versus the current approval capacity. Based on this, provide a concise **Executive Trend Summary** and one **Strategic Resource Recommendation** for NaCCER.`;
    
    const query = `Analyze the following R&D submission data and provide an Executive Trend Summary and a Strategic Resource Recommendation:\n\n--- DATA ---\n${dataString}`;
    
    const payload = {
        contents: [{ parts: [{ text: query }] }],
        systemInstruction: { parts: [{ text: systemPrompt }] },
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
        setError(`AI Analysis Failed: ${err.message}. Please check your API key.`);
    } finally {
        setIsLoading(false);
    }
  }, []);


  return (
    <motion.div 
        className="max-w-4xl mx-auto p-6 bg-gray-50 dark:bg-gray-800 rounded-xl shadow-2xl border border-indigo-300 dark:border-indigo-600"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
    >
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
            <TrendingUp className="w-6 h-6 text-indigo-600 mr-2" />
            R&D Proposal Submission Trends
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
            Monthly volume of R&D proposals received vs. those officially approved.
        </p>

        {/* --- Chart Area --- */}
        <div className="w-full h-80 bg-white dark:bg-gray-900 p-4 rounded-lg shadow-inner">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={initialData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="month" stroke="#9ca3af" className="text-xs" />
                    <YAxis stroke="#9ca3af" className="text-xs" />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    
                    {/* Total Proposals (Primary Trend) */}
                    <Line 
                        type="monotone" 
                        dataKey="proposals" 
                        name="Total Submissions"
                        stroke="#2563EB" 
                        strokeWidth={3} 
                        dot={{ r: 5, fill: '#2563EB' }}
                        activeDot={{ r: 8 }}
                    />
                    
                    {/* Approved Proposals (Secondary Trend / Capacity Strain) */}
                    <Line 
                        type="monotone" 
                        dataKey="approved" 
                        name="Approved Projects"
                        stroke="#059669" 
                        strokeWidth={2} 
                        dot={{ r: 4, fill: '#059669' }}
                        strokeDasharray="5 5"
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
        <div className="w-full h-[500px] rounded-2xl overflow-hidden mb-16 shadow-2xl border border-indigo-300">
          <Spline scene="https://prod.spline.design/GLppA6onwN7gQhEs/scene.splinecode" />
        </div>


        {/* --- AI Insight Feature --- */}
        <motion.button 
            onClick={handleGenerateInsight}
            disabled={isLoading}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="w-full mt-6 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 disabled:bg-gray-400 transition duration-300 shadow-md flex items-center justify-center"
        >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Brain className="w-5 h-5 mr-2" />}
            {isLoading ? "Generating Strategic Analysis..." : "Get AI Trend Insight and Resource Recommendation"}
        </motion.button>
        
        {/* Result/Error Display */}
        {(llmResult || error) && (
          <motion.div
            className={`mt-6 p-4 rounded-xl border-l-4 ${error ? 'border-red-500 bg-red-50 dark:bg-red-900' : 'border-green-500 bg-green-50 dark:bg-gray-700'}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h3 className={`text-lg font-bold mb-2 ${error ? 'text-red-700 dark:text-red-300' : 'text-green-700 dark:text-green-400'}`}>
              {error ? 'Analysis Error' : 'AI Strategic Insight'}
            </h3>
            <div 
              className={`prose max-w-none dark:text-gray-200 ${error ? 'text-red-600 dark:text-red-200' : 'text-gray-700'}`}
              dangerouslySetInnerHTML={{ __html: llmResult || error }} 
            />
          </motion.div>
        )}
    </motion.div>
  );
}
