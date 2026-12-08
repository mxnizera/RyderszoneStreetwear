import Stripe from 'stripe'

type Props = {
  searchParams: Promise<{ session_id?: string }>
}

export default async function SuccessPage({ searchParams }: Props) {
  const { session_id } = await searchParams
  const secretKey = process.env.STRIPE_SECRET_KEY

  let paid = false
  let amount = ''

  if (session_id && secretKey) {
    try {
      const stripe = new Stripe(secretKey)
      const session = await stripe.checkout.sessions.retrieve(session_id)

      paid = session.payment_status === 'paid'

      if (paid && session.amount_total !== null) {
        amount = new Intl.NumberFormat('en-GB', {
          style: 'currency',
          currency: session.currency || 'gbp',
        }).format(session.amount_total / 100)
      }
    } catch (error) {
      console.error('Could not verify Stripe payment:', error)
    }
  }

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
        <div style={{ fontSize: '58px', marginBottom: '20px' }}>
          {paid ? '✓' : '!' }
        </div>

        <h1 style={{
          fontSize: '32px',
          letterSpacing: '2px',
          textTransform: 'uppercase',
        }}>
          {paid ? 'Order confirmed' : 'Payment not confirmed'}
        </h1>

        <p style={{ color: '#aaa', lineHeight: 1.7 }}>
          {paid
            ? 'Thank you for your purchase. Your payment has been successfully received.'
            : 'We could not confirm your payment. Please return to the store or contact us if you believe this is an error.'}
        </p>

        {paid && amount && (
          <p style={{ fontSize: '20px', margin: '24px 0' }}>
            Total paid: <strong>{amount}</strong>
          </p>
        )}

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
