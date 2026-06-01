import React, { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip as ReTooltip, Legend as ReLegend } from 'recharts';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import KpiCard from '../components/KpiCard';
import {
  fetchKpis,
  fetchVehicleOwnershipData,
  fetchDistrictAllocationData,
  fetchVehicleRequirementData,
  fetchFinancialLiabilityData,
  fetchTransitFunnelData
} from '../services/dashboardService';

const COLORS = ['#10b981', '#fb923c']; // customized green and orange

export default function Dashboard({ onNavigate }) {
  const [kpis, setKpis] = useState({});
  const [vehicleOwnership, setVehicleOwnership] = useState([]);
  const [districtAlloc, setDistrictAlloc] = useState([]);
  const [vehicleReq, setVehicleReq] = useState([]);
  const [financialLiability, setFinancialLiability] = useState([]);
  const [transitFunnel, setTransitFunnel] = useState([]);

  useEffect(() => {
    // In a real app these would be async API calls.
    setKpis(fetchKpis());
    setVehicleOwnership(fetchVehicleOwnershipData());
    setDistrictAlloc(fetchDistrictAllocationData());
    setVehicleReq(fetchVehicleRequirementData());
    setFinancialLiability(fetchFinancialLiabilityData());
    setTransitFunnel(fetchTransitFunnelData());
  }, []);

  return (
    <div className="dashboard-container p-3 animate-fade-in">
      <div className="flex align-items-center justify-content-between flex-wrap gap-2" style={{ margin: '0 0 20px 0' }}>
        <h3 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 700, color: '#1e293b' }}>
          Logistics Command & Monitoring Dashboard
        </h3>
        <button
          type="button"
          onClick={() => onNavigate && onNavigate('vehicle-tracking')}
          className="flex align-items-center gap-2 border-none cursor-pointer font-bold text-sm transition-all"
          style={{
            color: '#ffffff',
            background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
            padding: '10px 18px',
            borderRadius: '10px',
            boxShadow: '0 6px 16px rgba(99,102,241,0.28)'
          }}
        >
          <span className="gps-pulse-dot" style={{ width: '8px', height: '8px', background: '#86efac' }}></span>
          <i className="pi pi-compass"></i>
          Live Vehicle Tracking
          <i className="pi pi-arrow-right text-xs"></i>
        </button>
      </div>

      {/* KPI Grid */}
      <div className="grid">
        {/* Row 1: Pre-Election & Planning */}
        <div className="col-12 sm:col-6 lg:col-3 p-2">
          <KpiCard title="Total Sectors" value={kpis.totalSectors} unit="Sectors" color="#6366f1" icon="pi pi-map" />
        </div>
        <div className="col-12 sm:col-6 lg:col-3 p-2">
          <KpiCard title="Route Creation Status" value={kpis.routeCreationStatus} unit="Sectors" color="#8b5cf6" icon="pi pi-directions" />
        </div>
        <div className="col-12 sm:col-6 lg:col-3 p-2">
          <KpiCard title="Sector Officer Readiness" value={kpis.sectorOfficerReadiness} unit="Appointed" color="#10b981" icon="pi pi-user-edit" />
        </div>
        <div className="col-12 sm:col-6 lg:col-3 p-2">
          <KpiCard title="Vehicle Acquisition & Coverage" value={kpis.vehicleAcquisitionCoverage} unit="Routes" color="#06b6d4" icon="pi pi-car" />
        </div>

        {/* Row 2: Reconciliation & Billing */}
        <div className="col-12 sm:col-6 md:col-4 p-2">
          <KpiCard title="Vehicles Fueled" value={kpis.vehiclesFueled} unit="Fueled" color="#f59e0b" icon="pi pi-tint" />
        </div>
        <div className="col-12 sm:col-6 md:col-4 p-2">
          <KpiCard title="Total Fuel Amount Due" value={kpis.totalFuelAmountDue} unit="" color="#22c55e" icon="pi pi-wallet" />
        </div>
        <div className="col-12 sm:col-12 md:col-4 p-2">
          <KpiCard title="Total Rent Amount Due" value={kpis.totalRentAmountDue} unit="" color="#fb923c" icon="pi pi-credit-card" />
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid mt-4">
        {/* 1. Vehicle Ownership Distribution (State-wide) */}
        <div className="col-12 md:col-6 lg:col-4 p-2">
          <div className="chart-card p-4 glass-panel" style={{ height: '100%' }}>
            <h4 style={{ margin: '0 0 16px 0', fontSize: '1.05rem', fontWeight: 700, color: '#334155' }}>
              Vehicle Ownership Distribution (State-wide)
            </h4>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={vehicleOwnership} dataKey="value" nameKey="type" cx="50%" cy="50%" outerRadius={70} label>
                  {vehicleOwnership.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <ReTooltip />
                <ReLegend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 2. District-wise Vehicle Allocation Status */}
        <div className="col-12 md:col-6 lg:col-4 p-2">
          <div className="chart-card p-4 glass-panel" style={{ height: '100%' }}>
            <h4 style={{ margin: '0 0 16px 0', fontSize: '1.05rem', fontWeight: 700, color: '#334155' }}>
              District-wise Vehicle Allocation Status
            </h4>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={districtAlloc} margin={{ top: 10, right: 10, left: -25, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="district" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} />
                <Bar name="Vehicles Acquired" dataKey="acquired" stackId="a" fill="#6366f1" />
                <Bar name="Vehicles Pending Allocation" dataKey="pending" stackId="a" fill="#fb923c" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 5. Vehicle Requirement Bar */}
        <div className="col-12 md:col-6 lg:col-4 p-2">
          <div className="chart-card p-4 glass-panel" style={{ height: '100%' }}>
            <h4 style={{ margin: '0 0 16px 0', fontSize: '1.05rem', fontWeight: 700, color: '#334155' }}>
              Vehicle Requirement by Type
            </h4>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={vehicleReq} margin={{ top: 10, right: 10, left: -25, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="type" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#818cf8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 2. State-wide Financial Liability Breakdown */}
        <div className="col-12 lg:col-6 p-2">
          <div className="chart-card p-4 glass-panel" style={{ height: '100%' }}>
            <h4 style={{ margin: '0 0 16px 0', fontSize: '1.05rem', fontWeight: 700, color: '#334155' }}>
              State-wide Financial Liability Breakdown
            </h4>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={financialLiability} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="district" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} label={{ value: 'Amount (in ₹ Lakhs)', angle: -90, position: 'insideLeft', style: { fontSize: 10, fill: '#64748b' } }} />
                <Tooltip formatter={(value) => [`₹${value} Lakhs`]} />
                <Legend verticalAlign="bottom" height={36} />
                <Bar name="Fuel Amount Due" dataKey="fuelAmount" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar name="Rent Amount Due" dataKey="rentAmount" fill="#fb923c" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 4. State-wide Transit Funnel (Live Execution) */}
        <div className="col-12 lg:col-6 p-2">
          <div className="chart-card p-4 glass-panel" style={{ height: '100%' }}>
            <h4 style={{ margin: '0 0 16px 0', fontSize: '1.05rem', fontWeight: 700, color: '#334155' }}>
              State-wide Transit Funnel (Live Execution)
            </h4>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={transitFunnel} margin={{ top: 10, right: 10, left: -25, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="stage" tick={{ fontSize: 9 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Area type="step" name="Vehicles" dataKey="count" stroke="#6366f1" fill="#818cf8" fillOpacity={0.4} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>


      </div>
    </div>
  );
}
