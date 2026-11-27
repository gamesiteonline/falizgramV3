import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (password !== confirmPassword) {
      setError("Passwords don't match");
      setLoading(false);
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else if (data.user) {
      router.push("/profile-onboarding");
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
        </div>
      </div>
    );
  }

  return (
    <min-h-screen>
      <div className="min-h-screen bg-gradient-to-b from-purple-600 via-purple-700 to-purple-800 flex items-center justify-center p-4">
        <div className="flex flex-col items-center max-w-md w-full space-y-8">
          <div>
            <img
              src="/next.svg"
              alt="falizgram"
              className="h-12 w-auto dark:invert"
              width={100}
              height={32}
            />
            <h1 className="text-3xl font-bold text-white tracking-tight">
              faligram
            </h1>
            <p className="text-zinc-300 text-sm">Register your account</p>
          </div>

          <div className="w-full flex items-center my-8">
            <span className="w-1/2 h-px bg-zinc-700"></span>
            <span className="text-zinc-500 text-xs mx-2">or continue with</span>
            <span className="w-1/2 h-px bg-zinc-700"></span>
          </div>

          <form onSubmit={handleSignup} className="w-full space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-zinc-300 mb-2">
                Display name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder "Your name"
                className="w-full rounded-lg border border-zinc-600 bg-zinc-900/50 px-4 py-3 text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                required
                autoComplete="name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-zinc-300 mb-2">
                Email address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder "name@stream.example.com"
                className="w-full rounded-lg border border-zinc-600 bg-zinc-900/50 px-4 py-3 text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                required
                autoComplete="email"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-zinc-300 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder "••••••••••••••••"
                className="w-full rounded-lg border border-zinc-600 bg-zinc-900/50 px-4 py-3 text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                required
                autoComplete="new-password"
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-zinc-300 mb-2">
                Confirm password
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder "••••••••••••••••"
                className="w-full rounded-lg border border-zinc-600 bg-zinc-900/50 px-4 py-3 text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                required
                autoComplete="new-password"
              />
            </div>

            <div className="flex items-center justify-between">
              <button
                type="submit"
                className="w-full rounded-lg bg-purple-600 px-6 py-3 text-white font-medium text-sm font-bold hover:bg-purple-700 hover:transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Creating account..." : "Sign Up"}
              </button>
            </div>

            <div className="text-center text-sm text-zinc-400">
              <p>
                Already have an account?{" "}
                <a
                  href="/login"
                  className="font-medium underline hover:text-zinc-200 transition-colors"
                >
                  Sign in
                </a>
              </p>
            </div>
          </form>

          <p className="text-zinc-500 text-xs mt-6">
            By continuing, you agree to our
            <span className="underline text-zinc-400 hover:text-zinc-200">Terms of Service</span>
            and
            <span className="underline text-zinc-400 hover:text-zinc-200">Privacy Policy</span>
          </p>
        </div>
      </min-h-screen>
    );
  }
