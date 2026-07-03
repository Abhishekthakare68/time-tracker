import React, { useContext, useState, useEffect } from 'react';
import { WorkContext } from '../context/WorkContext';
import StatusCard from '../components/StatusCard';
import ActionButton from '../components/ActionButton';
import Timeline from '../components/Timeline';
import DailySummary from '../components/DailySummary';

function Dashboard() {
    const context = useContext(WorkContext);
    const {
        sessions,
        currentStatus,
        sessionStart,
        startWork,
        startBreak,
        resume,
        endDay,
        darkMode,
    } = context;
    const [elapsedTime, setElapsedTime] = useState(0);

    // Update elapsed time every second
    useEffect(() => {
        if (currentStatus === 'idle') return;

        const timer = setInterval(() => {
            if (sessionStart) {
                const now = new Date();
                const elapsed = Math.floor((now - sessionStart) / 1000);
                setElapsedTime(elapsed);
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [currentStatus, sessionStart]);

    // Get today's sessions
    const today = new Date().toDateString();
    const todaySessions = sessions.filter(
        (session) => new Date(session.start).toDateString() === today
    );

    // Calculate totals
    const totalWorked = todaySessions
        .filter((s) => s.type === 'work')
        .reduce((sum, s) => sum + s.duration, 0);

    const totalBreak = todaySessions
        .filter((s) => s.type === 'break')
        .reduce((sum, s) => sum + s.duration, 0);

    const targetHours = 8 * 60; // 8 hours in minutes
    const remaining = Math.max(0, targetHours - totalWorked);
    const progress = Math.min(100, (totalWorked / targetHours) * 100);
    const efficiency = Math.round(progress);

    const formatTime = (minutes) => {
        const hours = Math.floor(minutes / 60);
        const mins = Math.floor(minutes % 60);
        return `${hours}h ${mins}m`;
    };

    const formatSeconds = (seconds) => {
        const hours = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${hours}h ${mins}m ${secs}s`;
    };

    const getExpectedEndTime = () => {
        if (totalWorked >= targetHours) return 'Completed!';
        const workingMinutesNeeded = targetHours - totalWorked;
        const now = new Date();
        const endTime = new Date(now.getTime() + workingMinutesNeeded * 60000);
        return endTime.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
        });
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="text-center">
                <h1
                    className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}
                >
                    Daily Dashboard
                </h1>
                <p
                    className={`mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                >
                    {new Date().toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                    })}
                </p>
            </div>

            {/* Status Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <StatusCard
                    label="Current Status"
                    value={
                        currentStatus === 'working'
                            ? '🟢 Working'
                            : currentStatus === 'break'
                              ? '🔴 Break'
                              : '⚪ Idle'
                    }
                    color={
                        currentStatus === 'working'
                            ? 'green'
                            : currentStatus === 'break'
                              ? 'red'
                              : 'gray'
                    }
                />

                <StatusCard
                    label="Current Session"
                    value={elapsedTime > 0 ? formatSeconds(elapsedTime) : '--'}
                    color="blue"
                />
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <StatusCard
                    label="Worked Hours"
                    value={formatTime(totalWorked)}
                    color="success"
                />

                <StatusCard
                    label="Break Time"
                    value={formatTime(totalBreak)}
                    color="warning"
                />

                <StatusCard
                    label="Remaining"
                    value={formatTime(remaining)}
                    color={remaining <= 0 ? 'success' : 'danger'}
                />

                <StatusCard
                    label="Efficiency"
                    value={`${efficiency}%`}
                    color="primary"
                />
            </div>

            {/* Progress Bar */}
            <div
                className={`rounded-lg p-6 ${darkMode ? 'bg-slate-800' : 'bg-white shadow-md'}`}
            >
                <div className="flex justify-between items-center mb-2">
                    <h2
                        className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}
                    >
                        Daily Progress
                    </h2>
                    <span
                        className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                    >
                        {efficiency}% Complete
                    </span>
                </div>
                <div
                    className={`w-full rounded-full h-4 ${darkMode ? 'bg-slate-700' : 'bg-gray-200'}`}
                >
                    <div
                        className="bg-gradient-to-r from-blue-500 to-green-500 h-4 rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <div
                    className={`flex justify-between mt-2 text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                >
                    <span>0h</span>
                    <span>8h Target</span>
                </div>
            </div>

            {/* Expected End Time */}
            <div
                className={`rounded-lg p-6 ${darkMode ? 'bg-slate-800' : 'bg-white shadow-md'}`}
            >
                <div className="flex justify-between items-center">
                    <div>
                        <p
                            className={`text-sm font-semibold ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                        >
                            Expected End Time
                        </p>
                        <p
                            className={`text-2xl font-bold ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}
                        >
                            {getExpectedEndTime()}
                        </p>
                    </div>
                    <div>
                        <p
                            className={`text-sm font-semibold text-right ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
                        >
                            Office Hours
                        </p>
                        <p
                            className={`text-2xl font-bold text-right ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}
                        >
                            9h Target
                        </p>
                    </div>
                </div>
            </div>

            {/* Action Button */}
            <ActionButton
                currentStatus={currentStatus}
                onStartWork={startWork}
                onStartBreak={startBreak}
                onResume={resume}
                onEndDay={endDay}
            />

            {/* Timeline */}
            <Timeline sessions={todaySessions} />

            {/* Daily Summary */}
            <DailySummary
                workedHours={totalWorked}
                breakHours={totalBreak}
                remainingHours={remaining}
                completion={progress}
            />
        </div>
    );
}

export default Dashboard;
