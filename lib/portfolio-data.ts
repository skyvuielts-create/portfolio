export const profile = {
  name: 'Vũ Quang Vinh',
  studentId: '25062048',
  school: 'Trường Đại học Luật – ĐHQGHN',
  schoolShort: 'ĐH Luật – ĐHQGHN',
  cohort: 'K70CLC',
  email: 'vinh25062048@vnu.edu.vn',
  portfolioUrl: 'https://sites.google.com',
}

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'reflection', label: 'Reflection' },
  { id: 'contact', label: 'Contact' },
] as const

export type ProjectFileType = 'pdf' | 'video' | 'doc'

export type ProjectFile = {
  type: ProjectFileType
  label: string
  /**
   * Đường dẫn tới tệp bài làm. Có thể là:
   * - Tệp đặt trong thư mục public/files, ví dụ: '/files/bai-1.pdf'
   * - Liên kết Google Drive / Google Docs / YouTube, ví dụ: 'https://drive.google.com/...'
   * Để trống ('') khi chưa có tệp — nút sẽ hiển thị "Đang cập nhật".
   */
  href: string
}

export type Project = {
  number: string
  title: string
  lesson: string
  section: string
  image: string
  summary: string
  outcomes: string[]
  files: ProjectFile[]
}

function lessonFiles(lesson: number, links: Partial<Record<ProjectFileType, string>> = {}): ProjectFile[] {
  return [
    { type: 'pdf', label: `Bài ${lesson} – Báo cáo PDF`, href: links.pdf ?? '' },
    { type: 'video', label: `Bài ${lesson} – Video MP4`, href: links.video ?? '' },
    { type: 'doc', label: `Bài ${lesson} – Tài liệu Docs`, href: links.doc ?? '' },
  ]
}

export const projects: Project[] = [
  {
    number: '01',
    title: 'Quản lý tệp tin và thư mục',
    lesson: 'Bài 1',
    section: 'Mục 1.4',
    image: '/images/project-1.png',
    summary:
      'Xây dựng hệ thống thư mục khoa học để lưu trữ tài liệu học tập, đặt tên tệp nhất quán và đồng bộ trên nền tảng đám mây.',
    outcomes: [
      'Thiết kế cấu trúc thư mục theo môn học và học kỳ',
      'Áp dụng quy tắc đặt tên tệp rõ ràng',
      'Sao lưu và chia sẻ tài liệu qua Google Drive',
    ],
    files: lessonFiles(1),
  },
  {
    number: '02',
    title: 'Tìm kiếm và đánh giá thông tin',
    lesson: 'Bài 2',
    section: 'Mục 2.4',
    image: '/images/project-2.jpg',
    summary:
      'Thực hành tìm kiếm nâng cao và đánh giá độ tin cậy của nguồn thông tin pháp lý, học thuật trên Internet.',
    outcomes: [
      'Sử dụng toán tử tìm kiếm nâng cao',
      'Đánh giá nguồn tin theo tiêu chí độ tin cậy',
      'Trích dẫn tài liệu đúng chuẩn',
    ],
    files: lessonFiles(2),
  },
  {
    number: '03',
    title: 'Viết Prompt hiệu quả',
    lesson: 'Bài 3',
    section: 'Mục 3.4',
    image: '/images/project-3.png',
    summary:
      'Thiết kế các câu lệnh (prompt) rõ ràng, có ngữ cảnh và cấu trúc để khai thác công cụ AI phục vụ học tập.',
    outcomes: [
      'Xây dựng prompt theo vai trò – nhiệm vụ – định dạng',
      'Tinh chỉnh prompt qua nhiều vòng phản hồi',
      'So sánh chất lượng đầu ra giữa các phiên bản',
    ],
    files: lessonFiles(3),
  },
  {
    number: '04',
    title: 'Hợp tác trực tuyến trong dự án nhóm',
    lesson: 'Bài 4',
    section: 'Mục 4.4',
    image: '/images/project-4.png',
    summary:
      'Phối hợp cùng các thành viên qua công cụ trực tuyến để phân công, theo dõi tiến độ và hoàn thành sản phẩm nhóm.',
    outcomes: [
      'Quản lý công việc nhóm trên Trello',
      'Cùng soạn thảo tài liệu trên Google Docs',
      'Tổ chức họp trực tuyến hiệu quả',
    ],
    files: lessonFiles(4),
  },
  {
    number: '05',
    title: 'Sáng tạo nội dung với AI',
    lesson: 'Bài 5',
    section: 'Mục 5.4',
    image: '/images/project-5.png',
    summary:
      'Ứng dụng AI tạo sinh kết hợp công cụ thiết kế để sản xuất nội dung số như bài viết, hình ảnh và video ngắn.',
    outcomes: [
      'Lên ý tưởng nội dung cùng ChatGPT',
      'Thiết kế ấn phẩm trên Canva',
      'Biên tập và kiểm chứng nội dung do AI tạo ra',
    ],
    files: lessonFiles(5),
  },
  {
    number: '06',
    title: 'Sử dụng AI có trách nhiệm',
    lesson: 'Bài 6',
    section: 'Mục 6.4',
    image: '/images/project-6.png',
    summary:
      'Tìm hiểu các nguyên tắc đạo đức, bản quyền và quyền riêng tư khi sử dụng AI trong học tập và nghiên cứu.',
    outcomes: [
      'Nhận diện rủi ro thông tin sai lệch từ AI',
      'Tôn trọng bản quyền và liêm chính học thuật',
      'Bảo vệ dữ liệu cá nhân khi dùng công cụ AI',
    ],
    files: lessonFiles(6),
  },
]

export const tools = [
  { name: 'Google Workspace', logo: '/logos/google.svg' },
  { name: 'ChatGPT', logo: '/logos/openai.svg' },
  { name: 'Canva', logo: '/logos/canva.svg' },
  { name: 'Trello', logo: '/logos/trello.svg' },
  { name: 'Notion', logo: '/logos/notion.svg' },
  { name: 'YouTube', logo: '/logos/youtube.svg' },
]

export const socials = [
  { name: 'Email', href: `mailto:vinh25062048@vnu.edu.vn`, icon: 'mail' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com', icon: '/social/linkedin.svg' },
  { name: 'GitHub', href: 'https://github.com', icon: '/social/github.svg' },
  { name: 'YouTube', href: 'https://www.youtube.com', icon: '/social/youtube.svg' },
] as const
