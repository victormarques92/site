export function SkipLink({ label }: { label: string }) {
  return (
    <a href="#conteudo-principal" className="skip-link">
      {label}
    </a>
  );
}
