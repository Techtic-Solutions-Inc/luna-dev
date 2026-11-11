import { Link } from 'react-router-dom';

export function PolicyPlaceholder({ title }: { title: string }) {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>{title}</h1>
      <p>
        <Link to="/home">Back to Home</Link>
      </p>
    </main>
  );
}
