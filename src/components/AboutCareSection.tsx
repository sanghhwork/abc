import { CARE_PRINCIPLES } from '../data/catalog';

export function AboutCareSection() {
  return (
    <section
      id="ve-chung-toi"
      className="w-full bg-surface-container-low py-16 md:py-24 mt-8"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-secondary uppercase tracking-wider mb-2">
              Về chúng tôi
            </p>
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-5 text-balance">
              Tiệm cây nhà Gạo &amp; triết lý chăm cây
            </h2>
            <p className="text-on-surface-variant text-base leading-relaxed mb-4">
              Tiệm cây nhà Gạo ra đời từ niềm yêu thích với nhịp sống chậm và mảng xanh tự nhiên. Chúng tôi chú trọng vào việc chọn lọc những chậu hoa, cây cảnh khỏe mạnh, phù hợp với điều kiện khí hậu và ánh sáng thực tế tại từng không gian.
            </p>
            <p className="text-on-surface-variant text-base leading-relaxed">
              Mỗi loại cây đều có nhu cầu riêng. Dưới đây là ba nguyên tắc cơ bản giúp bạn chăm sóc cây xanh bền bỉ hơn mỗi ngày.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {CARE_PRINCIPLES.map((principle) => (
              <div
                key={principle.id}
                className="bg-surface-container-lowest p-6 rounded-xl shadow-sm"
              >
                <div className="w-11 h-11 rounded-full bg-secondary-container flex items-center justify-center text-primary mb-4">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {principle.icon}
                  </span>
                </div>
                <h3 className="font-headline text-xl font-bold text-primary mb-2">
                  {principle.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
