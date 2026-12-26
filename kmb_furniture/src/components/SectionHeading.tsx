type Props = { title: string; description?: string; as?: 'h1' | 'h2'; id?: string };

export function SectionHeading({ title, description, as: Tag = 'h2', id }: Props) {
  return (
    <div className="max-w-3xl">
      <Tag
        id={id}
        className={`reveal font-serif leading-[1.08] font-semibold tracking-[-0.015em] text-balance [overflow-wrap:anywhere] ${
          Tag === 'h1'
            ? 'text-[clamp(1.7rem,1rem+4.4vw,4rem)]'
            : 'text-[clamp(1.45rem,1.05rem+2.2vw,2.75rem)]'
        }`}
      >
        {title}
      </Tag>
      {description && (
        <p className="reveal mt-3 max-w-[62ch] text-[1.05rem] leading-relaxed text-muted">
          {description}
        </p>
      )}
    </div>
  );
}
