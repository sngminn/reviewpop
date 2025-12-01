/**
 * Review 관련 타입 정의
 */

/**
 * 후기 생성
 */
export interface PostReview {
  /** 체험 ID */
  campaignId: string;
  /** 작성자 ID */
  userId: string;
  /** 블로그 링크 */
  reviewUrl: string;
}

/**
 * 블로그 리뷰 데이터
 */

export interface BlogReviews {
  reviews: BlogReview[];
  pageSize: number;
  hasNext: boolean;
}

export interface BlogReview {
  id: string;
  /** 체험 ID */
  campaignId: string;
  /** 썸네일 이미지 URL */
  thumbnail: string;
  /** 리뷰 제목 */
  title: string;
  /** 리뷰 본문 요약 */
  article: string;
  /** 블로그 글 링크 */
  url: string;
  /** 작성일 */
  date: string;
}

export interface ReviewModificationRequest {
  id: string;
  userId: string;
  reviewId: string;
  imageUrls: string[]; // 수정 요청 시 첨부된 이미지 (예: 가이드라인)
  content: string; // 수정 요청 내용
  precaution: string[]; // 주의사항
  createdAt: string;
}
