declare module '@luna-figma/HomePage' {
  export function HomePage(): import('react').ReactElement;
}

declare module '@luna-figma/SignInPage' {
  export function SignInPage(): import('react').ReactElement;
}

declare module '@luna-figma/SignUpPage' {
  export function SignUpPage(): import('react').ReactElement;
}

declare module '@luna-figma/useFigmaScreenData' {
  import type { ReactNode } from 'react';
  export function FigmaScreenDataProvider(props: {
    routePath?: string;
    children?: ReactNode;
  }): import('react').ReactElement;
}
