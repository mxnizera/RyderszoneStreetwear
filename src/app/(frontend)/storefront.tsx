'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { SiAfterpay, SiApplepay, SiGooglepay, SiKlarna, SiStripe } from 'react-icons/si'
import { useState } from 'react'

type Variant = 'black' | 'bone'
type CartItem = { variant: Variant; quantity: number }

const variants = {
  black: { name: 'Midnight Black', hex: '#101012' },
  bone: { name: 'Raw Bone', hex: '#EDE6D8' },
} as const

const highlights = [
  'Heavyweight Polyester/Cotton Twill (Unstructured 6-Panel)',
  'Front High-Density “Anti-Bureaucracy” Emblem Embroidery',
  'Left-Side Signature “ryderszone™” Wordmark Embroidery',
  'Adjustable Strap with Antique Brass Clasp',
  'Adjustable Head Circumference for a Secure, Comfortable Fit',
]

function Spark({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
      <path
        d="M20 0c0 14-6 20-20 20 14 0 20 6 20 20 0-14 6-20 20-20C26 20 20 14 20 0Z"
        fill="currentColor"
      />
    </svg>
  )
}

function Arrow() {
  return <span aria-hidden="true">↗</span>
}

export default function Storefront() {
  const [variant, setVariant] = useState<Variant>('black')
  const [cartOpen, setCartOpen] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0)
  const subtotal = cartItems.reduce((total, item) => total + item.quantity * 21, 0)

  const addToBag = () => {
    setCartItems((current) => {
      const existing = current.find((item) => item.variant === variant)
      if (existing) {
        return current.map((item) =>
          item.variant === variant
            ? { ...item, quantity: Math.min(10, item.quantity + quantity) }
            : item,
        )
      }
      return [...current, { variant, quantity: Math.min(10, quantity) }]
    })
    setError('')
    setCartOpen(true)
  }

  const updateCartQuantity = (itemVariant: Variant, change: number) => {
    setCartItems((current) =>
      current
        .map((item) =>
          item.variant === itemVariant
            ? { ...item, quantity: item.quantity + change }
            : item,
        )
        .filter((item) => item.quantity > 0)
        .map((item) => ({ ...item, quantity: Math.min(10, item.quantity) })),
    )
  }

  const checkout = async (express = false, expressItems?: CartItem[]) => {
    const items = expressItems ?? cartItems
    if (items.length === 0) {
      setError('Your bag is empty. Add a cap before checkout.')
      return
    }

    setError('')
    setLoading(true)
    try {
      const response = await fetch('/api/checkout_sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items, express }),
      })
      const data = await response.json()
      if (!response.ok || !data.url) throw new Error(data.error || 'Checkout is unavailable.')
      window.location.assign(data.url)
    } catch (checkoutError) {
      setError(checkoutError instanceof Error ? checkoutError.message : 'Checkout is unavailable.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="store">
      <header className="site-header">
        <a href="#" className="header-brand" aria-label="Ryderszone home">
          <Image
            src="/assets/wordmark-v2.png?rev=4"
            alt="Ryderszone"
            width={420}
            height={140}
            priority
            unoptimized
          />
          <span>RYDERSZONE™ / SS26</span>
        </a>
        <div className="live-pill">
          <span /> DROP 001 // LIMITED RUN — NO RESTOCK
        </div>
        <button className="cart-toggle" onClick={() => setCartOpen(true)}>
          BAG ({totalItems})
        </button>
      </header>

      <section className="hero">
        <h1 className="hero-heading">ANTI-BUREAUCRACY // 001</h1>
        <div className="hero-art">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <Image
              src="/assets/hero-drop-hq.jpg?rev=5"
              alt="Midnight Black and Raw Bone Anti-Bureaucracy caps displayed on a concrete plinth"
              width={2752}
              height={1536}
              priority
              loading="eager"
              unoptimized
            />
          </motion.div>
        </div>
        <div className="marquee" aria-hidden="true">
          <div>
            ★ FOR THE OUTLIERS ★ DROP 001 ★ UK EXCLUSIVE ★ ANTI-BUREAUCRACY ★ FOR THE OUTLIERS ★
            DROP 001 ★ UK EXCLUSIVE ★ ANTI-BUREAUCRACY ★
          </div>
        </div>
      </section>

      <section className="product" id="drop">
        <div className="bento-gallery">
          <motion.figure
            className="bento-card bento-card--main"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <span className="hud-corners" aria-hidden="true" />
            <AnimatePresence mode="wait">
              <motion.div
                key={`${variant}-side`}
                initial={{ opacity: 0, scale: 1.015 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <Image
                  src={
                    variant === 'black'
                      ? '/assets/black-side-v2.jpg?rev=4'
                      : '/assets/bone-side-v2.jpg?rev=4'
                  }
                  alt={`${variants[variant].name} cap showing front and side embroidery`}
                  width={2400}
                  height={1792}
                  loading="eager"
                  unoptimized
                />
              </motion.div>
            </AnimatePresence>
            <figcaption>
              <span>VIEW // 01</span>
              <span>3/4 PROFILE</span>
            </figcaption>
          </motion.figure>
          <motion.figure
            className="bento-card bento-card--detail"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.08 }}
          >
            <span className="hud-corners" aria-hidden="true" />
            <AnimatePresence mode="wait">
              <motion.div
                key={`${variant}-front`}
                initial={{ opacity: 0, scale: 1.015 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <Image
                  src={
                    variant === 'black'
                      ? '/assets/black-front-v2.jpg?rev=4'
                      : '/assets/bone-front-v2.jpg?rev=4'
                  }
                  alt={`${variants[variant].name} cap front embroidery detail`}
                  width={variant === 'black' ? 1024 : 2400}
                  height={variant === 'black' ? 765 : 1792}
                  loading="eager"
                  unoptimized
                />
              </motion.div>
            </AnimatePresence>
            <figcaption>
              <span>VIEW // 02</span>
              <span>EMBROIDERY MACRO</span>
            </figcaption>
          </motion.figure>
        </div>

        <div className="buy-column">
          <div className="product-info">
            <p className="eyebrow">RYDERSZONE™ // DROP 001</p>
            <h2>ANTI-BUREAUCRACY CAP</h2>
            <div className="price-row">
              <strong>£21.00 GBP</strong>
              <span>VAT INCLUDED // UK TRACKED DISPATCH</span>
            </div>
            <div className="rule" />
            <div className="option-head">
              <span>SELECT COLOURWAY</span>
              <strong>{variants[variant].name}</strong>
            </div>
            <div className="swatches">
              {(Object.keys(variants) as Variant[]).map((item) => (
                <button
                  key={item}
                  className={variant === item ? 'swatch active' : 'swatch'}
                  onClick={() => {
  setVariant(item)
  setQuantity(1)
}}
                  aria-label={`Select ${variants[item].name}`}
                >
                  <span style={{ background: variants[item].hex }} />
                  <b>{item === 'black' ? '01. MIDNIGHT BLACK' : '02. RAW BONE'}</b>
                </button>
              ))}
            </div>
            <ul className="highlights">
              {highlights.map((item) => (
                <li key={item}>
                  <span>✦</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="qty product-qty">
              <span>QUANTITY</span>
              <div>
                <button
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  disabled={quantity <= 1}
                >
                  −
                </button>
                <b>{quantity}</b>
                <button
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((current) => Math.min(10, current + 1))}
                  disabled={quantity >= 10}
                >
                  +
                </button>
              </div>
            </div>
            <button className="fast-buy-button" onClick={addToBag}>
              <span>ADD TO BAG</span>
              <Arrow />
            </button>
            <button
              className="fast-buy-button"
              onClick={() => checkout(true, [{ variant, quantity }])}
              disabled={loading}
            >
              <span>{loading ? 'CONNECTING...' : 'FAST BUY — £21.00'}</span>
              <Arrow />
            </button>
            <div className="express-marks" aria-label="Express checkout methods">
              <span>EXPRESS CHECKOUT</span>
              <SiApplepay aria-label="Apple Pay" />
              <SiGooglepay aria-label="Google Pay" />
              <SiKlarna aria-label="Klarna" />
            </div>
            {error && <p className="error">{error}</p>}
            <p className="dispatch">
              <span /> READY TO DISPATCH Â· ROYAL MAIL TRACKED
            </p>
          </div>
        </div>
      </section>

      <section className="specs">
        <div className="spec-title">
          <p>PRODUCT INTELLIGENCE</p>
          <h2>
            THE FINE PRINT.
            <br />
            <em>ZERO BUREAUCRACY.</em>
          </h2>
        </div>
        <div className="accordions">
          <details open>
            <summary>
              01 — SHIPPING & DISPATCH <span>−</span>
            </summary>
            <p>
              Orders dispatch within 1–2 working days via Royal Mail Tracked 24/48. Free UK express
              delivery on orders over £50.
            </p>
          </details>
          <details>
            <summary>
              02 — RETURNS <span>+</span>
            </summary>
            <p>
              14-day hassle-free UK returns. Items must be unworn and returned with original
              packaging.
            </p>
          </details>
          <details>
            <summary>
              03 — FABRIC & CARE <span>+</span>
            </summary>
            <dl className="fabric-facts">
              <div>
                <dt>FABRIC TYPE</dt>
                <dd>Cotton</dd>
              </div>
              <div>
                <dt>MATERIAL</dt>
                <dd>Polyester / Cotton</dd>
              </div>
            </dl>
            <div className="material-notes">
              <p>
                <strong>ADJUSTABLE HEAD CIRCUMFERENCE</strong>
                The adjustable head circumference ensures a comfortable and secure fit for various
                head sizes, enhancing the wearer&apos;s experience.
              </p>
              <p>
                <strong>POLYESTER COTTON BLEND</strong>
                The blend of polyester and cotton provides a balance of durability and comfort,
                making the cap suitable for extended wear in different conditions.
              </p>
              <p>
                <strong>CARE</strong>
                Spot clean only. Do not machine wash or tumble dry.
              </p>
            </div>
          </details>
        </div>
      </section>

      <section className="trust">
        <span>SECURE CHECKOUT</span>
        <div className="payment-mark" aria-label="Stripe">
          <SiStripe aria-hidden="true" />
        </div>
        <div className="payment-mark" aria-label="Apple Pay">
          <SiApplepay aria-hidden="true" />
        </div>
        <div className="payment-mark" aria-label="Google Pay">
          <SiGooglepay aria-hidden="true" />
        </div>
        <div className="payment-mark" aria-label="Klarna">
          <SiKlarna aria-hidden="true" />
        </div>
        <div className="payment-mark clearpay-mark" aria-label="Clearpay">
          <SiAfterpay aria-hidden="true" />
          <b>CLEARPAY</b>
        </div>
      </section>

      <footer>
        <div className="newsletter">
          <Spark />
          <p>EARLY ACCESS / PRIVATE RELEASES</p>
          <h2>
            JOIN THE
            <br />
            <em>INNER ZONE.</em>
          </h2>
          <form onSubmit={(event) => event.preventDefault()}>
            <input type="email" aria-label="Email address" placeholder="EMAIL ADDRESS" />
            <button type="submit">
              JOIN <Arrow />
            </button>
          </form>
        </div>
        <div className="footer-bottom">
          <Image
            src="/assets/ryderszone.png"
            alt="Ryderszone"
            width={360}
            height={120}
            unoptimized
          />
          <nav>
            <a href="#">TERMS</a>
            <a href="#">PRIVACY</a>
            <a href="#">REFUND POLICY</a>
          </nav>
          <span>
            © 2025 RYDERSZONE™
            <br />
            ALL RIGHTS RESERVED
          </span>
        </div>
      </footer>

      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.button
              className="cart-scrim"
              aria-label="Close cart"
              onClick={() => setCartOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.aside
              className="cart-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 260 }}
            >
              <div className="cart-head">
                <strong>YOUR BAG / {totalItems}</strong>
                <button onClick={() => setCartOpen(false)}>CLOSE ×</button>
              </div>
              {cartItems.length === 0 ? (
                <p className="cart-note">YOUR BAG IS EMPTY. ADD A CAP TO GET STARTED.</p>
              ) : (
                <>
                <div className="cart-items-scroll">
                  {cartItems.map((item) => (
                    <div className="cart-line" key={item.variant}>
                      <div className="cart-thumb cart-thumb--photo">
                        <Image
                          src={
                            item.variant === 'black'
                              ? '/assets/black-front-v2.jpg?rev=4'
                              : '/assets/bone-front-v2.jpg?rev=4'
                          }
                          alt={`${variants[item.variant].name} cap`}
                          width={item.variant === 'black' ? 1024 : 2400}
                          height={item.variant === 'black' ? 765 : 1792}
                          unoptimized
                        />
                      </div>
                      <div className="cart-product">
                        <div>
                          <strong>ANTI-BUREAUCRACY CAP</strong>
                          <span>{variants[item.variant].name}</span>
                        </div>
                        <strong>£21.00</strong>
                      </div>
                      <div className="qty">
                        <span>QUANTITY</span>
                        <div>
                          <button
                            aria-label={`Remove one ${variants[item.variant].name} cap`}
                            onClick={() => updateCartQuantity(item.variant, -1)}
                          >
                            −
                          </button>
                          <b>{item.quantity}</b>
                          <button
                            aria-label={`Add one ${variants[item.variant].name} cap`}
                            onClick={() => updateCartQuantity(item.variant, 1)}
                            disabled={item.quantity >= 10}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  </div>
                  <div className="shipping">
                    <div>
                      <span>FREE UK EXPRESS</span>
                      <span>
                        {subtotal >= 50 ? 'UNLOCKED' : `ADD £${(50 - subtotal).toFixed(2)} MORE`}
                      </span>
                    </div>
                    <i>
                      <b style={{ width: `${Math.min(100, (subtotal / 50) * 100)}%` }} />
                    </i>
                  </div>
                  <div className="cart-total">
                    <span>SUBTOTAL</span>
                    <strong>£{subtotal.toFixed(2)}</strong>
                  </div>
                </>
              )}
              <button
                className="checkout"
                onClick={() => checkout()}
                disabled={loading || cartItems.length === 0}
              >
                {loading ? 'CONNECTING...' : 'SECURE CHECKOUT'} <Arrow />
              </button>
              {error && <p className="error">{error}</p>}
              <p className="cart-note">TAX INCLUDED Â· SHIPPING CALCULATED AT CHECKOUT</p>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </main>
  )
}

