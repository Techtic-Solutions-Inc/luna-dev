import styled from 'styled-components';
import { FontAwesomeIconDemo } from '../demo/FontAwesomeIconDemo';

const Panel = styled.section`
  max-width: 720px;
`;

const Title = styled.h1`
  font-family: var(--font-heading);
  font-size: 2rem;
  margin: 0 0 var(--spacing-padding-16);
  color: var(--color-secondary);
`;

const Lead = styled.p`
  margin: 0 0 var(--spacing-padding-24);
  color: var(--color-color-131);
  line-height: 1.6;
`;

export function Home() {
  return (
    <Panel>
      <Title>Agentwise Frontend Shell</Title>
      <Lead>
        Vite + React + TypeScript scaffold with React Router, axios, styled-components theme tokens,
        and protected routes. Visitor marketing screens will mount here in follow-on tickets.
      </Lead>
      <FontAwesomeIconDemo />
    </Panel>
  );
}
