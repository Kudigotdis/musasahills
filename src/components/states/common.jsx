export function EmptyPlaceholder({ title }) {
  return (
    <section className="screen">
      <h2>{title}</h2>
      <p>This state has no data yet. Ready for implementation.</p>
    </section>
  );
}

export function MissingStatePlaceholder({ id }) {
  return (
    <section className="screen">
      <h2>State {id}</h2>
      <p>Wireframe exists in missing sets. Full implementation pending.</p>
      <p style={{ fontSize: 12, color: 'var(--color-text-tertiary)', marginTop: 8 }}>
        Refer to wireframe files for design specifications.
      </p>
    </section>
  );
}
