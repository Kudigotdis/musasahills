import { Navigate, Route, Routes } from 'react-router-dom';
import ErrorBoundary from './components/shared/ErrorBoundary';
import PublicShell from './components/shell/PublicShell';
import StaffDashboard from './components/shell/StaffDashboard';
import FeedPage from './pages/FeedPage';
import ActivitiesFeedPage from './pages/ActivitiesFeedPage';
import BookingCalendarPage from './pages/BookingCalendarPage';
import AboutPage from './pages/AboutPage';
import EventsPage from './pages/EventsPage';
import WeddingsPage from './pages/WeddingsPage';
import GuestPortalPage from './pages/GuestPortalPage';
import GalleryPage from './pages/GalleryPage';
import MenuPage from './pages/MenuPage';
import MediaDetailPage from './pages/MediaDetailPage';
import RoomsPage from './pages/RoomsPage';
import RoomGalleryPage from './pages/RoomGalleryPage';
import BookingsPage from './pages/BookingsPage';
import RevenuePage from './pages/RevenuePage';
import StockPage from './pages/StockPage';
import TransitPage from './pages/TransitPage';
import GlobalPage from './pages/GlobalPage';
import MissingPage from './pages/MissingPage';
import GuestsPage from './pages/GuestsPage';
import CommsPage from './pages/CommsPage';
import StateDetailPage from './pages/StateDetailPage';
import AnalyticsPage from './pages/AnalyticsPage';
import SettingsPage from './pages/SettingsPage';
import StaffMediaPage from './pages/StaffMediaPage';

export default function App() {
  return (
    <ErrorBoundary>
    <Routes>
      <Route element={<PublicShell />}>
        <Route path="/" element={<FeedPage />} />
        <Route path="/activities" element={<ActivitiesFeedPage />} />
        <Route path="/rooms" element={<BookingCalendarPage />} />
        <Route path="/room-gallery" element={<RoomGalleryPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/weddings" element={<WeddingsPage />} />
        <Route path="/guest/*" element={<GuestPortalPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/media/:feed/:id" element={<MediaDetailPage />} />
      </Route>
      <Route path="/staff" element={<StaffDashboard />}>
        <Route index element={
          <div className="staff-dash-welcome">
            <h2>Staff Dashboard</h2>
            <p>Select a module from the left to manage Musasa Hills.</p>
          </div>
        } />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="rooms" element={<RoomsPage />} />
        <Route path="rooms/:stateId" element={<StateDetailPage />} />
        <Route path="bookings" element={<BookingsPage />} />
        <Route path="bookings/:stateId" element={<StateDetailPage />} />
        <Route path="revenue" element={<RevenuePage />} />
        <Route path="revenue/:stateId" element={<StateDetailPage />} />
        <Route path="stock" element={<StockPage />} />
        <Route path="stock/:stateId" element={<StateDetailPage />} />
        <Route path="transit" element={<TransitPage />} />
        <Route path="transit/:stateId" element={<StateDetailPage />} />
        <Route path="global" element={<GlobalPage />} />
        <Route path="global/:stateId" element={<StateDetailPage />} />
        <Route path="guests" element={<GuestsPage />} />
        <Route path="guests/:stateId" element={<StateDetailPage />} />
        <Route path="comms" element={<CommsPage />} />
        <Route path="comms/:stateId" element={<StateDetailPage />} />
        <Route path="gallery" element={<StaffMediaPage />} />
        <Route path="gallery/:stateId" element={<StateDetailPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="settings/:stateId" element={<StateDetailPage />} />
        <Route path="missing" element={<MissingPage />} />
        <Route path="missing/:stateId" element={<StateDetailPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </ErrorBoundary>
  );
}
