export function CategoryFilters({ categories, value, onChange, label = 'Filtrar por categoría', controls }) {
  return (
    <div role="group" aria-label={label} className="news-filters">
      {categories.map(({ id, label: text }) => (
        <button key={id} type="button" aria-pressed={value === id} aria-controls={controls} onClick={() => onChange(id)}>
          {text}
        </button>
      ))}
    </div>
  );
}
