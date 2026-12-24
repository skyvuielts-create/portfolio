'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowRight, CircleCheck } from 'lucide-react'
import { projects, type Project } from '@/lib/portfolio-data'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Eyebrow } from './eyebrow'
import { Reveal } from './reveal'

export function ProjectsSection() {
  const [selected, setSelected] = useState<Project | null>(null)

  return (
    <section id="projects" className="border-t border-border/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-24 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-4">
            <Eyebrow>My Projects</Eyebrow>
            <h2 className="font-serif text-4xl font-medium text-balance text-foreground md:text-5xl">
              6 Dự án học tập tiêu biểu
            </h2>
            <p className="font-medium text-foreground/90">
              Hành trình khám phá và ứng dụng công nghệ số trong học tập
            </p>
          </div>
          <a
            href="#achievements"
            className="flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:brightness-110"
          >
            Xem tất cả dự án
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </Reveal>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <li key={project.number}>
              <Reveal delay={i * 80}>
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="group flex w-full items-center gap-4 rounded-xl border border-border bg-card p-3 text-left transition hover:-translate-y-0.5 hover:border-primary/60 hover:gold-glow focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  <span className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={project.image}
                      alt=""
                      fill
                      sizes="112px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-2">
                    <span className="text-[15px] leading-snug font-medium text-foreground">
                      <span className="text-primary">{project.number}.</span> {project.title}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {project.lesson} – {project.section}
                    </span>
                  </span>
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-foreground/50 text-foreground transition group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                    <span className="sr-only">Xem chi tiết</span>
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="border-primary/30 bg-card text-card-foreground sm:max-w-lg">
          {selected && (
            <>
              <div className="relative -mx-4 -mt-4 aspect-[16/8] overflow-hidden rounded-t-xl">
                <Image src={selected.image} alt={selected.title} fill sizes="512px" className="object-cover" />
              </div>
              <DialogHeader>
                <p className="text-xs tracking-wider text-primary uppercase">
                  {selected.lesson} – {selected.section}
                </p>
                <DialogTitle className="font-serif text-2xl font-medium">
                  {selected.number}. {selected.title}
                </DialogTitle>
                <DialogDescription className="leading-relaxed text-muted-foreground">
                  {selected.summary}
                </DialogDescription>
              </DialogHeader>
              <ul className="flex flex-col gap-2.5">
                {selected.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2.5 text-sm text-foreground/90">
                    <CircleCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {o}
                  </li>
                ))}
              </ul>
              <p className="rounded-md border border-dashed border-border px-3 py-2 text-xs text-muted-foreground">
                Minh chứng sản phẩm (tệp, liên kết, hình ảnh) sẽ được cập nhật tại đây.
              </p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
