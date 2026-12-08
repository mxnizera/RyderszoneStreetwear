export default function CancelledPage() {
  return (
    <main style={{
      minHeight: '100vh',
      background: '#090909',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      fontFamily: 'Arial, sans-serif',
      textAlign: 'center',
    }}>
      <section style={{ maxWidth: '520px' }}>
        <div style={{ fontSize: '58px', marginBottom: '20px' }}>×</div>

        <h1 style={{
          fontSize: '32px',
          letterSpacing: '2px',
          textTransform: 'uppercase',
        }}>
          Checkout cancelled
        </h1>

        <p style={{ color: '#aaa', lineHeight: 1.7 }}>
          Your checkout was cancelled and you have not been charged.
          Your items are waiting for you in the store.
        </p>

        <a href="/" style={{
          display: 'inline-block',
          marginTop: '24px',
          padding: '15px 28px',
          background: '#fff',
          color: '#000',
          textDecoration: 'none',
          fontWeight: 'bold',
          letterSpacing: '1px',
        }}>
          RETURN TO STORE
        </a>
      </section>
    </main>
  )
}
