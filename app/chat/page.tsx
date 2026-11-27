import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";

export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [user] = await supabase.auth.getUser();

  useEffect(() => {
    const fetchMessages = async () => {
      const { data, error } = await supabase
        .from('chat_messages')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(30);
      
      if (data) {
        setMessages(data);
      }
    };

    fetchMessages();

    // Subscribe to new messages
    const channel = supabase
      .channel('chat')
      .on('postgres_changes', { event: 'INSERT', table: 'chat_messages' }, (newMessage) => {
        setMessages(prev => [...prev, newMessage]);
      })
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, []);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const { error } = await supabase
      .from('chat_messages')
      .insert({
        stream_id: 'current', // In real app, would be current stream ID
        sender_id: user?.id,
        message: message,
        message_type: 'text',
      });

    if (error) {
      setError(error.message);
    } else {
      setMessage('');
    }
  };

  return (
    <min-h-screen>
      <div className="min-h-screen bg-gray-900 p-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold text-purple-600 mb-6">Chat</h1>
          
          <div className="h-80 bg-purple-900/50 rounded-b overflow-auto mb-4">
            {messages.map((msg) => (
              <div className="p-3 mb-2 rounded-bg-purple-800/50">
                <p className="text-zinc-300 text-sm">{msg.message}</p>
                <p className="text-xs text-zinc-400">{new Date(msg.created_at).toLocaleTimeString()}</p>
              </div>
            ))}
          </div>

          <form onSubmit={sendMessage} className="pt-4 border-t border-purple-600/20">
            <div className="flex gap-2">
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 bg-purple-800/50 border border-purple-500/20 rounded px-3 py-2 text-white"
              />
              <button
                type="submit"
                className="bg-purple-600 px-3 py-2 text-white rounded"
              >
                Send
              </button>
            </div>
          </form>
        </div>
      </min-h-screen>
    );
  }
