/**
 * Legacy root Vite entry for Figma-only previews.
 * JAW-9721/9725/9744 ship through my-app/ (AppRouter + @luna-figma pages).
 */
import { FigmaScreenPage } from "./components/luna-figma/FigmaScreenPage";

export default function App() {
  return <FigmaScreenPage />;
}
