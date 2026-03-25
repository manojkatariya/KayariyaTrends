/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { CategoryIcons } from './components/CategoryIcons';
import { Hero } from './components/Hero';
import { CategoryGrid } from './components/CategoryGrid';
import { ProductGrid } from './components/ProductGrid';
import { PromoBanner } from './components/PromoBanner';
import { Features } from './components/Features';
import { FeaturedProducts } from './components/FeaturedProducts';
import { PressMarquee } from './components/PressMarquee';
import { ShopByVideos } from './components/ShopByVideos';
import { FloatingButtons } from './components/FloatingButtons';
import { Footer } from './components/Footer';
import { AdminLayout } from './components/AdminLayout';
import { AdminProducts } from './pages/AdminProducts';
import { AdminCategories } from './pages/AdminCategories';
import { AdminUsers } from './pages/AdminUsers';
import { AdminBanners } from './pages/AdminBanners';
import { AdminAnnouncements } from './pages/AdminAnnouncements';
import { AdminMarquee } from './pages/AdminMarquee';
import { AdminShopByVideos } from './pages/AdminShopByVideos';
import { AdminCollections } from './pages/AdminCollections';
import { AdminSaleBanner } from './pages/AdminSaleBanner';
import { AdminFeaturedCollection } from './pages/AdminFeaturedCollection';
import { AdminTestimonials } from './pages/AdminTestimonials';
import { AdminFAQ } from './pages/AdminFAQ';
import { AdminFooter } from './pages/AdminFooter';
import { ShopByCollections } from './components/ShopByCollections';
import { SaleBanner } from './components/SaleBanner';
import { FeaturedCollectionGrid } from './components/FeaturedCollectionGrid';
import { Testimonials } from './components/Testimonials';
import { FAQSection } from './components/FAQSection';
import { CategoryPage } from './pages/CategoryPage';

function Storefront() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <AnnouncementBar />
      <Header />
      <CategoryIcons />
      <main>
        <Hero />
        <Features />
        <FeaturedProducts />
        <PressMarquee />
        <ShopByVideos />
        <ShopByCollections />
        <SaleBanner />
        <FeaturedCollectionGrid />
        <Testimonials />
        <FAQSection />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Storefront />} />
        <Route path="/category/:categoryName" element={<CategoryPage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<div className="text-gray-500">Welcome to the Admin Dashboard. Select an option from the sidebar.</div>} />
          <Route path="announcement" element={<AdminAnnouncements />} />
          <Route path="marquee" element={<AdminMarquee />} />
          <Route path="shop-by-videos" element={<AdminShopByVideos />} />
          <Route path="collections" element={<AdminCollections />} />
          <Route path="sale-banner" element={<AdminSaleBanner />} />
          <Route path="featured-collection" element={<AdminFeaturedCollection />} />
          <Route path="testimonials" element={<AdminTestimonials />} />
          <Route path="faq" element={<AdminFAQ />} />
          <Route path="footer" element={<AdminFooter />} />
          <Route path="banners" element={<AdminBanners />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="users" element={<AdminUsers />} />
        </Route>
      </Routes>
    </Router>
  );
}


