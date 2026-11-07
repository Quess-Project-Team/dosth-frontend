import { useState, type FormEvent } from "react";
import axios from "axios";
import { Navigate, useNavigate } from "react-router-dom";
import axiosClient from "../../api/axiosClient";
import { ENDPOINTS } from "../../api/endpoints";
import DosthLogo from "../../components/common/DosthLogo";
import { useAuthContext } from "../../context/AuthContext";
import type {
  AdminLoginChallenge,
  AdminLoginRequest,
  AdminLoginResponse,
  VerifyAdminTotpRequest,
} from "../../types/auth.types";

type LoginStep = "credentials" | "totp";

function getErrorMessage(error: unknown, fallback: string) {
  if (axios.isAxiosError<{ message?: string; error?: string }>(error)) {
    const apiMessage = error.response?.data?.message ?? error.response?.data?.error;
    if (apiMessage) return apiMessage;
    if (!error.response) {
      return "Cannot reach the API server. Start the backend and check that VITE_API_BASE_URL points to it.";
    }

    switch (error.response.status) {
      case 400:
        return "The sign-in request was invalid. Check the submitted details and try again.";
      case 401:
        return "Sign-in could not be verified. Check your credentials or authenticator code and try again.";
      case 403:
        return "This administrator account is not permitted to sign in.";
      case 404:
        return "The admin authentication endpoint was not found. Check the backend API routes.";
      case 429:
        return "Too many sign-in attempts. Wait a moment before trying again.";
    }

    if (error.response.status >= 500) {
      return "The API server encountered an error. Please try again later.";
    }

    return `The API returned an error (${error.response.status}). Please try again or check the backend logs.`;
  }
  return error instanceof Error ? error.message : fallback;
}

export default function Login() {
  const navigate = useNavigate();
  const { isAdminAuthenticated, setAdminSession } = useAuthContext();
  const [step, setStep] = useState<LoginStep>("credentials");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [totpCode, setTotpCode] = useState("");
  const [challengeToken, setChallengeToken] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function submitCredentials(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    if (!username.trim() || !password) {
      setErrorMessage("Enter your admin username and password.");
      return;
    }

    setIsSubmitting(true);
    try {
      const request: AdminLoginRequest = { username: username.trim(), password };
      const { data } = await axiosClient.post<AdminLoginChallenge>(
        ENDPOINTS.auth.adminLogin,
        request,
      );

      if (!data.mfaRequired || !data.challengeToken) {
        setErrorMessage("The server did not start the required authenticator verification.");
        return;
      }

      setChallengeToken(data.challengeToken);
      setPassword("");
      setStep("totp");
    } catch (error) {
      setErrorMessage(getErrorMessage(error, "Could not sign in. Check your credentials and try again."));
    } finally {
      setIsSubmitting(false);
    }
  }

  async function verifyTotp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    const code = totpCode.trim();
    if (!/^\d{6}$/.test(code)) {
      setErrorMessage("Enter the current 6-digit code from your authenticator app.");
      return;
    }

    setIsSubmitting(true);
    try {
      const request: VerifyAdminTotpRequest = { challengeToken, totpCode: code };
      const { data } = await axiosClient.post<AdminLoginResponse>(
        ENDPOINTS.auth.verifyAdminTotp,
        request,
      );

      if (data.user?.role !== "ADMIN") {
        setErrorMessage("This account does not have administrator access.");
        setChallengeToken("");
        setTotpCode("");
        setStep("credentials");
        return;
      }

      if (!data.accessToken || !data.refreshToken) {
        setErrorMessage("The server did not return valid session tokens. Please try again.");
        return;
      }

      setAdminSession(data.accessToken, data.refreshToken);
      navigate("/", { replace: true });
    } catch (error) {
      setErrorMessage(getErrorMessage(error, "The authenticator code could not be verified."));
    } finally {
      setIsSubmitting(false);
    }
  }

  function restartLogin() {
    setStep("credentials");
    setChallengeToken("");
    setTotpCode("");
    setPassword("");
    setErrorMessage("");
  }

  if (isAdminAuthenticated) return <Navigate to="/" replace />;

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10 text-slate-900">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl shadow-black/30 md:grid-cols-2">
        <section className="relative hidden min-h-155 flex-col justify-between overflow-hidden bg-blue-700 p-10 text-white md:flex">
          <div className="absolute -right-24 -top-20 h-80 w-80 rounded-full border-40 border-white/10" />
          <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-cyan-400/20 blur-2xl" />
          <div className="relative">
            <DosthLogo className="h-12 w-12 rounded-2xl bg-white p-2" />
            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.24em] text-blue-100">
              Dosth Admin
            </p>
            <h1 className="mt-4 max-w-sm text-4xl font-semibold leading-tight">
              A clearer view of your operations.
            </h1>
          </div>
          <div className="relative rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
            <p className="text-sm leading-6 text-blue-50">
              Manage bookings, helpers, and customers with secure, two-step administrator sign-in.
            </p>
          </div>
        </section>

        <section className="flex min-h-140 flex-col justify-center px-6 py-12 sm:px-12 md:px-14">
          <div className="mb-10 md:hidden">
            <DosthLogo className="h-11 w-11 rounded-xl" />
            <p className="mt-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">
              Dosth Admin
            </p>
          </div>

          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">
            Secure administrator access
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
            {step === "credentials" ? "Welcome back" : "Two-factor verification"}
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            {step === "credentials"
              ? "Sign in with your admin username and password."
              : "Open Google Authenticator or Microsoft Authenticator and enter the current 6-digit code."}
          </p>

          <form
            className="mt-8 space-y-5"
            onSubmit={step === "credentials" ? submitCredentials : verifyTotp}
            noValidate
          >
            {step === "credentials" ? (
              <>
                <label className="block text-sm font-medium text-slate-700" htmlFor="username">
                  Admin username
                  <input
                    autoComplete="username"
                    autoFocus
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                    id="username"
                    name="username"
                    onChange={(event) => setUsername(event.target.value)}
                    placeholder="Enter your username"
                    required
                    type="text"
                    value={username}
                  />
                </label>
                <label className="block text-sm font-medium text-slate-700" htmlFor="password">
                  Password
                  <input
                    autoComplete="current-password"
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                    id="password"
                    name="password"
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    required
                    type="password"
                    value={password}
                  />
                </label>
              </>
            ) : (
              <>
                <label className="block text-sm font-medium text-slate-700" htmlFor="totp">
                  Authenticator code
                  <input
                    autoComplete="one-time-code"
                    autoFocus
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-lg tracking-[0.35em] text-slate-950 outline-none transition placeholder:tracking-normal placeholder:text-slate-400 focus:border-blue-600 focus:ring-4 focus:ring-blue-100"
                    id="totp"
                    inputMode="numeric"
                    maxLength={6}
                    name="totp"
                    onChange={(event) => setTotpCode(event.target.value.replace(/\D/g, ""))}
                    placeholder="000000"
                    required
                    type="text"
                    value={totpCode}
                  />
                </label>
                <button
                  className="text-sm font-medium text-blue-700 hover:text-blue-800"
                  onClick={restartLogin}
                  type="button"
                >
                  Back to username and password
                </button>
              </>
            )}

            {errorMessage && <p className="text-sm text-red-700" role="alert">{errorMessage}</p>}

            <button
              className="flex w-full items-center justify-center rounded-xl bg-blue-700 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isSubmitting}
              type="submit"
            >
              {isSubmitting
                ? "Please wait..."
                : step === "credentials"
                  ? "Continue to authenticator"
                  : "Verify and sign in"}
            </button>
          </form>

          <p className="mt-8 text-center text-xs leading-5 text-slate-400">
            Access is limited to authorized administrator accounts.
          </p>
        </section>
      </div>
    </main>
  );
}
