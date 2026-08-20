import React from 'react';
import { LoungeProvider, useLounge } from './context/LoungeContext';
import { Navbar } from './components/Navbar';
import { FloorPlanView } from './components/FloorPlanView';
import { PosTerminal } from './components/PosTerminal';
import { PaymentsHistoryView } from './components/PaymentsHistoryView';
import { ReservationsManager } from './components/ReservationsManager';
import { InventoryManager } from './components/InventoryManager';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { StaffShiftModal } from './components/StaffShiftModal';
import { PaymentModal } from './components/PaymentModal';
import { ReceiptModal } from './components/ReceiptModal';
import { AiAssistantDrawer } from './components/AiAssistantDrawer';

const MainDashboardContent: React.FC = () => {
  const { activeTab } = useLounge();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 pb-16">
        {activeTab === 'floor' && <FloorPlanView />}
        {activeTab === 'pos' && <PosTerminal />}
        {activeTab === 'payments' && <PaymentsHistoryView />}
        {activeTab === 'reservations' && <ReservationsManager />}
        {activeTab === 'inventory' && <InventoryManager />}
        {activeTab === 'analytics' && <AnalyticsDashboard />}
        {activeTab === 'staff' && <StaffShiftModal />}
      </main>

      {/* Global Modals & Drawers */}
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
