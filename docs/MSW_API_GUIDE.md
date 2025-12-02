# 📚 MSW API 가이드

안녕하세요! 프론트엔드 개발을 더 빠르고 효율적으로 하기 위해 도입한 **MSW(Mock Service Worker)** 사용법을 알려드릴게요.
백엔드 API가 아직 준비되지 않았어도, 실제 서버와 통신하는 것처럼 개발할 수 있어요.

## 🛠️ 어떻게 동작하나요?

```mermaid
sequenceDiagram
    participant Component as React Component
    participant Hook as Custom Hook (useQuery)
    participant MSW as MSW (Browser)
    participant Handler as Mock Handler

    Component->>Hook: 데이터 요청 (useUser, useCampaigns...)
    Hook->>MSW: HTTP Request (GET /api/...)
    Note over MSW: 요청 가로채기 (Intercept)
    MSW->>Handler: 핸들러 실행
    Handler-->>MSW: Mock Data 반환 (JSON)
    MSW-->>Hook: HTTP Response (200 OK)
    Hook-->>Component: 데이터 전달
```

브라우저에서 발생하는 네트워크 요청을 **Service Worker**가 가로채서, 우리가 미리 정의해둔 **Mock Data**를 반환해주는 방식이에요.

---

## 🔑 인증 (Auth)

로그인이 필요한 API는 헤더에 토큰을 실어서 보내야 해요.
`apiClient`를 사용하면 자동으로 처리되니 걱정 마세요!

| Method | Endpoint           | 설명         | Request                 | Response          |
| :----- | :----------------- | :----------- | :---------------------- | :---------------- |
| `POST` | `/api/auth/login`  | 로그인       | `{ provider, code }`    | `{ token, user }` |
| `POST` | `/api/auth/logout` | 로그아웃     | -                       | `200 OK`          |
| `GET`  | `/api/users/me`    | 내 정보 조회 | `Header: Authorization` | `User` 객체       |

---

## 📦 도메인별 API 명세

### 1. 캠페인 (Campaign)

체험단 캠페인 목록과 상세 정보를 조회해요.

**GET /api/campaigns**

- **Params**: `page`, `size`, `category`, `sort`
- **Response**:

```json
{
  "content": [
    {
      "id": "campaign_1",
      "title": "성수동 핫플레이스 체험",
      "category": "맛집",
      "status": "recruiting",
      ...
    }
  ],
  "totalElements": 50,
  "totalPages": 5,
  "last": false
}
```

### 2. 리뷰 (Review)

리뷰 목록을 조회하거나, 새로운 리뷰를 작성해요.

**GET /api/reviews**

- **Params**: `page`, `size`, `campaignId`, `userId`, `sort`
- **Response**: `BlogReviews` 객체

**POST /api/reviews**

- **Body**:

```json
{
  "campaignId": "campaign_1",
  "userId": "user_1",
  "reviewUrl": "https://blog.naver.com/..."
}
```

### 3. 예약 (Reservation)

체험 방문 예약을 관리해요.

**POST /api/reservations**

- **Body**:

```json
{
  "campaignId": "campaign_1",
  "selectedDate": "2025-12-25",
  "selectedTime": "14:00"
}
```

**POST /api/reservations/:id/cancel**

- 예약 취소 요청이에요. 성공 시 `200 OK`를 반환해요.

### 4. 지원 (Application)

캠페인에 지원하거나 내 지원 내역을 확인해요.

**GET /api/applications**

- **Params**: `campaignId` (특정 캠페인의 내 지원 내역 조회 시)
- **Response**: `Application[]`

**POST /api/applications**

- **Body**:

```json
{
  "campaignId": "campaign_1",
  "name": "홍길동",
  "phoneNumber": "010-1234-5678",
  "blogAddress": "https://blog.naver.com/..."
}
```

### 5. 알림 (Notification)

내 알림 목록을 조회하고 읽음 처리해요.

**GET /api/notifications**

- **Response**: `Notification[]` (최신순 정렬)

**PATCH /api/notifications/:id/read**

- 해당 알림을 읽음 처리해요.
- **특이사항**: 이 알림보다 **최신이거나 같은 시간**에 생성된 알림들도 함께 읽음 처리돼요. (퉁쳐서 읽기!)

---

## 🪝 이렇게 사용하세요 (Custom Hooks)

우리는 `React Query`를 사용하여 데이터를 가져와요. 미리 만들어둔 Hook을 사용하면 아주 편해요!

### 📋 사용 가능한 Hooks 목록

| 도메인           | Hook 이름               | 설명                           | 파라미터                             | 반환값                                   |
| :--------------- | :---------------------- | :----------------------------- | :----------------------------------- | :--------------------------------------- |
| **Campaign**     | `useCampaigns`          | 캠페인 목록 조회 (단일 페이지) | `params?: { page, size, status... }` | `Campaign[]`                             |
|                  | `useInfiniteCampaigns`  | 캠페인 목록 무한 스크롤 조회   | `params?: { size, status... }`       | `InfiniteData<PageResponse<Campaign>>`   |
|                  | `useCampaignDetails`    | 캠페인 상세 정보 조회          | `id: string`                         | `CampaignDetail`                         |
| **User**         | `useUserInfo`           | 내 정보 조회                   | -                                    | `User`                                   |
| **History**      | `useMyCampaigns`        | 내 지원 내역 목록 조회         | `userId?: string`                    | `Application[]`                          |
| **Application**  | `useApplicationDetails` | 특정 캠페인 지원 내역 조회     | `campaignId: string`                 | `Application`                            |
| **Notification** | `useNotifications`      | 알림 목록 조회                 | -                                    | `{ newNotifications, oldNotifications }` |

### 사용 예시 1: 무한 스크롤 (Infinite Query)

```tsx
import { useInfiniteCampaigns } from '@entities/campaign/hooks/useCampaigns';

function CampaignList() {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteCampaigns({
    size: 10,
    status: 'recruiting',
  });

  return (
    <div>
      {data?.pages.map((page) =>
        page.content.map((campaign) => <CampaignCard key={campaign.id} campaign={campaign} />),
      )}
      {hasNextPage && (
        <button onClick={() => fetchNextPage()}>
          {isFetchingNextPage ? '로딩 중...' : '더 보기'}
        </button>
      )}
    </div>
  );
}
```

### 사용 예시 2: 데이터 수정 (Mutation)

```tsx
import { useReserve } from '@entities/reservation/hooks/useReserve';

function ReserveButton() {
  const { mutate: reserve } = useReserve();

  const handleReserve = () => {
    reserve(
      { campaignId: '1', selectedDate: '...', selectedTime: '...' },
      {
        onSuccess: () => alert('예약 성공!'),
        onError: () => alert('예약 실패 ㅠㅠ'),
      },
    );
  };

  return <button onClick={handleReserve}>예약하기</button>;
}
```

---

## 🚧 주요 변경 사항 (Type Changes)

기존(develop 브랜치) 코드와 비교해서 달라진 부분들이 있어요.
더 튼튼하고 확장성 있는 구조를 만들기 위해 몇 가지를 수정했습니다.

### 1. 모든 ID는 이제 `string`이에요

- **Before**: `id: number` (예: `1`, `2`)
- **After**: `id: string` (예: `"user_123"`, `"campaign_abc"`)
- **Why?**: 나중에 UUID를 쓰거나, DB가 바뀌어도 유연하게 대응하기 위해서예요. 프론트엔드에서는 ID가 숫자인지 문자인지 신경 쓰지 않고, 그냥 고유한 식별자로만 다루기로 했어요.

### 2. 타입 정의 방식이 바뀌었어요 (Single Source of Truth)

- **Before**: 타입을 먼저 정의하고, 관련된 배열을 따로 만들었어요. (실수로 둘이 달라질 위험이 있었죠!)
- **After**: `const` 배열을 먼저 만들고, 거기서 타입을 뽑아내요.
  ```typescript
  // 이제 이거 하나만 관리하면 돼요!
  export const CAMPAIGN_STATUS = ['recruiting', 'ongoing', 'completed'] as const;
  export type CampaignStatus = (typeof CAMPAIGN_STATUS)[number];
  ```
- **Why?**: "타입에는 있는데 실제 값으로는 못 쓰는" 상황을 원천 봉쇄하기 위해서예요. 코드와 타입이 항상 100% 일치합니다.

### 3. `User`에 `updatedAt`이 생겼어요

- **Change**: `User` 타입에 `updatedAt` 필드 추가
- **Why?**: DB 스키마(DBML)에는 있는데 프론트엔드 타입엔 빠져 있었어요. 데이터의 일관성을 위해 맞췄습니다.

### 4. 리뷰 수정 요청 타입 명확화

- **Before**: `ReviewRequest` (이름이 너무 포괄적이었어요)
- **After**: `ReviewModificationRequest`
- **Why?**: 이게 "리뷰를 작성하는 요청"인지, "수정해달라는 요청"인지 헷갈리지 않게 이름을 구체적으로 바꿨어요.

---

## 💡 꿀팁

- **데이터가 이상한가요?**
  - `src/entities/{도메인}/api/mock/data.ts` 파일을 확인해보세요. 초기 데이터가 거기 있어요.
- **새로운 API가 필요한가요?**
  - `handlers.ts`에 핸들러를 추가하고, `data.ts`에 필요한 데이터를 넣으면 돼요.
- **타입이 안 맞나요?**
  - `types/{도메인}.types.ts`를 확인해주세요. 우리는 TypeScript를 사랑하니까요! 💙

---

## 🔌 나중에 백엔드 나오면 어떡해요?

걱정 마세요! 우리는 이미 준비가 다 되어 있습니다.
`apiClient`가 환경 변수를 바라보고 있기 때문에, 설정만 살짝 바꿔주면 됩니다.

### 1. 환경 변수 변경 (.env)

```bash
# 지금 (MSW 사용)
NEXT_PUBLIC_API_MOCKING=enabled
NEXT_PUBLIC_API_URL=http://localhost:3000/api

# 나중 (실제 서버 사용)
NEXT_PUBLIC_API_MOCKING=disabled
NEXT_PUBLIC_API_URL=https://api.reviewpop.com  <-- 여기만 실제 서버 주소로 변경!
```

### 2. MSW 끄기

`NEXT_PUBLIC_API_MOCKING`을 `disabled`로 바꾸면, 브라우저에서 MSW가 실행되지 않고 요청이 `NEXT_PUBLIC_API_URL`로 바로 날아갑니다.
코드 수정? **0줄**입니다. 😎

궁금한 점이 있다면 언제든 물어봐주세요! 행복한 개발 되세요! 🍀
