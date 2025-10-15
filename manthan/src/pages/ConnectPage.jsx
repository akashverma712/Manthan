import React, { useState, useCallback } from 'react';
import { motion } from "framer-motion";
import { University, Users, MessageSquare, Loader2 } from 'lucide-react';

// NOTE: Please ensure your Gemini API Key is pasted in your main App file or here.
// const apiKey = "YOUR_GEMINI_API_KEY_HERE"; 
const LLM_MODEL = "gemini-2.5-flash-preview-05-20"; 

// Mock API Key for single-file operation
const apiKey = "AIzaSyA_sNcFFKKl9CncGmKtEpYFEmQ6lfT04m4"; 

// Utility function to handle API calls with exponential backoff (copied for self-containment)
const exponentialBackoffFetch = async (url, options, maxRetries = 5, initialDelay = 1000) => {
    for (let attempt = 0; attempt < maxRetries; attempt++) {
        try {
            const response = await fetch(url, options);
            if (response.ok) return response;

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

// Data for institutes and their focus areas (Mock data for LLM context)
const instituteData = [
    { name: "IIT Dhanbad", focus: "Deep Underground Mining, Geophysics, Clean Coal Technology Research, Rock Mechanics." },
    { name: "CSIR-CIMFR", focus: "Coal Beneficiation, Safety & Environment, Coal Gasification, Waste-to-Wealth projects." },
    { name: "NIT Raipur", focus: "AI/ML in logistics, Industrial IoT for mine monitoring, Materials Science." },
    { name: "CMPDIL", focus: "Nodal Agency Coordination, Strategic Planning, Exploration, R&D Project Monitoring." },
];

const containerVariants = {
    hidden: { opacity: 1 },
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
        opacity: 1
    }
};

export default function ConnectPage() {
    const [selectedInstitute, setSelectedInstitute] = useState(null);
    const [aiStrategy, setAiStrategy] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    const generateCollaborationStrategy = useCallback(async (instituteName, instituteFocus) => {
        setIsLoading(true);
        setAiStrategy(null);
        setError(null);
        setSelectedInstitute(instituteName);

        const systemPrompt = `You are a strategic R&D engagement consultant for NaCCER/CIL. Your task is to generate a concise, actionable collaboration strategy (max 5 bullet points) for engaging the specified institute, focusing on CIL's goals (Safety, Efficiency, Waste-to-Wealth).`;
        
        const userQuery = `Generate the collaboration strategy for the institute: ${instituteName}. Their primary research focus areas are: ${instituteFocus}. The strategy should propose 3-5 next steps for NaCCER to formalize R&D partnership.`;

        const payload = {
            contents: [{ parts: [{ text: userQuery }] }],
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

            setAiStrategy(text);
        } catch (err) {
            console.error("LLM API Error:", err);
            setError(`Strategy Generation Failed: ${err.message}.`);
        } finally {
            setIsLoading(false);
        }
    }, []);

    return (
        <motion.div 
            className="p-8 min-h-screen bg-gradient-to-br from-indigo-50 to-white dark:from-gray-900 dark:to-gray-950" 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
        >
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-extrabold mb-8 text-indigo-700 dark:text-indigo-400 flex items-center">
                    <Users className="w-8 h-8 mr-3" /> Connect with Premier R&D Institutes
                </h2>
                
                <motion.div 
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {instituteData.map((inst, index) => (
                        <motion.div 
                            key={inst.name} 
                            className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-xl border-t-4 border-indigo-500 hover:shadow-2xl transition duration-300 transform hover:scale-[1.03]"
                            variants={itemVariants}
                            transition={{ delay: index * 0.1 }}
                        >
                            <University className="w-8 h-8 text-indigo-600 dark:text-indigo-400 mb-4" />
                            <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{inst.name}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                **Focus:** {inst.focus.split(', ')[0]}... 
                            </p>
                            <button 
                                onClick={() => generateCollaborationStrategy(inst.name, inst.focus)}
                                disabled={isLoading}
                                className="mt-4 w-full bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition disabled:bg-gray-400 flex items-center justify-center shadow-md"
                            >
                                {isLoading && selectedInstitute === inst.name ? (
                                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                                ) : (
                                    <MessageSquare className="w-4 h-4 mr-2" />
                                )}
                                Generate AI Strategy
                            </button>
                        </motion.div>
                    ))}
                </motion.div>

                {/* AI Strategy Display Section */}
                {(aiStrategy || error) && (
                    <motion.div
                        className="mt-12 p-8 rounded-xl shadow-2xl bg-indigo-50 dark:bg-gray-800 border-l-8 border-indigo-600"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h3 className="text-2xl font-bold text-indigo-700 dark:text-indigo-400 mb-4">
                            AI-Generated Strategy for {selectedInstitute}
                        </h3>
                        {error ? (
                            <p className="text-red-600 dark:text-red-400 font-medium">{error}</p>
                        ) : (
                            <div className="prose max-w-none text-gray-700 dark:text-gray-300" dangerouslySetInnerHTML={{ __html: aiStrategy }} />
                        )}
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
}
