import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Devices from "./pages/Devices";
import Diagnosis from "./pages/Diagnosis";
import Results from "./pages/Results";
import Explore from "./pages/Explore";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";
import "./index.css";
function AdminRoute(){const {user}=useAuth();return user?.role==="admin"?<Admin/>:<main className="page-shell shell"><h1>Access restricted</h1><p>This page is for administrators.</p></main>}
function AppRoutes(){return <><Navbar/><Routes><Route path="/" element={<Home/>}/><Route path="/login" element={<Auth/>}/><Route path="/register" element={<Auth mode="register"/>}/><Route path="/explore" element={<Explore/>}/><Route element={<ProtectedRoute/>}><Route path="/dashboard" element={<Dashboard/>}/><Route path="/devices" element={<Devices/>}/><Route path="/diagnose" element={<Diagnosis/>}/><Route path="/results/:id" element={<Results/>}/><Route path="/profile" element={<Profile/>}/><Route path="/admin" element={<AdminRoute/>}/></Route><Route path="*" element={<main className="page-shell shell"><h1>Page not found.</h1><a href="/">Return home</a></main>}/></Routes></>}
export default function App(){return <BrowserRouter><AuthProvider><AppRoutes/></AuthProvider></BrowserRouter>}
