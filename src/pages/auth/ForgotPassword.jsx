import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowLeft, CheckCircle2, Bot } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useToast } from "../../contexts/ToastContext";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

export const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const { forgotPassword } = useAuth();
  const { toastSuccess, toastError } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      toastError("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);
      await forgotPassword(email);
      setIsSubmitted(true);
      toastSuccess(`Reset instructions sent to ${email}`);
    } catch {
      toastError("Failed to process request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50/70 px-4 py-12 text-gray-900 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <Link to="/login" className="inline-flex items-center gap-1.5 mb-4 text-xs font-semibold text-blue-600 hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Sign In
          </Link>

          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
            <Bot className="h-6 w-6" />
          </div>
          <h2 className="mt-3.5 text-2xl font-bold tracking-tight text-[#1E3A8A]">
            Reset Password
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Enter your email and we'll dispatch password recovery instructions.
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                id="reset-email"
                type="email"
                label="Email address"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={Mail}
                required
              />

              <Button
                type="submit"
                variant="primary"
                size="md"
                loading={loading}
                className="w-full mt-2 font-semibold text-xs"
              >
                Send Reset Link
              </Button>
            </form>
          ) : (
            <div className="text-center py-3 space-y-3">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200">
                <CheckCircle2 className="h-6 w-6" />
              </div>

              <div>
                <h4 className="text-sm font-semibold text-gray-900">
                  Check your inbox
                </h4>
                <p className="mt-1 text-xs text-gray-500">
                  We sent recovery instructions to <br />
                  <span className="font-semibold text-gray-800">
                    {email}
                  </span>
                </p>
              </div>

              <Button
                variant="secondary"
                size="sm"
                onClick={() => setIsSubmitted(false)}
                className="mt-2 text-xs"
              >
                Resend instructions
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
