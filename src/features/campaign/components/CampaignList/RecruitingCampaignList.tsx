import { useEffect, useRef } from 'react';

import { EmptyState } from '@shared/components';
import { RecruitingCard } from '../CampaignCard/RecruitingCard';
import { InfiniteCampaignListProps } from './types';

import styles from './style.module.scss';

export function RecruitingCampaignList({
  data,
  isLoading,
  error,
  fetchNextPage,
  hasNextPage,
  isFetchingNextPage,
}: InfiniteCampaignListProps) {
  const observerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { threshold: 1.0 },
    );

    if (observerRef.current) observer.observe(observerRef.current);

    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const campaigns = data?.pages.flatMap((page) => page.content) || [];

  if (isLoading) {
    return <div>로딩 중...</div>;
  }

  if (error) {
    console.error('RecruitingCampaignList Error:', error);
    return <div>에러가 발생했습니다.</div>;
  }

  if (campaigns.length === 0) {
    return <EmptyState variant="no-opened" />;
  }

  return (
    <div className={styles.CampaignList} role="feed" aria-label="모집 중인 체험 목록">
      {campaigns.map((campaign) => (
        <RecruitingCard key={campaign.id} campaign={campaign} />
      ))}
      {/* 무한 스크롤 감지용 요소 */}
      <div ref={observerRef} style={{ height: '20px', background: 'transparent' }} />
      {isFetchingNextPage && <div>추가 로딩 중...</div>}
    </div>
  );
}
