import { motion } from "framer-motion";
import { Link } from "react-router-dom";
export default function HeroSection() {
return (
<section className="text-center py-20 bg-gradient-to-r from-blue-500 to-blue-700 text-white">
<motion.h1 className="text-4xl md:text-5xl font-bold mb-6">AI-Based R&D Proposal Evaluation System</motion.h1>
<p className="text-lg max-w-2xl mx-auto mb-6">
Empowering NaCCER & CIL with automated proposal scoring, transparency, and efficiency.
</p>
<Link to="/login" className="bg-white text-blue-700 px-6 py-2 rounded font-semibold hover:bg-blue-100">
Get Started
</Link>
</section>
);
}