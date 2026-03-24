export default function DashboardPage() {
  return (
    <div className="max-w-4xl">
      <h2 className="text-2xl font-semibold text-gray-900 mb-2">Overview</h2>
      <p className="text-gray-500 mb-8">Welcome to your OwlSpire dashboard.</p>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: 'Projects', value: '—' },
          { label: 'Team members', value: '—' },
          { label: 'Activity', value: '—' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl border border-gray-200 p-5">
            <p className="text-sm text-gray-500">{stat.label}</p>
            <p className="text-3xl font-semibold text-gray-900 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
