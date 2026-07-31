export interface ServiceItem {
  id: string;
  title: string;
  category: 'sua-chua' | 've-sinh' | 'lap-dat' | 'bao-tri';
  iconName: string;
  desc: string;
  priceFrom: string;
  popularTime: string;
  warrantyPeriod: string;
  features: string[];
  priceList: { name: string; unit: string; price: string }[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'srv-01',
    title: 'Vệ Sinh & Bảo Dưỡng Máy Lạnh',
    category: 've-sinh',
    iconName: 'Sparkles',
    desc: 'Xịt rửa dàn nóng, dàn lạnh bằng máy áp lực chuyên dụng, thông ống thoát nước, kiểm tra lượng ga miễn phí.',
    priceFrom: '150.000đ',
    popularTime: 'Thực hiện 30 - 45 phút',
    warrantyPeriod: 'Bao chảy nước 1 - 3 tháng',
    features: [
      'Xịt rửa áp lực cao diệt sạch nấm mốc & bụi bẩn',
      'Kiểm tra áp suất ga & đường ống miễn phí',
      'Cam kết không chảy nước sau khi vệ sinh',
      'Giúp máy lạnh làm lạnh sâu & tiết kiệm 30% điện'
    ],
    priceList: [
      { name: 'Vệ sinh máy lạnh treo tường (1.0 - 2.5 HP)', unit: 'Bộ', price: '150.000đ - 180.000đ' },
      { name: 'Vệ sinh máy lạnh Âm trần / Tủ đứng', unit: 'Bộ', price: '350.000đ - 450.000đ' },
      { name: 'Nạp ga R32 / R410A bổ sung', unit: 'PSI / Lần', price: '100.000đ - 250.000đ' },
      { name: 'Sạc ga full toàn bộ hệ thống', unit: 'Máy', price: '350.000đ - 550.000đ' }
    ]
  },
  {
    id: 'srv-02',
    title: 'Sửa Chữa Máy Lạnh Tận Nhà (24/7)',
    category: 'sua-chua',
    iconName: 'Wrench',
    desc: 'Sửa dứt điểm các sự cố: Máy không lạnh, kêu to, chớp đèn lỗi, xì ga, hư bo mạch, hư quạt dàn nóng...',
    priceFrom: '200.000đ',
    popularTime: 'Có mặt sau 15 - 30 phút',
    warrantyPeriod: 'Bảo hành 6 - 12 tháng',
    features: [
      'Bắt đúng bệnh, báo giá công khai trước khi sửa',
      'Thay thế linh kiện chính hãng 100%',
      'Kỹ thuật viên lành nghề > 5 năm kinh nghiệm',
      'Hoàn tiền 100% nếu không xử lý dứt điểm'
    ],
    priceList: [
      { name: 'Kiểm tra & chẩn đoán sự cố tận nhà', unit: 'Lần', price: 'Miễn phí (Khi sửa)' },
      { name: 'Xử lý chảy nước dàn lạnh', unit: 'Bộ', price: '200.000đ - 250.000đ' },
      { name: 'Sửa bo mạch điều khiển Inverter', unit: 'Cái', price: '550.000đ - 1.200.000đ' },
      { name: 'Thay Tụ quạt / Tụ block máy nén', unit: 'Cái', price: '350.000đ - 550.000đ' },
      { name: 'Hàn xì & nạp lại ga R32/R410A', unit: 'Bộ', price: '450.000đ - 850.000đ' }
    ]
  },
  {
    id: 'srv-03',
    title: 'Sửa Chữa & Nạp Ga Tủ Lạnh',
    category: 'sua-chua',
    iconName: 'Refrigerator',
    desc: 'Chuyên sửa tủ lạnh không lạnh, đóng tuyết, xì ga, hỏng lốc (compressor), không làm đá, đóng cửa không khít.',
    priceFrom: '250.000đ',
    popularTime: 'Xử lý trong ngày',
    warrantyPeriod: 'Bảo hành 6 - 12 tháng',
    features: [
      'Chuyên sửa tủ lạnh Inverter, Side-by-Side, 4 cửa cao cấp',
      'Thay lốc (block) tủ lạnh chính hãng Panasonic, LG, Samsung...',
      'Xử lý triệt để tình trạng tủ bị hở ron, đông đá bẩn',
      'Dụng cụ đo đạc chuyên dụng hiện đại'
    ],
    priceList: [
      { name: 'Thay sò lạnh / Sò nóng / Điện trở xả đá', unit: 'Cái', price: '250.000đ - 450.000đ' },
      { name: 'Thay Timer / Rơ le thời gian', unit: 'Cái', price: '300.000đ - 450.000đ' },
      { name: 'Nạp ga tủ lạnh R600a / R134a', unit: 'Tủ', price: '350.000đ - 650.000đ' },
      { name: 'Thay Block tủ lạnh 100L - 400L', unit: 'Cái', price: '1.200.000đ - 2.800.000đ' }
    ]
  },
  {
    id: 'srv-04',
    title: 'Sửa Chữa & Vệ Sinh Máy Giặt',
    category: 'sua-chua',
    iconName: 'Waves',
    desc: 'Sửa máy giặt không vắt, không cấp nước, kêu tháo lồng giặt xịt rửa vết bẩn lâu ngày tích tụ bã nhờn.',
    priceFrom: '200.000đ',
    popularTime: 'Thực hiện 45 - 60 phút',
    warrantyPeriod: 'Bảo hành 6 - 12 tháng',
    features: [
      'Tháo rời lồng giặt xịt rửa bằng hóa chất chuyên dụng',
      'Xử lý lỗi bo mạch chớp đèn báo E1, E2, E4, LE, DE...',
      'Thay dây curoa, van cấp nước, phốt chặn nước',
      'Bảo dưỡng chạy êm ru không rung lắc'
    ],
    priceList: [
      { name: 'Vệ sinh máy giặt cửa trên (Tháo lồng)', unit: 'Máy', price: '250.000đ - 300.000đ' },
      { name: 'Vệ sinh máy giặt cửa ngang (Lồng ngang)', unit: 'Máy', price: '450.000đ - 550.000đ' },
      { name: 'Thay van cấp nước đôi / đơn', unit: 'Cái', price: '250.000đ - 400.000đ' },
      { name: 'Sửa bo mạch máy giặt Inverter', unit: 'Bộ', price: '500.000đ - 950.000đ' }
    ]
  },
  {
    id: 'srv-05',
    title: 'Lắp Đặt & Di Dời Máy Lạnh Chuyên Nghiệp',
    category: 'lap-dat',
    iconName: 'ArrowLeftRight',
    desc: 'Tháo lắp máy lạnh nhanh gọn, đi âm ống đồng thẩm mỹ, bọc cách nhiệt đạt chuẩn kỹ thuật không lo đọng nước.',
    priceFrom: '250.000đ',
    popularTime: 'Thi công chuẩn kỹ thuật',
    warrantyPeriod: 'Bảo hành lắp đặt 12 tháng',
    features: [
      'Tháo máy thu ga an toàn 100% không thất thoát ga',
      'Lắp đặt chuẩn cao độ, thẩm mỹ cho căn hộ, nhà phố',
      'Thi công ống đồng âm tường trình độ cao',
      'Cung cấp vật tư ống đồng Thái Lan dày dặn chính hãng'
    ],
    priceList: [
      { name: 'Tháo máy lạnh treo tường', unit: 'Bộ', price: '200.000đ - 250.000đ' },
      { name: 'Lắp đặt máy lạnh treo tường (có sẵn vật tư)', unit: 'Bộ', price: '300.000đ - 350.000đ' },
      { name: 'Trọn gói Di dời máy lạnh (Tháo + Lắp)', unit: 'Bộ', price: '450.000đ - 550.000đ' },
      { name: 'Ống đồng Thái Lan cuộn cách nhiệt', unit: 'Mét', price: '150.000đ - 220.000đ' }
    ]
  }
];

export const STORE_INFO = {
  name: 'ĐIỆN LẠNH HỮU TÍN',
  tagline: 'Chuyên Dụng - Tận Tâm - Uy Tín Tạo Niềm Tin',
  hotline: '0987.654.321',
  hotline2: '0912.345.678',
  zalo: '0987654321',
  email: 'dienlanhhuutin@gmail.com',
  workingHours: '7:30 - 21:00 (Thứ 2 - Chủ Nhật & Ngày Lễ)',
  address: '123 Nguyễn Thị Thập, Phường Tân Quy, Quận 7, TP. Hồ Chí Minh',
  branches: [
    { name: 'Trụ sở chính Quận 7', address: '123 Nguyễn Thị Thập, P. Tân Quy, Q.7, TP.HCM' },
    { name: 'Chi nhánh Bình Thạnh', address: '456 Bạch Đằng, P. 14, Q. Bình Thạnh, TP.HCM' },
    { name: 'Chi nhánh TP. Thủ Đức', address: '89 Võ Văn Ngân, P. Linh Chiểu, TP. Thủ Đức' },
    { name: 'Chi nhánh Q. Tân Bình', address: '215 Cộng Hòa, P. 13, Q. Tân Bình, TP.HCM' }
  ],
  commitments: [
    { title: 'Phục Vụ Nhanh Chóng', desc: 'Có mặt tại nhà khách hàng trong vòng 15 - 30 phút sau khi gọi.' },
    { title: 'Báo Giá Công Khai', desc: 'Kiểm tra đúng bệnh, báo giá minh bạch trước khi tiến hành sửa chữa.' },
    { title: 'Linh Kiện Chính Hãng', desc: '100% phụ tùng thay thế nguồn gốc rõ ràng từ Daikin, Panasonic, LG...' },
    { title: 'Bảo Hành Dài Hạn', desc: 'Cam kết bảo hành từ 6 đến 24 tháng cho mọi dịch vụ và sản phẩm.' }
  ]
};
