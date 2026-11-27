import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geoist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "faligram",
  description: "Social media app with verification badges",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-gray-900 text-white">
        <header className="border-b border-purple-600/20 bg-gray-900/80 backdrop-blur-sm sticky top-0 z-20">
          <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                src="/next.svg"
                alt="falizgram"
                className="h-8 w-auto dark:invert"
                width={32}
                height={32}
              />
              <span className="text-xl font-bold text-purple-600">faligram</span>
            </div>

            <nav className="hidden md:flex items-center gap-8">
              <a href="/" className={window.location.pathname === '/' ? 'text-white' : 'text-zinc-400 hover:text-purple-400 transition-colors'}>
                Home
              </a>
              <a href="/stream" className={window.location.pathname === '/stream' ? 'text-white' : 'text-zinc-400 hover:text-purple-400 transition-colors'>
                Stream
              </a>
              <a href="/chat" className={window.location.pathname === '/chat' ? 'text-white' : 'text-zinc-400 hover:text-purple-400 transition-colors'>
                Chat
              </a>
              <a href="/profile" className={window.location.pathname === '/profile' ? 'text-white' : 'text-zinc-400 hover:text-purple-400 transition-colors'>
                Profile
              </a>
              <a href="/profile-onboarding" className={window.location.pathname === '/profile-onboarding' ? 'text-white' : 'text-zinc-400 hover:text-purple-400 transition-colors'>
                Complete Profile
              </a>
            </nav>

            <div className="flex items-center gap-3">
              <button className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium hover:bg-purple-700 transition-colors">
                Create
              </button>
              <button
                className="rounded-full bg-gray-800/50 p-2 hover:bg-gray-800/80 transition-colors"
                aria-label="Profile"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 21v2h-2v-2a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v2H4v-2a2 2 0 0 0-2-2v2H2v2a2 2 0 0 0 2 2zm0 1h2v2h-2v-2zm0 4h2v2h-2v-2zm-2-6a2 2 0 1 1 0-4 2 2 0 0 1 0 4zM6 10a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H8v-2zm4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm3.5-3.07l-1.46 2H9.08l-1.46-2H5zm13.06 1.83l-1.46 2H15.94l-1.46-2H18z"/>
                </svg>
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4">
          {children}
        </main>

        <footer className="border-t border-purple-600/20 py-4 mt-auto text-sm text-zinc-500">
          <div className="max-w-7xl mx-auto px-4">
            <p className="text-center">
              © 2026 faligram • Built with Next.js
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
