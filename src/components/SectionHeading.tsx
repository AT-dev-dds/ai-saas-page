type SectionHeadingProps = {
  eyebrow: string
  title: string
  description: string
  align?: 'left' | 'center'
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const isCenter = align === 'center'

  return (
    <header className={isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="mb-4 inline-flex rounded-full border border-dark/15 px-3 py-1 font-figtree text-xs font-semibold uppercase tracking-[0.18em] text-dark/80">
        {eyebrow}
      </p>
      <h2
        className={`split-heading mb-4 font-poppins text-4xl font-semibold leading-[1.1] tracking-tight text-dark md:text-6xl ${
          isCenter ? '' : 'max-w-2xl'
        }`}
      >
        {title}
      </h2>
      <p className="font-inter text-base leading-relaxed text-dark/75 md:text-lg">{description}</p>
    </header>
  )
}
