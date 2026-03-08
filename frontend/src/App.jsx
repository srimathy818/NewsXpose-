import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import CheckNews from "./pages/CheckNews";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import About from "./pages/About";
import NewsHub from "./pages/NewsHub";
import Infoshield from "./pages/Infoshield";
import TruthReport from "./pages/TruthReport";
import AdminPanel from "./pages/AdminPanel";
import History from "./pages/History";
import Navbar from "./components/Navbar";
import NewsVoice from "./pages/NewsVoice";
import Footer from "./components/Footer";
import BackButton from "./components/BackButton";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import VerificationPage from "./pages/VerificationPage";


function App() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <div className="min-h-screen flex flex-col bg-transparent selection:bg-primary-500/30 selection:text-primary-900">
      <Navbar />

      {!isHomePage && <BackButton />}

      <main className="flex-grow pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/newshub" element={<NewsHub />} />
          <Route path="/infoshield" element={<Infoshield />} />
          <Route path="/truth-report" element={<TruthReport />} />
          <Route path="/admin-panel" element={<AdminPanel />} />
          <Route path="/check" element={<CheckNews />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/history" element={<History />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/verify/:id" element={<VerificationPage />} />
          <Route path="/news-voice" element={<NewsVoice />} />

        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
