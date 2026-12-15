import { useState } from 'react';
import type { CategoryName } from '../data/catalog';

export type ActiveNavKey = 'home' | CategoryName | 'contact';

interface HeaderProps {
  activeNav: ActiveNavKey;
  onSelectHome: () => void;
  onSelectCategory: (category: CategoryName, scrollTarget?: 'danh-muc' | 'san-pham') => void;
  onSelectContact: () => void;
}

const CATEGORY_LINKS: CategoryName[] = ['Hoa', 'Cây cảnh', 'Cây công trình'];

export function Header({
  activeNav,
  onSelectHome,
  onSelectCategory,
  onSelectContact,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onSelectHome();
  };

  const handleCategoryClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    category: CategoryName
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onSelectCategory(category, 'san-pham');
  };

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onSelectContact();
  };

  const desktopLinkClass = (isActive: boolean) =>
    isActive
      ? 'text-primary font-semibold border-b-2 border-primary pb-1 hover:text-primary transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm whitespace-nowrap shrink-0'
      : 'text-on-surface-variant font-body hover:text-primary transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm whitespace-nowrap shrink-0 pb-1 border-b-2 border-transparent';

  const mobileLinkClass = (isActive: boolean) =>
    isActive
      ? 'text-primary font-semibold py-2.5 px-3 rounded-lg bg-secondary-container/40 transition-colors duration-200'
      : 'text-on-surface-variant font-body py-2.5 px-3 rounded-lg hover:bg-surface-container-high hover:text-primary transition-colors duration-200';

  return (
    <header className="sticky top-0 z-50 w-full bg-surface/95 backdrop-blur-md shadow-sm">
      <div className="flex justify-between items-center gap-8 w-full max-w-7xl mx-auto px-4 md:px-8 py-4">
        <a
          href="#trang-chu"
          onClick={handleHomeClick}
          className="font-headline text-2xl font-bold text-primary tracking-tight focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded whitespace-nowrap shrink-0"
        >
          Tiệm cây nhà Gạo
        </a>

        <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-8">
          <a
            href="#trang-chu"
            onClick={handleHomeClick}
            className={desktopLinkClass(activeNav === 'home')}
          >
            Trang chủ
          </a>
          {CATEGORY_LINKS.map((category) => (
            <a
              key={category}
              href="#san-pham"
              onClick={(e) => handleCategoryClick(e, category)}
              className={desktopLinkClass(activeNav === category)}
            >
              {category}
            </a>
          ))}
          <a
            href="#lien-he"
            onClick={handleContactClick}
            className={desktopLinkClass(activeNav === 'contact')}
          >
            Liên hệ
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#lien-he"
            onClick={handleContactClick}
            className="hidden sm:inline-flex items-center justify-center bg-primary-container text-on-primary px-5 py-2.5 rounded-full text-sm font-medium hover:bg-primary active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface whitespace-nowrap shrink-0"
          >
            Liên hệ ngay
          </a>
          <button
            type="button"
            aria-controls="mobile-menu"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center p-2 min-w-[44px] min-h-[44px] rounded-lg text-primary hover:bg-surface-container-high active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden bg-surface-container-low px-4 pb-6 pt-2 shadow-sm border-t border-outline-variant/30"
        >
          <nav aria-label="Điều hướng di động" className="flex flex-col gap-2">
            <a
              href="#trang-chu"
              onClick={handleHomeClick}
              className={mobileLinkClass(activeNav === 'home')}
            >
              Trang chủ
            </a>
            {CATEGORY_LINKS.map((category) => (
              <a
                key={category}
                href="#san-pham"
                onClick={(e) => handleCategoryClick(e, category)}
                className={mobileLinkClass(activeNav === category)}
              >
                {category}
              </a>
            ))}
            <a
              href="#lien-he"
              onClick={handleContactClick}
              className={mobileLinkClass(activeNav === 'contact')}
            >
              Liên hệ
            </a>
            <a
              href="#lien-he"
              onClick={handleContactClick}
              className="mt-2 inline-flex items-center justify-center bg-primary-container text-on-primary px-5 py-2.5 rounded-full text-sm font-medium hover:bg-primary transition-colors duration-200"
            >
              Liên hệ ngay
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
