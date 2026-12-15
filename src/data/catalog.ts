export type CategoryName = 'Hoa' | 'Cây cảnh' | 'Cây công trình';
export type FilterCategory = 'Tất cả' | CategoryName;

export interface CategoryItem {
  id: CategoryName;
  title: CategoryName;
  subtitle: string;
  imageUrl: string;
  alt: string;
}

export interface ProductItem {
  id: string;
  name: string;
  scientificName: string;
  category: CategoryName;
  description: string;
  imageUrl: string;
  alt: string;
  care: {
    light: string;
    water: string;
    soil: string;
    placement: string;
    heightRange: string;
  };
}

export interface CarePrinciple {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCSpX6kTJCZekErVNjwiUsrZdzXitcqHcwUHCVf1s7NxQ_bdizcutg-rKM7wfYMm6wAqprpJyz9Zf8j4p9SdacPJLeh3DLg5IGMPIgbNVg7BZH-ifTFQ1lD-u_8q9ACirg9Y2E9Q8MXaZQoGULHj41n3jwiCVDIEEDk32YfgRdVyef8qfCLBh2t45Dlff6RU03QITS7_bLqYkqbuEGVmERaNBpBXAJWG8NHOrkyqn3He55j-XzdPR1rFXfua-sf1A';

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'Hoa',
    title: 'Hoa',
    subtitle: 'Hoa chậu, hoa trang trí theo mùa',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBgVGGmEPZWFVDncHkRTD9VojJl79qNEA0HyxSpJvNaHVAAk-Uc7MizUdBZpA661DNAyPGfb7oXwg3YrF69rV80n9_7XprBG2T6r3FE4dNDtjHoTXOjjrWEJSfHo6DdxEj35JzQlhohsQHDfGtADaaaDPkCIg1IWsa35ayBt14tgZtS7K-XP6L6b4y_aNOGmCYCWHuaL8ZaykSSEYMEwZNgDXb-zW-M6ckGLHKAT9Ar4TBjT5RPPwKOpWSLfBUNmQ',
    alt: 'Danh mục Hoa',
  },
  {
    id: 'Cây cảnh',
    title: 'Cây cảnh',
    subtitle: 'Cây nội thất, cây để bàn và ban công',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCcut9U0c7jEN8FBSfEX4hnUlEloN_IJEfDSqpRK9U13EFKUphbbNiG4G3UfwEvYhuRdS-DttBdqcQK_BLViVFEF_ZamKwpjQPxbXnYYVKOqYQ_wevQ01lyqeCIt3L6wdjSdjBOY97Z9db6D6o9hfwZsS07BJ6SodYTkS23vVLEcy540GXS2qx21Kv4JC95nXg7KdXmcOfR5G7YZcDMiq1hyNKRRuL3GfyEtlMg_IJ-CnN0hi8fWc-bF6CR1N0uLw',
    alt: 'Danh mục Cây cảnh',
  },
  {
    id: 'Cây công trình',
    title: 'Cây công trình',
    subtitle: 'Cây bóng mát, cây sân vườn & cảnh quan',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCS3mlYswTa6d_sS3HrEZhkgAirqVRS_796Cfav3CKIkBTEpD3BCt4DggYr09bqAe5wBUG-xsCSgiYWUnKNGgr3TybR60dgFwYC7QdlE47D8CGEfM09AAE_A9N66mgfb0cSU9RVOEsRhNF_6l6z8unydpGKXvVSZ4eAUanY98azm0vi4KPP1Necyg1fn5IZoQtUDXj8L2cSqzmkfLYA6yU40kKzPN0ormYqy-L12RCJnNmIPyHJrcX6Ty29cMd6xw',
    alt: 'Danh mục Cây công trình',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'cay-bang-singapore',
    name: 'Cây Bàng Singapore',
    scientificName: 'Ficus lyrata',
    category: 'Cây cảnh',
    description:
      'Dáng cây thanh lịch với tán lá xanh đậm bản rộng, phù hợp đặt tại phòng khách hoặc văn phòng có ánh sáng gián tiếp.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCxPdekGgYSYWCk2armOnIcBFe0rsGcvNlDcvRI3URnLL9ego9bVYyLoQpwdnU49qteRiVHeQSczIBpdB8VCK1p7523lhpmAVE21Ft9HSsiR5ZHpEQ0TZqkkdZlW2uMb1Cu6H_7awfrSE83k9Ce96xIeW3v5ON6mw63vgU1u8uMxA_nTdDD0SHENUho6G7XeOEIXMOxAgtvTWl9wZPLFDJSZ3o1ZgE5-ZJJznWGvfEDkxnMIBTX43VRezLz85iaSA',
    alt: 'Cây Bàng Singapore',
    care: {
      light: 'Ánh sáng gián tiếp sáng hoặc gần cửa sổ có rèm lọc nắng.',
      water: '2 lần/tuần khi lớp đất mặt khô 2–3cm; lau lá định kỳ bằng khăn ẩm.',
      soil: 'Giá thể tơi xốp trộn trấu hun, xơ dừa và đá perlite thoát nước nhanh.',
      placement: 'Phòng khách, sảnh lễ tân, góc làm việc nhiều ánh sáng tự nhiên.',
      heightRange: '80cm – 1m6 (tùy chọn chậu gốm hoặc chậu đá mài)',
    },
  },
  {
    id: 'hoa-hong-co-sapa',
    name: 'Hoa Hồng Cổ Sapa',
    scientificName: 'Rosa chinensis (giống cổ Sapa)',
    category: 'Hoa',
    description:
      'Sắc hồng phớt dịu dàng cùng hương thơm thoang thoảng, thích hợp trồng chậu ban công hoặc tiểu cảnh sân vườn.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCKBca0rUcpqZQbr585kjEnAXSzWoowWN-IMY9lIlRxEY4VcFYf0xK9Gn17k634vxw25owo9bBDPaWCvtWuggHYLtnPkubWzoq3G4UvktsFrZx3gbD7WNRqHY_4dOO_WBhqJEO3-h30bA93NiLzTDME3Jr_mxswckQkrtA7X8AkuO9nBtBCXv1LRBmLkOpvBPKEwH167aQj8c-wyjSuf9d9TOVSeQ6sGk5YJ5UOQbgh_JzV_Zw4RdxE2NYV9Y_hAg',
    alt: 'Hoa Hồng Cổ Sapa',
    care: {
      light: 'Nắng trực tiếp tối thiểu 5–6 giờ mỗi ngày để hoa sai và giữ màu đẹp.',
      water: 'Tưới gốc vào sáng sớm mỗi ngày; tránh tưới ướt lá vào buổi tối.',
      soil: 'Đất thịt nhẹ giàu hữu cơ, bổ sung phân trùn quế định kỳ 2 tuần/lần.',
      placement: 'Ban công hướng Đông/Nam, sân thượng, lối đi sân vườn thoáng gió.',
      heightRange: '60cm – 1m3 (dạng bụi hoặc thoát thân cổ thụ)',
    },
  },
  {
    id: 'cay-loc-vung',
    name: 'Cây Lộc Vừng',
    scientificName: 'Barringtonia acutangula',
    category: 'Cây công trình',
    description:
      'Thân gỗ vững chãi, tán lá râm mát quanh năm, thường được lựa chọn cho khuôn viên nhà vườn và không gian công trình.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAhxNjDHk3hUc0tERsFQ7Mjiw_Yc1Xu5c4ZMHYTko8YD1doyJiS5PA84AIPF-DfqpVEj1lsAEOm7GDwH-1ihA6nru8giLt7znq4wf_S7-9y-cD_DoVmkJaAg_roAMZvy7lLGy8uXnCQIE4OEdlH0d89W0FgA8jGAuJK1SlDmsH_lvjNcFhK3hKzcC-C5oFPOfYbPXYC-_hr3W6OhkOiiOWjXpv9cmRLTDlYVpIlVu8nBnBHjBEVzzBnTEk-MGnC5Q',
    alt: 'Cây Lộc Vừng',
    care: {
      light: 'Ưa sáng hoàn toàn, phát triển khỏe ở không gian ngoài trời thoáng đãng.',
      water: 'Ưa ẩm tốt, tưới đều gốc trong giai đoạn mới trồng để rễ bén đất nhanh.',
      soil: 'Thích nghi đa dạng loại đất, tốt nhất là đất phù sa giàu mùn giữ ẩm.',
      placement: 'Sân vườn biệt thự, hồ cá cảnh, khuôn viên nhà vườn và khu nghỉ dưỡng.',
      heightRange: '2m5 – 5m+ (tuyển chọn theo đường kính gốc và dáng tán)',
    },
  },
  {
    id: 'cay-trau-ba-nam-my',
    name: 'Cây Trầu Bà Nam Mỹ',
    scientificName: 'Monstera deliciosa',
    category: 'Cây cảnh',
    description:
      'Lá xẻ thùy tự nhiên tạo điểm nhấn hiện đại, dễ thích nghi với môi trường trong nhà và không gian làm việc.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAxJq_yAyXHg4S8oVCyT-ZZ6-BvKhW94W8OaHVHPxZNb6PXTcEt0sKKoKXHPQTvoumD3AFdPzLZ_3Pw89fcj7qT6DJpyvb4Z2YNM1pMqWJUYCZX6AZixqsOqTPigCBBWnEtqOaiLT2wjbrq3OSHF1gLB8l805WrZZgTZcfqvXOdK_MbRN5VAIw_B-uiiq-XUj26T-fZIqOa3fFbySedC4kEUKkt8cp1i9kx2uvvMjnl2w2wbEHZl6AqNDeK75JDLQ',
    alt: 'Cây Trầu Bà Nam Mỹ',
    care: {
      light: 'Ánh sáng tán xạ trung bình đến sáng, tránh nắng gắt trực tiếp làm cháy lá.',
      water: '1–2 lần/tuần khi lớp đất trên khô ráo; phun sương nhẹ vào ngày hanh khô.',
      soil: 'Hỗn hợp vỏ thông, đá bọt pumice, xơ dừa và phân hữu cơ thoáng rễ.',
      placement: 'Phòng khách, studio, quán cà phê, góc đọc sách hoặc văn phòng.',
      heightRange: '55cm – 1m2 (chậu đơn hoặc kèm trụ rêu leo)',
    },
  },
  {
    id: 'hoa-cam-tu-cau',
    name: 'Hoa Cẩm Tú Cầu',
    scientificName: 'Hydrangea macrophylla',
    category: 'Hoa',
    description:
      'Cụm hoa tròn đầy đặn với sắc xanh dịu mắt, mang lại cảm giác nhẹ nhàng cho hiên nhà hoặc góc sân vườn mát mẻ.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC6LdYXerEmsCzplDnWZY7EvUd0by2b4u1AtCCl5EoEd6-nD7RzAM0vJZrLzpH75iUwfR2ZjxyTEeDCeTo79KDjzxkGVT0BqZSh69jP-268OwwMrw9P3ts4QsW-YXB950cw6aDHz0g-A9WEJWMaW02IcOq3947_Q1JVNsRTjnT6OozZfmIYPokDZmOS7TA-3z4xjF-thBL8ZMkpHwe62XnXyrq8LXoqSG6Cabt1xW14QdLq9mlQCeWuLXh1TbafdA',
    alt: 'Hoa Cẩm Tú Cầu',
    care: {
      light: 'Nắng dịu buổi sáng hoặc bán râm mát, tránh nắng trưa gay gắt.',
      water: 'Cần giữ đất luôn ẩm nhẹ, tưới gốc đều vào sáng sớm và chiều mát.',
      soil: 'Đất giàu mùn, giữ ẩm tốt nhưng không đọng nước; độ pH ảnh hưởng sắc hoa.',
      placement: 'Hiên nhà, ban công bán râm, tiểu cảnh sân vườn có bóng cây lớn.',
      heightRange: '45cm – 75cm (chậu đang nở hoặc chậu nhiều nụ theo mùa)',
    },
  },
  {
    id: 'cay-chuong-vang',
    name: 'Cây Chuông Vàng',
    scientificName: 'Tabebuia argentea',
    category: 'Cây công trình',
    description:
      'Sắc hoa vàng rực rỡ khi vào mùa, tán cây gọn gàng, phù hợp trồng dọc lối đi, sân vườn biệt thự và cảnh quan đô thị.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAcV231qOSUvNmU0aR2BMlMh08-KEqJM3u_CAirsaqUQrjkkcVtUetaL7LjrWTlugVFSQobKzNHG1HYlhNz6FgGSt7bawTeqlnc46fdmetflXCkl1BGyAR50zt8QyPOfEi7p3GM-4bp7K99KnDG8wd2nbi_2vzXFl6EyYzpuEU7wRP241sKOhUg333RtAtXQR921ZFD9TPzoLZH2PPFHDliayCtzBaTyIs1fthrF7FhTZy2bnBQweMMR3jNsQyS_w',
    alt: 'Cây Chuông Vàng',
    care: {
      light: 'Ưa nắng toàn phần, cần nhiều ánh sáng để kích thích ra hoa đồng loạt.',
      water: 'Nhu cầu nước trung bình, chịu hạn tốt sau khi cây đã ổn định bộ rễ.',
      soil: 'Đất tơi xốp thoát nước tốt, tránh khu vực trũng ngập kéo dài.',
      placement: 'Dọc lối đi sân vườn, cổng biệt thự, công viên và cảnh quan đô thị.',
      heightRange: '2m5 – 4m5 (cây đánh bầu ủ kỹ, rễ khỏe sẵn sàng trồng)',
    },
  },
];

export const CARE_PRINCIPLES: CarePrinciple[] = [
  {
    id: 'anh-sang',
    icon: 'wb_sunny',
    title: 'Ánh sáng',
    description:
      'Đặt cây nội thất ở nơi có ánh sáng tán xạ nhẹ; các dòng hoa và cây công trình cần nắng trực tiếp từ 4–6 giờ mỗi ngày.',
  },
  {
    id: 'tuoi-nuoc',
    icon: 'water_drop',
    title: 'Tưới nước',
    description:
      'Kiểm tra độ ẩm bề mặt đất trước khi tưới. Chỉ bổ sung nước khi lớp đất mặt đã se khô để tránh tình trạng úng rễ.',
  },
  {
    id: 'dat-trong',
    icon: 'eco',
    title: 'Đất trồng',
    description:
      'Ưu tiên giá thể tơi xốp, thoát nước tốt và giàu mùn hữu cơ giúp bộ rễ thông thoáng và hấp thu dinh dưỡng ổn định.',
  },
];

export const FILTER_OPTIONS: FilterCategory[] = [
  'Tất cả',
  'Hoa',
  'Cây cảnh',
  'Cây công trình',
];

export function normalizeVietnamese(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}
