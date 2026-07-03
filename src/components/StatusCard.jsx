import React, { useContext } from 'react';
import { WorkContext } from '../context/WorkContext';

function StatusCard({ label, value, color = 'primary' }) {
    const { darkMode } = useContext(WorkContext);

    const colorClasses = {
        primary: darkMode
            ? 'bg-blue-900 border-blue-700 text-blue-200'
            : 'bg-blue-50 border-blue-200 text-blue-700',
        success: darkMode
            ? 'bg-green-900 border-green-700 text-green-200'
            : 'bg-green-50 border-green-200 text-green-700',
        warning: darkMode
            ? 'bg-yellow-900 border-yellow-700 text-yellow-200'
            : 'bg-yellow-50 border-yellow-200 text-yellow-700',
        danger: darkMode
            ? 'bg-red-900 border-red-700 text-red-200'
            : 'bg-red-50 border-red-200 text-red-700',
        gray: darkMode
            ? 'bg-slate-800 border-slate-700 text-slate-200'
            : 'bg-gray-50 border-gray-200 text-gray-700',
    };

    return (
        <div className={`rounded-lg p-6 border-2 ${colorClasses[color]}`}>
            <p
                className={`text-sm font-semibold mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
            >
                {label}
            </p>
            <p className="text-3xl font-bold">{value}</p>
        </div>
    );
}

export default StatusCard;
