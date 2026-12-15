import { CATEGORIES, type CategoryName, type FilterCategory } from '../data/catalog';
import { BotanicalImage } from './BotanicalImage';

interface CategoryShortcutsProps {
  activeCategory: FilterCategory;
  onSelectCategory: (category: CategoryName) => void;
}

export function CategoryShortcuts({
  activeCategory,
  onSelectCategory,
}: CategoryShortcutsProps) {
  return (
    <section
      id="danh-muc"
      className="w-full max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <p className="text-xs font-medium text-secondary uppercase tracking-wider mb-2">
            Danh mục chính
          </p>
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
            Lựa chọn theo nhu cầu
          </h2>
        </div>
        <p className="text-on-surface-variant text-sm max-w-md">
          Khám phá ba nhóm cây trồng chủ đạo tại tiệm, phù hợp từ góc bàn làm việc đến sân vườn và công trình kiến trúc.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CATEGORIES.map((category) => {
          const isSelected = activeCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelectCategory(category.id)}
              aria-pressed={isSelected}
              className={`group relative overflow-hidden rounded-xl bg-surface-container-lowest text-left shadow-sm hover:shadow-md transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface cursor-pointer ${
                isSelected ? 'ring-2 ring-primary/80 shadow-md' : ''
              }`}
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <BotanicalImage
                  src={category.imageUrl}
                  alt={category.alt}
                  fallbackLabel={category.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 motion-reduce:transform-none"
                />
              </div>
              <div className="p-6 flex items-center justify-between bg-surface-container-lowest">
                <div>
                  <h3 className="font-headline text-2xl font-bold text-primary mb-1">
                    {category.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant">{category.subtitle}</p>
                </div>
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform duration-200 motion-reduce:transform-none shrink-0 ml-3"
                >
                  arrow_forward
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
