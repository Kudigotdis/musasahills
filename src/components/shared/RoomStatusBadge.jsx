import Badge from './Badge';

export default function RoomStatusBadge({ status }) {
  return <Badge variant={status}>{status}</Badge>;
}
