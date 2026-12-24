import { FileCheck2, FolderOpen, GraduationCap, Plus } from 'lucide-react'
import { Eyebrow } from './eyebrow'
import { Reveal } from './reveal'

const groups = [
  {
    icon: GraduationCap,
    title: 'Kết quả học tập',
    description: 'Điểm học phần, nhận xét của giảng viên và kết quả đánh giá năng lực số.',
  },
  {
    icon: FolderOpen,
    title: 'Sản phẩm tiêu biểu',
    description: 'Bài tập, dự án nhóm và nội dung số đã thực hiện trong 6 bài học.',
  },
  {
    icon: FileCheck2,
    title: 'Minh chứng thực tế',
    description: 'Ảnh chụp màn hình, liên kết sản phẩm và tài liệu chứng minh quá trình học tập.',
  },
]

export function AchievementsSection() {
  return (
    <section id="achievements" className="border-t border-border/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-24 lg:px-8">
        <Reveal className="flex flex-col gap-4">
          <Eyebrow>Achievements</Eyebrow>
          <h2 className="font-serif text-4xl font-medium text-foreground md:text-5xl">Thành quả & Minh chứng</h2>
          <p className="max-w-xl leading-relaxed text-foreground/85">
            Nơi trưng bày kết quả học tập, sản phẩm tiêu biểu và minh chứng thực tế trong hành trình phát triển năng lực
            số.
          </p>
        </Reveal>

        <ul className="grid gap-5 md:grid-cols-3">
          {groups.map(({ icon: Icon, title, description }, i) => (
            <li key={title}>
              <Reveal delay={i * 100} className="flex h-full flex-col gap-5 rounded-xl border border-border bg-card p-6">
                <span className="flex size-12 items-center justify-center rounded-full border border-primary/40 bg-accent">
                  <Icon className="size-6 text-primary" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-serif text-2xl text-foreground">{title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
                </div>
                <div className="mt-auto flex items-center justify-center gap-2 rounded-lg border border-dashed border-primary/30 px-4 py-8 text-xs text-muted-foreground">
                  <Plus className="size-4 text-primary" aria-hidden="true" />
                  Minh chứng đang được cập nhật
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
