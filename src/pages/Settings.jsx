import React, { useContext, useState } from 'react';
import { AlertCircle, Download, Trash2, Settings } from 'lucide-react';
import { WorkContext } from '../context/WorkContext';

function SettingsPage() {
    const { sessions, darkMode, setSessions } = useContext(WorkContext);
    const [targetHours, setTargetHours] = useState(8);
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const [showClearConfirm, setShowClearConfirm] = useState(false);

    const handleExport = (format) => {
        if (format === 'json') {
            const dataStr = JSON.stringify(sessions, null, 2);
            const dataBlob = new Blob([dataStr], { type: 'application/json' });
            const url = URL.createObjectURL(dataBlob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `work-sessions-${new Date().toISOString().split('T')[0]}.json`;
            link.click();
            URL.revokeObjectURL(url);
        } else if (format === 'csv') {
            const headers = [
                'Date',
                'Type',
                'Start Time',
                'End Time',
                'Duration',
                'Reason',
            ];
            const rows = sessions.map((s) => [
                new Date(s.start).toLocaleDateString(),
                s.type,
                new Date(s.start).toLocaleTimeString(),
                new Date(s.end).toLocaleTimeString(),
                s.duration,
                s.reason || '-',
            ]);

            const csv = [headers, ...rows]
                .map((row) => row.map((cell) => `"${cell}"`).join(','))
                .join('\n');
            const dataBlob = new Blob([csv], { type: 'text/csv' });
            const url = URL.createObjectURL(dataBlob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `work-sessions-${new Date().toISOString().split('T')[0]}.csv`;
            link.click();
            URL.revokeObjectURL(url);
        }
    };

    const handleClearData = () => {
        setSessions([]);
        localStorage.removeItem('workSessions');
        setShowClearConfirm(false);
    };

    return (
        <div className={`space-y-8 max-w-2xl ${darkMode ? 'text-white' : ''}`}>
            <div>
                <h1
                    className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}
                >
                    Settings
                </h1>
                <p
                    className={`mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                >
                    Manage your preferences and data
                </p>
            </div>

            {/* Target Hours */}
            <div
                className={`rounded-lg p-6 ${darkMode ? 'bg-slate-800' : 'bg-white shadow-md'}`}
            >
                <h2
                    className={`text-lg font-semibold mb-4 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}
                >
                    <Settings className="w-5 h-5" />
                    Daily Target Hours
                </h2>
                <div className="space-y-4">
                    <input
                        type="range"
                        min="4"
                        max="12"
                        value={targetHours}
                        onChange={(e) =>
                            setTargetHours(parseInt(e.target.value))
                        }
                        className="w-full"
                    />
                    <div className="flex justify-between items-center">
                        <span
                            className={
                                darkMode ? 'text-gray-400' : 'text-gray-600'
                            }
                        >
                            Target work hours per day
                        </span>
                        <span
                            className={`text-2xl font-bold ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}
                        >
                            {targetHours}h
                        </span>
                    </div>
                </div>
            </div>

            {/* Notifications */}
            <div
                className={`rounded-lg p-6 ${darkMode ? 'bg-slate-800' : 'bg-white shadow-md'}`}
            >
                <h2
                    className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}
                >
                    Notifications
                </h2>
                <div className="flex items-center justify-between">
                    <div>
                        <p
                            className={`font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}
                        >
                            Enable Notifications
                        </p>
                        <p
                            className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                        >
                            Get alerts when you complete your daily goal
                        </p>
                    </div>
                    <input
                        type="checkbox"
                        checked={notificationsEnabled}
                        onChange={(e) =>
                            setNotificationsEnabled(e.target.checked)
                        }
                        className="w-5 h-5 cursor-pointer"
                    />
                </div>
            </div>

            {/* Export Data */}
            <div
                className={`rounded-lg p-6 ${darkMode ? 'bg-slate-800' : 'bg-white shadow-md'}`}
            >
                <h2
                    className={`text-lg font-semibold mb-4 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}
                >
                    <Download className="w-5 h-5" />
                    Export Data
                </h2>
                <p
                    className={`mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                >
                    Download all your work sessions in your preferred format
                </p>
                <div className="flex gap-3">
                    <button
                        onClick={() => handleExport('json')}
                        className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
                            darkMode
                                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                                : 'bg-blue-500 hover:bg-blue-600 text-white'
                        }`}
                    >
                        <Download className="w-4 h-4" />
                        Export JSON
                    </button>
                    <button
                        onClick={() => handleExport('csv')}
                        className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
                            darkMode
                                ? 'bg-green-600 hover:bg-green-700 text-white'
                                : 'bg-green-500 hover:bg-green-600 text-white'
                        }`}
                    >
                        <Download className="w-4 h-4" />
                        Export CSV
                    </button>
                </div>
            </div>

            {/* Clear Data */}
            <div
                className={`rounded-lg p-6 ${darkMode ? 'bg-red-900 border-2 border-red-700' : 'bg-red-50 border-2 border-red-200'}`}
            >
                <h2
                    className={`text-lg font-semibold mb-4 flex items-center gap-2 ${darkMode ? 'text-red-200' : 'text-red-800'}`}
                >
                    <AlertCircle className="w-5 h-5" />
                    Danger Zone
                </h2>
                <p
                    className={`mb-4 ${darkMode ? 'text-red-300' : 'text-red-700'}`}
                >
                    Clearing data will permanently delete all your sessions.
                    This action cannot be undone.
                </p>
                {!showClearConfirm ? (
                    <button
                        onClick={() => setShowClearConfirm(true)}
                        className={`${
                            darkMode
                                ? 'bg-red-600 hover:bg-red-700'
                                : 'bg-red-600 hover:bg-red-700'
                        } text-white px-6 py-3 rounded-lg font-semibold transition flex items-center gap-2`}
                    >
                        <Trash2 className="w-4 h-4" />
                        Clear All Data
                    </button>
                ) : (
                    <div className="space-y-3">
                        <p
                            className={`font-semibold ${darkMode ? 'text-red-200' : 'text-red-800'}`}
                        >
                            Are you sure? This cannot be undone.
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={handleClearData}
                                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition"
                            >
                                Yes, Clear All
                            </button>
                            <button
                                onClick={() => setShowClearConfirm(false)}
                                className={`${darkMode ? 'bg-slate-700 hover:bg-slate-600' : 'bg-gray-300 hover:bg-gray-400'} px-4 py-2 rounded-lg font-semibold transition`}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Info */}
            <div
                className={`rounded-lg p-6 ${
                    darkMode
                        ? 'bg-blue-900 border-2 border-blue-700'
                        : 'bg-blue-50 border-2 border-blue-200'
                }`}
            >
                <h3
                    className={`font-semibold mb-2 ${darkMode ? 'text-blue-200' : 'text-blue-900'}`}
                >
                    💡 Tip
                </h3>
                <p
                    className={`text-sm ${darkMode ? 'text-blue-300' : 'text-blue-800'}`}
                >
                    Your data is stored locally in your browser using
                    localStorage. It won't sync across devices. Export your data
                    regularly as a backup!
                </p>
            </div>

            {/* Backend Status */}
            <div
                className={`rounded-lg p-6 ${
                    darkMode
                        ? 'bg-slate-800 border-2 border-slate-700'
                        : 'bg-gray-50 border-2 border-gray-200'
                }`}
            >
                <h3
                    className={`font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}
                >
                    🚀 MongoDB Integration
                </h3>
                <p
                    className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                >
                    Backend server with MongoDB integration is ready. Configure
                    your MongoDB URI in the .env file to enable cloud sync.
                </p>
            </div>
        </div>
    );
}

export default SettingsPage;
