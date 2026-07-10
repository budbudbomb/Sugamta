import React, { useState, useRef, useCallback } from 'react';
import { Dropdown } from 'primereact/dropdown';
import { InputNumber } from 'primereact/inputnumber';
import { InputTextarea } from 'primereact/inputtextarea';
import { Calendar } from 'primereact/calendar';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { Tag } from 'primereact/tag';
import { upsertRequirement, removeRequirement, updateStatus } from '../services/vehicleReqStore';

// ─── Mock: Auto-detected from RO login ────────────────────────────────────────
const LOGGED_IN_BLOCK = 'Sarangpur';
const LOGGED_IN_VITRAN_KENDRA = 'Govt. Excellence College, Sarangpur';

// ─── Static Reference Data ────────────────────────────────────────────────────
const DISTRICTS = [
  { label: 'Rajgarh', value: 'Rajgarh' },
  { label: 'Bhopal', value: 'Bhopal' },
  { label: 'Vidisha', value: 'Vidisha' },
];

const VEHICLE_TYPES = [
  { label: 'SUV', value: 'SUV' },
  { label: 'Jeep', value: 'Jeep' },
  { label: 'Sedan', value: 'Sedan' },
  { label: 'Bus', value: 'Bus' },
  { label: 'Minibus', value: 'Minibus' },
  { label: 'Bolero', value: 'Bolero' },
];

const VEHICLE_SUBTYPES = {
  SUV:     [{ label: 'Fortuner', value: 'Fortuner' }, { label: 'Scorpio', value: 'Scorpio' }, { label: 'Thar', value: 'Thar' }],
  Jeep:    [{ label: 'Mahindra Jeep', value: 'Mahindra Jeep' }, { label: 'Willys', value: 'Willys' }, { label: 'Tata Safari', value: 'Tata Safari' }],
  Sedan:   [{ label: 'Honda City', value: 'Honda City' }, { label: 'Dzire', value: 'Dzire' }, { label: 'Etios', value: 'Etios' }],
  Bus:     [{ label: 'Ashok Leyland', value: 'Ashok Leyland' }, { label: 'TATA Bus', value: 'TATA Bus' }],
  Minibus: [{ label: 'Force Traveller', value: 'Force Traveller' }, { label: 'Tempo Traveller', value: 'Tempo Traveller' }],
  Bolero:  [{ label: 'Bolero Plus', value: 'Bolero Plus' }, { label: 'Bolero Neo', value: 'Bolero Neo' }],
};

// ─── Role Config ───────────────────────────────────────────────────────────────
const ROLES = [
  {
    id: 'ro',
    label: 'Returning Officer',
    shortLabel: 'RO',
    icon: 'pi pi-user-plus',
    color: '#6366f1',
    bg: 'rgba(99,102,241,0.09)',
    border: 'rgba(99,102,241,0.3)',
    fixedQty: false,
    showDistrict: false,
    showObserverCount: false,
  },
  {
    id: 'aro',
    label: 'Asst. Returning Officer',
    shortLabel: 'ARO',
    icon: 'pi pi-user',
    color: '#10b981',
    bg: 'rgba(16,185,129,0.09)',
    border: 'rgba(16,185,129,0.3)',
    fixedQty: false,
    showDistrict: false,
    showObserverCount: false,
  },
  {
    id: 'sector-officer',
    label: 'Sector Officer',
    shortLabel: 'SO',
    icon: 'pi pi-sitemap',
    color: '#8b5cf6',
    bg: 'rgba(139,92,246,0.09)',
    border: 'rgba(139,92,246,0.3)',
    fixedQty: false,
    showDistrict: false,
    showObserverCount: false,
  },
  {
    id: 'sector-magistrate',
    label: 'Sector Magistrate',
    shortLabel: 'SM',
    icon: 'pi pi-briefcase',
    color: '#ec4899',
    bg: 'rgba(236,72,153,0.09)',
    border: 'rgba(236,72,153,0.3)',
    fixedQty: false,
    showDistrict: false,
    showObserverCount: false,
  },
  {
    id: 'observer',
    label: 'Observer',
    shortLabel: 'OBS',
    icon: 'pi pi-eye',
    color: '#14b8a6',
    bg: 'rgba(20,184,166,0.09)',
    border: 'rgba(20,184,166,0.3)',
    fixedQty: false,
    showDistrict: false,
    showObserverCount: false,
  },
  {
    id: 'flying-squad',
    label: 'Flying Squad Team',
    shortLabel: 'FST',
    icon: 'pi pi-bolt',
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.09)',
    border: 'rgba(245,158,11,0.3)',
    fixedQty: false,
    showDistrict: false,
    showObserverCount: false,
  },
  {
    id: 'master-trainers',
    label: 'Master Trainers',
    shortLabel: 'MT',
    icon: 'pi pi-graduation-cap',
    color: '#0ea5e9',
    bg: 'rgba(14,165,233,0.09)',
    border: 'rgba(14,165,233,0.3)',
    fixedQty: false,
    showDistrict: false,
    showObserverCount: false,
  },
  {
    id: 'video-surveillance',
    label: 'Video Surveillance',
    shortLabel: 'VST',
    icon: 'pi pi-video',
    color: '#f43f5e',
    bg: 'rgba(244,63,94,0.09)',
    border: 'rgba(244,63,94,0.3)',
    fixedQty: false,
    showDistrict: false,
    showObserverCount: false,
  },
];

const emptyForm = () => ({
  district: 'Rajgarh',
  quantity: 1,
  observerCount: 1,
  vehicleType: null,
  vehicleSubType: null,
  dateFrom: null,
  dateTo: null,
  departureTime: null,
  remarks: '',
  sector: '1',
  zone: '1',
  fstLevel: 'Block',
});

// ─── Main Component ───────────────────────────────────────────────────────────
export default function OfficialVehicleRequirement() {
  const toast = useRef(null);
  const [activeRoleId, setActiveRoleId] = useState('ro');
  const [forms, setForms] = useState(() => {
    const init = {};
    ROLES.forEach((r) => { init[r.id] = emptyForm(); });
    return init;
  });
  const [requirements, setRequirements] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const activeRole = ROLES.find((r) => r.id === activeRoleId);
  const form = forms[activeRoleId];

  const setField = (field, value) => {
    setForms((prev) => {
      const updated = { ...prev[activeRoleId], [field]: value };
      if (field === 'vehicleType') updated.vehicleSubType = null;
      return { ...prev, [activeRoleId]: updated };
    });
  };

  const validate = () => {
    const r = activeRole;
    const f = form;
    if (r.showDistrict && !f.district) return 'Please select a District.';
    if (!f.vehicleType) return 'Please select a Vehicle Type.';
    if (!f.vehicleSubType) return 'Please select a Vehicle Sub-Type.';
    if (!f.dateFrom) return 'Please select a From Date.';
    if (!f.dateTo) return 'Please select a To Date.';
    if (f.dateTo < f.dateFrom) return 'To Date must be after From Date.';
    if (!f.departureTime) return 'Please select a Departure Time.';
    if (!r.fixedQty && (!f.quantity || f.quantity < 1)) return 'Quantity must be at least 1.';
    return null;
  };

  const handleSave = () => {
    const err = validate();
    if (err) {
      toast.current.show({ severity: 'warn', summary: 'Validation', detail: err, life: 3000 });
      return;
    }
    const f = form;
    const r = activeRole;
    const baseEntry = {
      roleId: r.id,
      roleLabel: r.label,
      shortLabel: r.shortLabel,
      color: r.color,
      bg: r.bg,
      border: r.border,
      icon: r.icon,
      district: f.district,
      vitranKendra: LOGGED_IN_VITRAN_KENDRA,
      block: LOGGED_IN_BLOCK,
      quantity: r.fixedQty ? 1 : f.quantity,
      observerCount: r.showObserverCount ? f.observerCount : null,
      vehicleType: f.vehicleType,
      vehicleSubType: f.vehicleSubType,
      dateFrom: f.dateFrom,
      dateTo: f.dateTo,
      departureTime: f.departureTime,
      remarks: f.remarks,
      status: 'Draft',
    };

    if (editingId) {
      const entry = { ...baseEntry, id: editingId, sectorNo: r.id === 'sector-officer' ? f.sector : null, zoneNo: r.id === 'sector-magistrate' ? f.zone : (r.id === 'flying-squad' && f.fstLevel === 'Zone' ? f.zone : null) };
      setRequirements((prev) => prev.map((req) => req.id === editingId ? entry : req));
      setEditingId(null);
      toast.current.show({ severity: 'success', summary: 'Updated', detail: `${r.label} requirement updated.`, life: 3000 });
      upsertRequirement(entry);
    } else {
      let entriesToAdd = [{
        ...baseEntry,
        id: `REQ-${Date.now()}`,
        sectorNo: r.id === 'sector-officer' ? f.sector : null,
        zoneNo: r.id === 'sector-magistrate' ? f.zone : (r.id === 'flying-squad' && f.fstLevel === 'Zone' ? f.zone : null)
      }];

      setRequirements((prev) => {
        let updated = [...prev];
        let msgs = [];
        entriesToAdd.forEach(entry => {
          const existingIdx = updated.findIndex((req) => 
            req.roleId === entry.roleId &&
            req.vehicleType === entry.vehicleType &&
            req.vehicleSubType === entry.vehicleSubType &&
            req.sectorNo === entry.sectorNo &&
            req.zoneNo === entry.zoneNo &&
            req.status === 'Draft'
          );
          if (existingIdx !== -1) {
            const exist = updated[existingIdx];
            updated[existingIdx] = {
              ...exist,
              quantity: exist.quantity + entry.quantity,
              remarks: exist.remarks && entry.remarks 
                ? `${exist.remarks}; ${entry.remarks}` 
                : (exist.remarks || entry.remarks || '')
            };
            msgs.push(`Added ${entry.quantity} more ${entry.vehicleSubType}${entry.sectorNo ? ` for Sector ${entry.sectorNo}` : ''}.`);
          } else {
            updated.push(entry);
            msgs.push(`Added ${r.label} requirement${entry.sectorNo ? ` for Sector ${entry.sectorNo}` : ''}.`);
          }
        });
        toast.current.show({ severity: 'success', summary: 'Added', detail: 'Requirements saved to summary.', life: 3000 });
        return updated;
      });
      entriesToAdd.forEach(entry => upsertRequirement(entry));
    }
    setForms((prev) => ({ 
      ...prev, 
      [activeRoleId]: {
        ...emptyForm(),
        sector: prev[activeRoleId].sector,
        zone: prev[activeRoleId].zone,
        fstLevel: prev[activeRoleId].fstLevel
      }
    }));
  };

  const handleEdit = (entry) => {
    setActiveRoleId(entry.roleId);
    setForms((prev) => ({
      ...prev,
      [entry.roleId]: {
        district: entry.district,
        quantity: entry.quantity,
        observerCount: entry.observerCount || 1,
        vehicleType: entry.vehicleType,
        vehicleSubType: entry.vehicleSubType,
        dateFrom: entry.dateFrom,
        dateTo: entry.dateTo,
        departureTime: entry.departureTime,
        remarks: entry.remarks,
        sector: entry.sectorNo || '1',
        zone: entry.zoneNo || '1',
        fstLevel: entry.roleId === 'flying-squad' && entry.zoneNo ? 'Zone' : 'Block',
      },
    }));
    setEditingId(entry.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Called by the card-level modal to save edits directly into the requirements list
  const handleUpdateReq = (updated) => {
    setRequirements((prev) => prev.map((r) => r.id === updated.id ? { ...r, ...updated } : r));
    upsertRequirement(updated); // sync to store
    toast.current.show({ severity: 'success', summary: 'Updated', detail: 'Requirement updated successfully.', life: 3000 });
  };

  const handleDelete = (id) => {
    setRequirements((prev) => prev.filter((r) => r.id !== id));
    removeRequirement(id); // sync to store
    if (editingId === id) { setEditingId(null); setForms((prev) => ({ ...prev, [activeRoleId]: emptyForm() })); }
    toast.current.show({ severity: 'info', summary: 'Removed', detail: 'Requirement deleted.', life: 2000 });
  };

  const handleSubmit = (id) => {
    setRequirements((prev) => prev.map((r) => r.id === id ? { ...r, status: 'Pending Requisition' } : r));
    updateStatus(id, 'Pending Requisition'); // sync to store
    toast.current.show({ severity: 'success', summary: 'Submitted', detail: 'Forwarded to vehicle requisition.', life: 3000 });
  };

  const fmtDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) : '—';
  const fmtTime = (d) => d ? new Date(d).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }) : '—';

  const draftCount = requirements.filter((r) => r.status === 'Draft').length;
  const submittedCount = requirements.filter((r) => r.status === 'Pending Requisition').length;

  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>
      <style>{`@keyframes modalIn { from { opacity: 0; transform: scale(0.95) translateY(8px); } to { opacity: 1; transform: scale(1) translateY(0); } }`}</style>
      <Toast ref={toast} position="top-right" />

      {/* ── Page Header ── */}
      <div className="flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="m-0 font-bold text-3xl" style={{
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
          }}>
            Add vehicle requirements
          </h2>
          <p className="text-slate-500 m-0 mt-1 text-sm font-medium flex align-items-center gap-2">
            <i className="pi pi-map-marker text-indigo-400" />
            Block: <strong style={{ color: '#6366f1' }}>{LOGGED_IN_BLOCK}</strong>
            &nbsp;·&nbsp;
            <i className="pi pi-building text-indigo-400" />
            Vitran Kendra: <strong style={{ color: '#6366f1' }}>{LOGGED_IN_VITRAN_KENDRA}</strong>
          </p>
        </div>
        <div className="flex gap-3">
          <StatBadge count={draftCount} label="Draft" color="#f59e0b" bg="rgba(245,158,11,0.1)" border="rgba(245,158,11,0.3)" />
          <StatBadge count={submittedCount} label="Submitted" color="#10b981" bg="rgba(16,185,129,0.1)" border="rgba(16,185,129,0.3)" />
        </div>
      </div>

      {/* ── Role Tab Bar (Block-circle style) ── */}
      <div style={{ background: '#fff', borderRadius: '16px', padding: '18px 20px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)', border: '1px solid #f1f5f9', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 16 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#6366f1', display: 'inline-block' }} />
          <span style={{ fontSize: 11, fontWeight: 700, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Select Role</span>
        </div>
        <div style={{ display: 'flex', gap: 0, flexWrap: 'wrap', justifyContent: 'space-evenly' }}>
          {ROLES.map((role) => {
            const isActive = activeRoleId === role.id;
            const roleReqs = requirements.filter((r) => r.roleId === role.id);
            const hasReqs = roleReqs.length > 0;
            const totalQty = roleReqs.reduce((sum, r) => sum + Number(r.quantity || r.qty || 1), 0);
            const segCount = totalQty > 0 ? totalQty : 1;
            const ringSize = 70, radius = 31;
            const circumference = 2 * Math.PI * radius;
            const gap = 5;
            const segArc = circumference / segCount;
            const dash = Math.max(segArc - gap, 1);
            const INDIGO = '#6366f1';
            const INDIGO_DARK = '#4f46e5';
            return (
              <button
                key={role.id}
                onClick={() => { setActiveRoleId(role.id); setEditingId(null); }}
                style={{
                  border: 'none', cursor: 'pointer', background: 'transparent',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                  padding: '4px 6px', outline: 'none', width: 84, flexShrink: 0,
                }}
              >
                {/* Ring + icon */}
                <span style={{ position: 'relative', width: ringSize, height: ringSize, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {/* Segmented SVG arc ring */}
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
                  {/* Inner circle */}
                  <span style={{
                    width: 52, height: 52, borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: isActive ? `linear-gradient(135deg, ${INDIGO} 0%, ${INDIGO_DARK} 100%)` : '#f8fafc',
                    border: isActive ? `2px solid #818cf8` : '2px solid #e2e8f0',
                    boxShadow: isActive ? `0 6px 16px rgba(99,102,241,0.25)` : 'none',
                    transition: 'all 0.2s ease',
                    fontSize: 20, fontWeight: 800,
                    color: isActive ? '#fff' : (requirements.some(r => r.roleId === role.id) ? INDIGO : '#94a3b8'),
                  }}>
                    {role.shortLabel.charAt(0)}
                  </span>
                </span>
                {/* Label */}
                <span style={{ fontSize: 11, fontWeight: 700, color: isActive ? INDIGO_DARK : '#334155', textAlign: 'center', whiteSpace: 'nowrap' }}>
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


      {/* ── Form Card ── */}
      <div style={{ background: '#fff', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)', border: `1.5px solid #e2e8f0`, marginBottom: '28px', overflow: 'hidden' }}>
        {/* Card Header */}
        <div style={{ background: `linear-gradient(120deg, #eef2ff 0%, #fff 100%)`, borderBottom: `1px solid #e2e8f0`, padding: '18px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 46, height: 46, borderRadius: 13, background: '#6366f1', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 4px 14px rgba(99,102,241,0.2)` }}>
              <i className={activeRole.icon} style={{ color: '#fff', fontSize: 18 }} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span style={{ fontWeight: 800, fontSize: 16, color: '#1e293b' }}>{activeRole.label}</span>
              </div>
              <div style={{ fontSize: 11, fontWeight: 600, color: '#6366f1', letterSpacing: '0.04em' }}>
                Vehicle Requirement Form
                {editingId && <span style={{ marginLeft: 8, background: '#fef3c7', color: '#92400e', padding: '2px 8px', borderRadius: 6, fontSize: 10 }}>✏️ Editing</span>}
              </div>
            </div>
          </div>

          {/* Right side info (Sector / Zone / Fixed Qty) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {activeRole.id === 'sector-officer' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: 12, fontWeight: 800, color: '#475569', marginRight: '2px' }}>SECTOR</span>
                {['1', '2', '3', '4'].map(sec => {
                  const count = requirements.filter(r => r.roleId === activeRole.id && r.sectorNo === sec).reduce((sum, r) => sum + parseInt(r.quantity || r.qty || 1, 10), 0);
                  return (
                    <div key={sec} style={{ position: 'relative' }}>
                      <button
                        onClick={() => setField('sector', sec)}
                        style={{
                          width: 38, height: 38, borderRadius: '50%',
                          border: form.sector === sec ? 'none' : '1px solid #cbd5e1',
                          background: form.sector === sec ? '#6366f1' : '#fff',
                          color: form.sector === sec ? '#fff' : '#475569',
                          fontWeight: 800, fontSize: 15, cursor: 'pointer',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          boxShadow: form.sector === sec ? '0 2px 6px rgba(99,102,241,0.3)' : 'none',
                          transition: 'all 0.2s', outline: 'none'
                        }}
                      >
                        {sec}
                      </button>
                      {count > 0 && (
                        <div style={{ position: 'absolute', top: -4, right: -4, background: '#ef4444', color: '#fff', fontSize: 9, fontWeight: 800, minWidth: 16, height: 16, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px', border: '2px solid #fff' }}>
                          {count}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
            {activeRole.id === 'sector-magistrate' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: 12, fontWeight: 800, color: '#475569', marginRight: '2px' }}>ZONE</span>
                {['1', '2', '3', '4'].map(z => {
                  const count = requirements.filter(r => r.roleId === activeRole.id && r.zoneNo === z).reduce((sum, r) => sum + parseInt(r.quantity || r.qty || 1, 10), 0);
                  return (
                    <div key={z} style={{ position: 'relative' }}>
                      <button
                        onClick={() => setField('zone', z)}
                        style={{
                          width: 38, height: 38, borderRadius: '50%',
                          border: form.zone === z ? 'none' : '1px solid #cbd5e1',
                          background: form.zone === z ? '#ec4899' : '#fff',
                          color: form.zone === z ? '#fff' : '#475569',
                          fontWeight: 800, fontSize: 15, cursor: 'pointer',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          boxShadow: form.zone === z ? '0 2px 6px rgba(236,72,153,0.3)' : 'none',
                          transition: 'all 0.2s', outline: 'none'
                        }}
                      >
                        {z}
                      </button>
                      {count > 0 && (
                        <div style={{ position: 'absolute', top: -4, right: -4, background: '#ef4444', color: '#fff', fontSize: 9, fontWeight: 800, minWidth: 16, height: 16, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px', border: '2px solid #fff' }}>
                          {count}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
            {activeRole.id === 'flying-squad' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{ display: 'flex', background: '#f1f5f9', borderRadius: 8, padding: 3, border: '1px solid #e2e8f0' }}>
                  <button
                    onClick={() => setField('fstLevel', 'Block')}
                    style={{
                      padding: '4px 12px', borderRadius: 6, fontSize: 12, fontWeight: 700,
                      background: form.fstLevel === 'Block' ? '#fff' : 'transparent',
                      color: form.fstLevel === 'Block' ? '#f59e0b' : '#64748b',
                      border: 'none', cursor: 'pointer',
                      boxShadow: form.fstLevel === 'Block' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                      transition: 'all 0.2s'
                    }}
                  >
                    Block-Level
                  </button>
                  <button
                    onClick={() => setField('fstLevel', 'Zone')}
                    style={{
                      padding: '4px 12px', borderRadius: 6, fontSize: 12, fontWeight: 700,
                      background: form.fstLevel === 'Zone' ? '#fff' : 'transparent',
                      color: form.fstLevel === 'Zone' ? '#f59e0b' : '#64748b',
                      border: 'none', cursor: 'pointer',
                      boxShadow: form.fstLevel === 'Zone' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                      transition: 'all 0.2s'
                    }}
                  >
                    Zone-Level
                  </button>
                </div>
                {form.fstLevel === 'Zone' && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: 1, height: 20, background: '#e2e8f0' }} />
                    {['1', '2', '3', '4'].map(z => {
                      const count = requirements.filter(r => r.roleId === activeRole.id && r.zoneNo === z).reduce((sum, r) => sum + parseInt(r.quantity || r.qty || 1, 10), 0);
                      return (
                        <div key={z} style={{ position: 'relative' }}>
                          <button
                            onClick={() => setField('zone', z)}
                            style={{
                              width: 34, height: 34, borderRadius: '50%',
                              border: form.zone === z ? 'none' : '1px solid #cbd5e1',
                              background: form.zone === z ? '#f59e0b' : '#fff',
                              color: form.zone === z ? '#fff' : '#475569',
                              fontWeight: 800, fontSize: 14, cursor: 'pointer',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              boxShadow: form.zone === z ? '0 2px 6px rgba(245,158,11,0.3)' : 'none',
                              transition: 'all 0.2s', outline: 'none'
                            }}
                          >
                            {z}
                          </button>
                          {count > 0 && (
                            <div style={{ position: 'absolute', top: -4, right: -4, background: '#ef4444', color: '#fff', fontSize: 9, fontWeight: 800, minWidth: 16, height: 16, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px', border: '2px solid #fff' }}>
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
            {activeRole.fixedQty && (
              <div style={{ background: 'rgba(255,255,255,0.85)', border: `1px solid #e2e8f0`, borderRadius: 10, padding: '8px 14px', textAlign: 'center' }}>
                <div style={{ fontSize: 10, color: '#94a3b8', fontWeight: 700, marginBottom: 2 }}>Vehicles</div>
                <div style={{ fontWeight: 800, fontSize: 22, color: '#6366f1', lineHeight: 1 }}>1</div>
                <div style={{ fontSize: 10, color: '#94a3b8' }}>Fixed</div>
              </div>
            )}
          </div>
        </div>

        {/* Form Body */}
        <div style={{ padding: '24px' }}>
          <div className="grid">

            {/* District (Observer only) */}
            {activeRole.showDistrict && (
              <div className="col-12 md:col-6 lg:col-4">
                <FieldLabel icon="pi pi-map" text="District" required />
                <Dropdown value={form.district} options={DISTRICTS} onChange={(e) => setField('district', e.value)} placeholder="Select District" className="w-full" style={dStyle} />
              </div>
            )}

            {/* Observer Count */}
            {activeRole.showObserverCount && (
              <div className="col-12 md:col-6 lg:col-4">
                <FieldLabel icon="pi pi-users" text="No. of Observers (Headcount)" required />
                <InputNumber value={form.observerCount} onValueChange={(e) => setField('observerCount', e.value)} min={1} max={100} showButtons buttonLayout="horizontal" decrementButtonClassName="p-button-secondary p-button-sm" incrementButtonClassName="p-button-secondary p-button-sm" incrementButtonIcon="pi pi-plus" decrementButtonIcon="pi pi-minus" inputStyle={{ width: 64, textAlign: 'center', fontWeight: 700 }} style={{ width: '100%' }} />
              </div>
            )}

            {/* Quantity */}
            {!activeRole.fixedQty && (
              <div className="col-12 md:col-6 lg:col-4">
                <FieldLabel icon="pi pi-car" text="No. of Vehicles Required" required />
                <InputNumber value={form.quantity} onValueChange={(e) => setField('quantity', e.value)} min={1} max={50} showButtons buttonLayout="horizontal" decrementButtonClassName="p-button-secondary p-button-sm" incrementButtonClassName="p-button-secondary p-button-sm" incrementButtonIcon="pi pi-plus" decrementButtonIcon="pi pi-minus" inputStyle={{ width: 64, textAlign: 'center', fontWeight: 700 }} style={{ width: '100%' }} />
              </div>
            )}

            {/* Vehicle Type */}
            <div className="col-12 md:col-6 lg:col-4">
              <FieldLabel icon="pi pi-truck" text="Vehicle Type" required />
              <Dropdown value={form.vehicleType} options={VEHICLE_TYPES} onChange={(e) => setField('vehicleType', e.value)} placeholder="Select Vehicle Type" className="w-full" style={dStyle} />
            </div>

            {/* Vehicle Sub-Type */}
            <div className="col-12 md:col-6 lg:col-4">
              <FieldLabel icon="pi pi-tag" text="Vehicle Sub-Type" required />
              <Dropdown value={form.vehicleSubType} options={form.vehicleType ? VEHICLE_SUBTYPES[form.vehicleType] : []} onChange={(e) => setField('vehicleSubType', e.value)} placeholder={form.vehicleType ? 'Select Sub-Type' : 'Select type first'} disabled={!form.vehicleType} className="w-full" style={dStyle} />
            </div>

            {/* From Date */}
            <div className="col-12 md:col-6 lg:col-4">
              <FieldLabel icon="pi pi-calendar" text="From Date" required />
              <Calendar value={form.dateFrom} onChange={(e) => setField('dateFrom', e.value)} dateFormat="dd M yy" placeholder="Select From Date" className="w-full" inputStyle={calStyle} showIcon />
            </div>

            {/* To Date */}
            <div className="col-12 md:col-6 lg:col-4">
              <FieldLabel icon="pi pi-calendar-plus" text="To Date" required />
              <Calendar value={form.dateTo} onChange={(e) => setField('dateTo', e.value)} dateFormat="dd M yy" placeholder="Select To Date" minDate={form.dateFrom || undefined} className="w-full" inputStyle={calStyle} showIcon />
            </div>

            {/* Departure Time */}
            <div className="col-12 md:col-6 lg:col-4">
              <FieldLabel icon="pi pi-clock" text="Departure Time" required />
              <Calendar
                value={form.departureTime}
                onChange={(e) => setField('departureTime', e.value)}
                timeOnly
                showTime
                hourFormat="12"
                placeholder="Select departure time"
                className="w-full"
                inputStyle={calStyle}
                showIcon
                icon="pi pi-clock"
              />
            </div>

            {/* Remarks */}
            <div className="col-12">
              <FieldLabel icon="pi pi-align-left" text="Purpose / Remarks" />
              <InputTextarea value={form.remarks} onChange={(e) => setField('remarks', e.target.value)} rows={2} placeholder="Optional: describe the purpose or special instructions..." className="w-full" style={{ borderRadius: 10, border: '1.5px solid #e2e8f0', resize: 'vertical', fontFamily: 'inherit', fontSize: 13, padding: '10px 14px' }} />
            </div>
          </div>

          {/* CTA */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 8 }}>
            {editingId && (
              <Button label="Cancel" icon="pi pi-times" className="p-button-outlined p-button-secondary p-button-sm" onClick={() => { setEditingId(null); setForms((p) => ({ ...p, [activeRoleId]: emptyForm() })); }} />
            )}
            <Button
              label={editingId ? 'Update Requirement' : 'Add to Requirements'}
              icon={editingId ? 'pi pi-check' : 'pi pi-plus'}
              onClick={handleSave}
              style={{ background: `linear-gradient(135deg, #6366f1, #4f46e5)`, border: 'none', borderRadius: 10, padding: '10px 24px', fontWeight: 700, boxShadow: `0 4px 14px rgba(99,102,241,0.3)` }}
            />
          </div>
        </div>
      </div>

      {/* ── Requirements Summary ── */}
      <div style={{ background: '#fff', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.06)', border: '1px solid #f1f5f9', overflow: 'hidden' }}>
        {(() => {
          const filteredReqs = requirements.filter(req => req.roleId === activeRole.id);
          const filteredDraftCount = filteredReqs.filter(r => r.status === 'Draft').length;

          return (
            <>
              {/* Header */}
              <div style={{ padding: '18px 24px', borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <i className="pi pi-list-check" style={{ color: '#6366f1', fontSize: 20 }} />
                  <span style={{ fontWeight: 800, fontSize: 16, color: '#1e293b' }}>Requirements Summary</span>
                  <span style={{ background: 'rgba(99,102,241,0.1)', color: '#6366f1', borderRadius: 10, padding: '2px 10px', fontSize: 12, fontWeight: 700 }}>
                    {filteredReqs.length} {filteredReqs.length === 1 ? 'entry' : 'entries'}
                  </span>
                </div>
                {filteredDraftCount > 0 && (
                  <Button
                    label={`Submit ${filteredDraftCount > 1 ? `All ${filteredDraftCount} ` : ''}Drafts`}
                    icon="pi pi-send"
                    style={{ background: 'linear-gradient(135deg, #10b981, #059669)', border: 'none', borderRadius: 10, padding: '9px 20px', fontWeight: 700, fontSize: 13 }}
                    onClick={() => {
                      setRequirements((prev) => prev.map((r) => {
                        if (filteredReqs.find(fReq => fReq.id === r.id && r.status === 'Draft')) {
                          return { ...r, status: 'Pending Requisition' };
                        }
                        return r;
                      }));
                      toast.current.show({ severity: 'success', summary: 'Submitted', detail: 'Draft requirements forwarded to RTO.', life: 3000 });
                    }}
                  />
                )}
              </div>

              {/* Empty state */}
              {filteredReqs.length === 0 ? (
                <div style={{ padding: '56px', textAlign: 'center' }}>
                  <div style={{ width: 72, height: 72, borderRadius: 18, background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.1))', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
                    <i className="pi pi-inbox" style={{ fontSize: 28, color: '#6366f1' }} />
                  </div>
                  <div style={{ fontWeight: 700, color: '#475569', fontSize: 15, marginBottom: 6 }}>No requirements yet</div>
                  <div style={{ fontSize: 13, color: '#94a3b8' }}>Fill the form above and click "Add to Requirements"</div>
                </div>
              ) : (
                <div style={{ padding: '20px 24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20, alignItems: 'start' }}>
                  {(() => {
                    const grouped = filteredReqs.reduce((acc, req) => {
                let key = req.roleId;
                if (req.roleId === 'sector-officer' && req.sectorNo) {
                  key = `${req.roleId}-sector-${req.sectorNo}`;
                } else if (req.roleId === 'sector-magistrate' && req.zoneNo) {
                  key = `${req.roleId}-zone-${req.zoneNo}`;
                } else if (req.roleId === 'flying-squad' && req.zoneNo) {
                  key = `${req.roleId}-zone-${req.zoneNo}`;
                }
                if (!acc[key]) {
                  acc[key] = [];
                }
                acc[key].push(req);
                return acc;
              }, {});
              return Object.keys(grouped).map((key) => {
                const reqs = grouped[key];
                return (
                  <RoleRequirementCard
                    key={key}
                    roleId={reqs[0].roleId}
                    reqs={reqs}
                    fmtDate={fmtDate}
                    fmtTime={fmtTime}
                    onEditEntry={handleUpdateReq}
                    onDelete={handleDelete}
                    sectorNo={reqs[0].roleId === 'sector-officer' ? reqs[0].sectorNo : null}
                    zoneNo={['sector-magistrate', 'flying-squad'].includes(reqs[0].roleId) ? reqs[0].zoneNo : null}
                  />
                );
                    });
                  })()}
                </div>
              )}
            </>
          );
        })()}
      </div>
    </div>
  );
}

// ─── Edit Modal ────────────────────────────────────────────────────────────────
function EditModal({ req, onClose, onSave }) {
  const [form, setForm] = useState({
    quantity: req.quantity,
    vehicleType: req.vehicleType,
    vehicleSubType: req.vehicleSubType,
    dateFrom: req.dateFrom,
    dateTo: req.dateTo,
    departureTime: req.departureTime,
    remarks: req.remarks,
  });

  const setField = (field, value) => {
    setForm(prev => {
      const updated = { ...prev, [field]: value };
      if (field === 'vehicleType') updated.vehicleSubType = null;
      return updated;
    });
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      background: 'rgba(15,23,42,0.45)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '20px',
    }} onClick={onClose}>
      <div style={{
        background: '#fff', borderRadius: 18, width: '100%', maxWidth: 560,
        boxShadow: '0 24px 60px rgba(0,0,0,0.18)',
        overflow: 'hidden', animation: 'modalIn 0.22s ease',
      }} onClick={e => e.stopPropagation()}>
        {/* Modal Header */}
        <div style={{
          padding: '18px 24px', borderBottom: '1px solid #f1f5f9',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: 'linear-gradient(120deg, #f8faff 0%, #fff 100%)',
        }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: 16, color: '#1e293b' }}>Edit Requirement</div>
            <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>{req.roleLabel} · {req.block}</div>
          </div>
          <button onClick={onClose} style={{
            width: 30, height: 30, borderRadius: 8, border: '1px solid #e2e8f0',
            background: '#f8fafc', cursor: 'pointer', display: 'flex',
            alignItems: 'center', justifyContent: 'center', color: '#64748b',
          }}>
            <i className="pi pi-times" style={{ fontSize: 12 }} />
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: '20px 24px' }}>
          <div className="grid">
            {/* Quantity */}
            <div className="col-12 md:col-6">
              <FieldLabel icon="pi pi-car" text="No. of Vehicles" required />
              <InputNumber value={form.quantity} onValueChange={e => setField('quantity', e.value)} min={1} max={50} showButtons buttonLayout="horizontal"
                decrementButtonClassName="p-button-secondary p-button-sm" incrementButtonClassName="p-button-secondary p-button-sm"
                incrementButtonIcon="pi pi-plus" decrementButtonIcon="pi pi-minus"
                inputStyle={{ width: 64, textAlign: 'center', fontWeight: 700 }} style={{ width: '100%' }} />
            </div>

            {/* Vehicle Type */}
            <div className="col-12 md:col-6">
              <FieldLabel icon="pi pi-truck" text="Vehicle Type" required />
              <Dropdown value={form.vehicleType} options={VEHICLE_TYPES} onChange={e => setField('vehicleType', e.value)}
                placeholder="Select Vehicle Type" className="w-full" style={dStyle} />
            </div>

            {/* Vehicle Sub-Type */}
            <div className="col-12 md:col-6">
              <FieldLabel icon="pi pi-tag" text="Vehicle Sub-Type" required />
              <Dropdown value={form.vehicleSubType} options={form.vehicleType ? VEHICLE_SUBTYPES[form.vehicleType] : []}
                onChange={e => setField('vehicleSubType', e.value)}
                placeholder={form.vehicleType ? 'Select Sub-Type' : 'Select type first'}
                disabled={!form.vehicleType} className="w-full" style={dStyle} />
            </div>

            {/* From Date */}
            <div className="col-12 md:col-6">
              <FieldLabel icon="pi pi-calendar" text="From Date" required />
              <Calendar value={form.dateFrom} onChange={e => setField('dateFrom', e.value)}
                dateFormat="dd M yy" placeholder="Select From Date" className="w-full" inputStyle={calStyle} showIcon />
            </div>

            {/* To Date */}
            <div className="col-12 md:col-6">
              <FieldLabel icon="pi pi-calendar-plus" text="To Date" required />
              <Calendar value={form.dateTo} onChange={e => setField('dateTo', e.value)}
                dateFormat="dd M yy" placeholder="Select To Date" minDate={form.dateFrom || undefined}
                className="w-full" inputStyle={calStyle} showIcon />
            </div>

            {/* Departure Time */}
            <div className="col-12 md:col-6">
              <FieldLabel icon="pi pi-clock" text="Departure Time" required />
              <Calendar value={form.departureTime} onChange={e => setField('departureTime', e.value)}
                timeOnly showTime hourFormat="12" placeholder="Select departure time"
                className="w-full" inputStyle={calStyle} showIcon icon="pi pi-clock" />
            </div>

            {/* Remarks */}
            <div className="col-12">
              <FieldLabel icon="pi pi-align-left" text="Purpose / Remarks" />
              <InputTextarea value={form.remarks} onChange={e => setField('remarks', e.target.value)}
                rows={2} placeholder="Optional: describe the purpose or special instructions..."
                className="w-full" style={{ borderRadius: 10, border: '1.5px solid #e2e8f0', resize: 'vertical', fontFamily: 'inherit', fontSize: 13, padding: '10px 14px' }} />
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div style={{ padding: '14px 24px', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'flex-end', gap: 10, background: '#fafbff' }}>
          <Button label="Cancel" icon="pi pi-times" className="p-button-outlined p-button-secondary p-button-sm" onClick={onClose} />
          <Button
            label="Save Changes" icon="pi pi-check"
            onClick={() => onSave({ ...req, ...form })}
            style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', border: 'none', borderRadius: 10, padding: '9px 22px', fontWeight: 700 }}
          />
        </div>
      </div>
    </div>
  );
}

// ─── Grouped Role Requirement Card ─────────────────────────────────────────────
function RoleRequirementCard({ roleId, reqs, fmtDate, fmtTime, onEditEntry, onDelete, sectorNo, zoneNo }) {
  const role = ROLES.find(r => r.id === roleId) || reqs[0];
  const allSubmitted = reqs.every(r => r.status === 'Pending Requisition');
  const [modalReq, setModalReq] = useState(null);

  const hasDraft = reqs.some(r => r.status === 'Draft');

  return (
    <>
      {modalReq && (
        <EditModal
          req={modalReq}
          onClose={() => setModalReq(null)}
          onSave={(updated) => { onEditEntry(updated); setModalReq(null); }}
        />
      )}
      <div style={{
        borderRadius: 14,
        border: `1.5px solid ${allSubmitted ? 'rgba(16,185,129,0.25)' : '#e2e8f0'}`,
        background: allSubmitted ? 'rgba(16,185,129,0.03)' : '#fafafa',
        overflow: 'hidden',
        transition: 'box-shadow 0.2s, transform 0.2s',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
        display: 'flex',
        flexDirection: 'column',
      }}
        onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.10)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)'; e.currentTarget.style.transform = 'translateY(0)'; }}
      >
        {/* Colored top stripe */}
        <div style={{ height: 3, background: `linear-gradient(90deg, #6366f1, #818cf8)` }} />

        {/* Card Header */}
        <div style={{ padding: '10px 12px 8px', borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
            <div style={{ width: 30, height: 30, borderRadius: 8, background: '#eef2ff', border: `1.5px solid #e0e7ff`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <i className={role.icon} style={{ color: '#6366f1', fontSize: 13 }} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: 12, color: '#1e293b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {role.label}
              </div>
              <div style={{ fontSize: 10, color: '#94a3b8', fontWeight: 500, marginTop: 2 }}>
                {sectorNo ? `Sector ${sectorNo}` : (zoneNo ? `Zone ${zoneNo}` : (
                  role.id === 'flying-squad' ? (
                    <span style={{ background: '#f1f5f9', color: '#475569', padding: '2px 6px', borderRadius: 4, fontSize: 9, fontWeight: 700 }}>
                      Block
                    </span>
                  ) : null
                ))}
              </div>
            </div>
          </div>

          {/* Right side header controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
            {/* Draft badge removed as per request */}
            {/* Qty chip */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 4,
              background: `#eef2ff`, border: `1px solid #e0e7ff`,
              borderRadius: 7, padding: '3px 8px',
            }}>
              <span style={{ fontSize: 9, color: '#6366f1', fontWeight: 600, opacity: 0.75 }}>Qty</span>
              <span style={{ fontSize: 13, fontWeight: 800, color: '#6366f1', lineHeight: 1 }}>
                {reqs.reduce((sum, r) => sum + Number(r.quantity || r.qty || 1), 0)}
              </span>
            </div>
            {/* Edit button */}
            {hasDraft && (
              <button
                onClick={() => setModalReq(reqs.find(r => r.status === 'Draft') || reqs[0])}
                style={{
                  display: 'flex', alignItems: 'center', gap: 4,
                  padding: '4px 9px', borderRadius: 6, cursor: 'pointer',
                  background: '#eef2ff', border: `1px solid #e0e7ff`,
                  color: '#6366f1', fontWeight: 600, fontSize: 11,
                  transition: 'all 0.15s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#6366f1'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.background = '#eef2ff'; e.currentTarget.style.color = '#6366f1'; }}
              >
                <i className="pi pi-pencil" style={{ fontSize: 10 }} /> Edit
              </button>
            )}
          </div>
        </div>

        {/* Card Body - scrollable list of requirements */}
        <div
          className="card-scroll"
          style={{
            padding: '8px 10px',
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
            flex: 1,
            maxHeight: '280px',
            overflowY: 'auto'
          }}
        >
          {reqs.map((req) => {
            const submitted = req.status === 'Pending Requisition';
            return (
              <div
                key={req.id}
                style={{
                  background: submitted ? '#f0fdf4' : '#ffffff',
                  border: `1px solid ${submitted ? '#bbf7d0' : '#e2e8f0'}`,
                  borderRadius: 8,
                  padding: '7px 9px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 6,
                }}
              >
                {/* Left: Vehicle info */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0, flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: 700, fontSize: 11, color: '#334155' }}>{req.vehicleType}</span>
                    <span style={{ fontSize: 10, color: '#64748b', fontWeight: 500 }}>({req.vehicleSubType})</span>
                  </div>
                  <div style={{ fontSize: 10, color: '#94a3b8', fontWeight: 500 }}>
                    {fmtDate(req.dateFrom)} → {fmtDate(req.dateTo)}
                    <span style={{ margin: '0 3px', color: '#cbd5e1' }}>·</span>
                    {fmtTime(req.departureTime)}
                  </div>
                  {req.remarks && (
                    <div
                      style={{ fontSize: 10, color: '#64748b', fontStyle: 'italic', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', maxWidth: '140px' }}
                      title={req.remarks}
                    >
                      💬 {req.remarks}
                    </div>
                  )}
                </div>

                {/* Right: Qty + status + delete */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 6, padding: '2px 6px', minWidth: 30 }}>
                    <span style={{ fontSize: 8, color: '#94a3b8', fontWeight: 700, lineHeight: 1 }}>QTY</span>
                    <span style={{ fontWeight: 900, fontSize: 13, color: role.color, lineHeight: 1.1 }}>{req.quantity}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <ActionBtn icon="pi pi-trash" tip="Delete" color="#ef4444" onClick={() => onDelete(req.id)} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

// ─── Small helpers ─────────────────────────────────────────────────────────────

function StatBadge({ count, label, color, bg, border }) {
  return (
    <div style={{ background: bg, border: `1px solid ${border}`, borderRadius: 12, padding: '10px 18px', textAlign: 'center', minWidth: 80 }}>
      <div style={{ fontWeight: 800, fontSize: 22, color, lineHeight: 1 }}>{count}</div>
      <div style={{ fontSize: 11, fontWeight: 700, color: '#64748b', marginTop: 2 }}>{label}</div>
    </div>
  );
}

function FieldLabel({ icon, text, required }) {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, fontWeight: 700, color: '#475569', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
      <i className={icon} style={{ fontSize: 10, color: '#6366f1' }} />
      {text}
      {required && <span style={{ color: '#ef4444', marginLeft: 1 }}>*</span>}
    </label>
  );
}

function InfoChip({ icon, label, color }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: '#f1f5f9', borderRadius: 8, padding: '5px 10px', fontSize: 11, fontWeight: 600, color: color || '#475569', flex: 1 }}>
      <i className={icon} style={{ fontSize: 10, color: color || '#6366f1' }} />
      {label}
    </div>
  );
}

function ActionBtn({ icon, tip, color, onClick }) {
  return (
    <button
      onClick={onClick}
      title={tip}
      style={{ width: 22, height: 22, borderRadius: 6, border: `1px solid ${color}22`, background: `${color}11`, color, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.15s', outline: 'none' }}
      onMouseEnter={(e) => { e.currentTarget.style.background = `${color}22`; e.currentTarget.style.transform = 'scale(1.1)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.background = `${color}11`; e.currentTarget.style.transform = 'scale(1)'; }}
    >
      <i className={icon} style={{ fontSize: 10 }} />
    </button>
  );
}

const dStyle = { borderRadius: 10, border: '1.5px solid #e2e8f0', fontFamily: 'inherit' };
const calStyle = { borderRadius: 10, border: '1.5px solid #e2e8f0' };
