export const clinic = {
  name: 'Phòng khám Hada',
  slogan: 'Nụ cười khỏe đẹp, trọn niềm tin',
  address: '123 Đường XYZ, Hải Phòng',
  hotline: '0123 456 789',
  hotlineRaw: '0123456789',
  hours: '8h – 20h, T2 – CN',
  zalo: 'https://zalo.me/0123456789',
  facebook: '#',
  instagram: '#',
}

// Video nền Hero. Đang dùng video nha khoa miễn phí từ Pexels (royalty-free).
// Muốn thay video riêng: thả file vào /public rồi đổi heroVideo thành '/ten-file.mp4'.
// heroVideoSd là bản nhẹ hơn cho mạng chậm; heroPoster hiển thị trong lúc video tải.
export const media = {
  heroVideo: 'https://videos.pexels.com/video-files/4490546/4490546-hd_1920_1080_25fps.mp4',
  heroVideoSd: 'https://videos.pexels.com/video-files/4490546/4490546-sd_960_540_25fps.mp4',
  heroPoster:
    'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1600&q=80',
}

// Cổng đăng nhập theo vai trò (mở khi bấm vào logo góc trái).
export const portalRoles = [
  { label: 'Admin', icon: 'shield', href: 'http://localhost:3000/admin' },
  { label: 'Bác sĩ', icon: 'doctor', href: 'http://localhost:3000/doctor/patients' },
  { label: 'Điều dưỡng', icon: 'whitening', href: 'http://localhost:3000/nurse' },
  { label: 'Dược sĩ', icon: 'root', href: 'http://localhost:3000/pharmacist' },
]

export const navLinks = [
  { id: 'dich-vu', label: 'Dịch vụ' },
  { id: 'bang-gia', label: 'Bảng giá' },
  { id: 'bac-si', label: 'Bác sĩ' },
  { id: 'danh-gia', label: 'Đánh giá' },
  { id: 'lien-he', label: 'Liên hệ' },
]

export const stats = [
  { to: 10000, suffix: '+', label: 'Khách hàng tin tưởng' },
  { to: 15, suffix: ' năm', label: 'Kinh nghiệm' },
  { to: 4.9, decimals: 1, suffix: '★', label: 'Đánh giá hài lòng' },
]

export const services = [
  {
    icon: 'braces',
    name: 'Niềng răng',
    desc: 'Chỉnh nha thẩm mỹ với mắc cài và khay trong suốt, sắp xếp răng đều đẹp.',
  },
  {
    icon: 'implant',
    name: 'Cấy ghép Implant',
    desc: 'Phục hồi răng đã mất bền vững, ăn nhai chắc chắn như răng thật.',
  },
  {
    icon: 'crown',
    name: 'Bọc răng sứ',
    desc: 'Răng sứ thẩm mỹ cao cấp, khắc phục răng sứt mẻ, ố vàng, thưa hở.',
  },
  {
    icon: 'whitening',
    name: 'Tẩy trắng răng',
    desc: 'Công nghệ tẩy trắng an toàn, trả lại hàm răng sáng bóng tự nhiên.',
  },
  {
    icon: 'wisdom',
    name: 'Nhổ răng khôn',
    desc: 'Nhổ răng khôn nhẹ nhàng, ít đau, hạn chế biến chứng tối đa.',
  },
  {
    icon: 'root',
    name: 'Điều trị tủy',
    desc: 'Điều trị tủy chính xác, bảo tồn răng thật, chấm dứt cơn đau nhức.',
  },
]

export const reasons = [
  {
    icon: 'doctor',
    title: 'Bác sĩ giàu kinh nghiệm',
    desc: 'Đội ngũ bác sĩ chuyên sâu, hơn 15 năm trong nghề, tận tâm với từng khách hàng.',
  },
  {
    icon: 'tech',
    title: 'Công nghệ hiện đại',
    desc: 'Trang thiết bị nhập khẩu, máy chụp 3D, công nghệ điều trị tiên tiến nhất.',
  },
  {
    icon: 'shield',
    title: 'Vô trùng tuyệt đối',
    desc: 'Quy trình vô trùng khép kín đạt chuẩn Bộ Y tế, dụng cụ tiệt trùng riêng biệt.',
  },
  {
    icon: 'price',
    title: 'Chi phí minh bạch',
    desc: 'Báo giá rõ ràng trước điều trị, không phát sinh, hỗ trợ trả góp linh hoạt.',
  },
]

export const pricing = [
  { service: 'Khám & tư vấn tổng quát', price: 'Miễn phí' },
  { service: 'Tẩy trắng răng', price: '1.500.000đ' },
  { service: 'Bọc răng sứ (mỗi răng)', price: 'từ 2.500.000đ' },
  { service: 'Niềng răng mắc cài', price: 'từ 25.000.000đ' },
  { service: 'Niềng răng khay trong suốt', price: 'từ 45.000.000đ' },
  { service: 'Cấy ghép Implant (mỗi trụ)', price: 'từ 15.000.000đ' },
  { service: 'Nhổ răng khôn', price: 'từ 1.000.000đ' },
  { service: 'Điều trị tủy', price: 'từ 800.000đ' },
]

const ph = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const gallery = [
  { src: ph('1629909613654-28e377c37b09'), alt: 'Không gian phòng khám hiện đại' },
  { src: ph('1609840114035-3c981b782dfe'), alt: 'Phòng điều trị tiêu chuẩn vô trùng' },
  { src: ph('1612277795421-9bc7706a4a34'), alt: 'Trang thiết bị nha khoa tiên tiến' },
  { src: ph('1598256989800-fe5f95da9787'), alt: 'Bác sĩ thăm khám cho khách hàng' },
  { src: ph('1631549916768-4119b2e5f926'), alt: 'Khu vực chăm sóc & tư vấn' },
]

export const doctors = [
  {
    name: 'BS. Nguyễn Văn An',
    role: 'Giám đốc chuyên môn · Chuyên khoa Implant',
    desc: '20 năm kinh nghiệm, tu nghiệp tại Hàn Quốc, hơn 5.000 ca Implant thành công.',
    img: 'https://i.pravatar.cc/300?img=12',
  },
  {
    name: 'BS. Trần Thị Bình',
    role: 'Chuyên khoa Chỉnh nha',
    desc: 'Chuyên gia niềng răng thẩm mỹ, chứng chỉ Invisalign quốc tế.',
    img: 'https://i.pravatar.cc/300?img=45',
  },
  {
    name: 'BS. Lê Minh Cường',
    role: 'Chuyên khoa Phục hình răng sứ',
    desc: 'Bàn tay vàng phục hình thẩm mỹ, mang lại nụ cười tự nhiên cho hàng nghìn khách hàng.',
    img: 'https://i.pravatar.cc/300?img=33',
  },
]

export const testimonials = [
  {
    name: 'Chị Phương Anh',
    rating: 5,
    img: 'https://i.pravatar.cc/100?img=47',
    content:
      'Mình niềng răng ở đây 1.5 năm, kết quả vượt mong đợi. Bác sĩ tư vấn rất tận tình, quy trình rõ ràng. Rất hài lòng!',
  },
  {
    name: 'Anh Hoàng Nam',
    rating: 5,
    img: 'https://i.pravatar.cc/100?img=15',
    content:
      'Cấy Implant không hề đau như mình lo. Phòng khám sạch sẽ, vô trùng kỹ, nhân viên thân thiện. Sẽ giới thiệu bạn bè.',
  },
  {
    name: 'Chị Thu Hà',
    rating: 5,
    img: 'https://i.pravatar.cc/100?img=32',
    content:
      'Bọc răng sứ xong tự tin hẳn khi cười. Giá cả minh bạch đúng như tư vấn, không phát sinh gì thêm. Cảm ơn nha khoa ABC!',
  },
]

export const faqs = [
  {
    q: 'Niềng răng có đau không?',
    a: 'Trong vài ngày đầu sau khi gắn mắc cài hoặc siết răng, bạn có thể cảm thấy hơi ê nhẹ và sẽ quen dần sau 3–5 ngày. Bác sĩ luôn điều chỉnh lực phù hợp để hạn chế tối đa cảm giác khó chịu.',
  },
  {
    q: 'Chi phí điều trị khoảng bao nhiêu?',
    a: 'Chi phí phụ thuộc vào tình trạng răng và phương pháp điều trị. Bạn có thể tham khảo bảng giá trên website, hoặc đến khám và tư vấn miễn phí để nhận báo giá chính xác.',
  },
  {
    q: 'Dịch vụ có được bảo hành không?',
    a: 'Có. Răng sứ, Implant và các dịch vụ phục hình đều có chế độ bảo hành rõ ràng bằng văn bản, tùy theo loại vật liệu và dịch vụ (từ 5 năm đến trọn đời).',
  },
  {
    q: 'Phòng khám có hỗ trợ trả góp không?',
    a: 'Có. Chúng tôi hỗ trợ trả góp 0% lãi suất qua thẻ tín dụng và liên kết tài chính cho các dịch vụ như niềng răng, Implant, giúp bạn điều trị dễ dàng hơn.',
  },
  {
    q: 'Thời gian điều trị mất bao lâu?',
    a: 'Tùy dịch vụ: tẩy trắng răng chỉ 1 buổi, bọc răng sứ 2–4 ngày, cấy Implant khoảng 2–6 tháng, niềng răng trung bình 18–24 tháng. Bác sĩ sẽ tư vấn lộ trình cụ thể cho bạn.',
  },
]
