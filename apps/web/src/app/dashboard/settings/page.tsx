export default function DashboardSettingsPage() {
  return (
    <div className="max-w-3xl">
      <h2 className="text-2xl font-semibold text-gray-900 mb-2">Settings</h2>
      <p className="text-gray-500 mb-8">Configure your workspace preferences.</p>

      <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-5">
        <div>
          <p className="text-sm font-medium text-gray-900">Workspace name</p>
          <p className="text-sm text-gray-500 mt-1">OwlSpire Workspace</p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-900">Default timezone</p>
          <p className="text-sm text-gray-500 mt-1">UTC+7</p>
        </div>
      </div>
    </div>
  );
}
