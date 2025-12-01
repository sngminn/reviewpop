import { useEffect, useRef } from 'react';

import { EmptyState } from '@shared/components';
import { diff } from '@shared/lib/date';
import { BeforeRecruitingCard } from '../CampaignCard/BeforeRecruitingCard';
import { InfiniteCampaignListProps } from './types';

import styles from './style.module.scss';

export function BeforeRecruitingCampaignList({
  data,
  isLoading,
  fetchNextPage,
  hasNextPage,
  isFetchingNextPage,
}: Omit<InfiniteCampaignListProps, 'error'>) {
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

  if (campaigns.length === 0) {
    return null;
  }

  return (
    <div className={styles.CampaignList} role="feed" aria-label="오픈 예정 체험 목록">
      {campaigns
        .sort((a, b) => diff(a.schedule.application.start, b.schedule.application.start))
        .map((campaign) => (
          <BeforeRecruitingCard key={campaign.id} campaign={campaign} />
        ))}
      <div ref={observerRef} style={{ height: '20px', background: 'transparent' }} />
      {isFetchingNextPage && <div>추가 로딩 중...</div>}
    </div>
  );
}
