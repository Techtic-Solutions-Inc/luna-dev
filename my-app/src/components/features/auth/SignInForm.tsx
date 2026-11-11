import { useSignIn } from '../../../hooks/useSignIn';

/** Programmatic sign-in hook surface; submit UI is Figma-owned on SignInPage. */
export function SignInForm() {
  const { loading, error } = useSignIn();
  return (
    <>
      {loading ? (
        <p className="sr-only" role="status">
          Signing in…
        </p>
      ) : null}
      {error ? (
        <p className="sr-only" role="alert">
          {error}
        </p>
      ) : null}
    </>
  );
}
