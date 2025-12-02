import { http, HttpResponse } from 'msw';
import { INITIAL_APPLICATIONS } from './data';
import { Application, PostApplication } from '../../types/application.types';
import { ME } from '@entities/user/api/mock/data';
import { INITIAL_CAMPAIGNS } from '@entities/campaign/api/mock/data';
import { CampaignDetail } from '@entities/campaign/types/campaign.types';
import { generateId } from '@/mocks/utils/random';

// 메모리상에서 지원 데이터 관리
const applications = [...INITIAL_APPLICATIONS];

export const applicationHandlers = [
  // 내 지원 내역 조회 (필터링)
  http.get('/api/applications', ({ request }) => {
    const url = new URL(request.url);
    const campaignId = url.searchParams.get('campaignId');

    // 기본적으로 '내' 지원 내역만 조회 (Token 인증 시뮬레이션)
    let filteredApps = applications.filter((app) => app.userId === ME.id);

    if (campaignId) {
      filteredApps = filteredApps.filter((app) => app.campaign.id === campaignId);
    }
    return HttpResponse.json(filteredApps);
  }),

  // 지원하기
  http.post('/api/applications', async ({ request }) => {
    const body = (await request.json()) as PostApplication;
    const campaign = INITIAL_CAMPAIGNS.find((c) => c.id === body.campaignId);

    if (!campaign) {
      return new HttpResponse(null, { status: 404 });
    }

    // 이미 지원했는지 확인
    const existingApp = applications.find(
      (app) => app.userId === ME.id && app.campaign.id === body.campaignId,
    );

    if (existingApp) {
      return new HttpResponse(null, { status: 409, statusText: 'Already applied' });
    }

    const newApp: Application = {
      id: `application_${generateId()}`,
      userId: ME.id,
      campaign: campaign as CampaignDetail,
      name: body.name,
      blogAddress: body.blogAddress,
      phoneNumber: body.phoneNumber,
      status: 'pending',
      reviewStatus: undefined,
      isReservated: false,
      createdAt: new Date().toISOString(),
    };

    applications.push(newApp);

    return HttpResponse.json(newApp, { status: 201 });
  }),
];
