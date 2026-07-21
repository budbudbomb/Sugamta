import React, { useState, useRef } from 'react';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';

// ─── Role Definitions ──────────────────────────────────────────────────────────
const ROLES = [
  {
    id: 'ro', label: 'RO', fullLabel: 'Returning Officer',
    icon: 'pi pi-star', color: '#6366f1', lightBg: '#eef2ff', border: '#c7d2fe',
    divisionType: null,
  },
  {
    id: 'aro', label: 'ARO', fullLabel: 'Asst. Returning Officer',
    icon: 'pi pi-user-plus', color: '#6366f1', lightBg: '#eef2ff', border: '#c7d2fe',
    divisionType: null,
  },
  {
    id: 'so', label: 'SO', fullLabel: 'Sector Officer',
    icon: 'pi pi-sitemap', color: '#6366f1', lightBg: '#eef2ff', border: '#c7d2fe',
    divisionType: 'sector',
  },
  {
    id: 'sm', label: 'SM', fullLabel: 'Sector Magistrate',
    icon: 'pi pi-briefcase', color: '#6366f1', lightBg: '#eef2ff', border: '#c7d2fe',
    divisionType: 'zone',
  },
  {
    id: 'fst', label: 'FST', fullLabel: 'Flying Squad Team',
    icon: 'pi pi-bolt', color: '#6366f1', lightBg: '#eef2ff', border: '#c7d2fe',
    divisionType: 'level',
  },
  {
    id: 'vst', label: 'VST', fullLabel: 'Video Surveillance Team',
    icon: 'pi pi-video', color: '#6366f1', lightBg: '#eef2ff', border: '#c7d2fe',
    divisionType: 'level',
  },
  {
    id: 'obs', label: 'OBS', fullLabel: 'Observer',
    icon: 'pi pi-eye', color: '#0891b2', lightBg: '#ecfeff', border: '#a5f3fc',
    divisionType: null,
  },
];

// ─── 13 Dhar District Blocks ────────────────────────────────────────────────────
const BLOCKS = [
  'Dhar', 'Badnawar', 'Sardarpur', 'Kukshi', 'Gandhwani',
  'Manawar', 'Dharampuri', 'Nisarpur', 'Nalchha', 'Tirla',
  'Dahi', 'Umarban', 'Bagh',
];

// ─── Mock Booth Data ────────────────────────────────────────────────────────────
const MOCK_BOOTHS = {
  'Sector 1': [
    { id: 1, boothNumber: '101', boothName: 'Barkhera', sthanBhawan: 'Govt. Primary School Room 1' },
    { id: 2, boothNumber: '102', boothName: 'Khajuri Kalan', sthanBhawan: 'Anganwadi Kendra Center' },
    { id: 3, boothNumber: '103', boothName: 'Misrod', sthanBhawan: 'Community Center East Wing' },
  ],
  'Sector 2': [
    { id: 4, boothNumber: '201', boothName: 'Town Center', sthanBhawan: 'Govt. Boys High School Hall' },
    { id: 5, boothNumber: '202', boothName: 'Bhayana', sthanBhawan: 'Panchayat Hall Building' },
    { id: 6, boothNumber: '203', boothName: 'Govindpura', sthanBhawan: 'Govt. High School Hall' },
  ],
  'Sector 3': [
    { id: 7, boothNumber: '301', boothName: 'Kila Ward', sthanBhawan: 'Govt. High School Near Fort' },
    { id: 8, boothNumber: '302', boothName: 'Talab Chowk', sthanBhawan: 'Community Hall Room 2' },
    { id: 9, boothNumber: '303', boothName: 'Station Road', sthanBhawan: 'Janapad Panchayat Hall' },
  ],
  'Sector 4': [
    { id: 10, boothNumber: '401', boothName: 'Ghatia', sthanBhawan: 'Govt. Primary School Ghatia' },
    { id: 11, boothNumber: '402', boothName: 'Biaora Crossing', sthanBhawan: 'Janapad Panchayat Hall' },
  ],
  'Zone 1': [
    { id: 1, boothNumber: '101', boothName: 'Barkhera', sthanBhawan: 'Govt. Primary School Room 1' },
    { id: 2, boothNumber: '102', boothName: 'Khajuri Kalan', sthanBhawan: 'Anganwadi Kendra Center' },
    { id: 3, boothNumber: '103', boothName: 'Misrod', sthanBhawan: 'Community Center East Wing' },
  ],
  'Zone 2': [
    { id: 4, boothNumber: '201', boothName: 'Town Center', sthanBhawan: 'Govt. Boys High School Hall' },
    { id: 5, boothNumber: '202', boothName: 'Bhayana', sthanBhawan: 'Panchayat Hall Building' },
  ],
  'Zone 3': [
    { id: 6, boothNumber: '301', boothName: 'Kila Ward', sthanBhawan: 'Govt. High School Near Fort' },
    { id: 7, boothNumber: '302', boothName: 'Talab Chowk', sthanBhawan: 'Community Hall Room 2' },
  ],
  'Zone 4': [
    { id: 8, boothNumber: '401', boothName: 'Ghatia', sthanBhawan: 'Govt. Primary School Ghatia' },
    { id: 9, boothNumber: '402', boothName: 'Biaora Crossing', sthanBhawan: 'Janapad Panchayat Hall' },
  ],
};

// ─── Helpers ────────────────────────────────────────────────────────────────────
const getSubDivs = (roleId, level = 'Block', aroCount = 1) => {
  if (roleId === 'ro') return ['Block Level'];
  if (roleId === 'aro') {
    return Array.from({ length: aroCount }, (_, i) => `ARO ${i + 1}`);
  }
  if (roleId === 'so') return ['Sector 1', 'Sector 2', 'Sector 3', 'Sector 4'];
  if (roleId === 'sm') return ['Zone 1', 'Zone 2', 'Zone 3', 'Zone 4'];
  if (roleId === 'fst' || roleId === 'vst') {
    return level === 'Block' ? ['Block Level'] : ['Zone 1', 'Zone 2', 'Zone 3', 'Zone 4'];
  }
  if (roleId === 'obs') return ['District Level'];
  return [];
};

const EMPTY_OFFICER = { name: '', designation: '', mobile: '', address: '' };

const ALL_SUB_DIVS = [
  'Block Level', 'District Level',
  'Sector 1', 'Sector 2', 'Sector 3', 'Sector 4',
  'Zone 1', 'Zone 2', 'Zone 3', 'Zone 4',
  'ARO 1', 'ARO 2', 'ARO 3', 'ARO 4', 'ARO 5'
];

const buildInitialState = () => {
  const state = {};
  BLOCKS.forEach(block => {
    ROLES.forEach(role => {
      ALL_SUB_DIVS.forEach(sub => {
        state[`${block}::${role.id}::${sub}`] = {
          officer: { ...EMPTY_OFFICER }, editing: true, saved: false,
        };
      });
    });
  });
  return state;
};

// ─── Main Component ─────────────────────────────────────────────────────────────
export default function OfficialAppointment({ initialRole = 'so' }) {
  const toast = useRef(null);
  const [activeRole, setActiveRole] = useState(initialRole);
  const [activeBlock, setActiveBlock] = useState('Dhar');
  const [levels, setLevels] = useState({ fst: 'Block', vst: 'Block' });
  const [aroCounts, setAroCounts] = useState({});
  const [activeSubDiv, setActiveSubDiv] = useState({
    ro: 'Block Level', aro: 'ARO 1', so: 'Sector 1', sm: 'Zone 1',
    fst: 'Block Level', vst: 'Block Level', obs: 'District Level',
  });
  const [officerState, setOfficerState] = useState(buildInitialState);

  // Derived values
  const role = ROLES.find(r => r.id === activeRole);
  const level = levels[activeRole] || 'Block';
  const currentAroCount = aroCounts[activeBlock] || 1;
  const subDivs = getSubDivs(activeRole, level, currentAroCount);
  const curSubDiv = subDivs.includes(activeSubDiv[activeRole])
    ? activeSubDiv[activeRole] : subDivs[0];
  const stateKey = `${activeBlock}::${activeRole}::${curSubDiv}`;
  const curEntry = officerState[stateKey] || { officer: { ...EMPTY_OFFICER }, editing: true, saved: false };
  const officer = curEntry.officer;
  const isEditing = curEntry.editing;
  const isSaved = curEntry.saved;
  const booths = MOCK_BOOTHS[curSubDiv] || [];
  const isLastSubDiv = subDivs.indexOf(curSubDiv) === subDivs.length - 1;

  // Handlers
  const setField = (field, value) =>
    setOfficerState(prev => ({
      ...prev,
      [stateKey]: { ...prev[stateKey], officer: { ...prev[stateKey].officer, [field]: value } },
    }));

  const handleSave = () => {
    setOfficerState(prev => ({
      ...prev,
      [stateKey]: { ...prev[stateKey], editing: false, saved: true },
    }));
    toast.current.show({
      severity: 'success', summary: 'Saved',
      detail: `Officer assigned to ${curSubDiv} in ${activeBlock}.`, life: 2000,
    });
    const idx = subDivs.indexOf(curSubDiv);
    if (idx < subDivs.length - 1)
      setTimeout(() => setActiveSubDiv(prev => ({ ...prev, [activeRole]: subDivs[idx + 1] })), 400);
  };

  const handleToggleEdit = () =>
    setOfficerState(prev => ({
      ...prev,
      [stateKey]: { ...prev[stateKey], editing: !prev[stateKey].editing },
    }));

  const handleNextProgress = () => {
    const idx = subDivs.indexOf(curSubDiv);
    if (idx < subDivs.length - 1)
      setActiveSubDiv(prev => ({ ...prev, [activeRole]: subDivs[idx + 1] }));
  };

  const savedCount = (block, roleId) => {
    const subs = getSubDivs(roleId, levels[roleId] || 'Block', aroCounts[block] || 1);
    return subs.filter(sub => officerState[`${block}::${roleId}::${sub}`]?.saved).length;
  };

  const nextLabel = role.divisionType === 'sector' ? 'Next Sector'
    : role.divisionType === 'zone' ? 'Next Zone'
    : 'Next Entry';

  return (
    <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
      <Toast ref={toast} />

      {/* Page Header */}
      <div style={{ marginBottom: 18, display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 13, flexShrink: 0,
          background: `linear-gradient(135deg, ${role.color}, ${role.color}bb)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 4px 14px ${role.color}40`, transition: 'all 0.2s',
        }}>
          <i className={role.icon} style={{ color: '#fff', fontSize: 18 }} />
        </div>
        <div>
          <h2 style={{ margin: 0, fontWeight: 800, fontSize: 22, color: '#1e293b' }}>Officer Appointment</h2>
          <p style={{ margin: 0, color: '#64748b', fontSize: 12, fontWeight: 500 }}>
            Assign officials to blocks, sectors &amp; zones for election coordination.
          </p>
        </div>
      </div>

      {/* Role Selector */}
      <div style={{
        background: '#fff', borderRadius: 16, padding: '10px 14px',
        border: '1.5px solid #e2e8f0', boxShadow: '0 1px 4px rgba(0,0,0,0.04)',
        marginBottom: 14, display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center',
      }}>
        <span style={{ fontSize: 10, fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em', marginRight: 4 }}>Role</span>
        {ROLES.map(r => {
          const isActive = r.id === activeRole;
          return (
            <button key={r.id}
              onClick={() => {
                setActiveRole(r.id);
                const subs = getSubDivs(r.id, levels[r.id] || 'Block');
                setActiveSubDiv(prev => ({ ...prev, [r.id]: subs[0] }));
              }}
              style={{
                display: 'flex', alignItems: 'center', gap: 7,
                padding: '8px 14px', borderRadius: 10,
                border: isActive ? 'none' : '1.5px solid #e2e8f0',
                cursor: 'pointer', outline: 'none', fontFamily: 'inherit',
                fontWeight: 700, fontSize: 12,
                background: isActive ? `linear-gradient(135deg, ${r.color}, ${r.color}cc)` : '#f8fafc',
                color: isActive ? '#fff' : '#64748b',
                boxShadow: isActive ? `0 3px 10px ${r.color}35` : 'none',
                transition: 'all 0.18s',
              }}>
              <i className={r.icon} style={{ fontSize: 13 }} />
              <span style={{ fontWeight: 900 }}>{r.label}</span>
              <span style={{
                fontSize: 10, fontWeight: 600, padding: '1px 7px', borderRadius: 6, whiteSpace: 'nowrap',
                background: isActive ? 'rgba(255,255,255,0.22)' : r.lightBg,
                color: isActive ? '#fff' : r.color,
                border: `1px solid ${isActive ? 'transparent' : r.border}`,
              }}>{r.fullLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Block Selector */}
      <div style={{
        background: '#fff', borderRadius: 16, padding: '14px 20px 18px',
        border: '1.5px solid #e2e8f0', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', marginBottom: 14,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <span style={{ fontSize: 10, fontWeight: 800, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Select Block</span>
          {role.divisionType === 'level' && (
            <div style={{ display: 'flex', background: '#f1f5f9', borderRadius: 8, padding: 3, border: '1px solid #e2e8f0' }}>
              {['Block', 'Zone'].map(lv => {
                const isLvActive = (levels[activeRole] || 'Block') === lv;
                return (
                  <button key={lv}
                    onClick={() => {
                      setLevels(prev => ({ ...prev, [activeRole]: lv }));
                      const newSubs = getSubDivs(activeRole, lv);
                      setActiveSubDiv(prev => ({ ...prev, [activeRole]: newSubs[0] }));
                    }}
                    style={{
                      padding: '5px 14px', borderRadius: 6, fontSize: 12, fontWeight: 700,
                      border: 'none', cursor: 'pointer', fontFamily: 'inherit',
                      background: isLvActive ? role.color : 'transparent',
                      color: isLvActive ? '#fff' : '#64748b',
                      boxShadow: isLvActive ? `0 2px 6px ${role.color}40` : 'none',
                      transition: 'all 0.18s',
                    }}>{lv}-Level</button>
                );
              })}
            </div>
          )}
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'space-between' }}>
          {BLOCKS.map(block => {
            const isActive = block === activeBlock;
            const saved = savedCount(block, activeRole);
            const total = getSubDivs(activeRole, levels[activeRole] || 'Block').length;
            const allDone = saved === total && total > 0;
            const partDone = saved > 0 && !allDone;
            return (
              <button key={block} onClick={() => setActiveBlock(block)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px 0', outline: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
                <div style={{
                  width: 52, height: 52, borderRadius: '50%', position: 'relative',
                  border: isActive ? `3px solid ${role.color}` : allDone ? '2.5px solid #10b981' : partDone ? `2px dashed ${role.color}80` : '2px solid #e2e8f0',
                  background: isActive ? role.lightBg : allDone ? '#f0fdf4' : '#f8fafc',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 900, fontSize: 20,
                  color: isActive ? role.color : allDone ? '#10b981' : '#94a3b8',
                  boxShadow: isActive ? `0 4px 14px ${role.color}30` : allDone ? '0 2px 8px rgba(16,185,129,0.15)' : 'none',
                  transition: 'all 0.18s',
                }}>
                  {block.charAt(0)}
                  {allDone && (
                    <div style={{ position: 'absolute', bottom: -1, right: -1, width: 16, height: 16, borderRadius: '50%', background: '#10b981', border: '2px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <i className="pi pi-check" style={{ fontSize: 8, color: '#fff' }} />
                    </div>
                  )}
                  {partDone && (
                    <div style={{ position: 'absolute', bottom: -1, right: -1, width: 16, height: 16, borderRadius: '50%', background: role.color, border: '2px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, color: '#fff', fontWeight: 800 }}>
                      {saved}
                    </div>
                  )}
                </div>
                <span style={{ fontSize: 10, fontWeight: isActive ? 800 : 600, color: isActive ? role.color : allDone ? '#10b981' : '#64748b', whiteSpace: 'nowrap', maxWidth: 56, textAlign: 'center', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {block}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sub-Division Pills */}
      {(subDivs.length > 1 || activeRole === 'aro') && (
        <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
          {subDivs.map(sub => {
            const subKey = `${activeBlock}::${activeRole}::${sub}`;
            const subSaved = officerState[subKey]?.saved;
            const isSubActive = sub === curSubDiv;
            const num = sub.split(' ').pop();
            return (
              <button key={sub}
                onClick={() => setActiveSubDiv(prev => ({ ...prev, [activeRole]: sub }))}
                style={{
                  display: 'flex', alignItems: 'center', gap: 7,
                  padding: '7px 16px', borderRadius: 10,
                  border: `1.5px solid ${isSubActive ? role.color : subSaved ? '#10b981' : '#e2e8f0'}`,
                  background: isSubActive ? role.color : subSaved ? '#f0fdf4' : '#fff',
                  color: isSubActive ? '#fff' : subSaved ? '#059669' : '#475569',
                  fontWeight: 700, fontSize: 12, cursor: 'pointer', fontFamily: 'inherit', outline: 'none',
                  boxShadow: isSubActive ? `0 2px 10px ${role.color}35` : 'none',
                  transition: 'all 0.15s',
                }}>
                {subSaved && !isSubActive
                  ? <i className="pi pi-check-circle" style={{ fontSize: 11 }} />
                  : (
                    <span style={{
                      width: 18, height: 18, borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 10, fontWeight: 900,
                      background: isSubActive ? 'rgba(255,255,255,0.25)' : subSaved ? 'rgba(16,185,129,0.15)' : role.lightBg,
                      color: isSubActive ? '#fff' : subSaved ? '#059669' : role.color,
                    }}>{num}</span>
                  )}
                {sub}
              </button>
            );
          })}
          {activeRole === 'aro' && (
            <button
              onClick={() => {
                const newCount = currentAroCount + 1;
                setAroCounts(prev => ({ ...prev, [activeBlock]: newCount }));
                setActiveSubDiv(prev => ({ ...prev, [activeRole]: `ARO ${newCount}` }));
              }}
              style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '7px 14px', borderRadius: 10,
                border: '1.5px dashed #cbd5e1', background: '#f8fafc',
                color: '#64748b', fontWeight: 700, fontSize: 12, cursor: 'pointer', outline: 'none',
                transition: 'all 0.15s',
              }}
              onMouseOver={e => e.currentTarget.style.borderColor = role.color}
              onMouseOut={e => e.currentTarget.style.borderColor = '#cbd5e1'}>
              <i className="pi pi-plus" style={{ fontSize: 10 }} />
              Add ARO
            </button>
          )}
        </div>
      )}

      {/* Main 2-Column Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: 16, position: 'relative' }}>

        {/* LEFT: Officer Form Card */}
        <div style={{
          background: '#fff', borderRadius: 16, overflow: 'hidden',
          border: `1.5px solid ${isSaved ? 'rgba(16,185,129,0.35)' : '#e2e8f0'}`,
          boxShadow: isSaved ? '0 2px 12px rgba(16,185,129,0.08)' : '0 1px 4px rgba(0,0,0,0.05)',
        }}>
          <div style={{ height: 4, background: `linear-gradient(90deg, ${role.color}, ${role.color}88)` }} />
          <div style={{ padding: '14px 18px', borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: role.lightBg, border: `1px solid ${role.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <i className={isEditing ? 'pi pi-user-edit' : 'pi pi-user'} style={{ color: role.color, fontSize: 15 }} />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 14, color: '#1e293b' }}>{isEditing ? 'Edit Details' : 'Assigned Officer'}</div>
                <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 500 }}>
                  {curSubDiv === 'Block Level' || curSubDiv === 'District Level' ? `${activeBlock} Block` : `${curSubDiv} · ${activeBlock}`}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {activeRole === 'aro' && currentAroCount > 1 && (
                <Button icon="pi pi-trash" className="p-button-rounded p-button-text p-button-sm p-button-danger"
                  style={{ width: 32, height: 32 }} tooltip="Delete ARO" tooltipOptions={{ position: 'top' }}
                  onClick={() => {
                    const newCount = currentAroCount - 1;
                    const delIdx = parseInt(curSubDiv.replace('ARO ', ''));
                    setOfficerState(prev => {
                      const next = { ...prev };
                      for (let i = delIdx; i < currentAroCount; i++) {
                        next[`${activeBlock}::${activeRole}::ARO ${i}`] = next[`${activeBlock}::${activeRole}::ARO ${i + 1}`] || { officer: { ...EMPTY_OFFICER }, editing: true, saved: false };
                      }
                      delete next[`${activeBlock}::${activeRole}::ARO ${currentAroCount}`];
                      return next;
                    });
                    setAroCounts(prev => ({ ...prev, [activeBlock]: newCount }));
                    setActiveSubDiv(prev => ({ ...prev, [activeRole]: `ARO ${delIdx > newCount ? newCount : delIdx}` }));
                  }} />
              )}
              {isSaved && !isEditing && (
                <Button icon="pi pi-pencil" className="p-button-rounded p-button-text p-button-sm"
                  style={{ width: 32, height: 32, color: role.color }} tooltip="Edit Officer Details"
                  tooltipOptions={{ position: 'top' }} onClick={handleToggleEdit} />
              )}
              {isEditing && isSaved && (
                <Button icon="pi pi-times" className="p-button-rounded p-button-text p-button-sm"
                  style={{ width: 32, height: 32, color: '#ef4444' }} tooltip="Cancel Edit"
                  tooltipOptions={{ position: 'top' }} onClick={handleToggleEdit} />
              )}
            </div>
          </div>
          <div style={{ padding: '18px 20px 22px' }}>
            {isEditing ? (
              <div className="p-fluid flex flex-column gap-3 mt-2">
                <div className="field">
                  <label className="font-bold text-xs text-slate-500 block mb-1">Officer Name</label>
                  <InputText value={officer.name} onChange={e => setField('name', e.target.value)} placeholder="Enter full name" className="p-inputtext-sm font-semibold" />
                </div>
                <div className="field">
                  <label className="font-bold text-xs text-slate-500 block mb-1">Designation</label>
                  <InputText value={officer.designation} onChange={e => setField('designation', e.target.value)} placeholder="E.g. Executive Engineer" className="p-inputtext-sm font-semibold" />
                </div>
                <div className="field">
                  <label className="font-bold text-xs text-slate-500 block mb-1">Mobile No.</label>
                  <InputText value={officer.mobile} onChange={e => setField('mobile', e.target.value)} placeholder="E.g. +91 98270XXXXX" className="p-inputtext-sm font-semibold" />
                </div>
                <div className="field">
                  <label className="font-bold text-xs text-slate-500 block mb-1">Office Address</label>
                  <InputTextarea value={officer.address} onChange={e => setField('address', e.target.value)} placeholder="Enter complete office address" rows={3} className="p-inputtext-sm font-semibold" style={{ resize: 'none' }} />
                </div>
                <Button label={isLastSubDiv ? 'Save & Proceed' : 'Save Officer Details'}
                  icon={isLastSubDiv ? 'pi pi-arrow-right' : 'pi pi-check'}
                  onClick={handleSave} className="p-button-sm mt-2"
                  style={{ background: `linear-gradient(135deg, ${role.color}, ${role.color}cc)`, border: 'none', boxShadow: `0 4px 12px ${role.color}35`, fontWeight: 700 }} />
              </div>
            ) : (
              <div className="flex flex-column align-items-center text-center p-2 gap-3 mt-1">
                <div className="flex align-items-center justify-content-center border-circle font-bold"
                  style={{ width: 64, height: 64, fontSize: 22, background: role.lightBg, color: role.color, border: `2px dashed ${role.color}` }}>
                  {officer.name ? officer.name.charAt(0) : 'U'}
                </div>
                <div>
                  <h3 className="m-0 font-bold text-slate-800 text-lg">{officer.name || 'Unassigned'}</h3>
                  <span style={{ display: 'inline-block', marginTop: 4, fontSize: 10, fontWeight: 700, color: role.color, background: role.lightBg, border: `1px solid ${role.border}`, padding: '2px 10px', borderRadius: 20, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {officer.designation || 'No Designation'}
                  </span>
                </div>
                <div className="w-full flex flex-column gap-2 text-left" style={{ borderTop: '1px solid #f1f5f9', paddingTop: 12 }}>
                  <div className="flex align-items-center gap-3 text-slate-600 text-sm">
                    <i className="pi pi-phone" style={{ color: role.color }} />
                    <span className="font-semibold">{officer.mobile || 'No Mobile Registered'}</span>
                  </div>
                  <div className="flex align-items-start gap-3 text-slate-600 text-sm mt-1">
                    <i className="pi pi-map-marker mt-1" style={{ color: role.color }} />
                    <span className="font-semibold leading-relaxed text-slate-500">{officer.address || 'No Address Listed'}</span>
                  </div>
                </div>
                <Button label={isLastSubDiv ? 'Save & Proceed' : nextLabel}
                  icon={isLastSubDiv ? 'pi pi-arrow-right' : 'pi pi-chevron-right'}
                  onClick={handleNextProgress}
                  className={`p-button-sm w-full mt-2 ${isLastSubDiv ? '' : 'p-button-outlined'}`}
                  style={isLastSubDiv
                    ? { background: 'linear-gradient(135deg, #10b981, #059669)', border: 'none', fontWeight: 700 }
                    : { fontWeight: 700, color: role.color, borderColor: role.border }} />
              </div>
            )}
          </div>
        </div>

        {/* RIGHT SPACER */}
        <div />

        {/* RIGHT PANEL */}
        <div style={{
          position: 'absolute', left: 396, top: 0, right: 0, bottom: 0,
          background: '#fff', borderRadius: 16, overflow: 'hidden',
          border: `1.5px solid ${activeRole === 'obs' ? '#a5f3fc' : '#e2e8f0'}`,
          boxShadow: activeRole === 'obs' ? '0 1px 12px rgba(8,145,178,0.08)' : '0 1px 4px rgba(0,0,0,0.05)',
          display: 'flex', flexDirection: 'column'
        }}>
          <div style={{ height: 4, background: activeRole === 'obs' ? 'linear-gradient(90deg, #0891b2, #06b6d4, #67e8f9)' : 'linear-gradient(90deg, #94a3b8, #cbd5e1)', flexShrink: 0 }} />

          {activeRole === 'obs' ? (
            /* ══════════════════════════════════════════════════════
               OBSERVER DETAIL CARD — EXECUTIVE DISPLAY (AUTO-LOADED)
            ══════════════════════════════════════════════════════ */
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', background: '#fafcff', overflow: 'hidden' }}>
              
              {/* Header Bar */}
              <div style={{
                padding: '12px 20px', background: '#ffffff',
                borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{
                    width: 34, height: 34, borderRadius: 10,
                    background: 'linear-gradient(135deg, #0284c7, #0891b2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(8,145,178,0.25)'
                  }}>
                    <i className="pi pi-shield" style={{ color: '#fff', fontSize: 15 }} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 13, color: '#0f172a', letterSpacing: '-0.01em' }}>Observer Official Mandate</div>
                    <div style={{ fontSize: 10, color: '#64748b', fontWeight: 600 }}>Secured System Synchronization</div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 20,
                    padding: '4px 12px', fontSize: 11, fontWeight: 700, color: '#15803d'
                  }}>
                    <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 0 2px #dcfce7' }} />
                    Auto-Loaded
                  </div>
                </div>
              </div>

              {/* Portal Sync Banner */}
              <div style={{
                background: 'linear-gradient(90deg, #f0f9ff 0%, #e0f2fe 100%)',
                borderBottom: '1px solid #bae6fd', padding: '6px 20px',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <i className="pi pi-sync" style={{ color: '#0284c7', fontSize: 11 }} />
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#0369a1' }}>
                    Synced with राज्य निर्वाचन आयोग Portal
                  </span>
                </div>
                <span style={{ fontSize: 10, fontWeight: 600, color: '#64748b' }}>
                  Last auto-fetch: <strong style={{ color: '#334155' }}>Today, 10:32 AM</strong>
                </span>
              </div>

              {/* Main Body (Strictly No-Scroll Fit) */}
              <div style={{ padding: '16px 20px', flex: 1, display: 'flex', flexDirection: 'column', gap: 14, overflow: 'hidden', justifyContent: 'space-between' }}>

                {/* Hero Observer Designation Banner (Light Mode) */}
                <div style={{
                  background: 'linear-gradient(135deg, #e0f2fe 0%, #f0f9ff 50%, #ecfeff 100%)',
                  border: '1.5px solid #bae6fd',
                  borderRadius: 14, padding: '14px 18px', color: '#0c4a6e',
                  boxShadow: '0 4px 14px rgba(2, 132, 199, 0.08)',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: 12,
                      background: '#ffffff',
                      border: '1px solid #7dd3fc',
                      boxShadow: '0 2px 8px rgba(8, 145, 178, 0.15)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                      <i className="pi pi-eye" style={{ color: '#0284c7', fontSize: 20 }} />
                    </div>
                    <div>
                      <div style={{ fontSize: 10, fontWeight: 800, color: '#0369a1', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                        Assigned Role & Classification
                      </div>
                      <div style={{ fontSize: 18, fontWeight: 900, color: '#0c4a6e', marginTop: 1, letterSpacing: '-0.01em' }}>
                        Election Observer
                      </div>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 10, fontWeight: 800, color: '#0369a1', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      Jurisdiction Level
                    </div>
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', gap: 5, marginTop: 4,
                      background: '#ffffff', border: '1.5px solid #38bdf8',
                      color: '#0284c7', padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 800,
                      boxShadow: '0 2px 6px rgba(2, 132, 199, 0.08)'
                    }}>
                      <i className="pi pi-building" style={{ fontSize: 10, color: '#0284c7' }} />
                      Nagar Palika Parishad
                    </span>
                  </div>
                </div>

                {/* 2x2 Metadata Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, flexShrink: 0 }}>
                  
                  {/* Election Type Card */}
                  <div style={{
                    background: '#ffffff', border: '1.5px solid #e2e8f0', borderRadius: 12, padding: '12px 14px',
                    display: 'flex', alignItems: 'center', gap: 12, boxShadow: '0 2px 6px rgba(0,0,0,0.02)'
                  }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 10, background: '#f0f9ff', border: '1px solid #bae6fd',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                    }}>
                      <i className="pi pi-flag" style={{ color: '#0284c7', fontSize: 14 }} />
                    </div>
                    <div>
                      <div style={{ fontSize: 10, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Election Type</div>
                      <div style={{ fontSize: 13, fontWeight: 800, color: '#0f172a', marginTop: 1 }}>Nagar Nikay</div>
                      <div style={{ fontSize: 10, color: '#0284c7', fontWeight: 700 }}>निकाय चुनाव 2025</div>
                    </div>
                  </div>

                  {/* District Jurisdiction */}
                  <div style={{
                    background: '#ffffff', border: '1.5px solid #e2e8f0', borderRadius: 12, padding: '12px 14px',
                    display: 'flex', alignItems: 'center', gap: 12, boxShadow: '0 2px 6px rgba(0,0,0,0.02)'
                  }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 10, background: '#f5f3ff', border: '1px solid #ddd6fe',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                    }}>
                      <i className="pi pi-map-marker" style={{ color: '#7c3aed', fontSize: 14 }} />
                    </div>
                    <div>
                      <div style={{ fontSize: 10, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Assigned District</div>
                      <div style={{ fontSize: 13, fontWeight: 800, color: '#0f172a', marginTop: 1 }}>Dhar District</div>
                      <div style={{ fontSize: 10, color: '#7c3aed', fontWeight: 700 }}>Madhya Pradesh</div>
                    </div>
                  </div>

                </div>

                {/* Appointment Timeline Section */}
                <div style={{
                  background: '#ffffff', border: '1.5px solid #e2e8f0', borderRadius: 14, padding: '14px 16px',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', gap: 12, flexShrink: 0
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <i className="pi pi-calendar" style={{ color: '#0284c7', fontSize: 13 }} />
                      <span style={{ fontSize: 11, fontWeight: 800, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        Appointment Tenure & Schedule
                      </span>
                    </div>

                    <span style={{
                      background: '#f1f5f9', color: '#475569', fontSize: 10, fontWeight: 700,
                      padding: '2px 8px', borderRadius: 6
                    }}>
                      Official Order Dated
                    </span>
                  </div>

                  {/* Dates Horizontal Grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
                    
                    {/* Appointment Issued */}
                    <div style={{ background: '#fffbeb', border: '1px solid #fef3c7', borderRadius: 10, padding: '10px 12px' }}>
                      <div style={{ fontSize: 9, fontWeight: 700, color: '#d97706', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Appt. Date</div>
                      <div style={{ fontSize: 13, fontWeight: 800, color: '#92400e', marginTop: 3 }}>15 Aug 2025</div>
                      <div style={{ fontSize: 10, fontWeight: 600, color: '#b45309', marginTop: 1 }}>शुक्रवार</div>
                    </div>

                    {/* From Date */}
                    <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 10, padding: '10px 12px' }}>
                      <div style={{ fontSize: 9, fontWeight: 700, color: '#16a34a', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Tenure Starts</div>
                      <div style={{ fontSize: 13, fontWeight: 800, color: '#14532d', marginTop: 3 }}>10 Aug 2025</div>
                      <div style={{ fontSize: 10, fontWeight: 600, color: '#15803d', marginTop: 1 }}>रविवार</div>
                    </div>

                    {/* To Date */}
                    <div style={{ background: '#fef2f2', border: '1px solid #fecdd3', borderRadius: 10, padding: '10px 12px' }}>
                      <div style={{ fontSize: 9, fontWeight: 700, color: '#dc2626', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Tenure Ends</div>
                      <div style={{ fontSize: 13, fontWeight: 800, color: '#7f1d1d', marginTop: 3 }}>25 Aug 2025</div>
                      <div style={{ fontSize: 10, fontWeight: 600, color: '#b91c1c', marginTop: 1 }}>सोमवार</div>
                    </div>

                  </div>

                  {/* Timeline Bar Summary */}
                  <div style={{
                    background: 'linear-gradient(90deg, #ecfdf5 0%, #e0f2fe 100%)',
                    border: '1px solid #a7f3d0', borderRadius: 10, padding: '8px 14px',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{
                        width: 24, height: 24, borderRadius: 6, background: '#10b981',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                      }}>
                        <i className="pi pi-clock" style={{ color: '#fff', fontSize: 11 }} />
                      </div>
                      <span style={{ fontSize: 11, fontWeight: 700, color: '#065f46' }}>
                        Total Active Duration
                      </span>
                    </div>

                    <span style={{ fontSize: 12, fontWeight: 800, color: '#047857', background: '#ffffff', padding: '3px 10px', borderRadius: 8, border: '1px solid #6ee7b7' }}>
                      15 Days Active
                    </span>
                  </div>

                </div>

              </div>
            </div>
          ) : (
            /* EXISTING BOOTHS / COVERAGE PANEL */
            <>
              <div style={{ padding: '14px 18px', borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
                <span className="text-base font-bold text-slate-700 flex align-items-center">
                  <i className="pi pi-building text-primary mr-2 text-lg" />
                  {(activeRole === 'ro' || activeRole === 'aro' || ((activeRole === 'fst' || activeRole === 'vst') && level === 'Block'))
                    ? `Block Coverage — ${activeBlock}`
                    : `Polling Booths in ${curSubDiv}`}
                </span>
                <span className="text-xs font-semibold text-slate-400">Purely Read-Only context</span>
              </div>
              <div style={{ padding: '16px 20px', flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
                {activeRole === 'so' ? (
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, overflow: 'hidden' }}>
                    <DataTable value={booths} className="p-datatable-sm mt-1 h-full" responsiveLayout="scroll" scrollable scrollHeight="flex"
                      emptyMessage={`No booths assigned to this ${activeRole === 'so' ? 'sector' : 'zone'}.`}>
                      <Column field="boothNumber" header="Polling Booth No" sortable className="text-center font-bold text-indigo-600" headerClassName="text-center" style={{ width: '22%' }} />
                      <Column field="boothName" header="Polling Booth Name" sortable className="font-bold text-slate-700 text-center" headerClassName="text-center" />
                      <Column field="sthanBhawan" header="Sthan / Bhawan Location" className="text-xs text-slate-600 font-semibold text-center" headerClassName="text-center" />
                    </DataTable>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14, flex: 1, minHeight: 0 }}>
                    {(activeRole === 'ro' || activeRole === 'aro' || ((activeRole === 'fst' || activeRole === 'vst') && level === 'Block')) && (
                      <>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                          {[
                            { label: 'Zones', value: '4', icon: 'pi pi-map', color: '#ec4899' },
                            { label: 'Sectors', value: '4', icon: 'pi pi-sitemap', color: '#6366f1' },
                            { label: 'Routes', value: '18', icon: 'pi pi-directions', color: '#f59e0b' },
                            { label: 'Polling Booths', value: '11', icon: 'pi pi-building', color: '#10b981' },
                          ].map(item => (
                            <div key={item.label} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 10, padding: '10px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, textAlign: 'center' }}>
                              <div style={{ width: 30, height: 30, borderRadius: 8, background: `${item.color}12`, border: `1px solid ${item.color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <i className={item.icon} style={{ fontSize: 13, color: item.color }} />
                              </div>
                              <div style={{ fontWeight: 900, fontSize: 17, color: '#1e293b', lineHeight: 1 }}>{item.value}</div>
                              <div style={{ fontSize: 9, color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', lineHeight: 1.3 }}>{item.label}</div>
                            </div>
                          ))}
                        </div>
                        <div style={{ background: '#f0f9ff', border: '1px solid #bae6fd', borderRadius: 10, padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{ width: 32, height: 32, borderRadius: 8, background: '#0ea5e915', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <i className="pi pi-inbox" style={{ color: '#0ea5e9', fontSize: 14 }} />
                          </div>
                          <div>
                            <div style={{ fontSize: 10, fontWeight: 800, color: '#0284c7', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Vitran Kendra</div>
                            <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>Govt. Excellence School, {activeBlock}</div>
                          </div>
                        </div>
                      </>
                    )}
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
                      <div style={{ fontSize: 11, fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                        <i className="pi pi-building" style={{ color: '#6366f1', fontSize: 12 }} />
                        Sector-wise Polling Booths
                      </div>
                      <div style={{ flex: 1, minHeight: 0, overflow: 'hidden' }}>
                        <DataTable
                          value={[
                            { sector: 'Sector 1', boothNumber: '101', boothName: 'Barkhera', sthanBhawan: 'Govt. Primary School Room 1' },
                            { sector: 'Sector 1', boothNumber: '102', boothName: 'Khajuri Kalan', sthanBhawan: 'Anganwadi Kendra Center' },
                            { sector: 'Sector 1', boothNumber: '103', boothName: 'Misrod', sthanBhawan: 'Community Center East Wing' },
                            { sector: 'Sector 2', boothNumber: '201', boothName: 'Town Center', sthanBhawan: 'Govt. Boys High School Hall' },
                            { sector: 'Sector 2', boothNumber: '202', boothName: 'Bhayana', sthanBhawan: 'Panchayat Hall Building' },
                            { sector: 'Sector 2', boothNumber: '203', boothName: 'Govindpura', sthanBhawan: 'Govt. High School Hall' },
                            { sector: 'Sector 3', boothNumber: '301', boothName: 'Kila Ward', sthanBhawan: 'Govt. High School Near Fort' },
                            { sector: 'Sector 3', boothNumber: '302', boothName: 'Talab Chowk', sthanBhawan: 'Community Hall Room 2' },
                            { sector: 'Sector 4', boothNumber: '401', boothName: 'Ghatia', sthanBhawan: 'Govt. Primary School Ghatia' },
                            { sector: 'Sector 4', boothNumber: '402', boothName: 'Biaora Crossing', sthanBhawan: 'Janapad Panchayat Hall' },
                          ]}
                          className="p-datatable-sm h-full" responsiveLayout="scroll"
                          rowGroupMode="rowspan" groupRowsBy="sector" sortField="sector" sortOrder={1}
                          scrollable scrollHeight="flex">
                          <Column field="sector" header="Sector" style={{ width: '18%', fontWeight: 800 }} headerClassName="text-center" className="text-center"
                            body={(row) => (<span style={{ display: 'inline-block', padding: '2px 8px', borderRadius: 6, background: '#eef2ff', color: '#6366f1', fontWeight: 800, fontSize: 11 }}>{row.sector}</span>)} />
                          <Column field="boothNumber" header="Booth No." sortable className="text-center font-bold text-indigo-600" headerClassName="text-center" style={{ width: '16%' }} />
                          <Column field="boothName" header="Booth Name" sortable className="font-bold text-slate-700 text-center" headerClassName="text-center" />
                          <Column field="sthanBhawan" header="Sthan / Bhawan Location" className="text-xs text-slate-600 font-semibold text-center" headerClassName="text-center" />
                        </DataTable>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
}
