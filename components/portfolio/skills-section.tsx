import Image from 'next/image'
import { BadgeCheck, BrainCircuit, Cog, ShieldCheck, Users } from 'lucide-react'
import { tools } from '@/lib/portfolio-data'
import { Eyebrow } from './eyebrow'
import { Reveal } from './reveal'

const skills = [
  { icon: Cog, label: 'Digital Skills' },
  { icon: BrainCircuit, label: 'AI Skills' },
  { icon: BadgeCheck, label: 'Creative Skills' },
  { icon: Users, label: 'Soft Skills' },
  { icon: ShieldCheck, label: 'Responsible Digital Citizenship', wide: true },
]

export function SkillsSection() {
  return (
    <section id="skills" className="border-t border-border/60">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 lg:grid-cols-2 lg:gap-0 lg:px-8">
        <Reveal className="flex flex-col gap-8 lg:border-r lg:border-primary/30 lg:pr-14">
          <div className="flex flex-col gap-4">
            <Eyebrow>My Skills</Eyebrow>
            <h2 className="font-serif text-4xl font-medium text-foreground md:text-5xl">Năng lực nổi bật</h2>
            <p className="max-w-md leading-relaxed text-foreground/85">
              Không ngừng học hỏi, không ngừng phát triển để sẵn sàng cho tương lai số.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {skills.map(({ icon: Icon, label, wide }) => (
              <li
                key={label}
                className={`flex aspect-auto min-h-28 flex-col items-center justify-center gap-3 rounded-xl border border-border bg-card px-3 py-5 text-center transition hover:border-primary/60 ${
                  wide ? 'col-span-2 sm:col-span-2' : ''
                }`}
              >
                <Icon className="size-8 text-primary" strokeWidth={1.4} aria-hidden="true" />
                <span className="text-sm font-medium text-foreground">{label}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={150} className="flex flex-col gap-8 lg:pl-14">
          <div className="flex flex-col gap-4">
            <Eyebrow>My Tools</Eyebrow>
            <h2 className="font-serif text-4xl font-medium text-foreground md:text-5xl">Công cụ đã sử dụng</h2>
            <p className="max-w-md leading-relaxed text-foreground/85">
              Ứng dụng đa dạng công cụ để học tập và sáng tạo
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {tools.map((tool) => (
              <li
                key={tool.name}
                className="flex min-h-28 flex-col items-center justify-center gap-3 rounded-xl border border-border bg-card px-3 py-5 text-center transition hover:border-primary/60"
              >
                <Image src={tool.logo} alt="" width={32} height={32} unoptimized className="size-8 object-contain" />
                <span className="text-sm font-medium text-foreground">{tool.name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
