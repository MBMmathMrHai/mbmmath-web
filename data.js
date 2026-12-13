// ============================================================================
// TỆP DỮ LIỆU HỌC LIỆU & NỘI DUNG HOT — MBM MATH (GV. TRẦN THANH HẢI)
// Thầy chỉ cần mở tệp data.js này để thêm/sửa bài giảng PDF, Video và tin Hot.
// Không cần chạm vào tệp index.html nữa!
// ============================================================================

// =========================================================================
// CẤU HÌNH THANH THÔNG BÁO "NỘI DUNG ĐANG HOT" TRÊN TRANG CHỦ
// (Thầy chỉ cần sửa dòng chữ chạy và ID bài giảng hoặc link YouTube tại đây)
// =========================================================================
const HOT_FEATURED_CONFIG = {
  enabled: true, // Đổi thành false nếu thầy muốn tạm ẩn thanh thông báo này
  badge: 'MỚI • HOT',
  bannerText: 'Giải câu chặn 10 của trường Nguyễn Khuyến BD vừa thi ngày 14/12/2026 – Phân tích tư duy đột phá!',
  // CÁCH 1 (Khuyên dùng): Điền đúng 'id' của video đã khai báo trong materialsData bên dưới
  // Khi học sinh bấm vào, web sẽ tự động cuộn tới thẻ tương ứng và bật ngay video bài giảng!
  targetMaterialId: 'nElJhQYnaws',
  // CÁCH 2 (Dự phòng): Nếu thầy muốn mở thẳng một đường link YouTube/Web bên ngoài mà chưa kịp thêm vào materialsData,
  // hãy để targetMaterialId: '' và dán link vào externalUrl bên dưới:
  externalUrl: 'https://www.youtube.com/watch?v=nElJhQYnaws'
};

// Bảng tên hiển thị cho 6 thẻ chuyên mục chính
const CATEGORY_LABELS = {
  all: 'Tất cả học liệu',
  '10': 'Toán 10',
  '11': 'Toán 11',
  '12': 'Toán 12 & LTĐH',
  dethi: 'Đề thi',
  chuyende: 'Chuyên đề',
  vdc: 'Câu hỏi VDC'
};

const SUB_LABELS = {
  all: 'Tất cả (Video & PDF)',
  'video-free': 'Video bài giảng (miễn phí)',
  'video-vip': 'Video bài giảng (VIP)',
  'pdf-free': 'Tài liệu PDF (miễn phí)',
  'pdf-vip': 'Tài liệu PDF (VIP)'
};

// =========================================================================
// KHO DỮ LIỆU HỌC LIỆU (materialsData)
// - category: chọn một trong các mã: '10', '11', '12', 'dethi', 'chuyende', 'vdc'
// - type: 'video' hoặc 'pdf'
// - isVip: false (miễn phí) hoặc true (VIP)
// =========================================================================
const materialsData = [
  // ==================== 1. THẺ TOÁN 12 & LTĐH (Đủ 4 tùy chọn) ====================
  {
    id: 't12-vf-01',
    category: '12',
    type: 'video',
    isVip: false,
    title: 'Tiêu đề 1: Nguyên hàm của lớp các hàm số phân thức',
    desc: 'Phương pháp triệt để xử lý các nguyên hàm có dạng phân thức.',
    fileUrl: 'https://www.youtube.com/embed/nElJhQYnaws',
    previewHtml: `
      <div class="aspect-video w-full rounded-xl overflow-hidden bg-black border border-slate-800">
        <iframe class="w-full h-full" src="https://www.youtube.com/embed/nElJhQYnaws" frameborder="0" allowfullscreen></iframe>
      </div>
    `
  },
  {
    id: 't12-vf-02',
    category: '12',
    type: 'video',
    isVip: false,
    title: 'Tiêu đề 2: Phương pháp tọa độ trong không gian Oxyz (Cơ bản)',
    desc: 'Hệ trục tọa độ, tọa độ điểm và các phép toán vectơ trọng tâm.',
    fileUrl: 'https://www.youtube.com/embed/MA_VIDEO_12_FREE_2',
    previewHtml: `<div class="p-5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-300">Thầy dán mã video YouTube vào <code>fileUrl</code> và <code>src</code> để phát bài giảng này.</div>`
  },
  {
    id: 't12-vv-01',
    category: '12',
    type: 'video',
    isVip: true,
    title: 'Tiêu đề 1 (VIP): Kỹ thuật giải nhanh Cực trị Hình học không gian Oxyz',
    desc: 'Phân tích bản chất hình học kết hợp tư duy tọa độ hóa dành cho học viên VIP.',
    fileUrl: 'https://www.youtube.com/embed/MA_VIDEO_12_VIP_1',
    previewHtml: `<div class="p-5 rounded-xl bg-slate-900 border border-amber-500/30 text-sm text-amber-200">Video bài giảng chuyên sâu dành cho thành viên VIP MBM Math.</div>`
  },
  {
    id: 't12-vv-02',
    category: '12',
    type: 'video',
    isVip: true,
    title: 'Tiêu đề 2 (VIP): Ứng dụng tích phân tính diện tích & thể tích khối tròn xoay',
    desc: 'Xử lý các bài toán ghép hình và hàm ẩn trong đề thi THPT Quốc gia.',
    fileUrl: 'https://www.youtube.com/embed/MA_VIDEO_12_VIP_2',
    previewHtml: `<div class="p-5 rounded-xl bg-slate-900 border border-amber-500/30 text-sm text-amber-200">Video bài giảng chuyên sâu dành cho thành viên VIP MBM Math.</div>`
  },
  {
    id: 't12-pf-01',
    category: '12',
    type: 'pdf',
    isVip: false,
    title: 'Tiêu đề 1: Bài toán tô màu (Tổ hợp – Xác suất ôn thi)',
    desc: 'Dùng n màu tô đầy hình tròn có k phần khép kín.',
    fileUrl: './tailieu/tomau.pdf',
    previewHtml: `
      <div class="p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-200 space-y-2">
        <div class="font-bold text-amber-400">Trích đoạn tài liệu:</div>
        <p>Dùng $n$ màu khác nhau để tô các miền của một hình tròn được chia thành $k$ hình quạt sao cho hai miền kề nhau không cùng màu.</p>
      </div>
    `
  },
  {
    id: 't12-pf-02',
    category: '12',
    type: 'pdf',
    isVip: false,
    title: 'Tiêu đề 2: Tóm tắt công thức Giải tích & Hình học 12',
    desc: 'Sổ tay tra cứu nhanh toàn bộ kiến thức trọng tâm lớp 12.',
    fileUrl: './tailieu/tomau.pdf',
    previewHtml: `<div class="p-4 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-200">Bấm nút <strong>Mở / Tải tệp gốc</strong> bên dưới để tải file PDF về máy.</div>`
  },
  {
    id: 't12-pv-01',
    category: '12',
    type: 'pdf',
    isVip: true,
    title: 'Tiêu đề 1 (VIP): Tuyển tập 50 bài toán Vận dụng cao Hàm số & Tích phân',
    desc: 'Bộ đề luyện thi THPT Quốc gia mục tiêu 9+ biên soạn chuẩn LaTeX.',
    fileUrl: './tailieu/tomau.pdf',
    previewHtml: `
      <div class="p-4 rounded-xl bg-slate-900/90 border border-amber-500/30 text-sm text-slate-200 space-y-2">
        <div class="font-bold text-amber-400">Bài toán trích dẫn (VIP):</div>
        <p>Cho hàm số $y = f(x)$ có đạo hàm liên tục trên $\mathbb{R}$ thỏa mãn $f(1) = 2$ và $\int_0^1 x f'(x)\,\mathrm{d}x = 5$. Tính $\int_0^1 f(x)\,\mathrm{d}x$.</p>
      </div>
    `
  },
  {
    id: 't12-pv-02',
    category: '12',
    type: 'pdf',
    isVip: true,
    title: 'Tiêu đề 2 (VIP): Phân dạng & Lời giải chi tiết Hình học Oxyz 9+',
    desc: 'Hệ thống 60 bài toán cực trị mặt cầu, đường thẳng và mặt phẳng.',
    fileUrl: './tailieu/tomau.pdf',
    previewHtml: `<div class="p-4 rounded-xl bg-slate-900 border border-amber-500/30 text-sm text-slate-200">Tài liệu PDF giải chi tiết dành cho thành viên VIP.</div>`
  },

  // ==================== 2. THẺ TOÁN 11 (Đủ 4 tùy chọn) ====================
  {
    id: 't11-vf-01',
    category: '11',
    type: 'video',
    isVip: false,
    title: 'Tiêu đề 1: Hàm số lượng giác và Phương trình lượng giác cơ bản',
    desc: 'Hướng dẫn sử dụng đường tròn lượng giác giải nhanh nghiệm phương trình.',
    fileUrl: 'https://www.youtube.com/embed/MA_VIDEO_11_FREE_1',
    previewHtml: `<div class="p-5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-300">Video bài giảng Toán 11 miễn phí.</div>`
  },
  {
    id: 't11-vf-02',
    category: '11',
    type: 'video',
    isVip: false,
    title: 'Tiêu đề 2: Cấp số cộng và Cấp số nhân – Bài toán thực tế',
    desc: 'Nhận diện dãy số và thiết lập công thức số hạng tổng quát.',
    fileUrl: 'https://www.youtube.com/embed/MA_VIDEO_11_FREE_2',
    previewHtml: `<div class="p-5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-300">Video bài giảng Toán 11 miễn phí.</div>`
  },
  {
    id: 't11-vv-01',
    category: '11',
    type: 'video',
    isVip: true,
    title: 'Tiêu đề 1 (VIP): Xác định góc nhị diện & Khoảng cách trong không gian',
    desc: 'Phương pháp kẻ đường vuông góc chung và dựng mặt phẳng phụ.',
    fileUrl: 'https://www.youtube.com/embed/MA_VIDEO_11_VIP_1',
    previewHtml: `<div class="p-5 rounded-xl bg-slate-900 border border-amber-500/30 text-sm text-amber-200">Video bài giảng Toán 11 (VIP).</div>`
  },
  {
    id: 't11-vv-02',
    category: '11',
    type: 'video',
    isVip: true,
    title: 'Tiêu đề 2 (VIP): Giới hạn dãy số & Hàm số liên tục chứa tham số',
    desc: 'Kỹ thuật khử dạng vô định và biện luận tính liên tục.',
    fileUrl: 'https://www.youtube.com/embed/MA_VIDEO_11_VIP_2',
    previewHtml: `<div class="p-5 rounded-xl bg-slate-900 border border-amber-500/30 text-sm text-amber-200">Video bài giảng Toán 11 (VIP).</div>`
  },
  {
    id: 't11-pf-01',
    category: '11',
    type: 'pdf',
    isVip: false,
    title: 'Tiêu đề 1: Chuyên đề Quan hệ vuông góc trong không gian (Toán 11)',
    desc: 'Lý thuyết trọng tâm và bài tập tự luyện theo SGK Kết nối tri thức.',
    fileUrl: './tailieu/tomau.pdf',
    previewHtml: `<div class="p-4 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-200">Tài liệu PDF Toán 11 miễn phí.</div>`
  },
  {
    id: 't11-pf-02',
    category: '11',
    type: 'pdf',
    isVip: false,
    title: 'Tiêu đề 2: Bài tập Mũ và Lôgarit cơ bản (Toán 11)',
    desc: 'Hệ thống bài tập rèn luyện kỹ năng biến đổi biểu thức lũy thừa, lôgarit.',
    fileUrl: './tailieu/tomau.pdf',
    previewHtml: `<div class="p-4 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-200">Tài liệu PDF Toán 11 miễn phí.</div>`
  },
  {
    id: 't11-pv-01',
    category: '11',
    type: 'pdf',
    isVip: true,
    title: 'Tiêu đề 1 (VIP): Tuyển tập Đề ôn kiểm tra Học kỳ Toán 11 (Có lời giải)',
    desc: 'Bộ 10 đề chuẩn cấu trúc trắc nghiệm mới 3 phần của Bộ GD&ĐT.',
    fileUrl: './tailieu/tomau.pdf',
    previewHtml: `<div class="p-4 rounded-xl bg-slate-900 border border-amber-500/30 text-sm text-slate-200">Tài liệu PDF Toán 11 (VIP).</div>`
  },
  {
    id: 't11-pv-02',
    category: '11',
    type: 'pdf',
    isVip: true,
    title: 'Tiêu đề 2 (VIP): Chuyên sâu Đạo hàm & Bài toán tiếp tuyến đồ thị',
    desc: 'Tổng hợp các dạng toán vận dụng đạo hàm lớp 11.',
    fileUrl: './tailieu/tomau.pdf',
    previewHtml: `<div class="p-4 rounded-xl bg-slate-900 border border-amber-500/30 text-sm text-slate-200">Tài liệu PDF Toán 11 (VIP).</div>`
  },

  // ==================== 3. THẺ TOÁN 10 (Đủ 4 tùy chọn) ====================
  {
    id: 't10-vf-01',
    category: '10',
    type: 'video',
    isVip: false,
    title: 'Tiêu đề 1: Mệnh đề và Tập hợp – Các phép toán trên tập hợp số',
    desc: 'Cách biểu diễn trục số và tìm giao, hợp, hiệu của các khoảng/đoạn.',
    fileUrl: 'https://www.youtube.com/embed/MA_VIDEO_10_FREE_1',
    previewHtml: `<div class="p-5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-300">Video bài giảng Toán 10 miễn phí.</div>`
  },
  {
    id: 't10-vf-02',
    category: '10',
    type: 'video',
    isVip: false,
    title: 'Tiêu đề 2: Hệ thức lượng trong tam giác và Ứng dụng đo đạc thực tế',
    desc: 'Định lý Côsin, định lý Sin và các công thức tính diện tích tam giác.',
    fileUrl: 'https://www.youtube.com/embed/MA_VIDEO_10_FREE_2',
    previewHtml: `<div class="p-5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-300">Video bài giảng Toán 10 miễn phí.</div>`
  },
  {
    id: 't10-vv-01',
    category: '10',
    type: 'video',
    isVip: true,
    title: 'Tiêu đề 1 (VIP): Bất phương trình bậc nhất hai ẩn & Bài toán tối ưu kinh tế',
    desc: 'Phương pháp xác định miền nghiệm và tìm giá trị lớn nhất/nhỏ nhất.',
    fileUrl: 'https://www.youtube.com/embed/MA_VIDEO_10_VIP_1',
    previewHtml: `<div class="p-5 rounded-xl bg-slate-900 border border-amber-500/30 text-sm text-amber-200">Video bài giảng Toán 10 (VIP).</div>`
  },
  {
    id: 't10-vv-02',
    category: '10',
    type: 'video',
    isVip: true,
    title: 'Tiêu đề 2 (VIP): Phương pháp tọa độ trong mặt phẳng Oxy (Đường thẳng & Đường tròn)',
    desc: 'Nền tảng hình học giải tích phẳng vững chắc cho bậc THPT.',
    fileUrl: 'https://www.youtube.com/embed/MA_VIDEO_10_VIP_2',
    previewHtml: `<div class="p-5 rounded-xl bg-slate-900 border border-amber-500/30 text-sm text-amber-200">Video bài giảng Toán 10 (VIP).</div>`
  },
  {
    id: 't10-pf-01',
    category: '10',
    type: 'pdf',
    isVip: false,
    title: 'Tiêu đề 1: Toán thực tế Lớp 10 – Tài chính cá nhân, Lãi suất & Đầu tư',
    desc: 'Phiếu học tập trải nghiệm thực tế gắn liền với kiến thức đại số lớp 10.',
    fileUrl: './tailieu/tomau.pdf',
    previewHtml: `<div class="p-4 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-200">Tài liệu PDF Toán 10 miễn phí.</div>`
  },
  {
    id: 't10-pf-02',
    category: '10',
    type: 'pdf',
    isVip: false,
    title: 'Tiêu đề 2: Chuyên đề Vectơ và Tích vô hướng của hai vectơ',
    desc: 'Tổng hợp phương pháp chứng minh đẳng thức vectơ và tính góc.',
    fileUrl: './tailieu/tomau.pdf',
    previewHtml: `<div class="p-4 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-200">Tài liệu PDF Toán 10 miễn phí.</div>`
  },
  {
    id: 't10-pv-01',
    category: '10',
    type: 'pdf',
    isVip: true,
    title: 'Tiêu đề 1 (VIP): Chuyên đề Đại số Tổ hợp & Xác suất cổ điển (Toán 10)',
    desc: 'Phân dạng chi tiết Hoán vị – Chỉnh hợp – Tổ hợp và Nhị thức Newton.',
    fileUrl: './tailieu/tomau.pdf',
    previewHtml: `<div class="p-4 rounded-xl bg-slate-900 border border-amber-500/30 text-sm text-slate-200">Tài liệu PDF Toán 10 (VIP).</div>`
  },
  {
    id: 't10-pv-02',
    category: '10',
    type: 'pdf',
    isVip: true,
    title: 'Tiêu đề 2 (VIP): Bộ đề ôn thi Học sinh giỏi Toán 10 cấp Trường & Tỉnh',
    desc: 'Tuyển chọn các bài toán hay và lời giải chi tiết bằng LaTeX.',
    fileUrl: './tailieu/tomau.pdf',
    previewHtml: `<div class="p-4 rounded-xl bg-slate-900 border border-amber-500/30 text-sm text-slate-200">Tài liệu PDF Toán 10 (VIP).</div>`
  },

  // ==================== 4. THẺ ĐỀ THI (Đủ 4 tùy chọn) ====================
  {
    id: 'dt-vf-01',
    category: 'dethi',
    type: 'video',
    isVip: false,
    title: 'Tiêu đề 1: Chữa chi tiết Đề thi thử Tốt nghiệp THPT Quốc gia – Đề số 01',
    desc: 'Phân tích chiến thuật phân bổ thời gian và xử lý nhanh 40 câu đầu.',
    fileUrl: 'https://www.youtube.com/embed/MA_VIDEO_DETHI_FREE_1',
    previewHtml: `<div class="p-5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-300">Video chữa đề thi miễn phí.</div>`
  },
  {
    id: 'dt-vf-02',
    category: 'dethi',
    type: 'video',
    isVip: false,
    title: 'Tiêu đề 2: Chữa Đề kiểm tra Giữa kỳ 1 Toán 12 – Chuẩn cấu trúc mới',
    desc: 'Hướng dẫn giải chi tiết các câu trắc nghiệm đúng/sai và trả lời ngắn.',
    fileUrl: 'https://www.youtube.com/embed/MA_VIDEO_DETHI_FREE_2',
    previewHtml: `<div class="p-5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-300">Video chữa đề thi miễn phí.</div>`
  },
  {
    id: 'dt-vv-01',
    category: 'dethi',
    type: 'video',
    isVip: true,
    title: 'Tiêu đề 1 (VIP): Live chữa Đề thi thử Sở GD&ĐT – Chinh phục điểm 9+',
    desc: 'Phân tích sâu các câu phân loại cao trong đề thi các Sở.',
    fileUrl: 'https://www.youtube.com/embed/MA_VIDEO_DETHI_VIP_1',
    previewHtml: `<div class="p-5 rounded-xl bg-slate-900 border border-amber-500/30 text-sm text-amber-200">Video chữa đề thi (VIP).</div>`
  },
  {
    id: 'dt-vv-02',
    category: 'dethi',
    type: 'video',
    isVip: true,
    title: 'Tiêu đề 2 (VIP): Giải mã Đề thi Đánh giá năng lực ĐHQG TP.HCM (Phần Toán học)',
    desc: 'Tư duy logic và kỹ năng xử lý số liệu thực tế trong kỳ thi ĐGNL.',
    fileUrl: 'https://www.youtube.com/embed/MA_VIDEO_DETHI_VIP_2',
    previewHtml: `<div class="p-5 rounded-xl bg-slate-900 border border-amber-500/30 text-sm text-amber-200">Video chữa đề thi (VIP).</div>`
  },
  {
    id: 'dt-pf-01',
    category: 'dethi',
    type: 'pdf',
    isVip: false,
    title: 'Tiêu đề 1: Đề thi thử Tốt nghiệp THPT môn Toán – Lần 1 (Kèm đáp án)',
    desc: 'Đề thi bám sát ma trận đề minh họa mới nhất của Bộ GD&ĐT.',
    fileUrl: './tailieu/tomau.pdf',
    previewHtml: `<div class="p-4 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-200">Tài liệu PDF Đề thi miễn phí.</div>`
  },
  {
    id: 'dt-pf-02',
    category: 'dethi',
    type: 'pdf',
    isVip: false,
    title: 'Tiêu đề 2: Bộ 5 Đề ôn tập Học kỳ 1 các khối 10 – 11 – 12',
    desc: 'Tài liệu tự luyện có bảng đáp án tra cứu nhanh.',
    fileUrl: './tailieu/tomau.pdf',
    previewHtml: `<div class="p-4 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-200">Tài liệu PDF Đề thi miễn phí.</div>`
  },
  {
    id: 'dt-pv-01',
    category: 'dethi',
    type: 'pdf',
    isVip: true,
    title: 'Tiêu đề 1 (VIP): Bộ 20 Đề thi thử THPT Quốc gia tinh tuyển (Lời giải chi tiết)',
    desc: 'Mỗi đề đều có file lời giải chi tiết từng câu, phân tích bẫy thường gặp.',
    fileUrl: './tailieu/tomau.pdf',
    previewHtml: `<div class="p-4 rounded-xl bg-slate-900 border border-amber-500/30 text-sm text-slate-200">Tài liệu PDF Đề thi (VIP).</div>`
  },
  {
    id: 'dt-pv-02',
    category: 'dethi',
    type: 'pdf',
    isVip: true,
    title: 'Tiêu đề 2 (VIP): Tuyển tập Đề thi thử các trường Chuyên toàn quốc',
    desc: 'Tổng hợp và biên soạn lại chuẩn đẹp bằng LaTeX.',
    fileUrl: './tailieu/tomau.pdf',
    previewHtml: `<div class="p-4 rounded-xl bg-slate-900 border border-amber-500/30 text-sm text-slate-200">Tài liệu PDF Đề thi (VIP).</div>`
  },

  // ==================== 5. THẺ CHUYÊN ĐỀ (Đủ 4 tùy chọn) ====================
  {
    id: 'cd-vf-01',
    category: 'chuyende',
    type: 'video',
    isVip: false,
    title: 'Tiêu đề 1: Chuyên đề Khảo sát sự biến thiên và Vẽ đồ thị hàm số',
    desc: 'Hệ thống hóa toàn bộ các dạng đồ thị hàm bậc 3, phân thức hữu tỉ.',
    fileUrl: 'https://www.youtube.com/embed/MA_VIDEO_CD_FREE_1',
    previewHtml: `<div class="p-5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-300">Video Chuyên đề miễn phí.</div>`
  },
  {
    id: 'cd-vf-02',
    category: 'chuyende',
    type: 'video',
    isVip: false,
    title: 'Tiêu đề 2: Chuyên đề Thống kê và Xác suất có điều kiện (Chương trình mới)',
    desc: 'Công thức xác suất toàn phần, công thức Bayes và ứng dụng thực tiễn.',
    fileUrl: 'https://www.youtube.com/embed/MA_VIDEO_CD_FREE_2',
    previewHtml: `<div class="p-5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-300">Video Chuyên đề miễn phí.</div>`
  },
  {
    id: 'cd-vv-01',
    category: 'chuyende',
    type: 'video',
    isVip: true,
    title: 'Tiêu đề 1 (VIP): Chuyên đề Tương giao đồ thị & Biện luận nghiệm theo tham số m',
    desc: 'Kỹ thuật cô lập tham số, ghép trục và khảo sát hàm hợp.',
    fileUrl: 'https://www.youtube.com/embed/MA_VIDEO_CD_VIP_1',
    previewHtml: `<div class="p-5 rounded-xl bg-slate-900 border border-amber-500/30 text-sm text-amber-200">Video Chuyên đề (VIP).</div>`
  },
  {
    id: 'cd-vv-02',
    category: 'chuyende',
    type: 'video',
    isVip: true,
    title: 'Tiêu đề 2 (VIP): Chuyên đề Tọa độ hóa Hình học không gian cổ điển',
    desc: 'Chuyển đổi bài toán khoảng cách, góc trong hình chóp/lăng trụ sang Oxyz.',
    fileUrl: 'https://www.youtube.com/embed/MA_VIDEO_CD_VIP_2',
    previewHtml: `<div class="p-5 rounded-xl bg-slate-900 border border-amber-500/30 text-sm text-amber-200">Video Chuyên đề (VIP).</div>`
  },
  {
    id: 'cd-pf-01',
    category: 'chuyende',
    type: 'pdf',
    isVip: false,
    title: 'Tiêu đề 1: Chuyên đề Nguyên hàm – Tích phân và Ứng dụng (Lý thuyết & Ví dụ)',
    desc: 'Bảng nguyên hàm chuẩn và các phương pháp tính tích phân cơ bản.',
    fileUrl: './tailieu/tomau.pdf',
    previewHtml: `<div class="p-4 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-200">Tài liệu PDF Chuyên đề miễn phí.</div>`
  },
  {
    id: 'cd-pf-02',
    category: 'chuyende',
    type: 'pdf',
    isVip: false,
    title: 'Tiêu đề 2: Chuyên đề Phương pháp tọa độ trong không gian Oxyz',
    desc: 'Tài liệu nền tảng về mặt phẳng, đường thẳng và mặt cầu.',
    fileUrl: './tailieu/tomau.pdf',
    previewHtml: `<div class="p-4 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-200">Tài liệu PDF Chuyên đề miễn phí.</div>`
  },
  {
    id: 'cd-pv-01',
    category: 'chuyende',
    type: 'pdf',
    isVip: true,
    title: 'Tiêu đề 1 (VIP): Trọn bộ Chuyên đề Luyện thi THPT Quốc gia – Tập 1 (Giải tích)',
    desc: 'Sách chuyên đề PDF dày 250 trang đầy đủ lý thuyết, phân dạng và lời giải.',
    fileUrl: './tailieu/tomau.pdf',
    previewHtml: `<div class="p-4 rounded-xl bg-slate-900 border border-amber-500/30 text-sm text-slate-200">Tài liệu PDF Chuyên đề (VIP).</div>`
  },
  {
    id: 'cd-pv-02',
    category: 'chuyende',
    type: 'pdf',
    isVip: true,
    title: 'Tiêu đề 2 (VIP): Trọn bộ Chuyên đề Luyện thi THPT Quốc gia – Tập 2 (Hình học)',
    desc: 'Hình học không gian cổ điển & Hình học giải tích Oxyz toàn tập.',
    fileUrl: './tailieu/tomau.pdf',
    previewHtml: `<div class="p-4 rounded-xl bg-slate-900 border border-amber-500/30 text-sm text-slate-200">Tài liệu PDF Chuyên đề (VIP).</div>`
  },

  // ==================== 6. THẺ CÂU HỎI VDC (Đủ 4 tùy chọn) ====================
  {
    id: 'vdc-vf-01',
    category: 'vdc',
    type: 'video',
    isVip: false,
    title: 'Tiêu đề 1: Giải câu chặn 10 trường Nguyễn Khuyến vừa thi ngày 12/12/2026',
    desc: 'Phân tích hướng tư duy và lời giải chi tiết câu vận dụng cao đề thi thử mới nhất.',
    fileUrl: 'https://www.youtube.com/embed/nElJhQYnaws',
    previewHtml: `
      <div class="aspect-video w-full rounded-xl overflow-hidden bg-black border border-slate-800">
        <iframe class="w-full h-full" src="https://www.youtube.com/embed/nElJhQYnaws" frameborder="0" allowfullscreen></iframe>
      </div>
    `
  },
  {
    id: 'vdc-vf-02',
    category: 'vdc',
    type: 'video',
    isVip: false,
    title: 'Tiêu đề 2: Giải câu VDC Xác suất – Bài toán đếm cấu hình hình học',
    desc: 'Tư duy chia trường hợp chặt chẽ, tránh đếm trùng hoặc thiếu.',
    fileUrl: 'https://www.youtube.com/embed/MA_VIDEO_VDC_FREE_2',
    previewHtml: `<div class="p-5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-300">Video giải câu hỏi VDC miễn phí.</div>`
  },
  {
    id: 'vdc-vv-01',
    category: 'vdc',
    type: 'video',
    isVip: true,
    title: 'Tiêu đề 1 (VIP): Chuỗi bài giảng VDC Oxyz – Quỹ tích điểm & Min-Max khoảng cách',
    desc: 'Sử dụng bất đẳng thức hình học và tâm tỉ cự trong không gian.',
    fileUrl: 'https://www.youtube.com/embed/MA_VIDEO_VDC_VIP_1',
    previewHtml: `<div class="p-5 rounded-xl bg-slate-900 border border-amber-500/30 text-sm text-amber-200">Video giải câu hỏi VDC (VIP).</div>`
  },
  {
    id: 'vdc-vv-02',
    category: 'vdc',
    type: 'video',
    isVip: true,
    title: 'Tiêu đề 2 (VIP): Chuỗi bài giảng VDC Tích phân hàm ẩn & Phương trình vi phân',
    desc: 'Kỹ thuật chọn hàm, đổi biến nâng cao và bất đẳng thức tích phân.',
    fileUrl: 'https://www.youtube.com/embed/MA_VIDEO_VDC_VIP_2',
    previewHtml: `<div class="p-5 rounded-xl bg-slate-900 border border-amber-500/30 text-sm text-amber-200">Video giải câu hỏi VDC (VIP).</div>`
  },
  {
    id: 'vdc-pf-01',
    category: 'vdc',
    type: 'pdf',
    isVip: false,
    title: 'Tiêu đề 1: 20 Câu hỏi VDC chọn lọc từ các đề thi thử mới nhất (Có lời giải)',
    desc: 'Tài liệu rèn luyện tư duy đột phá cho học sinh mục tiêu 9+.',
    fileUrl: './tailieu/tomau.pdf',
    previewHtml: `<div class="p-4 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-200">Tài liệu PDF Câu hỏi VDC miễn phí.</div>`
  },
  {
    id: 'vdc-pf-02',
    category: 'vdc',
    type: 'pdf',
    isVip: false,
    title: 'Tiêu đề 2: Tuyển tập bài toán Thực tế mức độ Vận dụng cao (Trả lời ngắn)',
    desc: 'Các bài toán tối ưu hóa ứng dụng trong vật lý, kinh tế và kỹ thuật.',
    fileUrl: './tailieu/tomau.pdf',
    previewHtml: `<div class="p-4 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-200">Tài liệu PDF Câu hỏi VDC miễn phí.</div>`
  },
  {
    id: 'vdc-pv-01',
    category: 'vdc',
    type: 'pdf',
    isVip: true,
    title: 'Tiêu đề 1 (VIP): Ngân hàng 100 Câu hỏi VDC có phân tích hướng tư duy',
    desc: 'Mỗi bài toán đều có phần "Phân tích tìm lời giải" trước khi trình bày chi tiết.',
    fileUrl: './tailieu/tomau.pdf',
    previewHtml: `<div class="p-4 rounded-xl bg-slate-900 border border-amber-500/30 text-sm text-slate-200">Tài liệu PDF Câu hỏi VDC (VIP).</div>`
  },
  {
    id: 'vdc-pv-02',
    category: 'vdc',
    type: 'pdf',
    isVip: true,
    title: 'Tiêu đề 2 (VIP): Tổng hợp Câu hỏi VDC Mũ – Lôgarit & Bất phương trình chứa tham số',
    desc: 'Phương pháp hàm đặc trưng và đánh giá miền giá trị.',
    fileUrl: './tailieu/tomau.pdf',
    previewHtml: `<div class="p-4 rounded-xl bg-slate-900 border border-amber-500/30 text-sm text-slate-200">Tài liệu PDF Câu hỏi VDC (VIP).</div>`
  }
];
