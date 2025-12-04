// import { http, HttpResponse } from 'msw';
// import { INITIAL_RESERVATIONS } from './data';
// import { PostReservation, Reservation } from '../../types/reservation.types';
// import { ME } from '@entities/user/api/mock/data';
// import { generateId } from '@/mocks/utils/random';

// // 메모리상에서 예약 데이터 관리
// const reservations = [...INITIAL_RESERVATIONS];

// export const reservationHandlers = [
//   // 내 예약 목록 조회
//   http.get('/api/reservations', () => {
//     // 실제로는 Header의 Token에서 유저 정보를 가져옴 -> Mock에서는 ME로 고정
//     const myReservations = reservations.filter((r) => r.userId === ME.id);

//     // 최신순 정렬
//     myReservations.sort(
//       (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
//     );

//     return HttpResponse.json(myReservations);
//   }),

//   // 예약 신청
//   http.post('/api/reservations', async ({ request }) => {
//     const body = (await request.json()) as PostReservation;
//     const now = new Date().toISOString();

//     const newReservation: Reservation = {
//       id: `reservation_${generateId()}`,
//       userId: ME.id,
//       campaignId: body.campaignId,
//       applicationId: body.applicationId,
//       date: body.date,
//       personCount: body.personCount,
//       isVisited: false,
//       status: 'pending',
//       createdAt: now,
//     };

//     reservations.unshift(newReservation);

//     return HttpResponse.json(newReservation, { status: 201 });
//   }),

//   // 예약 취소
//   http.post('/api/reservations/:id/cancel', ({ params }) => {
//     const { id } = params;
//     const reservationIndex = reservations.findIndex((r) => r.id === id);

//     if (reservationIndex > -1) {
//       reservations[reservationIndex] = {
//         ...reservations[reservationIndex],
//         status: 'cancelled',
//       };
//       return HttpResponse.json(reservations[reservationIndex]);
//     }

//     return new HttpResponse(null, { status: 404 });
//   }),
// ];
