import { CalendarDays, MapPin, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function EventCard({ event }) {
  const {user}=useAuth(); const date=new Date(event.date); const remaining=Math.max(0,event.capacity-event.attendees.length);
  return <article className="event-card">
    <Link to={`/events/${event._id}`} className="event-image-link"><div className="event-image" style={{backgroundImage:`linear-gradient(180deg, transparent, rgba(12,18,38,.58)), url('${event.imageUrl || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900"}')`}}>
      <span className="category-pill">{event.category}</span><div className="date-tile"><b>{date.toLocaleDateString("en-US",{day:"2-digit"})}</b><span>{date.toLocaleDateString("en-US",{month:"short"})}</span></div></div></Link>
    <div className="event-card-body"><div className="event-card-heading"><h3><Link to={`/events/${event._id}`}>{event.title}</Link></h3></div>
      <div className="event-meta"><span><CalendarDays size={15}/>{date.toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"})}</span><span><MapPin size={15}/>{event.location}</span></div>
      <div className="event-card-footer"><span><Users size={15}/>{event.attendees.length}/{event.capacity} registered</span><span className={remaining===0?"sold-out":""}>{remaining===0?"Full":`${remaining} spots left`}</span></div>
      {user?.role==="attendee"&&<Link to={`/events/${event._id}`} className="primary-button event-register-button">Register</Link>}
      {user?.role==="organizer"&&<Link to={`/events/${event._id}`} className="outline-button event-register-button">View event</Link>}
    </div></article>;
}
