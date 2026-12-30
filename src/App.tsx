import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { MENU_ITEMS, type MenuItem } from "./data/menu";
import { Preloader } from "./components/Preloader";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { MarqueeRibbon } from "./components/MarqueeRibbon";
import { StorySection } from "./components/StorySection";
import { TastingTableSection } from "./components/TastingTableSection";
import { MenuSection } from "./components/MenuSection";
import { ProductModal } from "./components/ProductModal";
import { SundayStallSection } from "./components/SundayStallSection";
import { FreshAndGiftingSection } from "./components/FreshAndGiftingSection";
import { GallerySection } from "./components/GallerySection";
import { EnquirySection, type BagItem } from "./components/EnquirySection";
import { EnquiryDrawer } from "./components/EnquiryDrawer";
import { Footer } from "./components/Footer";

export function App() {
  const [bag, setBag] = useState<BagItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [inspected, setInspected] = useState<MenuItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast((prev) => (prev === message ? null : prev)), 2400);
  }, []);

  const addItem = useCallback(
    (item: MenuItem) => {
      setBag((prev) => {
        const existing = prev.find((i) => i.id === item.id);
        if (existing) {
          return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
        }
        return [...prev, { id: item.id, name: item.name, qty: 1, image: item.image }];
      });
      showToast(`Added ${item.name} to Enquiry Bag`);
    },
    [showToast]
  );

  const addById = useCallback(
    (menuId: string) => {
      const found = MENU_ITEMS.find((m) => m.id === menuId);
      if (found) addItem(found);
    },
    [addItem]
  );

  const updateQty = useCallback((id: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setBag((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const totalCount = bag.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div className="min-h-screen bg-[#FBF5EC] text-[#2A150D]">
      <Preloader />

      <Navbar bagCount={totalCount} onOpenBag={() => setDrawerOpen(true)} />

      <main>
        <Hero
          onEnquireClick={() => {
            document.getElementById("enquire")?.scrollIntoView({ behavior: "smooth" });
          }}
        />
        <MarqueeRibbon />
        <StorySection />
        <TastingTableSection onAddById={addById} />
        <MenuSection onAdd={addItem} onInspect={setInspected} />
        <SundayStallSection />
        <FreshAndGiftingSection onAddById={addById} />
        <GallerySection />
        <EnquirySection bag={bag} onOpenBag={() => setDrawerOpen(true)} />
      </main>

      <Footer />

      <ProductModal item={inspected} onClose={() => setInspected(null)} onAdd={addItem} />

      <EnquiryDrawer
        open={drawerOpen}
        items={bag}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={updateQty}
        onRemove={removeItem}
        onClear={() => setBag([])}
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            className="fixed bottom-6 left-1/2 z-[95] -translate-x-1/2 flex items-center gap-2.5 rounded-full border border-[#DFC7A7] bg-[#FFFDF9]/96 px-5 py-3 text-xs font-semibold text-[#2A150D] shadow-[0_14px_38px_rgba(42,21,13,0.16)] backdrop-blur-md"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2A150D] text-[#E2B978]">
              <Check className="h-3 w-3" />
            </span>
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
