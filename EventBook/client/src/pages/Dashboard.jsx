import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, Users, TrendingUp, Plus, Sparkles, Ticket } from "lucide-react";
import api from "../api";
import { useAuth } from "../context/AuthContext";
import EventCard from "../components/EventCard";

export default function Dashboard() {
  const {user}=useAuth();
  const [stats,setStats]=useState(null),[events,setEvents]=useState([]),[error,setError]=useState("");
  useEffect(()=>{api.get(user.role==="organizer"?"/dashboard/stats":"/events").then(({data})=>{
    if(user.role==="organizer"){setStats(data.stats);setEvents(data.stats.events);}
    else setEvents(data.events.slice(0,3));
  }).catch(e=>setError(e.response?.data?.message||"Unable to load dashboard."));},[user.role]);
  if(error)return <div className="error-box">{error}</div>;
  return <><div className="page-heading"><div><span className="eyebrow">YOUR EVENT SPACE</span><h1>{user.role==="organizer"?"Good to see you, ":"Welcome, "}{user.name.split(" ")[0]} <span className="wave">✦</span></h1><p>{user.role==="organizer"?"Here’s what’s happening with your events.":"Find something inspiring to be part of."}</p></div>{user.role==="organizer"&&<Link to="/events/new" className="primary-button"><Plus size={17}/> Create event</Link>}</div>
    {user.role==="organizer"? <><div className="stats-grid"><Stat icon={CalendarDays} label="Total events" value={stats?.totalEvents??"—"} color="violet"/><Stat icon={Users} label="Total registrations" value={stats?.totalRegistrations??"—"} color="blue"/><Stat icon={TrendingUp} label="Upcoming events" value={stats?.upcomingEvents??"—"} color="orange"/></div><div className="section-heading"><div><h2>Your latest events</h2><p>Keep an eye on your upcoming experiences.</p></div><Link to="/my-events" className="text-link">View all</Link></div></>:
    <div className="welcome-banner"><div><span className="eyebrow light">MAKE YOUR TIME COUNT</span><h2>Find your next<br/>favorite experience.</h2><p>Explore events, meet people, and learn something new.</p><Link to="/events" className="banner-button">Explore events</Link></div><div className="banner-art"><div className="banner-circle">✦</div><CalendarDays size={88}/></div></div>}
    {user.role==="organizer"&&events.length>0&&<section className="sales-section"><div className="section-heading"><div><h2>Ticket sales ratio</h2><p>Registration progress for each of your events.</p></div></div><div className="sales-grid">{events.map(e=>{const ratio=Math.min(100,Math.round(e.attendees.length/e.capacity*100));return <article className="sales-card" key={e._id}><div className="sales-donut" style={{background:`conic-gradient(var(--orange) ${ratio}%, var(--purple) ${ratio}% 100%)`}}><div><b>{ratio}%</b><span>sold</span></div></div><div className="sales-copy"><b>{e.title}</b><span>{e.attendees.length} registered / {e.capacity} capacity</span><Link to={`/events/${e._id}`}>View event</Link></div></article>})}</div></section>}{events.length?<div className="event-grid">{events.map(e=><EventCard key={e._id} event={e}/>)}</div>:<div className="empty-state"><div className="empty-icon"><Sparkles/></div><h3>No events yet</h3><p>{user.role==="organizer"?"Create your first event to get started.":"Explore events and register for one you like."}</p><Link className="primary-button" to={user.role==="organizer"?"/events/new":"/events"}>{user.role==="organizer"?"Create an event":"Explore events"}</Link></div>}
  </>;
}
function Stat({icon:Icon,label,value,color}){return <div className="stat-card"><div className={`stat-icon ${color}`}><Icon size={20}/></div><span>{label}</span><strong>{value}</strong></div>}
