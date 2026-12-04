'use client';

import styled, { keyframes } from 'styled-components';

const DOT_DELAYS = ['0s', '0.2s', '0.4s'];

const Loading = () => {
  return (
    <StyledLoading>
      {DOT_DELAYS.map((delay) => (
        <StyledDot key={delay} $delay={delay} />
      ))}
    </StyledLoading>
  );
};

export default Loading;

const dotBlink = keyframes`
  0%,
  80%,
  100% {
    opacity: 0.2;
    transform: scale(0.8);
  }

  40% {
    opacity: 1;
    transform: scale(1);
  }
`;

const StyledLoading = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  padding: 0.5rem 0;
`;

const StyledDot = styled.span<{ $delay: string }>`
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background-color: ${({ theme }) => theme.colors.point};
  animation: ${dotBlink} 1.4s ease-in-out infinite;
  animation-delay: ${({ $delay }) => $delay};
`;
