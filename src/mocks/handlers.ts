/**
 * MSW 핸들러 통합 Entry Point
 *
 * 각 도메인(Entity)별로 흩어진 핸들러들을 이곳에서 모아 통합합니다.
 * FSD 구조에 따라 `entities/{domain}/api/mock/handlers.ts`를 import하여 사용합니다.
 */

import { HttpHandler } from 'msw';
import { authHandlers } from '@shared/api/mock/handlers/auth';
import { kakaoOAuthHandlers } from '@shared/api/mock/handlers/oauth/kakao';
import { myCampaignHandlers } from '@entities/history/api/myMock';
import { applicationHandlers } from '@shared/api/mock/handlers/applications';
// import { reservationHandlers } from '@shared/api/mock/handlers/reservations';
import { campaignHandlers } from '@entities/campaign/api/mock/handlers';
import { reviewHandlers } from '@entities/review/api/mock/handlers';
import { reservationHandlers } from '@entities/reservation/api/mock/handlers';
import { notificationHandlers } from '@entities/notification/api/mock/handlers';

/**
 * 모든 MSW 핸들러
 *
 * 새로운 도메인 핸들러를 추가할 때는 여기에 추가하세요.
 */
export const handlers = [
  ...kakaoOAuthHandlers, // OAuth 핸들러 (외부 도메인)
  ...reviewHandlers,
  ...authHandlers,
  ...campaignHandlers,
  ...reviewHandlers,
  ...reservationHandlers,
  ...applicationHandlers,
  ...notificationHandlers,
];
