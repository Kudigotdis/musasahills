export default function StatusDot({ status = 'offline' }) {
  const colors = {
    ok: 'dot-green',
    syncing: 'dot-amber',
    error: 'dot-red',
    offline: 'dot-grey'
  };
  return <span className={`status-dot ${colors[status] || colors.offline}`} title={status} />;
}
