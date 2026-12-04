'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import styled from 'styled-components';
import { Ticky } from '@/types/ticky';
import { useTicky } from '@/hooks/useTicky';
import { flexRowCenter } from '@/styles/mixins';
import Search from '@/components/Search';
import TickyItem from '@/components/TickyItem';
import Pagination from '@/components/Pagination';
import Loading from '@/components/Loading';

const LIMIT = 5;

const TickyList = () => {
  const searchParams = useSearchParams();
  const query = searchParams.get('query') || '';
  const [search, setSearch] = useState(query);
  const [page, setPage] = useState(1);
  const { data, isPending, isError } = useTicky(query, page, LIMIT);

  useEffect(() => {
    setPage(1);
  }, [query]);

  return (
    <>
      <Search search={search} setSearch={setSearch} />
      {isPending && <Loading />}
      {isError && (
        <StyledText role="alert">목록을 불러오지 못했습니다.</StyledText>
      )}
      {data && data.data.length === 0 && (
        <StyledText role="status">
          {query ? '검색 결과가 없습니다.' : '아직 작성한 노트가 없습니다.'}
        </StyledText>
      )}
      {data && (
        <>
          <StyledList>
            {data.data.map((ticky: Ticky) => (
              <TickyItem key={ticky.id} ticky={ticky} />
            ))}
          </StyledList>
          {data.data.length > 0 && (
            <Pagination
              page={page}
              totalPage={data.pagination.totalPage}
              onChange={setPage}
            />
          )}
        </>
      )}
    </>
  );
};

export default TickyList;

const StyledList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const StyledText = styled.p`
  ${flexRowCenter}
  min-height: 8rem;
  font-size: 0.875rem;
  text-align: center;
  color: ${({ theme }) => theme.colors.gray};
`;
