import { ReactNode } from 'react';
import styled from 'styled-components';

interface FormMessageProps {
  $type?: 'error' | 'info';
  children: ReactNode;
}

const FormMessage = ({ $type = 'error', children }: FormMessageProps) => {
  return (
    <StyledMessage $type={$type} role={$type === 'error' ? 'alert' : 'status'}>
      {children}
    </StyledMessage>
  );
};

export default FormMessage;

const StyledMessage = styled.p<{ $type: 'error' | 'info' }>`
  font-size: 0.8125rem;
  line-height: 1.4;
  color: ${({ theme, $type }) =>
    $type === 'error' ? theme.colors.red : theme.colors.point};
`;
