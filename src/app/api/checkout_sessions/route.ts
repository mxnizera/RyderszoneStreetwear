
import Stripe from 'stripe'

const PRICE_GBP = 2100

const variants = {
  black: 'Midnight Black',
  bone: 'Raw Bone',
} as const

type Variant = keyof typeof variants

type CartItem = {
  variant: Variant
  quantity: number
}

export async function POST(request: Request) {
  try {
    if (!process.env.STRIPE_SECRET_KEY) {
      return Response.json(
        { error: 'Stripe is not configured yet.' },
        { status: 503 },
      )
    }

    const body = await request.json()

    let items: CartItem[] = []

    // Carrinho com vários produtos
    if (Array.isArray(body.items)) {
      const grouped = new Map<Variant, number>()

      for (const item of body.items) {
        if (
          !item ||
          (item.variant !== 'black' && item.variant !== 'bone')
        ) {
          return Response.json(
            { error: 'Invalid product variant.' },
            { status: 400 },
          )
        }

        const variant = item.variant as Variant
        const quantity = Math.floor(Number(item.quantity))

        if (!Number.isFinite(quantity) || quantity < 1) {
          return Response.json(
            { error: 'Invalid product quantity.' },
            { status: 400 },
          )
        }

        grouped.set(
          variant,
          Math.min(10, (grouped.get(variant) || 0) + quantity),
        )
      }

      items = Array.from(grouped, ([variant, quantity]) => ({
        variant,
        quantity,
      }))
    } else {
      // Compatibilidade com compras antigas / FAST BUY
      const variant: Variant =
        body.variant === 'bone' ? 'bone' : 'black'

      const quantity = Math.min(
        10,
        Math.max(1, Math.floor(Number(body.quantity) || 1)),
      )

      items = [{ variant, quantity }]
    }

    if (items.length === 0) {
      return Response.json(
        { error: 'Your cart is empty.' },
        { status: 400 },
      )
    }

    const subtotal = items.reduce(
      (total, item) => total + item.quantity * PRICE_GBP,
      0,
    )

    const totalQuantity = items.reduce(
      (total, item) => total + item.quantity,
      0,
    )

    const origin = (
      process.env.NEXT_PUBLIC_URL || new URL(request.url).origin
    ).replace(/\/$/, '')

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

    const lineItems = items.map((item) => {
      const color = variants[item.variant]

      return {
        quantity: item.quantity,
        price_data: {
          currency: 'gbp',
          unit_amount: PRICE_GBP,
          product_data: {
            name: `Anti-Bureaucracy Cap — ${color}`,
            description: `Color: ${color}`,
            images: [`${origin}/assets/caps.png`],
            metadata: {
              variant: item.variant,
              color,
            },
          },
        },
      }
    })

    const freeShipping = subtotal >= 5000

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      allowed_payment_method_types: [
        'card',
        'klarna',
        'afterpay_clearpay',
        'link',
      ],
      line_items: lineItems,
      shipping_address_collection: {
        allowed_countries: ['GB'],
      },
      shipping_options: [
        {
          shipping_rate_data: {
            type: 'fixed_amount',
            fixed_amount: {
              amount: freeShipping ? 0 : 495,
              currency: 'gbp',
            },
            display_name: freeShipping
              ? 'Free UK Express'
              : 'Royal Mail Tracked',
          },
        },
      ],
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout/cancelled`,
      metadata: {
        total_quantity: String(totalQuantity),
        cart: items
          .map(
            (item) =>
              `${variants[item.variant]} x ${item.quantity}`,
          )
          .join(', '),
      },
    })

    return Response.json({ url: session.url })
  } catch (error) {
    console.error('Stripe Checkout error', error)

    return Response.json(
      { error: 'Unable to start checkout. Please try again.' },
      { status: 500 },
    )
  }
}
