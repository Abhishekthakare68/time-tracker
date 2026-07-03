import mongoose from 'mongoose';

const dailySummarySchema = new mongoose.Schema(
    {
        date: {
            type: String,
            required: true,
            unique: true,
            index: true,
        },
        totalWorkMinutes: {
            type: Number,
            default: 0,
        },
        totalBreakMinutes: {
            type: Number,
            default: 0,
        },
        totalOfficeMinutes: {
            type: Number,
            default: 0,
        },
        remainingWorkMinutes: {
            type: Number,
            default: 480, // 8 hours
        },
        remainingBreakMinutes: {
            type: Number,
            default: 60, // 1 hour
        },
        efficiency: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model('DailySummary', dailySummarySchema);
