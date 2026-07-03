import mongoose from 'mongoose';

const sessionSchema = new mongoose.Schema(
    {
        date: {
            type: String,
            required: true,
            index: true, // For faster queries
        },
        type: {
            type: String,
            enum: ['WORK', 'BREAK'],
            required: true,
        },
        startTime: {
            type: Date,
            required: true,
        },
        endTime: {
            type: Date,
            required: true,
        },
        durationMinutes: {
            type: Number,
            required: true,
        },
        breakReason: {
            type: String,
            enum: [
                'Tea',
                'Lunch',
                'Walk',
                'Meeting',
                'Phone call',
                'Bathroom',
                'Custom',
                null,
            ],
            default: null,
        },
        customReason: {
            type: String,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model('Session', sessionSchema);
