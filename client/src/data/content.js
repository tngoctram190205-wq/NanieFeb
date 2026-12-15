/*
 * ============================================================
 *  FILE NỘI DUNG CỦA WEBSITE
 *  Bạn chỉ cần sửa chữ trong file này, không cần động vào code khác.
 *
 *  Quy tắc nhỏ:
 *  - Chữ phải nằm trong dấu nháy đơn '...'. Nếu trong câu có dấu nháy đơn,
 *    hãy dùng dấu nháy ngược `...` để bao câu đó.
 *  - Mỗi mục trong danh sách [ ... ] cách nhau bằng dấu phẩy.
 *  - Chỗ nào còn ghi [CẦN BỔ SUNG] sẽ được tô vàng trên web để bạn dễ thấy.
 * ============================================================
 */

const TODO = '[CẦN BỔ SUNG]';

// ---------- 1. THÔNG TIN CHUNG ----------
export const profile = {
  name: 'Trần Thị Ngọc Trâm',
  role: 'MarCom',
  location: 'Đà Nẵng',
  // Câu định vị hiện ở phần đầu trang (Hero)
  tagline:
    'Sinh viên Marketing năm 4 hướng tới MarCom: sáng tạo trong ý tưởng, chăm chỉ trong thực thi, thích nghi nhanh với kênh và công cụ mới.',
  email: 'trngoctramforwork@gmail.com',

  // Để trống '' nghĩa là CHƯA CÓ: web sẽ hiện [CẦN BỔ SUNG] thay vì một link hỏng.
  // LinkedIn: dán link, ví dụ 'https://www.linkedin.com/in/ten-cua-ban'
  linkedin: '',
  // CV: chép file vào thư mục client/public, đặt tên cv.pdf, rồi sửa dòng dưới thành '/cv.pdf'
  cvFile: '',
  // Ảnh: chép vào client/public, đặt tên anh-chan-dung.jpg, rồi sửa dòng dưới thành '/anh-chan-dung.jpg'
  photo: '',
};

// ---------- 2. GIỚI THIỆU ----------
// Mỗi chuỗi là một đoạn văn.
export const about = [
  'Mình là sinh viên năm 4 ngành Marketing tại Đại học Duy Tân, Đà Nẵng, đang tìm kiếm cơ hội ở vị trí MarCom.',
  'Ba điều mình tự tin nhất ở bản thân: sáng tạo, chăm chỉ và thích nghi nhanh.',
  TODO + ' (1–2 câu về điều bạn thích ở MarCom, hoặc bạn muốn đóng góp gì cho đội ngũ)',
];

// ---------- 3. DỰ ÁN ----------
// Mỗi dự án là một khối { ... }. Muốn thêm dự án: chép nguyên một khối, dán bên dưới, sửa nội dung.
// "slug" là tên dùng trong đường link (chỉ chữ thường không dấu, số và dấu gạch ngang),
// ví dụ slug 'su-kien-clb' sẽ tạo trang /du-an/su-kien-clb.
export const projects = [
  {
    slug: 'du-an-mau',
    title: 'Dự án mẫu ' + TODO,
    organization: TODO, // Ví dụ: tên công ty, CLB, môn học
    time: TODO, // Ví dụ: 03/2025 – 06/2025
    role: TODO, // Vai trò tóm tắt, ví dụ: Content Executive
    summary: 'Mô tả dự án trong 1 câu. ' + TODO,

    // --- Trang chi tiết: đi theo đúng thứ tự 6 mục ---
    context: TODO, // Bối cảnh: lúc đó có vấn đề hay nhu cầu gì?
    goal: TODO, // Mục tiêu đặt ra là gì?
    myRole: TODO, // Bạn trực tiếp làm phần nào?
    process: [
      // Cách làm: mỗi dòng là một bước
      'Bước 1: ' + TODO,
      'Bước 2: ' + TODO,
      'Bước 3: ' + TODO,
    ],
    results: [
      // Kết quả: CHỈ ghi số liệu thật. Không có số thì mô tả kết quả bằng lời.
      TODO,
    ],
    lessons: [
      // Bài học rút ra
      TODO,
    ],
  },
];

// ---------- 4. KỸ NĂNG & CÔNG CỤ ----------
// "usedIn" là danh sách slug của các dự án đã dùng kỹ năng/công cụ đó.
// Web sẽ tự hiện tên dự án và link tới trang chi tiết.
export const skills = [
  { name: 'Kỹ năng 1 ' + TODO, usedIn: ['du-an-mau'] },
  { name: 'Kỹ năng 2 ' + TODO, usedIn: ['du-an-mau'] },
  { name: 'Kỹ năng 3 ' + TODO, usedIn: [] },
];

export const tools = [
  { name: 'Công cụ 1 ' + TODO, usedIn: ['du-an-mau'] },
  { name: 'Công cụ 2 ' + TODO, usedIn: [] },
];

// ---------- 5. KINH NGHIỆM & HỌC VẤN ----------
// Xếp mới nhất lên trên. "details" là các gạch đầu dòng (có thể để trống []).
export const experience = [
  {
    time: TODO,
    title: 'Vị trí ' + TODO,
    organization: TODO,
    details: [TODO],
  },
];

export const education = [
  {
    time: TODO, // Ví dụ: 2022 – 2026
    title: 'Cử nhân Marketing (sinh viên năm 4)',
    organization: 'Đại học Duy Tân, Đà Nẵng',
    details: [],
  },
  // Chứng chỉ / khoá học cũng có thể thêm vào đây theo cùng mẫu
];
