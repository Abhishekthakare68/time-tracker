import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Dashboard from './pages/Dashboard';
import Weekly from './pages/Weekly';
import Monthly from './pages/Monthly';
import Settings from './pages/Settings';
import History from './pages/History';
import { WorkContext } from './context/WorkContext';
import { sessionAPI, checkAPI } from './services/api';

function App() {
    const [sessions, setSessions] = useState([]);
    const [currentStatus, setCurrentStatus] = useState('idle'); // idle, working, break
    const [sessionStart, setSessionStart] = useState(null);
    const [darkMode, setDarkMode] = useState(true); // Dark mode by default
    const [currentSessionId, setCurrentSessionId] = useState(null);
    const [breakReason, setBreakReason] = useState(null);
    const [apiConnected, setApiConnected] = useState(false);
    const [useLocalStorage, setUseLocalStorage] = useState(true);

    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

    // Check API connection and load sessions on mount
    useEffect(() => {
        const initializeApp = async () => {
            // Check if backend is available
            const isConnected = await checkAPI();
            setApiConnected(isConnected);
            setUseLocalStorage(!isConnected);

            // Load sessions
            const stored = localStorage.getItem('workSessions');
            const darkModeSetting = localStorage.getItem('darkMode');

            if (stored) {
                setSessions(JSON.parse(stored));
            }

            if (darkModeSetting !== null) {
                setDarkMode(JSON.parse(darkModeSetting));
            }

            // If API is connected, fetch today's sessions from backend
            if (isConnected) {
                try {
                    const today = new Date().toISOString().split('T')[0];
                    const data = await sessionAPI.getTodaysSessions();
                    if (data && data.sessions) {
                        // Convert API format to local format
                        const convertedSessions = data.sessions.map((s) => ({
                            type: s.type.toLowerCase(),
                            start: new Date(s.startTime),
                            end: new Date(s.endTime),
                            duration: s.durationMinutes,
                            reason: s.breakReason,
                            _id: s._id,
                        }));
                        setSessions(convertedSessions);
                    }
                } catch (error) {
                    console.warn('Failed to fetch sessions from API:', error);
                    setUseLocalStorage(true);
                }
            }
        };

        initializeApp();
    }, []);

    // Save sessions to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem('workSessions', JSON.stringify(sessions));
    }, [sessions]);

    // Save dark mode setting
    useEffect(() => {
        localStorage.setItem('darkMode', JSON.stringify(darkMode));
    }, [darkMode]);

    const startWork = async () => {
        setCurrentStatus('working');
        setSessionStart(new Date());
        setBreakReason(null);

        // If API is connected, create session in backend
        if (apiConnected && !useLocalStorage) {
            try {
                await sessionAPI.startSession('WORK', new Date().toISOString());
            } catch (error) {
                console.warn('Failed to start session on API:', error);
            }
        }
    };

    const startBreak = async (reason = null) => {
        setCurrentStatus('break');
        setSessionStart(new Date());
        setBreakReason(reason);

        // If API is connected, create break session in backend
        if (apiConnected && !useLocalStorage) {
            try {
                await sessionAPI.startSession(
                    'BREAK',
                    new Date().toISOString(),
                    reason
                );
            } catch (error) {
                console.warn('Failed to start break on API:', error);
            }
        }
    };

    const resume = () => {
        // If resuming, save the break session and start work again
        if (currentStatus === 'break' && sessionStart) {
            const breakDuration = (new Date() - sessionStart) / 1000 / 60; // in minutes
            setSessions([
                ...sessions,
                {
                    type: 'break',
                    start: sessionStart,
                    end: new Date(),
                    duration: breakDuration,
                    reason: breakReason,
                },
            ]);
        }
        setCurrentStatus('working');
        setSessionStart(new Date());
        setBreakReason(null);
    };

    const endDay = () => {
        if (sessionStart && currentStatus === 'working') {
            const workDuration = (new Date() - sessionStart) / 1000 / 60; // in minutes
            setSessions([
                ...sessions,
                {
                    type: 'work',
                    start: sessionStart,
                    end: new Date(),
                    duration: workDuration,
                },
            ]);
        }
        setCurrentStatus('idle');
        setSessionStart(null);
        setBreakReason(null);
    };

    const editSession = (index, updatedSession) => {
        const updated = [...sessions];
        updated[index] = updatedSession;
        setSessions(updated);
    };

    const deleteSession = (index) => {
        setSessions(sessions.filter((_, i) => i !== index));
    };

    const contextValue = {
        sessions,
        setSessions,
        currentStatus,
        sessionStart,
        startWork,
        startBreak,
        resume,
        endDay,
        darkMode,
        setDarkMode,
        breakReason,
        setBreakReason,
        editSession,
        deleteSession,
        currentSessionId,
        setCurrentSessionId,
        API_URL,
        apiConnected,
        useLocalStorage,
    };

    return (
        <WorkContext.Provider value={contextValue}>
            <Router>
                <div
                    className={`min-h-screen transition-colors ${darkMode ? 'bg-slate-900 text-white' : 'bg-gray-50 text-gray-900'}`}
                >
                    <Navigation />
                    <main className="max-w-6xl mx-auto px-4 py-8">
                        <Routes>
                            <Route path="/" element={<Dashboard />} />
                            <Route path="/history" element={<History />} />
                            <Route path="/weekly" element={<Weekly />} />
                            <Route path="/monthly" element={<Monthly />} />
                            <Route path="/settings" element={<Settings />} />
                        </Routes>
                    </main>
                </div>
            </Router>
        </WorkContext.Provider>
    );
}

export default App;
