import StateGrid from '../components/shell/StateGrid';
import { stateGroups } from '../data/appMap';

export default function RevenuePage() {
  return <StateGrid title="Revenue" note="Yield and audit states" states={stateGroups.revenue} basePath="/revenue" />;
}