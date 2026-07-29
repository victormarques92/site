import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { projects } from '@/data/projects';

export function ResultsSection() {
  return (
    <section
      id="resultados"
      className="section-space border-line border-y bg-[#0c0c0c]"
      aria-labelledby="resultados-heading"
    >
      <Container>
        <SectionHeading
          id="resultados-heading"
          eyebrow="Projetos e impacto"
          title="Cases apresentados pelo problema, solução e resultado."
          description="Parte do meu trabalho é confidencial. Por isso, alguns cases são anonimizados, preservando clientes e regras de negócio sem esconder minha contribuição."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {projects.map(project => (
            <article key={project.id} className="card flex flex-col p-7">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-400">
                {project.tag}
              </span>
              <h3 className="mt-5 text-2xl font-semibold">{project.title}</h3>
              <p className="mt-4 text-sm leading-6 text-zinc-300">
                {project.text}
              </p>
              <div className="border-line my-7 border-y py-5">
                <p className="text-xs uppercase tracking-wider text-zinc-400">
                  Resultado
                </p>
                <p className="mt-2 font-medium text-orange-300">
                  {project.result}
                </p>
              </div>
              <ul className="mt-auto flex flex-wrap gap-2">
                {project.technologies.map(tech => (
                  <li
                    key={tech}
                    className="rounded-full bg-white/5 px-3 py-1 text-xs text-zinc-300"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
