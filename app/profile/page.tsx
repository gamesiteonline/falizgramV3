import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user);
      fetchBadges();
    });
    fetchBadges();
  }, []);

  const fetchBadges = async () => {
    const { data, error } = await supabase
      .from('badges')
      .select('*')
      .eq('user_id', user?.id)
      .eq('status', 'active');

    if (data) {
      setBadges(data);
    }
    setLoading(false);
  };

  return (
    <min-h-screen>
      <div className="min-h-screen bg-gray-900 p-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold text-purple-600 mb-6">My Profile</h1>
          
          {user && (
            <div className="mb-6">
              <h3 className="text-purple-400 text-sm font-medium">Welcome, {user.user?.email?.split('@')[0] || 'User'}</h3>
              <p className="text-zinc-400 text-sm">Welcome to faligram!</p>
            </div>
          )}

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            {/* Badge Cards */}
            {badges.map((badge) => (
              <div className="bg-purple-900/50 rounded-lg p-4 text-center">
                <div className="text-3xl text-purple-400 mb-2">
                  {/* Badge icon */}
                  <span>{badge.name.split(' ')[0][0]}</span>
                </div>
                <h4 className="text-purple-300 text-sm font-medium">{badge.name}</h3>
                <p className="text-zinc-400 text-xs">{badge.description}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            {/* User Stats */}
            <div className="bg-purple-900/50 rounded-lg p-4">
              <p className="text-purple-400 text-sm font-medium">Followers</p>
              <p className="text-2xl text-purple-300">0</p>
            </div>
            <div className="bg-purple-900/50 rounded-lg p-4">
              <p className="text-purple-400 text-sm font-medium">Following</p>
              <p className="text-2xl text-purple-300">0</p>
            </div>
            <div className="bg-purple-900/50 rounded-lg p-4">
              <p className="text-purple-400 text-sm font-medium">Posts</p>
              <p className="text-2xl text-purple-300">0</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <a
              href="/edit-profile"
              className="bg-purple-600 px-4 py-2 text-white font-medium hover:bg-purple-700 transition-colors rounded">
              Edit Profile
            </a>
            <a
              href="/settings"
              className="bg-purple-600/50 px-4 py-2 text-purple-400 text-sm hover:bg-purple-700/50 transition-colors rounded">
              Settings
            </a>
          </div>
        </div>
      </min-h-screen>
    );
  }
