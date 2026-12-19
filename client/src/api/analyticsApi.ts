import api from './axiosInstance';

export type AnalyticsEventType = 'pageView' | 'projectView' | 'resumeClick' | 'certificateView';

export const trackEvent = (type: AnalyticsEventType, target?: string) => {
  try {
    void api.post('/analytics/track', { type, target }).catch(() => {});
  } catch {
    // Non-blocking telemetry
  }
};
