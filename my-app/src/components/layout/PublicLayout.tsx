import { Outlet } from 'react-router-dom';

/** Full-bleed visitor and auth routes without dashboard chrome. */
export function PublicLayout() {
  return <Outlet />;
}
