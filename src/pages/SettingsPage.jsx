import { SettingsHub } from '../components/settings';
import StateGrid from '../components/shell/StateGrid';
import { stateGroups } from '../data/appMap';

export default function SettingsPage() {
  return (
    <>
      <SettingsHub />
      <StateGrid title="Settings Wireframes" note="Configuration and admin panel prototypes" states={stateGroups.settings} basePath="/settings" />
    </>
  );
}
