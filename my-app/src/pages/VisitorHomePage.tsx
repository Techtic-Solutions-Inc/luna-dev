import { FigmaScreenDataProvider } from '@luna-figma/useFigmaScreenData';
import { HomePage } from '@luna-figma/HomePage';
import { useVisitorHome } from '../hooks/useVisitorHome';

export function VisitorHomePage() {
  const { loading, error, empty } = useVisitorHome();

  return (
    <FigmaScreenDataProvider routePath="home">
      {loading ? (
        <p className="sr-only" role="status">
          Loading visitor home…
        </p>
      ) : null}
      {error ? (
        <p className="sr-only" role="alert">
          {error}
        </p>
      ) : null}
      {empty ? (
        <p className="sr-only" role="status">
          Visitor home has no content yet.
        </p>
      ) : null}
      <HomePage />
    </FigmaScreenDataProvider>
  );
}
