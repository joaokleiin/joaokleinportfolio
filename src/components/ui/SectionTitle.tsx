import { clsx } from "clsx";

type SectionTitleProps = {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
};

export default function SectionTitle({
  label,
  title,
  subtitle,
  centered
}: SectionTitleProps) {
  return (
    <div className={clsx(centered && "mx-auto text-center")}>
      {label ? (
        <p className="font-mono text-xs uppercase tracking-widest text-brand-blue">
          {label}
        </p>
      ) : null}
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-primary md:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className={clsx("mt-3 max-w-xl text-base leading-relaxed text-text-secondary", centered && "mx-auto")}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
