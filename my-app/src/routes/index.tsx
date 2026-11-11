import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { ProtectedRoute } from '../components/layout/ProtectedRoute';
import { Home } from '../components/features/Home';
import { NotFound } from '../components/NotFound';
import { ForgotPasswordPlaceholder } from '../pages/ForgotPasswordPlaceholder';
import { PolicyPlaceholder } from '../pages/PolicyPlaceholder';
import { DashboardPlaceholder } from '../pages/DashboardPlaceholder';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<Home />} />
          <Route path="home" element={<Home />} />
          <Route path="sign-in" element={<Home />} />
          <Route path="sign-up" element={<Home />} />
          <Route path="forgot-password" element={<ForgotPasswordPlaceholder />} />
          <Route path="privacy-policy" element={<PolicyPlaceholder title="Privacy Policy" />} />
          <Route path="terms-of-service" element={<PolicyPlaceholder title="Terms of Service" />} />
          <Route element={<ProtectedRoute />}>
            <Route path="dashboard" element={<DashboardPlaceholder />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
