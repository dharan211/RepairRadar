import { Link } from "react-router-dom";
export default function Footer() { return <footer className="footer"><div><Link className="brand" to="/">repair<span>radar</span><i>.</i></Link><p>Make the most of what you already own.</p></div><span>© {new Date().getFullYear()} RepairRadar. Built for a more repairable world.</span></footer>; }
