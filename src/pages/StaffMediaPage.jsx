import { StaffMediaManager } from '../components/gallery';
import StateGrid from '../components/shell/StateGrid';
import { stateGroups } from '../data/appMap';

export default function StaffMediaPage() {
  return (
    <>
      <StaffMediaManager />
      <StateGrid title="Gallery Wireframes" note="Gallery UI and media management prototypes" states={stateGroups.gallery} basePath="/gallery" />
    </>
  );
}
