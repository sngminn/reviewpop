import { http, HttpResponse } from 'msw';
import { INITIAL_REVIEWS } from './data';
import { INITIAL_MODIFICATION_REQUESTS } from './modificationData';
import { PostReview, BlogReviews } from '../../types/review.types';
import { generateId, getRandomImage } from '@/mocks/utils/random';
import { ME } from '@entities/user/api/mock/data';

// 메모리상에서 리뷰 데이터 관리
const reviews = [...INITIAL_REVIEWS];
let modificationRequests = [...INITIAL_MODIFICATION_REQUESTS];

export const reviewHandlers = [
  // 리뷰 목록 조회 (Pagination)
  http.get('/api/reviews', ({ request }) => {
    const url = new URL(request.url);
    const page = Number(url.searchParams.get('page') || '1');
    const size = Number(url.searchParams.get('size') || '10');
    const campaignId = url.searchParams.get('campaignId');

    let filteredReviews = [...reviews];

    if (campaignId) {
      filteredReviews = filteredReviews.filter((r) => r.campaignId === campaignId);
    }

    // 최신순 정렬
    filteredReviews.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    const totalCount = filteredReviews.length;
    const totalPages = Math.ceil(totalCount / size);
    const start = (page - 1) * size;
    const end = start + size;
    const content = filteredReviews.slice(start, end);

    return HttpResponse.json<BlogReviews>({
      reviews: content,
      pageSize: size,
      hasNext: page < totalPages,
    });
  }),

  // 리뷰 작성 (블로그 URL 제출)
  http.post('/api/reviews', async ({ request }) => {
    const body = (await request.json()) as PostReview;
    const now = new Date().toISOString().split('T')[0];

    const newReview = {
      id: `review_${generateId()}`,
      campaignId: body.campaignId,
      thumbnail: getRandomImage(400, 300), // 썸네일은 크롤링해왔다고 가정하고 랜덤 생성
      title: '방금 등록된 따끈따끈한 리뷰', // 제목도 크롤링 가정
      article: '이 리뷰는 방금 등록되었습니다. 내용은 크롤링 예정입니다.', // 요약도 크롤링 가정
      url: body.reviewUrl,
      date: now,
    };

    reviews.unshift(newReview);

    return HttpResponse.json(newReview, { status: 201 });
  }),

  // 내 리뷰 수정 요청 목록 조회
  http.get('/api/reviews/modification-requests', () => {
    // 실제로는 Header의 Token에서 유저 정보를 가져옴 -> Mock에서는 ME로 고정
    const myRequests = modificationRequests.filter((req) => req.userId === ME.id);
    return HttpResponse.json(myRequests);
  }),

  // 리뷰 수정 (수정 요청 반영)
  http.patch('/api/reviews/:id', async ({ params, request }) => {
    const { id } = params;
    const body = (await request.json()) as Partial<PostReview>;

    const reviewIndex = reviews.findIndex((r) => r.id === id);

    if (reviewIndex > -1) {
      reviews[reviewIndex] = {
        ...reviews[reviewIndex],
        ...body, // URL 등 수정
        // 수정일 업데이트 등 추가 로직 가능
      };

      // 수정 요청이 있었다면 해결 처리 (목록에서 제거)
      modificationRequests = modificationRequests.filter((req) => req.reviewId !== id);

      return HttpResponse.json(reviews[reviewIndex]);
    }

    return new HttpResponse(null, { status: 404 });
  }),
];
