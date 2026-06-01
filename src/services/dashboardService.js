// Mock service for E-Transport Election Logistics Dashboard

export function fetchKpis() {
  return {
    totalSectors: 12,
    routeCreationStatus: "9 / 12",
    sectorOfficerReadiness: "10 / 12",
    vehicleAcquisitionCoverage: "42 / 50",
    vehiclesFueled: "138 / 155",
    totalFuelAmountDue: "₹2,48,500",
    totalRentAmountDue: "₹5,82,400"
  };
}

export function fetchVehicleOwnershipData() {
  return [
    { type: 'Government Owned', value: 185 },
    { type: 'Privately Owned', value: 340 }
  ];
}

export function fetchFinancialLiabilityData() {
  return [
    { district: 'Bhopal', fuelAmount: 4.5, rentAmount: 9.8 },
    { district: 'Indore', fuelAmount: 5.8, rentAmount: 12.4 },
    { district: 'Gwalior', fuelAmount: 3.2, rentAmount: 7.5 },
    { district: 'Jabalpur', fuelAmount: 4.0, rentAmount: 8.9 },
    { district: 'Ujjain', fuelAmount: 2.8, rentAmount: 6.2 },
    { district: 'Rajgarh', fuelAmount: 5.2, rentAmount: 11.8 }
  ];
}

export function fetchTransitFunnelData() {
  return [
    { stage: '1. Total Vehicles Planned', count: 180 },
    { stage: '2. Departed Vitran Kendra', count: 145 },
    { stage: '3. Reached Last Booth', count: 98 },
    { stage: '4. Safely Returned', count: 42 }
  ];
}

export function fetchDistrictAllocationData() {
  return [
    { district: 'Bhopal', acquired: 120, pending: 15 },
    { district: 'Indore', acquired: 145, pending: 8 },
    { district: 'Gwalior', acquired: 95, pending: 22 },
    { district: 'Jabalpur', acquired: 110, pending: 18 },
    { district: 'Ujjain', acquired: 85, pending: 25 },
    { district: 'Rajgarh', acquired: 145, pending: 10 }
  ];
}

export function fetchTransitTimelineData() {
  return [
    { time: '06:00', departed: 10, reached: 0, returned: 0 },
    { time: '08:00', departed: 45, reached: 15, returned: 0 },
    { time: '10:00', departed: 98, reached: 52, returned: 2 },
    { time: '12:00', departed: 130, reached: 95, returned: 12 },
    { time: '14:00', departed: 145, reached: 128, returned: 35 },
    { time: '16:00', departed: 152, reached: 142, returned: 78 },
    { time: '18:00', departed: 155, reached: 150, returned: 124 }
  ];
}

export function fetchRouteEfficiencyData() {
  return [
    { planned: 12, actual: 12 },
    { planned: 18, actual: 19.5 },
    { planned: 25, actual: 24.8 },
    { planned: 30, actual: 36.2 },
    { planned: 42, actual: 43.0 },
    { planned: 50, actual: 58.5 },
    { planned: 15, actual: 15.2 },
    { planned: 22, actual: 28.0 },
    { planned: 35, actual: 35.5 },
    { planned: 48, actual: 52.1 }
  ];
}

export function fetchVehicleRequirementData() {
  return [
    { type: 'Heavy Bus', count: 42 },
    { type: 'Mini Bus', count: 68 },
    { type: 'SUV/Bolero', count: 85 },
    { type: 'Light Goods', count: 18 }
  ];
}
