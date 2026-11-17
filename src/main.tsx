import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./i18n";
import "./index.css";
import { ErrorBoundary } from "./components/shared/ErrorBoundary";
import { Layout } from "./components/layout/Layout";
import { HomePage } from "./pages/HomePage";
import { VillagePage } from "./pages/VillagePage";
import { ProblemsPage } from "./pages/ProblemsPage";
import { ProblemDetailPage } from "./pages/ProblemDetailPage";
import { HelpPage } from "./pages/HelpPage";
import { StoriesPage } from "./pages/StoriesPage";
import { AboutPage } from "./pages/AboutPage";
import { ReportPage } from "./pages/ReportPage";
import { ImpactPage } from "./pages/ImpactPage";
import { UpdatesPage } from "./pages/UpdatesPage";
import { AdminPage } from "./pages/AdminPage";
import { SitemapPage } from "./pages/SitemapPage";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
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
          </Route>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
);
