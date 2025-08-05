import RSCDemo from '@/components/RSC';
import ClientDemo from '@/components/ClientSide';

export default function Home() {
  return (
    <main>
      <p>Let's go!</p>
      <ClientDemo>
        <RSCDemo />
      </ClientDemo>
    </main>
  );
}
