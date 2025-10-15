import React, { useState, useCallback } from 'react';
import { motion } from "framer-motion";
import { Brain, CheckCircle, XCircle, TrendingUp, Target, DollarSign, Loader2, ClipboardList, ShieldCheck } from 'lucide-react';
import Spline from "@splinetool/react-spline";

// NOTE: Using the API key provided previously. Please secure this key 
// if you move this component to a production environment.
const LLM_MODEL = "gemini-2.5-flash-preview-05-20";
const apiKey = "AIzaSyA_sNcFFKKl9CncGmKtEpYFEmQ6lfT04m4"; 

// --- Mock Proposal Data for Demo ---
const mockProposalData = {
    title: "Deep Mining Methane Abatement System (DMMAS)",
    score: 88,
    status: "Recommended for Approval",
    metrics: {
        novelty: 9.5,
        alignment: 4.8,
        compliance: "PASS",
        budget: "₹4.5 Crore",
    }
};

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

// --- Proposal Metric Display Component ---
const MetricDisplay = ({ icon: Icon, label, value, color }) => (
    <div className="flex items-center space-x-2 text-sm">
        <Icon className={`w-4 h-4 ${color}`} />
        <span className="font-medium text-gray-500 dark:text-gray-400">{label}:</span>
        <span className="font-semibold text-gray-900 dark:text-white">{value}</span>
    </div>
);

export default function ProposalCard() {
    const [llmResult, setLlmResult] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const isApproved = mockProposalData.status.includes("Approval");
    const statusColor = isApproved ? "text-green-600 dark:text-green-400" : "text-yellow-600 dark:text-yellow-400";
    const statusBg = isApproved ? "bg-green-100 dark:bg-green-900/50" : "bg-yellow-100 dark:bg-yellow-900/50";
    // FIX: Renamed statusIcon to StatusIcon (PascalCase) for correct React component rendering
    const StatusIcon = isApproved ? CheckCircle : XCircle;

    const handleGenerateRationale = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        setLlmResult(null);

        const dataString = JSON.stringify(mockProposalData, null, 2);
        
        const systemPrompt = `You are a member of the CIL R&D Apex Committee writing the final justification for a proposal. Given the provided AI scores and status, write a concise, two-paragraph rationale summarizing why the proposal was deemed worthy of approval/rejection. Focus on the novelty and alignment scores as primary drivers.`;
        
        const query = `Generate the final R&D decision rationale for the proposal based on these metrics:\n\n--- PROPOSAL DATA ---\n${dataString}`;
        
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
            className="max-w-xl mx-auto p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border-t-8 border-indigo-600 dark:border-indigo-500"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white">
                    {mockProposalData.title}
                </h3>
                <div className={`px-3 py-1 rounded-full text-xs font-bold flex items-center ${statusColor} ${statusBg}`}>
                    {/* FIX: Used StatusIcon (PascalCase) instead of statusIcon */}
                    <StatusIcon className="w-4 h-4 mr-1" />
                    {mockProposalData.status}
                </div>
            </div>

            <div className="flex items-end justify-between border-b border-gray-200 dark:border-gray-700 pb-4 mb-4">
                <div className="flex flex-col">
                    <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">Composite AI Score</span>
                    <span className="text-4xl font-black text-indigo-600 dark:text-indigo-400">{mockProposalData.score}</span>
                </div>
                <div className="text-right">
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Decision Authority: AI Pre-Filter</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Validated by NaCCER Metrics</p>
                </div>
            </div>

            {/* --- Detailed Metrics --- */}
            <div className="grid grid-cols-2 gap-y-3 gap-x-6 mb-6">
                <MetricDisplay icon={TrendingUp} label="Novelty Index" value={`${mockProposalData.metrics.novelty}/10`} color="text-green-500" />
                <MetricDisplay icon={DollarSign} label="Budget (Total)" value={mockProposalData.metrics.budget} color="text-yellow-500" />
                <MetricDisplay icon={Target} label="CIL Alignment" value={`${mockProposalData.metrics.alignment}/5`} color="text-indigo-500" />
                <MetricDisplay icon={ShieldCheck} label="Financial Check" value={mockProposalData.metrics.compliance} color="text-red-500" />
            </div>
            <div className="w-full h-[500px] rounded-2xl overflow-hidden mb-16 shadow-2xl border border-indigo-300">
          <Spline scene="https://prod.spline.design/GLppA6onwN7gQhEs/scene.splinecode" />
        </div>

            {/* --- AI Rationale Feature --- */}
            <motion.button 
                onClick={handleGenerateRationale}
                disabled={isLoading}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full mt-4 px-6 py-3 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 disabled:bg-gray-400 transition duration-300 shadow-md flex items-center justify-center"
            >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <ClipboardList className="w-5 h-5 mr-2" />}
                {isLoading ? "Generating Final Rationale..." : "Generate AI Decision Rationale"}
            </motion.button>

            {/* Result/Error Display */}
            {(llmResult || error) && (
              <motion.div
                className={`mt-6 p-4 rounded-xl border-l-4 ${error ? 'border-red-500 bg-red-50 dark:bg-red-900' : 'border-indigo-500 bg-indigo-50 dark:bg-gray-700'}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <h3 className={`text-lg font-bold mb-2 ${error ? 'text-red-700 dark:text-red-300' : 'text-indigo-700 dark:text-indigo-400'}`}>
                  {error ? 'Generation Error' : 'AI Decision Rationale'}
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
