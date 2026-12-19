import { Router } from 'express';
import mongoose from 'mongoose';
import Analytics from '../models/Analytics.js';
import { successResponse } from '../utils/apiResponse.js';

const router = Router();

const ALLOWED_EVENTS = new Set(['pageView', 'projectView', 'resumeClick', 'certificateView']);

router.post('/track', async (req, res) => {
  try {
    const { type, target } = req.body || {};
    if (!ALLOWED_EVENTS.has(type)) {
      return successResponse(res, { tracked: false });
    }
    if (mongoose.connection.readyState !== 1) {
      return successResponse(res, { tracked: false });
    }

    const inc = {};
    if (type === 'pageView') inc.pageViews = 1;
    if (type === 'projectView') inc.projectViews = 1;
    if (type === 'resumeClick') inc.resumeClicks = 1;
    if (type === 'certificateView') inc.certificateViews = 1;

    if (type === 'projectView' && typeof target === 'string' && target.trim()) {
      const safeKey = target.trim().replace(/[.$\s]/g, '_').slice(0, 64);
      inc[`projectBreakdown.${safeKey}`] = 1;
    }

    await Analytics.findOneAndUpdate(
      { key: 'global' },
      { $inc: inc },
      { upsert: true, new: true }
    );

    return successResponse(res, { tracked: true });
  } catch {
    return successResponse(res, { tracked: false });
  }
});

export default router;
