import StateGrid from '../components/shell/StateGrid';
import { stateGroups } from '../data/appMap';

export default function TransitPage() {
  return <StateGrid title="Transit" note="Dispatch and gatehouse states" states={stateGroups.transit} basePath="/transit" />;
}