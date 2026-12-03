import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { UX4GAccessibilityWidget } from "../shared/UX4GAccessibilityWidget";
import { WelcomeModal } from "../shared/WelcomeModal";
import { BackToTop } from "../shared/BackToTop";
import { ToastProvider } from "../../context/ToastContext";
import { LowDataProvider } from "../../context/LowDataContext";

export const Layout: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return undefined;
    }

    const targetId = hash.slice(1);
    let attempts = 0;
    const scrollToTarget = () => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      attempts += 1;
      if (attempts < 10) {
        timer = window.setTimeout(scrollToTarget, 80);
      }
    };

    let timer = window.setTimeout(scrollToTarget, 0);
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return (
    <LowDataProvider>
      <ToastProvider>
        <div className="min-h-screen flex flex-col bg-[#fafaf8] text-slate-900 selection:bg-orange-600 selection:text-white">
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            <Outlet />
          </main>
          <Footer />
          <BackToTop />
          <UX4GAccessibilityWidget />
          <WelcomeModal />
        </div>
      </ToastProvider>
    </LowDataProvider>
  );
};
