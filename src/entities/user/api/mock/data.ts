// import { User } from '../../types/user.types';
// import {
//   generateId,
//   getRandomBoolean,
//   getRandomDate,
//   getRandomElement,
//   getRandomInt,
// } from '@/mocks/utils/random';
// import { OAuthProvider } from '@/shared/types/auth.types';

// /**
//  * 개발용 고정 계정 (Me)
//  * 로그인 시 이 계정 정보를 반환합니다.
//  */
// export const ME: User = {
//   id: 'user_me_12345',
//   name: '김리뷰',
//   email: 'reviewpop@example.com',
//   phoneNumber: '010-1234-5678',
//   blogAddress: 'https://blog.naver.com/reviewpop',
//   provider: 'naver',
//   createdAt: '2024-01-01T00:00:00.000Z',
//   updatedAt: '2024-01-01T00:00:00.000Z',
// };

// /**
//  * 랜덤 유저 생성 Factory
//  */
// const createRandomUser = (index: number): User => {
//   const providers: OAuthProvider[] = ['naver', 'kakao'];
//   const createdAt = getRandomDate(new Date('2023-01-01'), new Date());

//   return {
//     id: `user_${generateId()}`,
//     name: `체험단${index + 1}`,
//     email: `user${index + 1}@example.com`,
//     phoneNumber: `010-${getRandomInt(1000, 9999)}-${getRandomInt(1000, 9999)}`,
//     blogAddress: `https://blog.naver.com/user${index + 1}`,
//     provider: getRandomElement(providers),
//     createdAt,
//     updatedAt: createdAt,
//   };
// };

// /**
//  * 초기 유저 데이터 (20명)
//  */
// export const INITIAL_USERS: User[] = Array.from({ length: 20 }, (_, i) => createRandomUser(i));
