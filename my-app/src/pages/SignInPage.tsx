import { FigmaScreenDataProvider } from '@luna-figma/useFigmaScreenData';
import { SignInPage as FigmaSignInPage } from '@luna-figma/SignInPage';
import { SignInForm } from '../components/features/auth/SignInForm';

export function SignInPage() {
  return (
    <FigmaScreenDataProvider routePath="sign-in">
      <SignInForm />
      <FigmaSignInPage />
    </FigmaScreenDataProvider>
  );
}
