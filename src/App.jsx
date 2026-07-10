import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import RoutePlanning from './screens/RoutePlanning';
import OfficialVehicleRequirement from './screens/OfficialVehicleRequirement';
import ROVehicleAllocation from './screens/ROVehicleAllocation';
import Dashboard from './screens/Dashboard';
import VehicleTracking from './screens/VehicleTracking';
import VehicleRequisition from './screens/VehicleRequisition';
import {
  SectorOfficerAppointment,
  SectorMagistrateAppointment,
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
        return <Dashboard onNavigate={setActiveScreen} />;
      case 'route-planning':
        return <RoutePlanning />;
      case 'official-vehicle-req':
        return <OfficialVehicleRequirement />;
      case 'ro-vehicle-allocation':
        return <ROVehicleAllocation />;
      case 'vehicle-requisition':
        return <VehicleRequisition />;
      case 'sector-officer':
        return <SectorOfficerAppointment onNext={(nextScreen) => setActiveScreen(nextScreen)} />;
      case 'sector-magistrate':
        return <SectorMagistrateAppointment onNext={(nextScreen) => setActiveScreen(nextScreen)} />;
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
      case 'vehicle-tracking':
        return <VehicleTracking onNavigate={setActiveScreen} />;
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
        className="p-4 flex flex-column justify-content-between min-h-screen"
        style={{
          marginLeft: sidebarCollapsed ? '68px' : '240px',
          width: sidebarCollapsed ? 'calc(100% - 68px)' : 'calc(100% - 240px)',
          transition: 'margin-left 0.25s, width 0.25s'
        }}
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
              background: 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)',
              padding: '20px 28px',
              borderRadius: '16px',
              border: '1px solid #1e293b',
              marginBottom: '8px',
              boxSizing: 'border-box'
            }}
          >
            <div className="flex align-items-center gap-3">
              <span
                className="p-3 border-circle flex align-items-center justify-content-center"
                style={{ width: '48px', height: '48px', background: 'rgba(99,102,241,0.18)', color: '#c7d2fe' }}
              >
                <i className="pi pi-home text-xl"></i>
              </span>
              <div>
                <span className="text-lg font-bold block" style={{ color: '#f8fafc' }}>
                  मध्य प्रदेश राज्य निर्वाचन आयोग
                </span>
              </div>
            </div>
            {/* Profile */}
            <div className="flex align-items-center gap-2">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', textAlign: 'right' }}>
                <h5 className="m-0 text-sm font-bold" style={{ color: '#f8fafc' }}>
                  MPSEC
                </h5>
                <span style={{ fontSize: '11px', color: '#818cf8', fontWeight: 600 }}>
                  [प्रधान कार्यालय]
                </span>
              </div>
              <span
                className="border-circle flex align-items-center justify-content-center"
                style={{ 
                  width: '44px', 
                  height: '44px', 
                  background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
                  border: '2px solid rgba(129, 140, 248, 0.4)',
                  boxShadow: '0 2px 8px rgba(15, 23, 42, 0.15)',
                  color: '#f8fafc'
                }}
              >
                <i className="pi pi-user text-xl"></i>
              </span>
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
