import { apiClient } from '@/shared/api/client';
import { Application } from '../types/application.types';

export const getApplication = async (campaignId: string): Promise<Application | null> => {
  const response = await apiClient.get<Application[]>('/api/applications', {
    params: { campaignId },
  });
  // 목록 중 첫 번째 항목 반환 (캠페인 당 1개의 지원만 가능하다고 가정)
  return response.data[0] || null;
};
