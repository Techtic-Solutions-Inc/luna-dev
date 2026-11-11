import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { PublicLayout } from '../components/layout/PublicLayout';
import { ProtectedRoute } from '../components/layout/ProtectedRoute';
import { NotFound } from '../components/NotFound';
import { ForgotPasswordPlaceholder } from '../pages/ForgotPasswordPlaceholder';
import { PolicyPlaceholder } from '../pages/PolicyPlaceholder';
import { DashboardPlaceholder } from '../pages/DashboardPlaceholder';
import { VisitorHomePage } from '../pages/VisitorHomePage';
import { SignInPage } from '../pages/SignInPage';
import { SignUpPage } from '../pages/SignUpPage';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<VisitorHomePage />} />
          <Route path="home" element={<VisitorHomePage />} />
          <Route path="sign-in" element={<SignInPage />} />
          <Route path="sign-up" element={<SignUpPage />} />
          <Route path="forgot-password" element={<ForgotPasswordPlaceholder />} />
          <Route path="privacy-policy" element={<PolicyPlaceholder title="Privacy Policy" />} />
          <Route path="terms-of-service" element={<PolicyPlaceholder title="Terms of Service" />} />
        </Route>
        <Route element={<AppShell />}>
          <Route element={<ProtectedRoute />}>
            <Route path="dashboard" element={<DashboardPlaceholder />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
