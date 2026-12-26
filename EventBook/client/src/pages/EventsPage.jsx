import { useEffect, useState } from "react";
import { Search, SlidersHorizontal, Plus, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../api";
import EventCard from "../components/EventCard";
import { useAuth } from "../context/AuthContext";

const categories=["All","Technology","Business","Music","Education","Sports","Other"];
export default function EventsPage({mine=false}) {
  const {user}=useAuth();
  const [events,setEvents]=useState([]),[search,setSearch]=useState(""),[category,setCategory]=useState("All"),[loading,setLoading]=useState(true),[error,setError]=useState("");
  useEffect(()=>{let active=true;setLoading(true);const endpoint=mine?(user.role==="organizer"?"/events?upcoming=false":"/events/my-registrations"):`/events?search=${encodeURIComponent(search)}&category=${encodeURIComponent(category)}`;
    api.get(endpoint).then(({data})=>{if(active){let list=data.events||[];if(mine&&user.role==="organizer")list=list.filter(e=>String(e.organizer?._id||e.organizer)===user.id);setEvents(list);setError("");}})
    .catch(e=>active&&setError(e.response?.data?.message||"Could not load events.")).finally(()=>active&&setLoading(false));return()=>{active=false};},[mine,user,search,category]);
  return <><div className="page-heading"><div><span className="eyebrow">{mine?"YOUR COLLECTION":"FIND YOUR NEXT EXPERIENCE"}</span><h1>{mine?(user.role==="organizer"?"My events":"My registrations"):"Explore events"}</h1><p>{mine?"All the events connected to your account.":"Discover experiences worth showing up for."}</p></div>{user.role==="organizer"&&<Link to="/events/new" className="primary-button"><Plus size={17}/> Create event</Link>}</div>
    {!mine&&<div className="filter-bar"><div className="search-box"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search events, places or keywords…"/></div><div className="category-filter"><SlidersHorizontal size={17}/><select value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></div></div>}
    <div className="results-row"><span>{events.length} {events.length===1?"event":"events"} found</span>{!mine&&<span className="results-note"><CalendarDays size={14}/> Upcoming experiences</span>}</div>
    {error&&<div className="error-box">{error}</div>}
    {loading?<div className="loading-screen">Loading events…</div>:events.length?<div className="event-grid">{events.map(e=><EventCard key={e._id} event={e}/>)}</div>:<div className="empty-state"><div className="empty-icon"><CalendarDays/></div><h3>No events found</h3><p>Try another search or check back soon for new experiences.</p>{user.role==="organizer"&&<Link className="primary-button" to="/events/new">Create an event</Link>}</div>}
  </>;
}
