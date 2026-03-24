import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        <span className="text-xl font-bold text-gray-900">OwlSpire</span>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
          >
            Get started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-4 pt-24 pb-32">
        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-gray-900 max-w-3xl leading-tight">
          Ship faster with{' '}
          <span className="text-indigo-600">OwlSpire</span>
        </h1>
        <p className="mt-6 text-xl text-gray-500 max-w-xl">
          The modern platform for teams who want to move fast without breaking things.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/signup"
            className="rounded-lg bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 transition-colors"
          >
            Start for free
          </Link>
          <Link
            href="/login"
            className="rounded-lg border border-gray-300 px-8 py-3 text-base font-medium text-gray-700 hover:border-gray-400 hover:text-gray-900 transition-colors"
          >
            Sign in
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-5xl mx-auto grid sm:grid-cols-3 gap-8">
          {[
            {
              title: 'Fast by default',
              description: 'Built on a modern stack so your team can iterate quickly and confidently.',
            },
            {
              title: 'Team-ready',
              description: 'Multi-tenant from day one — invite your team and start collaborating immediately.',
            },
            {
              title: 'Secure & reliable',
              description: 'JWT-based authentication, refresh tokens, and role-based access built in.',
            },
          ].map((f) => (
            <div key={f.title} className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} OwlSpire. All rights reserved.
      </footer>
    </main>
  );
}
