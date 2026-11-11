import { FigmaScreenDataProvider } from '@luna-figma/useFigmaScreenData';
import { SignUpPage as FigmaSignUpPage } from '@luna-figma/SignUpPage';
import { SignUpForm } from '../components/features/auth/SignUpForm';

export function SignUpPage() {
  return (
    <FigmaScreenDataProvider routePath="sign-up">
      <SignUpForm />
      <FigmaSignUpPage />
    </FigmaScreenDataProvider>
  );
}
