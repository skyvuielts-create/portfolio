import Image from 'next/image'
import { ArrowDown, GraduationCap, Star, Trophy } from 'lucide-react'
import { Reveal } from './reveal'

const stats = [
  { icon: GraduationCap, top: '6', bottom: 'Dự án' },
  { icon: Star, top: 'Đa dạng', bottom: 'Kỹ năng' },
  { icon: Trophy, top: 'Không ngừng', bottom: 'Phát triển' },
]

export function HeroSection() {
  return (
    <section id="home" className="relative isolate overflow-hidden pt-16">
      <div className="absolute inset-y-0 right-0 -z-10 w-full lg:w-3/5">
        <Image
          src="/images/campus.png"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      <div
        aria-hidden="true"
        className="absolute top-0 left-[48%] -z-10 hidden h-full w-40 -skew-x-[22deg] bg-gradient-to-b from-primary/25 via-primary/5 to-transparent lg:block"
      />

      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-2 lg:px-8 lg:py-0">
        <Reveal className="flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <p className="font-serif text-4xl text-foreground md:text-5xl">Xin chào, tôi là</p>
            <h1 className="gold-text font-serif text-5xl font-semibold tracking-tight text-balance uppercase md:text-6xl xl:text-7xl">
              Vũ Quang Vinh
            </h1>
            <p className="mt-2 font-[family-name:var(--font-crimson)] text-lg text-foreground md:text-xl">
              Đến từ Trường Đại học Luật - Đại học Quốc Gia Hà Nội
            </p>
          </div>

          <p className="font-serif text-2xl font-bold text-[#daa94f] capitalize italic md:text-[28px]">
            Học hỏi. Sáng tạo. Trách Nhiệm
          </p>

          <p className="max-w-md text-sm leading-relaxed text-foreground/80">
            Đây là Portfolio cá nhân, nơi tôi lưu giữ và giới thiệu hành trình khám phá, học tập và phát triển các năng
            lực số.
          </p>

          <a
            href="#about"
            className="flex w-fit items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition [font-family:system-ui] hover:brightness-110"
          >
            Khám phá hành trình của tôi
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>

          <ul className="mt-4 flex flex-wrap items-center gap-8">
            {stats.map(({ icon: Icon, top, bottom }) => (
              <li key={bottom} className="flex items-center gap-3">
                <Icon className="size-6 text-primary" aria-hidden="true" />
                <span className="flex flex-col text-xs leading-tight text-foreground/90">
                  <span>{top}</span>
                  <span>{bottom}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={150} className="flex justify-center lg:justify-end">
          <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl border border-primary/30 gold-glow">
            <Image
              src="/images/portrait.png"
              alt="Chân dung Vũ Quang Vinh"
              fill
              priority
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="object-cover object-top"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
