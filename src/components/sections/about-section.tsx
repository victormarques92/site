import { Container } from '@/components/ui/container';
import { highlightIcons } from '@/components/ui/icons';
import { SectionHeading } from '@/components/ui/section-heading';
import { highlights } from '@/data/content';

export function AboutSection() {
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
            eyebrow="Por que trabalhar comigo"
            title="Visão de produto com profundidade técnica."
            description="Mais do que escrever código, ajudo a transformar necessidades de negócio em soluções claras, sustentáveis e fáceis de evoluir."
          />
        </div>

        <ul className="grid gap-4">
          {highlights.map(item => {
            const Icon = highlightIcons[item.icon];

            return (
              <li
                key={item.id}
                className="border-line flex items-start gap-5 rounded-2xl border p-5"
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
