const apiBaseUrl = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000').replace(/\/$/, '');
const healthUrl = `${apiBaseUrl}/api/health`;

export default function ApiStatus() {
  return (
    <main className="page">
      <a href="/">← Home</a>
      <section className="hero">
        <h1>API Health Check</h1>
        <p>Backend health endpoint: <code>{healthUrl}</code></p>
        <p>নতুন ট্যাবে URL-টি খুলে API response দেখুন।</p>
        <a href={healthUrl} target="_blank" rel="noreferrer">Open API Health</a>
      </section>
    </main>
  );
}
