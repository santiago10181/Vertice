export function SectionPanel({ id, labelledBy, className = '', tone = 'light', children }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={'editorial-block ' + (tone === 'blue' ? 'on-dark' : '')}>
      <div className={'wrap ' + className}>{children}</div>
    </section>
  );
}
