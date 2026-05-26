import StateGrid from '../components/shell/StateGrid';
import { stateGroups } from '../data/appMap';

export default function GuestsPage() {
  return <StateGrid title="Guests" note="Guest directory, profiles, questionnaires, and maps" states={stateGroups.guests} basePath="/guests" />;
}
