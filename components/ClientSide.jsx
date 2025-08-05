'use client';
// import RSCDemo from '@/components/RSC';

export default function ClientDemo({ children }) {
  console.log('ClientDemo rendered');
  return (
    <div className="client-cmp">
      <h2>A React Client Component</h2>
      <p>
        Will be rendered on the client <strong>AND</strong> the server.
      </p>
      {/* 無法直接在 client component 裡面 import server component */}
      {/* 如果可以的話 , 只是因為server component 被轉換成 client component*/}
      {/* <RSCDemo /> */}
      {children}
    </div>
  );
}
