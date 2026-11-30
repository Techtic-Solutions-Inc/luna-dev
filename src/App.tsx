import { useEffect, useState } from "react";
import { FigmaScreenPage } from "./components/luna-figma/FigmaScreenPage";
import { VisitorSignupScreen } from "./screens/VisitorSignupScreen";

function readRoutePath(): string {
  if (typeof window === "undefined") {
    return "content-library";
  }
  return window.location.pathname.replace(/^\/+|\/+$/g, "") || "content-library";
}

export default function App() {
  const [path, setPath] = useState(readRoutePath);
  useEffect(() => {
    const onPop = () => setPath(readRoutePath());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  if (path === "sign-up" || path === "signup") {
    return <VisitorSignupScreen />;
  }

  return <FigmaScreenPage routePath="content-library" />;
}
