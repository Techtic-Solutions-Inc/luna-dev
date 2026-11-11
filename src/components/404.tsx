/**
 * Standalone 404 surface for Luna ticket deliverables and Figma preview routes.
 */
export default function NotFoundPage() {
  return (
    <main className="box-border min-h-[50vh] flex flex-col items-center justify-center gap-4 p-8 text-center bg-color-27 text-success">
      <h1 className="font-eb-garamond text-[48px] font-[500] leading-[1.2]">404</h1>
      <p className="font-almarai text-[18px] opacity-[0.8] max-w-md">
        The page you requested does not exist. Use the site navigation to return to Home, Sign In, or Sign Up.
      </p>
    </main>
  );
}
