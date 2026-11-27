export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-purple-600">faligram</h1>
        <p className="text-zinc-400 text-lg">Social media app with verification badges</p>
        <div className="mt-8">
          <a href="/login" className="rounded-lg bg-purple-600 px-6 py-3 text-white font-medium hover:bg-purple-700 transition-colors">
            Get Started
          </a>
        </div>
      </div>
    </div>
  )
}
