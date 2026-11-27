import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      router.push("/dashboard");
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
            <p className="text-zinc-300 text-sm">Stream. Chat. Connect.</p>
          </div>

          <div className="w-full flex items-center my-8">
            <span className="w-1/2 h-px bg-zinc-700"></span>
            <span className="text-zinc-500 text-xs mx-2">or continue with</span>
            <span className="w-1/2 h-px bg-zinc-700"></span>
          </div>

          <form onSubmit={handleLogin} className="w-full space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-zinc-300 mb-2">
                Email address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@stream.example.com"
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
                placeholder "••••••••"
                className="w-full rounded-lg border border-zinc-600 bg-zinc-900/50 px-4 py-3 text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                required
                autoComplete="password"
              />
            </div>

            <div className="flex items-center justify-between">
              <button
                type="submit"
                className="w-full rounded-lg bg-purple-600 px-6 py-3 text-white font-medium text-sm font-bold hover:bg-purple-700 hover:transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </button>
            </div>

            <div className="text-center text-sm text-zinc-400">
              <a
                href="/signup"
                className="underline hover:text-zinc-200 transition-colors"
              >
                Create an account
              </a>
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
