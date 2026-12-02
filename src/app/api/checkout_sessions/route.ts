import Stripe from 'stripe'

const PRICE_GBP = 2700

const variants = {
  black: 'Midnight Black',
  bone: 'Raw Bone',
} as const

export async function POST(request: Request) {
  try {
    if (!process.env.STRIPE_SECRET_KEY) {
      return Response.json({ error: 'Stripe is not configured yet.' }, { status: 503 })
    }

    const body = (await request.json()) as { variant?: string; quantity?: number }
    const variant = body.variant === 'bone' ? 'bone' : 'black'
    const color = variants[variant]
    const quantity = Math.min(10, Math.max(1, Math.floor(Number(body.quantity) || 1)))
    const origin = (process.env.NEXT_PUBLIC_URL || new URL(request.url).origin).replace(/\/$/, '')
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      allowed_payment_method_types: ['card', 'klarna', 'afterpay_clearpay', 'link'],
      line_items: [
        {
          quantity,
          price_data: {
            currency: 'gbp',
            unit_amount: PRICE_GBP,
            product_data: {
              name: `Anti-Bureaucracy Cap — ${color}`,
              description: `Color: ${color}`,
              images: [`${origin}/assets/caps.png`],
              metadata: { variant, color },
            },
          },
        },
      ],
      shipping_address_collection: { allowed_countries: ['GB'] },
      shipping_options: [
        {
          shipping_rate_data: {
            type: 'fixed_amount',
            fixed_amount: { amount: quantity * PRICE_GBP >= 5000 ? 0 : 495, currency: 'gbp' },
            display_name: quantity * PRICE_GBP >= 5000 ? 'Free UK Express' : 'Royal Mail Tracked',
          },
        },
      ],
      success_url: `${origin}/?checkout=success`,
      cancel_url: `${origin}/?checkout=cancelled`,
      metadata: { variant, color },
    })

    return Response.json({ url: session.url })
  } catch (error) {
    console.error('Stripe Checkout error', error)
    return Response.json({ error: 'Unable to start checkout. Please try again.' }, { status: 500 })
  }
}
