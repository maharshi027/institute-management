import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  FlaskConical,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";
import loginImg from "../../assets/inst.webp";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("token")) {
      navigate("/dashboard", { replace: true });
    }
  }, [navigate]);

  const submitHandler = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_REACT_BACKEND_URL}/user/login`,
        { email, password },
        { timeout: 20000 }
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("instituteName", res.data.instituteName);
      localStorage.setItem("email", res.data.email);

      toast.success("Welcome back!");
      navigate("/dashboard");

      setEmail("");
      setPassword("");
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data.error || "Invalid credentials");
      } else if (error.code === "ECONNABORTED") {
        toast.error("Server is taking too long to respond. Please try again.");
      } else if (error.request) {
        toast.error("Server not responding. Please check your connection.");
      } else {
        toast.error("An unexpected error occurred");
      }
      console.error("Login Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col justify-center items-center px-4 py-8 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-20 -left-20 w-80 h-80 bg-purple-300/40 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 w-80 h-80 bg-indigo-300/40 rounded-full blur-3xl" />

      <div className="w-full max-w-4xl relative z-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-indigo-700 hover:text-indigo-900 mb-5 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Dinesh Chemistry Classes
        </Link>

        <div className="bg-white rounded-3xl shadow-2xl shadow-indigo-500/10 border border-indigo-100 overflow-hidden grid md:grid-cols-12">
          {/* Left branding panel */}
          <div className="md:col-span-5 bg-gradient-to-br from-violet-600 via-indigo-600 to-indigo-800 text-white p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <Link to="/" className="inline-flex items-center gap-2.5 mb-8">
                <span className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center">
                  <FlaskConical size={20} />
                </span>
                <div className="leading-tight">
                  <span className="block font-extrabold text-base tracking-tight">
                    Dinesh Chemistry
                  </span>
                  <span className="block text-[10px] uppercase tracking-widest text-indigo-200 font-semibold">
                    Management Portal
                  </span>
                </div>
              </Link>

              <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight mb-3">
                Welcome back to your dashboard.
              </h2>
              <p className="text-indigo-100/90 text-sm leading-relaxed">
                Manage batches, enrolled students, fee collections, and payment
                records from one unified workspace.
              </p>
            </div>

            <div className="hidden md:flex flex-col items-center mt-8">
              <img
                src={loginImg}
                alt="Institute Management"
                className="w-48 h-auto drop-shadow-2xl rounded-2xl mb-4"
              />
              <div className="inline-flex items-center gap-1.5 text-xs text-indigo-200 font-medium">
                <ShieldCheck size={14} />
                Secure JWT-authenticated portal
              </div>
            </div>
          </div>

          {/* Right form panel */}
          <div className="md:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
            <div className="mb-8">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                Sign In
              </h1>
              <p className="text-sm text-muted-foreground mt-1.5">
                Enter your institute credentials to access the dashboard.
              </p>
            </div>

            <form onSubmit={submitHandler} className="space-y-5">
              <div>
                <label
                  htmlFor="login-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="login-email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    placeholder="you@institute.com"
                    required
                    className="w-full rounded-xl border border-indigo-200 bg-slate-50 pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="login-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    required
                    className="w-full rounded-xl border border-indigo-200 bg-slate-50 pl-10 pr-11 py-3 text-sm text-foreground placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-indigo-600 transition-colors"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-indigo-500/25 hover:opacity-95 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-65 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Signing In...
                  </>
                ) : (
                  "Sign In to Dashboard"
                )}
              </button>
            </form>

            <p className="text-center text-sm text-muted-foreground mt-7">
              Don&apos;t have an institute account?{" "}
              <Link
                className="font-bold text-indigo-600 hover:text-indigo-800 hover:underline"
                to="/signup"
              >
                Create account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
