export function SectionHeading({ id, eyebrow, heading, className = '' }) {
  return (
    <div className={className}>
      {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
      <h2 id={id} className="type-heading text-balance">{heading}</h2>
    </div>
  );
}
