import { motion } from "framer-motion";
import { Zap, Scale, Award, HeartHandshake } from 'lucide-react';

const corePillars = [
    {
        icon: Zap,
        title: "Novelty & Semantic Screening",
        description: "Eliminates duplication by comparing new proposals against NaCCER's database of 500+ past and ongoing projects using state-of-the-art NLP vector embeddings."
    },
    {
        icon: Scale,
        title: "Automated Compliance Audit",
        description: "Enforces strict MoC/CIL S&T funding guidelines, automatically flagging budget violations (e.g., overhead caps, co-funding shortfall) before expert review."
    },
    {
        icon: Award,
        title: "Objective Scoring & Prioritization",
        description: "Generates a quantified Relevance Score against CIL's current strategic thrust areas (e.g., Waste-to-Wealth, Safety), minimizing human bias in the initial selection phase."
    }
];

// Animation Variants
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
        y: 0,
        opacity: 1,
        transition: {
            type: "spring",
            stiffness: 80
        }
    }
};


export default function AboutPage() {
    return (
        <motion.div 
            className="p-8 min-h-screen bg-gradient-to-br from-indigo-50 to-white dark:from-gray-900 dark:to-gray-950 text-gray-700 dark:text-gray-300" 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
        >
            <div className="max-w-6xl mx-auto">
                <motion.h2 
                    className="text-5xl font-extrabold mb-4 text-indigo-700 dark:text-indigo-400 flex items-center"
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <HeartHandshake className="w-10 h-10 mr-4" /> About मंथन (Manthan)
                </motion.h2>

                <motion.p 
                    className="text-xl leading-relaxed max-w-4xl mb-12 text-gray-600 dark:text-gray-300 border-b pb-6 border-indigo-200 dark:border-indigo-800"
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                >
                    मंथन is the dedicated AI-powered proposal evaluation and strategic engagement system developed for NaCCER/CIL. Our mission is to transform the R&D funding process from a subjective, time-intensive manual task into an objective, data-driven, and transparent mechanism, ensuring quick sanctioning of high-impact research.
                </motion.p>
                
                {/* AI Pillars Section */}
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 mt-12">
                    Our Core AI Pillars
                </h3>

                <motion.div 
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {corePillars.map((pillar, index) => (
                        <motion.div
                            key={index}
                            className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-xl border-t-4 border-indigo-500 transition duration-300 hover:shadow-2xl"
                            variants={itemVariants}
                        >
                            <pillar.icon className="w-10 h-10 text-indigo-600 dark:text-indigo-400 mb-4" />
                            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                                {pillar.title}
                            </h4>
                            <p className="text-gray-600 dark:text-gray-400 text-base">
                                {pillar.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
                
                {/* Footer Message */}
                 <motion.div
                    className="mt-16 text-center p-8 bg-indigo-100 dark:bg-gray-800 rounded-xl"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 1, duration: 0.5 }}
                >
                    <p className="text-lg font-semibold text-indigo-800 dark:text-indigo-300">
                        Accelerating research that powers India's energy future, responsibly and efficiently.
                    </p>
                </motion.div>

            </div>
        </motion.div>
    );
}
