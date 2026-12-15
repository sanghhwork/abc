import type { CategoryName } from '../data/catalog';
import type { ActiveNavKey } from './Header';

interface FooterProps {
  activeNav: ActiveNavKey;
  onSelectHome: () => void;
  onSelectCategory: (category: CategoryName, scrollTarget?: 'danh-muc' | 'san-pham') => void;
  onSelectContact: () => void;
}

const CATEGORY_LINKS: CategoryName[] = ['Hoa', 'Cây cảnh', 'Cây công trình'];

export function Footer({
  activeNav,
  onSelectHome,
  onSelectCategory,
  onSelectContact,
}: FooterProps) {
  const linkClass = (isActive: boolean) =>
    isActive
      ? 'text-primary font-semibold hover:text-primary transition-colors duration-200'
      : 'text-on-surface-variant font-body hover:text-primary transition-colors duration-200';

  return (
    <footer className="w-full bg-surface-container-low">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-outline-variant/40">
          <div>
            <a
              href="#trang-chu"
              onClick={(e) => {
                e.preventDefault();
                onSelectHome();
              }}
              className="font-headline text-xl font-bold text-primary inline-block mb-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
            >
              Tiệm cây nhà Gạo
            </a>
            <p className="text-sm text-on-surface-variant leading-relaxed max-w-xs">
              Chuyên giới thiệu các dòng hoa, cây cảnh nội thất và cây công trình mang lại không gian sống xanh mát.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-primary mb-4">Điều hướng</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#trang-chu"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectHome();
                  }}
                  className={linkClass(activeNav === 'home')}
                >
                  Trang chủ
                </a>
              </li>
              {CATEGORY_LINKS.map((category) => (
                <li key={category}>
                  <a
                    href="#san-pham"
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectCategory(category, 'san-pham');
                    }}
                    className={linkClass(activeNav === category)}
                  >
                    {category}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#lien-he"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectContact();
                  }}
                  className={linkClass(activeNav === 'contact')}
                >
                  Liên hệ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-primary mb-4">Thông tin liên hệ</h4>
            <ul className="space-y-2.5 text-sm text-on-surface-variant">
              <li>
                <span className="font-medium text-on-surface">Số điện thoại:</span> [Đang cập nhật]
              </li>
              <li>
                <span className="font-medium text-on-surface">Địa chỉ:</span> [Đang cập nhật]
              </li>
              <li>
                <span className="font-medium text-on-surface">Mạng xã hội:</span> [Đang cập nhật]
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-on-surface-variant">
          <p>© 2025 Tiệm cây nhà Gạo. Bảo lưu mọi quyền.</p>
        </div>
      </div>
    </footer>
  );
}
