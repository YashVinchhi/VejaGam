import React from "react";
import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { UX4GAccessibilityWidget } from "../shared/UX4GAccessibilityWidget";
import { WelcomeModal } from "../shared/WelcomeModal";
import { ToastProvider } from "../../context/ToastContext";

export const Layout: React.FC = () => {
  return (
    <ToastProvider>
      <div className="min-h-screen flex flex-col bg-[#fafaf8] text-slate-900 selection:bg-orange-600 selection:text-white">
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          <Outlet />
        </main>
        <Footer />
        <UX4GAccessibilityWidget />
        <WelcomeModal />
      </div>
    </ToastProvider>
  );
};
