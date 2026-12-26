import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { CalendarDays, Eye, EyeOff, Moon, Sun } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form,setForm] = useState({name:"",email:"",password:"",role:"attendee"});
  const [show,setShow] = useState(false);
  const [error,setError] = useState("");
  const [busy,setBusy] = useState(false);
  const [darkMode,setDarkMode] = useState(() => document.documentElement.classList.contains("dark"));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    document.documentElement.style.colorScheme = darkMode ? "dark" : "light";
    localStorage.setItem("eventbook-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const toggleTheme = () => setDarkMode((current) => !current);
  const change = e => setForm({...form,[e.target.name]:e.target.value});
  const submit = async e => {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      await (isRegister ? register(form) : login({email:form.email,password:form.password}));
      navigate(location.state?.from || "/",{replace:true});
    } catch(err) { setError(err.response?.data?.message || "Something went wrong. Please try again."); }
    finally { setBusy(false); }
  };
  return <div className="auth-page"><button className="icon-button auth-theme-toggle" onClick={toggleTheme} title={darkMode ? "Switch to light mode" : "Switch to dark mode"} aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}>{darkMode?<Sun size={18}/>:<Moon size={18}/>}</button><div className="auth-visual"><div className="brand auth-brand"><div className="brand-mark"><CalendarDays/></div><span>EventBook</span></div><div className="auth-visual-content"><span className="eyebrow light">CONNECT · CREATE · CELEBRATE</span><h1>Great events<br/>start with <em>you.</em></h1><p>Discover experiences, bring people together, and make every gathering memorable.</p><div className="visual-stats"><div><b>01</b><span>Discover</span></div><div><b>02</b><span>Connect</span></div><div><b>03</b><span>Celebrate</span></div></div></div><div className="auth-visual-foot">Your next great experience is waiting.</div></div>
    <div className="auth-form-wrap"><div className="auth-form"><div className="mobile-auth-brand brand"><div className="brand-mark"><CalendarDays/></div><span>EventBook</span></div><span className="eyebrow">{isRegister?"GET STARTED":"WELCOME BACK"}</span><h2>{isRegister?"Create your account":"Sign in to EventBook"}</h2><p className="muted">{isRegister?"Join the community and find your next experience.":"Enter your details to access your account."}</p>
      <form onSubmit={submit} className="form-stack">
        {isRegister && <label>Full name<input name="name" value={form.name} onChange={change} placeholder="Your name" minLength="2" required/></label>}
        <label>Email address<input type="email" name="email" value={form.email} onChange={change} placeholder="you@example.com" required/></label>
        <label>Password<div className="password-field"><input type={show?"text":"password"} name="password" value={form.password} onChange={change} placeholder="At least 8 characters" minLength="8" required/><button type="button" onClick={()=>setShow(!show)}>{show?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></label>
        {isRegister && <label>Account type<select name="role" value={form.role} onChange={change}><option value="attendee">Attendee — discover and join events</option><option value="organizer">Organizer — create and manage events</option></select></label>}
        {error && <div className="error-box">{error}</div>}
        <button className="primary-button full-button" disabled={busy}>{busy?"Please wait…":isRegister?"Create account":"Sign in"}</button>
      </form><p className="auth-switch">{isRegister?"Already have an account?":"New to EventBook?"} <Link to={isRegister?"/login":"/register"}>{isRegister?"Sign in":"Create an account"}</Link></p><p className="terms">By continuing, you agree to our Terms of Service and Privacy Policy.</p>
    </div></div></div>;
}
