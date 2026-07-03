import React, { useContext } from 'react';
import { WorkContext } from '../context/WorkContext';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts';

function Weekly() {
    const { sessions, darkMode } = useContext(WorkContext);

    // Calculate weekly data (last 7 days)
    const getWeeklyData = () => {
        const data = [];
        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            const dateStr = date.toDateString();

            const daySessions = sessions.filter(
                (s) => new Date(s.start).toDateString() === dateStr
            );
            const worked = daySessions
                .filter((s) => s.type === 'work')
                .reduce((sum, s) => sum + s.duration / 60, 0);
            const breaks = daySessions
                .filter((s) => s.type === 'break')
                .reduce((sum, s) => sum + s.duration / 60, 0);

            data.push({
                date: date.toLocaleDateString('en-US', { weekday: 'short' }),
                fullDate: dateStr,
                worked: parseFloat(worked.toFixed(2)),
                breaks: parseFloat(breaks.toFixed(2)),
            });
        }
        return data;
    };

    const weeklyData = getWeeklyData();
    const totalWorked = weeklyData.reduce((sum, d) => sum + d.worked, 0);
    const avgDaily = (totalWorked / 7).toFixed(2);
    const maxBreak = Math.max(...weeklyData.map((d) => d.breaks), 0);
    const activeDays = weeklyData.filter((d) => d.worked > 0).length;

    return (
        <div className="space-y-8">
            <div>
                <h1
                    className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}
                >
                    Weekly Report
                </h1>
                <p
                    className={`mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                >
                    Last 7 days summary
                </p>
            </div>

            {/* Weekly Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div
                    className={`rounded-lg p-6 ${
                        darkMode
                            ? 'bg-blue-900 border-2 border-blue-700'
                            : 'bg-blue-50 border-2 border-blue-200'
                    }`}
                >
                    <p
                        className={`text-sm font-semibold mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                    >
                        Total Hours
                    </p>
                    <p
                        className={`text-3xl font-bold ${darkMode ? 'text-blue-300' : 'text-blue-600'}`}
                    >
                        {totalWorked.toFixed(1)}h
                    </p>
                </div>

                <div
                    className={`rounded-lg p-6 ${
                        darkMode
                            ? 'bg-green-900 border-2 border-green-700'
                            : 'bg-green-50 border-2 border-green-200'
                    }`}
                >
                    <p
                        className={`text-sm font-semibold mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                    >
                        Average Daily
                    </p>
                    <p
                        className={`text-3xl font-bold ${darkMode ? 'text-green-300' : 'text-green-600'}`}
                    >
                        {avgDaily}h
                    </p>
                </div>

                <div
                    className={`rounded-lg p-6 ${
                        darkMode
                            ? 'bg-amber-900 border-2 border-amber-700'
                            : 'bg-amber-50 border-2 border-amber-200'
                    }`}
                >
                    <p
                        className={`text-sm font-semibold mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                    >
                        Longest Break
                    </p>
                    <p
                        className={`text-3xl font-bold ${darkMode ? 'text-amber-300' : 'text-amber-600'}`}
                    >
                        {Math.round(maxBreak)}m
                    </p>
                </div>

                <div
                    className={`rounded-lg p-6 ${
                        darkMode
                            ? 'bg-indigo-900 border-2 border-indigo-700'
                            : 'bg-indigo-50 border-2 border-indigo-200'
                    }`}
                >
                    <p
                        className={`text-sm font-semibold mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                    >
                        Active Days
                    </p>
                    <p
                        className={`text-3xl font-bold ${darkMode ? 'text-indigo-300' : 'text-indigo-600'}`}
                    >
                        {activeDays}
                    </p>
                </div>
            </div>

            {/* Weekly Chart */}
            <div
                className={`rounded-lg p-6 ${darkMode ? 'bg-slate-800' : 'bg-white shadow-md'}`}
            >
                <h2
                    className={`text-lg font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-800'}`}
                >
                    Daily Breakdown
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={weeklyData}>
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke={darkMode ? '#374151' : '#d1d5db'}
                        />
                        <XAxis
                            dataKey="date"
                            stroke={darkMode ? '#9ca3af' : '#6b7280'}
                        />
                        <YAxis
                            stroke={darkMode ? '#9ca3af' : '#6b7280'}
                            label={{
                                value: 'Hours',
                                angle: -90,
                                position: 'insideLeft',
                            }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: darkMode ? '#1f2937' : '#fff',
                                border: `1px solid ${darkMode ? '#374151' : '#d1d5db'}`,
                                color: darkMode ? '#f3f4f6' : '#000',
                            }}
                        />
                        <Legend />
                        <Bar
                            dataKey="worked"
                            fill="#3b82f6"
                            name="Work Hours"
                        />
                        <Bar
                            dataKey="breaks"
                            fill="#f59e0b"
                            name="Break Hours"
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

export default Weekly;
