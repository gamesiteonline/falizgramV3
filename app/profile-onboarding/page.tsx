import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";

export default function ProfileOnboardingPage() {
  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [country, setCountry] = useState("TZ");
  const [selectedBadge, setSelectedBadge] = useState("free");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const router = useRouter();
  const { data: { user } } = await supabase.auth.getUser();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!agreeTerms) {
      setError("Please agree to terms and conditions");
      return;
    }

    const badgeType = selectedBadge === 'free' ? 'free' : 'paid';
    const badgeReason = selectedBadge === 'free' ? 'famous_person' : 'purchased';
    
    const { error } = await supabase
      .from("profiles")
      .insert({
        id: user.id,
        display_name: displayName,
        bio: bio,
        country_code: country,
        badge_type: badgeType,
        badge_reason: badgeReason,
        follower_count: 0,
        following_count: 0,
        post_count: 0,
      })

    if (error) {
      setError(error.message);
    } else {
      router.push("/dashboard");
    }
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
            <p className="text-zinc-300 text-sm">Complete your profile</p>
          </div>

          <div className="w-full flex items-center my-8">
            <span className="w-1/2 h-px bg-zinc-700"></span>
            <span className="text-zinc-500 text-xs mx-2">or continue with</span>
            <span className="w-1/2 h-px bg-zinc-700"></span>
          </div>

          <form onSubmit={handleSubmit} className="w-full space-y-6">
            <div>
              <label htmlFor="displayName" className="block text-sm font-medium text-zinc-300 mb-2">
                Display name
              </label>
              <input
                id="displayName"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder "Your display name"
                className="w-full rounded-lg border border-zinc-600 bg-zinc-900/50 px-4 py-3 text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                required
                autoComplete="name"
              />
            </div>

            <div>
              <label htmlFor="bio" className="block text-sm font-medium text-zinc-300 mb-2">
                Bio
              </label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder "Tell us about yourself"
                className="w-full rounded-lg border border-zinc-600 bg-zinc-900/50 px-4 py-3 text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                required
                autoComplete="bio"
              />
            </div>

            <div>
              <label htmlFor="country" className="block text-sm font-medium text-zinc-300 mb-2">
                Country
              </label>
              <select
                id="country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full rounded-lg border border-zinc-600 bg-zinc-900/50 px-4 py-3 text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
                required
              >
                <option value="TZ">Tanzania</option>
                <option value="KE">Kenya</option>
                <option value="UG">Uganda</option>
                <option value="RW">Rwanda</option>
                <option>Other</option>
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-zinc-300 mb-1">
                Select Badge Type
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedBadge('free')}
                  className={`rounded-lg border border-purple-500/50 px-3 py-1.5 text-sm text-purple-400 hover:bg-purple-500/20 transition-colors ${
                    selectedBadge === 'free' ? 'bg-purple-600 text-white' : 'text-purple-300'
                  }`}
                >
                  Free (Famous Person)
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedBadge('paid')}
                  className={`rounded-lg border border-purple-500/50 px-3 py-1.5 text-sm text-purple-400 hover:bg-purple-500/20 transition-colors ${
                    selectedBadge === 'paid' ? 'bg-purple-600 text-white' : 'text-purple-300'
                  }`}
                >
                  Paid (2500 TSH)
                </button>
              </div>
              <p className="text-sm text-zinc-400 mt-1">
                Free for famous persons / Paid for regular users
              </p>
            </div>

            <div className="mb-6">
              <div className="flex items-start items-baseline">
                <input
                  type="checkbox" 
                  id="terms" 
                  checked={agreeTerms} 
                  onChange={(e) => setAgreeTerms(e.target.checked)} 
                  className="w-4 h-4 bg-purple-600 border border-white rounded p-1 focus-outline-none"
                />
                <span className="ml-3 text-white text-sm">
                  I agree to the <a href="#" className="font-medium text-purple-400 hover:underline">Terms of Service</a> and <a href="#" className="font-medium text-purple-400 hover:underline">Privacy Policy</a>
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-purple-600/20">
              <button
                type="submit"
                className="w-full rounded-lg bg-purple-600 px-6 py-3 text-white font-medium text-sm font-bold hover:bg-purple-700 hover:transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Complete Profile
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
