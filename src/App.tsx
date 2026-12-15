/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { AboutCareSection } from './components/AboutCareSection';
import { CatalogSection } from './components/CatalogSection';
import { CategoryShortcuts } from './components/CategoryShortcuts';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header, type ActiveNavKey } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import {
  normalizeVietnamese,
  PRODUCTS,
  type CategoryName,
  type FilterCategory,
  type ProductItem,
} from './data/catalog';

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('Tất cả');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeNav, setActiveNav] = useState<ActiveNavKey>('home');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [quoteProduct, setQuoteProduct] = useState<ProductItem | null>(null);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = normalizeVietnamese(searchQuery);

    return PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'Tất cả' || product.category === activeCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const searchableText = normalizeVietnamese(
        `${product.name} ${product.scientificName} ${product.category} ${product.description}`
      );
      return searchableText.includes(normalizedQuery);
    });
  }, [activeCategory, searchQuery]);

  const handleSelectHome = () => {
    setActiveNav('home');
    setActiveCategory('Tất cả');
    setSearchQuery('');
    scrollToSection('trang-chu');
  };

  const handleSelectCategory = (
    category: CategoryName,
    scrollTarget: 'danh-muc' | 'san-pham' = 'san-pham'
  ) => {
    setActiveCategory(category);
    setActiveNav(category);
    scrollToSection(scrollTarget);
  };

  const handleFilterChange = (category: FilterCategory) => {
    setActiveCategory(category);
    setActiveNav(category === 'Tất cả' ? 'home' : category);
  };

  const handleResetFilters = () => {
    setActiveCategory('Tất cả');
    setSearchQuery('');
    setActiveNav('home');
  };

  const handleSelectContact = () => {
    setActiveNav('contact');
    scrollToSection('lien-he');
  };

  const handleRequestQuote = (product: ProductItem) => {
    setSelectedProduct(null);
    setQuoteProduct(product);
    setActiveNav('contact');
    scrollToSection('lien-he');
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body">
      <Header
        activeNav={activeNav}
        onSelectHome={handleSelectHome}
        onSelectCategory={handleSelectCategory}
        onSelectContact={handleSelectContact}
      />

      <main>
        <HeroSection onExploreClick={() => scrollToSection('san-pham')} />

        <CategoryShortcuts
          activeCategory={activeCategory}
          onSelectCategory={(category) => handleSelectCategory(category, 'san-pham')}
        />

        <CatalogSection
          products={filteredProducts}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          onCategoryChange={handleFilterChange}
          onSearchChange={setSearchQuery}
          onResetFilters={handleResetFilters}
          onSelectProduct={setSelectedProduct}
          onRequestQuote={handleRequestQuote}
        />

        <AboutCareSection />

        <ContactSection
          selectedQuoteProduct={quoteProduct}
          onClearSelectedProduct={() => setQuoteProduct(null)}
        />
      </main>

      <Footer
        activeNav={activeNav}
        onSelectHome={handleSelectHome}
        onSelectCategory={handleSelectCategory}
        onSelectContact={handleSelectContact}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onRequestQuote={handleRequestQuote}
      />
    </div>
  );
}
