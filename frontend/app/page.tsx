export default function Home() {
  return (
    <main className="page">
      <div className="topbar">
        <div className="brand">RIFU <span>STORE</span></div>
        <div className="status">PROJECT STARTER</div>
      </div>
      <section className="hero">
        <p className="eyebrow">DIGITAL PRODUCT PLATFORM</p>
        <h1>Welcome to <span>RIFU STORE</span></h1>
        <p className="description">
          আপনার ডিজিটাল প্রোডাক্ট স্টোরের মূল ওয়েব অ্যাপ প্রস্তুতির প্রথম ধাপ।
          User, Reseller এবং Owner panel পরবর্তী implementation phase-এ তৈরি হবে।
        </p>
        <div className="actions">
          <a href="/api-status">API Status</a>
          <a className="secondary" href="https://nextjs.org/docs">Next.js Docs</a>
        </div>
      </section>
      <section className="grid">
        {[
          ['01', 'User Portal', 'Product browsing, wallet, orders and key delivery'],
          ['02', 'Reseller Panel', 'Branch management, transfers and commissions'],
          ['03', 'Owner Panel', 'Products, users, permissions and system control'],
        ].map(([number, title, body]) => (
          <article className="panel" key={number}>
            <small>{number}</small><h2>{title}</h2><p>{body}</p>
            <span className="planned">PLANNED MODULE</span>
          </article>
        ))}
      </section>
      <footer>RIFU STORE · Development starter · Do not use for real transactions yet</footer>
    </main>
  );
}
