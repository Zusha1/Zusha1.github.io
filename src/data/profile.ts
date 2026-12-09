export type AchievementCategory = 'all' | 'award' | 'competitive';

export interface AchievementItem {
  id: string;
  title: string;
  period: string;
  organization: string;
  category: Exclude<AchievementCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  highlights?: string[];
  isLatest?: boolean;
  isCodeforces?: boolean;
}

export type SkillCategoryId = 'all' | 'algorithms' | 'frontend' | 'tools' | 'lifestyle';

export interface SkillGroup {
  id: Exclude<SkillCategoryId, 'all'>;
  index: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    detail: string;
  }[];
}

export interface SocialChannel {
  id: string;
  platform: string;
  handle: string;
  href?: string;
  actionLabel: string;
  kind: 'link' | 'copy';
  copyValue?: string;
  isCodeforces?: boolean;
}

export const PROFILE = {
  fullName: 'Đinh Tiến Dũng',
  monogram: 'ĐTD',
  brand: 'Zusha.dev',
  siteUrl: 'https://zusha1.github.io/',
  location: 'Việt Nam',
  email: 'tiendunglop4.2@gmail.com',
  codeforcesHandle: 'Zusha',
  fallbackRating: 1800,
  avatarSrc: './avatar.jpg',
  qrSrc: './qr-code.png',
  bio: 'Đam mê giải quyết bài toán thuật toán tối ưu trên Codeforces, xây dựng các ứng dụng web tốc độ cao, giao diện tối giản và trải nghiệm người dùng mượt mà. Luôn tìm tòi và thử thách bản thân với những công nghệ mới.',
  roles: [
    'Competitive Programmer',
    'HCB Olympic 30/4 Miền Nam',
    '"Vibe Code" Developer',
  ],
  soundtrack: {
    title: 'See You Again',
    artist: 'Tyler, The Creator',
    album: 'Flower Boy',
    audioSrc: './music.mp3',
    coverSrc: './cover.jpg',
  },
} as const;

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'olympic-30-4-2026',
    title: 'HCB Olympic 30/4 Miền Nam',
    period: '2026',
    organization: 'Vietnamese Traditional 30th April Olympic Contest',
    category: 'award',
    categoryLabel: 'Giải thưởng',
    summary:
      'Đại diện trường tham gia tranh tài cùng hơn 130 đội tuyển từ các trường THPT Chuyên trên toàn miền Nam.',
    isLatest: true,
  },
  {
    id: 'codeforces-zusha',
    title: 'Codeforces Candidate Noob',
    period: '2025 — Hiện tại',
    organization: 'Nền tảng thi đấu thuật toán toàn cầu Codeforces',
    category: 'competitive',
    categoryLabel: 'Codeforces',
    summary:
      'Duy trì luyện tập tư duy cấu trúc dữ liệu, tối ưu hóa độ phức tạp và tốc độ cài đặt C++ qua các bài toán Div.1 & Div.2.',
    highlights: [
      'Top 50% thí sinh tích cực tại Việt Nam, giải quyết hơn 700+ bài toán Div.1 & Div.2.',
      'Tham gia cọ xát tại các vòng thi Rated Contests (Div. 2, Educational Round).',
    ],
    isCodeforces: true,
  },
  {
    id: 'hsg-tinh-9-2025',
    title: 'Giải KK HSG tỉnh 9',
    period: '2025',
    organization: 'Trường THCS Nguyễn An Ninh',
    category: 'award',
    categoryLabel: 'Giải thưởng',
    summary:
      'Nền tảng thuật toán cốt lõi: Dynamic Programming, Graph Theory, Greedy, Lazy Propagation và Segment Tree.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'algorithms',
    index: '01',
    title: 'Thuật toán & Ngôn ngữ',
    subtitle: 'Tối ưu độ phức tạp thời gian & bộ nhớ cho thi đấu thuật toán',
    items: [
      { name: 'C++ (C++17 / C++20)', detail: 'Ngôn ngữ chính thi đấu & cài đặt tốc độ cao' },
      { name: 'Data Structures & Algo', detail: 'Thiết kế cấu trúc dữ liệu & phân tích độ phức tạp' },
      { name: 'Segment Tree & Lazy', detail: 'Truy vấn đoạn, cập nhật lười và cây phân đoạn' },
      { name: 'Dynamic Programming', detail: 'Quy hoạch động trạng thái, cây và tối ưu chuyển trạng thái' },
      { name: 'Graph Theory', detail: 'Đường đi ngắn nhất, luồng, cây khung & thành phần liên thông' },
      { name: 'Greedy', detail: 'Chứng minh tham lam & lập lịch tối ưu' },
    ],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend & Web Tech',
    subtitle: 'Thiết kế giao diện tinh gọn, phản hồi nhanh và chuẩn ngữ nghĩa',
    items: [
      { name: 'React & TypeScript', detail: 'Kiến trúc component mô-đun và kiểu dữ liệu chặt chẽ' },
      { name: 'Tailwind CSS', detail: 'Hệ thống thiết kế utility-first, dark/light nhất quán' },
      { name: 'HTML5 & Semantic SEO', detail: 'Cấu trúc truy cập chuẩn A11y & tối ưu công cụ tìm kiếm' },
      { name: 'Responsive Design', detail: 'Trải nghiệm mượt mà từ di động 390px tới màn hình lớn' },
      { name: 'UI/UX Principles', detail: 'Phân cấp thị giác, nhịp điệu khoảng trắng & tương tác tinh tế' },
      { name: 'RESTful APIs', detail: 'Tích hợp dữ liệu thời gian thực và caching an toàn' },
    ],
  },
  {
    id: 'tools',
    index: '03',
    title: 'Công cụ & Nền tảng',
    subtitle: 'Quy trình phát triển, biên dịch và triển khai hằng ngày',
    items: [
      { name: 'Git & GitHub', detail: 'Quản lý mã nguồn, nhánh phát triển & GitHub Pages' },
      { name: 'VS Code & Vim', detail: 'Môi trường soạn thảo tốc độ cao với phím tắt tùy chỉnh' },
      { name: 'Linux / WSL', detail: 'Dòng lệnh, biên dịch g++ và tự động hóa kiểm thử' },
      { name: 'Figma Basics', detail: 'Phác thảo bố cục, hệ thống lưới và kiểm tra tỷ lệ' },
      { name: 'Vercel & Netlify', detail: 'Triển khai ứng dụng web tĩnh và CI/CD tức thì' },
    ],
  },
  {
    id: 'lifestyle',
    index: '04',
    title: 'Sở thích & Cuộc sống',
    subtitle: 'Nguồn cảm hứng ngoài giờ học và luyện tập',
    items: [
      { name: 'Đấu giải Codeforces cuối tuần', detail: 'Thử sức các vòng Div.2 & Educational Round cùng cộng đồng' },
      { name: 'Bàn phím cơ & Setup', detail: 'Tùy biến cảm giác gõ, layout gọn gàng và góc làm việc tối giản' },
      { name: 'Gaming', detail: 'Giải trí, rèn phản xạ và kết nối cùng bạn bè' },
    ],
  },
];

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'codeforces',
    platform: 'Codeforces',
    handle: '@Zusha — Rating 1800+',
    href: 'https://codeforces.com/profile/Zusha',
    actionLabel: 'Mở hồ sơ',
    kind: 'link',
    isCodeforces: true,
  },
  {
    id: 'facebook',
    platform: 'Facebook',
    handle: 'fb.com/zusha2502',
    href: 'https://www.facebook.com/zusha2502/',
    actionLabel: 'Mở trang',
    kind: 'link',
  },
  {
    id: 'discord',
    platform: 'Discord',
    handle: '@zusha#2502',
    actionLabel: 'Sao chép ID',
    kind: 'copy',
    copyValue: '@zusha#2502',
  },
  {
    id: 'email',
    platform: 'Hộp thư điện tử',
    handle: 'tiendunglop4.2@gmail.com',
    actionLabel: 'Sao chép Email',
    kind: 'copy',
    copyValue: 'tiendunglop4.2@gmail.com',
  },
];
