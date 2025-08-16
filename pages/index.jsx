import dynamic from 'next/dynamic';

const Navbar = dynamic(() => import('navbar/Navbar'), { ssr: false });
const LoanForm = dynamic(() => import('loan/LoanForm'), { ssr: false });

export default function Home() {
  return (
    <div>
      <div>
        <h1>MFE - ROOT</h1>
      </div>
      <Navbar />
      <main style={{ padding: '20px' }}>
        <LoanForm />
      </main>
    </div>
  );
}
