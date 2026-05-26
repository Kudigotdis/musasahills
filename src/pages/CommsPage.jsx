import StateGrid from '../components/shell/StateGrid';
import { stateGroups } from '../data/appMap';

export default function CommsPage() {
  return <StateGrid title="Communications" note="Messaging, templates, and broadcast states" states={stateGroups.comms} basePath="/comms" />;
}
