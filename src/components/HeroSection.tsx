import { HERO_IMAGE_URL } from '../data/catalog';
import { BotanicalImage } from './BotanicalImage';

interface HeroSectionProps {
  onExploreClick: () => void;
}

export function HeroSection({ onExploreClick }: HeroSectionProps) {
  const handleExplore = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onExploreClick();
  };

  return (
    <section
      id="trang-chu"
      className="relative w-full max-w-7xl mx-auto px-4 md:px-8 pt-6 pb-16 md:pt-8 md:pb-24"
    >
      <div className="relative overflow-hidden rounded-xl bg-surface-container-high min-h-[520px] md:min-h-[600px] flex items-center justify-center text-center shadow-sm">
        <BotanicalImage
          src={HERO_IMAGE_URL}
          alt="Không gian xanh với hoa và cây cảnh tại Tiệm cây nhà Gạo"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/45 to-primary/30"
        />
        <div className="relative z-10 max-w-2xl mx-auto px-6 py-12 flex flex-col items-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-surface/90 text-primary text-xs font-medium tracking-wide mb-5 backdrop-blur-sm">
            Không gian xanh cho ngôi nhà của bạn
          </span>
          <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-bold text-on-primary leading-tight mb-4 text-balance">
            Hơi thở thiên nhiên trong từng nhành lá
          </h1>
          <p className="text-on-primary/95 text-base sm:text-lg font-light leading-relaxed mb-8 max-w-xl">
            Tiệm cây nhà Gạo giới thiệu các dòng hoa tươi, cây cảnh nội thất và cây công trình được tuyển chọn kỹ lưỡng, mang lại sự thư thái cho mọi không gian sống.
          </p>
          <a
            href="#san-pham"
            onClick={handleExplore}
            className="inline-flex items-center gap-2 bg-surface text-primary px-7 py-3.5 rounded-full font-medium text-sm sm:text-base hover:bg-primary-fixed active:scale-95 transition-all duration-200 shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-surface focus-visible:ring-offset-2 focus-visible:ring-offset-primary whitespace-nowrap"
          >
            <span>Khám phá sản phẩm</span>
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              arrow_forward
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
