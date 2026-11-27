import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";

export default function StreamPage() {
  const [streams, setStreams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStreams();
  }, []);

  const fetchStreams = async () => {
    const { data, error } = await supabase
      .from('streams')
      .select('*')
      .eq('status', 'online')
      .order('viewer_count', { ascending: false });

    if (error) {
      console.error(error);
      setStreams([]);
    } else {
      setStreams(data);
    }
    setLoading(false);
  };

  return (
    <min-h-screen>
      <div className="min-h-screen bg-gray-900 p-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold text-purple-600 mb-6">Live Streams</h1>
          
          {loading ? (
            <p className="text-zinc-400 text-lg">Loading streams...</p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {streams.map((stream) => (
                <div key={stream.id} className="rounded-lg bg-purple-900/50 p-4 hover:bg-purple-900/60 transition-colors">
                  <div className="h-40 bg-purple-800/50 rounded-md overflow-hidden mb-4">
                    <img
                      src="${stream.thumbnail_url}"
                      alt="${stream.title}"
                      className="w-full h-40 object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-purple-400 font-medium">{stream.title}</h3>
                    <p className="text-zinc-400 text-sm mb-1">{stream.category}</p>
                    <p className="text-zinc-300 text-sm">👁️ {stream.viewer_count} viewers</p>
                  </div>
                  <button
                    className="mt-2 rounded-lg bg-purple-600 px-3 py-1 text-sm text-white hover:bg-purple-700 transition-colors"
                    onClick={() => alert(`Watch: ${stream.title}`)}
                  >
                    Watch
                  </button>
                </div>
              ))}
            </div>
          )}
          <div className="mt-6">
            <button
              className="rounded-lg bg-purple-600 px-4 py-2 text-white font-medium hover:bg-purple-700 transition-colors"
              onClick={() => alert('Go Live')}
            >
              Go Live
            </button>
            <button
              className="rounded-lg border border-purple-500 px-4 py-2 text-purple-600 font-medium hover:bg-purple-500 transition-colors"
            >
              Browse All
            </button>
          </div>
        </div>
      </min-h-screen>
    );
  }
