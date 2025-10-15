import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import ConnectPage from "./pages/ConnectPage";
import AboutPage from "./pages/AboutPage";
import NotFound from "./pages/NotFound";
import ProposalCard from "./components/ProposalCard";
import StatsGraph from "./components/StatsGraph";


function App() {
return (
<Router>
<div className="min-h-screen transition-colors">
<Navbar />
<main className="flex-1">
<Routes>
<Route path="/" element={<LandingPage />} />
<Route path="/login" element={<LoginPage />} />
<Route path="/dashboard" element={<Dashboard />} />
<Route path="/connect" element={<ConnectPage />} />
<Route path="/about" element={<AboutPage />} />
<Route path="/proposal" element={<ProposalCard />} />
<Route path="/stats" element={<StatsGraph />} />
<Route path="*" element={<NotFound />} />
</Routes>
</main>
<Footer />
</div>
</Router>
);
}


export default App;