import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { DEALS, DealItem, INSTAGRAM_SUPPORT_URL, TELEGRAM_SUPPORT_URL } from './data/catalog';
import { GuideKey } from './data/guides';
import { LaunchSequence } from './components/LaunchSequence';
import { IntroHero } from './components/IntroHero';
import { Navbar, ScreenId } from './components/Navbar';
import { HubView } from './components/HubView';
import { StoreView } from './components/StoreView';
import { EarnView } from './components/EarnView';
import { GuideView } from './components/GuideView';
import { SupportView } from './components/SupportView';
import { DealModal } from './components/DealModal';
import { CartDock } from './components/CartDock';
import { CartDrawer, CartState } from './components/CartDrawer';
import { CommandPalette } from './components/CommandPalette';
import { FloatingTelegramSupport } from './components/FloatingTelegramSupport';
import { ThemeMode } from './components/ThemeToggle';
import { CautionNoticeModal } from './components/CautionNoticeModal';
import { animateFlyToCart } from './utils/flyToCart';

function loadInitialCart(): CartState {
  try {
    const raw = JSON.parse(
      localStorage.getItem('pd-cart') || localStorage.getItem('nd-cart') || '{}'
    );
    const clean: CartState = {};
    for (const [id, qty] of Object.entries(raw)) {
      const valid = DEALS.find((d) => d.id === id && d.price !== null);
      if (valid && typeof qty === 'number' && qty > 0) {
        clean[id] = qty;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export default function App() {
  const [showLaunch, setShowLaunch] = useState(true);
  const [cautionOpen, setCautionOpen] = useState(false);
  const [screen, setScreen] = useState<ScreenId>(() => {
    try {
      return localStorage.getItem('pd-seen') || localStorage.getItem('nd-seen')
        ? 'choose'
        : 'intro';
    } catch {
      return 'intro';
    }
  });
  const [activeGuide, setActiveGuide] = useState<GuideKey>('gbp');
  const [cart, setCart] = useState<CartState>(loadInitialCart);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [inspectedDeal, setInspectedDeal] = useState<DealItem | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [impactTick, setImpactTick] = useState(0);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'dark';
  });

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('dark', next === 'dark');
      try {
        localStorage.setItem('pd-theme', next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const dockIconRef = useRef<HTMLDivElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 1900);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('pd-cart', JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = useCallback((next: ScreenId) => {
    setScreen(next);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    try {
      if (next !== 'intro') localStorage.setItem('pd-seen', '1');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const cartCount = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart]
  );

  const cartTotal = useMemo(
    () =>
      Object.entries(cart).reduce((sum, [id, qty]) => {
        const deal = DEALS.find((d) => d.id === id);
        return sum + (deal?.price ?? 0) * qty;
      }, 0),
    [cart]
  );

  const handleAddToCart = useCallback(
    (deal: DealItem, sourceEl: HTMLElement | null = null) => {
      if (deal.price === null) return;

      const commit = () => {
        setCart((prev) => ({ ...prev, [deal.id]: (prev[deal.id] || 0) + 1 }));
        setImpactTick((t) => t + 1);
        showToast(`${deal.name} added to cart`);
        if (navigator.vibrate) navigator.vibrate(14);
      };

      const dockRect = dockIconRef.current?.getBoundingClientRect();
      const targetEl =
        dockRect && dockRect.width > 0
          ? dockIconRef.current
          : (document.querySelector('[data-cart-trigger="true"]') as HTMLElement | null);

      if (sourceEl && targetEl) {
        animateFlyToCart(sourceEl, targetEl, commit);
      } else {
        commit();
      }
    },
    [showToast]
  );

  const handleUpdateQty = useCallback((dealId: string, delta: number) => {
    setCart((prev) => {
      const nextQty = (prev[dealId] || 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[dealId];
        return copy;
      }
      return { ...prev, [dealId]: nextQty };
    });
  }, []);

  const handleRemoveItem = useCallback((dealId: string) => {
    setCart((prev) => {
      const copy = { ...prev };
      delete copy[dealId];
      return copy;
    });
  }, []);

  const handleOpenGuide = useCallback(
    (key: GuideKey) => {
      setActiveGuide(key);
      navigate('guide');
    },
    [navigate]
  );

  const showTopChrome = screen !== 'intro';
  const showDesktopDock =
    screen === 'store' || ((screen === 'earn' || screen === 'guide') && cartCount > 0);

  return (
    <div className="min-h-screen bg-arch-grid text-slate-900 dark:text-[#F4F4F5] flex flex-col">
      {showLaunch && (
        <LaunchSequence
          onComplete={() => {
            setShowLaunch(false);
            setCautionOpen(true);
          }}
        />
      )}

      <CautionNoticeModal
        open={!showLaunch && cautionOpen}
        onAcknowledge={() => setCautionOpen(false)}
      />

      {showTopChrome && (
        <Navbar
          activeScreen={screen}
          onNavigate={navigate}
          cartCount={cartCount}
          cartTotal={cartTotal}
          onOpenCart={() => setDrawerOpen(true)}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      )}

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {screen === 'intro' && (
            <IntroHero
              key="intro"
              theme={theme}
              onToggleTheme={toggleTheme}
              onStart={() => navigate('choose')}
            />
          )}
          {screen === 'choose' && <HubView key="choose" onNavigate={navigate} />}
          {screen === 'store' && (
            <StoreView
              key="store"
              cart={cart}
              onAddToCart={handleAddToCart}
              onInspectDeal={setInspectedDeal}
              onOpenCommandPalette={() => setPaletteOpen(true)}
            />
          )}
          {screen === 'earn' && <EarnView key="earn" />}
          {screen === 'guide' && (
            <GuideView
              key={`guide-${activeGuide}`}
              guideKey={activeGuide}
              onBack={() => navigate('earn')}
            />
          )}
          {screen === 'support' && (
            <SupportView key="support" onBackHome={() => navigate('choose')} />
          )}
        </AnimatePresence>
      </main>

      {showTopChrome && (
        <footer className="border-t border-slate-900/10 dark:border-white/[0.07] mt-16 pt-8 pb-24 sm:pb-12 px-4 sm:px-6">
          <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-600 dark:text-slate-400">
            <div>
              <span className="font-display font-bold text-slate-900 dark:text-white">
                PREMIUM DEALS
              </span>
              <span className="mx-2 text-slate-400 dark:text-slate-600">·</span>
              <span>Premium Deals. Unlimited Possibilities.</span>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => navigate('store')}
                className="hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
              >
                Secret Deals
              </button>
              <button
                type="button"
                onClick={() => navigate('earn')}
                className="hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
              >
                Money Earning
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowLaunch(true);
                  navigate('intro');
                }}
                className="hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
              >
                Replay Intro
              </button>
              <button
                type="button"
                onClick={() => navigate('support')}
                className="hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
              >
                Support
              </button>
              <a
                href={TELEGRAM_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2563EB] dark:text-[#60A5FA] hover:underline font-medium"
              >
                Telegram Support
              </a>
              <a
                href={INSTAGRAM_SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#DD2A7B] dark:text-pink-400 hover:underline font-medium"
              >
                Insta Support
              </a>
            </div>
          </div>
        </footer>
      )}

      <CartDock
        visible={showDesktopDock}
        count={cartCount}
        total={cartTotal}
        impactTick={impactTick}
        onOpen={() => setDrawerOpen(true)}
        dockIconRef={dockIconRef}
      />

      <DealModal
        deal={inspectedDeal}
        cartQty={inspectedDeal ? cart[inspectedDeal.id] || 0 : 0}
        onClose={() => setInspectedDeal(null)}
        onAdd={(deal) => handleAddToCart(deal, null)}
      />

      <CartDrawer
        open={drawerOpen}
        cart={cart}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart({})}
        onContinueShopping={() => {
          setDrawerOpen(false);
          navigate('store');
        }}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={navigate}
        onSelectDeal={setInspectedDeal}
        onOpenGuide={handleOpenGuide}
        onOpenCart={() => setDrawerOpen(true)}
      />

      <FloatingTelegramSupport />

      {/* Toast status */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            className="fixed left-1/2 -translate-x-1/2 bottom-6 z-50 px-4 py-2.5 rounded-xl border border-slate-900/12 dark:border-white/15 bg-white/95 dark:bg-[#171A22] text-xs sm:text-sm font-medium text-slate-900 dark:text-white shadow-2xl whitespace-nowrap"
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
