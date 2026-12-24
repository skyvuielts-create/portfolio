import Image from 'next/image'
import { ArrowRight, BookMarked, CircleCheck, IdCard, Landmark, UserRound } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'
import { Eyebrow } from './eyebrow'
import { Reveal } from './reveal'

const infoRows = [
  { icon: UserRound, label: 'Họ và tên', value: profile.name },
  { icon: IdCard, label: 'Mã sinh viên', value: profile.studentId },
  { icon: Landmark, label: 'Trường', value: profile.schoolShort },
  { icon: BookMarked, label: 'Khóa', value: profile.cohort },
]

const goals = ['Làm chủ công nghệ số', 'Phát triển tư duy sáng tạo', 'Sử dụng AI có trách nhiệm']

export function AboutSection() {
  return (
    <section id="about" className="relative isolate overflow-hidden border-t border-border/60">
      <div className="absolute inset-y-0 right-0 -z-10 w-full lg:w-2/3">
        <Image src="/images/campus.png" alt="" fill sizes="66vw" className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/30" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-[1.1fr_0.9fr_1fr] lg:px-8">
        <Reveal className="flex flex-col gap-6">
          <Eyebrow>About Me</Eyebrow>
          <h2 className="font-serif text-5xl font-medium text-foreground md:text-6xl">Tôi là ai?</h2>
          <p className="max-w-md text-sm leading-relaxed text-foreground/85 md:text-base">
            Tôi là Vũ Quang Vinh, sinh viên K70CLC tại Trường Đại học Luật – ĐHQGHN. Tôi luôn khát khao học hỏi, khám
            phá công nghệ và không ngừng hoàn thiện bản thân.
          </p>
          <a
            href="#projects"
            className="flex w-fit items-center gap-2 rounded-md border border-primary px-4 py-2 text-sm text-primary transition hover:bg-primary hover:text-primary-foreground"
          >
            Tìm hiểu thêm
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </Reveal>

        <Reveal delay={120}>
          <dl className="flex flex-col rounded-xl bg-cream p-6 text-cream-foreground shadow-2xl">
            {infoRows.map(({ icon: Icon, label, value }, i) => (
              <div
                key={label}
                className={`flex items-center gap-4 py-3.5 ${i > 0 ? 'border-t border-cream-foreground/10' : ''}`}
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-cream-foreground/5">
                  <Icon className="size-5 text-cream-foreground/70" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <dt className="text-sm font-semibold">{label}</dt>
                  <dd className="text-sm text-cream-foreground/75">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={240} className="lg:border-l lg:border-primary/40 lg:pl-10">
          <h3 className="font-serif text-3xl font-bold text-foreground">Mục tiêu của tôi</h3>
          <ul className="mt-6 flex flex-col gap-4">
            {goals.map((goal) => (
              <li key={goal} className="flex items-center gap-3 text-foreground/90">
                <CircleCheck className="size-5 shrink-0 fill-primary text-background" aria-hidden="true" />
                {goal}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
