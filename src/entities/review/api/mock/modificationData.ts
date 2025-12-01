import { ReviewModificationRequest } from '../../types/review.types';
import { INITIAL_REVIEWS } from './data';
import { ME } from '@entities/user/api/mock/data';
import { generateId, getRandomDate, getRandomElement, getRandomInt } from '@/mocks/utils/random';

const MODIFICATION_CONTENTS = [
  '사진이 너무 어둡습니다. 밝게 보정 부탁드립니다.',
  '브랜드 로고가 잘 보이게 다시 찍어주세요.',
  '필수 키워드가 누락되었습니다. "데이트팝"을 포함해주세요.',
  '본문에 오타가 있습니다. 확인 부탁드립니다.',
  '지도 첨부가 안 되어 있습니다.',
];

const PRECAUTIONS = [
  '수정 기한은 요청일로부터 3일 이내입니다.',
  '가이드라인을 준수하지 않을 경우 재수정 요청이 있을 수 있습니다.',
  '문의사항은 1:1 문의를 이용해주세요.',
];

const createRandomModificationRequest = (
  reviewId: string,
  userId: string,
): ReviewModificationRequest => {
  const requestDate = getRandomDate(new Date(), new Date()); // 오늘 날짜

  return {
    id: `req_${generateId()}`,
    userId,
    reviewId,
    imageUrls: [],
    content: getRandomElement(MODIFICATION_CONTENTS),
    precaution: getRandomElement([PRECAUTIONS]), // 배열 전체를 하나로 취급하거나, 여러 개를 뽑거나. 여기선 편의상 전체.
    createdAt: requestDate.toISOString(),
  };
};

export const INITIAL_MODIFICATION_REQUESTS: ReviewModificationRequest[] = [];

// 리뷰 중 약 20%에 대해 수정 요청 생성
INITIAL_REVIEWS.forEach((review) => {
  // ME가 작성한 리뷰에는 테스트를 위해 높은 확률로 수정 요청 추가
  // (현재 INITIAL_REVIEWS에는 ME가 작성한 게 없을 수도 있음. 핸들러에서 추가한 것만 ME 것임)
  // 하지만 초기 데이터에도 ME가 작성한 걸로 가정하고 몇 개 넣을 수도 있지만,
  // 여기서는 랜덤하게 생성.

  if (Math.random() < 0.2) {
    // userId는 해당 리뷰의 작성자 ID를 따라가야 함.
    // 하지만 BlogReview 타입에는 userId가 없음 (기획상 블로그 리뷰는 링크만 있으므로).
    // 그러나 수정 요청은 '우리 앱 유저'에게 보내는 것이므로,
    // Application -> Review 연결고리가 있어야 함.
    // 현재 Mock Data 구조상 BlogReview에는 userId가 없으므로,
    // 임의로 ME에게 할당된 수정 요청을 몇 개 만듦.
    INITIAL_MODIFICATION_REQUESTS.push(createRandomModificationRequest(review.id, ME.id));
  }
});
