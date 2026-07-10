/**
 * vehicleReqStore.js
 * Lightweight shared store for demo purposes — bridges OfficialVehicleRequirement
 * (writer) and ROVehicleAllocation (reader) without Redux or Context.
 */

// Internal state
let _requirements = [];
let _listeners = [];

// Subscribe to changes (returns unsubscribe fn)
export function subscribe(fn) {
  _listeners.push(fn);
  return () => { _listeners = _listeners.filter(l => l !== fn); };
}

// Notify all subscribers
function _notify() {
  _listeners.forEach(fn => fn([..._requirements]));
}

// Read current requirements
export function getRequirements() {
  return [..._requirements];
}

// Called from OfficialVehicleRequirement when a requirement is saved/updated
export function upsertRequirement(entry) {
  const idx = _requirements.findIndex(r => r.id === entry.id);
  if (idx !== -1) {
    _requirements[idx] = { ...entry };
  } else {
    // Also check duplicate draft (same role+vehicleType+vehicleSubType+Draft)
    const dupIdx = _requirements.findIndex(r =>
      r.roleId === entry.roleId &&
      r.vehicleType === entry.vehicleType &&
      r.vehicleSubType === entry.vehicleSubType &&
      r.status === 'Draft'
    );
    if (dupIdx !== -1) {
      _requirements[dupIdx] = {
        ..._requirements[dupIdx],
        quantity: _requirements[dupIdx].quantity + entry.quantity,
        remarks: [_requirements[dupIdx].remarks, entry.remarks].filter(Boolean).join('; '),
      };
    } else {
      _requirements.push({ ...entry });
    }
  }
  _notify();
}

// Called from OfficialVehicleRequirement when a requirement is deleted
export function removeRequirement(id) {
  _requirements = _requirements.filter(r => r.id !== id);
  _notify();
}

// Called from ROVehicleAllocation when a req is marked Requisitioned/Allocated
export function updateStatus(id, status) {
  const idx = _requirements.findIndex(r => r.id === id);
  if (idx !== -1) {
    _requirements[idx] = { ..._requirements[idx], status };
    _notify();
  }
}
