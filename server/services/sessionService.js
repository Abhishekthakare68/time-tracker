import Session from '../models/Session.js';
import DailySummary from '../models/DailySummary.js';

const WORK_TARGET = 480; // 8 hours in minutes
const BREAK_TARGET = 60; // 1 hour in minutes
const OFFICE_TARGET = 540; // 9 hours in minutes

export const calculateDailySummary = async (date) => {
    try {
        // Get all sessions for the date
        const sessions = await Session.find({ date });

        // Calculate totals
        const totalWorkMinutes = sessions
            .filter((s) => s.type === 'WORK')
            .reduce((sum, s) => sum + s.durationMinutes, 0);

        const totalBreakMinutes = sessions
            .filter((s) => s.type === 'BREAK')
            .reduce((sum, s) => sum + s.durationMinutes, 0);

        const totalOfficeMinutes = totalWorkMinutes + totalBreakMinutes;

        // Calculate remaining
        const remainingWorkMinutes = Math.max(
            0,
            WORK_TARGET - totalWorkMinutes
        );
        const remainingBreakMinutes = Math.max(
            0,
            BREAK_TARGET - totalBreakMinutes
        );

        // Calculate efficiency
        const efficiency = Math.min(
            100,
            Math.round((totalWorkMinutes / WORK_TARGET) * 100)
        );

        // Update or create daily summary
        const summary = await DailySummary.findOneAndUpdate(
            { date },
            {
                totalWorkMinutes,
                totalBreakMinutes,
                totalOfficeMinutes,
                remainingWorkMinutes,
                remainingBreakMinutes,
                efficiency,
            },
            { upsert: true, new: true }
        );

        return summary;
    } catch (error) {
        console.error('Error calculating daily summary:', error);
        throw error;
    }
};

export const createSession = async (
    date,
    type,
    startTime,
    endTime,
    breakReason = null,
    customReason = null
) => {
    try {
        const durationMinutes = Math.round(
            (new Date(endTime) - new Date(startTime)) / 1000 / 60
        );

        const session = new Session({
            date,
            type,
            startTime,
            endTime,
            durationMinutes,
            breakReason,
            customReason,
        });

        await session.save();

        // Recalculate daily summary
        await calculateDailySummary(date);

        return session;
    } catch (error) {
        console.error('Error creating session:', error);
        throw error;
    }
};

export const updateSession = async (sessionId, updates) => {
    try {
        const session = await Session.findByIdAndUpdate(
            sessionId,
            {
                ...updates,
                durationMinutes:
                    updates.endTime && updates.startTime
                        ? Math.round(
                              (new Date(updates.endTime) -
                                  new Date(updates.startTime)) /
                                  1000 /
                                  60
                          )
                        : undefined,
            },
            { new: true }
        );

        if (session) {
            // Recalculate daily summary
            await calculateDailySummary(session.date);
        }

        return session;
    } catch (error) {
        console.error('Error updating session:', error);
        throw error;
    }
};

export const deleteSession = async (sessionId) => {
    try {
        const session = await Session.findById(sessionId);
        if (!session) return null;

        const date = session.date;
        await Session.findByIdAndDelete(sessionId);

        // Recalculate daily summary
        await calculateDailySummary(date);

        return session;
    } catch (error) {
        console.error('Error deleting session:', error);
        throw error;
    }
};

export const getSessionsByDate = async (date) => {
    try {
        return await Session.find({ date }).sort({ startTime: 1 });
    } catch (error) {
        console.error('Error getting sessions:', error);
        throw error;
    }
};

export const getWeeklySummary = async (startDate, endDate) => {
    try {
        return await DailySummary.find({
            date: { $gte: startDate, $lte: endDate },
        }).sort({ date: 1 });
    } catch (error) {
        console.error('Error getting weekly summary:', error);
        throw error;
    }
};

export const getMonthlySummary = async (year, month) => {
    try {
        const startDate = `${year}-${String(month).padStart(2, '0')}-01`;
        const endDate = new Date(year, month, 0).toISOString().split('T')[0];

        return await DailySummary.find({
            date: { $gte: startDate, $lte: endDate },
        }).sort({ date: 1 });
    } catch (error) {
        console.error('Error getting monthly summary:', error);
        throw error;
    }
};
