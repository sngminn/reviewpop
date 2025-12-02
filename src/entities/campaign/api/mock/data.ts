import { CampaignDetail, CAMPAIGN_CATEGORIES, CAMPAIGN_STATUSES } from '../../types/campaign.types';
import {
  generateId,
  getRandomBoolean,
  getRandomElement,
  getRandomElements,
  getRandomImage,
  getRandomInt,
} from '@/mocks/utils/random';

const LOCATIONS = [
  { sido: '서울', sigungu: '강남구' },
  { sido: '서울', sigungu: '마포구' },
  { sido: '서울', sigungu: '송파구' },
  { sido: '경기', sigungu: '성남시' },
  { sido: '경기', sigungu: '수원시' },
  { sido: '부산', sigungu: '해운대구' },
];

const KEYWORDS = ['맛집', '데이트', '핫플', '가성비', '분위기', '감성', '포토존', '신상'];

const createRandomCampaign = (index: number): CampaignDetail => {
  const category = getRandomElement([...CAMPAIGN_CATEGORIES]);
  const status = getRandomElement([...CAMPAIGN_STATUSES]);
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
    title: `${location.sido} ${location.sigungu} 방문 체험단 모집 ${index + 1}`,
    brand: `브랜드_${generateId()}`,
    thumbnail: getRandomImage(400, 300),
    detailImages: Array(6 + Math.floor(Math.random() * 10))
      .fill('')
      .map(() =>
        getRandomImage(
          400 + Math.floor(Math.random() * 400),
          400 + Math.floor(Math.random() * 400),
        ),
      ),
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

    // 상세 정보 (CampaignDetail)
    estimatedValue: getRandomInt(10000, 100000),
    keywords: getRandomElements(KEYWORDS, 3),
    visitReservation: {
      businessHours: [
        { start: '09:00', end: '22:00' },
        { start: '09:00', end: '22:00' },
        { start: '09:00', end: '22:00' },
        { start: '09:00', end: '22:00' },
        { start: '09:00', end: '22:00' },
        { start: '10:00', end: '23:00' },
        'closed',
      ],
      isReservationRequired: getRandomBoolean(),
      reservationMethod: '전화 예약',
      visitReservationNotice: '방문 전 예약 필수입니다.',
    },
    reviewMission: [
      '매장 내/외부 사진 5장 이상',
      '메뉴 사진 3장 이상',
      '지도 첨부 필수',
      '키워드 3개 이상 포함',
    ],
    reviewMissionNotice: '가이드라인을 준수하지 않을 경우 수정 요청이 있을 수 있습니다.',
    requirements: ['블로그 일 방문자 100명 이상', '성실하게 리뷰 작성해주실 분'],
    precautions: ['타 쿠폰 중복 사용 불가', '주말/공휴일 사용 불가'],
  };
};

export const INITIAL_CAMPAIGNS: CampaignDetail[] = Array.from({ length: 50 }, (_, i) =>
  createRandomCampaign(i),
);
