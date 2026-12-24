import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, Bot, Zap, ArrowLeft } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useToast } from "../../contexts/ToastContext";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

export const Login = () => {
  const [email, setEmail] = useState("prince.gupta@example.com");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);

  const { login, loginDemo } = useAuth();
  const { toastSuccess, toastError, toastInfo } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/dashboard";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toastError("Please fill in both email and password.");
      return;
    }

    try {
      setLoading(true);
      await login(email, password, rememberMe);
      toastSuccess("Welcome back! Logged in successfully.");
      navigate(from, { replace: true });
    } catch {
      toastError("Failed to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    try {
      setDemoLoading(true);
      await loginDemo();
      toastSuccess("Signed in with Demo Account (Prince Gupta)");
      navigate(from, { replace: true });
    } catch {
      toastError("Demo login error.");
    } finally {
      setDemoLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    toastInfo("Simulating Google OAuth authentication...");
    handleDemoLogin();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50/70 px-4 py-12 text-gray-900 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-1.5 mb-4 text-xs font-semibold text-blue-600 hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Landing Page
          </Link>

          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
            <Bot className="h-6 w-6" />
          </div>
          <h2 className="mt-3.5 text-2xl font-bold tracking-tight text-[#1E3A8A]">
            Sign in to CareerOS
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Access your AI Mock Interview simulator & preparation tools
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
          {/* Demo Login Callout */}
          <div className="mb-5 rounded-lg border border-blue-200 bg-blue-50/70 p-3.5 text-center">
            <p className="text-xs font-semibold text-blue-900 flex items-center justify-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-blue-600" />
              <span>Instant Exploration Sandbox</span>
            </p>
            <p className="mt-0.5 text-[11px] text-gray-600">
              Pre-populates sample mock interview data and Flutter resume.
            </p>
            <Button
              variant="primary"
              size="sm"
              loading={demoLoading}
              onClick={handleDemoLogin}
              className="mt-2.5 w-full text-xs font-semibold"
            >
              Sign In as Demo User (Prince Gupta)
            </Button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <Input
              id="email"
              type="email"
              label="Email address"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={Mail}
              required
            />

            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              label="Password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={Lock}
              endIcon={showPassword ? EyeOff : Eye}
              onEndIconClick={() => setShowPassword(!showPassword)}
              required
            />

            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none text-gray-600">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded accent-blue-600"
                />
                Remember me
              </label>

              <Link
                to="/forgot-password"
                className="font-medium text-blue-600 hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="md"
              loading={loading}
              className="w-full mt-2 font-semibold text-xs"
            >
              Sign In
            </Button>
          </form>

          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2.5 text-gray-400 font-medium text-[11px]">
                Or continue with
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            className="flex w-full items-center justify-center gap-2.5 rounded-lg border border-gray-200 bg-white py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-50 hover:border-gray-300 shadow-2xs"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24">
              <path
                fill="#EA4335"
                d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.4l3.7 2.9C6.5 7.4 9 5 12 5z"
              />
              <path
                fill="#4285F4"
                d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
              />
              <path
                fill="#FBBC05"
                d="M5.6 14.7c-.2-.7-.4-1.5-.4-2.7 0-1.1.1-2 .4-2.7L1.9 6.4C.7 8.8 0 10.3 0 12c0 1.7.7 3.2 1.9 5.6l3.7-2.9z"
              />
              <path
                fill="#34A853"
                d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.3L1.9 15.9C3.7 19.7 7.5 23 12 23z"
              />
            </svg>
            Sign in with Google
          </button>
        </div>

        <p className="text-center text-xs text-gray-500">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="font-semibold text-blue-600 hover:underline"
          >
            Sign up now
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
