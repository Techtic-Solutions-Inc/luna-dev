import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <main role="alert" style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>404 - Page Not Found</h1>
      <p>
        <Link to="/">Return home</Link>
      </p>
    </main>
  );
}
