import { ComponentProps } from 'react';
import Link from 'next/link';
import styled from 'styled-components';

const AuthLink = ({ children, ...props }: ComponentProps<typeof Link>) => {
  return (
    <StyledAuthLink>
      <Link {...props}>{children}</Link>
    </StyledAuthLink>
  );
};

export default AuthLink;

const StyledAuthLink = styled.div`
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px solid ${({ theme }) => theme.colors.gray};
  font-size: 0.875rem;
  text-align: center;

  a {
    color: inherit;
    text-decoration: underline;
    text-underline-offset: 0.25rem;
    transition: color 0.3s ease;
  }

  a:hover {
    color: ${({ theme }) => theme.colors.point};
  }
`;
