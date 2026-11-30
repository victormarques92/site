import { Container } from '@/components/ui/container';
import { serviceIcons } from '@/components/ui/icons';
import { SectionHeading } from '@/components/ui/section-heading';
import type { Dictionary } from '@/i18n';

export function ServicesSection({ dict }: { dict: Dictionary }) {
  const { services } = dict;

  return (
    <section
      id="servicos"
      className="section-space"
      aria-labelledby="servicos-heading"
    >
      <Container>
        <SectionHeading
          id="servicos-heading"
          eyebrow={services.eyebrow}
          title={services.title}
          align="split"
          aside={services.aside}
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.items.map(service => {
            const Icon = serviceIcons[service.icon];

            return (
              <article
                key={service.id}
                className="card p-7 transition hover:-translate-y-1 hover:border-orange-500/30"
              >
                <Icon className="mb-8 text-orange-400" aria-hidden="true" />
                <h3 className="text-xl font-semibold">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-zinc-300">
                  {service.text}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
