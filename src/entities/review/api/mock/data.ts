import { BlogReview } from '../../types/review.types';
import { INITIAL_CAMPAIGNS } from '@entities/campaign/api/mock/data';
import { generateId, getRandomDate, getRandomElement, getRandomImage } from '@/mocks/utils/random';

const REVIEW_TITLES = [
  '솔직한 체험 후기입니다.',
  '너무 좋았던 경험, 강력 추천해요!',
  '아쉬움이 남는 체험이었어요.',
  '재방문 의사 100%입니다.',
  '가성비 최고의 선택!',
  '친구랑 함께 다녀왔어요.',
  '데이트 코스로 딱이네요.',
  '부모님 모시고 가기 좋은 곳.',
];

const REVIEW_ARTICLES = [
  '전반적으로 만족스러운 체험이었습니다. 직원분들도 친절하시고 분위기도 좋았어요. 다만 주차가 조금 불편했습니다.',
  '기대 이상으로 훌륭했습니다. 특히 제공된 서비스가 너무 마음에 들었어요. 다음에도 또 이용하고 싶네요.',
  '생각보다 별로였어요. 사진이랑 실물이 좀 달라서 실망했습니다. 개선이 필요해 보여요.',
  '가격 대비 훌륭한 퀄리티였습니다. 주변 지인들에게도 추천하고 싶을 정도예요.',
  '분위기가 너무 좋아서 데이트하기 딱 좋았어요. 연인끼리 가시는 거 추천드립니다.',
  '부모님이 정말 좋아하셨어요. 가족 모임 장소로 강추합니다.',
  '위치도 찾기 쉽고 매장도 깔끔해서 좋았습니다. 재방문 의사 있습니다.',
  '서비스가 조금 아쉬웠지만 전반적으로는 괜찮았습니다.',
];

const createRandomBlogReview = (index: number): BlogReview => {
  const campaign = getRandomElement(INITIAL_CAMPAIGNS);

  // 캠페인 종료일 이후에 리뷰 작성
  const campaignEndDate = new Date(campaign.schedule.review.end);
  const reviewDate = getRandomDate(
    campaignEndDate,
    new Date(campaignEndDate.getTime() + 7 * 24 * 60 * 60 * 1000), // 종료 후 1주일 이내
  );

  return {
    id: `review_${generateId()}`,
    campaignId: campaign.id,
    thumbnail: getRandomImage(400, 300),
    title: getRandomElement(REVIEW_TITLES),
    article: getRandomElement(REVIEW_ARTICLES),
    url: 'https://blog.naver.com/blogpeople/150083273446',
    date: reviewDate.split('T')[0], // YYYY-MM-DD 형식
  };
};

export const INITIAL_REVIEWS: BlogReview[] = Array.from({ length: 50 }, (_, i) =>
  createRandomBlogReview(i),
);
