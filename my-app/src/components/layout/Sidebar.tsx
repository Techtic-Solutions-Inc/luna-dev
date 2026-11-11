import { NavLink } from 'react-router-dom';
import styled from 'styled-components';

const Aside = styled.aside`
  width: 220px;
  flex-shrink: 0;
  padding: var(--spacing-padding-24) var(--spacing-padding-16);
  border-right: 1px solid color-mix(in srgb, var(--color-secondary) 12%, transparent);

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    display: none;
  }
`;

const LinkItem = styled(NavLink)`
  display: block;
  padding: var(--spacing-padding-10) var(--spacing-padding-12);
  margin-bottom: var(--spacing-padding-4);
  border-radius: var(--radius-radius-8);
  color: var(--color-secondary);
  text-decoration: none;

  &.active {
    background: color-mix(in srgb, var(--accent-token) 25%, transparent);
    color: var(--color-secondary);
  }

  &:hover {
    background: color-mix(in srgb, var(--accent-token) 15%, transparent);
  }
`;

export function Sidebar() {
  return (
    <Aside aria-label="Sidebar navigation">
      <LinkItem to="/" end>
        Overview
      </LinkItem>
      <LinkItem to="/home">Visitor Home</LinkItem>
      <LinkItem to="/dashboard">Dashboard</LinkItem>
    </Aside>
  );
}
