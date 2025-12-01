import { http, HttpResponse } from 'msw';
import { INITIAL_CAMPAIGNS } from './data';
import { CampaignCategory, CampaignStatus } from '../../types/campaign.types';

export const campaignHandlers = [
  // 캠페인 목록 조회 (필터링 지원)
  http.get('/api/campaigns', ({ request }) => {
    const url = new URL(request.url);
    const category = url.searchParams.get('category') as CampaignCategory | null;
    const status = url.searchParams.get('status') as CampaignStatus | null;
    const location = url.searchParams.get('location'); // '서울', '경기' 등

    let filteredCampaigns = [...INITIAL_CAMPAIGNS];

    if (category) {
      filteredCampaigns = filteredCampaigns.filter((c) => c.category === category);
    }

    if (status) {
      filteredCampaigns = filteredCampaigns.filter((c) => c.status === status);
    }

    if (location) {
      filteredCampaigns = filteredCampaigns.filter((c) => c.location.sido === location);
    }

    return HttpResponse.json(filteredCampaigns);
  }),

  // 캠페인 상세 조회
  http.get('/api/campaigns/:id', ({ params }) => {
    const { id } = params;
    const campaign = INITIAL_CAMPAIGNS.find((c) => c.id === id);

    if (campaign) {
      return HttpResponse.json(campaign);
    }

    return new HttpResponse(null, { status: 404 });
  }),
];
