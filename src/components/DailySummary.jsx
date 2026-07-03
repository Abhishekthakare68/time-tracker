import React, { useContext } from 'react';
import { WorkContext } from '../context/WorkContext';

function DailySummary({ workedHours, breakHours, remainingHours, completion }) {
    const { darkMode } = useContext(WorkContext);

    const formatTime = (minutes) => {
        const hours = Math.floor(minutes / 60);
        const mins = Math.floor(minutes % 60);
        return `${hours}h ${mins}m`;
    };

    return (
        <div
            className={`rounded-lg p-6 ${
                darkMode
                    ? 'bg-gradient-to-br from-blue-900 to-indigo-900 border-2 border-blue-700'
                    : 'bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200'
            }`}
        >
            <h2
                className={`text-lg font-semibold mb-6 ${darkMode ? 'text-blue-200' : 'text-gray-800'}`}
            >
                Daily Summary
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                    <p
                        className={`text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
                    >
                        Worked
                    </p>
                    <p
                        className={`text-2xl font-bold ${darkMode ? 'text-green-300' : 'text-green-600'}`}
                    >
                        {formatTime(workedHours)}
                    </p>
                </div>

                <div className="text-center">
                    <p
                        className={`text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
                    >
                        Break
                    </p>
                    <p
                        className={`text-2xl font-bold ${darkMode ? 'text-amber-300' : 'text-amber-600'}`}
                    >
                        {formatTime(breakHours)}
                    </p>
                </div>

                <div className="text-center">
                    <p
                        className={`text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
                    >
                        Remaining
                    </p>
                    <p
                        className={`text-2xl font-bold ${darkMode ? 'text-blue-300' : 'text-blue-600'}`}
                    >
                        {formatTime(remainingHours)}
                    </p>
                </div>

                <div className="text-center">
                    <p
                        className={`text-sm font-semibold mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
                    >
                        Completion
                    </p>
                    <p
                        className={`text-2xl font-bold ${darkMode ? 'text-indigo-300' : 'text-indigo-600'}`}
                    >
                        {Math.round(completion)}%
                    </p>
                </div>
            </div>
        </div>
    );
}

export default DailySummary;
