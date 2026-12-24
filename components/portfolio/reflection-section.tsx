import Image from 'next/image'
import { ArrowRight, Compass, NotebookPen, UserRoundCog } from 'lucide-react'
import { Eyebrow } from './eyebrow'
import { Reveal } from './reveal'

const items = [
  { icon: NotebookPen, title: 'Những điều tôi học được', text: 'Nâng cao năng lực số và tư duy phản biện' },
  { icon: UserRoundCog, title: 'Những khó khăn và cách khắc phục', text: 'Tìm hiểu, thử nghiệm và kiên trì hơn' },
  { icon: Compass, title: 'Định hướng tương lai', text: 'Kết hợp kiến thức chuyên môn với công nghệ' },
]

export function ReflectionSection() {
  return (
    <section id="reflection" className="relative isolate overflow-hidden border-t border-border/60">
      <div className="absolute inset-y-0 right-0 -z-10 w-full lg:w-1/2">
        <Image src="/images/reflection.png" alt="" fill sizes="50vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/20 to-transparent" />
        <div className="absolute inset-0 bg-background/40 lg:bg-transparent" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-24 lg:grid-cols-[1fr_1fr_0.8fr] lg:px-8">
        <Reveal className="flex flex-col gap-5">
          <Eyebrow>Reflection</Eyebrow>
          <h2 className="font-serif text-4xl font-medium text-foreground md:text-5xl">{'Tổng kết & Phản tư'}</h2>
          <p className="font-medium text-foreground/90">Những bài học quý giá trên hành trình học tập</p>
          <p className="max-w-md text-sm leading-relaxed text-foreground/80">
            Tôi nhận ra rằng công nghệ không chỉ là công cụ, mà còn là chìa khóa để tư duy, sáng tạo và phát triển trách
            nhiệm trong thời đại số.
          </p>
          <a
            href="#contact"
            className="flex w-fit items-center gap-2 rounded-md border border-primary px-4 py-2 text-sm text-primary transition hover:bg-primary hover:text-primary-foreground"
          >
            Đọc chi tiết
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </Reveal>

        <Reveal delay={120}>
          <ul className="flex flex-col rounded-xl bg-cream px-6 py-2 text-cream-foreground shadow-2xl">
            {items.map(({ icon: Icon, title, text }, i) => (
              <li
                key={title}
                className={`flex items-center gap-4 py-5 ${i > 0 ? 'border-t border-cream-foreground/10' : ''}`}
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-cream-foreground/5">
                  <Icon className="size-5 text-cream-foreground/70" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-sm font-semibold">{title}</h3>
                  <p className="text-xs text-cream-foreground/70">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={240} className="hidden self-start lg:block">
          <p className="-rotate-6 font-serif text-3xl leading-snug text-foreground italic drop-shadow-lg">
            Học hỏi không ngừng
            <br />
            Sáng tạo không giới hạn!
          </p>
        </Reveal>
      </div>
    </section>
  )
}
