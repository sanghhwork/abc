import {
  FILTER_OPTIONS,
  type FilterCategory,
  type ProductItem,
} from '../data/catalog';
import { BotanicalImage } from './BotanicalImage';

interface CatalogSectionProps {
  products: ProductItem[];
  activeCategory: FilterCategory;
  searchQuery: string;
  onCategoryChange: (category: FilterCategory) => void;
  onSearchChange: (query: string) => void;
  onResetFilters: () => void;
  onSelectProduct: (product: ProductItem) => void;
  onRequestQuote: (product: ProductItem) => void;
}

export function CatalogSection({
  products,
  activeCategory,
  searchQuery,
  onCategoryChange,
  onSearchChange,
  onResetFilters,
  onSelectProduct,
  onRequestQuote,
}: CatalogSectionProps) {
  return (
    <>
      {/* Catalog Entry Point (Search & Filter Bar) */}
      <section
        aria-label="Tìm kiếm và lọc sản phẩm"
        className="w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 pb-6"
      >
        <div className="bg-surface-container-low rounded-xl p-5 md:p-6 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <span
              aria-hidden="true"
              className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-xl pointer-events-none"
            >
              search
            </span>
            <input
              id="catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Tìm kiếm sản phẩm"
              placeholder="Tìm kiếm sản phẩm..."
              className="w-full pl-11 pr-10 py-2.5 rounded-full bg-surface-container-lowest border border-outline-variant/60 text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
            />
            {searchQuery.trim().length > 0 && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Xóa từ khóa tìm kiếm"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-outline hover:text-primary hover:bg-surface-container transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="material-symbols-outlined text-base">close</span>
              </button>
            )}
          </div>

          <div
            aria-label="Lọc theo danh mục"
            role="group"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeCategory === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => onCategoryChange(option)}
                  aria-pressed={isSelected}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-primary-container text-on-primary'
                      : 'bg-surface-container-lowest text-on-surface-variant hover:text-primary hover:bg-secondary-container/50'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section
        id="san-pham"
        className="w-full max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12 scroll-mt-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
          <div>
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
              Sản phẩm được giới thiệu
            </h2>
            <p className="text-on-surface-variant text-sm mt-2">
              Một số mẫu hoa và cây trồng tiêu biểu hiện có tại Tiệm cây nhà Gạo.
            </p>
          </div>
          <p className="text-xs text-on-surface-variant font-medium tabular-nums">
            Hiển thị {products.length} sản phẩm
          </p>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {products.map((product) => {
              const isFlower = product.category === 'Hoa';
              return (
                <article
                  key={product.id}
                  className="group flex flex-col bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    aria-label={`Xem chi tiết ${product.name}`}
                    className="block w-full aspect-[4/3] overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                  >
                    <BotanicalImage
                      src={product.imageUrl}
                      alt={product.alt}
                      fallbackLabel={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 motion-reduce:transform-none"
                    />
                  </button>

                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <span
                        className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full mb-3 ${
                          isFlower
                            ? 'text-tertiary-container bg-tertiary-fixed/50'
                            : 'text-secondary bg-secondary-container/60'
                        }`}
                      >
                        {product.category}
                      </span>
                      <h3 className="font-headline text-xl font-bold text-primary mb-2">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(product)}
                          className="text-left hover:text-primary-container transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded cursor-pointer"
                        >
                          {product.name}
                        </button>
                      </h3>
                      <p className="text-sm text-on-surface-variant leading-relaxed mb-5">
                        {product.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRequestQuote(product)}
                      className="inline-flex items-center justify-between w-full pt-4 border-t border-surface-container-high text-sm font-medium text-primary hover:text-tertiary-container transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded cursor-pointer"
                    >
                      <span>Liên hệ báo giá</span>
                      <span className="material-symbols-outlined text-lg" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 px-6 bg-surface-container-low rounded-xl mt-2">
            <p className="font-headline text-xl text-primary mb-2">
              Không tìm thấy sản phẩm phù hợp
            </p>
            <p className="text-sm text-on-surface-variant mb-5">
              Vui lòng thử lại với từ khóa khác hoặc chọn danh mục &ldquo;Tất cả&rdquo;.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-2 bg-primary-container text-on-primary px-5 py-2.5 rounded-full text-sm font-medium hover:bg-primary transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
            >
              <span>Xem tất cả sản phẩm</span>
            </button>
          </div>
        )}
      </section>
    </>
  );
}
