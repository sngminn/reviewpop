import { http, HttpResponse } from 'msw';
import { LoginRequest, LoginResponse } from '../../types/user.types';
import { ME } from './data';

export const userHandlers = [
  // 로그인
  http.post('/api/login', async ({ request }) => {
    const body = (await request.json()) as LoginRequest;

    // 간단한 검증 (실제로는 DB 조회)
    if (body.email === ME.email) {
      return HttpResponse.json<LoginResponse>(
        {
          user: ME,
          token: 'mock_access_token_12345',
        },
        {
          headers: {
            'Set-Cookie': 'accessToken=mock_access_token_12345; Path=/; HttpOnly',
          },
        },
      );
    }

    return new HttpResponse(null, { status: 401 });
  }),

  // 내 정보 조회
  http.get('/api/users/me', ({ cookies }) => {
    const { accessToken } = cookies;

    if (accessToken === 'mock_access_token_12345') {
      return HttpResponse.json(ME);
    }

    return new HttpResponse(null, { status: 401 });
  }),

  // 로그아웃
  http.post('/api/logout', () => {
    return new HttpResponse(null, {
      headers: {
        'Set-Cookie': 'accessToken=; Path=/; Max-Age=0',
      },
    });
  }),
];
