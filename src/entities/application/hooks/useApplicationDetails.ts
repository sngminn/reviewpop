import { useQuery } from '@tanstack/react-query';

import { Application } from '../types/application.types';
import { getApplicationById } from '../api/applicationApi';

export function useApplicationDetails(campaignId: string, options = {}) {
  return useQuery({
    queryKey: ['applications', campaignId],
    queryFn: async (): Promise<Application> => {
      const application = await getApplicationById(campaignId);
      if (!application) {
        throw new Error('Application not found');
      }
      return application;
    },
    enabled: !!campaignId,
    ...options,
  });
}
