type SectionHeadingProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'start' | 'split';
  aside?: string;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'start',
  aside,
}: SectionHeadingProps) {
  if (align === 'split') {
    return (
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h2
            id={id}
            className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl"
          >
            {title}
          </h2>
        </div>
        {aside ? <p className="max-w-md text-zinc-300">{aside}</p> : null}
      </div>
    );
  }

  return (
    <header className="max-w-3xl">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2
        id={id}
        className="text-4xl font-semibold tracking-tight sm:text-5xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-zinc-300">{description}</p>
      ) : null}
    </header>
  );
}
