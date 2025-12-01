import { Campaign, CampaignCategory, CampaignStatus } from '../../types/campaign.types';
import {
  generateId,
  getRandomBoolean,
  getRandomDate,
  getRandomElement,
  getRandomElements,
  getRandomImage,
  getRandomInt,
} from '@/mocks/utils/random';

const CATEGORIES: CampaignCategory[] = [
  '음료',
  '뷰티',
  '식품',
  '전자제품',
  '건강',
  '패션',
  '가전',
  '향수',
  '액세서리',
  '생활용품',
  '기타',
];

const STATUSES: CampaignStatus[] = [
  'beforeRecruiting',
  'recruiting',
  'inProgress',
  'completed',
  'closed',
];

const LOCATIONS = [
  { sido: '서울', sigungu: '강남구' },
  { sido: '서울', sigungu: '마포구' },
  { sido: '서울', sigungu: '송파구' },
  { sido: '경기', sigungu: '성남시' },
  { sido: '경기', sigungu: '수원시' },
  { sido: '부산', sigungu: '해운대구' },
];

const createRandomCampaign = (index: number): Campaign => {
  const category = getRandomElement(CATEGORIES);
  const status = getRandomElement(STATUSES);
  const location = getRandomElement(LOCATIONS);

  // 기준일: 2025-12-01
  const NOW = new Date('2025-12-01');

  // 모집 시작일: 현재 기준 -30일 ~ +30일 사이 랜덤
  const appStart = new Date(NOW);
  appStart.setDate(NOW.getDate() + getRandomInt(-30, 30));

  // 모집 기간: 7일 ~ 14일
  const appEnd = new Date(appStart);
  appEnd.setDate(appStart.getDate() + getRandomInt(7, 14));

  // 당첨자 발표: 모집 종료 후 1일 ~ 3일 뒤
  const annStart = new Date(appEnd);
  annStart.setDate(appEnd.getDate() + getRandomInt(1, 3));
  const annEnd = new Date(annStart); // 발표는 보통 당일 마감 혹은 하루

  // 리뷰 기간: 발표 후 1일 ~ 3일 뒤 시작, 14일 ~ 21일간 진행
  const reviewStart = new Date(annStart);
  reviewStart.setDate(annStart.getDate() + getRandomInt(1, 3));
  const reviewEnd = new Date(reviewStart);
  reviewEnd.setDate(reviewStart.getDate() + getRandomInt(14, 21));

  return {
    id: `campaign_${generateId()}`,
    title: `[${category}] ${location.sido} ${location.sigungu} 방문 체험단 모집 ${index + 1}`,
    brand: `브랜드_${generateId()}`,
    thumbnail: getRandomImage(400, 300),
    detailImages: [getRandomImage(800, 600), getRandomImage(800, 600)],
    description: `이 캠페인은 ${category} 카테고리의 ${index + 1}번째 체험단입니다.`,
    status,
    category,
    schedule: {
      application: {
        start: appStart.toISOString(),
        end: appEnd.toISOString(),
      },
      winnerAnnouncement: {
        start: annStart.toISOString(),
        end: annEnd.toISOString(),
      },
      review: {
        start: reviewStart.toISOString(),
        end: reviewEnd.toISOString(),
      },
    },
    location,
    address: `${location.sido} ${location.sigungu} 상세주소 123`,
    maxRecruitment: getRandomInt(5, 20),
    currentRecruitment: getRandomInt(0, 50),
    selectedCount: status === 'recruiting' ? 0 : getRandomInt(5, 20),
    providedItem: `${category} 관련 제공 상품 세트`,
    reservationPrecaution: ['예약은 필수입니다.', '노쇼 시 불이익이 있을 수 있습니다.'],
  };
};

export const INITIAL_CAMPAIGNS: Campaign[] = Array.from({ length: 50 }, (_, i) =>
  createRandomCampaign(i),
);
