import { DayTimeline, ReservationForm, OnlineQueue, CancellationEngine, EventBlock } from '../bookings';
import { RateControls, RevenueProjections, NightAudit } from '../revenue';
import { PhysicalCount, ShoppingList } from '../stock';
import { DispatchPanel, TripLog, GateAccessLog } from '../transit';
import { AnalyticsDashboard } from '../analytics';
import { RoomListWrapper, GuestTabLedgerWrapper, CheckoutBillingWrapper, HousekeepingDashboardWrapper, ValidationErrors, PolicyRejection, FloorGuardrail, RoomsActionBar } from './roomStates';
import { LateCancellation, VisitorCapBreach, WeddingBeo, ConflictResolution } from './bookingStates';
import { EmptyStock } from './stockStates';
import { BottomDrawerPicker, DriverView } from './transitStates';
import { MaintenanceTicket, StaffLogin, CleanerView, UtilityLog } from './globalStates';
import { OccupancyTrends, RevenueBreakdown } from './analyticsStates';
import { SettingsHubState, AdminGapState, OperationsGapState, MissingFoundationState, FinanceExportState, StaffingAlertsState, BaselineState, ExecutionState, AdvancedControlsState, AdvancedAutomationState, GuestProfileState, GuestCompletionState, GalleryPublicState, GalleryAdminState, RolloutState, CloseoutState } from './placeholderStates';
import { EmptyPlaceholder, MissingStatePlaceholder } from './common';
import WireframeRenderer from './wireframeRenderer';
import wireframeData from '../../data/wireframeData';

export const stateComponents = {
  '1a': RoomListWrapper,
  '1b': GuestTabLedgerWrapper,
  '1c': CheckoutBillingWrapper,
  '1d': HousekeepingDashboardWrapper,
  '2a': DayTimeline,
  '2b': ReservationForm,
  '2c': ValidationErrors,
  '2d': PolicyRejection,
  '2e': OnlineQueue,
  '2f': CancellationEngine,
  '2g': LateCancellation,
  '2h': VisitorCapBreach,
  '2i': EventBlock,
  '3a': RateControls,
  '3b': RevenueProjections,
  '3c': FloorGuardrail,
  '3d': NightAudit,
  '4a': EmptyStock,
  '4b': PhysicalCount,
  '4c': ShoppingList,
  '4d': WeddingBeo,
  '5a': DispatchPanel,
  '5b': TripLog,
  '5c': BottomDrawerPicker,
  '5d': GateAccessLog,
  'g1': MaintenanceTicket,
  'g2': ConflictResolution,
  'g3': StaffLogin,
  'g4': DriverView,
  'g5': CleanerView,
  'g6': UtilityLog,
  '6a': AnalyticsDashboard,
  '6b': OccupancyTrends,
  '6c': RevenueBreakdown,
  'm1a': SettingsHubState,
  'm1b': AdminGapState,
  'm1c': OperationsGapState,
  'm2a': MissingFoundationState,
  'm2b': FinanceExportState,
  'm2c': StaffingAlertsState,
  'm3a': BaselineState,
  'm3b': ExecutionState,
  'm4a': AdvancedControlsState,
  'm4b': AdvancedAutomationState,
  'm5a': GuestProfileState,
  'm5b': GuestCompletionState,
  'm6a': GalleryPublicState,
  'm6b': GalleryAdminState,
  'm7a': RolloutState,
  'm7b': CloseoutState
};

export function resolveState(stateId) {
  const key = stateId?.toLowerCase();
  const Component = stateComponents[key];

  if (Component) {
    return { Component, type: 'mapped' };
  }

  const html = wireframeData[key?.toUpperCase()];
  if (html) {
    return { Component: WireframeRenderer, type: 'wireframe', props: { html } };
  }

  if (key?.startsWith('m')) {
    return { Component: MissingStatePlaceholder, type: 'missing', props: { id: stateId } };
  }

  return { Component: EmptyPlaceholder, type: 'empty', props: { title: `State ${stateId}` } };
}
