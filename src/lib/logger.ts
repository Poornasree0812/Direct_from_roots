/**
 * Production Logger Utility.
 * Standardizes how the application tracks events and errors.
 */

const IS_PROD = process.env.NODE_ENV === 'production';

export const logger = {
  info: (message: string, data?: any) => {
    console.log(`[INFO] ${new Date().toISOString()}: ${message}`, data || '');
    // Future: Push to Datadog / LogRocket / Sentry
  },
  
  error: (message: string, error?: any) => {
    console.error(`[ERROR] ${new Date().toISOString()}: ${message}`, error || '');
    // Future: Sentry.captureException(error)
  },

  trackEvent: (eventName: string, params?: any) => {
    if (!IS_PROD) {
      console.log(`[EVENT TRACK] ${eventName}`, params);
    }
    // Future: Google Analytics / Mixpanel tracker
  }
};
