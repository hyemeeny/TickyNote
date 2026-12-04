import { css, DefaultTheme } from 'styled-components';
import { darken } from 'polished';

export type ButtonVariant = 'primary' | 'secondary' | 'danger';

const getBaseColor = (theme: DefaultTheme, $variant?: ButtonVariant) => {
  switch ($variant) {
    case 'secondary':
      return theme.colors.gray;
    case 'danger':
      return theme.colors.red;
    default:
      return theme.colors.point;
  }
};

export const buttonStyle = css<{ $variant?: ButtonVariant }>`
  box-sizing: border-box;
  padding: 0.5rem 1.25rem;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  line-height: 1.5;
  transition: background-color 0.3s ease;
  background-color: ${({ theme, $variant }) => getBaseColor(theme, $variant)};

  &:hover {
    background-color: ${({ theme, $variant }) =>
      darken(0.04, getBaseColor(theme, $variant))};
  }
`;
