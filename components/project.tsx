import type { ReactNode } from 'react'

export function SiteLink({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} className="inline-flex items-baseline gap-1.5 text-base font-medium text-accent underline-offset-4 hover:underline focus-visible:outline-offset-4">{children}<span aria-hidden="true">↗</span></a>
}

export function Project({ title, children, href, label }: { title: string; children: string; href?: string; label?: string }) {
  return (
    <li>
      <article>
        <h3 className="font-serif text-[1.8rem] leading-tight tracking-tight">{title}</h3>
        <p className="mt-2 max-w-[66ch] text-[1.0625rem] leading-[1.6] text-body">{children}</p>
        {href && label && <div className="mt-3"><SiteLink href={href}>{label}</SiteLink></div>}
      </article>
    </li>
  )
}
