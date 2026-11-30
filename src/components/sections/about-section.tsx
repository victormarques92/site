import { Container } from '@/components/ui/container';
import { highlightIcons } from '@/components/ui/icons';
import { SectionHeading } from '@/components/ui/section-heading';
import type { Dictionary } from '@/i18n';

export function AboutSection({ dict }: { dict: Dictionary }) {
  const { about } = dict;

  return (
    <section
      id="experiencia"
      className="section-space"
      aria-labelledby="experiencia-heading"
    >
      <Container className="grid gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            id="experiencia-heading"
            eyebrow={about.eyebrow}
            title={about.title}
            description={about.description}
          />
        </div>

        <ul className="grid gap-4">
          {about.items.map(item => {
            const Icon = highlightIcons[item.icon];

            return (
              <li
                key={item.id}
                className="flex items-start gap-5 rounded-2xl border border-line p-5"
              >
                <div className="mt-1 rounded-xl bg-orange-500/10 p-3 text-orange-400">
                  <Icon size={21} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-300">
                    {item.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
