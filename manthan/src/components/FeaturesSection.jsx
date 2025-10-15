import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
const data = [
{ name: "Manual", time: 100 },
{ name: "AI-Based", time: 40 }
];
export default function FeaturesSection() {
return (
<section className="p-10 grid md:grid-cols-2 gap-10 items-center">
<div>
<h2 className="text-2xl font-bold mb-4">Why Choose मंथन?</h2>
<ul className="space-y-2 text-gray-700 dark:text-gray-300">
<li>⚡ Automated Novelty Detection with 85% accuracy</li>
<li>📊 Real-time Proposal Analytics Dashboard</li>
<li>🤝 Expert Recommendation System</li>
<li>🔐 Blockchain-based Record Integrity</li>
</ul>
</div>
<ResponsiveContainer width="100%" height={250}>
<BarChart data={data}>
<XAxis dataKey="name" />
<YAxis />
<Tooltip />
<Bar dataKey="time" fill="#3B82F6" />
</BarChart>
</ResponsiveContainer>
</section>
);
}