import React, { useContext } from 'react';
import { WorkContext } from '../context/WorkContext';
import {
    LineChart,
    Line,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from 'recharts';

function Monthly() {
    const { sessions, darkMode } = useContext(WorkContext);

    // Calculate monthly data
    const getMonthlyData = () => {
        const data = [];
        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();
        const daysInMonth = new Date(
            currentYear,
            currentMonth + 1,
            0
        ).getDate();

        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(currentYear, currentMonth, day);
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

            if (worked > 0 || breaks > 0) {
                data.push({
                    day: day.toString(),
                    worked: parseFloat(worked.toFixed(2)),
                    breaks: parseFloat(breaks.toFixed(2)),
                });
            }
        }
        return data;
    };

    const monthlyData = getMonthlyData();
    const totalWorked = monthlyData.reduce((sum, d) => sum + d.worked, 0);
    const totalBreaks = monthlyData.reduce((sum, d) => sum + d.breaks, 0);
    const totalHours = totalWorked + totalBreaks;
    const activeDays = monthlyData.length;
    const avgDaily = (totalWorked / activeDays || 0).toFixed(2);

    const pieData = [
        { name: 'Work', value: totalWorked },
        { name: 'Break', value: totalBreaks },
    ];
    const COLORS = ['#3b82f6', '#f59e0b'];

    return (
        <div className="space-y-8">
            <div>
                <h1
                    className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}
                >
                    Monthly Report
                </h1>
                <p
                    className={`mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                >
                    {new Date().toLocaleDateString('en-US', {
                        month: 'long',
                        year: 'numeric',
                    })}
                </p>
            </div>

            {/* Monthly Stats */}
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
                        Break Hours
                    </p>
                    <p
                        className={`text-3xl font-bold ${darkMode ? 'text-amber-300' : 'text-amber-600'}`}
                    >
                        {totalBreaks.toFixed(1)}h
                    </p>
                </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Line Chart */}
                <div
                    className={`rounded-lg p-6 ${darkMode ? 'bg-slate-800' : 'bg-white shadow-md'}`}
                >
                    <h2
                        className={`text-lg font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-800'}`}
                    >
                        Daily Hours Trend
                    </h2>
                    <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={monthlyData}>
                            <CartesianGrid
                                strokeDasharray="3 3"
                                stroke={darkMode ? '#374151' : '#d1d5db'}
                            />
                            <XAxis
                                dataKey="day"
                                stroke={darkMode ? '#9ca3af' : '#6b7280'}
                            />
                            <YAxis stroke={darkMode ? '#9ca3af' : '#6b7280'} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: darkMode
                                        ? '#1f2937'
                                        : '#fff',
                                    border: `1px solid ${darkMode ? '#374151' : '#d1d5db'}`,
                                    color: darkMode ? '#f3f4f6' : '#000',
                                }}
                            />
                            <Legend />
                            <Line
                                type="monotone"
                                dataKey="worked"
                                stroke="#3b82f6"
                                name="Work Hours"
                            />
                            <Line
                                type="monotone"
                                dataKey="breaks"
                                stroke="#f59e0b"
                                name="Break Hours"
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* Pie Chart */}
                <div
                    className={`rounded-lg p-6 ${darkMode ? 'bg-slate-800' : 'bg-white shadow-md'}`}
                >
                    <h2
                        className={`text-lg font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-800'}`}
                    >
                        Work vs Break Distribution
                    </h2>
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie
                                data={pieData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, value }) =>
                                    `${name}: ${value.toFixed(1)}h`
                                }
                                outerRadius={80}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {COLORS.map((color, index) => (
                                    <Cell key={`cell-${index}`} fill={color} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(value) => value.toFixed(2)} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Bar Chart */}
            <div
                className={`rounded-lg p-6 ${darkMode ? 'bg-slate-800' : 'bg-white shadow-md'}`}
            >
                <h2
                    className={`text-lg font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-800'}`}
                >
                    Daily Breakdown
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={monthlyData}>
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke={darkMode ? '#374151' : '#d1d5db'}
                        />
                        <XAxis
                            dataKey="day"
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

export default Monthly;
