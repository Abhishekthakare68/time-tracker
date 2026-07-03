import express from 'express';
import * as sessionController from '../controllers/sessionController.js';

const router = express.Router();

// Session management
router.post('/start', sessionController.startSession);
router.post('/end', sessionController.endSession);
router.put('/:sessionId', sessionController.editSession);
router.delete('/:sessionId', sessionController.removeSession);

// Get sessions
router.get('/date', sessionController.getTodaysSessions);

// Analytics
router.get('/analytics/weekly', sessionController.getWeekly);
router.get('/analytics/monthly', sessionController.getMonthly);

export default router;
