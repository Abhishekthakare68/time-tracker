import React, { useContext } from 'react';
import { Clock, Coffee } from 'lucide-react';
import { WorkContext } from '../context/WorkContext';

function Timeline({ sessions }) {
    const { darkMode } = useContext(WorkContext);

    const formatTime = (date) => {
        return new Date(date).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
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

    const sortedSessions = [...sessions].sort(
        (a, b) => new Date(a.start) - new Date(b.start)
    );

    return (
        <div
            className={`rounded-lg p-6 ${darkMode ? 'bg-slate-800' : 'bg-white shadow-md'}`}
        >
            <h2
                className={`text-lg font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-800'}`}
            >
                Daily Timeline
            </h2>

            {sortedSessions.length === 0 ? (
                <p
                    className={`text-center py-8 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}
                >
                    No sessions today yet. Start your day!
                </p>
            ) : (
                <div className="space-y-4">
                    {sortedSessions.map((session, index) => (
                        <div key={index} className="flex items-start gap-4">
                            <div className="flex flex-col items-center">
                                {session.type === 'work' ? (
                                    <Clock className="w-6 h-6 text-blue-600" />
                                ) : (
                                    <Coffee className="w-6 h-6 text-amber-600" />
                                )}
                                {index < sortedSessions.length - 1 && (
                                    <div
                                        className={`w-1 h-12 mt-2 ${darkMode ? 'bg-slate-700' : 'bg-gray-200'}`}
                                    ></div>
                                )}
                            </div>

                            <div className="flex-1 pt-1">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p
                                            className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}
                                        >
                                            {session.type === 'work'
                                                ? 'Work'
                                                : 'Break'}
                                            {session.reason &&
                                                ` - ${session.reason}`}
                                        </p>
                                        <p
                                            className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                                        >
                                            {formatTime(session.start)} -{' '}
                                            {formatTime(session.end)}
                                        </p>
                                    </div>
                                    <span
                                        className={`text-sm font-semibold px-3 py-1 rounded ${
                                            darkMode
                                                ? 'bg-slate-700 text-gray-300'
                                                : 'bg-gray-100 text-gray-700'
                                        }`}
                                    >
                                        {formatDuration(session.duration)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Timeline;
