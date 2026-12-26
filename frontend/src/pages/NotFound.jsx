import { Link } from "react-router-dom";
import { Home, LogIn } from "lucide-react";

const NotFound = () => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 px-6">
    <div className="text-center max-w-md bg-white p-10 rounded-3xl shadow-xl border border-indigo-100">
      <div className="text-7xl font-black bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-indigo-600 mb-3">
        404
      </div>
      <h1 className="text-2xl font-bold text-foreground mb-2">
        Page not found
      </h1>
      <p className="text-sm text-muted-foreground mb-7">
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-md"
        >
          <Home size={16} />
          Back to Home
        </Link>
        <Link
          to="/login"
          className="inline-flex items-center justify-center gap-2 border border-indigo-200 text-indigo-700 px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-50"
        >
          <LogIn size={16} />
          Portal Login
        </Link>
      </div>
    </div>
  </div>
);

export default NotFound;
