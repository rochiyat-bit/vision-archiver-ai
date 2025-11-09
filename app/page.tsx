import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-white">
      <main className="container mx-auto px-4 py-16 text-center">
        <h1 className="mb-6 text-6xl font-bold text-gray-900">
          Vision Achiever AI
        </h1>
        <p className="mb-8 text-xl text-gray-600 max-w-2xl mx-auto">
          Transform your long-term visions into daily actionable tasks.
          <br />
          A sophisticated goal management system powered by AI.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/login"
            className="rounded-lg bg-blue-600 px-8 py-3 text-white font-semibold hover:bg-blue-700 transition"
          >
            Get Started
          </Link>
          <Link
            href="/pricing"
            className="rounded-lg border-2 border-blue-600 px-8 py-3 text-blue-600 font-semibold hover:bg-blue-50 transition"
          >
            View Pricing
          </Link>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold mb-2">Vision to Victory</h3>
            <p className="text-gray-600">
              Break down ambitious visions into achievable goals, milestones, and daily tasks
            </p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="text-4xl mb-4">🍅</div>
            <h3 className="text-xl font-semibold mb-2">Focus Time</h3>
            <p className="text-gray-600">
              Integrated Pomodoro timer to track deep work sessions and boost productivity
            </p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-2">Track Progress</h3>
            <p className="text-gray-600">
              Visual analytics and insights to celebrate wins and stay motivated
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
