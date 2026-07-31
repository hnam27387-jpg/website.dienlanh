export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'may-lanh' | 'tu-lanh' | 'may-giat' | 'tu-dong';
  categoryLabel: string;
  brand: string;
  price: number;
  originalPrice: number;
  condition: 'Mới 100%' | 'Lướt 99% (Bảo hành 12-24T)';
  inverter: boolean;
  powerRating?: string;
  capacity?: string;
  image: string;
  shortDesc: string;
  highlights: string[];
  warranty: string;
  giftInfo?: string;
  specs: ProductSpec[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'ml-01',
    name: 'Máy lạnh Daikin Inverter 1.5 HP FTKF35XVMV',
    category: 'may-lanh',
    categoryLabel: 'Máy Lạnh',
    brand: 'Daikin',
    price: 11490000,
    originalPrice: 13200000,
    condition: 'Mới 100%',
    inverter: true,
    powerRating: '1.5 HP',
    capacity: '11,900 BTU',
    image: 'https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'Làm lạnh siêu nhanh Coanda, lọc khí Streamer độc quyền loại bỏ vi khuẩn, tiết kiệm điện vượt trội.',
    highlights: [
      'Công nghệ Inverter tiết kiệm điện đến 60%',
      'Luồng gió Coanda không thổi trực tiếp vào người',
      'Phin lọc Enzyme Blue tích hợp PM2.5 khử mùi',
      'Dàn tản nhiệt microchannel chống ăn mòn cao'
    ],
    warranty: '2 năm máy - 5 năm máy nén chính hãng',
    giftInfo: 'Tặng công lắp đặt 250k + 3m ống đồng cao cấp',
    specs: [
      { label: 'Công suất làm lạnh', value: '1.5 HP - 11.900 BTU' },
      { label: 'Công nghệ tiết kiệm điện', value: 'Inverter + Mắt thần thông minh' },
      { label: 'Loại Gas', value: 'R32 (Thân thiện môi trường)' },
      { label: 'Mức tiêu thụ điện', value: '1.2 kW/h (Đạt nhãn năng lượng 5 sao)' },
      { label: 'Tính năng lọc khí', value: 'Phin lọc PM2.5 & Streamer khử khuẩn' },
      { label: 'Phạm vi làm lạnh hiệu quả', value: 'Từ 15 - 20 m² (từ 45 - 60 m³)' },
      { label: 'Chất liệu dàn tản nhiệt', value: 'Ống dẫn bằng đồng - Lá tản nhiệt nhôm' },
      { label: 'Kích thước dàn lạnh', value: 'Dài 77 cm - Cao 28.5 cm - Dày 22.3 cm (8 kg)' },
      { label: 'Kích thước dàn nóng', value: 'Dài 65.8 cm - Cao 55 cm - Dày 27.5 cm (22 kg)' },
      { label: 'Xuất xứ', value: 'Việt Nam (Công nghệ Nhật Bản)' }
    ]
  },
  {
    id: 'ml-02',
    name: 'Máy lạnh Panasonic Inverter 1 HP CU/CS-PU9AKH-8',
    category: 'may-lanh',
    categoryLabel: 'Máy Lạnh',
    brand: 'Panasonic',
    price: 9890000,
    originalPrice: 11100000,
    condition: 'Mới 100%',
    inverter: true,
    powerRating: '1.0 HP',
    capacity: '9,040 BTU',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'Công nghệ nanoe-G lọc bụi mịn PM2.5, chế độ iAUTO-X làm lạnh nhanh 25%, vận hành cực êm.',
    highlights: [
      'Lọc sạch 99% bụi mịn PM2.5 nhờ nanoe-G',
      'Cánh đảo gió Aerowings đưa luồng khí lạnh xa hơn',
      'Chế độ Eco tích hợp AI cân bằng tiết kiệm điện',
      'Dàn nóng phủ sơn chống ăn mòn Blue Fin'
    ],
    warranty: '1 năm tổng thể - 7 năm máy nén',
    giftInfo: 'Tặng e-voucher vệ sinh máy lạnh trị giá 150.000đ',
    specs: [
      { label: 'Công suất làm lạnh', value: '1.0 HP - 9.040 BTU' },
      { label: 'Công nghệ tiết kiệm điện', value: 'Inverter + AI ECO' },
      { label: 'Loại Gas', value: 'R32' },
      { label: 'Mức tiêu thụ điện', value: '0.8 kW/h' },
      { label: 'Tính năng lọc khí', value: 'Lọc bụi mịn nanoe-G' },
      { label: 'Phạm vi làm lạnh', value: 'Dưới 15 m² (dưới 45 m³)' },
      { label: 'Độ ồn dàn lạnh', value: 'Chỉ 21 dB (Siêu êm cho phòng ngủ)' },
      { label: 'Xuất xứ', value: 'Malaysia' }
    ]
  },
  {
    id: 'tl-01',
    name: 'Tủ lạnh Panasonic Inverter 325 Lít NR-BV361WGKV',
    category: 'tu-lanh',
    categoryLabel: 'Tủ Lạnh',
    brand: 'Panasonic',
    price: 13990000,
    originalPrice: 16500000,
    condition: 'Mới 100%',
    inverter: true,
    capacity: '325 Lít',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'Ngăn cấp đông mềm Prime Fresh -3°C chuẩn Nhật, diệt khuẩn 99.99% Nanoe X, khay lấy nước ngoài tiện lợi.',
    highlights: [
      'Ngăn đông mềm Prime Fresh bảo quản thực phẩm 7 ngày không cần rã đông',
      'Công nghệ diệt khuẩn & khử mùi Nanoe X tiên tiến',
      'Khay lấy nước bên ngoài kháng khuẩn chống bụi',
      'Cảm biến Econavi tối ưu nhiệt độ theo thói quen sử dụng'
    ],
    warranty: '24 tháng tại nhà',
    giftInfo: 'Tặng bộ hộp thủy tinh cao cấp Lock&Lock 5 món',
    specs: [
      { label: 'Dung tích tổng / Sử dụng', value: '325 Lít (Ngăn đá 97L - Ngăn lạnh 228L)' },
      { label: 'Công nghệ Inverter', value: 'Inverter + Cảm biến Econavi 4 điểm' },
      { label: 'Công nghệ làm lạnh', value: 'Làm lạnh Panorama đa chiều' },
      { label: 'Ngăn đặc biệt', value: 'Cấp đông mềm Prime Fresh+ (-3°C)' },
      { label: 'Khử mùi kháng khuẩn', value: 'Công nghệ Nanoe-X diệt khuẩn 99.99%' },
      { label: 'Kiểu tủ', value: 'Ngăn đá dưới, 2 cửa tráng kính sang trọng' },
      { label: 'Kích thước', value: 'Cao 178 cm - Rộng 60.1 cm - Sâu 65.6 cm (67 kg)' },
      { label: 'Xuất xứ', value: 'Việt Nam' }
    ]
  },
  {
    id: 'tl-02',
    name: 'Tủ lạnh Samsung Inverter 488 Lít Side by Side RF48A4010B4/SV',
    category: 'tu-lanh',
    categoryLabel: 'Tủ Lạnh',
    brand: 'Samsung',
    price: 17490000,
    originalPrice: 20900000,
    condition: 'Mới 100%',
    inverter: true,
    capacity: '488 Lít',
    image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'Thiết kế 4 cửa thép đen nhám hiện đại, 2 dàn lạnh độc lập Twin Cooling Plus không lẫn mùi.',
    highlights: [
      '2 dàn lạnh độc lập giữ ẩm gấp 2 lần, chống lẫn mùi',
      'Lấy nước ngoài cực kỳ tiện lợi không cần mở tủ',
      'Bảng điều khiển cảm ứng bên ngoài sang trọng',
      'Công nghệ Digital Inverter vận hành bền bỉ êm ái'
    ],
    warranty: '2 năm tủ - 20 năm máy nén',
    giftInfo: 'Miễn phí vận chuyển nội thành & lắp đặt',
    specs: [
      { label: 'Dung tích', value: '488 Lít (Ngăn đá 159L - Ngăn lạnh 329L)' },
      { label: 'Số cửa', value: '4 cửa Multidoor' },
      { label: 'Công nghệ làm lạnh', value: '2 dàn lạnh độc lập Twin Cooling Plus' },
      { label: 'Chất liệu cửa tủ', value: 'Thép không gỉ sơn tĩnh điện đen nhám' },
      { label: 'Tiện ích', value: 'Lấy nước bên ngoài, làm đá nhanh Power Freeze' },
      { label: 'Kích thước', value: 'Cao 179.3 cm - Rộng 83.3 cm - Sâu 74 cm (99 kg)' },
      { label: 'Xuất xứ', value: 'Trung Quốc' }
    ]
  },
  {
    id: 'mg-01',
    name: 'Máy giặt LG Inverter 10 kg FV1410S4B',
    category: 'may-giat',
    categoryLabel: 'Máy Giặt',
    brand: 'LG',
    price: 9290000,
    originalPrice: 11800000,
    condition: 'Mới 100%',
    inverter: true,
    capacity: '10 kg',
    image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'Công nghệ AI DD cảm biến độ mềm sợi vải, giặt hơi nước Steam diệt khuẩn 99.9%, động cơ truyền động trực tiếp.',
    highlights: [
      'Động cơ truyền động trực tiếp Intello DD bảo vệ sợi vải 18%',
      'Giặt hơi nước Steam diệt khuẩn, giảm nhăn quần áo',
      'Giặt nhanh TurboWash 59 phút sạch tinh tươm',
      'Cửa kính cường lực tràn viền cực kỳ sang trọng'
    ],
    warranty: '2 năm toàn bộ - 10 năm động cơ',
    giftInfo: 'Tặng 1 chai nước giặt OMO Matic 3.8kg',
    specs: [
      { label: 'Khối lượng giặt', value: '10 kg (Phù hợp gia đình 5 - 7 người)' },
      { label: 'Kiểu máy giặt', value: 'Lồng ngang cửa trước' },
      { label: 'Động cơ', value: 'Truyền động trực tiếp DD + AI Inverter' },
      { label: 'Tốc độ vắt tối đa', value: '1400 vòng/phút' },
      { label: 'Công nghệ giặt', value: 'AI DD, Giặt hơi nước Steam, TurboWash' },
      { label: 'Kết nối thông minh', value: 'Ứng dụng LG ThinQ qua Wifi' },
      { label: 'Kích thước', value: 'Cao 85 cm - Rộng 60 cm - Sâu 56.5 cm (70 kg)' },
      { label: 'Xuất xứ', value: 'Việt Nam' }
    ]
  },
  {
    id: 'mg-02',
    name: 'Máy giặt Toshiba Inverter 9 kg TW-BL100A6V(SS)',
    category: 'may-giat',
    categoryLabel: 'Máy Giặt',
    brand: 'Toshiba',
    price: 7490000,
    originalPrice: 8900000,
    condition: 'Mới 100%',
    inverter: true,
    capacity: '9 kg',
    image: 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'Công nghệ siêu sóng giặt GreatWaves đánh bay vết bẩn cứng đầu, Origin Inverter cực tiết kiệm điện nước.',
    highlights: [
      'Công nghệ GreatWaves tạo sóng nước mạnh mẽ đánh tan bẩn',
      'Động cơ Origin Inverter vận hành êm ái, bền bỉ',
      'Chế độ giặt nước nóng diệt vi khuẩn và dị ứng',
      'Tính năng tự vệ sinh lồng giặt Drum Clean'
    ],
    warranty: '2 năm tại nhà',
    giftInfo: 'Tặng gói phụ kiện chân đế máy giặt inox cao cấp',
    specs: [
      { label: 'Khối lượng giặt', value: '9 kg' },
      { label: 'Loại lồng giặt', value: 'Lồng ngang' },
      { label: 'Động cơ', value: 'Origin Inverter (Curoa)' },
      { label: 'Tốc độ vắt', value: '1200 vòng/phút' },
      { label: 'Chương trình giặt', value: '16 chương trình đa dạng' },
      { label: 'Kích thước', value: 'Cao 85 cm - Rộng 59.5 cm - Sâu 61.5 cm' },
      { label: 'Xuất xứ', value: 'Trung Quốc' }
    ]
  },
  {
    id: 'td-01',
    name: 'Tủ đông Sanaky Inverter 280 Lít VH-3699A3',
    category: 'tu-dong',
    categoryLabel: 'Tủ Đông / Tủ Mát',
    brand: 'Sanaky',
    price: 7890000,
    originalPrice: 8990000,
    condition: 'Mới 100%',
    inverter: true,
    capacity: '280 Lít',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'Dàn lạnh bằng đồng nguyên chất làm lạnh nhanh sâu, công nghệ Smart Inverter tiết kiệm 50% điện năng.',
    highlights: [
      'Dàn lạnh ống đồng làm lạnh cực nhanh và giữ nhiệt lâu',
      'Thiết kế 1 ngăn đông 2 cánh mở tiện lợi tránh thất thoát nhiệt',
      'Lòng tủ bằng nhôm sơn tĩnh điện kháng khuẩn dễ vệ sinh',
      'Có khóa an toàn & bánh xe di chuyển chịu lực'
    ],
    warranty: '24 tháng chính hãng Sanaky',
    giftInfo: 'Tặng rổ chứa thực phẩm + Miễn phí vận chuyển',
    specs: [
      { label: 'Dung tích thực', value: '280 Lít (Dung tích tổng 360L)' },
      { label: 'Loại tủ', value: '1 ngăn đông, 2 nắp dỡ' },
      { label: 'Chất liệu dàn lạnh', value: 'Đồng 100% nguyên chất' },
      { label: 'Nhiệt độ ngăn đông', value: '≤ -18°C' },
      { label: 'Công nghệ tiết kiệm điện', value: 'Smart Inverter' },
      { label: 'Môi chất làm lạnh', value: 'Gas R600a tiết kiệm điện' },
      { label: 'Kích thước', value: 'Dài 121.5 cm - Rộng 62 cm - Cao 84.5 cm (43 kg)' },
      { label: 'Xuất xứ', value: 'Việt Nam' }
    ]
  },
  {
    id: 'ml-luot-01',
    name: 'Máy lạnh Daikin Inverter 1 HP (Thanh lý lướt 98% - Zin nguyên bản)',
    category: 'may-lanh',
    categoryLabel: 'Máy Lạnh',
    brand: 'Daikin',
    price: 5200000,
    originalPrice: 9800000,
    condition: 'Lướt 99% (Bảo hành 12-24T)',
    inverter: true,
    powerRating: '1.0 HP',
    capacity: '9,000 BTU',
    image: 'https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?auto=format&fit=crop&w=800&q=80',
    shortDesc: 'Máy lạnh lướt nguyên zin 100%, chưa qua sửa chữa, block nén cực khỏe, bao thợ kiểm tra thoải mái.',
    highlights: [
      'Máy lướt chung cư đẹp 98%, block máy nén zin 100%',
      'Tiết kiệm điện Inverter vận hành siêu êm',
      'Được Điện Lạnh Hữu Tín kiểm định & vệ sinh tiệt trùng',
      'Bảo hành uy tín 12 tháng tận nhà như máy mới'
    ],
    warranty: '12 tháng tận nhà bởi Điện Lạnh Hữu Tín',
    giftInfo: 'Bao công lắp đặt + 3m ống đồng + Bảo trì miễn phí 1 năm',
    specs: [
      { label: 'Tình trạng máy', value: 'Lướt 98%, nguyên bản chưa qua sửa chữa' },
      { label: 'Công suất', value: '1.0 HP (Phòng dưới 15 m²)' },
      { label: 'Công nghệ', value: 'Inverter tiết kiệm điện' },
      { label: 'Dàn nóng / lạnh', value: 'Ống đồng nguyên bản, lá nhôm sạch đẹp' },
      { label: 'Bảo hành', value: '12 tháng 1 đổi 1 trong 30 ngày nếu lỗi kĩ thuật' }
    ]
  }
];
