import { toast as sonnerToast, ExternalToast } from 'sonner';
import { DEFAULT_TITLES } from './types';

export const toast = {
  success: (description?: string, options?: ExternalToast) =>
    sonnerToast.success(DEFAULT_TITLES.success, { description, ...options }),

  error: (description?: string, options?: ExternalToast) =>
    sonnerToast.error(DEFAULT_TITLES.error, { description, ...options }),

  info: (description?: string, options?: ExternalToast) =>
    sonnerToast.info(DEFAULT_TITLES.info, { description, ...options }),

  warning: (description?: string, options?: ExternalToast) =>
    sonnerToast.warning(DEFAULT_TITLES.warning, { description, ...options }),
};
