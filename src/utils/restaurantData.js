// Mock data cho restaurants tại Đà Nẵng - Đa dạng số lượng và thông tin
export const daNangRestaurants = {
  // PHỞ - Món phổ biến nhất, nhiều quán (7 quán)
  'pho': [
    { id: 1, name: 'Phở Hòa', address: '210 Trần Phú, Phước Ninh, Hải Châu, Đà Nẵng', rating: 4.6, distance: '0.8 km', lat: 16.0544, lng: 108.2022, phone: '0236 3891 234', priceRange: '30.000 - 50.000đ', openTime: '06:00 - 22:00' },
    { id: 2, name: 'Phở Bò Sông Hàn', address: '45 Bạch Đằng, Hải Châu, Đà Nẵng', rating: 4.5, distance: '1.2 km', lat: 16.0697, lng: 108.2258, phone: '0236 3822 456', priceRange: '35.000 - 60.000đ', openTime: '05:30 - 23:00' },
    { id: 3, name: 'Phở Gia Truyền', address: '89 Nguyễn Chí Thanh, Hải Châu, Đà Nẵng', rating: 4.7, distance: '1.5 km', lat: 16.0678, lng: 108.2134, phone: '0236 3765 789', priceRange: '40.000 - 70.000đ', openTime: '06:00 - 21:30' },
    { id: 4, name: 'Phở 24h Đà Nẵng', address: '156 Lê Duẩn, Thạch Thang, Hải Châu, Đà Nẵng', rating: 4.4, distance: '2.1 km', lat: 16.0598, lng: 108.2189, phone: '0236 3654 321', priceRange: '30.000 - 55.000đ', openTime: '24/24' },
    { id: 5, name: 'Phở Lệ', address: '123 Núi Thành, Hải Châu, Đà Nẵng', rating: 4.8, distance: '0.9 km', lat: 16.0612, lng: 108.2098, phone: '0905 111 222', priceRange: '45.000 - 80.000đ', openTime: '06:30 - 22:00' },
    { id: 6, name: 'Phở Bắc Hà Nội', address: '67 Phan Châu Trinh, Hải Châu, Đà Nẵng', rating: 4.3, distance: '1.8 km', lat: 16.0689, lng: 108.2178, phone: '0236 3777 999', priceRange: '35.000 - 65.000đ', openTime: '06:00 - 22:30' },
    { id: 7, name: 'Phở Tàu Bay', address: '234 Hoàng Diệu, Hải Châu, Đà Nẵng', rating: 4.5, distance: '2.3 km', lat: 16.0523, lng: 108.2145, phone: '0236 3888 777', priceRange: '30.000 - 50.000đ', openTime: '05:00 - 23:00' },
  ],
  
  // BÁNH MÌ - Rất phổ biến (6 quán)
  'banh-mi': [
    { id: 1, name: 'Bánh Mì Phượng', address: '2A Hồ Xuân Hương, Phước Mỹ, Sơn Trà, Đà Nẵng', rating: 4.8, distance: '0.5 km', lat: 16.0583, lng: 108.2380, phone: '0905 123 456', priceRange: '15.000 - 30.000đ', openTime: '06:00 - 21:00' },
    { id: 2, name: 'Bánh Mì Madame Khánh', address: '62 Trần Quốc Toản, Hải Châu, Đà Nẵng', rating: 4.7, distance: '1.1 km', lat: 16.0679, lng: 108.2145, phone: '0236 3899 876', priceRange: '18.000 - 35.000đ', openTime: '06:30 - 22:00' },
    { id: 3, name: 'Bánh Mì Bà Lan', address: '238 Hoàng Diệu, Phước Ninh, Hải Châu, Đà Nẵng', rating: 4.6, distance: '1.4 km', lat: 16.0512, lng: 108.2098, phone: '0905 234 567', priceRange: '12.000 - 25.000đ', openTime: '05:30 - 20:00' },
    { id: 4, name: 'Bánh Mì Cô Hương', address: '150 Nguyễn Văn Linh, Nam Dương, Hải Châu, Đà Nẵng', rating: 4.5, distance: '1.8 km', lat: 16.0445, lng: 108.2267, phone: '0236 3777 888', priceRange: '15.000 - 28.000đ', openTime: '06:00 - 21:30' },
    { id: 5, name: 'Bánh Mì Xíu Mại', address: '45 Lê Duẩn, Hải Châu, Đà Nẵng', rating: 4.4, distance: '2.0 km', lat: 16.0598, lng: 108.2189, phone: '0905 345 678', priceRange: '20.000 - 35.000đ', openTime: '07:00 - 22:00' },
    { id: 6, name: 'Bánh Mì Que', address: '178 Phan Châu Trinh, Hải Châu, Đà Nẵng', rating: 4.3, distance: '1.6 km', lat: 16.0701, lng: 108.2201, phone: '0236 3666 555', priceRange: '10.000 - 22.000đ', openTime: '06:00 - 20:30' },
  ],
  
  // BÚN BÒ HUẾ - Món đặc sản miền Trung (5 quán)
  'bun-bo-hue': [
    { id: 1, name: 'Bún Bò Huế Bà Dung', address: '85 Lý Thái Tổ, Hải Châu, Đà Nẵng', rating: 4.7, distance: '0.9 km', lat: 16.0721, lng: 108.2234, phone: '0236 3811 222', priceRange: '35.000 - 55.000đ', openTime: '06:00 - 21:00' },
    { id: 2, name: 'Bún Bò Huế Mỹ Hải', address: '123 Hùng Vương, Thạc Gián, Thanh Khê, Đà Nẵng', rating: 4.6, distance: '2.3 km', lat: 16.0738, lng: 108.1978, phone: '0236 3652 333', priceRange: '30.000 - 50.000đ', openTime: '06:30 - 22:00' },
    { id: 3, name: 'Bún Bò Huế 3 Tòa', address: '45 Đống Đa, Thạch Thang, Hải Châu, Đà Nẵng', rating: 4.5, distance: '1.7 km', lat: 16.0589, lng: 108.2156, phone: '0905 345 678', priceRange: '35.000 - 60.000đ', openTime: '07:00 - 21:30' },
    { id: 4, name: 'Bún Bò Huế Cô Hoa', address: '67 Ông Ích Khiêm, Hải Châu, Đà Nẵng', rating: 4.4, distance: '2.0 km', lat: 16.0523, lng: 108.2301, phone: '0236 3788 999', priceRange: '28.000 - 48.000đ', openTime: '06:00 - 20:00' },
    { id: 5, name: 'Bún Bò Huế Đông Ba', address: '234 Trần Phú, Hải Châu, Đà Nẵng', rating: 4.8, distance: '1.2 km', lat: 16.0556, lng: 108.2089, phone: '0236 3777 666', priceRange: '40.000 - 70.000đ', openTime: '06:00 - 22:00' },
  ],
  
  // BÚN ĐẬU MẮM TÔM - Ít phổ biến hơn (3 quán)
  'bun-dau-mam-tom': [
    { id: 1, name: 'Bún Đậu Hà Nội', address: '34 Phan Châu Trinh, Hải Châu, Đà Nẵng', rating: 4.5, distance: '1.0 km', lat: 16.0689, lng: 108.2198, phone: '0236 3823 456', priceRange: '30.000 - 60.000đ', openTime: '10:00 - 21:00' },
    { id: 2, name: 'Bún Đậu Mắm Tôm Ngon', address: '178 Điện Biên Phủ, Chính Gián, Thanh Khê, Đà Nẵng', rating: 4.4, distance: '2.5 km', lat: 16.0701, lng: 108.1889, phone: '0905 456 789', priceRange: '35.000 - 65.000đ', openTime: '10:30 - 21:30' },
    { id: 3, name: 'Bún Đậu Bà Liên', address: '56 Lê Đình Lý, Hải Châu, Đà Nẵng', rating: 4.6, distance: '1.3 km', lat: 16.0634, lng: 108.2178, phone: '0236 3855 444', priceRange: '32.000 - 58.000đ', openTime: '11:00 - 22:00' },
  ],
  
  // BÚN THỊT NƯỚNG - Khá phổ biến (5 quán)
  'bun-thit-nuong': [
    { id: 1, name: 'Bún Thịt Nướng Thanh Vân', address: '152 Phan Châu Trinh, Hải Châu, Đà Nẵng', rating: 4.7, distance: '0.7 km', lat: 16.0701, lng: 108.2212, phone: '0236 3899 555', priceRange: '30.000 - 50.000đ', openTime: '10:00 - 21:00' },
    { id: 2, name: 'Bún Thịt Nướng Cô Ba', address: '78 Lê Duẩn, Hải Châu, Đà Nẵng', rating: 4.5, distance: '1.6 km', lat: 16.0612, lng: 108.2201, phone: '0905 567 890', priceRange: '28.000 - 45.000đ', openTime: '09:30 - 20:30' },
    { id: 3, name: 'Bún Thịt Nướng Sài Gòn', address: '234 Trần Phú, Phước Ninh, Hải Châu, Đà Nẵng', rating: 4.6, distance: '1.9 km', lat: 16.0534, lng: 108.2045, phone: '0236 3766 777', priceRange: '35.000 - 55.000đ', openTime: '10:00 - 22:00' },
    { id: 4, name: 'Bún Thịt Nướng Kim Anh', address: '45 Lý Thường Kiệt, Thanh Khê, Đà Nẵng', rating: 4.4, distance: '2.4 km', lat: 16.0656, lng: 108.1956, phone: '0236 3688 888', priceRange: '25.000 - 45.000đ', openTime: '09:00 - 21:00' },
    { id: 5, name: 'Bún Nem Nướng Ninh Hòa', address: '89 Hoàng Diệu, Hải Châu, Đà Nẵng', rating: 4.8, distance: '1.1 km', lat: 16.0489, lng: 108.2123, phone: '0905 678 901', priceRange: '40.000 - 70.000đ', openTime: '10:00 - 21:30' },
  ],
  
  // CAO LẦU - Đặc sản Hội An, ít quán (4 quán)
  'cao-lau': [
    { id: 1, name: 'Cao Lầu Hội An', address: '12 Nguyễn Văn Linh, Hải Châu, Đà Nẵng', rating: 4.8, distance: '1.2 km', lat: 16.0478, lng: 108.2289, phone: '0236 3811 999', priceRange: '35.000 - 50.000đ', openTime: '08:00 - 20:00' },
    { id: 2, name: 'Cao Lầu Bà Bé', address: '89 Hoàng Diệu, Hải Châu, Đà Nẵng', rating: 4.6, distance: '1.5 km', lat: 16.0501, lng: 108.2112, phone: '0905 678 901', priceRange: '30.000 - 45.000đ', openTime: '07:30 - 21:00' },
    { id: 3, name: 'Cao Lầu Truyền Thống', address: '167 Trần Phú, Thạch Thang, Hải Châu, Đà Nẵng', rating: 4.5, distance: '2.2 km', lat: 16.0567, lng: 108.2078, phone: '0236 3777 666', priceRange: '32.000 - 48.000đ', openTime: '08:00 - 21:00' },
    { id: 4, name: 'Cao Lầu Phố Cổ', address: '234 Hùng Vương, Thanh Khê, Đà Nẵng', rating: 4.7, distance: '2.8 km', lat: 16.0745, lng: 108.1967, phone: '0236 3655 123', priceRange: '38.000 - 55.000đ', openTime: '07:00 - 20:30' },
  ],
  
  // CƠM TẤM - Rất phổ biến (6 quán)
  'com-tam': [
    { id: 1, name: 'Cơm Tấm Phúc Lộc Thọ', address: '78 Lê Đình Lý, Hải Châu, Đà Nẵng', rating: 4.6, distance: '0.6 km', lat: 16.0645, lng: 108.2189, phone: '0236 3822 777', priceRange: '30.000 - 55.000đ', openTime: '06:00 - 22:00' },
    { id: 2, name: 'Cơm Tấm Sài Gòn', address: '156 Trần Phú, Hải Châu, Đà Nẵng', rating: 4.5, distance: '1.4 km', lat: 16.0556, lng: 108.2067, phone: '0905 789 012', priceRange: '25.000 - 50.000đ', openTime: '06:00 - 21:30' },
    { id: 3, name: 'Cơm Tấm Bà Bảy', address: '234 Điện Biên Phủ, Thanh Khê, Đà Nẵng', rating: 4.7, distance: '2.1 km', lat: 16.0689, lng: 108.1878, phone: '0236 3766 444', priceRange: '35.000 - 65.000đ', openTime: '06:30 - 22:30' },
    { id: 4, name: 'Cơm Tấm Mộc', address: '45 Nguyễn Chí Thanh, Hải Châu, Đà Nẵng', rating: 4.4, distance: '1.7 km', lat: 16.0667, lng: 108.2145, phone: '0236 3899 333', priceRange: '28.000 - 48.000đ', openTime: '07:00 - 21:00' },
    { id: 5, name: 'Cơm Tấm Sườn Nướng', address: '123 Phan Châu Trinh, Hải Châu, Đà Nẵng', rating: 4.8, distance: '0.9 km', lat: 16.0712, lng: 108.2178, phone: '0905 111 333', priceRange: '32.000 - 60.000đ', openTime: '06:00 - 22:00' },
    { id: 6, name: 'Cơm Tấm Ba Ghiền', address: '67 Lý Thái Tổ, Hải Châu, Đà Nẵng', rating: 4.5, distance: '1.3 km', lat: 16.0734, lng: 108.2234, phone: '0236 3888 666', priceRange: '30.000 - 55.000đ', openTime: '06:30 - 21:30' },
  ],
  
  // GỎI CUỐN - Ít quán chuyên (3 quán)
  'goi-cuon': [
    { id: 1, name: 'Gỏi Cuốn Tươi Ngon', address: '23 Bạch Đằng, Hải Châu, Đà Nẵng', rating: 4.5, distance: '0.9 km', lat: 16.0712, lng: 108.2267, phone: '0236 3811 444', priceRange: '5.000 - 10.000đ/cuốn', openTime: '09:00 - 21:00' },
    { id: 2, name: 'Gỏi Cuốn Phố Biển', address: '67 Võ Nguyên Giáp, Phước Mỹ, Sơn Trà, Đà Nẵng', rating: 4.6, distance: '3.5 km', lat: 16.0478, lng: 108.2512, phone: '0905 890 123', priceRange: '8.000 - 15.000đ/cuốn', openTime: '10:00 - 22:00' },
    { id: 3, name: 'Gỏi Cuốn Nhà Làm', address: '145 Phan Châu Trinh, Hải Châu, Đà Nẵng', rating: 4.4, distance: '1.3 km', lat: 16.0698, lng: 108.2201, phone: '0236 3788 555', priceRange: '6.000 - 12.000đ/cuốn', openTime: '08:30 - 20:30' },
  ],
  
  // HỦ TIẾU - Khá phổ biến (5 quán)
  'hu-tieu': [
    { id: 1, name: 'Hủ Tiếu Nam Vang', address: '56 Hoàng Diệu, Hải Châu, Đà Nẵng', rating: 4.6, distance: '1.1 km', lat: 16.0489, lng: 108.2123, phone: '0236 3799 888', priceRange: '30.000 - 50.000đ', openTime: '06:00 - 21:00' },
    { id: 2, name: 'Hủ Tiếu Mỹ Tho', address: '123 Lê Đình Lý, Hải Châu, Đà Nẵng', rating: 4.5, distance: '1.5 km', lat: 16.0656, lng: 108.2167, phone: '0905 901 234', priceRange: '28.000 - 48.000đ', openTime: '06:30 - 20:30' },
    { id: 3, name: 'Hủ Tiếu Bà Năm', address: '78 Trần Phú, Hải Châu, Đà Nẵng', rating: 4.7, distance: '1.8 km', lat: 16.0578, lng: 108.2089, phone: '0236 3777 999', priceRange: '35.000 - 60.000đ', openTime: '06:00 - 22:00' },
    { id: 4, name: 'Hủ Tiếu Sài Gòn', address: '234 Điện Biên Phủ, Thanh Khê, Đà Nẵng', rating: 4.4, distance: '2.6 km', lat: 16.0712, lng: 108.1867, phone: '0236 3655 777', priceRange: '25.000 - 45.000đ', openTime: '06:00 - 21:00' },
    { id: 5, name: 'Hủ Tiếu Xương', address: '167 Nguyễn Chí Thanh, Hải Châu, Đà Nẵng', rating: 4.8, distance: '1.2 km', lat: 16.0678, lng: 108.2112, phone: '0905 222 444', priceRange: '40.000 - 70.000đ', openTime: '07:00 - 22:00' },
  ],
  
  // MÌ QUẢNG - Đặc sản Đà Nẵng, nhiều quán (7 quán)
  'mi-quang': [
    { id: 1, name: 'Mì Quảng Bà Mua', address: '3 Hải Phòng, Thạch Thang, Hải Châu, Đà Nẵng', rating: 4.8, distance: '0.4 km', lat: 16.0601, lng: 108.2134, phone: '0236 3826 789', priceRange: '25.000 - 40.000đ', openTime: '06:00 - 20:00' },
    { id: 2, name: 'Mì Quảng 1A', address: '1A Hải Phòng, Thạch Thang, Hải Châu, Đà Nẵng', rating: 4.7, distance: '0.5 km', lat: 16.0598, lng: 108.2129, phone: '0236 3821 888', priceRange: '20.000 - 35.000đ', openTime: '06:00 - 21:00' },
    { id: 3, name: 'Mì Quảng Ếch', address: '67 Lê Đình Lý, Hải Châu, Đà Nẵng', rating: 4.6, distance: '1.2 km', lat: 16.0641, lng: 108.2176, phone: '0905 012 345', priceRange: '30.000 - 50.000đ', openTime: '06:30 - 21:30' },
    { id: 4, name: 'Mì Quảng Tôm Thịt', address: '156 Nguyễn Chí Thanh, Hải Châu, Đà Nẵng', rating: 4.5, distance: '1.9 km', lat: 16.0672, lng: 108.2112, phone: '0236 3766 555', priceRange: '28.000 - 45.000đ', openTime: '07:00 - 20:30' },
    { id: 5, name: 'Mì Quảng Bà Vị', address: '234 Trần Phú, Hải Châu, Đà Nẵng', rating: 4.9, distance: '0.7 km', lat: 16.0556, lng: 108.2045, phone: '0236 3888 999', priceRange: '30.000 - 55.000đ', openTime: '06:00 - 21:00' },
    { id: 6, name: 'Mì Quảng Cá Lóc', address: '45 Phan Châu Trinh, Hải Châu, Đà Nẵng', rating: 4.4, distance: '1.5 km', lat: 16.0689, lng: 108.2189, phone: '0905 333 555', priceRange: '35.000 - 60.000đ', openTime: '07:00 - 21:00' },
    { id: 7, name: 'Mì Quảng Bà Hương', address: '89 Lý Thái Tổ, Hải Châu, Đà Nẵng', rating: 4.6, distance: '1.1 km', lat: 16.0723, lng: 108.2245, phone: '0236 3777 888', priceRange: '25.000 - 42.000đ', openTime: '06:00 - 20:00' },
  ],
  
  // BÁNH XÈO - Ít quán chuyên (4 quán)
  'banh-xeo': [
    { id: 1, name: 'Bánh Xèo Bà Dưỡng', address: '280/23 Hoàng Diệu, Hải Châu, Đà Nẵng', rating: 4.7, distance: '1.3 km', lat: 16.0523, lng: 108.2087, phone: '0236 3811 555', priceRange: '30.000 - 50.000đ', openTime: '10:00 - 21:00' },
    { id: 2, name: 'Bánh Xèo Cô Nhuận', address: '45 Trần Quốc Toản, Hải Châu, Đà Nẵng', rating: 4.6, distance: '1.6 km', lat: 16.0678, lng: 108.2156, phone: '0905 123 678', priceRange: '25.000 - 45.000đ', openTime: '09:30 - 20:30' },
    { id: 3, name: 'Bánh Xèo Miền Trung', address: '123 Ông Ích Khiêm, Hải Châu, Đà Nẵng', rating: 4.5, distance: '2.0 km', lat: 16.0534, lng: 108.2289, phone: '0236 3788 777', priceRange: '28.000 - 48.000đ', openTime: '10:00 - 21:30' },
    { id: 4, name: 'Bánh Xèo Nhà Làm', address: '89 Núi Thành, Hải Châu, Đà Nẵng', rating: 4.4, distance: '2.8 km', lat: 16.0467, lng: 108.1978, phone: '0236 3655 888', priceRange: '22.000 - 40.000đ', openTime: '09:00 - 20:00' },
  ],
  
  // DEFAULT - Nhà hàng tổng hợp (5 quán)
  'default': [
    { id: 1, name: 'Nhà Hàng Hải Sản Biển Đông', address: '220 Trần Phú, Hải Châu, Đà Nẵng', rating: 4.6, distance: '1.0 km', lat: 16.0545, lng: 108.2034, phone: '0236 3891 000', priceRange: '100.000 - 500.000đ', openTime: '10:00 - 22:00' },
    { id: 2, name: 'Quán Ăn Truyền Thống Đà Nẵng', address: '67 Bạch Đằng, Hải Châu, Đà Nẵng', rating: 4.5, distance: '1.4 km', lat: 16.0723, lng: 108.2278, phone: '0236 3822 111', priceRange: '50.000 - 200.000đ', openTime: '09:00 - 21:00' },
    { id: 3, name: 'Món Ngon Phố Biển', address: '145 Võ Nguyên Giáp, Sơn Trà, Đà Nẵng', rating: 4.7, distance: '3.2 km', lat: 16.0489, lng: 108.2489, phone: '0905 234 789', priceRange: '80.000 - 300.000đ', openTime: '10:00 - 23:00' },
    { id: 4, name: 'Ẩm Thực Miền Trung', address: '78 Lý Thái Tổ, Hải Châu, Đà Nẵng', rating: 4.4, distance: '1.7 km', lat: 16.0734, lng: 108.2245, phone: '0236 3811 222', priceRange: '60.000 - 250.000đ', openTime: '09:00 - 22:00' },
    { id: 5, name: 'Nhà Hàng Món Việt', address: '234 Nguyễn Văn Linh, Hải Châu, Đà Nẵng', rating: 4.8, distance: '0.8 km', lat: 16.0478, lng: 108.2298, phone: '0236 3999 777', priceRange: '70.000 - 350.000đ', openTime: '10:00 - 22:30' },
  ]
};

// Lấy danh sách nhà hàng theo món ăn
export const getRestaurantsByDish = async (dishId) => {
  // Mô phỏng API call
  return new Promise((resolve) => {
    setTimeout(() => {
      const restaurants = daNangRestaurants[dishId] || daNangRestaurants['default'];
      resolve(restaurants);
    }, 500);
  });
};

export default {
  getRestaurantsByDish,
  daNangRestaurants
};
