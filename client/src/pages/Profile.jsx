import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { ArrowLeft, UserRound, Mail, ShieldCheck } from "lucide-react";
export default function Profile(){const {user}=useAuth();return <main className="page-shell shell"><Link to="/dashboard" className="back-link"><ArrowLeft size={16}/> Dashboard</Link><div className="page-heading"><div className="eyebrow">ACCOUNT SETTINGS</div><h1>Your profile.</h1><p>Your RepairRadar account details.</p></div><section className="panel profile-card"><div className="profile-avatar">{user?.name?.[0]?.toUpperCase()}</div><div><h2>{user?.name}</h2><p><Mail size={15}/> {user?.email}</p><p><ShieldCheck size={15}/> {user?.role==="admin"?"Administrator":"Standard account"}</p></div></section></main>}
