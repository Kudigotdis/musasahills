import StateGrid from '../components/shell/StateGrid';
import { stateGroups } from '../data/appMap';

export default function MissingPage() {
  return <StateGrid title="Missing Sets" note="Remaining wireframe closure states" states={stateGroups.missing} basePath="/missing" />;
}