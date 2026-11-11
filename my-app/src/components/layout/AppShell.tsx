import styled from 'styled-components';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

const Shell = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

const Body = styled.div`
  display: flex;
  flex: 1;
  min-height: 0;
`;

const Main = styled.main`
  flex: 1;
  min-width: 0;
  padding: var(--spacing-padding-24);
`;

export function AppShell() {
  return (
    <Shell>
      <Header />
      <Body>
        <Sidebar />
        <Main id="main-content">
          <Outlet />
        </Main>
      </Body>
    </Shell>
  );
}
