export function SkeletonLine({ width = '100%', height = 14 }) {
  return (
    <div className="skeleton" style={{ width, height, borderRadius: 4 }} />
  );
}

export function SkeletonBlock({ width = '100%', height = 80 }) {
  return (
    <div className="skeleton" style={{ width, height, borderRadius: 8 }} />
  );
}

export function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <SkeletonBlock height={100} />
      <div style={{ padding: 10 }}>
        <SkeletonLine width="70%" />
        <SkeletonLine width="40%" />
        <SkeletonLine width="90%" />
      </div>
    </div>
  );
}

export function SkeletonScreen() {
  return (
    <div style={{ padding: 16 }}>
      <SkeletonLine width="50%" height={22} />
      <SkeletonLine width="30%" height={14} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 16 }}>
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    </div>
  );
}
