import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Plus, Minus, Trash2, ArrowLeft, ExternalLink } from 'lucide-react';
import QRCode from 'qrcode';
import {
  DEALS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_SUPPORT_URL,
  PAYEE_NAME,
  TELEGRAM_SUPPORT_URL,
  UPI_ID,
  formatInr,
} from '../data/catalog';
import { DealArtwork } from './DealArtwork';

export type CartState = Record<string, number>;

interface OrderItemSummary {
  name: string;
  variant: string;
  qty: number;
  amount: number;
}

interface PlacedOrder {
  id: string;
  total: number;
  items: OrderItemSummary[];
  at: number;
}

interface CartDrawerProps {
  open: boolean;
  cart: CartState;
  onClose: () => void;
  onUpdateQty: (dealId: string, delta: number) => void;
  onRemoveItem: (dealId: string) => void;
  onClearCart: () => void;
  onContinueShopping: () => void;
}

type DrawerMode = 'cart' | 'bill' | 'done';

function generateOrderId(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  let code = '';
  bytes.forEach((b) => {
    code += alphabet[b % alphabet.length];
  });
  return `PD-${new Date().getFullYear()}-${code}`;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  cart,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onContinueShopping,
}) => {
  const [mode, setMode] = useState<DrawerMode>('cart');
  const [orderId, setOrderId] = useState<string>(() => generateOrderId());
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [lastOrder, setLastOrder] = useState<PlacedOrder | null>(null);

  const items = Object.entries(cart)
    .map(([id, qty]) => {
      const deal = DEALS.find((d) => d.id === id);
      if (!deal || deal.price === null || qty < 1) return null;
      return { deal, qty, subtotal: deal.price * qty };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const total = items.reduce((sum, item) => sum + item.subtotal, 0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      // Reset back to cart view next time drawer opens if previously finished
      if (mode === 'done') {
        setMode('cart');
      }
    }
  }, [open, mode]);

  useEffect(() => {
    if (mode !== 'bill' || total <= 0) {
      setQrDataUrl('');
      return;
    }

    const upiUri = `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(
      PAYEE_NAME
    )}&am=${total.toFixed(2)}&cu=INR&tn=${encodeURIComponent(orderId)}`;

    QRCode.toDataURL(upiUri, {
      width: 240,
      margin: 2,
      color: {
        dark: '#090A0D',
        light: '#FFFFFF',
      },
    })
      .then((url) => setQrDataUrl(url))
      .catch(() => setQrDataUrl(''));
  }, [mode, total, orderId]);

  const handlePlaceOrder = () => {
    if (items.length === 0) return;
    const order: PlacedOrder = {
      id: orderId,
      total,
      items: items.map(({ deal, qty, subtotal }) => ({
        name: deal.name,
        variant: deal.variant,
        qty,
        amount: subtotal,
      })),
      at: Date.now(),
    };

    try {
      const prev = JSON.parse(
        localStorage.getItem('pd-orders') || localStorage.getItem('nd-orders') || '[]'
      );
      localStorage.setItem('pd-orders', JSON.stringify([...prev, order].slice(-20)));
    } catch {
      // Ignore storage failures
    }

    setLastOrder(order);
    setOrderId(generateOrderId());
    onClearCart();
    setMode('done');
  };

  const title =
    mode === 'bill'
      ? 'Final bill'
      : mode === 'done'
        ? 'Send your payment proof'
        : 'Your cart';

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={title}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-[430px] bg-[#F5F9FC] dark:bg-[#0D0F14] border-l border-slate-900/12 dark:border-white/[0.1] flex flex-col p-5 sm:p-6 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-900/10 dark:border-white/[0.08]">
              <h2 className="font-display font-bold text-xl tracking-[-0.02em] text-slate-900 dark:text-white">
                {title}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart"
                className="min-h-[40px] px-3 rounded-lg border border-slate-900/15 dark:border-white/15 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.06] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span>Close</span>
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto dark-scroll py-4 space-y-3">
              {mode === 'done' && lastOrder ? (
                <div className="space-y-4">
                  <div className="rounded-xl border border-[#2563EB]/25 dark:border-[#3B82F6]/30 bg-gradient-to-br from-[#EFF6FF] to-[#ECFDF5] dark:bg-none dark:bg-[#131B2E] p-4 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    <strong className="text-slate-900 dark:text-white block mb-1">
                      One last step.
                    </strong>
                    Send these two things to support on Telegram or Instagram (@{INSTAGRAM_HANDLE}) so we can verify your payment:
                    <ol className="list-decimal pl-5 mt-2 space-y-1 text-slate-600 dark:text-slate-300">
                      <li>
                        A{' '}
                        <strong className="text-slate-900 dark:text-white">
                          screenshot of the payment
                        </strong>{' '}
                        from your UPI app.
                      </li>
                      <li>
                        The{' '}
                        <strong className="text-slate-900 dark:text-white">UTR number</strong>{' '}
                        (transaction ID) shown in that screenshot.
                      </li>
                    </ol>
                  </div>

                  <div className="rounded-xl border border-slate-900/10 dark:border-white/[0.08] bg-white dark:bg-[#111318] p-3.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    Keep the screenshot and the UTR safe until your order is delivered. Order{' '}
                    <span className="font-mono text-slate-900 dark:text-white">{lastOrder.id}</span>{' '}
                    starts only after your payment is verified.
                  </div>

                  <div className="divide-y divide-slate-900/10 dark:divide-white/[0.08] rounded-xl border border-slate-900/10 dark:border-white/[0.08] bg-white dark:bg-[#111318] px-4">
                    {lastOrder.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="py-3 flex items-center justify-between gap-3 text-sm"
                      >
                        <span className="text-slate-700 dark:text-slate-300">
                          {item.name} · {item.variant} × {item.qty}
                        </span>
                        <span className="font-mono font-semibold text-slate-950 dark:text-white tnum">
                          {formatInr(item.amount)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : items.length === 0 ? (
                <div className="py-12 text-center space-y-3">
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Your cart is empty. Add a deal to get started.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-slate-900/10 dark:divide-white/[0.08]">
                  {items.map(({ deal, qty, subtotal }) => (
                    <div key={deal.id} className="py-3.5 flex items-center gap-3.5">
                      <div className="w-14 h-14 shrink-0">
                        <DealArtwork deal={deal} compact />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                          {deal.name}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tnum">
                          {deal.variant} · {formatInr(deal.price!)} each
                        </div>

                        {mode === 'bill' ? (
                          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 tnum">
                            Quantity {qty}
                          </div>
                        ) : (
                          <div className="mt-2 flex items-center gap-2">
                            <div className="inline-flex items-center rounded-lg border border-slate-900/15 dark:border-white/15 bg-white dark:bg-[#111318]">
                              <button
                                type="button"
                                aria-label={`Decrease quantity of ${deal.name}`}
                                onClick={() => onUpdateQty(deal.id, -1)}
                                className="w-8 h-8 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-7 text-center font-mono text-xs text-slate-900 dark:text-white tnum">
                                {qty}
                              </span>
                              <button
                                type="button"
                                aria-label={`Increase quantity of ${deal.name}`}
                                onClick={() => onUpdateQty(deal.id, 1)}
                                className="w-8 h-8 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(deal.id)}
                              aria-label={`Remove ${deal.name}`}
                              className="p-2 text-slate-500 dark:text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="font-mono text-sm font-semibold text-slate-950 dark:text-white tnum shrink-0">
                        {formatInr(subtotal)}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* QR & Payment Notes when in Bill Mode */}
              {mode === 'bill' && items.length > 0 && (
                <div className="pt-2 space-y-3">
                  {qrDataUrl && (
                    <div className="rounded-xl border border-slate-900/12 dark:border-white/15 bg-white dark:bg-[#111318] p-4 text-center">
                      <img
                        src={qrDataUrl}
                        alt={`UPI QR code for ${formatInr(total)}`}
                        className="w-48 h-48 mx-auto rounded-lg bg-white p-2 border border-slate-900/10 dark:border-transparent"
                      />
                      <p className="mt-2.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                        Payment note:{' '}
                        <span className="text-slate-900 dark:text-white">{orderId}</span>
                      </p>
                    </div>
                  )}

                  <p className="rounded-xl border border-slate-900/10 dark:border-white/[0.08] bg-white dark:bg-[#111318] p-3.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Scan with any UPI app and pay{' '}
                    <strong className="text-slate-900 dark:text-white font-mono">
                      {formatInr(total)}
                    </strong>
                    . The amount is filled in for you. Then tap the button below.
                  </p>

                  <p className="rounded-xl border border-slate-900/10 dark:border-white/[0.08] bg-white dark:bg-[#111318] p-3.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    <strong className="text-slate-900 dark:text-slate-200">
                      Payment error or money deducted?
                    </strong>{' '}
                    <a
                      href={TELEGRAM_SUPPORT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#2563EB] dark:text-[#60A5FA] hover:underline font-medium"
                    >
                      Message support on Telegram
                    </a>{' '}
                    or{' '}
                    <a
                      href={INSTAGRAM_SUPPORT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#DD2A7B] dark:text-pink-400 hover:underline font-medium"
                    >
                      Instagram (@{INSTAGRAM_HANDLE})
                    </a>{' '}
                    and send your UTR number and a screenshot of the payment.
                  </p>
                </div>
              )}
            </div>

            {/* Footer Summary */}
            <div className="border-t border-slate-900/12 dark:border-white/[0.1] pt-4 space-y-3">
              {mode === 'done' && lastOrder ? (
                <>
                  <div className="flex items-center justify-between text-base font-bold text-slate-900 dark:text-white">
                    <span>Total paid</span>
                    <span className="font-mono text-lg tnum">{formatInr(lastOrder.total)}</span>
                  </div>
                  <a
                    href={TELEGRAM_SUPPORT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sheen w-full min-h-[44px] px-4 py-3 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0D9488] hover:from-[#1D4ED8] hover:to-[#0F766E] dark:bg-none dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>Send screenshot &amp; UTR on Telegram</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href={INSTAGRAM_SUPPORT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sheen w-full min-h-[44px] px-4 py-3 rounded-lg text-white text-sm font-semibold flex items-center justify-center gap-2 transition-opacity hover:opacity-95"
                    style={{
                      background:
                        'linear-gradient(135deg, #F58529 0%, #DD2A7B 55%, #8134AF 100%)',
                    }}
                  >
                    <span>Send proof on Instagram (@{INSTAGRAM_HANDLE})</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('cart');
                      onContinueShopping();
                    }}
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-900/15 dark:border-white/15 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.05] transition-colors cursor-pointer"
                  >
                    Back to shopping
                  </button>
                </>
              ) : items.length === 0 ? (
                <button
                  type="button"
                  onClick={onContinueShopping}
                  className="btn-sheen w-full min-h-[44px] px-4 py-3 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0D9488] hover:from-[#1D4ED8] hover:to-[#0F766E] dark:bg-none dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Continue shopping
                </button>
              ) : (
                <>
                  <div className="space-y-1 text-xs text-slate-500 dark:text-slate-400">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-mono tnum">{formatInr(total)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Discounts</span>
                      <span className="font-mono tnum">₹0</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Taxes & charges</span>
                      <span className="font-mono tnum">₹0</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-900/10 dark:border-white/[0.08] text-slate-900 dark:text-white">
                    <span className="font-display font-bold text-base">Payable</span>
                    <span className="font-mono font-semibold text-xl tnum">
                      {formatInr(total)}
                    </span>
                  </div>

                  {mode === 'bill' ? (
                    <div className="space-y-2 pt-1">
                      <button
                        type="button"
                        onClick={handlePlaceOrder}
                        className="btn-sheen w-full min-h-[44px] px-4 py-3 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0D9488] hover:from-[#1D4ED8] hover:to-[#0F766E] dark:bg-none dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] text-white text-sm font-semibold transition-colors cursor-pointer"
                      >
                        I’ve completed payment
                      </button>
                      <button
                        type="button"
                        onClick={() => setMode('cart')}
                        className="w-full min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-900/15 dark:border-white/15 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.05] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back to cart</span>
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setMode('bill')}
                        className="btn-sheen w-full min-h-[44px] px-4 py-3 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0D9488] hover:from-[#1D4ED8] hover:to-[#0F766E] dark:bg-none dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] text-white text-sm font-semibold transition-colors cursor-pointer"
                      >
                        Proceed to checkout
                      </button>
                      <button
                        type="button"
                        onClick={onClose}
                        className="w-full min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-900/15 dark:border-white/15 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.05] transition-colors cursor-pointer"
                      >
                        Continue shopping
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
