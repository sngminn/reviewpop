import { apiClient } from '@/shared/api/client';
import { ApiResponse, unwrapApiResponse } from '@/shared/api/types/common.types';
import { Application } from '../types/application.types';

export const getApplication = async (campaignId: string): Promise<Application | null> => {
  const response = await apiClient.get<ApiResponse<Application[]>>('/applications', {
    params: { campaignId },
  });
  const data = unwrapApiResponse(response.data);
  // 목록 중 첫 번째 항목 반환 (캠페인 당 1개의 지원만 가능하다고 가정)
  return data[0] || null;
};

export const getMyApplications = async (): Promise<Application[]> => {
  const response = await apiClient.get<ApiResponse<Application[]>>('/applications');
  return unwrapApiResponse(response.data);
};
