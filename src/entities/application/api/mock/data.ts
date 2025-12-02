import { Application, APPLICATION_STATUSES, ReviewStatus } from '../../types/application.types';
import { INITIAL_USERS } from '@entities/user/api/mock/data';
import { INITIAL_CAMPAIGNS } from '@entities/campaign/api/mock/data';
import { generateId, getRandomDate, getRandomElement, getRandomInt } from '@/mocks/utils/random';
import { CampaignDetail } from '@entities/campaign/types/campaign.types';

const REVIEW_STATUSES: ReviewStatus[] = [
  'visited',
  'notReviewed',
  'reviewPending',
  'requiredForEditing',
  'reviewed',
];

const createRandomApplication = (userId: string, campaign: CampaignDetail): Application => {
  // Readonly 배열을 Mutable로 취급하기 위해 전개 연산자 사용하거나 getRandomElement가 readonly 받아야 함.
  // getRandomElement는 제네릭이라 readonly 배열도 받을 수 있음.
  const status = getRandomElement([...APPLICATION_STATUSES]);
  let reviewStatus: ReviewStatus | undefined = undefined;

  if (status === 'reviewed' || status === 'completed') {
    reviewStatus = getRandomElement(REVIEW_STATUSES);
  }

  // 캠페인 모집 기간 내에 지원
  const appDate = getRandomDate(
    new Date(campaign.schedule.application.start),
    new Date(campaign.schedule.application.end),
  );

  return {
    id: `application_${generateId()}`,
    userId,
    campaign,
    name: '김신청',
    blogAddress: 'https://blog.naver.com/applicant',
    phoneNumber: '010-1234-5678',
    status,
    reviewStatus,
    isReservated: status === 'completed' || status === 'reviewed', // 대략적인 로직
    createdAt: appDate,
    reservationDate: status === 'completed' ? new Date().toISOString() : undefined,
  };
};

export const INITIAL_APPLICATIONS: Application[] = [];

// 각 유저가 랜덤하게 몇 개의 캠페인에 지원하도록 생성
INITIAL_USERS.forEach((user) => {
  const applyCount = getRandomInt(0, 5); // 유저당 0~5개 지원
  const campaigns = [...INITIAL_CAMPAIGNS].sort(() => 0.5 - Math.random()); // 캠페인 섞기
  const targetCampaigns = campaigns.slice(0, applyCount);

  targetCampaigns.forEach((campaign) => {
    // Campaign 타입을 CampaignDetail로 캐스팅 (Mock 데이터상으로는 필드가 거의 같으므로)
    INITIAL_APPLICATIONS.push(createRandomApplication(user.id, campaign as CampaignDetail));
  });
});
