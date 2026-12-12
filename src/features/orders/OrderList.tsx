'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Badge, Button } from '@/components/ui';
import { useAuth } from '@/features/auth/AuthContext';
import { formatRupees } from '@/lib/format';
import { useOrders } from './OrdersContext';

export function OrderList() {
  const { user, isAuthenticated, quickDemoLogin, openSignInModal } = useAuth();
  const { orders } = useOrders();

  if (!isAuthenticated || !user) {
    return (
      <div className="mx-auto max-w-xl space-y-5 rounded-[12px] bg-surface p-8 text-center shadow-card">
        <Badge variant="lavender">Demo history</Badge>
        <h1 className="text-[30px] font-semibold text-iris">My Orders</h1>
        <p className="text-base text-ink/80">
          Sign in to view past orders saved for your demo profile.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button variant="primary" onClick={quickDemoLogin}>
            Quick Demo Login
          </Button>
          <Button variant="secondary" onClick={openSignInModal}>
            Sign in with email
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[30px] font-semibold text-iris md:text-[38px]">
            My Orders
          </h1>
          <p className="text-sm text-ink/75">
            Showing saved demo orders for{' '}
            <strong className="text-iris">{user.name}</strong> ({user.email})
          </p>
        </div>
        <Button href="/store" variant="secondary" size="sm">
          Back to store
        </Button>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-[12px] bg-surface p-10 text-center shadow-card">
          <p className="text-[20px] font-medium text-iris">No orders yet</p>
          <p className="mt-2 text-sm text-ink/70">
            Place a demo order at checkout and it will stay here after reloads.
          </p>
          <Button href="/store" variant="primary" className="mt-6">
            Explore curiosities
          </Button>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <article
              key={order.id}
              className="rounded-[12px] bg-surface p-6 shadow-card space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-iris/10 pb-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-base font-bold text-iris">
                    {order.id}
                  </span>
                  <Badge variant="brass">{order.method.toUpperCase()}</Badge>
                  <Badge variant="lavender">Demo order</Badge>
                </div>
                <time
                  dateTime={order.createdAt}
                  className="font-mono text-xs text-ink/65"
                >
                  {new Date(order.createdAt).toLocaleString('en-IN', {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </time>
              </div>

              <ul className="space-y-3">
                {order.lines.map((line, idx) => (
                  <li
                    key={`${order.id}-${line.slug}-${idx}`}
                    className="flex items-center justify-between gap-4"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[12px] bg-lavender">
                        <Image
                          src={line.image.src}
                          alt={line.image.alt}
                          fill
                          sizes="56px"
                          style={{
                            objectPosition: line.image.position ?? '50% 50%',
                            transform: line.image.scale
                              ? `scale(${line.image.scale})`
                              : undefined,
                          }}
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <Link
                          href={`/store/product/${line.slug}`}
                          className="block truncate text-sm font-medium text-iris hover:text-amethyst"
                        >
                          {line.name} × {line.qty}
                        </Link>
                        {line.custom.finish ||
                        line.custom.engraving ||
                        line.custom.note ? (
                          <p className="mt-0.5 font-mono text-xs text-ink/70 truncate">
                            {[
                              line.custom.finish,
                              line.custom.engraving
                                ? `Engraving: "${line.custom.engraving}"`
                                : null,
                              line.custom.note
                                ? `Note: "${line.custom.note}"`
                                : null,
                            ]
                              .filter(Boolean)
                              .join(' • ')}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <span className="shrink-0 font-mono text-sm font-bold text-iris">
                      {formatRupees(line.unitPrice * line.qty)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="grid gap-4 border-t border-iris/10 pt-4 text-sm sm:grid-cols-2">
                <div className="text-ink/80">
                  <p className="font-mono text-xs uppercase tracking-[0.06em] text-amethyst">
                    Delivery address
                  </p>
                  <p className="mt-1 font-medium text-iris">
                    {order.address.name} • {order.address.phone}
                  </p>
                  <p>
                    {order.address.line1}
                    {order.address.line2 ? `, ${order.address.line2}` : ''},{' '}
                    {order.address.city}, {order.address.state} —{' '}
                    <span className="font-mono">{order.address.pin}</span>
                  </p>
                </div>

                <div className="space-y-1 sm:text-right">
                  <p className="text-xs text-ink/70">
                    Subtotal: <span className="font-mono">{formatRupees(order.subtotal)}</span>
                    {order.discount > 0 ? (
                      <>
                        {' '}
                        • Discount ({order.couponCode ?? 'PROMO'}):{' '}
                        <span className="font-mono">−{formatRupees(order.discount)}</span>
                      </>
                    ) : null}{' '}
                    • Delivery:{' '}
                    <span className="font-mono">
                      {order.delivery === 0 ? 'FREE' : formatRupees(order.delivery)}
                    </span>
                  </p>
                  <p className="font-mono text-base font-bold text-iris">
                    Total: {formatRupees(order.total)}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
