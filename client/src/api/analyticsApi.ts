import api from './axiosInstance';

export type AnalyticsEventType = 'pageView' | 'projectView' | 'resumeClick' | 'certificateView';

let analyticsDisabled = false;

export const trackEvent = (type: AnalyticsEventType, target?: string) => {
  if (analyticsDisabled) return;
  try {
    void api.post('/analytics/track', { type, target }).catch((err: any) => {
      const status = err?.response?.status;
      if (status === 404 || status === 405) {
        analyticsDisabled = true;
      }
    });
  } catch {
    // Non-blocking telemetry
  }
};
