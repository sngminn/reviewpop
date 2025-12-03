import { apiClient } from '@shared/api/client';
import { BlogReviews } from '../types/review.types';

export const reviewApi = {
  getReviews: async (params: { campaignId?: string; page?: number; size?: number }) => {
    const response = await apiClient.get<BlogReviews>('/reviews', { params });
    return response.data;
  },
};
