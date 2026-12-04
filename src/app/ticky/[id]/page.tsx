'use client';

import { useParams } from 'next/navigation';
import styled from 'styled-components';
import { useTickyDetail } from '@/hooks/useTicky';
import { flexRowCenter } from '@/styles/mixins';
import TickyForm from '@/components/TickyForm';
import Loading from '@/components/Loading';

const EditTickyPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: ticky, isPending, isError } = useTickyDetail(id);

  if (isPending) return <Loading />;
  if (isError || !ticky) {
    return (
      <StyledText role="alert">
        존재하지 않거나 불러올 수 없는 노트입니다.
      </StyledText>
    );
  }

  return <TickyForm mode="edit" id={id} defaultValues={ticky} />;
};

export default EditTickyPage;

const StyledText = styled.p`
  ${flexRowCenter}
  min-height: 8rem;
  font-size: 0.875rem;
  text-align: center;
  color: ${({ theme }) => theme.colors.gray};
`;
