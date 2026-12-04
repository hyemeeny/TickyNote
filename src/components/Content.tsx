'use client';

import styled from 'styled-components';
import { logoutAction } from '@/actions/auth';
import TickyList from '@/components/TickyList';
import LinkButton from '@/components/LinkButton';

const Content = () => {
  return (
    <StyledContent>
      <TickyList />
      <LinkButton href="/ticky/new">새 노트</LinkButton>

      <StyledLogoutForm action={logoutAction}>
        <StyledLogoutButton type="submit">로그아웃</StyledLogoutButton>
      </StyledLogoutForm>
    </StyledContent>
  );
};

export default Content;

const StyledContent = styled.section`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const StyledLogoutForm = styled.form`
  padding-top: 1rem;
  border-top: 1px solid ${({ theme }) => theme.colors.gray};
  text-align: center;
`;

const StyledLogoutButton = styled.button`
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 0.25rem;
  transition: color 0.3s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.point};
  }
`;
