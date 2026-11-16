import React from "react";
import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { UX4GAccessibilityWidget } from "../shared/UX4GAccessibilityWidget";
import { ToastProvider } from "../../context/ToastContext";

export const Layout: React.FC = () => {
  return (
    <ToastProvider>
      <div className="min-h-screen flex flex-col bg-slate-50 text-gray-900 selection:bg-ux4g-navy-900 selection:text-white">
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          <Outlet />
        </main>
        <Footer />
        <UX4GAccessibilityWidget />
      </div>
    </ToastProvider>
  );
};
