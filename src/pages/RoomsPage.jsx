import StateGrid from '../components/shell/StateGrid';
import { stateGroups } from '../data/appMap';

export default function RoomsPage() {
  return <StateGrid title="Rooms" note="Core room operations states" states={stateGroups.rooms} basePath="/rooms" />;
}