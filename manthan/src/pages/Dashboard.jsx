import { motion } from "framer-motion";
import StatsGraph from "../components/StatsGraph";
import ProposalCard from "../components/ProposalCard";
const fakeProposals = [
{ id: 1, title: "Coal Gasification Optimization", score: 92, status: "Approved" },
{ id: 2, title: "Mine Safety AI Model", score: 81, status: "In Review" }
];
export default function Dashboard() {
return (
<motion.div className="p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
<h2 className="text-2xl font-bold mb-4">Dashboard Overview</h2>
<StatsGraph />
<div className="grid md:grid-cols-2 gap-6 mt-6">
{fakeProposals.map((p) => (<ProposalCard key={p.id} {...p} />))}
</div>
</motion.div>
);
}