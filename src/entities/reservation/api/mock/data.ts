// import { Reservation, RESERVATION_STATUSES } from '../../types/reservation.types';
// import { INITIAL_USERS } from '@entities/user/api/mock/data';
// import { INITIAL_CAMPAIGNS } from '@entities/campaign/api/mock/data';
// import { generateId, getRandomDate, getRandomElement, getRandomInt } from '@/mocks/utils/random';

// const createRandomReservation = (index: number): Reservation => {
//   // TODO: Application으로 전환
//   const user = getRandomElement(INITIAL_USERS);
//   const campaign = getRandomElement(INITIAL_CAMPAIGNS);

//   // 예약 가능 기간: 당첨자 발표 후 ~ 리뷰 마감 전 (대략적으로 설정)
//   const startDate = new Date(campaign.schedule.winnerAnnouncement.end);
//   const endDate = new Date(campaign.schedule.review.end);
//   const reservationDate = getRandomDate(startDate, endDate);

//   const status = getRandomElement([...RESERVATION_STATUSES]);
//   const isVisited = status === 'completed';

//   return {
//     id: `reservation_${generateId()}`,
//     userId: user.id,
//     campaignId: campaign.id,
//     applicationId: `application_${generateId()}`, // Application Mock이 아직 없으므로 임의 생성
//     date: reservationDate, // getRandomDate가 이미 string 반환함
//     personCount: getRandomInt(1, 4),
//     isVisited,
//     status,
//     createdAt: new Date().toISOString(),
//   };
// };

// export const INITIAL_RESERVATIONS: Reservation[] = Array.from({ length: 30 }, (_, i) =>
//   createRandomReservation(i),
// );
