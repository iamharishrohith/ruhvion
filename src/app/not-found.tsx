export default function NotFound() {
  return (
    <>
      <h1>This page does not exist.</h1>
      <p>The address may be old or mistyped. Every place in the building is listed above.</p>
      <div className="nav">
        {/* A full page load on purpose: it lets the 3D view start. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="b p" href="/">
          Go to the reception
        </a>
      </div>
    </>
  );
}
