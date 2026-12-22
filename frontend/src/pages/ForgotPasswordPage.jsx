import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

export default function ForgotPasswordPage() {
  const { sendOtp, resetPassword } = useAuth();

  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [generatedCode, setGeneratedCode] = useState("");
  const [codeInput, setCodeInput] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSendCode = async (e) => {
    e.preventDefault();
    setError("");
    const res = await sendOtp(email);
    if (!res.ok) {
      return setError(res.error || "No account found with this email address.");
    }
    setGeneratedCode(res.demoOtp || "");
    setStep(2);
  };

  const handleReset = async (e) => {
    e.preventDefault();
    setError("");
    if (newPassword.length < 6) {
      return setError("New password must be at least 6 characters.");
    }
    if (newPassword !== confirmPassword) {
      return setError("Passwords do not match.");
    }
    const result = await resetPassword(email, newPassword, codeInput.trim());
    if (!result.ok) return setError(result.error);
    setStep(3);
  };

  return (
    <Card className="fade-in max-w-md mx-auto" padding="p-6 md:p-8">
      <h1 className="text-2xl font-bold text-slate-900">Reset Password</h1>

      {error && (
        <div className="mt-4 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-sm">
          {error}
        </div>
      )}

      {step === 1 && (
        <form onSubmit={handleSendCode} className="mt-4 space-y-4">
          <p className="text-sm text-slate-500">
            Enter your registered email address and we will generate a reset code.
          </p>
          <Input
            label="Email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
          <Button type="submit" fullWidth>
            Send Reset Code
          </Button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleReset} className="mt-4 space-y-4">
          <div className="p-3 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-800 text-sm">
            Demo Reset Code for <strong>{email}</strong>:{" "}
            <span className="font-mono font-bold tracking-wider">{generatedCode}</span>
          </div>
          <Input
            label="Verification Code"
            type="text"
            required
            value={codeInput}
            onChange={(e) => setCodeInput(e.target.value)}
            placeholder="Enter 6-digit code"
          />
          <Input
            label="New Password"
            type="password"
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="At least 6 characters"
          />
          <Input
            label="Confirm New Password"
            type="password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter new password"
          />
          <Button type="submit" fullWidth>
            Update Password
          </Button>
        </form>
      )}

      {step === 3 && (
        <div className="mt-4 space-y-4">
          <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm">
            Your password has been updated! You can now log in with your new password.
          </div>
          <Button to="/login" fullWidth>
            Go to Login
          </Button>
        </div>
      )}

      <p className="mt-6 text-center text-sm text-slate-600">
        Remembered your password?{" "}
        <Link to="/login" className="font-semibold text-indigo-600 hover:underline">
          Back to Login
        </Link>
      </p>
    </Card>
  );
}
