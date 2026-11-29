import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { PeopleSphereRoutes } from '@/modules/peoplesphere/routes';
import { Toaster } from 'sonner';
import { MotionProvider } from '@/components/animations/MotionProvider';
import { TransitionOverlay } from '@/components/animations/TransitionOverlay';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { AuthProvider } from '@/context/AuthContext';
import { SiteProvider } from '@/context/SiteContext';
import { ThemeProvider, useTheme } from '@/context/ThemeContext';
import { AboutPage } from '@/pages/AboutPage';
import { BlogDetailPage } from '@/pages/BlogDetailPage';
import { BlogPage } from '@/pages/BlogPage';
import { ContactPage } from '@/pages/ContactPage';
import { HomePage } from '@/pages/HomePage';
import { IndustriesPage } from '@/pages/IndustriesPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { PortfolioPage } from '@/pages/PortfolioPage';
import { PricingPage } from '@/pages/PricingPage';
import { PrivacyPage } from '@/pages/PrivacyPage';
import { ProcessPage } from '@/pages/ProcessPage';
import { ProductDetailPage } from '@/pages/ProductDetailPage';
import { ProductsPage } from '@/pages/ProductsPage';
import { PrototypesPage } from '@/pages/PrototypesPage';
import { ProjectDetailPage } from '@/pages/ProjectDetailPage';
import { RequestDemoPage } from '@/pages/RequestDemoPage';
import { ServiceDetailPage } from '@/pages/ServiceDetailPage';
import { ServicesPage } from '@/pages/ServicesPage';
import { SolutionsPage } from '@/pages/SolutionsPage';
import { TermsPage } from '@/pages/TermsPage';

const AdminLoginPage = lazy(() =>
  import('@/pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage }))
);
const AdminDashboardPage = lazy(() =>
  import('@/pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage }))
);
const TechnologyUniversePage = lazy(() =>
  import('@/pages/TechnologyUniversePage').then((m) => ({ default: m.TechnologyUniversePage }))
);

function withPublicLayout(element: React.ReactNode) {
  return <PublicLayout>{element}</PublicLayout>;
}

function RouteLoading() {
  return (
    <div className="min-h-screen bg-wvx-canvas flex items-center justify-center text-sm text-wvx-muted">
      Loading interface...
    </div>
  );
}

function ThemedToaster() {
  const { theme } = useTheme();
  return <Toaster theme={theme} position="bottom-left" richColors />;
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <SiteProvider>
          <BrowserRouter>
            <MotionProvider>
              <Suspense fallback={<RouteLoading />}>
                <Routes>
                  <Route path="/" element={withPublicLayout(<HomePage />)} />
                  <Route path="/products" element={withPublicLayout(<ProductsPage />)} />
                  <Route path="/products/:slug" element={withPublicLayout(<ProductDetailPage />)} />
                  <Route path="/prototypes" element={withPublicLayout(<PrototypesPage />)} />
                  <Route path="/technologies" element={withPublicLayout(<TechnologyUniversePage />)} />
                  <Route path="/solutions" element={withPublicLayout(<SolutionsPage />)} />
                  <Route path="/services" element={withPublicLayout(<ServicesPage />)} />
                  <Route path="/services/:slug" element={withPublicLayout(<ServiceDetailPage />)} />
                  <Route path="/industries" element={withPublicLayout(<IndustriesPage />)} />
                  <Route path="/pricing" element={withPublicLayout(<PricingPage />)} />
                  <Route path="/portfolio" element={withPublicLayout(<PortfolioPage />)} />
                  <Route path="/projects" element={withPublicLayout(<PortfolioPage />)} />
                  <Route path="/projects/:slug" element={withPublicLayout(<ProjectDetailPage />)} />
                  <Route path="/process" element={withPublicLayout(<ProcessPage />)} />
                  <Route path="/about" element={withPublicLayout(<AboutPage />)} />
                  <Route path="/blog" element={withPublicLayout(<BlogPage />)} />
                  <Route path="/blog/:slug" element={withPublicLayout(<BlogDetailPage />)} />
                  <Route path="/contact" element={withPublicLayout(<ContactPage />)} />
                  <Route path="/request-demo" element={withPublicLayout(<RequestDemoPage />)} />
                  <Route path="/privacy" element={withPublicLayout(<PrivacyPage />)} />
                  <Route path="/terms" element={withPublicLayout(<TermsPage />)} />

                  <Route path="/admin/login" element={<AdminLoginPage />} />
                  <Route path="/admin" element={<AdminDashboardPage />} />

                  {/* ─── WEVAXIO PeopleSphere HRMS ─── */}
                  <Route path="/peoplesphere/*" element={<PeopleSphereRoutes />} />

                  <Route path="*" element={withPublicLayout(<NotFoundPage />)} />
                </Routes>
              </Suspense>
              <TransitionOverlay />
              <ThemedToaster />
            </MotionProvider>
          </BrowserRouter>
        </SiteProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
