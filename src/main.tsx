import React, { Suspense, lazy } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./i18n";
import "./index.css";
import { ErrorBoundary } from "./components/shared/ErrorBoundary";
import { PageLoadingSkeleton } from "./components/shared/Skeleton";
import { Layout } from "./components/layout/Layout";

const HomePage = lazy(() => import("./pages/HomePage").then((m) => ({ default: m.HomePage })));
const VillagePage = lazy(() => import("./pages/VillagePage").then((m) => ({ default: m.VillagePage })));
const ProblemsPage = lazy(() => import("./pages/ProblemsPage").then((m) => ({ default: m.ProblemsPage })));
const ProblemDetailPage = lazy(() => import("./pages/ProblemDetailPage").then((m) => ({ default: m.ProblemDetailPage })));
const HelpPage = lazy(() => import("./pages/HelpPage").then((m) => ({ default: m.HelpPage })));
const StoriesPage = lazy(() => import("./pages/StoriesPage").then((m) => ({ default: m.StoriesPage })));
const AboutPage = lazy(() => import("./pages/AboutPage").then((m) => ({ default: m.AboutPage })));
const ReportPage = lazy(() => import("./pages/ReportPage").then((m) => ({ default: m.ReportPage })));
const ImpactPage = lazy(() => import("./pages/ImpactPage").then((m) => ({ default: m.ImpactPage })));
const UpdatesPage = lazy(() => import("./pages/UpdatesPage").then((m) => ({ default: m.UpdatesPage })));
const AdminPage = lazy(() => import("./pages/AdminPage").then((m) => ({ default: m.AdminPage })));
const SitemapPage = lazy(() => import("./pages/SitemapPage").then((m) => ({ default: m.SitemapPage })));
const CitizenResourcesPage = lazy(() => import("./pages/CitizenResourcesPage").then((m) => ({ default: m.CitizenResourcesPage })));
const FaqPage = lazy(() => import("./pages/FaqPage").then((m) => ({ default: m.FaqPage })));
const EmergencyDirectoryPage = lazy(() => import("./pages/EmergencyDirectoryPage").then((m) => ({ default: m.EmergencyDirectoryPage })));
const WelfareSchemesPage = lazy(() => import("./pages/WelfareSchemesPage").then((m) => ({ default: m.WelfareSchemesPage })));
const PanchayatGlossaryPage = lazy(() => import("./pages/PanchayatGlossaryPage").then((m) => ({ default: m.PanchayatGlossaryPage })));
const PortalUsageGuidePage = lazy(() => import("./pages/PortalUsageGuidePage").then((m) => ({ default: m.PortalUsageGuidePage })));
const DocumentChecklistPage = lazy(() => import("./pages/DocumentChecklistPage").then((m) => ({ default: m.DocumentChecklistPage })));
const GramSabhaCalendarPage = lazy(() => import("./pages/GramSabhaCalendarPage").then((m) => ({ default: m.GramSabhaCalendarPage })));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage })));

const PageLoadingFallback: React.FC = () => <PageLoadingSkeleton />;

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <Suspense fallback={<PageLoadingFallback />}>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/village" element={<VillagePage />} />
              <Route path="/problems" element={<ProblemsPage />} />
              <Route path="/problems/:id" element={<ProblemDetailPage />} />
              <Route path="/help" element={<HelpPage />} />
              <Route path="/stories" element={<StoriesPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/report" element={<ReportPage />} />
              <Route path="/impact" element={<ImpactPage />} />
              <Route path="/updates" element={<UpdatesPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/sitemap" element={<SitemapPage />} />
              <Route path="/resources" element={<CitizenResourcesPage />} />
              <Route path="/resources/faq" element={<FaqPage />} />
              <Route path="/resources/emergency" element={<EmergencyDirectoryPage />} />
              <Route path="/resources/schemes" element={<WelfareSchemesPage />} />
              <Route path="/resources/glossary" element={<PanchayatGlossaryPage />} />
              <Route path="/resources/portal-guide" element={<PortalUsageGuidePage />} />
              <Route path="/resources/documents" element={<DocumentChecklistPage />} />
              <Route path="/resources/gram-sabha" element={<GramSabhaCalendarPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
);

// Register service worker for offline resilience
if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((reg) => {
        console.log("Vejagam ServiceWorker registered:", reg.scope);
      })
      .catch((err) => {
        console.error("Vejagam ServiceWorker registration failed:", err);
      });
  });
}
