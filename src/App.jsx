import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import RoutePlanning from './screens/RoutePlanning';
import Dashboard from './screens/Dashboard';
import {
  SectorOfficerAppointment,
  VehicleAcquisition,
  VehicleAllocation,
  TransitLog,
  VehicleRelease,
  FuelStationAssignment,
  FuelBillingPortal
} from './screens/SecondaryMocks';

function App() {
  const [activeScreen, setActiveScreen] = useState('dashboard');

  // Renders the specific screen based on active selection
  const renderContent = () => {
    switch (activeScreen) {
      case 'dashboard':
        return <Dashboard />;
      case 'route-planning':
        return <RoutePlanning />;
      case 'sector-officer':
        return <SectorOfficerAppointment onNext={(nextScreen) => setActiveScreen(nextScreen)} />;
      case 'vehicle-acquisition':
        return <VehicleAcquisition onNext={(nextScreen) => setActiveScreen(nextScreen)} />;
      case 'vehicle-allocation':
        return <VehicleAllocation onNext={(nextScreen) => setActiveScreen(nextScreen)} />;
      case 'transit-log':
        return <TransitLog onNext={(nextScreen) => setActiveScreen(nextScreen)} />;
      case 'vehicle-release':
        return <VehicleRelease />;
      case 'fuel-station':
        return <FuelStationAssignment onNext={(nextScreen) => setActiveScreen(nextScreen)} />;
      case 'fuel-billing':
        return <FuelBillingPortal />;
      default:
        return <Dashboard />;
    }
  };

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Pass collapsed state to Sidebar for width handling
  // Sidebar now receives collapsed and toggle function via props
  // Main content area gets a left margin matching sidebar width to avoid overlap
  return (
    <div className="grid m-0 p-0 min-h-screen" style={{ position: 'relative' }}>
      {/* 1. Left Sidebar Panel */}
      <Sidebar 
        activeScreen={activeScreen} 
        setActiveScreen={setActiveScreen} 
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />

      {/* 2. Right Main Dashboard Viewport */}
      <div 
        className="col-12 md:col-9 lg:col-10 p-4 flex flex-column justify-content-between min-h-screen"
        style={{ marginLeft: sidebarCollapsed ? '68px' : '240px', transition: 'margin-left 0.25s' }}
      >
        <div>
          {/* Dashboard Premium Top Header Banner */}
          <div
            style={{
              position: 'sticky',
              top: 0,
              zIndex: 10,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: 'linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%)',
              padding: '20px 28px',
              borderRadius: '16px',
              border: '1px solid #e2e8f0',
              marginBottom: '8px',
              boxSizing: 'border-box'
            }}
          >
            <div className="flex align-items-center gap-3">
              <span
                className="p-3 bg-indigo-50 text-indigo-600 border-circle flex align-items-center justify-content-center"
                style={{ width: '48px', height: '48px' }}
              >
                <i className="pi pi-home text-xl"></i>
              </span>
              <div>
                <span className="text-lg font-bold text-slate-800 block">
                  मध्य प्रदेश राज्य निर्वाचन आयोग
                </span>
              </div>
            </div>
            {/* Profile Info (moved from sidebar) */}
            <div className="flex align-items-center gap-2">
              <div
                className="flex align-items-center justify-content-center bg-indigo-900"
                style={{ height: '40px', minWidth: '60px', padding: '0 8px', borderRadius: '20px', background: '#312e81' }}
              >
                <span className="font-bold text-xs text-indigo-200">MPSEC</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <h5 className="m-0 text-slate-800 text-sm font-bold" style={{ color: '#1e293b' }}>
                  MPSEC
                </h5>
                <span
                  style={{ fontSize: '11px', color: '#4f46e5', fontWeight: 600 }}
                >
                  [प्रधान कार्यालय]
                </span>
              </div>
            </div>
          </div>
          {/* 3. Render Routed Dashboard Viewport Screen */}
          <div className="mt-2">
            {renderContent()}
          </div>
        </div>

        {/* Global Footer Notes */}
        <div className="text-center text-xs text-slate-400 border-top-1 border-slate-200 pt-4 mt-5" style={{ borderTop: '1px solid #e2e8f0' }}>
          Election Commission Transport Management Node • Authorized RO & DEO Administrative Workspace Console. Unauthorized access is highly prohibited under IPC Act.
        </div>
      </div>
    </div>
  );
}

export default App;
