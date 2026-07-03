import React, { useContext, useState } from 'react';
import { WorkContext } from '../context/WorkContext';
import { Trash2, Edit2, Save, X, Download } from 'lucide-react';

const BREAK_REASONS = [
    'Tea',
    'Lunch',
    'Walk',
    'Meeting',
    'Phone call',
    'Bathroom',
    'Custom',
];

function History() {
    const { sessions, editSession, deleteSession, darkMode } =
        useContext(WorkContext);
    const [editingIndex, setEditingIndex] = useState(null);
    const [editData, setEditData] = useState({});
    const [showCustomReason, setShowCustomReason] = useState(false);

    const formatTime = (date) => {
        return new Date(date).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
        });
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    const formatDuration = (minutes) => {
        const hours = Math.floor(minutes / 60);
        const mins = Math.floor(minutes % 60);
        if (hours > 0) {
            return `${hours}h ${mins}m`;
        }
        return `${mins}m`;
    };

    const startEdit = (index, session) => {
        setEditingIndex(index);
        setEditData({ ...session });
        setShowCustomReason(
            session.reason &&
                !BREAK_REASONS.slice(0, 6).includes(session.reason)
        );
    };

    const saveEdit = (index) => {
        editSession(index, editData);
        setEditingIndex(null);
        setEditData({});
        setShowCustomReason(false);
    };

    const cancelEdit = () => {
        setEditingIndex(null);
        setEditData({});
        setShowCustomReason(false);
    };

    const exportSessions = (format) => {
        let content, filename;

        if (format === 'json') {
            content = JSON.stringify(sessions, null, 2);
            filename = `sessions-${new Date().toISOString().split('T')[0]}.json`;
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
                formatDate(s.start),
                s.type,
                formatTime(s.start),
                formatTime(s.end),
                formatDuration(s.duration),
                s.reason || '-',
            ]);

            content = [headers, ...rows]
                .map((row) => row.map((cell) => `"${cell}"`).join(','))
                .join('\n');
            filename = `sessions-${new Date().toISOString().split('T')[0]}.csv`;
        }

        const blob = new Blob([content], {
            type: format === 'json' ? 'application/json' : 'text/csv',
        });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.click();
        URL.revokeObjectURL(url);
    };

    const groupedSessions = sessions.reduce((acc, session, index) => {
        const date = formatDate(session.start);
        if (!acc[date]) {
            acc[date] = [];
        }
        acc[date].push({ ...session, index });
        return acc;
    }, {});

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-start">
                <div>
                    <h1
                        className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}
                    >
                        Session History
                    </h1>
                    <p
                        className={`mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                    >
                        View, edit, and delete your work sessions
                    </p>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={() => exportSessions('json')}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                    >
                        <Download className="w-4 h-4" />
                        JSON
                    </button>
                    <button
                        onClick={() => exportSessions('csv')}
                        className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                    >
                        <Download className="w-4 h-4" />
                        CSV
                    </button>
                </div>
            </div>

            {sessions.length === 0 ? (
                <div
                    className={`text-center py-12 rounded-lg ${
                        darkMode ? 'bg-slate-800' : 'bg-gray-100'
                    }`}
                >
                    <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
                        No sessions recorded yet. Start tracking your work!
                    </p>
                </div>
            ) : (
                <div className="space-y-6">
                    {Object.entries(groupedSessions).map(
                        ([date, daySessions]) => (
                            <div
                                key={date}
                                className={`rounded-lg p-6 ${
                                    darkMode
                                        ? 'bg-slate-800'
                                        : 'bg-white shadow-md'
                                }`}
                            >
                                <h2
                                    className={`text-lg font-semibold mb-4 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}
                                >
                                    {date}
                                </h2>

                                <div className="space-y-3">
                                    {daySessions.map(
                                        ({ index, ...session }) => (
                                            <div
                                                key={index}
                                                className={`flex items-center justify-between p-4 rounded-lg ${
                                                    editingIndex === index
                                                        ? darkMode
                                                            ? 'bg-slate-700'
                                                            : 'bg-blue-50'
                                                        : darkMode
                                                          ? 'bg-slate-700 hover:bg-slate-600'
                                                          : 'bg-gray-50 hover:bg-gray-100'
                                                } transition`}
                                            >
                                                {editingIndex === index ? (
                                                    <div className="flex-1 space-y-3">
                                                        <div className="grid grid-cols-2 gap-4">
                                                            <div>
                                                                <label
                                                                    className={`text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
                                                                >
                                                                    Start Time
                                                                </label>
                                                                <input
                                                                    type="datetime-local"
                                                                    value={new Date(
                                                                        editData.start
                                                                    )
                                                                        .toISOString()
                                                                        .slice(
                                                                            0,
                                                                            16
                                                                        )}
                                                                    onChange={(
                                                                        e
                                                                    ) =>
                                                                        setEditData(
                                                                            {
                                                                                ...editData,
                                                                                start: new Date(
                                                                                    e
                                                                                        .target
                                                                                        .value
                                                                                ),
                                                                            }
                                                                        )
                                                                    }
                                                                    className={`w-full mt-1 px-3 py-2 rounded-lg border ${
                                                                        darkMode
                                                                            ? 'bg-slate-600 border-slate-500 text-white'
                                                                            : 'bg-white border-gray-300'
                                                                    }`}
                                                                />
                                                            </div>
                                                            <div>
                                                                <label
                                                                    className={`text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
                                                                >
                                                                    End Time
                                                                </label>
                                                                <input
                                                                    type="datetime-local"
                                                                    value={new Date(
                                                                        editData.end
                                                                    )
                                                                        .toISOString()
                                                                        .slice(
                                                                            0,
                                                                            16
                                                                        )}
                                                                    onChange={(
                                                                        e
                                                                    ) =>
                                                                        setEditData(
                                                                            {
                                                                                ...editData,
                                                                                end: new Date(
                                                                                    e
                                                                                        .target
                                                                                        .value
                                                                                ),
                                                                            }
                                                                        )
                                                                    }
                                                                    className={`w-full mt-1 px-3 py-2 rounded-lg border ${
                                                                        darkMode
                                                                            ? 'bg-slate-600 border-slate-500 text-white'
                                                                            : 'bg-white border-gray-300'
                                                                    }`}
                                                                />
                                                            </div>
                                                        </div>

                                                        {editData.type ===
                                                            'break' && (
                                                            <div>
                                                                <label
                                                                    className={`text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
                                                                >
                                                                    Break Reason
                                                                </label>
                                                                <select
                                                                    value={
                                                                        editData.reason ||
                                                                        ''
                                                                    }
                                                                    onChange={(
                                                                        e
                                                                    ) => {
                                                                        if (
                                                                            e
                                                                                .target
                                                                                .value ===
                                                                            'Custom'
                                                                        ) {
                                                                            setShowCustomReason(
                                                                                true
                                                                            );
                                                                            setEditData(
                                                                                {
                                                                                    ...editData,
                                                                                    reason: '',
                                                                                }
                                                                            );
                                                                        } else {
                                                                            setShowCustomReason(
                                                                                false
                                                                            );
                                                                            setEditData(
                                                                                {
                                                                                    ...editData,
                                                                                    reason: e
                                                                                        .target
                                                                                        .value,
                                                                                }
                                                                            );
                                                                        }
                                                                    }}
                                                                    className={`w-full mt-1 px-3 py-2 rounded-lg border ${
                                                                        darkMode
                                                                            ? 'bg-slate-600 border-slate-500 text-white'
                                                                            : 'bg-white border-gray-300'
                                                                    }`}
                                                                >
                                                                    <option value="">
                                                                        Select
                                                                        reason
                                                                    </option>
                                                                    {BREAK_REASONS.map(
                                                                        (
                                                                            reason
                                                                        ) => (
                                                                            <option
                                                                                key={
                                                                                    reason
                                                                                }
                                                                                value={
                                                                                    reason
                                                                                }
                                                                            >
                                                                                {
                                                                                    reason
                                                                                }
                                                                            </option>
                                                                        )
                                                                    )}
                                                                </select>

                                                                {showCustomReason && (
                                                                    <input
                                                                        type="text"
                                                                        placeholder="Enter custom reason"
                                                                        value={
                                                                            editData.reason ||
                                                                            ''
                                                                        }
                                                                        onChange={(
                                                                            e
                                                                        ) =>
                                                                            setEditData(
                                                                                {
                                                                                    ...editData,
                                                                                    reason: e
                                                                                        .target
                                                                                        .value,
                                                                                }
                                                                            )
                                                                        }
                                                                        className={`w-full mt-2 px-3 py-2 rounded-lg border ${
                                                                            darkMode
                                                                                ? 'bg-slate-600 border-slate-500 text-white'
                                                                                : 'bg-white border-gray-300'
                                                                        }`}
                                                                    />
                                                                )}
                                                            </div>
                                                        )}
                                                    </div>
                                                ) : (
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <span
                                                                className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                                                    session.type ===
                                                                    'work'
                                                                        ? 'bg-green-100 text-green-800'
                                                                        : 'bg-amber-100 text-amber-800'
                                                                }`}
                                                            >
                                                                {session.type.toUpperCase()}
                                                            </span>
                                                            <span
                                                                className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                                                            >
                                                                {formatTime(
                                                                    session.start
                                                                )}{' '}
                                                                -{' '}
                                                                {formatTime(
                                                                    session.end
                                                                )}
                                                            </span>
                                                        </div>
                                                        <div className="flex gap-4">
                                                            <span
                                                                className={
                                                                    darkMode
                                                                        ? 'text-gray-300'
                                                                        : 'text-gray-700'
                                                                }
                                                            >
                                                                {formatDuration(
                                                                    session.duration
                                                                )}
                                                            </span>
                                                            {session.reason && (
                                                                <span
                                                                    className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                                                                >
                                                                    {
                                                                        session.reason
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                )}

                                                <div className="flex gap-2">
                                                    {editingIndex === index ? (
                                                        <>
                                                            <button
                                                                onClick={() =>
                                                                    saveEdit(
                                                                        index
                                                                    )
                                                                }
                                                                className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                                                            >
                                                                <Save className="w-4 h-4" />
                                                            </button>
                                                            <button
                                                                onClick={
                                                                    cancelEdit
                                                                }
                                                                className="p-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                                                            >
                                                                <X className="w-4 h-4" />
                                                            </button>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <button
                                                                onClick={() =>
                                                                    startEdit(
                                                                        index,
                                                                        session
                                                                    )
                                                                }
                                                                className={`p-2 rounded-lg transition ${
                                                                    darkMode
                                                                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                                                                        : 'bg-blue-500 text-white hover:bg-blue-600'
                                                                }`}
                                                            >
                                                                <Edit2 className="w-4 h-4" />
                                                            </button>
                                                            <button
                                                                onClick={() =>
                                                                    deleteSession(
                                                                        index
                                                                    )
                                                                }
                                                                className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                            </button>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        )
                                    )}
                                </div>
                            </div>
                        )
                    )}
                </div>
            )}
        </div>
    );
}

export default History;
