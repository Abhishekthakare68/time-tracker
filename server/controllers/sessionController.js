import {
    createSession,
    updateSession,
    deleteSession,
    getSessionsByDate,
    calculateDailySummary,
    getWeeklySummary,
    getMonthlySummary,
} from '../services/sessionService.js';

export const startSession = async (req, res) => {
    try {
        const { date, type, startTime, breakReason, customReason } = req.body;

        if (!date || !type || !startTime) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        // End time is now for real-time tracking
        const session = await createSession(
            date,
            type,
            startTime,
            new Date(),
            breakReason,
            customReason
        );

        res.json(session);
    } catch (error) {
        console.error('Error starting session:', error);
        res.status(500).json({ error: 'Failed to start session' });
    }
};

export const endSession = async (req, res) => {
    try {
        const { sessionId, endTime } = req.body;

        if (!sessionId || !endTime) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const session = await updateSession(sessionId, { endTime });

        res.json(session);
    } catch (error) {
        console.error('Error ending session:', error);
        res.status(500).json({ error: 'Failed to end session' });
    }
};

export const editSession = async (req, res) => {
    try {
        const { sessionId } = req.params;
        const updates = req.body;

        const session = await updateSession(sessionId, updates);

        if (!session) {
            return res.status(404).json({ error: 'Session not found' });
        }

        res.json(session);
    } catch (error) {
        console.error('Error editing session:', error);
        res.status(500).json({ error: 'Failed to edit session' });
    }
};

export const removeSession = async (req, res) => {
    try {
        const { sessionId } = req.params;

        const session = await deleteSession(sessionId);

        if (!session) {
            return res.status(404).json({ error: 'Session not found' });
        }

        res.json({ message: 'Session deleted', session });
    } catch (error) {
        console.error('Error deleting session:', error);
        res.status(500).json({ error: 'Failed to delete session' });
    }
};

export const getTodaysSessions = async (req, res) => {
    try {
        const { date } = req.query;

        if (!date) {
            return res.status(400).json({ error: 'Date is required' });
        }

        const sessions = await getSessionsByDate(date);
        const summary = await calculateDailySummary(date);

        res.json({ sessions, summary });
    } catch (error) {
        console.error('Error getting sessions:', error);
        res.status(500).json({ error: 'Failed to get sessions' });
    }
};

export const getWeekly = async (req, res) => {
    try {
        const { startDate, endDate } = req.query;

        if (!startDate || !endDate) {
            return res
                .status(400)
                .json({ error: 'Start and end dates required' });
        }

        const summary = await getWeeklySummary(startDate, endDate);

        res.json(summary);
    } catch (error) {
        console.error('Error getting weekly summary:', error);
        res.status(500).json({ error: 'Failed to get weekly summary' });
    }
};

export const getMonthly = async (req, res) => {
    try {
        const { year, month } = req.query;

        if (!year || !month) {
            return res.status(400).json({ error: 'Year and month required' });
        }

        const summary = await getMonthlySummary(
            parseInt(year),
            parseInt(month)
        );

        res.json(summary);
    } catch (error) {
        console.error('Error getting monthly summary:', error);
        res.status(500).json({ error: 'Failed to get monthly summary' });
    }
};
