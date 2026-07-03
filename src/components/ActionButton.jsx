import React, { useContext, useState } from 'react';
import { Play, Pause, RotateCcw, X } from 'lucide-react';
import { WorkContext } from '../context/WorkContext';

const BREAK_REASONS = [
    'Tea',
    'Lunch',
    'Walk',
    'Meeting',
    'Phone call',
    'Bathroom',
    'Custom',
];

function ActionButton({
    currentStatus,
    onStartWork,
    onStartBreak,
    onResume,
    onEndDay,
}) {
    const { darkMode, breakReason, setBreakReason } = useContext(WorkContext);
    const [showBreakReasons, setShowBreakReasons] = useState(false);
    const [customReason, setCustomReason] = useState('');

    const handleBreakStart = (reason) => {
        setBreakReason(reason === 'Custom' ? customReason : reason);
        onStartBreak(reason === 'Custom' ? customReason : reason);
        setShowBreakReasons(false);
    };

    const getButton = () => {
        if (currentStatus === 'idle') {
            return (
                <button
                    onClick={onStartWork}
                    className={`btn-primary flex items-center justify-center gap-2 text-lg w-full py-4 rounded-lg font-semibold transition ${
                        darkMode
                            ? 'bg-blue-600 hover:bg-blue-700 text-white'
                            : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}
                >
                    <Play className="w-6 h-6" />
                    Start Day
                </button>
            );
        }

        if (currentStatus === 'working') {
            return (
                <>
                    {!showBreakReasons ? (
                        <div className="flex gap-4">
                            <button
                                onClick={() => setShowBreakReasons(true)}
                                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
                                    darkMode
                                        ? 'bg-amber-600 hover:bg-amber-700 text-white'
                                        : 'bg-amber-600 hover:bg-amber-700 text-white'
                                }`}
                            >
                                <Pause className="w-5 h-5" />
                                Start Break
                            </button>
                            <button
                                onClick={onEndDay}
                                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
                                    darkMode
                                        ? 'bg-gray-600 hover:bg-gray-700 text-white'
                                        : 'bg-gray-400 hover:bg-gray-500 text-white'
                                }`}
                            >
                                <X className="w-5 h-5" />
                                End Day
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            <p
                                className={`text-sm font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
                            >
                                Select break reason:
                            </p>
                            <div className="grid grid-cols-2 gap-2">
                                {BREAK_REASONS.map((reason) => (
                                    <button
                                        key={reason}
                                        onClick={() => handleBreakStart(reason)}
                                        className={`px-3 py-2 rounded-lg text-sm font-semibold transition ${
                                            darkMode
                                                ? 'bg-slate-700 hover:bg-slate-600 text-white'
                                                : 'bg-gray-200 hover:bg-gray-300'
                                        }`}
                                    >
                                        {reason}
                                    </button>
                                ))}
                            </div>

                            {showBreakReasons && (
                                <input
                                    type="text"
                                    placeholder="Enter custom reason"
                                    value={customReason}
                                    onChange={(e) =>
                                        setCustomReason(e.target.value)
                                    }
                                    className={`w-full px-3 py-2 rounded-lg border ${
                                        darkMode
                                            ? 'bg-slate-700 border-slate-600 text-white'
                                            : 'bg-white border-gray-300'
                                    }`}
                                />
                            )}

                            <button
                                onClick={() => {
                                    setShowBreakReasons(false);
                                    setCustomReason('');
                                }}
                                className={`w-full px-3 py-2 rounded-lg font-semibold transition ${
                                    darkMode
                                        ? 'bg-gray-600 hover:bg-gray-700 text-white'
                                        : 'bg-gray-300 hover:bg-gray-400'
                                }`}
                            >
                                Cancel
                            </button>
                        </div>
                    )}
                </>
            );
        }

        if (currentStatus === 'break') {
            return (
                <div className="flex gap-4">
                    <button
                        onClick={onResume}
                        className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
                            darkMode
                                ? 'bg-green-600 hover:bg-green-700 text-white'
                                : 'bg-green-600 hover:bg-green-700 text-white'
                        }`}
                    >
                        <RotateCcw className="w-5 h-5" />
                        Resume Work
                    </button>
                    <button
                        onClick={onEndDay}
                        className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${
                            darkMode
                                ? 'bg-gray-600 hover:bg-gray-700 text-white'
                                : 'bg-gray-400 hover:bg-gray-500 text-white'
                        }`}
                    >
                        <X className="w-5 h-5" />
                        End Day
                    </button>
                </div>
            );
        }
    };

    return (
        <div
            className={`rounded-lg p-6 ${
                darkMode
                    ? 'bg-blue-900 border-2 border-blue-700'
                    : 'bg-blue-50 border-2 border-blue-200'
            }`}
        >
            <h3
                className={`text-lg font-semibold mb-4 ${darkMode ? 'text-blue-200' : 'text-gray-800'}`}
            >
                Action
            </h3>
            {getButton()}
        </div>
    );
}

export default ActionButton;
