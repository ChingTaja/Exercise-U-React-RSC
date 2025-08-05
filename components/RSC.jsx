import ClientDemo from './ClientSide';

export default function RSCDemo() {
  console.log('RSCDemo rendered');
  return (
    <div className="rsc">
      <h2>A React Server Component</h2>
      <p>
        Will <strong>ONLY</strong> be rendered on the server or at build time.
      </p>
      <p>
        <strong>NEVER</strong> on the client-side!
      </p>
      {/* !! in server side component , can directly import client side component */}
      <ClientDemo />
    </div>
  );
}
