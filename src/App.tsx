import React from 'react';
import { LoungeProvider, useLounge } from './context/LoungeContext';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { FloorPlanView } from './components/FloorPlanView';
import { PosTerminal } from './components/PosTerminal';
import { PaymentsHistoryView } from './components/PaymentsHistoryView';
import { ReservationsManager } from './components/ReservationsManager';
import { InventoryManager } from './components/InventoryManager';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { StaffShiftModal } from './components/StaffShiftModal';
import { AdminControlCenter } from './components/AdminControlCenter';
import { ServicesAmenitiesHub } from './components/ServicesAmenitiesHub';
import { PaymentModal } from './components/PaymentModal';
import { ReceiptModal } from './components/ReceiptModal';
import { AiAssistantDrawer } from './components/AiAssistantDrawer';

const MainDashboardContent: React.FC = () => {
  const { activeTab } = useLounge();

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 flex font-sans selection:bg-amber-500 selection:text-neutral-950">
      {/* Left-Hand System Navigation Menu */}
      <Sidebar />

      {/* Main Content Area (Offset by left sidebar on desktop) */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-72">
        {/* Top Operational Status Header */}
        <TopBar />

        {/* Dynamic Tab Workspace View */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto pb-20">
          {activeTab === 'floor' && <FloorPlanView />}
          {activeTab === 'pos' && <PosTerminal />}
          {activeTab === 'payments' && <PaymentsHistoryView />}
          {activeTab === 'reservations' && <ReservationsManager />}
          {activeTab === 'services' && <ServicesAmenitiesHub />}
          {activeTab === 'inventory' && <InventoryManager />}
          {activeTab === 'analytics' && <AnalyticsDashboard />}
          {activeTab === 'staff' && <StaffShiftModal />}
          {activeTab === 'admin' && <AdminControlCenter />}
        </main>
      </div>

      {/* Global Interactive Modals & Drawers */}
      <PaymentModal />
      <ReceiptModal />
      <AiAssistantDrawer />
    </div>
  );
};

export default function App() {
  return (
    <LoungeProvider>
      <MainDashboardContent />
    </LoungeProvider>
  );
}

