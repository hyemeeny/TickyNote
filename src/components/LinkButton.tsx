import { ComponentProps } from 'react';
import Link from 'next/link';
import styled from 'styled-components';
import { buttonStyle, ButtonVariant } from '@/styles/buttonStyle';

interface LinkButtonProps extends ComponentProps<typeof Link> {
  $variant?: ButtonVariant;
}

const LinkButton = ({
  children,
  $variant = 'primary',
  ...props
}: LinkButtonProps) => {
  return (
    <StyledLink $variant={$variant} {...props}>
      {children}
    </StyledLink>
  );
};

export default LinkButton;

const StyledLink = styled(Link)<{ $variant?: ButtonVariant }>`
  ${buttonStyle}
  display: inline-block;
  text-align: center;
`;
