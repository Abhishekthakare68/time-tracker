/**
 * API Service Layer
 * Handles all HTTP requests to the backend API
 */

const API_BASE_URL =
    process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Session CRUD Operations
export const sessionAPI = {
    // Start a new work or break session
    startSession: async (
        type,
        startTime,
        breakReason = null,
        customReason = null
    ) => {
        const response = await fetch(`${API_BASE_URL}/sessions/start`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                type,
                startTime,
                breakReason,
                customReason,
            }),
        });
        if (!response.ok) throw new Error('Failed to start session');
        return response.json();
    },

    // End an active session
    endSession: async (sessionId, endTime) => {
        const response = await fetch(`${API_BASE_URL}/sessions/end`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                sessionId,
                endTime,
            }),
        });
        if (!response.ok) throw new Error('Failed to end session');
        return response.json();
    },

    // Get sessions for a specific date
    getSessionsByDate: async (date) => {
        const response = await fetch(
            `${API_BASE_URL}/sessions/date?date=${date}`
        );
        if (!response.ok) throw new Error('Failed to fetch sessions');
        return response.json();
    },

    // Get today's sessions
    getTodaysSessions: async () => {
        const today = new Date().toISOString().split('T')[0];
        return sessionAPI.getSessionsByDate(today);
    },

    // Edit an existing session
    updateSession: async (sessionId, updates) => {
        const response = await fetch(`${API_BASE_URL}/sessions/${sessionId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updates),
        });
        if (!response.ok) throw new Error('Failed to update session');
        return response.json();
    },

    // Delete a session
    deleteSession: async (sessionId) => {
        const response = await fetch(`${API_BASE_URL}/sessions/${sessionId}`, {
            method: 'DELETE',
        });
        if (!response.ok) throw new Error('Failed to delete session');
        return response.json();
    },
};

// Analytics API Calls
export const analyticsAPI = {
    // Get weekly summary
    getWeeklySummary: async (startDate, endDate) => {
        const response = await fetch(
            `${API_BASE_URL}/sessions/analytics/weekly?startDate=${startDate}&endDate=${endDate}`
        );
        if (!response.ok) throw new Error('Failed to fetch weekly summary');
        return response.json();
    },

    // Get monthly summary
    getMonthlySummary: async (year, month) => {
        const response = await fetch(
            `${API_BASE_URL}/sessions/analytics/monthly?year=${year}&month=${month}`
        );
        if (!response.ok) throw new Error('Failed to fetch monthly summary');
        return response.json();
    },

    // Get daily summary
    getDailySummary: async (date) => {
        const response = await fetch(
            `${API_BASE_URL}/sessions/date?date=${date}`
        );
        if (!response.ok) throw new Error('Failed to fetch daily summary');
        return response.json();
    },
};

// Health check
export const checkAPI = async () => {
    try {
        const response = await fetch(
            `${API_BASE_URL.replace('/api', '')}/health`
        );
        return response.ok;
    } catch {
        return false;
    }
};

export default {
    sessionAPI,
    analyticsAPI,
    checkAPI,
};
