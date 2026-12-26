import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import EventsPage from "./pages/EventsPage";
import EventDetails from "./pages/EventDetails";
import EventForm from "./pages/EventForm";
import AuthPage from "./pages/AuthPage";
import FeedbackPage from "./pages/FeedbackPage";
import InboxPage from "./pages/InboxPage";
import { useAuth } from "./context/AuthContext";

function HomeRedirect(){const {user}=useAuth();return user?<Dashboard/>:<Navigate to="/login" replace/>}
export default function App(){return <Routes>
 <Route path="/login" element={<AuthPage mode="login"/>}/><Route path="/register" element={<AuthPage mode="register"/>}/>
 <Route element={<ProtectedRoute><Layout/></ProtectedRoute>}>
  <Route path="/" element={<HomeRedirect/>}/><Route path="/events" element={<EventsPage/>}/><Route path="/events/:id" element={<EventDetails/>}/><Route path="/feedback" element={<FeedbackPage/>}/><Route path="/inbox" element={<InboxPage/>}/><Route path="/my-events" element={<EventsPage mine/>}/>
  <Route path="/events/new" element={<ProtectedRoute role="organizer"><EventForm/></ProtectedRoute>}/><Route path="/events/:id/edit" element={<ProtectedRoute role="organizer"><EventForm/></ProtectedRoute>}/>
 </Route><Route path="*" element={<Navigate to="/" replace/>}/>
 </Routes>}
