/**
 * MSW 핸들러 통합 Entry Point
 *
 * 각 도메인(Entity)별로 흩어진 핸들러들을 이곳에서 모아 통합합니다.
 * FSD 구조에 따라 `entities/{domain}/api/mock/handlers.ts`를 import하여 사용합니다.
 */

import { HttpHandler } from 'msw';

import { userHandlers } from '@entities/user/api/mock/handlers';
// import { campaignHandlers } from '@entities/campaign/api/mock/handlers';
// import { reviewHandlers } from '@entities/review/api/mock/handlers';
// import { reservationHandlers } from '@entities/reservation/api/mock/handlers';
// import { applicationHandlers } from '@entities/application/api/mock/handlers';
// import { notificationHandlers } from '@entities/notification/api/mock/handlers';

export const handlers: HttpHandler[] = [
  ...userHandlers,
  // ...campaignHandlers,
  // ...reviewHandlers,
  // ...reservationHandlers,
  // ...applicationHandlers,
  // ...notificationHandlers,
];
