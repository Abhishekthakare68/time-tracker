import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import {
    Clock,
    BarChart3,
    Calendar,
    Settings,
    History,
    Moon,
    Sun,
} from 'lucide-react';
import { WorkContext } from '../context/WorkContext';

function Navigation() {
    const { darkMode, setDarkMode } = useContext(WorkContext);

    return (
        <nav
            className={`${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'} border-b shadow-md sticky top-0 z-50`}
        >
            <div className="max-w-6xl mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    <Link
                        to="/"
                        className="flex items-center gap-2 font-bold text-xl"
                    >
                        <Clock className="w-6 h-6 text-blue-600" />
                        <span>WorkFlow</span>
                    </Link>

                    <div className="flex items-center gap-8">
                        <Link
                            to="/"
                            className={`flex items-center gap-1 transition ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'}`}
                        >
                            <Clock className="w-4 h-4" />
                            <span>Dashboard</span>
                        </Link>

                        <Link
                            to="/history"
                            className={`flex items-center gap-1 transition ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'}`}
                        >
                            <History className="w-4 h-4" />
                            <span>History</span>
                        </Link>

                        <Link
                            to="/weekly"
                            className={`flex items-center gap-1 transition ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'}`}
                        >
                            <BarChart3 className="w-4 h-4" />
                            <span>Weekly</span>
                        </Link>

                        <Link
                            to="/monthly"
                            className={`flex items-center gap-1 transition ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'}`}
                        >
                            <Calendar className="w-4 h-4" />
                            <span>Monthly</span>
                        </Link>

                        <Link
                            to="/settings"
                            className={`flex items-center gap-1 transition ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'}`}
                        >
                            <Settings className="w-4 h-4" />
                            <span>Settings</span>
                        </Link>

                        <button
                            onClick={() => setDarkMode(!darkMode)}
                            className={`p-2 rounded-lg transition ${darkMode ? 'bg-slate-700 text-yellow-400' : 'bg-gray-100 text-gray-700'}`}
                        >
                            {darkMode ? (
                                <Sun className="w-5 h-5" />
                            ) : (
                                <Moon className="w-5 h-5" />
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navigation;
