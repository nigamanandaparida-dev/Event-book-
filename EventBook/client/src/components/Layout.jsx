import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { CalendarDays, LayoutDashboard, Compass, Ticket, PlusCircle, LogOut, Menu, X, Sparkles, MessageSquare, Inbox, Moon, Sun } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("eventbook-theme");
    return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    document.documentElement.style.colorScheme = darkMode ? "dark" : "light";
    localStorage.setItem("eventbook-theme", darkMode ? "dark" : "light");
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", darkMode ? "#171322" : "#f7f8fc");
  }, [darkMode]);

  const toggleTheme = () => setDarkMode((current) => !current);
  const links = user?.role === "organizer"
    ? [{to:"/",label:"Overview",icon:LayoutDashboard},{to:"/events",label:"Explore events",icon:Compass},{to:"/my-events",label:"My events",icon:CalendarDays},{to:"/events/new",label:"Create event",icon:PlusCircle},{to:"/feedback",label:"Feedback",icon:MessageSquare},{to:"/inbox",label:"Inbox",icon:Inbox}]
    : [{to:"/",label:"Discover",icon:Compass},{to:"/my-events",label:"My registrations",icon:Ticket},{to:"/feedback",label:"Feedback",icon:MessageSquare},{to:"/inbox",label:"Inbox",icon:Inbox}];
  const signOut = () => { logout(); navigate("/login"); };
  return <div className="app-shell">
    <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <div className="brand"><div className="brand-mark"><CalendarDays size={21}/></div><span>EventBook</span></div>
      
      <nav>{links.map(({to,label,icon:Icon})=><NavLink key={to} to={to} end={to==="/"} onClick={()=>setOpen(false)} className={({isActive})=>`nav-link ${isActive?"active":""}`}><Icon size={18}/>{label}</NavLink>)}</nav>
      <div className="sidebar-bottom"><div className="upgrade-card"><Sparkles size={18}/><b>Make moments happen</b><p>Bring your community together with EventBook.</p></div><div className="profile-mini"><div className="avatar">{user?.name?.[0]?.toUpperCase()}</div><div className="profile-copy"><b>{user?.name}</b><span>{user?.role}</span></div><button className="icon-button" onClick={signOut} title="Sign out"><LogOut size={17}/></button></div></div>
    </aside>
    {open && <button className="mobile-overlay" onClick={()=>setOpen(false)} aria-label="Close menu"/>}
    <main className="main-area"><header className="topbar"><button className="mobile-brand-menu" onClick={()=>setOpen(!open)} aria-label={open?"Close menu":"Open menu"}><div className="brand-mark"><CalendarDays size={17}/></div><span>EventBook</span></button><div className="breadcrumb desktop-breadcrumb">EventBook <span>/</span> <b>Dashboard</b></div><div className="topbar-right"><button className="icon-button theme-toggle" onClick={toggleTheme} title={darkMode ? "Switch to light mode" : "Switch to dark mode"} aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}>{darkMode?<Sun size={18}/>:<Moon size={18}/>}</button><span className="online-dot"/> <span className="topbar-name">{user?.name}</span><div className="avatar small">{user?.name?.[0]?.toUpperCase()}</div></div></header><div className="page-content"><Outlet/></div></main>
  </div>;
}
