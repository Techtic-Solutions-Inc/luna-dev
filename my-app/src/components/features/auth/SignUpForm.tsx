import { useSignUp } from '../../../hooks/useSignUp';

/** Programmatic sign-up hook surface; submit UI is Figma-owned on SignUpPage. */
export function SignUpForm() {
  const { loading, error } = useSignUp();
  return (
    <>
      {loading ? (
        <p className="sr-only" role="status">
          Creating account…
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
