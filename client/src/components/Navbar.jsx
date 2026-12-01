import { Link, NavLink, useNavigate } from "react-router-dom";
import { Activity, Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
export default function Navbar() {
  const { user, logout } = useAuth(); const [open, setOpen] = useState(false); const navigate = useNavigate();
  const signOut = () => { logout(); navigate("/"); setOpen(false); };
  return <header className="navbar"><Link to="/" className="brand"><span className="brand-mark"><Activity size={19}/></span>repair<span>radar</span><i>.</i></Link>
    <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
    <nav className={open ? "nav-links open" : "nav-links"}>
      <NavLink to="/#how-it-works" onClick={() => setOpen(false)}>How it works</NavLink>
      <NavLink to="/explore" onClick={() => setOpen(false)}>Explore services</NavLink>
      {user ? <><NavLink to="/dashboard">Dashboard</NavLink><button className="nav-logout" onClick={signOut}>Sign out</button></> : <><NavLink to="/login">Log in</NavLink><Link className="button button-small" to="/register">Get started <ArrowUpRight size={15}/></Link></>}
    </nav>
  </header>;
}
