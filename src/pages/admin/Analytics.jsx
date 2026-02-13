import React, { useEffect, useState } from 'react';
import { Users, FileText, Database, Activity, Settings, Save } from 'lucide-react';

const Analytics = () => {
  const [stats, setStats] = useState({ users: 0, logs: 0, dbStatus: 'Connecting...' });
  const [logs, setLogs] = useState([]);
  const [gaId, setGaId] = useState('');
  const [loadingGa, setLoadingGa] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchDashboardData();
    fetchGaSettings();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const statsRes = await fetch('http://localhost:3001/api/stats');
      const statsData = await statsRes.json();
      if (statsData.data) setStats(statsData.data);

      const logsRes = await fetch('http://localhost:3001/api/logs');
      const logsData = await logsRes.json();
      if (logsData.data) setLogs(logsData.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setStats(prev => ({ ...prev, dbStatus: 'Error Connecting' }));
    }
  };

  const fetchGaSettings = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/settings/ga_measurement_id');
      const data = await res.json();
      if (data.data) setGaId(data.data);
    } catch (error) {
      console.error('Error fetching GA settings:', error);
    }
  };

  const saveGaSettings = async (e) => {
    e.preventDefault();
    setLoadingGa(true);
    setMessage('');
    try {
      const res = await fetch('http://localhost:3001/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: 'ga_measurement_id', value: gaId })
      });
      if (res.ok) {
        setMessage('Google Analytics ID berhasil disimpan.');
        // In a real app, you might inject the script here or reload
      } else {
        setMessage('Gagal menyimpan pengaturan.');
      }
    } catch (error) {
      setMessage('Terjadi kesalahan koneksi.');
    } finally {
      setLoadingGa(false);
    }
  };

  return (
    <div>
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard Analytics</h1>
        <p className="mt-2 text-sm text-gray-600">
          Pantau statistik dan kelola konten website NalarXR.
        </p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-blue-100 rounded-md p-3">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Total Users</dt>
                  <dd className="text-lg font-medium text-gray-900">{stats.users}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-green-100 rounded-md p-3">
                <FileText className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Total Logs</dt>
                  <dd className="text-lg font-medium text-gray-900">{stats.logs}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-purple-100 rounded-md p-3">
                <Database className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Database Status</dt>
                  <dd className="text-lg font-medium text-gray-900">{stats.dbStatus}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-yellow-100 rounded-md p-3">
                <Activity className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">System Health</dt>
                  <dd className="text-lg font-medium text-gray-900">Optimal</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Recent Activity Table */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Aktivitas Login Terakhir
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Action
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Timestamp
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {logs.length > 0 ? logs.map((log) => (
                  <tr key={log.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-8 w-8 bg-gray-200 rounded-full flex items-center justify-center">
                          <UserIcon className="h-4 w-4 text-gray-500" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{log.user_email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                        {log.action}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(log.timestamp).toLocaleString()}
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="3" className="px-6 py-4 text-center text-sm text-gray-500">
                      Belum ada aktivitas login.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Google Analytics Settings */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:px-6 border-b border-gray-200 flex justify-between items-center">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Google Analytics Configuration
            </h3>
            <Settings className="h-5 w-5 text-gray-400" />
          </div>
          <div className="p-6">
            <p className="text-sm text-gray-500 mb-4">
              Masukkan Measurement ID Google Analytics 4 (GA4) Anda untuk menghubungkan website dengan analitik. 
              Format ID biasanya diawali dengan "G-".
            </p>
            
            <form onSubmit={saveGaSettings} className="space-y-4">
              <div>
                <label htmlFor="ga_id" className="block text-sm font-medium text-gray-700">
                  Measurement ID
                </label>
                <div className="mt-1 relative rounded-md shadow-sm">
                  <input
                    type="text"
                    name="ga_id"
                    id="ga_id"
                    className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-3 pr-10 sm:text-sm border-gray-300 rounded-md py-2 border"
                    placeholder="G-XXXXXXXXXX"
                    value={gaId}
                    onChange={(e) => setGaId(e.target.value)}
                  />
                </div>
              </div>

              {message && (
                <div className={`text-sm ${message.includes('berhasil') ? 'text-green-600' : 'text-red-600'}`}>
                  {message}
                </div>
              )}

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={loadingGa}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                >
                  <Save className="mr-2 h-4 w-4" />
                  {loadingGa ? 'Menyimpan...' : 'Simpan Konfigurasi'}
                </button>
              </div>
            </form>

            {gaId && (
              <div className="mt-6 bg-blue-50 p-4 rounded-md border border-blue-100">
                <h4 className="text-sm font-medium text-blue-800 mb-2">Status Koneksi</h4>
                <p className="text-xs text-blue-600">
                  Measurement ID <strong>{gaId}</strong> tersimpan. Data analitik akan mulai muncul di dashboard Google Analytics Anda dalam 24-48 jam setelah traffic terdeteksi.
                </p>
                <a 
                  href="https://analytics.google.com/analytics/web/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-xs font-medium text-blue-700 hover:underline"
                >
                  Buka Google Analytics Dashboard &rarr;
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper Icon
function UserIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );
}

export default Analytics;
