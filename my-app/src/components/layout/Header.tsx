import { Link } from 'react-router-dom';
import styled from 'styled-components';

const Bar = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--spacing-padding-16) var(--spacing-padding-24);
  border-bottom: 1px solid color-mix(in srgb, var(--color-secondary) 15%, transparent);
`;

const Brand = styled(Link)`
  font-family: var(--font-heading);
  font-size: 1.25rem;
  color: var(--color-secondary);
  text-decoration: none;
`;

const Nav = styled.nav`
  display: flex;
  gap: var(--spacing-gap-16);
  a {
    color: var(--color-secondary);
    text-decoration: none;
    &:hover {
      color: var(--accent-token);
    }
  }
`;

export function Header() {
  return (
    <Bar>
      <Brand to="/">Agentwise</Brand>
      <Nav aria-label="Primary">
        <Link to="/home">Home</Link>
        <Link to="/sign-in">Sign In</Link>
        <Link to="/sign-up">Sign Up</Link>
      </Nav>
    </Bar>
  );
}
