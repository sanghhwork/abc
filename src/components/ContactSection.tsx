import { useEffect, useState } from 'react';
import { PRODUCTS, type ProductItem } from '../data/catalog';

interface ContactSectionProps {
  selectedQuoteProduct: ProductItem | null;
  onClearSelectedProduct: () => void;
}

interface QuoteInquiry {
  id: string;
  customerName: string;
  phone: string;
  productName: string;
  note: string;
  createdAt: string;
}

const STORAGE_KEY = 'tiem-cay-nha-gao:inquiries';

function loadSavedInquiries(): QuoteInquiry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 3) : [];
  } catch {
    return [];
  }
}

export function ContactSection({
  selectedQuoteProduct,
  onClearSelectedProduct,
}: ContactSectionProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [productName, setProductName] = useState('');
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedInquiry, setSubmittedInquiry] = useState<QuoteInquiry | null>(null);
  const [recentInquiries, setRecentInquiries] = useState<QuoteInquiry[]>(() =>
    loadSavedInquiries()
  );

  useEffect(() => {
    if (selectedQuoteProduct) {
      setProductName(selectedQuoteProduct.name);
      setFormOpen(true);
      setSubmittedInquiry(null);
      setErrorMsg('');
    }
  }, [selectedQuoteProduct]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = customerName.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      setErrorMsg('Vui lòng nhập họ tên để tiệm tiện xưng hô.');
      return;
    }
    if (!trimmedPhone || trimmedPhone.length < 8) {
      setErrorMsg('Vui lòng nhập số điện thoại hoặc Zalo hợp lệ để nhận báo giá.');
      return;
    }

    const inquiry: QuoteInquiry = {
      id: `YC-${Date.now().toString().slice(-5)}`,
      customerName: trimmedName,
      phone: trimmedPhone,
      productName: productName.trim() || 'Tư vấn chọn cây theo không gian',
      note: note.trim(),
      createdAt: new Date().toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const nextHistory = [inquiry, ...recentInquiries].slice(0, 3);
    setRecentInquiries(nextHistory);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextHistory));
    } catch {
      // Ignore storage quota issues in restricted environments
    }

    setSubmittedInquiry(inquiry);
    setErrorMsg('');
    setCustomerName('');
    setPhone('');
    setNote('');
    onClearSelectedProduct();
  };

  return (
    <section
      id="lien-he"
      className="w-full max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24 scroll-mt-20"
    >
      <div className="bg-surface-container-lowest rounded-xl p-8 md:p-12 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-secondary uppercase tracking-wider mb-2">
              Kết nối với tiệm
            </p>
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-3">
              Liên hệ tư vấn &amp; báo giá
            </h2>
            <p className="text-on-surface-variant text-base">
              Quý khách cần tìm hiểu thêm về kích thước cây, hình ảnh thực tế hoặc tư vấn chọn cây phù hợp không gian, vui lòng liên hệ qua các kênh dưới đây.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setFormOpen((prev) => !prev);
              setSubmittedInquiry(null);
            }}
            aria-expanded={formOpen}
            className="self-start lg:self-auto inline-flex items-center gap-2 bg-primary-container text-on-primary px-5 py-2.5 rounded-full text-sm font-medium hover:bg-primary active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{formOpen ? 'Ẩn biểu mẫu tư vấn' : 'Gửi yêu cầu báo giá'}</span>
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              {formOpen ? 'expand_less' : 'edit_note'}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl bg-surface-container-low flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                call
              </span>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-primary mb-1">Số điện thoại</h3>
              <p className="text-sm text-on-surface-variant">[Đang cập nhật]</p>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-surface-container-low flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                location_on
              </span>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-primary mb-1">Địa chỉ</h3>
              <p className="text-sm text-on-surface-variant">[Đang cập nhật]</p>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-surface-container-low flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                share
              </span>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-primary mb-1">Mạng xã hội</h3>
              <p className="text-sm text-on-surface-variant">[Đang cập nhật]</p>
            </div>
          </div>
        </div>

        {/* Interactive Quote Consultation Form */}
        {formOpen && (
          <div className="mt-8 pt-8 border-t border-surface-container-high">
            {submittedInquiry ? (
              <div className="p-6 rounded-xl bg-secondary-container/40 text-primary flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-2xl text-primary mt-0.5 shrink-0"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <div>
                    <h3 className="font-headline text-xl font-bold text-primary mb-1">
                      Đã ghi nhận yêu cầu tư vấn ({submittedInquiry.id})
                    </h3>
                    <p className="text-sm text-on-surface-variant">
                      Cảm ơn <span className="font-medium text-primary">{submittedInquiry.customerName}</span>. Tiệm cây nhà Gạo đã lưu yêu cầu báo giá cho{' '}
                      <span className="font-medium text-primary">{submittedInquiry.productName}</span> và sẽ liên hệ qua số{' '}
                      <span className="font-medium text-primary tabular-nums">{submittedInquiry.phone}</span> trong thời gian sớm nhất.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmittedInquiry(null)}
                  className="self-start sm:self-center px-4 py-2 rounded-full text-sm font-medium bg-surface-container-lowest text-primary hover:bg-surface-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Gửi yêu cầu khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-headline text-2xl font-bold text-primary">
                      Đăng ký nhận báo giá &amp; hình ảnh thực tế
                    </h3>
                    <p className="text-sm text-on-surface-variant mt-1">
                      Để lại thông tin mẫu cây bạn quan tâm, tiệm sẽ gửi ảnh cây tại vườn kèm kích thước chi tiết.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-xs font-medium text-primary mb-1.5"
                    >
                      Họ và tên *
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Nguyễn Minh Anh"
                      required
                      className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-xs font-medium text-primary mb-1.5"
                    >
                      Số điện thoại / Zalo *
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="09xx xxx xxx"
                      required
                      className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="quote-product"
                      className="block text-xs font-medium text-primary mb-1.5"
                    >
                      Sản phẩm quan tâm
                    </label>
                    <select
                      id="quote-product"
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    >
                      <option value="">Tư vấn chọn cây theo không gian</option>
                      {PRODUCTS.map((item) => (
                        <option key={item.id} value={item.name}>
                          {item.name} ({item.category})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-note"
                    className="block text-xs font-medium text-primary mb-1.5"
                  >
                    Ghi chú không gian &amp; kích thước mong muốn
                  </label>
                  <textarea
                    id="quote-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Ví dụ: Đặt tại phòng khách có ánh sáng gián tiếp, chiều cao khoảng 1m2, kèm chậu gốm màu kem..."
                    className="w-full px-4 py-2.5 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-sm text-error font-medium">
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-primary-container text-on-primary px-6 py-2.5 rounded-full text-sm font-medium hover:bg-primary active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                  >
                    <span>Gửi thông tin tư vấn</span>
                    <span className="material-symbols-outlined text-lg" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>

                  {recentInquiries.length > 0 && (
                    <p className="text-xs text-on-surface-variant">
                      Yêu cầu gần nhất: {recentInquiries[0].productName} ({recentInquiries[0].id} · {recentInquiries[0].createdAt})
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
