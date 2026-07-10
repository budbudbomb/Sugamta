import React, { useState, useRef } from 'react';
import { Toast } from 'primereact/toast';
import { RadioButton } from 'primereact/radiobutton';
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';

// ─── Data ──────────────────────────────────────────────────────────────────────
const DISTRICT_BLOCKS = [
  'Dhar', 'Badnawar', 'Sardarpur', 'Kukshi', 'Gandhwani',
  'Manawar', 'Dharampuri', 'Nisarpur', 'Nalchha', 'Tirla',
  'Dahi', 'Umarban', 'Bagh'
];

const GOVT_DEPARTMENTS = [
  { label: 'Public Works Department (PWD)', value: 'PWD' },
  { label: 'Water Resources Department (WRD)', value: 'WRD' },
  { label: 'Forest Department', value: 'Forest' },
  { label: 'Education Department', value: 'Education' },
  { label: 'Municipal Corporation', value: 'Municipal' },
  { label: 'Police Department', value: 'Police' }
];
const VEHICLE_CATEGORIES = [
  {
    type: 'Bus',
    icon: 'pi pi-send',
    emoji: '🚌',
    color: '#6366f1',
    lightColor: '#eef2ff',
    borderColor: '#e0e7ff',
    subTypes: [
      { name: '28-Seater', required: 13, secured: 0 },
      { name: '48-Seater', required: 20, secured: 0 },
    ],
  },
  {
    type: 'Car',
    icon: 'pi pi-car',
    emoji: '🚗',
    color: '#10b981',
    lightColor: '#ecfdf5',
    borderColor: '#a7f3d0',
    subTypes: [
      { name: 'Sedan', required: 12, secured: 0 },
      { name: 'SUV', required: 6, secured: 0 },
    ],
  },
  {
    type: 'Loading Van',
    icon: 'pi pi-box',
    emoji: '📦',
    color: '#f59e0b',
    lightColor: '#fffbeb',
    borderColor: '#fde68a',
    subTypes: [
      { name: 'Mini Van', required: 14, secured: 0 },
    ],
  },
];

// ─── Main Component ────────────────────────────────────────────────────────────
export default function VehicleRequisition() {
  const toast = useRef(null);

  const [categories, setCategories] = useState(VEHICLE_CATEGORIES);
  const [selectedType, setSelectedType] = useState('Bus');
  const [selectedSubType, setSelectedSubType] = useState('28-Seater');
  
  const [selectedBlock, setSelectedBlock] = useState(DISTRICT_BLOCKS[0]);

  const [acqType, setAcqType] = useState('Private');
  const [privateSubType, setPrivateSubType] = useState('Individual'); // 'Individual' or 'Agency'
  const [selectedDept, setSelectedDept] = useState(null);
  const [ownerName, setOwnerName] = useState('');
  const [mobileNo, setMobileNo] = useState('');
  const [officerName, setOfficerName] = useState('');
  const [bankAccNo, setBankAccNo] = useState('');
  const [ifscCode, setIfscCode] = useState('SBIN0XXXXXX');
  const [plateNumbers, setPlateNumbers] = useState(['']);

  const activeCategory = categories.find(c => c.type === selectedType);
  const activeSubType = activeCategory?.subTypes.find(st => st.name === selectedSubType);

  const totalRequired = categories.reduce((sum, c) => sum + c.subTypes.reduce((s, st) => s + st.required, 0), 0);
  const totalSecured = categories.reduce((sum, c) => sum + c.subTypes.reduce((s, st) => s + st.secured, 0), 0);
  const overallPct = totalRequired ? Math.round((totalSecured / totalRequired) * 100) : 0;

  const addPlate = () => setPlateNumbers(prev => [...prev, '']);
  const removePlate = (i) => setPlateNumbers(prev => prev.filter((_, idx) => idx !== i));
  const updatePlate = (i, val) => setPlateNumbers(prev => prev.map((p, idx) => idx === i ? val : p));

  const validPlates = plateNumbers.filter(p => p.trim().length > 0);

  const handleSubmit = () => {
    if (!ownerName.trim()) {
      toast.current.show({ severity: 'warn', summary: 'Missing Owner', detail: 'Please enter the owner / transport company name.', life: 2500 });
      return;
    }
    if (validPlates.length === 0) {
      toast.current.show({ severity: 'warn', summary: 'No Plate Number', detail: 'Please enter at least one registered plate number.', life: 2500 });
      return;
    }

    const count = validPlates.length;

    setCategories(prev =>
      prev.map(cat =>
        cat.type !== selectedType ? cat : {
          ...cat,
          subTypes: cat.subTypes.map(st =>
            st.name !== selectedSubType ? st : {
              ...st,
              secured: Math.min(st.required, st.secured + count),
            }
          ),
        }
      )
    );

    toast.current.show({
      severity: 'success',
      summary: 'Requisition Secured',
      detail: `${count} ${selectedSubType} (${selectedType}) vehicle${count > 1 ? 's' : ''} secured successfully.`,
      life: 3000,
    });

    setOwnerName('');
    setMobileNo('');
    setOfficerName('');
    setBankAccNo('');
    setIfscCode('SBIN0XXXXXX');
    setPlateNumbers(['']);
    setAcqType('Private');
  };

  const handleTypeSelect = (type) => {
    setSelectedType(type);
    const cat = categories.find(c => c.type === type);
    if (cat) setSelectedSubType(cat.subTypes[0].name);
  };

  const remainingForActive = activeSubType
    ? Math.max(0, activeSubType.required - activeSubType.secured)
    : 0;

  return (
    <div style={{ fontFamily: "'Inter', sans-serif" }}>
      <Toast ref={toast} position="top-right" />

      {/* ── Header ── */}
      <div className="flex align-items-center justify-content-between mb-4">
        <div>
          <h2 className="m-0 font-bold text-3xl" style={{
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>
            Vehicle Requisition
          </h2>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: '#64748b' }}>
            District RTO Portal • Register vehicles by category for election deployment
          </p>
        </div>

        {/* Overall Progress donut */}
        <div style={{
          background: 'linear-gradient(135deg, #1e293b, #0f172a)',
          borderRadius: 14, padding: '10px 20px',
          display: 'flex', alignItems: 'center', gap: 14,
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 10, color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Overall Progress</div>
            <div style={{ fontSize: 13, color: '#f8fafc', fontWeight: 700 }}>{totalSecured} / {totalRequired} secured</div>
          </div>
          <div style={{
            width: 52, height: 52, borderRadius: '50%',
            background: `conic-gradient(#6366f1 ${overallPct * 3.6}deg, #334155 0deg)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 0 4px rgba(99,102,241,0.15)',
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: '50%',
              background: '#1e293b',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 800, fontSize: 12, color: '#c7d2fe',
            }}>
              {overallPct}%
            </div>
          </div>
        </div>
      </div>



      {/* ── Category Progress Cards ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
        {categories.map(cat => {
          const catTotal = cat.subTypes.reduce((s, st) => s + st.required, 0);
          const catSecured = cat.subTypes.reduce((s, st) => s + st.secured, 0);
          const catPct = catTotal ? Math.round((catSecured / catTotal) * 100) : 0;
          const isComplete = catPct === 100;

          return (
            <div key={cat.type} style={{
              background: '#fff', borderRadius: 16,
              border: `1.5px solid ${isComplete ? '#a7f3d0' : cat.borderColor}`,
              overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
            }}>
              <div style={{ height: 3, background: `linear-gradient(90deg, ${cat.color}, ${cat.color}88)` }} />
              <div style={{ padding: '16px 18px' }}>
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 10,
                      background: cat.lightColor, border: `1px solid ${cat.borderColor}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
                    }}>
                      {cat.emoji}
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: 14, color: '#1e293b' }}>{cat.type}</div>
                      <div style={{ fontSize: 11, color: '#94a3b8' }}>{catTotal} required total</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {isComplete && (
                      <span style={{
                        background: '#ecfdf5', color: '#059669',
                        border: '1px solid #a7f3d0', borderRadius: 20,
                        fontSize: 10, fontWeight: 700, padding: '2px 8px',
                      }}>
                        ✓ Complete
                      </span>
                    )}
                    <span style={{ fontWeight: 800, fontSize: 22, color: cat.color }}>{catPct}%</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div style={{ background: '#f1f5f9', borderRadius: 99, height: 6, marginBottom: 14, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', width: `${catPct}%`,
                    background: isComplete ? 'linear-gradient(90deg, #10b981, #34d399)' : `linear-gradient(90deg, ${cat.color}, ${cat.color}bb)`,
                    borderRadius: 99, transition: 'width 0.5s ease',
                  }} />
                </div>

                {/* Sub-types */}
                {cat.subTypes.map(st => {
                  const stLeft = Math.max(0, st.required - st.secured);
                  const stPct = st.required ? Math.round((st.secured / st.required) * 100) : 0;
                  const stDone = stLeft === 0;
                  return (
                    <div key={st.name} style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: '7px 0', borderBottom: '1px solid #f8fafc',
                    }}>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 12, color: '#334155' }}>{st.name}</div>
                        <div style={{ fontSize: 10, color: '#94a3b8' }}>{st.secured} secured · {stLeft} remaining</div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ position: 'relative', width: 28, height: 28 }}>
                          <svg width={28} height={28} viewBox="0 0 28 28" style={{ transform: 'rotate(-90deg)' }}>
                            <circle cx={14} cy={14} r={11} fill="none" stroke="#f1f5f9" strokeWidth={3} />
                            <circle cx={14} cy={14} r={11} fill="none"
                              stroke={stDone ? '#10b981' : cat.color} strokeWidth={3} strokeLinecap="round"
                              strokeDasharray={`${(stPct / 100) * 69} 69`}
                              style={{ transition: 'stroke-dasharray 0.5s ease' }}
                            />
                          </svg>
                          {stDone && (
                            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, color: '#10b981' }}>✓</div>
                          )}
                        </div>
                        <span style={{
                          background: stDone ? '#ecfdf5' : cat.lightColor,
                          color: stDone ? '#059669' : cat.color,
                          border: `1px solid ${stDone ? '#a7f3d0' : cat.borderColor}`,
                          borderRadius: 8, padding: '2px 8px', fontSize: 11, fontWeight: 800,
                        }}>
                          {stDone ? 'Done' : `${stLeft} left`}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Block Selectors ── */}
      <div style={{ marginBottom: 24, overflowX: 'auto', display: 'flex', gap: 16, paddingBottom: 8, msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
        {DISTRICT_BLOCKS.map(block => {
          const isActive = selectedBlock === block;
          const segCount = (block.length % 3) + 2;
          const ringSize = 70, radius = 31;
          const circumference = 2 * Math.PI * radius;
          const gapArc = 5;
          const segArc = circumference / segCount;
          const dash = Math.max(segArc - gapArc, 1);
          return (
            <div
              key={block}
              onClick={() => setSelectedBlock(block)}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, cursor: 'pointer',
                flexShrink: 0, width: 84, padding: '4px 6px',
              }}
            >
              <span style={{ position: 'relative', width: ringSize, height: ringSize, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width={ringSize} height={ringSize} viewBox={`0 0 ${ringSize} ${ringSize}`} style={{ position: 'absolute', top: 0, left: 0, transform: 'rotate(-90deg)' }}>
                  {Array.from({ length: segCount }).map((_, i) => (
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
                  ))}
                </svg>
                <span style={{
                  width: 52, height: 52, borderRadius: '50%',
                  background: isActive ? 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)' : '#f8fafc',
                  border: isActive ? '2px solid #818cf8' : '2px solid #e2e8f0',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: isActive ? '0 6px 16px rgba(99,102,241,0.25)' : 'none',
                  color: isActive ? '#fff' : '#475569',
                  fontSize: 20, fontWeight: 800,
                  transition: 'all 0.2s ease',
                }}>
                  {block.charAt(0)}
                </span>
              </span>
              <span style={{
                fontSize: 11, fontWeight: isActive ? 700 : 600,
                color: isActive ? '#6366f1' : '#64748b'
              }}>
                {block}
              </span>
            </div>
          );
        })}
      </div>

      {/* ── Registration Form ── */}
      <div style={{
        background: '#fff', borderRadius: 16, border: '1px solid #f1f5f9',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)', overflow: 'hidden',
      }}>
        {/* Form header */}
        <div style={{
          padding: '14px 20px', borderBottom: '1px solid #f1f5f9',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: 'linear-gradient(120deg, #f8faff 0%, #fff 100%)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 34, height: 34, borderRadius: 9,
              background: '#eef2ff', border: '1px solid #e0e7ff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <i className="pi pi-car" style={{ color: '#6366f1', fontSize: 15 }} />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 13, color: '#1e293b' }}>Register Vehicles</div>
              <div style={{ fontSize: 11, color: '#94a3b8' }}>Fill details and submit — counts update automatically</div>
            </div>
          </div>
          {activeSubType && (
            <div style={{
              background: '#eef2ff', border: '1px solid #e0e7ff',
              borderRadius: 10, padding: '5px 12px',
              fontSize: 12, fontWeight: 700, color: '#6366f1',
            }}>
              {selectedSubType} {selectedType}: <span style={{ color: '#ef4444', marginLeft: 4 }}>{remainingForActive} remaining</span>
            </div>
          )}
        </div>

        <div style={{ padding: '20px' }}>
          {/* Vehicle Type Selection */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>Vehicle Type</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {categories.map(cat => (
                <button key={cat.type} onClick={() => handleTypeSelect(cat.type)} style={{
                  border: selectedType === cat.type ? `2px solid ${cat.color}` : '1.5px solid #e2e8f0',
                  borderRadius: 10, padding: '10px 16px', cursor: 'pointer',
                  background: selectedType === cat.type ? cat.lightColor : '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  fontWeight: 700, fontSize: 13,
                  color: selectedType === cat.type ? cat.color : '#475569',
                  transition: 'all 0.2s', outline: 'none',
                  boxShadow: selectedType === cat.type ? `0 2px 8px ${cat.color}22` : 'none',
                }}>
                  <span style={{ fontSize: 16 }}>{cat.emoji}</span>
                  {cat.type}
                </button>
              ))}
            </div>
          </div>

          {/* Sub-type Selection */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 10, fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>Vehicle Sub-Type</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {activeCategory?.subTypes.map(st => {
                const stLeft = Math.max(0, st.required - st.secured);
                const isActive = selectedSubType === st.name;
                return (
                  <button key={st.name} onClick={() => setSelectedSubType(st.name)} style={{
                    border: isActive ? `2px solid ${activeCategory.color}` : '1.5px solid #e2e8f0',
                    borderRadius: 99, padding: '6px 14px', cursor: 'pointer',
                    background: isActive ? activeCategory.color : '#fff',
                    display: 'flex', alignItems: 'center', gap: 8,
                    fontWeight: 700, fontSize: 12,
                    color: isActive ? '#fff' : '#475569',
                    transition: 'all 0.2s', outline: 'none',
                  }}>
                    {st.name}
                    <span style={{
                      background: stLeft === 0 ? (isActive ? 'rgba(255,255,255,0.2)' : '#ecfdf5') : (isActive ? 'rgba(255,255,255,0.2)' : '#fee2e2'),
                      color: stLeft === 0 ? (isActive ? '#fff' : '#059669') : (isActive ? '#fff' : '#ef4444'),
                      borderRadius: 99, padding: '1px 7px', fontSize: 10, fontWeight: 800,
                    }}>
                      {stLeft === 0 ? '✓ Done' : `${stLeft} left`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {/* Left column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <div style={{ fontSize: 10, fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>Requisition Type</div>
                <div style={{ display: 'flex', gap: 20 }}>
                  {['Private', 'Department'].map(t => (
                    <label key={t} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13, fontWeight: 600, color: '#334155' }}>
                      <RadioButton inputId={t} name="acqType" value={t} onChange={e => {
                        setAcqType(e.value);
                        if (e.value === 'Private') setSelectedDept(null);
                        else setPrivateSubType('Individual');
                      }} checked={acqType === t} />
                      {t}
                    </label>
                  ))}
                </div>
              </div>

              {/* Dynamic Owner/Department Field */}
              {acqType === 'Private' ? (
                <>
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>Private Owner Type</div>
                    <div style={{ display: 'flex', gap: 20 }}>
                      {['Individual', 'Agency'].map(t => (
                        <label key={t} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 12, fontWeight: 600, color: '#475569' }}>
                          <RadioButton inputId={t} name="privateSubType" value={t} onChange={e => setPrivateSubType(e.value)} checked={privateSubType === t} />
                          {t} owner
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>Owner / Agency Name</div>
                    <InputText
                      value={ownerName} onChange={e => setOwnerName(e.target.value)} placeholder={privateSubType === 'Individual' ? 'Owner Name' : 'Agency Name'}
                      className="w-full p-inputtext-sm"
                      style={{ borderRadius: 8, border: '1.5px solid #e2e8f0', fontFamily: 'inherit' }}
                    />
                  </div>
                </>
              ) : (
                <div>
                  <div style={{ fontSize: 10, fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>Department Name</div>
                  <Dropdown
                    value={selectedDept} onChange={(e) => setSelectedDept(e.value)}
                    options={GOVT_DEPARTMENTS} placeholder="Select Department"
                    className="w-full p-inputtext-sm"
                    style={{ borderRadius: 8, border: '1.5px solid #e2e8f0', fontFamily: 'inherit' }}
                  />
                </div>
              )}

              {[
                { label: 'Mobile Number', value: mobileNo, setter: setMobileNo, placeholder: 'Enter Mobile Number' },
                { label: 'Officer Name', value: officerName, setter: setOfficerName, placeholder: 'Assigned Officer Name' },
                { label: 'Bank Account No', value: bankAccNo, setter: setBankAccNo, placeholder: 'Enter Bank Account Number' },
                { label: 'Bank IFSC Code', value: ifscCode, setter: setIfscCode, placeholder: 'SBIN0XXXXXX' },
              ].map(({ label, value, setter, placeholder }) => (
                <div key={label}>
                  <div style={{ fontSize: 10, fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>{label}</div>
                  <InputText
                    value={value} onChange={e => setter(e.target.value)} placeholder={placeholder}
                    className="w-full p-inputtext-sm"
                    style={{ borderRadius: 8, border: '1.5px solid #e2e8f0', fontFamily: 'inherit' }}
                  />
                </div>
              ))}
            </div>

            {/* Right column — Plate Numbers */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <div style={{ fontSize: 10, fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Registered Plate No(s)</div>
                {validPlates.length > 0 && (
                  <span style={{ background: '#eef2ff', color: '#6366f1', border: '1px solid #e0e7ff', borderRadius: 8, padding: '2px 8px', fontSize: 10, fontWeight: 700 }}>
                    {validPlates.length} entered
                  </span>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {plateNumbers.map((plate, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 24, height: 24, borderRadius: 6, flexShrink: 0, background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 800, color: '#64748b' }}>
                      {i + 1}
                    </div>
                    <InputText
                      value={plate} onChange={e => updatePlate(i, e.target.value.toUpperCase())}
                      placeholder="MP04-XX-XXXX" className="p-inputtext-sm"
                      style={{ flex: 1, borderRadius: 8, border: '1.5px solid #e2e8f0', fontFamily: 'monospace', letterSpacing: '0.05em' }}
                    />
                    <button title="Upload Fitness Certificate" style={{
                      width: 28, height: 28, borderRadius: 7, border: '1px solid #e2e8f0', background: '#fff',
                      color: '#64748b', cursor: 'pointer', flexShrink: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', outline: 'none',
                    }}>
                      <i className="pi pi-file-pdf" style={{ fontSize: 12 }} />
                    </button>
                    <button title="Upload Vehicle Insurance" style={{
                      width: 28, height: 28, borderRadius: 7, border: '1px solid #e2e8f0', background: '#fff',
                      color: '#64748b', cursor: 'pointer', flexShrink: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', outline: 'none',
                    }}>
                      <i className="pi pi-shield" style={{ fontSize: 12 }} />
                    </button>
                    {plateNumbers.length > 1 && (
                      <button onClick={() => removePlate(i)} style={{
                        width: 28, height: 28, borderRadius: 7, border: '1px solid #fecaca', background: '#fff5f5',
                        color: '#ef4444', cursor: 'pointer', flexShrink: 0,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', outline: 'none',
                      }}>
                        <i className="pi pi-minus" style={{ fontSize: 10 }} />
                      </button>
                    )}
                  </div>
                ))}

                <button onClick={addPlate} style={{
                  width: '100%', padding: '8px', borderRadius: 8,
                  border: '1.5px dashed #c7d2fe', background: 'transparent',
                  color: '#6366f1', fontWeight: 700, fontSize: 12, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                  transition: 'all 0.2s', outline: 'none',
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#eef2ff'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
                >
                  <i className="pi pi-plus" style={{ fontSize: 11 }} />
                  Add Another Plate Number
                </button>

                <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 8, padding: '9px 12px', fontSize: 11, color: '#92400e', lineHeight: 1.5, marginTop: 4 }}>
                  <i className="pi pi-info-circle" style={{ marginRight: 5 }} />
                  If one owner is providing multiple vehicles, add all plate numbers here and submit once. The requirement count will decrease accordingly.
                </div>
              </div>
            </div>
          </div>

          {/* Submit */}
          <button onClick={handleSubmit} style={{
            width: '100%', marginTop: 24, padding: '13px', borderRadius: 10, border: 'none', cursor: 'pointer',
            background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
            color: '#fff', fontWeight: 800, fontSize: 14,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            boxShadow: '0 4px 14px rgba(99,102,241,0.35)', transition: 'all 0.2s', outline: 'none',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(99,102,241,0.45)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 14px rgba(99,102,241,0.35)'; }}
          >
            <i className="pi pi-check-circle" style={{ fontSize: 16 }} />
            Confirm &amp; Secure ({validPlates.length || 0} vehicle{validPlates.length !== 1 ? 's' : ''})
          </button>
        </div>
      </div>
    </div>
  );
}
