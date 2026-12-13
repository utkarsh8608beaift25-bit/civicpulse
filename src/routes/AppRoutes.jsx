import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import ReportIssue from "../pages/ReportIssue";
import NotFound from "../pages/NotFound";
import MyReports from "../pages/MyReports";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Profile from "../pages/Profile";
import ExploreMap from "../pages/ExploreMap";
import Community from "../pages/Community";
import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  return <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/explore-map" element={<ExploreMap />} />
    <Route path="/community" element={<Community />} />
    <Route path="/report" element={<ProtectedRoute><ReportIssue /></ProtectedRoute>} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
    <Route path="/my-reports" element={<ProtectedRoute><MyReports /></ProtectedRoute>} />
    <Route path="*" element={<NotFound />} />
  </Routes>;
}
export default AppRoutes;
