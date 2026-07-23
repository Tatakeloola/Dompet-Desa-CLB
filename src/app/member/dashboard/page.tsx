export default function MemberDashboard() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Dashboard Member
        </h1>
        <p className="text-gray-600 text-sm mt-1">
          Selamat datang di DOMPET DESA
        </p>
      </div>

      {/* Dashboard content will be added here */}
      <div className="bg-white rounded-lg shadow p-4 border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800 mb-2">
          Coming Soon
        </h2>
        <p className="text-gray-600 text-sm">
          Fitur dashboard member akan segera tersedia. Kembali lagi nanti!
        </p>
      </div>
    </div>
  );
}
