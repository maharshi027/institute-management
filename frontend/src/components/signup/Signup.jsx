import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  Eye,
  EyeOff,
  FlaskConical,
  Loader2,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
} from "lucide-react";
import signupImg from "../../assets/inst.webp";

const Signup = () => {
  const navigate = useNavigate();

  const [instituteName, setInstituteName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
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
      await axios.post(
        `${import.meta.env.VITE_REACT_BACKEND_URL}/user/signup`,
        {
          instituteName,
          email,
          phone,
          password,
        },
        { timeout: 20000 }
      );

      toast.success("Account created successfully! Please sign in.");
      navigate("/login");

      setInstituteName("");
      setEmail("");
      setPhone("");
      setPassword("");
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data.error || "Signup failed");
      } else if (error.code === "ECONNABORTED") {
        toast.error("Server is taking too long to respond. Please try again.");
      } else {
        toast.error("Could not register right now. Please try again.");
      }
      console.error("Signup Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col justify-center items-center px-4 py-8 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-20 -right-20 w-80 h-80 bg-fuchsia-300/35 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 w-80 h-80 bg-indigo-300/40 rounded-full blur-3xl" />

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
          <div className="md:col-span-5 bg-gradient-to-br from-indigo-700 via-violet-600 to-purple-700 text-white p-8 sm:p-10 flex flex-col justify-between">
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
                Register your institute account.
              </h2>
              <p className="text-indigo-100/90 text-sm leading-relaxed">
                Start organizing classes, tracking student enrollment, and
                recording fees in minutes.
              </p>
            </div>

            <div className="hidden md:flex flex-col items-center mt-8">
              <img
                src={signupImg}
                alt="Create Account"
                className="w-48 h-auto drop-shadow-2xl rounded-2xl mb-4"
              />
              <div className="inline-flex items-center gap-1.5 text-xs text-indigo-200 font-medium">
                <ShieldCheck size={14} />
                Protected admin &amp; data access
              </div>
            </div>
          </div>

          {/* Right form panel */}
          <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-center">
            <div className="mb-6">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                Create Account
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Join the unified coaching management platform.
              </p>
            </div>

            <form onSubmit={submitHandler} className="space-y-4">
              <div>
                <label
                  htmlFor="signup-institute"
                  className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5"
                >
                  Institute Name
                </label>
                <div className="relative">
                  <Building2
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="signup-institute"
                    value={instituteName}
                    onChange={(e) => setInstituteName(e.target.value)}
                    type="text"
                    placeholder="e.g. Dinesh Chemistry Classes"
                    required
                    className="w-full rounded-xl border border-indigo-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="signup-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="signup-email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    placeholder="admin@institute.com"
                    required
                    className="w-full rounded-xl border border-indigo-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="signup-phone"
                  className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5"
                >
                  Phone Number
                </label>
                <div className="relative">
                  <Phone
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="signup-phone"
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                    }
                    type="text"
                    placeholder="10-digit phone number"
                    maxLength={10}
                    minLength={10}
                    required
                    className="w-full rounded-xl border border-indigo-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="signup-password"
                  className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    id="signup-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type={showPassword ? "text" : "password"}
                    placeholder="8–12 chars, A-z, 0-9, symbol"
                    maxLength={12}
                    minLength={8}
                    pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$"
                    title="Password must be 8–12 characters with at least one uppercase letter, lowercase letter, number, and special character (@$!%*?&)"
                    required
                    className="w-full rounded-xl border border-indigo-200 bg-slate-50 pl-10 pr-11 py-2.5 text-sm text-foreground placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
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
                className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-indigo-500/25 hover:opacity-95 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-65 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  "Create Account"
                )}
              </button>
            </form>

            <p className="text-center text-sm text-muted-foreground mt-6">
              Already have an account?{" "}
              <Link
                className="font-bold text-indigo-600 hover:text-indigo-800 hover:underline"
                to="/login"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
