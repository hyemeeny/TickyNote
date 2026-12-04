// components/Button.tsx
import { ButtonHTMLAttributes, forwardRef } from 'react';
import styled from 'styled-components';
import { buttonStyle, ButtonVariant } from '@/styles/buttonStyle';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  $variant?: ButtonVariant;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, type = 'button', $variant = 'primary', ...props }, ref) => {
    return (
      <StyledButton ref={ref} type={type} $variant={$variant} {...props}>
        {children}
      </StyledButton>
    );
  }
);

Button.displayName = 'Button';

export default Button;

const StyledButton = styled.button<{ $variant?: ButtonVariant }>`
  ${buttonStyle}

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;
