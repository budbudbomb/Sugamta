import React, { useState, useRef, useEffect } from 'react';
import { Dropdown } from 'primereact/dropdown';
import { InputText } from 'primereact/inputtext';
import { Toast } from 'primereact/toast';
import { getRequirements, subscribe, updateStatus as storeUpdateStatus } from '../services/vehicleReqStore';

// ─── Mock: RO Login Context ───────────────────────────────────────────────────
const RO_BLOCK = 'Sarangpur';
const RO_VK    = 'Govt. Excellence College, Sarangpur';

// ─── Acquired vehicle pool ────────────────────────────────────────────────────
const VEHICLE_POOL = [
  { regNo: 'MP09-CA-1001', type: 'SUV',     subType: 'Fortuner',        ownership: 'Govt',    driver: 'Ramesh Yadav',    contact: '94250-11001', ownerName: 'PWD (Public Works Dept)', ownerContact: '+91 75527 68212' },
  { regNo: 'MP09-CA-1002', type: 'SUV',     subType: 'Scorpio',         ownership: 'Private', driver: 'Suresh Patel',    contact: '94250-11002', ownerName: 'Suresh Travels', ownerContact: '+91 98260 12345' },
  { regNo: 'MP09-CA-1003', type: 'Jeep',    subType: 'Mahindra Jeep',   ownership: 'Govt',    driver: 'Mohan Singh',     contact: '94250-11003', ownerName: 'Forest Dept (Sarangpur)', ownerContact: '+91 75527 11000' },
  { regNo: 'MP09-CA-1004', type: 'Jeep',    subType: 'Tata Safari',     ownership: 'Private', driver: 'Dinesh Kumar',    contact: '94250-11004', ownerName: 'Dinesh Kumar (Self)', ownerContact: '+91 99933 44555' },
  { regNo: 'MP09-CA-1005', type: 'Sedan',   subType: 'Dzire',           ownership: 'Govt',    driver: 'Ankit Sharma',    contact: '94250-11005', ownerName: 'Tehsil Office', ownerContact: '+91 75527 99888' },
  { regNo: 'MP09-CA-1006', type: 'Sedan',   subType: 'Honda City',      ownership: 'Private', driver: 'Vikram Tiwari',   contact: '94250-11006', ownerName: 'Vikram Tiwari (Self)', ownerContact: '+91 88899 77666' },
  { regNo: 'MP09-CA-1007', type: 'Bus',     subType: 'TATA Bus',        ownership: 'Govt',    driver: 'Prakash Verma',   contact: '94250-11007', ownerName: 'MPSRTC (Rajgarh)', ownerContact: '+91 75527 55444' },
  { regNo: 'MP09-CA-1008', type: 'Minibus', subType: 'Force Traveller', ownership: 'Private', driver: 'Gopal Das',       contact: '94250-11008', ownerName: 'Das Tours & Travels', ownerContact: '+91 94250 11223' },
  { regNo: 'MP09-CA-1009', type: 'Minibus', subType: 'Tempo Traveller', ownership: 'Private', driver: 'Rajendra Nath',   contact: '94250-11009', ownerName: 'Nath Logistics', ownerContact: '+91 98260 99887' },
  { regNo: 'MP09-CA-1010', type: 'Bolero',  subType: 'Bolero Plus',     ownership: 'Govt',    driver: 'Santosh Mishra',  contact: '94250-11010', ownerName: 'Water Resources Dept', ownerContact: '+91 75527 33221' },
  { regNo: 'MP09-CA-1011', type: 'SUV',     subType: 'Thar',            ownership: 'Private', driver: 'Hemant Dubey',    contact: '94250-11011', ownerName: 'Hemant Dubey (Self)', ownerContact: '+91 99988 77766' },
  { regNo: 'MP09-CA-1012', type: 'Bolero',  subType: 'Bolero Neo',      ownership: 'Govt',    driver: 'Kailash Chouhan', contact: '94250-11012', ownerName: 'Zila Panchayat', ownerContact: '+91 75527 44556' },
];

// ─── Role definitions ─────────────────────────────────────────────────────────
const ROLES = [
  { id: 'ro',                shortLabel: 'RO',  label: 'Returning Officer',       icon: 'pi pi-user-plus',     color: '#6366f1', bg: 'rgba(99,102,241,0.09)',  border: 'rgba(99,102,241,0.3)'  },
  { id: 'aro',               shortLabel: 'ARO', label: 'Asst. Returning',         icon: 'pi pi-user',           color: '#10b981', bg: 'rgba(16,185,129,0.09)',  border: 'rgba(16,185,129,0.3)'  },
  { id: 'sector-officer',    shortLabel: 'SO',  label: 'Sector Officer',          icon: 'pi pi-sitemap',        color: '#8b5cf6', bg: 'rgba(139,92,246,0.09)',  border: 'rgba(139,92,246,0.3)'  },
  { id: 'sector-magistrate', shortLabel: 'SM',  label: 'Sector Magistrate',       icon: 'pi pi-briefcase',      color: '#ec4899', bg: 'rgba(236,72,153,0.09)',  border: 'rgba(236,72,153,0.3)'  },
  { id: 'observer',          shortLabel: 'OBS', label: 'Observer',                icon: 'pi pi-eye',            color: '#14b8a6', bg: 'rgba(20,184,166,0.09)',  border: 'rgba(20,184,166,0.3)'  },
  { id: 'flying-squad',      shortLabel: 'FST', label: 'Flying Squad',            icon: 'pi pi-bolt',           color: '#f59e0b', bg: 'rgba(245,158,11,0.09)',  border: 'rgba(245,158,11,0.3)'  },
  { id: 'master-trainers',   shortLabel: 'MT',  label: 'Master Trainers',         icon: 'pi pi-graduation-cap', color: '#0ea5e9', bg: 'rgba(14,165,233,0.09)',  border: 'rgba(14,165,233,0.3)'  },
  { id: 'video-surveillance',shortLabel: 'VST', label: 'Video Surveillance',      icon: 'pi pi-video',          color: '#f43f5e', bg: 'rgba(244,63,94,0.09)',   border: 'rgba(244,63,94,0.3)'   },
  { id: 'polling-party',     shortLabel: 'PP',  label: 'Polling Party',           icon: 'pi pi-map',            color: '#6366f1', bg: 'rgba(99,102,241,0.09)',  border: 'rgba(99,102,241,0.3)'  },
];

// ─── Mock route planning data (routes per sector, from the Route Planning page) ─
// Each entry represents one route created by the RO in route planning.
// In a real app this would come from the route planning store.
const ROUTE_PLANNING_DATA = [
  { 
    routeNo: 'R-1-01', sectorNo: '1', booths: ['101', '102', '103'], departureTime: '06:00 AM', vehicleCount: 2,
    timeline: [
      { type: 'booth', boothNo: '101', village: 'Barkhera',  location: 'Govt. Primary School Room 1',   distanceKm: 5,  arrivalTime: '06:25 AM' },
      { type: 'checkpoint', name: 'Checkpost NH-12', distanceKm: 7 },
      { type: 'booth', boothNo: '102', village: 'Khajuri',   location: 'Anganwadi Kendra Center',        distanceKm: 10, arrivalTime: '06:55 AM' },
      { type: 'booth', boothNo: '103', village: 'Misrod',    location: 'Community Center East Wing',     distanceKm: 14, arrivalTime: '07:20 AM' },
      { type: 'checkpoint', name: 'Sarangpur Toll Naka', distanceKm: 16 }
    ]
  },
  { 
    routeNo: 'R-1-02', sectorNo: '1', booths: ['104', '105'], departureTime: '06:30 AM', vehicleCount: 1,
    timeline: [
      { type: 'booth', boothNo: '104', village: 'Ratibad',    location: 'Govt. Middle School Room 2', distanceKm: 8,  arrivalTime: '07:00 AM' },
      { type: 'booth', boothNo: '105', village: 'Govindpura', location: 'Govt. High School Hall',     distanceKm: 13, arrivalTime: '07:30 AM' }
    ]
  },
  { routeNo: 'R-2-01', sectorNo: '2', booths: ['201', '202', '203'], departureTime: '06:00 AM', vehicleCount: 2, timeline: [] },
  { routeNo: 'R-2-02', sectorNo: '2', booths: ['204', '205'],        departureTime: '06:30 AM', vehicleCount: 1, timeline: [] },
  { routeNo: 'R-2-03', sectorNo: '2', booths: ['206'],               departureTime: '07:00 AM', vehicleCount: 1, timeline: [] },
  { routeNo: 'R-3-01', sectorNo: '3', booths: ['301', '302', '303'], departureTime: '06:00 AM', vehicleCount: 2, timeline: [] },
  { routeNo: 'R-3-02', sectorNo: '3', booths: ['304', '305'],        departureTime: '06:30 AM', vehicleCount: 1, timeline: [] },
  { routeNo: 'R-4-01', sectorNo: '4', booths: ['401', '402'],        departureTime: '06:00 AM', vehicleCount: 1, timeline: [] },
  { routeNo: 'R-4-02', sectorNo: '4', booths: ['403', '404', '405'], departureTime: '06:30 AM', vehicleCount: 2, timeline: [] },
];

const ROLE_META = Object.fromEntries(ROLES.map(r => [r.id, r]));

// ─── Normalize a store entry into the shape this component expects ─────────────
const fmtD = (d) => {
  if (!d) return '';
  if (typeof d === 'string') return d;
  return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};
const fmtT = (d) => {
  if (!d) return '';
  if (typeof d === 'string') return d;
  return new Date(d).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
};

const normalizeReq = (r) => ({
  id:              r.id,
  roleId:          r.roleId,
  qty:             r.quantity ?? r.qty ?? 1,
  vehicleType:     r.vehicleType,
  vehicleSubType:  r.vehicleSubType,
  dateFrom:        fmtD(r.dateFrom),
  dateTo:          fmtD(r.dateTo),
  departureTime:   fmtT(r.departureTime),
  remarks:         r.remarks || '',
  sectorNo:        r.sectorNo,
  zoneNo:          r.zoneNo,
  // RTO has already secured vehicles — all reqs are ready to allocate
  status:          'Requisitioned',
});

const buildInitialSlots = (reqs) => {
  const map = {};
  reqs.forEach((r) => {
    map[r.id] = Array.from({ length: r.qty }, (_, i) => ({
      slotIndex: i, regNo: '', driverName: '', driverContact: '', confirmed: false,
    }));
  });
  return map;
};

// ─── Static fallback data shown when no requirements have been added ──────────
const STATIC_REQUIREMENTS = [
  { id: 'REQ-001', roleId: 'ro',                qty: 1, vehicleType: 'SUV',     vehicleSubType: 'Fortuner',        dateFrom: '15 Nov 2026', dateTo: '17 Nov 2026', departureTime: '07:00 AM', remarks: 'For election day coordination', status: 'Requisitioned'       },
  { id: 'REQ-002', roleId: 'aro',               qty: 2, vehicleType: 'Jeep',    vehicleSubType: 'Mahindra Jeep',   dateFrom: '14 Nov 2026', dateTo: '17 Nov 2026', departureTime: '06:30 AM', remarks: '',                              status: 'Requisitioned'       },
  { id: 'REQ-003', roleId: 'sector-officer',    qty: 3, vehicleType: 'Sedan',   vehicleSubType: 'Dzire',           dateFrom: '15 Nov 2026', dateTo: '16 Nov 2026', departureTime: '08:00 AM', remarks: 'Sector coverage patrol',        status: 'Requisitioned'       },
  { id: 'REQ-004', roleId: 'sector-magistrate', qty: 2, vehicleType: 'SUV',     vehicleSubType: 'Scorpio',         dateFrom: '15 Nov 2026', dateTo: '16 Nov 2026', departureTime: '07:30 AM', remarks: '',                              status: 'Pending Requisition' },
  { id: 'REQ-005', roleId: 'observer',          qty: 3, vehicleType: 'Sedan',   vehicleSubType: 'Honda City',      dateFrom: '14 Nov 2026', dateTo: '17 Nov 2026', departureTime: '09:00 AM', remarks: 'District observer deployment',  status: 'Requisitioned'       },
  { id: 'REQ-006', roleId: 'flying-squad',      qty: 4, vehicleType: 'Bolero',  vehicleSubType: 'Bolero Plus',     dateFrom: '13 Nov 2026', dateTo: '17 Nov 2026', departureTime: '05:00 AM', remarks: 'Quick response team',           status: 'Requisitioned'       },
  { id: 'REQ-007', roleId: 'master-trainers',   qty: 2, vehicleType: 'Minibus', vehicleSubType: 'Force Traveller', dateFrom: '10 Nov 2026', dateTo: '13 Nov 2026', departureTime: '08:00 AM', remarks: 'Training centre transport',     status: 'Requisitioned'       },
  { id: 'REQ-008', roleId: 'video-surveillance',qty: 3, vehicleType: 'Bolero',  vehicleSubType: 'Bolero Neo',      dateFrom: '15 Nov 2026', dateTo: '17 Nov 2026', departureTime: '06:00 AM', remarks: 'Camera unit deployment',        status: 'Pending Requisition' },
];

// ─── Main Component ───────────────────────────────────────────────────────────
export default function ROVehicleAllocation() {
  const toast = useRef(null);

  // Decide starting data: use live store if it has entries, else fall back to static mocks
  const getInitialReqs = () => {
    const live = getRequirements();
    return live.map(normalizeReq);
  };

  const [requirements, setRequirements] = useState(getInitialReqs);
  const [slots, setSlots]               = useState(() => buildInitialSlots(getInitialReqs()));
  const [activeRoleId, setActiveRoleId] = useState('ro');
  const [activeSector, setActiveSector] = useState('1');
  const [activeZone, setActiveZone] = useState('1');
  const [fstLevel, setFstLevel] = useState('Block');
  const [activePollingSector, setActivePollingSector] = useState('1');

  // Subscribe to store changes so adding a req in OfficialVehicleRequirement
  // immediately appears here (works because both screens are mounted in the same SPA).
  useEffect(() => {
    const unsub = subscribe((storeReqs) => {
      const normalized = storeReqs.map(normalizeReq);
      setRequirements(normalized);
      // Ensure every new req has slots initialised (don't wipe existing slots)
      setSlots(prev => {
        const next = { ...prev };
        normalized.forEach(r => {
          if (!next[r.id]) {
            next[r.id] = Array.from({ length: r.qty }, (_, i) => ({
              slotIndex: i, regNo: '', driverName: '', driverContact: '', confirmed: false,
            }));
          }
        });
        // Remove slots for deleted reqs
        const ids = new Set(normalized.map(r => r.id));
        Object.keys(next).forEach(k => { if (!ids.has(k)) delete next[k]; });
        return next;
      });
    });
    return unsub;
  }, []);

  const activeRole = ROLE_META[activeRoleId];

  // For polling-party: generate synthetic requirements from route planning data
  const pollingPartyReqs = activeRoleId === 'polling-party'
    ? ROUTE_PLANNING_DATA
        .filter(route => route.sectorNo === activePollingSector)
        .map(route => ({
          id: `PP-${route.routeNo}`,
          roleId: 'polling-party',
          qty: 1,
          vehicleType: 'Minibus',
          vehicleSubType: 'Force Traveller',
          dateFrom: '15 Nov 2026',
          dateTo: '15 Nov 2026',
          departureTime: route.departureTime,
          remarks: `Booths: ${route.booths.join(', ')}`,
          sectorNo: route.sectorNo,
          routeNo: route.routeNo,
          status: 'Requisitioned',
        }))
    : [];

  const roleReqs = activeRoleId === 'polling-party'
    ? pollingPartyReqs
    : requirements.filter(r => {
        if (r.roleId !== activeRoleId) return false;
        if (activeRoleId === 'sector-officer') return r.sectorNo === activeSector;
        if (activeRoleId === 'sector-magistrate') return r.zoneNo === activeZone;
        if (activeRoleId === 'flying-squad') {
          if (fstLevel === 'Zone') return r.zoneNo === activeZone;
          return !r.zoneNo;
        }
        return true;
      });

  // Stats
  const total     = requirements.length;
  const allocated = requirements.filter(r => r.status === 'Allocated').length;
  const pending   = requirements.filter(r => r.status === 'Pending Requisition').length;
  const ready     = requirements.filter(r => r.status === 'Requisitioned').length;



  const getExistingSlots = (prev, reqId) => prev[reqId] || [{ slotIndex: 0, regNo: '', confirmed: false }];

  const updateSlot = (reqId, slotIdx, field, value) => {
    setSlots(prev => ({
      ...prev,
      [reqId]: getExistingSlots(prev, reqId).map(s => s.slotIndex === slotIdx ? { ...s, [field]: value, confirmed: false } : s),
    }));
  };

  const handleRegNoSelect = (reqId, slotIdx, regNo) => {
    setSlots(prev => ({
      ...prev,
      [reqId]: getExistingSlots(prev, reqId).map(s =>
        s.slotIndex === slotIdx
          ? { ...s, regNo, confirmed: false }
          : s
      ),
    }));
  };

  // Confirm ALL slots for a requirement at once (single button for polling-party)
  const handleConfirmAll = (reqId, cardSlots) => {
    const unassigned = cardSlots.filter(s => !s.regNo);
    if (unassigned.length > 0) {
      toast.current.show({ severity: 'warn', summary: 'Missing Vehicle', detail: `Please select a registration number for all ${cardSlots.length} vehicle${cardSlots.length > 1 ? 's' : ''}.`, life: 2500 });
      return;
    }
    const updatedSlots = cardSlots.map(s => ({ ...s, confirmed: true }));
    setSlots(prev => ({ ...prev, [reqId]: updatedSlots }));
    toast.current.show({ severity: 'success', summary: 'All Vehicles Confirmed', detail: `${updatedSlots.length} vehicle${updatedSlots.length > 1 ? 's' : ''} allocated successfully.`, life: 2500 });
    setRequirements(prev => prev.map(r => r.id === reqId ? { ...r, status: 'Allocated' } : r));
  };

  // Confirm a single slot (for non-polling-party roles)
  const handleConfirmSlot = (reqId, slotIdx) => {
    const existingSlots = slots[reqId] || [{ slotIndex: 0, regNo: '', confirmed: false }];
    const slot = existingSlots.find(s => s.slotIndex === slotIdx);
    if (!slot?.regNo) {
      toast.current.show({ severity: 'warn', summary: 'Missing Vehicle', detail: 'Please select a registration number first.', life: 2500 });
      return;
    }
    const updatedSlots = existingSlots.map(s => s.slotIndex === slotIdx ? { ...s, confirmed: true } : s);
    setSlots(prev => ({ ...prev, [reqId]: updatedSlots }));
    toast.current.show({ severity: 'success', summary: 'Vehicle Confirmed', detail: `${slot.regNo} allocated successfully.`, life: 2000 });
    if (updatedSlots.every(s => s.confirmed)) {
      setRequirements(prev => prev.map(r => r.id === reqId ? { ...r, status: 'Allocated' } : r));
    }
  };

  const handleEditSlot = (reqId, slotIdx) => {
    setSlots(prev => ({
      ...prev,
      [reqId]: getExistingSlots(prev, reqId).map(s => s.slotIndex === slotIdx ? { ...s, confirmed: false } : s),
    }));
    setRequirements(prev => prev.map(r => r.id === reqId && r.status === 'Allocated' ? { ...r, status: 'Requisitioned' } : r));
  };

  // Reset all slots for a requirement (un-allocate everything)
  const handleEditAll = (reqId) => {
    setSlots(prev => ({
      ...prev,
      [reqId]: getExistingSlots(prev, reqId).map(s => ({ ...s, confirmed: false })),
    }));
    setRequirements(prev => prev.map(r => r.id === reqId && r.status === 'Allocated' ? { ...r, status: 'Requisitioned' } : r));
  };

  const getAvailableVehicles = (reqId, slotIdx, vehicleType) => {
    const usedInReq = (slots[reqId] || []).filter(s => s.slotIndex !== slotIdx && s.regNo).map(s => s.regNo);
    return VEHICLE_POOL
      .filter(v => v.type === vehicleType && !usedInReq.includes(v.regNo))
      .map(v => ({ label: v.regNo, value: v.regNo }));
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>
      <Toast ref={toast} position="top-right" />

      {/* ── Header ── */}
      <div className="flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="m-0 font-bold text-3xl" style={{
            background: 'linear-gradient(135deg, #6366f1 0%, #6366f1 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>
            RO Vehicle Allocation
          </h2>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: '#64748b', display: 'flex', alignItems: 'center', gap: 8 }}>
            <i className="pi pi-map-marker" style={{ color: '#6366f1', fontSize: 12 }} />
            Block: <strong style={{ color: '#6366f1' }}>{RO_BLOCK}</strong>
            &nbsp;·&nbsp;
            <i className="pi pi-building" style={{ color: '#6366f1', fontSize: 12 }} />
            <strong style={{ color: '#6366f1' }}>{RO_VK}</strong>
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <StatPill count={total}     label="Total"       color="#6366f1" bg="rgba(99,102,241,0.08)"  border="rgba(99,102,241,0.2)"  />
          <StatPill count={pending}   label="Pending RTO" color="#f59e0b" bg="rgba(245,158,11,0.08)"  border="rgba(245,158,11,0.2)"  />
          <StatPill count={ready}     label="Ready"       color="#0ea5e9" bg="rgba(14,165,233,0.08)"  border="rgba(14,165,233,0.2)"  />
          <StatPill count={allocated} label="Allocated"   color="#10b981" bg="rgba(16,185,129,0.08)"  border="rgba(16,185,129,0.2)"  />
        </div>
      </div>

      {/* ── Progress bar ── */}
      <div style={{ background: '#fff', borderRadius: 14, padding: '14px 20px', border: '1px solid #f1f5f9', marginBottom: 20, boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#475569' }}>Allocation Progress</span>
          <span style={{ fontSize: 12, fontWeight: 800, color: '#6366f1' }}>{allocated}/{total} requirements fully allocated</span>
        </div>
        <div style={{ background: '#f1f5f9', borderRadius: 99, height: 8, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${total ? (allocated / total) * 100 : 0}%`, background: 'linear-gradient(90deg, #6366f1, #10b981)', borderRadius: 99, transition: 'width 0.5s ease' }} />
        </div>
      </div>

      {/* ── Role Selector (Block-circle style) ── */}
      <div style={{ background: '#fff', borderRadius: 16, padding: '18px 20px', border: '1px solid #f1f5f9', marginBottom: 24, boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 16 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#6366f1', display: 'inline-block' }} />
          <span style={{ fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Select Role</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-evenly' }}>
          {ROLES.map(role => {
            const isActive     = activeRoleId === role.id;
            const roleReqsAll  = requirements.filter(r => r.roleId === role.id);
            const hasReqs      = roleReqsAll.length > 0;
            // All vehicle slots across all reqs for this role
            const allSlots     = roleReqsAll.flatMap(r => slots[r.id] || []);
            const segCount     = allSlots.length > 0 ? allSlots.length : 1;
            const ringSize = 70, radius = 31;
            const circumference = 2 * Math.PI * radius;
            const gapArc = 5;
            const segArc = circumference / segCount;
            const dash = Math.max(segArc - gapArc, 1);
            const INDIGO = '#6366f1';
            const INDIGO_DARK = '#4f46e5';
            return (
              <button
                key={role.id}
                onClick={() => setActiveRoleId(role.id)}
                style={{
                  border: 'none', cursor: 'pointer', background: 'transparent',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                  padding: '4px 6px', outline: 'none', width: 84, flexShrink: 0,
                }}
              >
                {/* Ring + inner circle */}
                <span style={{ position: 'relative', width: ringSize, height: ringSize, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width={ringSize} height={ringSize} viewBox={`0 0 ${ringSize} ${ringSize}`} style={{ position: 'absolute', top: 0, left: 0, transform: 'rotate(-90deg)' }}>
                    {hasReqs ? (
                      Array.from({ length: segCount }).map((_, i) => (
                        <circle
                          key={i}
                          cx={ringSize/2} cy={ringSize/2} r={radius}
                          fill="none"
                          stroke="#cbd5e1"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeDasharray={`${dash} ${circumference - dash}`}
                          strokeDashoffset={-i * segArc}
                        />
                      ))
                    ) : (
                      <circle cx={ringSize/2} cy={ringSize/2} r={radius} fill="none" stroke="#e2e8f0" strokeWidth="3.5" />
                    )}
                  </svg>
                  {/* Inner circle with initial */}
                  <span style={{
                    width: 52, height: 52, borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: isActive ? `linear-gradient(135deg, ${INDIGO} 0%, ${INDIGO_DARK} 100%)` : '#f8fafc',
                    border: isActive ? `2px solid #818cf8` : '2px solid #e2e8f0',
                    boxShadow: isActive ? `0 6px 16px rgba(99,102,241,0.25)` : 'none',
                    transition: 'all 0.2s ease',
                    fontSize: 20, fontWeight: 800,
                    color: isActive ? '#fff' : (hasReqs ? INDIGO : '#94a3b8'),
                  }}>
                    {role.shortLabel.charAt(0)}
                  </span>
                </span>
                {/* Short label */}
                <span style={{ fontSize: 11, fontWeight: 700, color: isActive ? INDIGO_DARK : (hasReqs ? '#334155' : '#94a3b8'), textAlign: 'center' }}>
                  {role.shortLabel}
                </span>
                <span style={{ fontSize: 9, color: '#94a3b8', fontWeight: 500, textAlign: 'center', marginTop: -6, maxWidth: 76, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {role.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>


      {/* ── Role Header strip ── */}
      <div style={{
        background: `linear-gradient(120deg, #eef2ff 0%, #fff 100%)`,
        border: `1.5px solid #e0e7ff`,
        borderRadius: 12, padding: '12px 18px', marginBottom: 18,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: '#6366f1', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 4px 12px rgba(99,102,241,0.2)` }}>
            <i className={activeRole.icon} style={{ color: '#fff', fontSize: 16 }} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 15, color: '#1e293b' }}>{activeRole.label}</div>
            <div style={{ fontSize: 11, color: '#6366f1', fontWeight: 600 }}>{roleReqs.length} vehicle requirement{roleReqs.length !== 1 ? 's' : ''}</div>
          </div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {/* Sector/Zone Pickers */}
          {activeRole.id === 'sector-officer' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: 11, fontWeight: 800, color: '#64748b', marginRight: '2px' }}>SECTOR</span>
              {['1', '2', '3', '4'].map(sec => {
                const count = requirements.filter(r => r.roleId === activeRole.id && r.sectorNo === sec).reduce((sum, r) => sum + parseInt(r.qty || 1, 10), 0);
                return (
                  <div key={sec} style={{ position: 'relative' }}>
                    <button
                      onClick={() => setActiveSector(sec)}
                      style={{
                        width: 32, height: 32, borderRadius: '50%',
                        border: activeSector === sec ? 'none' : '1px solid #cbd5e1',
                        background: activeSector === sec ? '#6366f1' : '#fff',
                        color: activeSector === sec ? '#fff' : '#475569',
                        fontWeight: 800, fontSize: 13, cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: activeSector === sec ? '0 2px 6px rgba(99,102,241,0.3)' : 'none',
                        transition: 'all 0.2s', outline: 'none'
                      }}
                    >
                      {sec}
                    </button>
                    {count > 0 && (
                      <div style={{ position: 'absolute', top: -4, right: -4, background: '#ef4444', color: '#fff', fontSize: 8, fontWeight: 800, minWidth: 14, height: 14, borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 3px', border: '1.5px solid #fff' }}>
                        {count}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {activeRole.id === 'sector-magistrate' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: 11, fontWeight: 800, color: '#64748b', marginRight: '2px' }}>ZONE</span>
              {['1', '2', '3', '4'].map(z => {
                const count = requirements.filter(r => r.roleId === activeRole.id && r.zoneNo === z).reduce((sum, r) => sum + parseInt(r.qty || 1, 10), 0);
                return (
                  <div key={z} style={{ position: 'relative' }}>
                    <button
                      onClick={() => setActiveZone(z)}
                      style={{
                        width: 32, height: 32, borderRadius: '50%',
                        border: activeZone === z ? 'none' : '1px solid #cbd5e1',
                        background: activeZone === z ? '#ec4899' : '#fff',
                        color: activeZone === z ? '#fff' : '#475569',
                        fontWeight: 800, fontSize: 13, cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: activeZone === z ? '0 2px 6px rgba(236,72,153,0.3)' : 'none',
                        transition: 'all 0.2s', outline: 'none'
                      }}
                    >
                      {z}
                    </button>
                    {count > 0 && (
                      <div style={{ position: 'absolute', top: -4, right: -4, background: '#ef4444', color: '#fff', fontSize: 8, fontWeight: 800, minWidth: 14, height: 14, borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 3px', border: '1.5px solid #fff' }}>
                        {count}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {activeRole.id === 'flying-squad' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', background: '#f1f5f9', borderRadius: 8, padding: 2 }}>
                <button onClick={() => setFstLevel('Block')} style={{ background: fstLevel === 'Block' ? '#fff' : 'transparent', color: fstLevel === 'Block' ? '#0f172a' : '#64748b', boxShadow: fstLevel === 'Block' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none', border: 'none', borderRadius: 6, padding: '4px 10px', fontSize: 10, fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s' }}>Block-Level</button>
                <button onClick={() => setFstLevel('Zone')} style={{ background: fstLevel === 'Zone' ? '#fff' : 'transparent', color: fstLevel === 'Zone' ? '#f59e0b' : '#64748b', boxShadow: fstLevel === 'Zone' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none', border: 'none', borderRadius: 6, padding: '4px 10px', fontSize: 10, fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s' }}>Zone-Level</button>
              </div>
              {fstLevel === 'Zone' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: 1, height: 20, background: '#e2e8f0' }} />
                  {['1', '2', '3', '4'].map(z => {
                    const count = requirements.filter(r => r.roleId === activeRole.id && r.zoneNo === z).reduce((sum, r) => sum + parseInt(r.qty || 1, 10), 0);
                    return (
                      <div key={z} style={{ position: 'relative' }}>
                        <button
                          onClick={() => setActiveZone(z)}
                          style={{
                            width: 30, height: 30, borderRadius: '50%',
                            border: activeZone === z ? 'none' : '1px solid #cbd5e1',
                            background: activeZone === z ? '#f59e0b' : '#fff',
                            color: activeZone === z ? '#fff' : '#475569',
                            fontWeight: 800, fontSize: 12, cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: activeZone === z ? '0 2px 6px rgba(245,158,11,0.3)' : 'none',
                            transition: 'all 0.2s', outline: 'none'
                          }}
                        >
                          {z}
                        </button>
                        {count > 0 && (
                          <div style={{ position: 'absolute', top: -3, right: -3, background: '#ef4444', color: '#fff', fontSize: 7, fontWeight: 800, minWidth: 12, height: 12, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 2px', border: '1.5px solid #fff' }}>
                            {count}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeRole.id === 'polling-party' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: 11, fontWeight: 800, color: '#64748b', marginRight: '2px' }}>SECTOR</span>
              {['1', '2', '3', '4'].map(sec => {
                const routeCount = ROUTE_PLANNING_DATA.filter(r => r.sectorNo === sec).length;
                return (
                  <div key={sec} style={{ position: 'relative' }}>
                    <button
                      onClick={() => setActivePollingSector(sec)}
                      style={{
                        width: 32, height: 32, borderRadius: '50%',
                        border: activePollingSector === sec ? 'none' : '1px solid #cbd5e1',
                        background: activePollingSector === sec ? '#6366f1' : '#fff',
                        color: activePollingSector === sec ? '#fff' : '#475569',
                        fontWeight: 800, fontSize: 13, cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: activePollingSector === sec ? '0 2px 6px rgba(99,102,241,0.35)' : 'none',
                        transition: 'all 0.2s', outline: 'none'
                      }}
                    >
                      {sec}
                    </button>
                    {routeCount > 0 && (
                      <div style={{ position: 'absolute', top: -4, right: -4, background: '#6366f1', color: '#fff', fontSize: 8, fontWeight: 800, minWidth: 14, height: 14, borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 3px', border: '1.5px solid #fff' }}>
                        {routeCount}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

        </div>
      </div>

      {/* ── Cards ── */}
      {roleReqs.length === 0 ? (
        <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #f1f5f9', padding: '48px', textAlign: 'center', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <div style={{ width: 60, height: 60, borderRadius: 16, background: '#eef2ff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
            <i className={activeRole.icon} style={{ color: '#6366f1', fontSize: 24 }} />
          </div>
          <div style={{ fontWeight: 700, fontSize: 14, color: '#475569', marginBottom: 6 }}>No requirements for {activeRole.label}</div>
          <div style={{ fontSize: 12, color: '#94a3b8' }}>Add vehicle requirements from the "Add vehicle requirements" page.</div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: activeRole.id === 'polling-party' ? 'repeat(auto-fill, minmax(340px, 1fr))' : 'repeat(4, 1fr)', gap: 20, alignItems: 'start' }}>
          {roleReqs.flatMap(req => {
            // ── Polling Party: one card per ROUTE (may have multiple vehicle slots) ──
            if (req.roleId === 'polling-party' && req.routeNo) {
              const routeData = ROUTE_PLANNING_DATA.find(r => r.routeNo === req.routeNo);
              const vehicleCount = routeData?.vehicleCount || req.qty || 1;
              const timeline = routeData?.timeline || [];
              const lastBoothDist = [...timeline].reverse().find(t => t.type === 'booth')?.distanceKm;
              const totalRoundTrip = lastBoothDist ? lastBoothDist * 2 : null;

              // Derive a short route display number (e.g. "R-1-01" → "1", "R-1-02" → "2")
              const routeDisplayNum = (() => {
                const parts = req.routeNo.split('-');
                return parts[parts.length - 1].replace(/^0+/, '') || parts[parts.length - 1];
              })();

              // Build/extend slots for all required vehicles
              const existingSlots = slots[req.id] || [];
              const cardSlots = Array.from({ length: vehicleCount }, (_, i) =>
                existingSlots.find(s => s.slotIndex === i) || { slotIndex: i, regNo: '', confirmed: false }
              );
              const allConfirmed = cardSlots.every(s => s.confirmed);
              const anyConfirmed = cardSlots.some(s => s.confirmed);

              return [(
                <div key={req.id} style={{
                  borderRadius: 16,
                  border: `1.5px solid ${allConfirmed ? 'rgba(16,185,129,0.3)' : '#e8e8f0'}`,
                  background: '#fff',
                  overflow: 'hidden',
                  boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                }}>
                  {/* Accent stripe */}
                  <div style={{ height: 3, background: allConfirmed ? 'linear-gradient(90deg,#10b981,#34d399)' : 'linear-gradient(90deg,#6366f1,#818cf8)' }} />

                  {/* ── Card Header ── */}
                  <div style={{ padding: '14px 18px 12px', borderBottom: '1px solid #f1f5f9' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        {/* Circular route number badge */}
                        <div style={{
                          width: 44, height: 44, borderRadius: '50%', flexShrink: 0,
                          background: allConfirmed ? 'linear-gradient(135deg,#10b981,#059669)' : 'linear-gradient(135deg,#6366f1,#4f46e5)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          boxShadow: allConfirmed ? '0 4px 12px rgba(16,185,129,0.35)' : '0 4px 12px rgba(99,102,241,0.35)',
                        }}>
                          <span style={{ color: '#fff', fontWeight: 900, fontSize: 18, lineHeight: 1 }}>{routeDisplayNum}</span>
                        </div>
                        <div>
                          <div style={{ fontSize: 12, fontWeight: 700, color: '#1e293b', display: 'flex', alignItems: 'center', gap: 6 }}>
                            Route {routeDisplayNum}
                            {allConfirmed && (
                              <span style={{ background: '#dcfce7', color: '#16a34a', fontSize: 9, fontWeight: 800, padding: '2px 7px', borderRadius: 99, border: '1px solid #bbf7d0' }}>
                                ✓ Allocated
                              </span>
                            )}
                          </div>
                          <div style={{ fontSize: 11, color: '#64748b', fontWeight: 500, marginTop: 2 }}>
                            {req.vehicleType}{req.vehicleSubType ? ` · ${req.vehicleSubType}` : ''} &nbsp;·&nbsp;
                            <span style={{ color: '#6366f1', fontWeight: 700 }}>{vehicleCount} vehicle{vehicleCount > 1 ? 's' : ''}</span>
                          </div>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right', flexShrink: 0 }}>
                        <div style={{ fontSize: 10, color: '#94a3b8', fontWeight: 500 }}>{req.dateFrom} → {req.dateTo}</div>
                      </div>
                    </div>

                    {/* Info pills row */}
                    <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
                      <InfoPill icon="pi pi-clock" text={`Dep: ${req.departureTime}`} color="#6366f1" />
                      <InfoPill icon="pi pi-map" text={`${routeData?.booths?.length || '—'} Booths`} />
                      {totalRoundTrip && <InfoPill icon="pi pi-arrows-h" text={`~${totalRoundTrip} km round trip`} color="#0ea5e9" />}
                    </div>
                  </div>

                  {/* ── Vehicle Allocation Slots ── */}
                  <div style={{ padding: '14px 18px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {cardSlots.map((slot, si) => {
                      const availableVehicles = getAvailableVehicles(req.id, slot.slotIndex, req.vehicleType);
                      const poolVehicle = slot.regNo ? VEHICLE_POOL.find(v => v.regNo === slot.regNo) : null;
                      const isSlotConfirmed = slot.confirmed;

                      return (
                        <div key={si} style={{
                          borderRadius: 10,
                          border: isSlotConfirmed ? '1px solid rgba(16,185,129,0.35)' : '1px solid #e0e7ff',
                          background: isSlotConfirmed ? '#f0fdf4' : '#f9f8ff',
                          overflow: 'hidden',
                        }}>
                          {/* Slot header */}
                          <div style={{
                            padding: '7px 12px',
                            borderBottom: isSlotConfirmed ? '1px solid rgba(16,185,129,0.15)' : '1px solid #eef2ff',
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                          }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                              <div style={{
                                width: 20, height: 20, borderRadius: 6,
                                background: isSlotConfirmed ? '#10b981' : '#6366f1',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                              }}>
                                <i className={isSlotConfirmed ? 'pi pi-check' : 'pi pi-car'} style={{ color: '#fff', fontSize: 9 }} />
                              </div>
                              <span style={{ fontSize: 10, fontWeight: 800, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                                Vehicle {si + 1}
                              </span>
                              {/* Vehicle type / subtype chip next to label */}
                              <span style={{ fontSize: 9, color: '#6366f1', fontWeight: 700, background: '#e0e7ff', padding: '1px 6px', borderRadius: 4 }}>
                                {req.vehicleType}{req.vehicleSubType ? ` · ${req.vehicleSubType}` : ''}
                              </span>
                            </div>
                          </div>

                          {/* Slot body */}
                          <div style={{ padding: '10px 12px' }}>
                            {/* Registration Dropdown */}
                            <div style={{ marginBottom: isSlotConfirmed ? 0 : 10 }}>
                              <SlotLabel text="Registration No." />
                              {isSlotConfirmed ? (
                                <div style={{ fontWeight: 800, fontSize: 13, color: '#1e293b' }}>{slot.regNo}</div>
                              ) : (
                                <Dropdown
                                  value={slot.regNo || null}
                                  options={availableVehicles}
                                  onChange={e => handleRegNoSelect(req.id, slot.slotIndex, e.value)}
                                  placeholder="Select from pool"
                                  className="w-full p-inputtext-sm"
                                  style={{ borderRadius: 8, border: '1.5px solid #e0e7ff', fontFamily: 'inherit', fontSize: 11 }}
                                  showClear={!!slot.regNo}
                                  filter
                                />
                              )}
                            </div>

                            {/* Vehicle details — appears after reg is selected */}
                            {poolVehicle && (
                              <div style={{
                                marginTop: 8,
                                background: isSlotConfirmed ? '#fff' : '#eef2ff',
                                border: `1px solid ${isSlotConfirmed ? 'rgba(16,185,129,0.2)' : '#e0e7ff'}`,
                                borderRadius: 8,
                                overflow: 'hidden',
                              }}>
                                {/* Sub-type + ownership + dept row */}
                                <div style={{ padding: '8px 10px', borderBottom: '1px solid #eef2ff', display: 'flex', gap: 5, flexWrap: 'wrap', alignItems: 'center' }}>
                                  <InfoPill icon="pi pi-tag" text={poolVehicle.subType} />
                                  <InfoPill icon="pi pi-building" text={poolVehicle.ownership === 'Govt' ? '🏛️ Govt' : '🚗 Private'} />
                                </div>

                                {/* Owner details */}
                                <div style={{ padding: '8px 10px', borderBottom: poolVehicle.ownerName ? '1px solid #eef2ff' : 'none' }}>
                                  <div style={{ fontSize: 9, fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>Owner Details</div>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 4 }}>
                                    <i className="pi pi-user" style={{ color: '#6366f1', fontSize: 11 }} />
                                    <span style={{ fontSize: 12, fontWeight: 700, color: '#334155' }}>{poolVehicle.ownerName || '—'}</span>
                                  </div>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                                    <i className="pi pi-phone" style={{ color: '#6366f1', fontSize: 11 }} />
                                    <span style={{ fontSize: 12, color: '#475569' }}>{poolVehicle.ownerContact || '—'}</span>
                                  </div>
                                </div>

                                {/* Document buttons */}
                                <div style={{ padding: '8px 10px', display: 'flex', gap: 6 }}>
                                  <button
                                    onClick={() => toast.current.show({ severity: 'info', summary: 'Fitness Certificate', detail: `Viewing certificate for ${slot.regNo}`, life: 2000 })}
                                    style={{
                                      flex: 1, padding: '5px 8px', borderRadius: 6, cursor: 'pointer', outline: 'none',
                                      border: '1px solid #c7d2fe', background: '#eef2ff',
                                      color: '#6366f1', fontWeight: 700, fontSize: 10,
                                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
                                    }}
                                  >
                                    <i className="pi pi-file-check" style={{ fontSize: 10 }} />
                                    Fitness Certificate
                                  </button>
                                  <button
                                    onClick={() => toast.current.show({ severity: 'info', summary: 'Vehicle Insurance', detail: `Viewing insurance for ${slot.regNo}`, life: 2000 })}
                                    style={{
                                      flex: 1, padding: '5px 8px', borderRadius: 6, cursor: 'pointer', outline: 'none',
                                      border: '1px solid #bae6fd', background: '#f0f9ff',
                                      color: '#0284c7', fontWeight: 700, fontSize: 10,
                                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
                                    }}
                                  >
                                    <i className="pi pi-shield" style={{ fontSize: 10 }} />
                                    Vehicle Insurance
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* ── Single Confirm All / Edit All button ── */}
                  <div style={{ padding: '12px 18px 16px' }}>
                    {allConfirmed ? (
                      <button
                        onClick={() => handleEditAll(req.id)}
                        style={{
                          width: '100%', padding: '9px', borderRadius: 8, border: '1px solid #d1fae5',
                          background: '#fff', color: '#059669', fontWeight: 700, fontSize: 11, cursor: 'pointer',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, outline: 'none',
                        }}
                      >
                        <i className="pi pi-pencil" style={{ fontSize: 11 }} />
                        Edit Allocation
                      </button>
                    ) : (
                      <button
                        onClick={() => handleConfirmAll(req.id, cardSlots)}
                        style={{
                          width: '100%', padding: '9px', borderRadius: 8, border: 'none',
                          background: 'linear-gradient(135deg,#6366f1,#4f46e5)',
                          color: '#fff', fontWeight: 700, fontSize: 11, cursor: 'pointer',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                          boxShadow: '0 3px 12px rgba(99,102,241,0.35)', outline: 'none',
                        }}
                      >
                        <i className="pi pi-check-circle" style={{ fontSize: 12 }} />
                        Confirm & Allocate{vehicleCount > 1 ? ` All ${vehicleCount} Vehicles` : ' Vehicle'}
                      </button>
                    )}
                  </div>

                  {timeline.length > 0 && (
                    <div style={{ borderTop: '1px solid #e0e7ff', background: 'linear-gradient(180deg, #fafafe 0%, #f7f6ff 100%)', padding: '14px 16px 16px' }}>
                      {/* Header */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <div style={{ width: 16, height: 16, borderRadius: 5, background: 'linear-gradient(135deg,#6366f1,#4f46e5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <i className="pi pi-map" style={{ color: '#fff', fontSize: 8 }} />
                          </div>
                          <span style={{ fontSize: 10, fontWeight: 800, color: '#4338ca', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                            Route Sequence
                          </span>
                        </div>
                        {totalRoundTrip && (
                          <span style={{ fontSize: 10, fontWeight: 700, color: '#0284c7', background: '#e0f2fe', padding: '2px 9px', borderRadius: 99, border: '1px solid #bae6fd' }}>
                            ↔ ~{totalRoundTrip} km round trip
                          </span>
                        )}
                      </div>

                      {/* Column headers */}
                      <div style={{ display: 'flex', alignItems: 'center', paddingBottom: 6, marginBottom: 4, borderBottom: '1px solid #e0e7ff' }}>
                        <div style={{ width: 28, flexShrink: 0 }} />
                        <div style={{ flex: 1, fontSize: 8, fontWeight: 800, color: '#818cf8', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Station / Waypoint</div>
                        <div style={{ width: 48, textAlign: 'center', fontSize: 8, fontWeight: 800, color: '#818cf8', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Dist</div>
                        <div style={{ width: 54, textAlign: 'center', fontSize: 8, fontWeight: 800, color: '#818cf8', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Arrival</div>
                      </div>

                      {/* Timeline rows — all stops including start */}
                      <div style={{ position: 'relative' }}>
                        {/* Vertical connector line — sits behind all rows */}
                        <div style={{
                          position: 'absolute',
                          left: 13,
                          top: 10,
                          bottom: 10,
                          width: 2,
                          background: 'linear-gradient(180deg, #ef4444 0%, #60a5fa 40%, #10b981 100%)',
                          borderRadius: 2,
                          opacity: 0.25,
                        }} />

                        {/* START row */}
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 10, position: 'relative' }}>
                          {/* Dot column — fixed 28px, dot is centered at 14px from left */}
                          <div style={{ width: 28, flexShrink: 0, display: 'flex', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
                            <div style={{
                              width: 12, height: 12, borderRadius: '50%',
                              background: '#ef4444',
                              border: '2.5px solid #fff',
                              boxShadow: '0 0 0 2px rgba(239,68,68,0.3), 0 2px 6px rgba(239,68,68,0.3)',
                            }} />
                          </div>
                          {/* Content */}
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{
                              display: 'inline-flex', alignItems: 'center', gap: 5,
                              background: '#fff1f2', border: '1px solid #fecdd3',
                              borderRadius: 6, padding: '3px 9px',
                            }}>
                              <i className="pi pi-flag-fill" style={{ color: '#ef4444', fontSize: 8 }} />
                              <span style={{ fontSize: 10, fontWeight: 700, color: '#be123c' }}>Vitran Kendra</span>
                            </div>
                          </div>
                          {/* Dist */}
                          <div style={{ width: 48, textAlign: 'center', fontSize: 10, fontWeight: 700, color: '#64748b' }}>0 km</div>
                          {/* Arrival */}
                          <div style={{ width: 54, textAlign: 'center', fontSize: 10, fontWeight: 800, color: '#6366f1' }}>{req.departureTime}</div>
                        </div>

                        {timeline.map((item, idx) => {
                          const isBooth = item.type === 'booth';
                          const isLast = idx === timeline.length - 1;
                          return (
                            <div key={idx} style={{ display: 'flex', alignItems: 'center', marginBottom: isLast ? 0 : 10, position: 'relative' }}>
                              {/* Dot column */}
                              <div style={{ width: 28, flexShrink: 0, display: 'flex', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
                                {isBooth ? (
                                  <div style={{
                                    width: 11, height: 11, borderRadius: '50%',
                                    background: '#10b981',
                                    border: '2.5px solid #fff',
                                    boxShadow: '0 0 0 2px rgba(16,185,129,0.3)',
                                  }} />
                                ) : (
                                  <div style={{
                                    width: 9, height: 9, borderRadius: '50%',
                                    background: '#f59e0b',
                                    border: '2px solid #fff',
                                    boxShadow: '0 0 0 2px rgba(245,158,11,0.3)',
                                  }} />
                                )}
                              </div>

                              {/* Content */}
                              <div style={{ flex: 1, minWidth: 0 }}>
                                {isBooth ? (
                                  <div>
                                    <div style={{ fontSize: 11, fontWeight: 700, color: '#1e293b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                      <span style={{ color: '#6366f1', fontWeight: 800 }}>#{item.boothNo}</span>
                                      <span style={{ color: '#cbd5e1', margin: '0 4px' }}>·</span>
                                      {item.village}
                                    </div>
                                    <div style={{ fontSize: 9.5, color: '#94a3b8', marginTop: 1 }}>{item.location}</div>
                                  </div>
                                ) : (
                                  <div style={{
                                    display: 'inline-flex', alignItems: 'center', gap: 4,
                                    background: '#fffbeb', border: '1px solid #fde68a',
                                    borderRadius: 5, padding: '2px 7px',
                                  }}>
                                    <i className="pi pi-map-marker" style={{ color: '#d97706', fontSize: 8 }} />
                                    <span style={{ fontSize: 10, fontWeight: 600, color: '#92400e' }}>{item.name}</span>
                                  </div>
                                )}
                              </div>

                              {/* Dist */}
                              <div style={{ width: 48, textAlign: 'center' }}>
                                <span style={{
                                  fontSize: 10, fontWeight: 700,
                                  color: isBooth ? '#475569' : '#b45309',
                                  background: isBooth ? '#f8fafc' : '#fef9c3',
                                  border: `1px solid ${isBooth ? '#e2e8f0' : '#fde047'}`,
                                  borderRadius: 4, padding: '1px 4px',
                                }}>
                                  {item.distanceKm ? `${item.distanceKm} km` : '—'}
                                </span>
                              </div>

                              {/* Arrival */}
                              <div style={{ width: 54, textAlign: 'center' }}>
                                {isBooth && item.arrivalTime ? (
                                  <span style={{ fontSize: 10, fontWeight: 800, color: '#6366f1' }}>
                                    {item.arrivalTime}
                                  </span>
                                ) : (
                                  <span style={{ fontSize: 10, color: '#cbd5e1' }}>—</span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )];
            }

            // ── All other roles: one card per vehicle slot (existing logic) ──
            const reqSlots = slots[req.id] || [];
            const canAllocate = req.status === 'Requisitioned' || req.status === 'Allocated';

            return reqSlots.map(slot => {
              const availableVehicles = getAvailableVehicles(req.id, slot.slotIndex, req.vehicleType);
              const poolVehicle       = slot.regNo ? VEHICLE_POOL.find(v => v.regNo === slot.regNo) : null;
              const cardKey           = `${req.id}-slot-${slot.slotIndex}`;

              const isConfirmed = slot.confirmed;
              const isPending   = req.status === 'Pending Requisition';
              const cardBorder  = isConfirmed ? 'rgba(16,185,129,0.3)' : isPending ? 'rgba(245,158,11,0.3)' : '#e2e8f0';
              const stripeGrad  = isConfirmed ? 'linear-gradient(90deg,#10b981,#34d399)' : isPending ? 'linear-gradient(90deg,#f59e0b,#fbbf24)' : `linear-gradient(90deg, #6366f1, #818cf8)`;

              return (
                <div key={cardKey} style={{
                  borderRadius: 14,
                  border: `1.5px solid ${cardBorder}`,
                  background: '#fff',
                  overflow: 'hidden',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                }}>
                  {/* Top stripe */}
                  <div style={{ height: 3, background: stripeGrad }} />

                  {/* Card Header */}
                  <div style={{ padding: '12px 16px 10px', borderBottom: '1px solid #f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 12, color: '#1e293b', display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        {req.vehicleType} · <span style={{ color: '#64748b', fontWeight: 500 }}>{req.vehicleSubType}</span>
                        {req.sectorNo && !req.routeNo && (
                          <span style={{ background: '#c7d2fe', color: '#4338ca', padding: '2px 6px', borderRadius: 4, fontSize: 9, fontWeight: 700 }}>
                            Sector {req.sectorNo}
                          </span>
                        )}
                        {req.zoneNo && (
                          <span style={{ background: '#fce7f3', color: '#be185d', padding: '2px 6px', borderRadius: 4, fontSize: 9, fontWeight: 700 }}>
                            Zone {req.zoneNo}
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: 10, color: '#94a3b8', fontWeight: 500, marginTop: 2 }}>{req.dateFrom} → {req.dateTo}</div>
                    </div>
                    <StatusBadge status={isConfirmed ? 'Allocated' : req.status} />
                  </div>

                  {/* Timing & Remarks */}
                  <div style={{ padding: '8px 16px', borderBottom: '1px solid #f8fafc', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    <InfoPill icon="pi pi-clock" text={`Dept: ${req.departureTime}`} color="#6366f1" />
                    {req.remarks && <InfoPill icon="pi pi-comment" text={req.remarks} />}
                  </div>

                  {/* Confirmed slot view */}
                  {canAllocate && isConfirmed && (
                    <div style={{ padding: '10px 14px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#f0fdf4', border: '1px solid rgba(16,185,129,0.22)', borderRadius: 8, padding: '9px 12px' }}>
                        <div style={{ width: 24, height: 24, borderRadius: 7, background: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <i className="pi pi-check" style={{ color: '#fff', fontSize: 11 }} />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 700, fontSize: 12, color: '#1e293b' }}>{slot.regNo}</div>
                          <div style={{ fontSize: 10, color: '#64748b', marginTop: 2 }}>{slot.driverName} · 📞 {slot.driverContact}</div>
                          {poolVehicle && (
                            <div style={{ fontSize: 10, color: '#94a3b8', marginTop: 1 }}>
                              {poolVehicle.subType} · {poolVehicle.ownership === 'Govt' ? '🏛️ Govt' : '🚗 Private'}
                            </div>
                          )}
                        </div>
                        <button onClick={() => handleEditSlot(req.id, slot.slotIndex)} style={{ border: '1px solid #e2e8f0', background: '#fff', borderRadius: 6, color: '#64748b', cursor: 'pointer', padding: '4px 10px', fontSize: 10, fontWeight: 600, outline: 'none' }}>
                          Edit
                        </button>
                      </div>
                      {poolVehicle?.ownerName && (
                        <div style={{ marginTop: 12 }}>
                          <div style={{ fontSize: 10, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>Vehicle Owner Details</div>
                          <div style={{ border: '1px solid #10b981', borderRadius: 8, padding: '8px 12px', background: '#fff' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                              <i className="pi pi-user" style={{ color: '#475569', fontSize: 14 }} />
                              <span style={{ fontSize: 13, fontWeight: 700, color: '#334155' }}>{poolVehicle.ownerName}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                              <i className="pi pi-phone" style={{ color: '#475569', fontSize: 14 }} />
                              <span style={{ fontSize: 13, fontWeight: 600, color: '#475569' }}>{poolVehicle.ownerContact}</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Inline slot assignment */}
                  {canAllocate && !isConfirmed && (
                    <div style={{ padding: '10px 14px', display: 'flex', flexDirection: 'column', gap: 6 }}>
                      <div style={{ background: '#eef2ff', border: '1px solid #c7d2fe', borderRadius: 9, padding: '9px 10px' }}>
                        <div style={{ marginBottom: 6 }}>
                          <SlotLabel text="Registration No." />
                          <Dropdown
                            value={slot.regNo || null}
                            options={availableVehicles}
                            onChange={e => handleRegNoSelect(req.id, slot.slotIndex, e.value)}
                            placeholder="Select from pool"
                            className="w-full p-inputtext-sm"
                            style={{ borderRadius: 8, border: '1.5px solid #e0e7ff', fontFamily: 'inherit', fontSize: 11 }}
                            showClear={!!slot.regNo}
                            filter
                          />
                        </div>
                        {poolVehicle && (
                          <div style={{ marginBottom: 6 }}>
                            <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                              <InfoPill icon="pi pi-tag" text={poolVehicle.subType} />
                              <InfoPill icon="pi pi-building" text={poolVehicle.ownership === 'Govt' ? '🏛️ Govt' : '🚗 Private'} />
                            </div>
                            {poolVehicle.ownerName && (
                              <div style={{ marginTop: 8 }}>
                                <div style={{ fontSize: 10, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>Vehicle Owner Details</div>
                                <div style={{ border: '1px solid #10b981', borderRadius: 8, padding: '8px 12px', background: '#fff' }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                                    <i className="pi pi-user" style={{ color: '#475569', fontSize: 14 }} />
                                    <span style={{ fontSize: 13, fontWeight: 700, color: '#334155' }}>{poolVehicle.ownerName}</span>
                                  </div>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                    <i className="pi pi-phone" style={{ color: '#475569', fontSize: 14 }} />
                                    <span style={{ fontSize: 13, fontWeight: 600, color: '#475569' }}>{poolVehicle.ownerContact}</span>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                        <button
                          onClick={() => handleConfirmSlot(req.id, slot.slotIndex)}
                          style={{
                            width: '100%', padding: '8px', borderRadius: 8, border: 'none',
                            background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
                            color: '#fff', fontWeight: 700, fontSize: 11, cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                            boxShadow: '0 3px 10px rgba(99,102,241,0.3)', outline: 'none',
                          }}
                        >
                          <i className="pi pi-check-circle" style={{ fontSize: 12 }} />
                          Confirm & Allocate
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            });
          })}
        </div>
      )}
    </div>
  );
}


// ─── Helpers ──────────────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const cfg = {
    'Pending Requisition': { bg: 'rgba(245,158,11,0.1)',  color: '#d97706', border: 'rgba(245,158,11,0.3)',  text: 'Pending RTO'       },
    'Requisitioned':       { bg: 'rgba(14,165,233,0.1)',  color: '#0284c7', border: 'rgba(14,165,233,0.3)',  text: 'Ready to Allocate' },
    'Allocated':           { bg: 'rgba(16,185,129,0.1)',  color: '#059669', border: 'rgba(16,185,129,0.3)',  text: 'Allocated ✓'       },
  }[status] || {};
  return (
    <span style={{ background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}`, borderRadius: 99, padding: '3px 9px', fontSize: 10, fontWeight: 800, whiteSpace: 'nowrap' }}>
      {cfg.text}
    </span>
  );
}

function StatPill({ count, label, color, bg, border }) {
  return (
    <div style={{ background: bg, border: `1px solid ${border}`, borderRadius: 12, padding: '10px 16px', textAlign: 'center', minWidth: 76 }}>
      <div style={{ fontWeight: 900, fontSize: 20, color, lineHeight: 1 }}>{count}</div>
      <div style={{ fontSize: 10, fontWeight: 700, color: '#64748b', marginTop: 3 }}>{label}</div>
    </div>
  );
}

function InfoPill({ icon, text, color }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: '#f1f5f9', borderRadius: 7, padding: '3px 8px', fontSize: 10, fontWeight: 600, color: color || '#475569' }}>
      <i className={icon} style={{ fontSize: 9, color: color || '#6366f1' }} />
      {text}
    </span>
  );
}

function SlotLabel({ text }) {
  return <div style={{ fontSize: 9, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>{text}</div>;
}

