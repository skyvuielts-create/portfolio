import Image from 'next/image'
import { ArrowRight, Globe, Mail } from 'lucide-react'
import { profile, socials } from '@/lib/portfolio-data'
import { Eyebrow } from './eyebrow'
import { Reveal } from './reveal'

function SocialIcon({ icon }: { icon: string }) {
  if (icon === 'mail') return <Mail className="size-4" aria-hidden="true" />
  return (
    <span
      aria-hidden="true"
      className="size-4 bg-current"
      style={{ mask: `url(${icon}) center / contain no-repeat`, WebkitMask: `url(${icon}) center / contain no-repeat` }}
    />
  )
}

export function ContactSection() {
  return (
    <section id="contact" className="relative isolate overflow-hidden border-t border-border/60">
      <div className="absolute inset-y-0 right-0 -z-10 hidden w-1/3 lg:block">
        <Image src="/images/campus.png" alt="" fill sizes="33vw" className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-background to-background/20" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-2 lg:px-8">
        <Reveal className="flex flex-col gap-6">
          <Eyebrow>Contact</Eyebrow>
          <h2 className="font-serif text-5xl font-medium text-foreground md:text-6xl">Kết nối với tôi</h2>
          <p className="max-w-sm text-lg font-medium leading-relaxed text-foreground/90">
            Cảm ơn bạn đã dành thời gian khám phá Portfolio của tôi!
          </p>
          <p className="text-foreground/80">Hãy cùng nhau học hỏi, sáng tạo và phát triển.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:brightness-110"
            >
              Liên hệ ngay
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <ul className="flex items-center gap-2">
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={s.name}
                    className="flex size-9 items-center justify-center rounded-md text-foreground transition hover:bg-accent hover:text-primary"
                  >
                    <SocialIcon icon={s.icon} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="flex flex-col items-center gap-8 rounded-2xl border border-primary/30 bg-card/90 p-8 backdrop-blur sm:flex-row sm:items-center">
            <div className="relative size-36 shrink-0 overflow-hidden rounded-full border-2 border-primary/50">
              <Image
                src="/images/portrait.png"
                alt="Ảnh đại diện Vũ Quang Vinh"
                fill
                sizes="144px"
                className="object-cover object-top"
              />
            </div>
            <div className="flex flex-col gap-4 text-center sm:text-left">
              <div className="flex flex-col gap-1">
                <h3 className="font-serif text-3xl text-primary">{profile.name}</h3>
                <p className="text-sm text-foreground/85">Sinh viên {profile.cohort}</p>
                <p className="text-sm text-foreground/85">{profile.school}</p>
              </div>
              <ul className="flex flex-col gap-2 text-sm text-foreground/85">
                <li className="flex items-center justify-center gap-2 sm:justify-start">
                  <Mail className="size-4 text-primary" aria-hidden="true" />
                  <span>Email:</span>
                  <a href={`mailto:${profile.email}`} className="break-all hover:text-primary">
                    {profile.email}
                  </a>
                </li>
                <li className="flex items-center justify-center gap-2 sm:justify-start">
                  <Globe className="size-4 text-primary" aria-hidden="true" />
                  <span>Portfolio:</span>
                  <a
                    href={profile.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all hover:text-primary"
                  >
                    {profile.portfolioUrl}
                  </a>
                </li>
              </ul>
              <p className="font-serif text-xl text-foreground/80 italic">{"Let's connect and grow together!"}</p>
            </div>
          </div>
        </Reveal>
      </div>

      <footer className="border-t border-border/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-foreground/70 sm:flex-row lg:px-8">
          <p>© 2026 VŨ QUANG VINH | MY DIGITAL PORTFOLIO</p>
          <p>Learn. Create. Innovate. Be Responsible.</p>
        </div>
      </footer>
    </section>
  )
}
