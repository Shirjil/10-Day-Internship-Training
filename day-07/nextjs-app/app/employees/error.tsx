'use client';

export default function ErrorPage() {
  return (
    <>
      <p className="error">Something went wrong. Check that the API is running.</p>
      <button onClick={() => window.location.reload()}>Try again</button>
    </>
  );
}
