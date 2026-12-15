import { useEffect } from 'react';
import type { ProductItem } from '../data/catalog';
import { BotanicalImage } from './BotanicalImage';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onRequestQuote: (product: ProductItem) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onRequestQuote,
}: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const isFlower = product.category === 'Hoa';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-primary/45 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-surface rounded-xl shadow-xl border border-outline-variant/40"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng chi tiết sản phẩm"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-surface/90 text-primary hover:bg-surface-container-high flex items-center justify-center shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-full bg-surface-container overflow-hidden">
            <BotanicalImage
              src={product.imageUrl}
              alt={product.alt}
              fallbackLabel={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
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

              <h3
                id="product-modal-title"
                className="font-headline text-3xl font-bold text-primary mb-1"
              >
                {product.name}
              </h3>
              <p className="font-headline italic text-sm text-secondary mb-4">
                {product.scientificName}
              </p>

              <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                {product.description}
              </p>

              <div className="space-y-3 border-t border-outline-variant/40 pt-5 mb-6">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-lg text-primary mt-0.5 shrink-0">
                    wb_sunny
                  </span>
                  <div className="text-sm">
                    <span className="font-medium text-primary">Ánh sáng: </span>
                    <span className="text-on-surface-variant">{product.care.light}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-lg text-primary mt-0.5 shrink-0">
                    water_drop
                  </span>
                  <div className="text-sm">
                    <span className="font-medium text-primary">Tưới nước: </span>
                    <span className="text-on-surface-variant">{product.care.water}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-lg text-primary mt-0.5 shrink-0">
                    eco
                  </span>
                  <div className="text-sm">
                    <span className="font-medium text-primary">Đất trồng: </span>
                    <span className="text-on-surface-variant">{product.care.soil}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-lg text-primary mt-0.5 shrink-0">
                    straighten
                  </span>
                  <div className="text-sm">
                    <span className="font-medium text-primary">Kích thước: </span>
                    <span className="text-on-surface-variant">{product.care.heightRange}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-lg text-primary mt-0.5 shrink-0">
                    home
                  </span>
                  <div className="text-sm">
                    <span className="font-medium text-primary">Không gian phù hợp: </span>
                    <span className="text-on-surface-variant">{product.care.placement}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-outline-variant/40">
              <button
                type="button"
                onClick={() => onRequestQuote(product)}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-primary-container text-on-primary px-6 py-3 rounded-full text-sm font-medium hover:bg-primary active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
              >
                <span>Liên hệ báo giá mẫu này</span>
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-3 rounded-full text-sm font-medium text-on-surface-variant bg-surface-container-low hover:bg-surface-container-high hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
