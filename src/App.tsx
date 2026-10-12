/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EASE_PREMIUM } from './lib/animations';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { AppsPage } from './pages/AppsPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { PortfolioDetailPage } from './pages/PortfolioDetailPage';
import { PricingPage } from './pages/PricingPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';

const pageTransitionVariants = {
  initial: {
    opacity: 0,
    y: 12,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: EASE_PREMIUM,
    },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: {
      duration: 0.25,
      ease: EASE_PREMIUM,
    },
  },
};

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });
  const [searchParams, setSearchParams] = useState<string>(() => {
    return window.location.search || '';
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
      setSearchParams(window.location.search || '');
      window.scrollTo(0, 0);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (to: string) => {
    const [path, search] = to.split('?');
    const newPath = path || '/';
    const newSearch = search ? `?${search}` : '';

    if (window.location.pathname !== newPath || window.location.search !== newSearch) {
      window.history.pushState({}, '', to);
    }
    setCurrentPath(newPath);
    setSearchParams(newSearch);
    window.scrollTo(0, 0);
  };

  // Extract query params helper
  const getQueryParam = (param: string): string | undefined => {
    const urlParams = new URLSearchParams(searchParams);
    return urlParams.get(param) || undefined;
  };

  // Dynamic document title updater
  useEffect(() => {
    const baseTitle = 'NexFix – Digital Solutions, AI, Applications & Technology';
    if (currentPath === '/') {
      document.title = baseTitle;
    } else if (currentPath === '/services') {
      document.title = `Services Catalogue | NexFix`;
    } else if (currentPath.startsWith('/services/')) {
      const slug = currentPath.replace('/services/', '');
      document.title = `${slug.replace(/-/g, ' ').toUpperCase()} | NexFix Services`;
    } else if (currentPath === '/products') {
      document.title = `Product Ecosystem | NexFix`;
    } else if (currentPath.startsWith('/products/')) {
      const slug = currentPath.replace('/products/', '');
      document.title = `${slug.toUpperCase()} | NexFix Products`;
    } else if (currentPath === '/solutions') {
      document.title = `Digital Solutions & Platforms | NexFix`;
    } else if (currentPath === '/apps') {
      document.title = `Mobile & Web Applications | NexFix`;
    } else if (currentPath === '/portfolio') {
      document.title = `Verified Portfolio Case Studies | NexFix`;
    } else if (currentPath.startsWith('/portfolio/')) {
      document.title = `Case Study | NexFix`;
    } else if (currentPath === '/pricing') {
      document.title = `Pricing & Project Estimates | NexFix`;
    } else if (currentPath === '/contact') {
      document.title = `Start a Project & Contact | NexFix`;
    } else if (currentPath === '/about') {
      document.title = `About Us | NexFix Technologies`;
    } else if (currentPath === '/faq') {
      document.title = `Frequently Asked Questions | NexFix`;
    } else if (currentPath === '/privacy-policy') {
      document.title = `Privacy Policy | NexFix`;
    } else if (currentPath === '/terms') {
      document.title = `Terms of Service | NexFix`;
    } else if (currentPath.startsWith('/admin')) {
      document.title = `Administration Portal | NexFix`;
    }
  }, [currentPath]);

  // Route matching
  const renderRoute = () => {
    // Exact routes
    if (currentPath === '/') return <HomePage navigate={navigate} />;
    if (currentPath === '/about') return <AboutPage navigate={navigate} />;
    if (currentPath === '/services') return <ServicesPage navigate={navigate} />;
    if (currentPath === '/solutions') return <SolutionsPage navigate={navigate} />;
    if (currentPath === '/products') return <ProductsPage navigate={navigate} />;
    if (currentPath === '/apps') return <AppsPage navigate={navigate} />;
    if (currentPath === '/portfolio') return <PortfolioPage navigate={navigate} />;
    if (currentPath === '/pricing') return <PricingPage navigate={navigate} />;
    if (currentPath === '/contact') {
      return <ContactPage initialService={getQueryParam('service')} navigate={navigate} />;
    }
    if (currentPath === '/faq') return <FaqPage navigate={navigate} />;
    if (currentPath === '/privacy-policy') return <PrivacyPolicyPage />;
    if (currentPath === '/terms') return <TermsPage />;
    if (currentPath === '/admin/login') return <AdminLoginPage navigate={navigate} />;
    if (currentPath === '/admin') return <AdminDashboardPage navigate={navigate} />;

    // Dynamic routes
    if (currentPath.startsWith('/services/')) {
      const slug = currentPath.replace('/services/', '').replace(/\/$/, '');
      if (slug) return <ServiceDetailPage slug={slug} navigate={navigate} />;
    }
    if (currentPath.startsWith('/products/')) {
      const slug = currentPath.replace('/products/', '').replace(/\/$/, '');
      if (slug) return <ProductDetailPage slug={slug} navigate={navigate} />;
    }
    if (currentPath.startsWith('/portfolio/')) {
      const slug = currentPath.replace('/portfolio/', '').replace(/\/$/, '');
      if (slug) return <PortfolioDetailPage slug={slug} navigate={navigate} />;
    }

    // Fallback 404
    return <NotFoundPage navigate={navigate} />;
  };

  const isAdminRoute = currentPath.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col bg-[#050814] text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {!isAdminRoute && <Header currentPath={currentPath} navigate={navigate} />}

      {/* Smooth AnimatePresence Route Transition Wrapper */}
      <div className="flex-1 flex flex-col w-full relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPath}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageTransitionVariants}
            className="flex-1 flex flex-col w-full"
          >
            {renderRoute()}
          </motion.div>
        </AnimatePresence>
      </div>

      {!isAdminRoute && <Footer navigate={navigate} />}
    </div>
  );
}
