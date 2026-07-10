import React, { useState, useRef } from 'react';
import { Card } from 'primereact/card';
import { Dropdown } from 'primereact/dropdown';
import { InputText } from 'primereact/inputtext';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { RadioButton } from 'primereact/radiobutton';
import { Toast } from 'primereact/toast';
import { InputTextarea } from 'primereact/inputtextarea';
import { TabView, TabPanel } from 'primereact/tabview';
import { SelectButton } from 'primereact/selectbutton';
import { Calendar } from 'primereact/calendar';
import { InputNumber } from 'primereact/inputnumber';
import { Dialog } from 'primereact/dialog';


/* ----------------------------------------------------
   1. SECTOR OFFICER APPOINTMENT SCREEN
---------------------------------------------------- */
export function SectorOfficerAppointment({ onNext }) {
  const toast = useRef(null);
  const [electionType, setElectionType] = useState('Panchayat');
  const [block, setBlock] = useState('Sarangpur');
  const [activeTab, setActiveTab] = useState(0);

  // Edit/View toggling dictionary state per sector (by default, editable forms are shown)
  const [editingSectors, setEditingSectors] = useState({
    'Sector 1': true,
    'Sector 2': true,
    'Sector 3': true,
    'Sector 4': true
  });

  const blocks = [
    { label: 'Sarangpur', value: 'Sarangpur' },
    { label: 'Pachore', value: 'Pachore' },
    { label: 'Rajgarh', value: 'Rajgarh' }
  ];

  // Dynamic Sector State Mock Data
  const [sectorsData, setSectorsData] = useState({
    'Sector 1': {
      officer: { name: 'Dr. Vivek Saxena', designation: 'Assistant Professor', mobile: '9827012345', address: 'Govt. Degree College, Sarangpur' },
      booths: [
        { id: 1, boothNumber: '101', boothName: 'Barkhera', sthanBhawan: 'Govt. Primary School Room 1' },
        { id: 2, boothNumber: '102', boothName: 'Khajuri', sthanBhawan: 'Anganwadi Kendra Center' }
      ]
    },
    'Sector 2': {
      officer: { name: 'Shri Manoj Agrawal', designation: 'Executive Engineer', mobile: '9425098765', address: 'PWD Department Office, Rajgarh' },
      booths: [
        { id: 3, boothNumber: '201', boothName: 'Pachore Town Center', sthanBhawan: 'Govt. Boys High School' },
        { id: 4, boothNumber: '202', boothName: 'Bhayana', sthanBhawan: 'Panchayat Hall' }
      ]
    },
    'Sector 3': {
      officer: { name: 'Smt. Anjali Sharma', designation: 'Lecturer', mobile: '7000876543', address: 'Girls Higher Sec School, Narsinghgarh' },
      booths: [
        { id: 5, boothNumber: '301', boothName: 'Narsinghgarh Kila', sthanBhawan: 'Govt. High School Near Fort' },
        { id: 6, boothNumber: '302', boothName: 'Talab Chowk', sthanBhawan: 'Community Hall Room 2' }
      ]
    },
    'Sector 4': {
      officer: { name: 'Shri R. C. Patel', designation: 'Sub-Auditor', mobile: '8817923456', address: 'Cooperative Society Block Building, Biaora' },
      booths: [
        { id: 7, boothNumber: '401', boothName: 'Ghatia', sthanBhawan: 'Govt. Primary School Ghatia' },
        { id: 8, boothNumber: '402', boothName: 'Biaora Crossing', sthanBhawan: 'Janpad Panchayat Hall' }
      ]
    }
  });

  const handleInputChange = (sectorKey, field, value) => {
    setSectorsData(prev => ({
      ...prev,
      [sectorKey]: {
        ...prev[sectorKey],
        officer: {
          ...prev[sectorKey].officer,
          [field]: value
        }
      }
    }));
  };

  const handleToggleEdit = (sectorKey) => {
    setEditingSectors(prev => ({
      ...prev,
      [sectorKey]: !prev[sectorKey]
    }));
  };

  const handleSaveOfficerDetails = (sectorKey, index) => {
    // Save details and disable editing mode
    setEditingSectors(prev => ({
      ...prev,
      [sectorKey]: false
    }));

    toast.current.show({
      severity: 'success',
      summary: 'Officer Details Saved',
      detail: `Administrative credentials for ${sectorKey} updated successfully.`,
      life: 2000
    });

    const sectorKeys = Object.keys(sectorsData);
    if (index < sectorKeys.length - 1) {
      // Automatically move to the next sector tab
      setTimeout(() => {
        setActiveTab(index + 1);
      }, 600);
    } else {
      // Last sector! Save and automatically proceed to next screen
      setTimeout(() => {
        handleSaveAndNext();
      }, 600);
    }
  };

  const handleNextProgress = (sectorKey, index) => {
    const sectorKeys = Object.keys(sectorsData);
    if (index < sectorKeys.length - 1) {
      setActiveTab(index + 1);
    } else {
      handleSaveAndNext();
    }
  };

  const handleSaveAndNext = () => {
    toast.current.show({ 
      severity: 'success', 
      summary: 'Officer Rosters Saved', 
      detail: 'Sector Officers successfully assigned to respective booths. Proceeding to Vehicle Requisition...', 
      life: 3000 
    });
    if (onNext) setTimeout(() => onNext('vehicle-acquisition'), 1000);
  };

  return (
    <div className="grid animate-fade-in">
      <Toast ref={toast} />

      {/* Top Header Panel */}
      <div className="col-12 flex align-items-center justify-content-between mb-2">
        <div>
          <h2 className="m-0 font-bold gradient-text text-3xl">Sector Officer Appointment</h2>
          <p className="text-slate-500 m-0 mt-1 text-sm font-medium">Assign administrative officers to coordinate poll operations across sectors.</p>
        </div>
      </div>

      {/* 1. Top Filters Section (Card) */}
      <div className="col-12 mb-3">
        <Card className="glass-panel" title={<span className="text-lg font-bold text-slate-700 flex align-items-center"><i className="pi pi-filter mr-2 text-primary text-xl"></i>Appointment Filter Scope</span>}>
          <div className="p-fluid grid align-items-center">
            
            {/* Election Type (RadioButton Selection) */}
            <div className="field col-12 md:col-6">
              <label className="font-semibold text-sm text-slate-600 block mb-2">Election Type</label>
              <div className="flex flex-wrap gap-4 mt-2">
                <div className="flex align-items-center">
                  <RadioButton 
                    inputId="elecPanchayat" 
                    name="electionType" 
                    value="Panchayat" 
                    onChange={(e) => setElectionType(e.value)} 
                    checked={electionType === 'Panchayat'} 
                  />
                  <label htmlFor="elecPanchayat" className="ml-2 font-semibold text-slate-700 cursor-pointer">Panchayat</label>
                </div>
                <div className="flex align-items-center">
                  <RadioButton 
                    inputId="elecNagariya" 
                    name="electionType" 
                    value="NagariyaNikaya" 
                    onChange={(e) => setElectionType(e.value)} 
                    checked={electionType === 'NagariyaNikaya'} 
                  />
                  <label htmlFor="elecNagariya" className="ml-2 font-semibold text-slate-700 cursor-pointer">Nagariya Nikaya</label>
                </div>
              </div>
            </div>

            {/* Conditional Block Selection dropdown */}
            {electionType === 'Panchayat' && (
              <div className="field col-12 md:col-6 animate-fade-in">
                <label className="font-semibold text-sm text-slate-600 block mb-2">Block</label>
                <Dropdown 
                  value={block} 
                  options={blocks} 
                  onChange={(e) => setBlock(e.value)} 
                  placeholder="Select Block" 
                  className="font-semibold"
                />
              </div>
            )}

          </div>
        </Card>
      </div>

      {/* 2. Main Content Area (Dynamic Tabs) */}
      <div className="col-12">
        <TabView activeIndex={activeTab} onTabChange={(e) => setActiveTab(e.index)} className="shadow-2xs border-round-xl overflow-hidden bg-white p-3 border-1 border-slate-200">
          {Object.keys(sectorsData).map((sectorKey, index) => {
            const sector = sectorsData[sectorKey];
            const isLastSector = index === Object.keys(sectorsData).length - 1;
            const isEditing = editingSectors[sectorKey];
            
            return (
              <TabPanel 
                key={sectorKey} 
                header={
                  <span className="flex align-items-center gap-2 font-bold py-1">
                    <i className="pi pi-users text-sm"></i>
                    {sectorKey}
                  </span>
                }
              >
                {/* 3. Tab Content - Dynamic Two Column Split Layout */}
                <div className="grid mt-2">
                  
                  {/* Left Column - Sector Officer Details (Form or View Mode) */}
                  <div className="col-12 md:col-5 lg:col-4">
                    {isEditing ? (
                      /* Editable Input Form Mode */
                      <Card 
                        className="glass-panel border-top-3 border-indigo-500" 
                        title={
                          <div className="flex align-items-center justify-content-between pb-1" style={{ borderBottom: '1px solid #f1f5f9' }}>
                            <span className="text-base font-bold text-slate-700 flex align-items-center">
                              <i className="pi pi-user-edit text-primary mr-2 text-lg"></i>Edit Details
                            </span>
                            <Button 
                              icon="pi pi-times" 
                              className="p-button-rounded p-button-text p-button-sm text-red-500 hover:bg-red-50"
                              style={{ width: '32px', height: '32px' }}
                              tooltip="Cancel Edit"
                              tooltipOptions={{ position: 'top' }}
                              onClick={() => handleToggleEdit(sectorKey)}
                            />
                          </div>
                        }
                      >
                        <div className="p-fluid flex flex-column gap-3 mt-2">
                          <div className="field">
                            <label className="font-bold text-xs text-slate-500 block mb-1">Officer Name</label>
                            <InputText 
                              value={sector.officer.name} 
                              onChange={(e) => handleInputChange(sectorKey, 'name', e.target.value)} 
                              placeholder="Enter full name" 
                              className="p-inputtext-sm font-semibold"
                            />
                          </div>

                          <div className="field">
                            <label className="font-bold text-xs text-slate-500 block mb-1">Designation</label>
                            <InputText 
                              value={sector.officer.designation} 
                              onChange={(e) => handleInputChange(sectorKey, 'designation', e.target.value)} 
                              placeholder="E.g. Executive Engineer" 
                              className="p-inputtext-sm font-semibold"
                            />
                          </div>

                          <div className="field">
                            <label className="font-bold text-xs text-slate-500 block mb-1">Mobile No.</label>
                            <InputText 
                              value={sector.officer.mobile} 
                              onChange={(e) => handleInputChange(sectorKey, 'mobile', e.target.value)} 
                              placeholder="E.g. +91 98270XXXXX" 
                              className="p-inputtext-sm font-semibold"
                            />
                          </div>

                          <div className="field">
                            <label className="font-bold text-xs text-slate-500 block mb-1">Office Address</label>
                            <InputTextarea 
                              value={sector.officer.address} 
                              onChange={(e) => handleInputChange(sectorKey, 'address', e.target.value)} 
                              placeholder="Enter complete office address" 
                              rows={3} 
                              className="p-inputtext-sm font-semibold"
                              style={{ resize: 'none' }}
                            />
                          </div>

                          <Button 
                            label={isLastSector ? "Save & Proceed" : "Save Officer Details"} 
                            icon={isLastSector ? "pi pi-arrow-right" : "pi pi-check"} 
                            onClick={() => handleSaveOfficerDetails(sectorKey, index)} 
                            className={`p-button-sm mt-2 ${isLastSector ? 'p-button-success' : 'p-button-indigo'}`} 
                          />
                        </div>
                      </Card>
                    ) : (
                      /* Dossier / Read-Only Profile View Mode */
                      <Card 
                        className="glass-panel border-top-3 border-indigo-500" 
                        title={
                          <div className="flex align-items-center justify-content-between pb-1" style={{ borderBottom: '1px solid #f1f5f9' }}>
                            <span className="text-base font-bold text-slate-700 flex align-items-center">
                              <i className="pi pi-user text-indigo-500 mr-2 text-lg"></i>Assigned Officer
                            </span>
                            <Button 
                              icon="pi pi-pencil" 
                              className="p-button-rounded p-button-text p-button-sm text-indigo-600 hover:bg-indigo-50"
                              style={{ width: '32px', height: '32px' }}
                              tooltip="Edit Officer Details"
                              tooltipOptions={{ position: 'top' }}
                              onClick={() => handleToggleEdit(sectorKey)}
                            />
                          </div>
                        }
                      >
                        <div className="flex flex-column align-items-center text-center p-2 gap-3 mt-1">
                          
                          {/* Circular Letter-based Profile Avatar */}
                          <div 
                            className="flex align-items-center justify-content-center border-circle bg-indigo-50 text-indigo-600 font-bold" 
                            style={{ width: '64px', height: '64px', fontSize: '22px', border: '2px dashed #818cf8' }}
                          >
                            {sector.officer.name ? sector.officer.name.charAt(0) : 'U'}
                          </div>
                          
                          {/* Text Profile Header */}
                          <div>
                            <h3 className="m-0 font-bold text-slate-800 text-lg">{sector.officer.name || 'Unassigned'}</h3>
                            <span className="text-11px font-bold text-indigo-600 uppercase tracking-wider block mt-1 bg-indigo-50 border-1 border-indigo-100 px-2.5 py-0.5 border-round inline-block">
                              {sector.officer.designation || 'No Designation'}
                            </span>
                          </div>

                          {/* Detail fields in vertical layout with clean icons */}
                          <div className="w-full border-top-1 border-slate-100 pt-3 flex flex-column gap-2 text-left" style={{ borderTop: '1px solid #f1f5f9' }}>
                            <div className="flex align-items-center gap-3 text-slate-600 text-sm">
                              <i className="pi pi-phone text-indigo-400" />
                              <span className="font-semibold">{sector.officer.mobile || 'No Mobile Registered'}</span>
                            </div>
                            <div className="flex align-items-start gap-3 text-slate-600 text-sm mt-1">
                              <i className="pi pi-map-marker text-indigo-400 mt-1" />
                              <span className="font-semibold leading-relaxed text-slate-500">{sector.officer.address || 'No Address Listed'}</span>
                            </div>
                          </div>

                          {/* Quick Navigation / Lock Progress Button */}
                          <Button 
                            label={isLastSector ? "Save & Proceed" : "Next Sector"} 
                            icon={isLastSector ? "pi pi-arrow-right" : "pi pi-chevron-right"} 
                            onClick={() => handleNextProgress(sectorKey, index)} 
                            className={`p-button-sm w-full mt-2 ${isLastSector ? 'p-button-success' : 'p-button-outlined'}`} 
                          />

                        </div>
                      </Card>
                    )}
                  </div>

                  {/* Right Column - Polling Booths Grid */}
                  <div className="col-12 md:col-7 lg:col-8">
                    <Card 
                      className="glass-panel h-full" 
                      title={
                        <div className="flex align-items-center justify-content-between">
                          <span className="text-base font-bold text-slate-700 flex align-items-center">
                            <i className="pi pi-building text-primary mr-2 text-lg"></i>Polling Booths in this Sector
                          </span>
                          <span className="text-xs font-semibold text-slate-400">Purely Read-Only context</span>
                        </div>
                      }
                    >
                      <DataTable 
                        value={sector.booths} 
                        className="p-datatable-sm mt-1" 
                        responsiveLayout="scroll"
                        emptyMessage="No booths assigned to this sector."
                      >
                        <Column 
                          field="boothNumber" 
                          header="Polling Booth No" 
                          sortable 
                          className="text-center font-bold text-indigo-600" 
                          headerClassName="text-center"
                          style={{ width: '25%' }}
                        ></Column>
                        
                        <Column 
                          field="boothName" 
                          header="Polling Booth Name" 
                          sortable 
                          className="font-bold text-slate-700 text-center w-full"
                          headerClassName="text-center"
                        ></Column>
                        
                        <Column 
                          field="sthanBhawan" 
                          header="Sthan / Bhawan Location" 
                          className="text-xs text-slate-600 font-semibold"
                        ></Column>
                      </DataTable>
                    </Card>
                  </div>

                </div>
              </TabPanel>
            );
          })}
        </TabView>
      </div>

    </div>
  );
}

/* ----------------------------------------------------
   2. VEHICLE ACQUISITION SCREEN
---------------------------------------------------- */
export function VehicleAcquisition({ onNext }) {
  const toast = useRef(null);

  // Dhar District's 13 Blocks
  const blocks = [
    'Dhar', 'Badnawar', 'Sardarpur', 'Kukshi', 'Gandhwani', 
    'Manawar', 'Dharampuri', 'Nisarpur', 'Nalchha', 'Tirla', 
    'Dahi', 'Umarban', 'Bagh'
  ];

  // Selected Block Tab State (defaults to first block, 'Dhar')
  const [selectedBlock, setSelectedBlock] = useState('Dhar');

  // Status Filter Pill State
  const [statusFilter, setStatusFilter] = useState('All');

  // Dynamic realistic data generator for all 13 blocks of Dhar District
  const generateMockRequirements = () => {
    const data = {};
    const officers = ['Dr. Vivek Saxena', 'Shri Manoj Agrawal', 'Smt. Sharda Solanki', 'Shri R. C. Patel', 'Dr. Anil Mehta', 'Smt. Anjali Sharma', 'Shri Rajesh Kumar'];
    const vehicles = [
      { type: 'Bus', model: 'Tata Starbus 40-Seater' },
      { type: 'Car', model: 'Toyota Innova Crysta MUV' },
      { type: 'Loading van', model: 'Tata Ace (Chota Hathi)' },
      { type: 'Car', model: 'Mahindra Bolero SUV' },
      { type: 'Bus', model: 'Eicher Skyline 50-Seater' }
    ];

    blocks.forEach((block, bIdx) => {
      // 2 to 4 sectors per block depending on block index
      const numSectors = 2 + (bIdx % 3); 
      const blockReqs = [];
      
      for (let s = 1; s <= numSectors; s++) {
        const sectorName = `Sector 0${s}`;
        const officerName = officers[(bIdx + s) % officers.length];
        
        // 4 to 5 routes per sector
        const numRoutes = 4 + ((bIdx + s) % 2);
        for (let r = 1; r <= numRoutes; r++) {
          const v = vehicles[(bIdx + s + r) % vehicles.length];
          // Prefill some routes as already secured to demonstrate glowing segments
          const isSecured = (bIdx + s + r) % 3 === 0;
          
          blockReqs.push({
            id: `req-${block.toLowerCase().slice(0,3)}-s${s}-${r}`,
            sectorName,
            officerName: isSecured ? officerName : '',
            routeName: `Route ${r}`,
            vehicleType: v.type,
            recommendedModel: v.model,
            dateTime: new Date(2026, 4, 27, 8 + (s % 3), (r * 15) % 60),
            status: isSecured ? 'Secured' : 'Pending',
            acqType: isSecured && r === 1 ? 'Department' : 'Individual',
            ownerName: isSecured ? (r === 1 ? 'PWD' : 'Rakesh Sharma') : '',
            ownerMobile: isSecured ? '+91 94250 12345' : '',
            vehicleNo: isSecured ? `MP04-CE-${1000 + bIdx * 20 + s * 5 + r}` : 'MP04-',
            authorizedOfficer: isSecured ? officerName : '',
            bankAccNo: isSecured ? `309810100${100 + s * 10 + r}` : '',
            ifscCode: isSecured ? 'SBIN0003021' : ''
          });
        }
      }
      data[block] = blockReqs;
    });
    return data;
  };

  // State to hold all blocks requisitions
  const [requirements, setRequirements] = useState(generateMockRequirements());

  // Collapsible Sectors State (defaults to true for visibility)
  const [expandedSectors, setExpandedSectors] = useState({
    'Sector 01': true,
    'Sector 02': true,
    'Sector 03': true,
    'Sector 04': true
  });

  const toggleSector = (secName) => {
    setExpandedSectors(prev => ({
      ...prev,
      [secName]: !prev[secName]
    }));
  };

  const departments = [
    { label: 'Public Works Department (PWD)', value: 'PWD' },
    { label: 'Water Resources Department (WRD)', value: 'WRD' },
    { label: 'Forest Department Rajgarh', value: 'ForestDept' },
    { label: 'Education Department Pool', value: 'EducationDept' },
    { label: 'Municipal Corporation Sarangpur', value: 'MunicipalCorp' }
  ];

  // Derive active block specifications
  const blockReqs = requirements[selectedBlock] || [];
  const totalReqs = blockReqs.length;
  const securedReqs = blockReqs.filter(r => r.status === 'Secured').length;
  const progressPercentage = Math.round((securedReqs / totalReqs) * 100) || 0;

  // Get unique sectors in this block
  const blockSectors = Array.from(new Set(blockReqs.map(r => r.sectorName))).sort();

  // Check if a sector has all of its routes secured
  const checkSectorSecured = (secName) => {
    const routes = blockReqs.filter(r => r.sectorName === secName);
    if (routes.length === 0) return false;
    return routes.every(r => r.status === 'Secured');
  };

  // Get unique sectors for any block dynamically
  const getBlockSectorsList = (blockName) => {
    const reqs = requirements[blockName] || [];
    return Array.from(new Set(reqs.map(r => r.sectorName))).sort();
  };

  // Check if a sector has all of its routes secured in a specific block
  const isSectorSecuredInBlock = (blockName, sectorName) => {
    const reqs = requirements[blockName] || [];
    const routes = reqs.filter(r => r.sectorName === sectorName);
    if (routes.length === 0) return false;
    return routes.every(r => r.status === 'Secured');
  };

  // Filter requirements by tab filter
  const filteredReqs = blockReqs.filter(r => {
    if (statusFilter === 'All') return true;
    if (statusFilter === 'Pending') return r.status === 'Pending';
    if (statusFilter === 'Secured') return r.status === 'Secured';
    return true;
  });

  // Group requirements by Sector
  const getGroupedSectors = () => {
    const grouped = {};
    filteredReqs.forEach(r => {
      if (!grouped[r.sectorName]) {
        grouped[r.sectorName] = {
          sectorName: r.sectorName,
          officerName: r.officerName || 'Unassigned',
          routes: []
        };
      }
      grouped[r.sectorName].routes.push(r);
    });
    return Object.values(grouped).sort((a, b) => a.sectorName.localeCompare(b.sectorName));
  };

  const sectorsList = getGroupedSectors();

  // Metrics by vehicle type counts
  const getVehicleTypeCounts = () => {
    const counts = { Bus: { total: 0, secured: 0 }, Car: { total: 0, secured: 0 }, 'Loading van': { total: 0, secured: 0 } };
    blockReqs.forEach(r => {
      if (counts[r.vehicleType]) {
        counts[r.vehicleType].total++;
        if (r.status === 'Secured') {
          counts[r.vehicleType].secured++;
        }
      }
    });
    return counts;
  };

  const typeCounts = getVehicleTypeCounts();

  // Inline updater for fields on individual routes
  const updateRouteField = (routeId, fieldName, value) => {
    const updatedBlockReqs = blockReqs.map(r => {
      if (r.id === routeId) {
        return {
          ...r,
          [fieldName]: value
        };
      }
      return r;
    });
    setRequirements({
      ...requirements,
      [selectedBlock]: updatedBlockReqs
    });
  };

  // Save/Confirm individual route acquisition details
  const handleConfirmRoute = (route) => {
    if (!route.ownerName || route.ownerName.trim() === '') {
      toast.current.show({
        severity: 'error',
        summary: 'Validation Failed',
        detail: route.acqType === 'Individual' ? 'Please enter Owner Name.' : 'Please select Department.',
        life: 3000
      });
      return;
    }
    if (!route.vehicleNo || route.vehicleNo.trim() === '' || route.vehicleNo === 'MP04-') {
      toast.current.show({
        severity: 'error',
        summary: 'Validation Failed',
        detail: 'Please enter a valid Vehicle Registered Number.',
        life: 3000
      });
      return;
    }
    if (!route.officerName || route.officerName.trim() === '') {
      toast.current.show({
        severity: 'error',
        summary: 'Validation Failed',
        detail: 'Please enter Officer Name.',
        life: 3000
      });
      return;
    }
    if (!route.bankAccNo || route.bankAccNo.trim() === '') {
      toast.current.show({
        severity: 'error',
        summary: 'Validation Failed',
        detail: 'Please enter Bank Account Number.',
        life: 3000
      });
      return;
    }
    if (!route.ifscCode || route.ifscCode.trim() === '') {
      toast.current.show({
        severity: 'error',
        summary: 'Validation Failed',
        detail: 'Please enter Bank IFSC Code.',
        life: 3000
      });
      return;
    }

    // Set status to Secured
    updateRouteField(route.id, 'status', 'Secured');

    toast.current.show({
      severity: 'success',
      summary: 'Requisition Secured',
      detail: `Successfully registered ${route.vehicleType} (${route.vehicleNo}) for ${route.officerName}.`,
      life: 3000
    });
  };

  // Re-enable editing for confirmed route details
  const handleUnlockRoute = (route) => {
    updateRouteField(route.id, 'status', 'Pending');
    toast.current.show({
      severity: 'info',
      summary: 'Form Unlocked',
      detail: `Details can now be edited. Click Confirm once updated.`,
      life: 2000
    });
  };

  const handleDownload = () => {
    toast.current.show({ 
      severity: 'info', 
      summary: 'Downloading Report', 
      detail: `Compiling warrants for ${selectedBlock} block (${securedReqs}/${totalReqs} secured)...`, 
      life: 3000 
    });
  };

  // Helper icons for vehicle type (enlarged icons)
  const getVehicleIcon = (type) => {
    switch (type) {
      case 'Bus': return 'pi pi-truck';
      case 'Car': return 'pi pi-car';
      case 'Loading van': return 'pi pi-shopping-bag';
      default: return 'pi pi-car';
    }
  };

  // Helper styling for vehicle type pills
  const getVehiclePillClass = (type) => {
    switch (type) {
      case 'Bus': return 'bg-indigo-50 text-indigo-700 border-indigo-100';
      case 'Car': return 'bg-teal-50 text-teal-700 border-teal-100';
      case 'Loading van': return 'bg-orange-50 text-orange-700 border-orange-100';
      default: return 'bg-slate-50 text-slate-700 border-slate-100';
    }
  };

  return (
    <div className="grid animate-fade-in">
      <Toast ref={toast} />

      {/* Top Header Panel */}
      <div className="col-12 flex align-items-center justify-content-between mb-2">
        <div>
          <h2 className="m-0 font-bold gradient-text text-3xl">Vehicle Acquisition</h2>
          <p className="text-slate-500 m-0 mt-1 text-sm font-medium">District RTO Portal • Register and authorize municipal, departmental, or private requisitioned vehicles.</p>
        </div>
        <Button label="Download District Report" icon="pi pi-download" className="p-button-outlined" onClick={handleDownload} />
      </div>

      {/* Left Main Control & Ledger Area - Now expanded to full 12 columns */}
      <div className="col-12 flex flex-column gap-3">
        
        {/* Dhar District 13 Blocks Horizontal Tab Strip - Redesigned to premium light-theme command-center */}
        <div 
          className="p-4 border-round-xl shadow-xs flex flex-column gap-3 bg-white border-1 border-slate-200"
          style={{ boxShadow: '0 4px 10px rgba(0, 0, 0, 0.015)' }}
        >
          <div className="flex align-items-center justify-content-between">
            <div className="flex align-items-center gap-2">
              <span className="w-2.5 h-2.5 border-circle bg-indigo-500 inline-block animate-pulse" style={{ width: '8px', height: '8px', background: '#6366f1' }}></span>
              <span className="font-extrabold text-base uppercase tracking-widest text-slate-700" style={{ color: '#475569' }}>Select Block</span>
            </div>
          </div>
          
          <div
            className="flex gap-3 overflow-x-auto pb-2 px-1 hide-scrollbar"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              borderBottom: '1px solid #f1f5f9'
            }}
          >
            {blocks.map((block) => {
              const isActive = selectedBlock === block;
              const blockSectors = getBlockSectorsList(block);

              // Geometry for the sector arc-ring that wraps around the circle
              const ringSize = 70;
              const radius = 31;
              const circumference = 2 * Math.PI * radius;
              const segCount = blockSectors.length || 1;
              const gap = 5; // arc-length gap between segments
              const segArc = circumference / segCount;
              const dash = Math.max(segArc - gap, 1);

              return (
                <button
                  key={block}
                  className="border-none cursor-pointer bg-transparent transition-all flex-shrink-0 flex flex-column align-items-center gap-2 p-1"
                  onClick={() => { setSelectedBlock(block); }}
                  style={{ outline: 'none', width: '84px' }}
                  title={`${block} • ${blockSectors.length} Sectors`}
                >
                  {/* Circular block button with sector arc-ring wrapped around it */}
                  <span
                    className="relative flex align-items-center justify-content-center transition-all"
                    style={{ width: `${ringSize}px`, height: `${ringSize}px`, flexShrink: 0 }}
                  >
                    {/* Sector arc-ring */}
                    <svg
                      width={ringSize}
                      height={ringSize}
                      viewBox={`0 0 ${ringSize} ${ringSize}`}
                      style={{ position: 'absolute', top: 0, left: 0, transform: 'rotate(-90deg)' }}
                    >
                      {blockSectors.map((secName, i) => {
                        const isSecured = isSectorSecuredInBlock(block, secName);
                        return (
                          <circle
                            key={secName}
                            cx={ringSize / 2}
                            cy={ringSize / 2}
                            r={radius}
                            fill="none"
                            stroke={isSecured ? '#10b981' : '#cbd5e1'}
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeDasharray={`${dash} ${circumference - dash}`}
                            strokeDashoffset={-i * segArc}
                            style={{ transition: 'stroke 0.3s ease' }}
                          />
                        );
                      })}
                    </svg>

                    {/* Inner letter circle */}
                    <span
                      className="flex align-items-center justify-content-center border-circle font-extrabold transition-all"
                      style={{
                        width: '52px',
                        height: '52px',
                        fontSize: '18px',
                        background: isActive ? 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)' : '#f8fafc',
                        boxShadow: isActive ? '0 6px 16px rgba(99, 102, 241, 0.25)' : 'none',
                        border: isActive ? '2px solid #818cf8' : '2px solid #e2e8f0',
                        color: isActive ? '#ffffff' : '#475569'
                      }}
                    >
                      {block.charAt(0)}
                    </span>
                  </span>

                  {/* Block name (without the word "Block") */}
                  <span
                    className="font-extrabold text-10px white-space-nowrap"
                    style={{ color: isActive ? '#4f46e5' : '#334155' }}
                  >
                    {block}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Ledger Header and Status Tab Pills */}
        <div className="flex flex-column gap-3 mt-3">

          {/* Title row */}
          <div className="flex align-items-center gap-3">
            <span
              className="flex align-items-center justify-content-center border-round-lg flex-shrink-0"
              style={{ width: '40px', height: '40px', background: '#eef2ff', color: '#4f46e5', border: '1px solid #e0e7ff' }}
            >
              <i className="pi pi-list text-lg"></i>
            </span>
            <div className="flex flex-column">
              <h3 className="m-0 font-bold text-slate-800 text-lg" style={{ lineHeight: '1.2' }}>
                Administrative Vehicle Requirements Ledger
              </h3>
              <span className="text-xs font-medium" style={{ color: '#94a3b8' }}>
                Manage and authorize vehicle requisitions across all sectors
              </span>
            </div>
          </div>

          {/* Segmented Filter Control */}
          <div
            className="inline-flex align-items-center gap-1 p-1 border-round-xl border-1 border-slate-200"
            style={{ width: 'fit-content', background: '#f8fafc' }}
          >
            {[
              { key: 'All', label: 'All Routes', count: blockReqs.length, active: 'text-indigo-700', dot: '#6366f1' },
              { key: 'Pending', label: 'Awaiting Requisition', count: blockReqs.filter(r => r.status === 'Pending').length, active: 'text-red-600', dot: '#ef4444' },
              { key: 'Secured', label: 'Secured', count: blockReqs.filter(r => r.status === 'Secured').length, active: 'text-green-600', dot: '#10b981' }
            ].map((f) => {
              const isActive = statusFilter === f.key;
              return (
                <span
                  key={f.key}
                  className={`flex align-items-center gap-2 px-3 py-2 border-round-lg text-xs font-bold cursor-pointer transition-all white-space-nowrap ${isActive ? `bg-white ${f.active} shadow-sm` : 'text-slate-500 hover:text-slate-800'}`}
                  onClick={() => { setStatusFilter(f.key); }}
                >
                  <span className="border-circle flex-shrink-0" style={{ width: '7px', height: '7px', background: isActive ? f.dot : '#cbd5e1' }}></span>
                  {f.label}
                  <span
                    className="flex align-items-center justify-content-center border-round-pill text-10px font-extrabold"
                    style={{
                      minWidth: '20px', height: '18px', padding: '0 6px',
                      background: isActive ? '#eef2ff' : '#e2e8f0',
                      color: isActive ? '#4f46e5' : '#64748b'
                    }}
                  >
                    {f.count}
                  </span>
                </span>
              );
            })}
          </div>

        </div>

        {/* Collapsible Sectors & Compact Rows Accordion */}
        <div className="flex flex-column gap-3 mt-1">
          {sectorsList.length === 0 ? (
            <div className="p-5 text-center border-round-xl border-1 border-slate-200 bg-white shadow-sm" style={{ borderStyle: 'dashed' }}>
              <i className="pi pi-info-circle text-indigo-500 text-2xl mb-2"></i>
              <h4 className="m-0 text-slate-700 font-bold">No Mapped Requirements Found</h4>
              <p className="text-slate-400 text-xs m-0 mt-1">There are no vehicle requirements matching the "{statusFilter}" status filter under this block.</p>
            </div>
          ) : (
            sectorsList.map((sec) => {
              const isExpanded = expandedSectors[sec.sectorName] !== false;
              const secTotal = sec.routes.length;
              const secSecured = sec.routes.filter(r => r.status === 'Secured').length;
              const isFullySecured = secTotal === secSecured;

              return (
                <div key={sec.sectorName} className="flex flex-column gap-2 animate-fade-in">
                  
                  {/* Sector Accordion Header Panel - Redesigned to match Visual Segment dashboard */}
                  <div
                    className="glass-panel p-3 flex justify-content-between align-items-center cursor-pointer hover:bg-slate-50 transition-colors shadow-2xs border-1 border-slate-200 bg-white border-round-xl"
                    onClick={() => toggleSector(sec.sectorName)}
                    style={{
                      borderLeft: isFullySecured ? '5px solid #10b981' : '5px solid #f59e0b'
                    }}
                  >
                    
                    {/* Left: Sector & Info */}
                    <div className="flex align-items-center gap-3">
                      
                      {/* Round Avatar Icon representing Sector - Styled with explicit hex values */}
                      <div 
                        className="flex align-items-center justify-content-center border-circle font-bold text-xs" 
                        style={{ 
                          width: '36px', 
                          height: '36px',
                          background: isFullySecured ? '#ecfdf5' : '#fffbeb',
                          color: isFullySecured ? '#047857' : '#b45309',
                          border: isFullySecured ? '1px solid #a7f3d0' : '1px solid #fde68a'
                        }}
                      >
                        {sec.sectorName.replace('Sector ', 'S')}
                      </div>

                      <div className="flex flex-column gap-0.5">
                        <span className="font-extrabold text-slate-800 text-sm">{sec.sectorName}</span>
                        <span className="text-11px font-medium" style={{ color: '#64748b' }}>
                          Assigned Officer: <span className="font-bold" style={{ color: '#475569' }}>{sec.officerName}</span>
                        </span>
                      </div>

                    </div>

                    {/* Right: Completion Pill + Arrow indicator */}
                    <div className="flex align-items-center gap-3">
                      {isFullySecured ? (
                        <span 
                          className="text-10px px-2.5 py-1 border-round-pill font-bold flex align-items-center gap-1"
                          style={{ background: '#ecfdf5', color: '#047857', border: '1px solid #a7f3d0' }}
                        >
                          <i className="pi pi-verified text-10px"></i>
                          100% Secured
                        </span>
                      ) : (
                        <span 
                          className="text-10px px-2.5 py-1 border-round-pill font-bold flex align-items-center gap-1"
                          style={{ background: '#fffbeb', color: '#b45309', border: '1px solid #fde68a' }}
                        >
                          <i className="pi pi-clock text-10px animate-pulse"></i>
                          {secSecured} of {secTotal} Secured
                        </span>
                      )}
                      <i className={`pi pi-chevron-down text-slate-400 text-sm transition-transform duration-200 ${isExpanded ? 'transform rotate-180' : ''}`} style={{ transform: isExpanded ? 'rotate(180deg)' : 'none' }}></i>
                    </div>

                  </div>

                  {/* Expanded Route Requirement Cards - styled to match Route Planning config cards */}
                  {isExpanded && (
                    <div
                      className="pl-3 flex gap-3 overflow-x-auto pb-3 animate-fade-in mt-1 card-scroll"
                      style={{ WebkitOverflowScrolling: 'touch' }}
                    >
                      {sec.routes.map((route) => {
                        const isPending = route.status === 'Pending';
                        const rColor = isPending ? '#ef4444' : '#10b981';
                        const reportingTime = route.dateTime.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: '2-digit' }) + ', ' + route.dateTime.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }).toLowerCase();

                        return (
                          <div
                            key={route.id}
                            className="animate-fade-in flex-shrink-0"
                            style={{ width: '380px' }}
                          >
                            <Card
                              className="glass-panel"
                              style={{ borderTop: `6px solid ${rColor}` }}
                              title={
                                <div className="flex flex-column gap-2 pb-3 border-bottom-1 border-slate-100" style={{ borderBottom: '1px solid #f1f5f9' }}>
                                  <div className="flex justify-content-between align-items-center gap-2">
                                    <span className="text-base font-bold text-slate-800 flex align-items-center gap-2">
                                      <i className={`${getVehicleIcon(route.vehicleType)} text-indigo-500`}></i>
                                      Configuration for {route.routeName}
                                    </span>
                                    {isPending ? (
                                      <span className="text-10px font-bold px-2 py-1 border-round-pill flex align-items-center gap-1 white-space-nowrap" style={{ background: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca' }}>
                                        <i className="pi pi-clock text-9px animate-pulse"></i>Pending
                                      </span>
                                    ) : (
                                      <span className="text-10px font-bold px-2 py-1 border-round-pill flex align-items-center gap-1 white-space-nowrap" style={{ background: '#ecfdf5', color: '#047857', border: '1px solid #a7f3d0' }}>
                                        <i className="pi pi-verified text-9px"></i>Secured
                                      </span>
                                    )}
                                  </div>
                                  <div className="flex justify-content-between align-items-center gap-2 bg-slate-50 px-3 py-2 border-round border-1 border-slate-100" style={{ backgroundColor: '#f8fafc', border: '1px solid #f1f5f9' }}>
                                    <span className="text-xs font-semibold text-slate-500 flex align-items-center gap-2 white-space-nowrap overflow-hidden text-overflow-ellipsis">
                                      <i className="pi pi-calendar-times text-indigo-400 text-xs"></i>Reporting: {reportingTime}
                                    </span>
                                    <span className="font-bold px-2 py-1 border-round text-indigo-700 bg-indigo-50 white-space-nowrap" style={{ fontSize: '10px' }}>
                                      {route.vehicleType}
                                    </span>
                                  </div>
                                </div>
                              }
                            >
                              <div className="flex flex-column gap-4 mt-1">

                                {/* Requisition Type */}
                                <div className="field col-12 p-0 m-0">
                                  <label className="font-bold text-xs text-slate-500 block mb-2">Requisition Type</label>
                                  <div className="flex gap-4 align-items-center">
                                    <div className="flex align-items-center gap-2">
                                      <RadioButton
                                        inputId={`acqTypeInd-${route.id}`}
                                        name={`acqType-${route.id}`}
                                        value="Individual"
                                        disabled={route.status === 'Secured'}
                                        onChange={(e) => updateRouteField(route.id, 'acqType', e.value)}
                                        checked={route.acqType === 'Individual'}
                                      />
                                      <label htmlFor={`acqTypeInd-${route.id}`} className="text-xs font-bold cursor-pointer" style={{ color: '#475569' }}>Private</label>
                                    </div>
                                    <div className="flex align-items-center gap-2">
                                      <RadioButton
                                        inputId={`acqTypeDept-${route.id}`}
                                        name={`acqType-${route.id}`}
                                        value="Department"
                                        disabled={route.status === 'Secured'}
                                        onChange={(e) => updateRouteField(route.id, 'acqType', e.value)}
                                        checked={route.acqType === 'Department'}
                                      />
                                      <label htmlFor={`acqTypeDept-${route.id}`} className="text-xs font-bold cursor-pointer" style={{ color: '#475569' }}>Department</label>
                                    </div>
                                  </div>
                                </div>

                                {/* Owner / Department */}
                                <div className="field col-12 p-0 m-0">
                                  <label className="font-bold text-xs text-slate-500 block mb-2">Owner / Department</label>
                                  {route.acqType === 'Individual' ? (
                                    <InputText
                                      value={route.ownerName || ''}
                                      disabled={route.status === 'Secured'}
                                      onChange={(e) => updateRouteField(route.id, 'ownerName', e.target.value)}
                                      placeholder="Owner / In-charge name"
                                      className="p-inputtext-sm font-semibold w-full"
                                    />
                                  ) : (
                                    <Dropdown
                                      value={route.ownerName || 'PWD'}
                                      options={departments}
                                      disabled={route.status === 'Secured'}
                                      onChange={(e) => updateRouteField(route.id, 'ownerName', e.value)}
                                      placeholder="Select Agency"
                                      className="p-inputtext-sm font-semibold w-full"
                                    />
                                  )}
                                </div>

                                {/* Registered Plate No + Officer Name side by side */}
                                <div className="flex gap-3 col-12 p-0 m-0">
                                  <div className="field flex-1 p-0 m-0">
                                    <label className="font-bold text-xs text-slate-500 block mb-2">Registered Plate No</label>
                                    <InputText
                                      value={route.vehicleNo || ''}
                                      disabled={route.status === 'Secured'}
                                      onChange={(e) => updateRouteField(route.id, 'vehicleNo', e.target.value)}
                                      placeholder="MP04-XX-XXXX"
                                      className="p-inputtext-sm font-semibold w-full"
                                    />
                                  </div>
                                  <div className="field flex-1 p-0 m-0">
                                    <label className="font-bold text-xs text-slate-500 block mb-2">Officer Name</label>
                                    <InputText
                                      value={route.officerName || ''}
                                      disabled={route.status === 'Secured'}
                                      onChange={(e) => updateRouteField(route.id, 'officerName', e.target.value)}
                                      placeholder="Assigned Officer Name"
                                      className="p-inputtext-sm font-semibold w-full"
                                    />
                                  </div>
                                </div>

                                {/* Bank Account No */}
                                <div className="field col-12 p-0 m-0">
                                  <label className="font-bold text-xs text-slate-500 block mb-2">Bank Account No</label>
                                  <InputText
                                    value={route.bankAccNo || ''}
                                    disabled={route.status === 'Secured'}
                                    onChange={(e) => updateRouteField(route.id, 'bankAccNo', e.target.value)}
                                    placeholder="Enter Bank Account Number"
                                    className="p-inputtext-sm font-semibold w-full"
                                  />
                                </div>

                                {/* Bank IFSC Code */}
                                <div className="field col-12 p-0 m-0">
                                  <label className="font-bold text-xs text-slate-500 block mb-2">Bank IFSC Code</label>
                                  <InputText
                                    value={route.ifscCode || ''}
                                    disabled={route.status === 'Secured'}
                                    onChange={(e) => updateRouteField(route.id, 'ifscCode', e.target.value)}
                                    placeholder="SBIN0XXXXXX"
                                    className="p-inputtext-sm font-semibold w-full"
                                  />
                                </div>

                                {/* Confirm / Edit Details Button */}
                                <div className="field col-12 p-0 m-0 mt-1">
                                  {isPending ? (
                                    <Button
                                      label="Confirm"
                                      icon="pi pi-check"
                                      className="p-button-sm p-button-success w-full font-bold"
                                      style={{
                                        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                                        border: 'none',
                                        height: '40px',
                                        borderRadius: '8px',
                                        boxShadow: '0 4px 10px rgba(16, 185, 129, 0.2)'
                                      }}
                                      onClick={() => handleConfirmRoute(route)}
                                    />
                                  ) : (
                                    <Button
                                      label="Edit Details"
                                      icon="pi pi-pencil"
                                      className="p-button-sm p-button-outlined p-button-secondary w-full font-bold text-slate-600 hover:bg-slate-50"
                                      style={{
                                        height: '40px',
                                        borderRadius: '8px',
                                        borderColor: '#cbd5e1'
                                      }}
                                      onClick={() => handleUnlockRoute(route)}
                                    />
                                  )}
                                </div>

                              </div>
                            </Card>
                          </div>
                        );
                      })}
                    </div>
                  )}

                </div>
              );
            })
          )}
        </div>



      </div>

    </div>
  );
}

/* ----------------------------------------------------
   3. VEHICLE ALLOCATION SCREEN
---------------------------------------------------- */
export function VehicleAllocation({ onNext }) {
  const toast = useRef(null);

  // Sector Data with routes, booths, checkpoints and pre-allocated/assigned vehicle type
  const [sectors, setSectors] = useState([
    {
      id: 'sec-01',
      name: 'Sector-01',
      officer: 'Dr. Vivek Saxena',
      routes: [
        {
          id: 'route-sar-01-r1',
          name: 'Route 1',
          pathName: 'Betul to Sawli',
          vehicleType: 'Loading van',
          vehicleNo: 'MP04-CE-1025',
          checkpoints: ['Checkpost NH-12', 'Sarangpur Toll Naka'],
          booths: [
            { boothNumber: '101', villageName: 'Barkhera', sthanBhawan: 'Govt. Primary School Room 1' },
            { boothNumber: '102', villageName: 'Khajuri', sthanBhawan: 'Anganwadi Kendra Center' },
            { boothNumber: '105', villageName: 'Misrod', sthanBhawan: 'Community Center East Wing' },
            { boothNumber: '108', villageName: 'Habibganj', sthanBhawan: 'Railway Colony School' },
            { boothNumber: '111', villageName: 'Gandhinagar', sthanBhawan: 'Primary Health Subcenter' }
          ]
        },
        {
          id: 'route-sar-01-r2',
          name: 'Route 2',
          pathName: 'Multai to Amla',
          vehicleType: 'Car',
          vehicleNo: '',
          checkpoints: ['Phanda Railway Crossing'],
          booths: [
            { boothNumber: '103', villageName: 'Phanda', sthanBhawan: 'Panchayat Bhawan Main Hall' },
            { boothNumber: '104', villageName: 'Ratibad', sthanBhawan: 'Govt. Middle School Room 2' },
            { boothNumber: '106', villageName: 'Govindpura', sthanBhawan: 'Govt. High School Hall' },
            { boothNumber: '107', villageName: 'Kolar', sthanBhawan: 'Municipal Office Room 3' },
            { boothNumber: '109', villageName: 'Bairagarh', sthanBhawan: 'Civil Hospital Main Lounge' },
            { boothNumber: '110', villageName: 'Awadhpuri', sthanBhawan: 'Panchayat Office Lounge' }
          ]
        },
        {
          id: 'route-sar-01-r3',
          name: 'Route 3',
          pathName: 'Sarangpur to Khajuri',
          vehicleType: 'Bus',
          vehicleNo: '',
          checkpoints: ['Karond Bypass Gate'],
          booths: [
            { boothNumber: '112', villageName: 'Karond', sthanBhawan: 'Govt. Boys School Room 1' },
            { boothNumber: '113', villageName: 'Nishatpura', sthanBhawan: 'Railway Community Hall' },
            { boothNumber: '114', villageName: 'Jahangirabad', sthanBhawan: 'Govt. Girls Higher Sec School' }
          ]
        },
        {
          id: 'route-sar-01-r4',
          name: 'Route 4',
          pathName: 'Vitran HQ to Phanda',
          vehicleType: 'Car',
          vehicleNo: '',
          checkpoints: ['Primary Health Center Checkpoint'],
          booths: [
            { boothNumber: '115', villageName: 'Chola', sthanBhawan: 'Primary Health Center Annex' },
            { boothNumber: '116', villageName: 'Ayodhya Bypass', sthanBhawan: 'Panchayat Hall Room 1' }
          ]
        }
      ]
    },
    {
      id: 'sec-02',
      name: 'Sector-02',
      officer: 'Shri Manoj Agrawal',
      routes: [
        {
          id: 'route-sar-02-r1',
          name: 'Route 1',
          vehicleType: 'Car',
          vehicleNo: 'MP04-CE-1007',
          checkpoints: ['Pachore Town Barrier'],
          booths: [
            { boothNumber: '201', villageName: 'Pachore Town Center', sthanBhawan: 'Govt. Boys High School' },
            { boothNumber: '203', villageName: 'Sujalpur Crossing', sthanBhawan: 'Govt. Middle School' },
            { boothNumber: '204', villageName: 'Kankariya', sthanBhawan: 'Primary Health Center' }
          ]
        },
        {
          id: 'route-sar-02-r2',
          name: 'Route 2',
          vehicleType: 'Bus',
          vehicleNo: '',
          checkpoints: ['Bhayana Road Bridge'],
          booths: [
            { boothNumber: '202', villageName: 'Bhayana', sthanBhawan: 'Panchayat Hall' },
            { boothNumber: '205', villageName: 'Pipalya', sthanBhawan: 'Govt. Primary School' }
          ]
        }
      ]
    },
    {
      id: 'sec-03',
      name: 'Sector-03',
      officer: 'Smt. Anjali Sharma',
      routes: [
        {
          id: 'route-sar-03-r1',
          name: 'Route 1',
          vehicleType: 'Bus',
          vehicleNo: '',
          checkpoints: ['Fort Entrance Post'],
          booths: [
            { boothNumber: '301', villageName: 'Narsinghgarh Kila', sthanBhawan: 'Govt. High School Near Fort' },
            { boothNumber: '302', villageName: 'Talab Chowk', sthanBhawan: 'Community Hall Room 2' },
            { boothNumber: '303', villageName: 'Chhapra', sthanBhawan: 'Panchayat Bhawan' }
          ]
        }
      ]
    },
    {
      id: 'sec-04',
      name: 'Sector-04',
      officer: 'Shri R. C. Patel',
      routes: [
        {
          id: 'route-sar-04-r1',
          name: 'Route 1',
          vehicleType: 'Car',
          vehicleNo: '',
          checkpoints: ['Ghatia Village Outpost'],
          booths: [
            { boothNumber: '401', villageName: 'Ghatia', sthanBhawan: 'Govt. Primary School Ghatia' }
          ]
        }
      ]
    }
  ]);

  // Dynamic helper to intermix booths and checkpoints in chronological sequence
  const getIntermixedTimeline = (route) => {
    const timeline = [];
    const booths = route.booths || [];
    const cps = route.checkpoints || [];
    
    booths.forEach((booth, idx) => {
      timeline.push({
        type: 'booth',
        id: booth.boothNumber,
        label: `Booth ${booth.boothNumber} • ${booth.villageName}`,
        sublabel: booth.sthanBhawan
      });
      
      // Inject checkpoints chronologically in-between booths
      if (cps.length === 1 && idx === 1) {
        timeline.push({
          type: 'checkpoint',
          id: `cp-${idx}`,
          label: cps[0],
          sublabel: 'Transit Checkpost'
        });
      } else if (cps.length > 1) {
        if (idx === 0) {
          timeline.push({
            type: 'checkpoint',
            id: `cp-0`,
            label: cps[0],
            sublabel: 'Transit Checkpost'
          });
        } else if (idx === 2 && cps[1]) {
          timeline.push({
            type: 'checkpoint',
            id: `cp-1`,
            label: cps[1],
            sublabel: 'Transit Checkpost'
          });
        }
      }
    });
    return timeline;
  };

  // Expanded routes dictionary state (routeId -> boolean)
  const [expandedRoutes, setExpandedRoutes] = useState({
    'route-sar-01-r1': true // Expand first route by default
  });

  const toggleRouteExpand = (routeId) => {
    setExpandedRoutes(prev => ({
      ...prev,
      [routeId]: !prev[routeId]
    }));
  };

  // List of Acquired Vehicles from RTO acquisition portal (with Owner Name and Mobile details)
  const acquiredVehicles = [
    { label: 'MP04-CE-1007 (SUV Innova - Rakesh Sharma)', value: 'MP04-CE-1007', type: 'Car', ownerName: 'Rakesh Sharma', ownerMobile: '+91 94250 12345' },
    { label: 'MP04-CE-1025 (Tata Ace - PWD Dept)', value: 'MP04-CE-1025', type: 'Loading van', ownerName: 'PWD (Public Works Dept)', ownerMobile: '+91 75527 68212' },
    { label: 'MP04-CE-1033 (Eicher Bus - Anand Travels)', value: 'MP04-CE-1033', type: 'Bus', ownerName: 'Anand Travels Ltd.', ownerMobile: '+91 98260 55431' },
    { label: 'MP04-CE-1045 (Bolero SUV - Municipal Pool)', value: 'MP04-CE-1045', type: 'Car', ownerName: 'Municipal Corporation Pool', ownerMobile: '+91 75525 50011' },
    { label: 'MP04-CE-1052 (Tata Bus - Rajgarh Transports)', value: 'MP04-CE-1052', type: 'Bus', ownerName: 'Rajgarh Transports Co.', ownerMobile: '+91 88179 43210' }
  ];

  // Selector functions to handle drop-down vehicle matches
  const handleAssignVehicle = (sectorId, routeId, vehicleNo) => {
    const updatedSectors = sectors.map(sec => {
      if (sec.id === sectorId) {
        return {
          ...sec,
          routes: sec.routes.map(r => r.id === routeId ? { ...r, vehicleNo } : r)
        };
      }
      return sec;
    });
    setSectors(updatedSectors);

    if (vehicleNo) {
      const v = acquiredVehicles.find(av => av.value === vehicleNo);
      toast.current.show({
        severity: 'success',
        summary: 'Vehicle Linked',
        detail: `Linked ${vehicleNo} (${v ? v.ownerName : 'Unknown'}) successfully.`,
        life: 3000
      });
    } else {
      toast.current.show({
        severity: 'info',
        summary: 'Vehicle Unlinked',
        detail: `Cleared vehicle allocation.`,
        life: 2000
      });
    }
  };

  // Helper icons for vehicle types
  const getVehicleIcon = (type) => {
    switch (type) {
      case 'Bus': return 'pi pi-truck';
      case 'Car': return 'pi pi-car';
      case 'Loading van': return 'pi pi-shopping-bag';
      default: return 'pi pi-car';
    }
  };

  // Check if a route is fully assigned
  const getSectorProgress = (sec) => {
    const total = sec.routes.length;
    const completed = sec.routes.filter(r => r.vehicleNo).length;
    return { total, completed, percent: Math.round((completed / total) * 100) };
  };

  // Target Sector Progress metrics (Sector Officer manages Sector-01)
  const targetSector = sectors[0];
  const { completed: allocatedRoutes, total: totalRoutes, percent: globalProgress } = getSectorProgress(targetSector);

  const handleNotifyOwners = () => {
    const activeAllocations = targetSector.routes.filter(r => r.vehicleNo);

    if (activeAllocations.length === 0) {
      toast.current.show({
        severity: 'warn',
        summary: 'No Vehicles Assigned',
        detail: 'Please link at least one vehicle to a route before sending notifications.',
        life: 4000
      });
      return;
    }

    const details = [];
    activeAllocations.forEach(route => {
      const matchedVeh = acquiredVehicles.find(v => v.value === route.vehicleNo);
      if (matchedVeh) {
        const startPoint = route.pathName ? route.pathName.split(' to ')[0] : 'Vitran HQ';
        const reportingTime = '06:00 AM';
        details.push(`${matchedVeh.ownerName} (${matchedVeh.ownerMobile})`);
      }
    });

    toast.current.show({
      severity: 'success',
      summary: 'Alerts Dispatched Successfully',
      detail: `SMS sent to owners (${activeAllocations.length} routes: starting point and reporting time schedule).`,
      life: 5000
    });
  };

  const handleSaveAllocations = () => {
    toast.current.show({
      severity: 'success',
      summary: 'Allocations Saved',
      detail: `Successfully verified all ${allocatedRoutes}/${totalRoutes} routes. Proceeding to active logs...`,
      life: 3000
    });
    setTimeout(() => {
      onNext('transit-log');
    }, 1000);
  };

  return (
    <div className="grid animate-fade-in">
      <Toast ref={toast} />

      {/* Top Header Panel */}
      <div className="col-12 flex align-items-center justify-content-between mb-2">
        <div>
          <h2 className="m-0 font-bold gradient-text text-3xl">Vehicle Route Allocation</h2>
          <p className="text-slate-500 m-0 mt-1 text-sm font-medium">Link specific registered vehicles and driver log tags to designated Sector Officer routes.</p>
        </div>
      </div>

      {/* Sector Officer Banner */}
      <div className="col-12 mb-3 mt-2">
        <div className="bg-white p-3 border-round-xl shadow-2xs border-1 border-slate-200 flex align-items-center justify-content-between">
          <div className="flex align-items-center gap-3">
            {/* Round Avatar Icon representing Sector */}
            <div 
              className="flex align-items-center justify-content-center border-circle font-bold text-xs" 
              style={{ 
                width: '38px', 
                height: '38px',
                background: globalProgress === 100 ? '#ecfdf5' : '#fef2f2',
                color: globalProgress === 100 ? '#047857' : '#991b1b',
                border: globalProgress === 100 ? '1px solid #a7f3d0' : '1px solid #fca5a5'
              }}
            >
              S01
            </div>
            <div className="flex flex-column gap-0.5">
              <span className="font-extrabold text-slate-800 text-sm">Sector-01 Allocation Control</span>
              <span className="text-11px font-medium text-slate-500">
                Assigned Officer: <span className="font-bold text-slate-700">Dr. Vivek Saxena</span>
              </span>
            </div>
          </div>
          <div className="flex align-items-center gap-2">
            <span 
              className="text-10px px-2.5 py-1 border-round-pill font-bold flex align-items-center gap-1"
              style={{ 
                background: globalProgress === 100 ? '#ecfdf5' : '#fef2f2', 
                color: globalProgress === 100 ? '#047857' : '#991b1b', 
                border: globalProgress === 100 ? '1px solid #a7f3d0' : '1px solid #fca5a5' 
              }}
            >
              {globalProgress === 100 ? (
                <>
                  <i className="pi pi-verified text-10px"></i>
                  100% Bound
                </>
              ) : (
                <>
                  <i className="pi pi-clock text-10px animate-pulse"></i>
                  {allocatedRoutes} of {totalRoutes} Bound
                </>
              )}
            </span>
          </div>
        </div>
      </div>

      {/* Horizontal Scrolling Route Cards Container */}
      <div className="col-12 flex flex-column gap-3">
        <div 
          className="flex gap-4 overflow-x-auto pb-4 pt-1 card-scroll scroll-smooth w-full p-fluid"
          style={{
            WebkitOverflowScrolling: 'touch',
            flexFlow: 'row nowrap'
          }}
        >
          {targetSector.routes.map((route) => {
            const isAssigned = !!route.vehicleNo;
            const matchedVehicle = isAssigned ? acquiredVehicles.find(v => v.value === route.vehicleNo) : null;
            const isExpandedRoute = !!expandedRoutes[route.id];

            return (
              <div 
                key={route.id} 
                className="animate-fade-in flex-shrink-0"
                style={{ width: '380px' }}
              >
                <Card 
                  className="glass-panel" 
                  style={{ 
                    borderTop: isAssigned ? '6px solid #10b981' : '6px solid #ef4444',
                    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.02)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                  title={
                    <div className="flex flex-column pb-2 border-bottom-1 border-slate-100" style={{ borderBottom: '1px solid #f1f5f9', gap: '6px' }}>
                      <div className="flex justify-content-between align-items-center">
                        <span className="text-base font-bold text-slate-800 flex align-items-center">
                          <div 
                            className="flex align-items-center justify-content-center border-circle flex-shrink-0 font-bold"
                            style={{
                              width: '32px',
                              height: '32px',
                              backgroundColor: isAssigned ? '#ecfdf5' : '#fff5f5',
                              color: isAssigned ? '#10b981' : '#ef4444',
                              border: isAssigned ? '1.5px solid #a7f3d0' : '1.5px solid #fca5a5',
                              fontSize: '11px',
                              marginRight: '10px'
                            }}
                          >
                            {route.name.replace('Route ', 'R')}
                          </div>
                          {route.name}: {route.pathName}
                        </span>
                        <span 
                          className="text-10px font-extrabold py-1 border-round uppercase tracking-wider text-center flex align-items-center"
                          style={{ 
                            backgroundColor: '#e0e7ff', 
                            color: '#4338ca', 
                            border: '1px solid #c7d2fe', 
                            borderRadius: '4px',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            paddingLeft: '10px',
                            paddingRight: '10px',
                            width: 'fit-content'
                          }}
                        >
                          <i className={getVehicleIcon(route.vehicleType)} style={{ fontSize: '11px' }}></i>
                          {route.vehicleType}
                        </span>
                      </div>
                    </div>
                  }
                >
                  <div className="flex flex-column gap-3 mt-1">
                    
                    {/* Registered Plate No Dropdown */}
                    <div 
                      className="field col-12 p-0 m-0 flex flex-column gap-2 mb-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <label className="text-10px font-extrabold uppercase tracking-wider text-slate-400" style={{ whiteSpace: 'nowrap', letterSpacing: '0.05em' }}>Registered Plate No</label>
                      <Dropdown 
                        value={route.vehicleNo} 
                        options={acquiredVehicles} 
                        onChange={(e) => handleAssignVehicle(targetSector.id, route.id, e.value)} 
                        placeholder="Choose Acquired ID Tag" 
                        showClear={isAssigned}
                        className="p-inputtext-sm font-semibold w-full"
                        style={{ height: '40px', borderRadius: '8px' }}
                      />
                    </div>

                    {/* Vehicle Owner Details */}
                    <div className="field col-12 p-0 m-0 flex flex-column gap-2 mb-2">
                      <label className="text-10px font-extrabold uppercase tracking-wider text-slate-400" style={{ whiteSpace: 'nowrap', letterSpacing: '0.05em' }}>Vehicle Owner Details</label>
                      {isAssigned && matchedVehicle ? (
                        <div 
                          className="flex flex-column justify-content-center px-3 py-2 bg-white border-round-lg border-1 border-slate-200 animate-fade-in"
                          style={{ 
                            borderColor: '#10b981',
                            backgroundColor: '#ffffff',
                            boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.05)',
                            gap: '6px'
                          }}
                        >
                          <div className="flex align-items-center gap-2">
                            <i className="pi pi-user text-green-600 text-xs"></i>
                            <span className="text-xs font-bold text-slate-700 truncate" title={matchedVehicle.ownerName}>
                              {matchedVehicle.ownerName}
                            </span>
                          </div>
                          <div className="flex align-items-center gap-2 border-top-1 pt-1" style={{ borderTop: '1px solid #f1f5f9' }}>
                            <i className="pi pi-phone text-indigo-500 text-xs"></i>
                            <span className="text-xs font-semibold text-slate-500 truncate" title={matchedVehicle.ownerMobile}>
                              {matchedVehicle.ownerMobile}
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div 
                          className="flex align-items-center px-3 border-round-lg border-1 border-dashed border-slate-300 bg-slate-50/50"
                          style={{ 
                            height: '40px', 
                            color: '#94a3b8',
                            gap: '8px'
                          }}
                        >
                          <i className="pi pi-user-minus text-slate-400 text-sm"></i>
                          <span className="text-xs font-medium italic">Allocation Pending</span>
                        </div>
                      )}
                    </div>

                    {/* Premium horizontal Divider and trigger */}
                    <div className="flex justify-content-between align-items-center py-2 border-top-1 mt-1" style={{ borderTop: '1px solid #f1f5f9' }}>
                      <span className="text-xs font-bold text-slate-500 flex align-items-center" style={{ gap: '6px', whiteSpace: 'nowrap' }}>
                        <i className="pi pi-compass text-indigo-500 text-sm"></i>Route Details
                      </span>
                      <Button 
                        label={isExpandedRoute ? "Hide Details" : "Show Details"}
                        icon={isExpandedRoute ? "pi pi-chevron-up" : "pi pi-chevron-down"} 
                        className="p-button-text p-button-sm font-bold text-indigo-600 hover:bg-indigo-50"
                        style={{ padding: '4px 10px', fontSize: '12px' }}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleRouteExpand(route.id);
                        }}
                      />
                    </div>

                    {/* Collapsible drawer content area inside card */}
                    {isExpandedRoute && (
                      <div className="flex flex-column gap-3 mt-1 animate-fade-in p-3 border-round-xl border-1" style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
                        
                        {/* Dynamic Chronological Route Sequence Timeline */}
                        <div className="flex flex-column gap-2">
                          <span className="text-10px font-extrabold uppercase tracking-wider text-slate-400 flex align-items-center gap-2 mb-3 pb-2 border-bottom-1" style={{ borderBottom: '1px solid #e2e8f0', letterSpacing: '0.05em' }}>
                            <i className="pi pi-list text-indigo-500"></i>Chronological Route Timeline ({getIntermixedTimeline(route).length})
                          </span>
                          
                          <div 
                            className="flex flex-column overflow-y-auto pr-1 hide-scrollbar scroll-smooth relative pl-3" 
                            style={{ 
                              maxHeight: '220px', 
                              borderLeft: '1px dashed #cbd5e1', 
                              marginLeft: '6px', 
                              paddingLeft: '14px',
                              scrollbarWidth: 'none'
                            }}
                          >
                            {getIntermixedTimeline(route).map((item, itemIdx) => {
                              const isBooth = item.type === 'booth';
                              
                              return (
                                <div key={item.id} className="relative flex flex-column gap-1 pl-3 mb-4 animate-fade-in text-xs text-slate-700">
                                  {/* Custom bullet styling */}
                                  <span 
                                    className="absolute border-circle"
                                    style={{ 
                                      left: '-17px', 
                                      top: isBooth ? '5px' : '8px', 
                                      width: '6px', 
                                      height: '6px', 
                                      backgroundColor: isBooth ? (isAssigned ? '#10b981' : '#6366f1') : '#f97316'
                                    }}
                                  ></span>
                                  
                                  {/* Text details */}
                                  {isBooth ? (
                                    <div className="flex flex-column gap-0.5">
                                      <span className="font-extrabold text-slate-800 text-11px leading-normal">
                                        {item.label}
                                      </span>
                                      <span className="text-slate-500 font-medium text-9px block mt-0.5">
                                        {item.sublabel}
                                      </span>
                                    </div>
                                  ) : (
                                    <div className="flex flex-column">
                                      <span 
                                        className="font-bold text-10px flex align-items-center gap-1.5 w-fit" 
                                        style={{ 
                                          background: '#fff7ed', 
                                          color: '#c2410c', 
                                          border: '1px solid #ffedd5', 
                                          padding: '3px 8px', 
                                          borderRadius: '6px' 
                                        }}
                                      >
                                        <i className="pi pi-flag text-10px text-orange-500"></i>
                                        {item.label}
                                      </span>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>

                      </div>
                    )}

                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </div>


      {/* Proceed actions */}
      <div className="col-12 mt-4 p-0">
        <Card className="glass-panel flex align-items-center justify-content-between p-2 shadow-sm animate-fade-in">
          <div className="flex flex-column gap-1">
            <span className="text-xs text-slate-500 font-medium">Verify that each sector route has been matched to an active RTO tag before releasing keys.</span>
            <span className="text-xs text-green-600 font-bold"><i className="pi pi-lock-open mr-1"></i>Security State: Forward Dispatch Roster Ready</span>
          </div>
          <div className="flex gap-2">
            <Button
              label="Notify Owners (Start Point & Time)"
              icon="pi pi-send"
              className="p-button-warning p-button-outlined p-button-lg px-4 py-3 font-semibold"
              style={{ borderColor: '#f59e0b', color: '#d97706', borderRadius: '8px' }}
              onClick={handleNotifyOwners}
            />
            <Button
              label="Save Allocations & Proceed to Logs"
              icon="pi pi-arrow-right"
              className="p-button-primary p-button-lg px-4 py-3 font-semibold"
              onClick={handleSaveAllocations}
              style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%)', border: 'none', borderRadius: '8px' }}
            />
          </div>
        </Card>
      </div>

    </div>
  );
}

/* ----------------------------------------------------
   4. TRANSIT LOG SCREEN
---------------------------------------------------- */
export function TransitLog({ onNext }) {
  const toast = useRef(null);

  // 1. Manifest States
  const [driverName, setDriverName] = useState('Kamlesh Solanki');
  const [driverMobile, setDriverMobile] = useState('+91 94250 12345');
  const [vehicleType, setVehicleType] = useState('Loading van');
  const [vehicleNo, setVehicleNo] = useState('MP04-CE-1025');
  const [ownerName, setOwnerName] = useState('PWD (Public Works Dept)');
  const [fuelAmount, setFuelAmount] = useState(45);
  const [fuelPhoto, setFuelPhoto] = useState(null);
  const [reportingTime, setReportingTime] = useState(new Date('2026-05-30T06:00:00'));

  // 2. Stepper States
  const [activeStep, setActiveStep] = useState(0);
  const [showReportDialog, setShowReportDialog] = useState(false);


  // Step 1 states
  const [startPoint, setStartPoint] = useState('Vitran Kendra HQ - Sarangpur');
  const [step1Time, setStep1Time] = useState(null);
  const [step1Milo, setStep1Milo] = useState(12450);
  const [isDepartSigned, setIsDepartSigned] = useState(false);
  const [startPointGPS, setStartPointGPS] = useState(null);
  const [isCapturingGPS1, setIsCapturingGPS1] = useState(false);

  // Step 2 states
  const [step2Time, setStep2Time] = useState(null);
  const [placeName, setPlaceName] = useState('Booth 101 - Barkhera School');
  const [step2Milo, setStep2Milo] = useState(null);
  const [step2Photo, setStep2Photo] = useState(null);
  const [boothGPS, setBoothGPS] = useState(null);
  const [isCapturingGPS2, setIsCapturingGPS2] = useState(false);

  // Step 3 states
  const [step3Time, setStep3Time] = useState(null);
  const [step3Milo, setStep3Milo] = useState(null);

  // Step 4 states
  const [step4Time, setStep4Time] = useState(null);
  const [step4Milo, setStep4Milo] = useState(null);
  const [isReturnSigned, setIsReturnSigned] = useState(false);
  const [isLogClosed, setIsLogClosed] = useState(false);
  const [returnGPS, setReturnGPS] = useState(null);
  const [isCapturingGPS4, setIsCapturingGPS4] = useState(false);

  const vehicleLookup = {
    'MP04-CE-1025': { type: 'Loading van', owner: 'PWD (Public Works Dept)' },
    'MP04-AA-1111': { type: 'Car', owner: 'Ramesh Chandra (Private)' },
    'MP04-BB-2222': { type: 'Bus', owner: 'Verma Travels Agency' },
    'MP04-CC-3333': { type: 'Loading van', owner: 'Sita Ram Logistics' },
    'MP09-XY-9999': { type: 'Car', owner: 'Anil Kumar Jain' },
    'MP09-ZZ-8888': { type: 'Bus', owner: 'Dhar Transport Services' },
    'MP09-AB-1234': { type: 'Loading van', owner: 'Panchayat Supply Corp' }
  };

  const handleVehicleNoChange = (val) => {
    setVehicleNo(val);
    const normalizedInput = val.replace(/[\s-]/g, '').toUpperCase();
    const lookupKey = Object.keys(vehicleLookup).find(key => {
      return key.replace(/[\s-]/g, '').toUpperCase() === normalizedInput;
    });

    if (lookupKey) {
      const match = vehicleLookup[lookupKey];
      setVehicleType(match.type);
      setOwnerName(match.owner);
      toast.current.show({
        severity: 'info',
        summary: 'Vehicle Details Autofilled',
        detail: `Resolved plate ${lookupKey}. Type: ${match.type}, Owner: ${match.owner}`,
        life: 2500
      });
    }
  };

  const vehicleTypeOptions = [
    { label: 'Loading van', value: 'Loading van' },
    { label: 'Car', value: 'Car' },
    { label: 'Bus', value: 'Bus' }
  ];

  const startPointOptions = [
    { label: 'Vitran Kendra HQ - Sarangpur', value: 'Vitran Kendra HQ - Sarangpur' },
    { label: 'Vitran Kendra HQ - Dhar', value: 'Vitran Kendra HQ - Dhar' },
    { label: 'Vitran Kendra HQ - Badnawar', value: 'Vitran Kendra HQ - Badnawar' }
  ];

  const logCurrentTime = (setter) => {
    setter(new Date());
    toast.current.show({
      severity: 'info',
      summary: 'Timestamp Logged',
      detail: `Recorded: ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      life: 2000
    });
  };

  const capturePhoto = (setter, label) => {
    setter(`captured_${Date.now()}.jpg`);
    toast.current.show({
      severity: 'success',
      summary: 'Photo Captured',
      detail: `Successfully captured and geotagged ${label}.`,
      life: 2500
    });
  };

  const captureGPS = (step, setter, label, setCapturing) => {
    setCapturing(true);
    toast.current.show({
      severity: 'info',
      summary: 'Geotag Request',
      detail: 'Pinging satellite node for telemetry...',
      life: 1000
    });
    setTimeout(() => {
      setCapturing(false);
      let lat = '23.5644';
      let lon = '76.5122';
      if (step === 2) {
        lat = '23.5912';
        lon = '76.4831';
      }
      setter(`${lat}° N, ${lon}° E`);
      toast.current.show({
        severity: 'success',
        summary: 'GPS Signal Locked',
        detail: `Captured coordinates for ${label}.`,
        life: 2500
      });
    }, 800);
  };

  const handleDepartSign = () => {
    if (!step1Time || !step1Milo || !startPointGPS) {
      toast.current.show({
        severity: 'error',
        summary: 'e-Sign Blocked',
        detail: 'Please capture GPS Location, log leaving time, and enter start Milometer reading first.',
        life: 3500
      });
      return;
    }
    setIsDepartSigned(true);
    toast.current.show({
      severity: 'success',
      summary: 'Departure Signed',
      detail: 'Departure log cryptographically signed by PO.',
      life: 3000
    });
  };

  const handleFinalSign = () => {
    if (!isDepartSigned) {
      toast.current.show({ severity: 'error', summary: 'Verification Failed', detail: 'Step 1 Departure is not e-Signed.', life: 3000 });
      return;
    }
    if (!step2Time || !step2Milo || !boothGPS) {
      toast.current.show({ severity: 'error', summary: 'Verification Failed', detail: 'Step 2 Arrival details (including GPS location) are incomplete.', life: 3000 });
      return;
    }
    if (!step3Time || !step3Milo) {
      toast.current.show({ severity: 'error', summary: 'Verification Failed', detail: 'Step 3 Return Departure details are incomplete.', life: 3000 });
      return;
    }
    if (!step4Time || !step4Milo || !returnGPS) {
      toast.current.show({ severity: 'error', summary: 'Verification Failed', detail: 'Step 4 Return Arrival details (including GPS location) are incomplete.', life: 3000 });
      return;
    }

    setIsReturnSigned(true);
    setIsLogClosed(true);

    toast.current.show({
      severity: 'success',
      summary: 'Transit Log Closed Successfully',
      detail: 'Trip Sheet has been finalized, DSC e-Signed, and uploaded to DEO HQ.',
      life: 5000
    });

    if (onNext) {
      setTimeout(() => onNext('vehicle-release'), 2500);
    }
  };

  const getStepContainerStyle = (stepIndex) => {
    if (activeStep === stepIndex) {
      return {
        borderLeft: '4px solid #6366f1',
        backgroundColor: '#f8fafc',
        padding: '24px',
        borderRadius: '12px',
        transition: 'all 0.3s ease',
        marginTop: '10px',
        boxShadow: '0 4px 12px rgba(99, 102, 241, 0.04)'
      };
    } else if (activeStep > stepIndex) {
      return {
        borderLeft: '4px solid #10b981',
        backgroundColor: '#f0fdf4',
        padding: '20px',
        borderRadius: '12px',
        transition: 'all 0.3s ease',
        marginTop: '10px'
      };
    } else {
      return {
        borderLeft: '4px solid #cbd5e1',
        backgroundColor: '#ffffff',
        padding: '20px',
        borderRadius: '12px',
        opacity: 0.5,
        transition: 'all 0.3s ease',
        marginTop: '10px'
      };
    }
  };

  const steps = [
    { 
      index: 0, 
      title: 'Vitran Departure', 
      icon: 'pi pi-building', 
      getCompleted: () => isDepartSigned, 
      completedLabel: 'Departed' 
    },
    { 
      index: 1, 
      title: 'Last Booth Arrival',
      icon: 'pi pi-flag', 
      getCompleted: () => step2Time && step2Milo && step2Milo >= step1Milo && boothGPS, 
      completedLabel: 'Arrived' 
    },
    { 
      index: 2, 
      title: 'Return Leaving', 
      icon: 'pi pi-sign-out', 
      getCompleted: () => step3Time && step3Milo && (!step2Milo || step3Milo >= step2Milo), 
      completedLabel: 'Departed' 
    },
    { 
      index: 3, 
      title: 'Vitran Return', 
      icon: 'pi pi-check-circle', 
      getCompleted: () => isLogClosed, 
      completedLabel: 'Returned' 
    }
  ];

  let maxUnlockedStep = 0;
  if (isDepartSigned) {
    maxUnlockedStep = 1;
    if (step2Time && step2Milo && step2Milo >= step1Milo && boothGPS) {
      maxUnlockedStep = 2;
      if (step3Time && step3Milo && (!step2Milo || step3Milo >= step2Milo)) {
        maxUnlockedStep = 3;
      }
    }
  }

  const handlePrintReport = () => {
    const printWindow = window.open('', '_blank', 'width=900,height=1100');
    if (!printWindow) {
      toast.current.show({
        severity: 'error',
        summary: 'Popup Blocked',
        detail: 'Please allow popups to print the report.',
        life: 3000
      });
      return;
    }

    const formatDate = (date) => date ? new Date(date).toLocaleDateString('en-GB') : '................';
    const formatTime = (date) => date ? new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }) : '................';

    const trip1Km = step2Milo && step1Milo && step2Milo >= step1Milo ? (step2Milo - step1Milo) : '................';
    const trip2Km = step4Milo && step3Milo && step4Milo >= step3Milo ? (step4Milo - step3Milo) : '................';

    let tableRowsHtml = '';
    
    // Row 1: Departure
    tableRowsHtml += `
      <tr>
        <td style="border: 1px solid #000; padding: 6px 4px;">${step1Time ? formatDate(step1Time) : '................'}</td>
        <td style="border: 1px solid #000; padding: 6px 4px;">${step1Time ? formatTime(step1Time) : '................'}</td>
        <td style="border: 1px solid #000; padding: 6px 4px;">${step2Time ? formatTime(step2Time) : '................'}</td>
        <td style="border: 1px solid #000; padding: 6px 4px;">${step1Milo ? step1Milo : '................'}</td>
        <td style="border: 1px solid #000; padding: 6px 4px;">${step2Milo ? step2Milo : '................'}</td>
        <td style="border: 1px solid #000; padding: 6px 4px;">${trip1Km}</td>
        <td style="border: 1px solid #000; padding: 6px 4px;">${startPoint ? startPoint.split(' - ')[0] : '................'}</td>
        <td style="border: 1px solid #000; padding: 6px 4px;">${placeName ? placeName.split(' - ')[0] : '................'}</td>
        <td style="border: 1px solid #000; padding: 6px 4px;">Polling Party</td>
        <td style="border: 1px solid #000; padding: 6px 4px;">${fuelAmount ? `${fuelAmount} L` : '................'}</td>
        <td style="border: 1px solid #000; padding: 6px 4px;">${isDepartSigned ? 'e-Signed' : '................'}</td>
      </tr>
    `;

    // Row 2: Return
    tableRowsHtml += `
      <tr>
        <td style="border: 1px solid #000; padding: 6px 4px;">${step3Time ? formatDate(step3Time) : '................'}</td>
        <td style="border: 1px solid #000; padding: 6px 4px;">${step3Time ? formatTime(step3Time) : '................'}</td>
        <td style="border: 1px solid #000; padding: 6px 4px;">${step4Time ? formatTime(step4Time) : '................'}</td>
        <td style="border: 1px solid #000; padding: 6px 4px;">${step3Milo ? step3Milo : '................'}</td>
        <td style="border: 1px solid #000; padding: 6px 4px;">${step4Milo ? step4Milo : '................'}</td>
        <td style="border: 1px solid #000; padding: 6px 4px;">${trip2Km}</td>
        <td style="border: 1px solid #000; padding: 6px 4px;">${placeName ? placeName.split(' - ')[0] : '................'}</td>
        <td style="border: 1px solid #000; padding: 6px 4px;">${startPoint ? startPoint.split(' - ')[0] : '................'}</td>
        <td style="border: 1px solid #000; padding: 6px 4px;">${step3Time ? 'Poll Party Return' : '................'}</td>
        <td style="border: 1px solid #000; padding: 6px 4px;">................</td>
        <td style="border: 1px solid #000; padding: 6px 4px;">${isReturnSigned ? 'e-Signed' : '................'}</td>
      </tr>
    `;

    // 8 additional empty rows to match printed form height
    for (let i = 3; i <= 10; i++) {
      tableRowsHtml += `
        <tr>
          <td style="border: 1px solid #000; padding: 6px 4px;">................</td>
          <td style="border: 1px solid #000; padding: 6px 4px;">................</td>
          <td style="border: 1px solid #000; padding: 6px 4px;">................</td>
          <td style="border: 1px solid #000; padding: 6px 4px;">................</td>
          <td style="border: 1px solid #000; padding: 6px 4px;">................</td>
          <td style="border: 1px solid #000; padding: 6px 4px;">................</td>
          <td style="border: 1px solid #000; padding: 6px 4px;">................</td>
          <td style="border: 1px solid #000; padding: 6px 4px;">................</td>
          <td style="border: 1px solid #000; padding: 6px 4px;">................</td>
          <td style="border: 1px solid #000; padding: 6px 4px;">................</td>
          <td style="border: 1px solid #000; padding: 6px 4px;">................</td>
        </tr>
      `;
    }

    const documentContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>वाहन के आवागमन का हिसाब पत्रक (लॉग कार्ड)</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;700&family=Outfit:wght@400;700&display=swap');
          
          @page {
            size: A4 portrait;
            margin: 0.4in;
          }
          
          body {
            font-family: 'Noto Sans Devanagari', 'Outfit', sans-serif;
            color: #000;
            background-color: #fff;
            margin: 0;
            padding: 0;
            font-size: 11px;
            line-height: 1.5;
          }
          
          .print-card-wrapper {
            border: 2px solid #000;
            padding: 20px;
            background: #fff;
            position: relative;
            box-sizing: border-box;
            min-height: 98%;
          }
          
          .card-header-title {
            text-align: center;
            font-size: 18px;
            font-weight: 700;
            margin-top: 0;
            margin-bottom: 25px;
            border-bottom: 2px double #000;
            padding-bottom: 8px;
          }
          
          .meta-grid-container {
            display: table;
            width: 100%;
            margin-bottom: 25px;
          }
          
          .meta-column {
            display: table-cell;
            width: 50%;
            vertical-align: top;
          }
          
          .meta-column:first-child {
            padding-right: 15px;
          }
          
          .meta-column:last-child {
            padding-left: 15px;
          }
          
          .meta-field-row {
            margin-bottom: 8px;
            display: flex;
            align-items: flex-end;
          }
          
          .meta-label {
            font-weight: 700;
            white-space: nowrap;
            margin-right: 5px;
          }
          
          .meta-value-line {
            border-bottom: 1px dashed #000;
            flex-grow: 1;
            padding-left: 5px;
            font-weight: 400;
            min-height: 16px;
          }
          
          .log-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 30px;
            text-align: center;
          }
          
          .log-table th, .log-table td {
            border: 1px solid #000;
            padding: 5px 3px;
            font-size: 9px;
            vertical-align: middle;
            word-wrap: break-word;
          }
          
          .log-table th {
            font-weight: 700;
            background-color: #f2f2f2;
          }
          
          .log-table .header-parent {
            font-size: 10px;
          }
          
          .log-table .col-numbers-row td {
            font-weight: 700;
            background-color: #eaeaea;
            font-size: 9px;
            padding: 2px;
          }
          
          .footer-signature-container {
            display: flex;
            justify-content: space-between;
            margin-top: 60px;
            padding: 0 10px;
          }
          
          .signature-box {
            text-align: center;
            width: 200px;
          }
          
          .signature-line {
            border-top: 1px solid #000;
            margin-bottom: 5px;
            width: 100%;
          }
          
          .signature-label {
            font-weight: 700;
            font-size: 11px;
          }
          
          @media print {
            body {
              background-color: #fff;
            }
          }
        </style>
      </head>
      <body>
        <div class="print-card-wrapper">
          <div class="card-header-title">वाहन के आवागमन का हिसाब पत्रक (लॉग कार्ड)</div>
          
          <div class="meta-grid-container">
            <div class="meta-column">
              <div class="meta-field-row">
                <span class="meta-label">ड्राइवर का नाम:</span>
                <span class="meta-value-line">${driverName || '..........................................................'}</span>
              </div>
              <div class="meta-field-row">
                <span class="meta-label">वाहन नंबर:</span>
                <span class="meta-value-line">${vehicleNo || '..........................................................'}</span>
              </div>
              <div class="meta-field-row">
                <span class="meta-label">ड्यूटी पर रिपोर्ट करने का समय व तारीख:</span>
                <span class="meta-value-line">${reportingTime ? formatDate(reportingTime) + '  ' + formatTime(reportingTime) : '..........................................................'}</span>
              </div>
              <div class="meta-field-row">
                <span class="meta-label">ड्यूटी से छूटने का समय व तारीख:</span>
                <span class="meta-value-line">${step4Time ? formatDate(step4Time) + '  ' + formatTime(step4Time) : '..........................................................'}</span>
              </div>
              <div class="meta-field-row">
                <span class="meta-label">उपयोगकर्ता अधिकारी का नाम:</span>
                <span class="meta-value-line">Shri S. K. Dwivedi</span>
              </div>
            </div>
            
            <div class="meta-column">
              <div class="meta-field-row">
                <span class="meta-label">वाहन मालिक/विभाग का नाम:</span>
                <span class="meta-value-line">${ownerName || '..........................................................'}</span>
              </div>
              <div class="meta-field-row">
                <span class="meta-label">वाहन की किस्म:</span>
                <span class="meta-value-line">${vehicleType || '..........................................................'}</span>
              </div>
              <div class="meta-field-row">
                <span class="meta-label">डीजल/पेट्रोल की मात्रा:</span>
                <span class="meta-value-line">${fuelAmount ? `${fuelAmount} L` : '..........................................................'}</span>
              </div>
              <div class="meta-field-row">
                <span class="meta-label">माईलोमीटर रीडिंग (On Reporting):</span>
                <span class="meta-value-line">${step1Milo ? `${step1Milo} km` : '..........................................................'}</span>
              </div>
              <div class="meta-field-row">
                <span class="meta-label">माईलोमीटर रीडिंग (On Releasing):</span>
                <span class="meta-value-line">${step4Milo ? `${step4Milo} km` : '..........................................................'}</span>
              </div>
              <div class="meta-field-row">
                <span class="meta-label">पदनाम:</span>
                <span class="meta-value-line">Presiding Officer (PO-1)</span>
              </div>
            </div>
          </div>
          
          <table class="log-table">
            <thead>
              <tr class="header-parent">
                <th rowspan="2">तारीख</th>
                <th colspan="2">समय</th>
                <th colspan="2">माईलोमीटर रीडिंग</th>
                <th rowspan="2">कितने किलोमीटर यात्रा की</th>
                <th colspan="2">वे स्थान जहाँ गए</th>
                <th rowspan="2">यात्रा का प्रयोजन</th>
                <th rowspan="2">पेट्रोल / डीजल, या मोबिल ऑयल जो लिया</th>
                <th rowspan="2">उपयोगकर्ता अधिकारी के हस्ताक्षर</th>
              </tr>
              <tr>
                <th>बजे से</th>
                <th>बजे तक</th>
                <th>प्रस्थान के समय</th>
                <th>वापसी के समय</th>
                <th>कहाँ से</th>
                <th>कहाँ तक</th>
              </tr>
              <tr class="col-numbers-row">
                <td>1</td>
                <td>2</td>
                <td>3</td>
                <td>4</td>
                <td>5</td>
                <td>6</td>
                <td>7</td>
                <td>8</td>
                <td>9</td>
                <td>10</td>
                <td>11</td>
              </tr>
            </thead>
            <tbody>
              ${tableRowsHtml}
            </tbody>
          </table>
          
          <div class="footer-signature-container">
            <div class="signature-box">
              <div class="signature-line"></div>
              <div class="signature-label">वाहन चालक के हस्ताक्षर</div>
            </div>
            <div class="signature-box">
              <div class="signature-line"></div>
              <div class="signature-label">उपयोगकर्ता के हस्ताक्षर</div>
            </div>
          </div>
        </div>
        
        <script>
          window.onload = function() {
            setTimeout(function() {
              window.print();
              window.close();
            }, 500);
          }
        </script>
      </body>
      </html>
    `;

    printWindow.document.open();
    printWindow.document.write(documentContent);
    printWindow.document.close();
  };

  return (
    <div className="grid animate-fade-in">
      <Toast ref={toast} />
      
      {/* Top Header Panel */}
      <div className="col-12 flex align-items-center justify-content-between mb-2 flex-wrap gap-2">
        <div>
          <h2 className="m-0 font-bold gradient-text text-3xl">Vehicle Transit Log</h2>
          <p className="text-slate-500 m-0 mt-1 text-sm font-medium">Po-1 Console • Log trip timeline, milometer readings, and digital signatures progressively.</p>
        </div>
        <Button 
          label="Download report" 
          icon="pi pi-print" 
          className="p-button-outlined p-button-indigo font-bold"
          onClick={() => setShowReportDialog(true)}
          style={{ borderRadius: '8px' }}
        />
      </div>

      {/* 1. Trip Manifest (Top Summary Card) */}
      <div className="col-12 mb-4">
        <Card 
          className="glass-panel p-0 border-0" 
          style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)' }}
        >
          {/* Sleek Light Top Header Banner */}
          <div 
            className="flex justify-content-between align-items-center flex-wrap gap-3"
            style={{ 
              background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)', 
              color: '#1e293b', 
              padding: '18px 24px',
              borderBottom: '1px solid #e2e8f0'
            }}
          >
            <span className="text-xl font-bold flex align-items-center" style={{ color: '#1e293b', letterSpacing: '0.01em' }}>
              <i className="pi pi-id-card text-indigo-600 mr-2.5 text-xl"></i>
              Presiding Officer Briefing
            </span>
          </div>

          <div className="p-4 bg-white/40">
            <div className="grid">
              
              {/* Profile Card A: Operational PO & Driver Profile */}
              <div className="col-12 lg:col-4 mb-3 lg:mb-0">
                <div 
                  className="p-3 border-round-xl border-1 flex flex-column gap-3 h-full animate-fade-in"
                  style={{ 
                    borderColor: '#e2e8f0', 
                    backgroundColor: '#ffffff',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.01)',
                    borderLeft: '4px solid #6366f1'
                  }}
                >
                  <span className="text-xs font-extrabold uppercase text-indigo-600 tracking-wider flex align-items-center gap-2">
                    <i className="pi pi-user text-xs"></i>
                    I. PO & Driver Profile
                  </span>
                  
                  <div className="flex flex-column gap-3 mt-1">
                    <div className="flex flex-column gap-1">
                      <span className="text-9px font-extrabold text-slate-400 uppercase tracking-widest">Presiding Officer</span>
                      <div 
                        className="flex align-items-center gap-2 px-3 bg-slate-50/80 border-1 border-slate-200 cursor-not-allowed w-full"
                        style={{ height: '38px', borderRadius: '6px' }}
                      >
                        <i className="pi pi-shield text-indigo-500 text-sm"></i>
                        <span className="text-xs font-extrabold text-slate-700">Shri S. K. Dwivedi (PO-1)</span>
                      </div>
                    </div>

                    <div className="flex flex-column gap-1">
                      <span className="text-9px font-extrabold text-slate-400 uppercase tracking-widest">Driver Name</span>
                      <InputText 
                        value={driverName} 
                        onChange={(e) => setDriverName(e.target.value)} 
                        placeholder="Enter Name"
                        className="p-inputtext-sm font-semibold bg-white border-1 border-slate-200"
                        style={{ height: '38px', borderRadius: '6px' }}
                      />
                    </div>

                    <div className="flex flex-column gap-1">
                      <span className="text-9px font-extrabold text-slate-400 uppercase tracking-widest">Driver Contact Phone</span>
                      <InputText 
                        value={driverMobile} 
                        onChange={(e) => setDriverMobile(e.target.value)} 
                        placeholder="Enter Number"
                        className="p-inputtext-sm font-semibold bg-white border-1 border-slate-200"
                        style={{ height: '38px', borderRadius: '6px' }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Profile Card B: Secured Vehicle & Fuel Logbook */}
              <div className="col-12 lg:col-8">
                <div 
                  className="p-3 border-round-xl border-1 flex flex-column gap-3 h-full animate-fade-in"
                  style={{ 
                    borderColor: '#e2e8f0', 
                    backgroundColor: '#ffffff',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.01)',
                    borderLeft: '4px solid #8b5cf6'
                  }}
                >
                  <span className="text-xs font-extrabold uppercase text-purple-600 tracking-wider flex align-items-center gap-2">
                    <i className="pi pi-truck text-xs"></i>
                    II. Vehicle & Fuel Logbook
                  </span>

                  <div className="p-fluid grid mt-1 row-gap-3">
                    <div className="field col-12 md:col-6 flex flex-column gap-1">
                      <span className="text-9px font-extrabold text-slate-400 uppercase tracking-widest">Vehicle Plate Number</span>
                      <InputText 
                        value={vehicleNo} 
                        onChange={(e) => handleVehicleNoChange(e.target.value)} 
                        placeholder="Enter Plate"
                        className="p-inputtext-sm font-semibold"
                        style={{ height: '38px', borderRadius: '6px' }}
                      />
                    </div>

                    <div className="field col-12 md:col-6 flex flex-column gap-1">
                      <span className="text-9px font-extrabold text-slate-400 uppercase tracking-widest">Vehicle Type</span>
                      <InputText 
                        value={vehicleType} 
                        readOnly 
                        placeholder="Waiting for Plate No..."
                        className="p-inputtext-sm font-semibold bg-slate-100/50 text-slate-500 cursor-not-allowed"
                        style={{ height: '38px', borderRadius: '6px' }}
                      />
                    </div>

                    <div className="field col-12 md:col-6 flex flex-column gap-1">
                      <span className="text-9px font-extrabold text-slate-400 uppercase tracking-widest">Registered Owner Name</span>
                      <InputText 
                        value={ownerName} 
                        onChange={(e) => setOwnerName(e.target.value)} 
                        placeholder="Enter Owner"
                        className="p-inputtext-sm font-semibold"
                        style={{ height: '38px', borderRadius: '6px' }}
                      />
                    </div>

                    <div className="field col-12 md:col-6 flex flex-column gap-1">
                      <span className="text-9px font-extrabold text-slate-400 uppercase tracking-widest">Reporting Schedule Date & Time</span>
                      <Calendar 
                        value={reportingTime} 
                        onChange={(e) => setReportingTime(e.value)} 
                        showTime 
                        hourFormat="12" 
                        placeholder="Select Schedule"
                        className="p-inputtext-sm font-semibold"
                        style={{ height: '38px', borderRadius: '6px' }}
                      />
                    </div>

                    <div className="field col-12 flex flex-column gap-1 m-0">
                      <span className="text-9px font-extrabold text-slate-400 uppercase tracking-widest">Pre-Trip Fuel Log</span>
                      <div className="grid m-0 p-0 align-items-center">
                        <div className="col-12 sm:col-5 p-0 pr-2">
                          <InputNumber 
                            value={fuelAmount} 
                            onValueChange={(e) => setFuelAmount(e.value)} 
                            placeholder="Litres" 
                            suffix=" L"
                            className="p-inputtext-sm font-semibold w-full"
                            style={{ height: '38px', borderRadius: '6px' }}
                          />
                        </div>
                        <div className="col-12 sm:col-7 p-0 mt-2 sm:mt-0">
                          <Button 
                            type="button" 
                            icon={fuelPhoto ? "pi pi-check-circle" : "pi pi-camera"} 
                            label={fuelPhoto ? "Receipt OK" : "Capture Fuel Photo"} 
                            className={fuelPhoto ? "p-button-success font-bold w-full" : "p-button-outlined p-button-secondary font-bold w-full"} 
                            onClick={() => capturePhoto(setFuelPhoto, 'Fuel Receipt Photo')} 
                            style={{ height: '38px', borderRadius: '6px' }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </Card>
      </div>

      {/* 2. Journey Log (4 Vertical Cards Scrolling List) */}
      <div className="col-12 flex flex-column gap-3 animate-fade-in mt-2">
        <div className="flex align-items-center gap-2 mb-1 px-1">
          <i className="pi pi-compass text-indigo-500 text-xl"></i>
          <h3 className="m-0 font-bold text-slate-800 text-lg">Journey Log Tracker</h3>
        </div>

        {/* Horizontal Step Tracker */}
        {(() => {
          const currentActiveIdx = isLogClosed ? -1
            : !!step3Time    ? 3
            : !!step2Time    ? 2
            : isDepartSigned ? 1
            : 0;

          const stages = [
            { label: 'Starting from\nVitran Kendra', icon: 'pi-home',                  color: '#6366f1', bg: '#eef2ff', border: '#c7d2fe', glow: 'rgba(99,102,241,0.35)',  done: isDepartSigned },
            { label: 'Last\nPolling Booth',          icon: 'pi-flag',                  color: '#f59e0b', bg: '#fffbeb', border: '#fde68a', glow: 'rgba(245,158,11,0.35)',  done: !!step2Time   },
            { label: 'Starting from\nLast Booth',    icon: 'pi-arrow-right-arrow-left', color: '#8b5cf6', bg: '#faf5ff', border: '#e9d5ff', glow: 'rgba(139,92,246,0.35)', done: !!step3Time   },
            { label: 'Back to\nVitran Kendra',       icon: 'pi-check-circle',           color: '#10b981', bg: '#f0fdf4', border: '#a7f3d0', glow: 'rgba(16,185,129,0.35)', done: isLogClosed   }
          ];

          // Build a flat array: [node, connector, node, connector, ..., node]
          const items = [];
          stages.forEach((stage, idx) => {
            const isActive = idx === currentActiveIdx;
            items.push(
              <div key={`node-${idx}`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                <div
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    background: stage.done ? stage.bg : isActive ? stage.bg : '#f1f5f9',
                    border: `2px solid ${stage.done ? stage.border : isActive ? stage.border : '#e2e8f0'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: stage.done
                      ? `0 0 0 5px ${stage.bg}`
                      : isActive
                      ? `0 0 0 5px ${stage.bg}, 0 0 16px 4px ${stage.glow}`
                      : 'none',
                    transition: 'all 0.3s',
                    animation: isActive ? 'pulse-glow 1.8s ease-in-out infinite' : 'none'
                  }}
                >
                  <i
                    className={`pi ${stage.icon} text-sm`}
                    style={{ color: stage.done ? stage.color : isActive ? stage.color : '#94a3b8' }}
                  ></i>
                </div>
                <span style={{
                  fontSize: '9px',
                  fontWeight: isActive ? 800 : 600,
                  color: stage.done ? '#374151' : isActive ? stage.color : '#94a3b8',
                  lineHeight: '1.4',
                  whiteSpace: 'pre-line',
                  maxWidth: '84px',
                  textAlign: 'center',
                  marginTop: '8px'
                }}>
                  {stage.label}
                </span>
              </div>
            );
            if (idx < stages.length - 1) {
              const nextDone = stages[idx + 1].done;
              items.push(
                <div key={`line-${idx}`} style={{
                  flex: 1,
                  height: '2px',
                  alignSelf: 'flex-start',
                  marginTop: '23px',
                  borderRadius: '2px',
                  background: nextDone
                    ? `linear-gradient(90deg, ${stage.color}, ${stages[idx + 1].color})`
                    : stage.done
                    ? `linear-gradient(90deg, ${stage.color}, #e2e8f0)`
                    : '#e2e8f0',
                  transition: 'all 0.3s'
                }}></div>
              );
            }
          });

          return (
            <div style={{
              background: 'linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%)',
              borderRadius: '16px',
              padding: '20px 28px 16px',
              border: '1px solid #e2e8f0',
              marginBottom: '4px',
              boxSizing: 'border-box'
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', width: '100%' }}>
                {items}
              </div>
            </div>
          );
        })()}

        <div 
          className="flex gap-4 overflow-x-auto pb-4 pt-1 card-scroll scroll-smooth w-full p-fluid"
          style={{
            WebkitOverflowScrolling: 'touch',
            flexFlow: 'row nowrap'
          }}
        >
          {/* Card 1: Vitran Departure */}
          <div style={{ width: '380px', flexShrink: 0 }}>
            <Card 
              className="glass-panel h-full" 
              style={{ 
                borderTop: isDepartSigned ? '6px solid #10b981' : '6px solid #6366f1',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.02)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
              title={
                <div className="flex justify-content-between align-items-center pb-2" style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <span className="text-base font-bold text-slate-800 flex align-items-center">
                    <div 
                      className="flex align-items-center justify-content-center border-circle font-bold"
                      style={{
                        width: '32px',
                        height: '32px',
                        backgroundColor: isDepartSigned ? '#ecfdf5' : '#e0e7ff',
                        color: isDepartSigned ? '#10b981' : '#6366f1',
                        border: isDepartSigned ? '1.5px solid #a7f3d0' : '1.5px solid #c7d2fe',
                        fontSize: '12px',
                        marginRight: '10px'
                      }}
                    >
                      <i className="pi pi-building text-xs"></i>
                    </div>
                    1. Vitran Departure
                  </span>
                  <span 
                    className="text-10px font-extrabold px-2.5 py-1 border-round uppercase"
                    style={{ 
                      backgroundColor: isDepartSigned ? '#d1fae5' : '#e0e7ff', 
                      color: isDepartSigned ? '#059669' : '#4f46e5'
                    }}
                  >
                    {isDepartSigned ? 'Departed' : 'In Progress'}
                  </span>
                </div>
              }
            >
              <div className="p-fluid flex flex-column gap-3 mt-1">
                {/* Starting Point */}
                <div className="field flex flex-column gap-1.5">
                  <label className="text-xs font-bold text-slate-600 flex align-items-center">
                    <i className="pi pi-map-marker text-indigo-500 mr-1.5 text-xs"></i>
                    Starting Point
                  </label>
                  <div className="flex gap-2 align-items-center">
                    <Dropdown 
                      value={startPoint} 
                      options={startPointOptions} 
                      onChange={(e) => setStartPoint(e.value)} 
                      disabled={isDepartSigned}
                      placeholder="Select Starting Point" 
                      className="p-inputtext-sm font-semibold flex-1"
                      style={{ height: '40px', borderRadius: '8px' }}
                    />
                    <Button 
                      type="button" 
                      icon={isCapturingGPS1 ? "pi pi-spin pi-spinner" : (startPointGPS ? "pi pi-check" : "pi pi-globe")} 
                      className={startPointGPS ? "p-button-success font-bold" : "p-button-outlined p-button-warning font-bold"} 
                      onClick={() => captureGPS(1, setStartPointGPS, 'Starting Point', setIsCapturingGPS1)} 
                      disabled={isCapturingGPS1 || isDepartSigned}
                      style={{ height: '40px', width: '40px', borderRadius: '8px', padding: 0 }}
                      tooltip={startPointGPS ? "GPS Locked" : "Capture GPS"}
                    />
                  </div>
                  {startPointGPS && (
                    <div className="mt-1 flex align-items-center">
                      <span 
                        className="flex align-items-center gap-1.5 px-2.5 py-1 border-round text-10px font-bold"
                        style={{
                          backgroundColor: '#fef2f2',
                          color: '#dc2626',
                          border: '1px solid #fee2e2',
                          fontFamily: 'monospace',
                          borderRadius: '6px'
                        }}
                      >
                        <span className="gps-pulse-dot bg-red-600" style={{ width: '6px', height: '6px' }}></span>
                        GPS LOCK: {startPointGPS}
                      </span>
                    </div>
                  )}
                </div>

                {/* Date & Time of Leaving */}
                <div className="field flex flex-column gap-1.5">
                  <label className="text-xs font-bold text-slate-600 flex align-items-center">
                    <i className="pi pi-clock text-indigo-500 mr-1.5 text-xs"></i>
                    Date & Time of Leaving
                  </label>
                  <Calendar 
                    value={step1Time} 
                    onChange={(e) => setStep1Time(e.value)} 
                    showTime 
                    hourFormat="12" 
                    disabled={isDepartSigned}
                    placeholder="Select Time" 
                    className="p-inputtext-sm font-semibold w-full"
                    style={{ height: '40px', borderRadius: '8px' }}
                  />
                </div>

                {/* Milometer Reading */}
                <div className="field flex flex-column gap-1.5">
                  <label className="text-xs font-bold text-slate-600 flex align-items-center">
                    <i className="pi pi-gauge text-indigo-500 mr-1.5 text-xs"></i>
                    Milometer Reading
                  </label>
                  <InputNumber 
                    value={step1Milo} 
                    onValueChange={(e) => setStep1Milo(e.value)} 
                    disabled={isDepartSigned}
                    placeholder="Enter Reading" 
                    suffix=" km"
                    className="p-inputtext-sm font-semibold w-full"
                    style={{ height: '40px', borderRadius: '8px' }}
                  />
                </div>

                {/* Reason for Travel */}
                <div className="field flex flex-column gap-1.5">
                  <label className="text-xs font-bold text-slate-600 flex align-items-center">
                    <i className="pi pi-info-circle text-indigo-500 mr-1.5 text-xs"></i>
                    Reason for Travel
                  </label>
                  <InputText 
                    value="Polling Party Transit" 
                    readOnly 
                    className="p-inputtext-sm font-semibold bg-slate-100/50 text-slate-500 cursor-not-allowed"
                    style={{ height: '40px', borderRadius: '8px' }}
                  />
                </div>

                {/* E-sign Action */}
                <div className="mt-2 pt-2 border-top-1 border-slate-100" style={{ borderTop: '1px solid #f1f5f9' }}>
                  {isDepartSigned ? (
                    <div 
                      className="flex align-items-center justify-content-center gap-1.5 bg-green-50 text-green-700 font-extrabold text-xs border-1 border-green-200 border-round-lg w-full"
                      style={{ height: '40px' }}
                    >
                      <i className="pi pi-verified"></i>
                      e-Signed Successfully
                    </div>
                  ) : (
                    <Button 
                      type="button" 
                      label="e-Sign Departure" 
                      icon="pi pi-key" 
                      className="p-button-success font-bold w-full" 
                      onClick={handleDepartSign} 
                      style={{ height: '40px', borderRadius: '8px' }}
                    />
                  )}
                </div>
              </div>
            </Card>
          </div>

          {/* Card 2: Booth Arrival */}
          <div style={{ width: '380px', flexShrink: 0 }}>
            {(() => {
              const isUnlocked = isDepartSigned;
              const isCompleted = isUnlocked && step2Time && step2Milo && step2Milo >= step1Milo && boothGPS;
              const borderTopColor = !isUnlocked ? '#cbd5e1' : (isCompleted ? '#10b981' : '#6366f1');
              const bgOpacity = !isUnlocked ? 0.6 : 1;
              const statusLabel = !isUnlocked ? 'Locked' : (isCompleted ? 'Arrived' : 'In Progress');
              
              return (
                <Card 
                  className="glass-panel h-full" 
                  style={{ 
                    borderTop: `6px solid ${borderTopColor}`,
                    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.02)',
                    opacity: bgOpacity,
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                  title={
                    <div className="flex justify-content-between align-items-center pb-2" style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <span className="text-base font-bold text-slate-800 flex align-items-center">
                        <div 
                          className="flex align-items-center justify-content-center border-circle font-bold"
                          style={{
                            width: '32px',
                            height: '32px',
                            backgroundColor: isCompleted ? '#ecfdf5' : (!isUnlocked ? '#f1f5f9' : '#e0e7ff'),
                            color: isCompleted ? '#10b981' : (!isUnlocked ? '#94a3b8' : '#6366f1'),
                            border: isCompleted ? '1.5px solid #a7f3d0' : (!isUnlocked ? '1.5px solid #cbd5e1' : '1.5px solid #c7d2fe'),
                            fontSize: '12px',
                            marginRight: '10px'
                          }}
                        >
                          <i className="pi pi-flag text-xs"></i>
                        </div>
                        2. Last Booth Arrival
                      </span>
                      <span 
                        className="text-10px font-extrabold px-2.5 py-1 border-round uppercase"
                        style={{ 
                          backgroundColor: isCompleted ? '#d1fae5' : (!isUnlocked ? '#f1f5f9' : '#e0e7ff'), 
                          color: isCompleted ? '#059669' : (!isUnlocked ? '#64748b' : '#4f46e5')
                        }}
                      >
                        {statusLabel}
                      </span>
                    </div>
                  }
                >
                  <div className="p-fluid flex flex-column gap-3 mt-1" style={{ pointerEvents: isUnlocked ? 'auto' : 'none' }}>
                    {/* Arrival Time */}
                    <div className="field flex flex-column gap-1.5">
                      <label className="text-xs font-bold text-slate-600 flex align-items-center">
                        <i className="pi pi-clock text-indigo-500 mr-1.5 text-xs"></i>
                        Arrival Time
                      </label>
                      <Calendar 
                        value={step2Time} 
                        onChange={(e) => setStep2Time(e.value)} 
                        showTime 
                        hourFormat="12" 
                        placeholder="Select Time" 
                        className="p-inputtext-sm font-semibold w-full"
                        style={{ height: '40px', borderRadius: '8px' }}
                      />
                    </div>

                    {/* Place Name */}
                    <div className="field flex flex-column gap-1.5">
                      <label className="text-xs font-bold text-slate-600 flex align-items-center">
                        <i className="pi pi-building text-indigo-500 mr-1.5 text-xs"></i>
                        Place Name
                      </label>
                      <div className="flex gap-2 align-items-center">
                        <InputText 
                          value={placeName} 
                          onChange={(e) => setPlaceName(e.target.value)} 
                          placeholder="E.g. Booth 101" 
                          className="p-inputtext-sm font-semibold flex-1"
                          style={{ height: '40px', borderRadius: '8px' }}
                        />
                        <Button 
                          type="button" 
                          icon={isCapturingGPS2 ? "pi pi-spin pi-spinner" : (boothGPS ? "pi pi-check" : "pi pi-globe")} 
                          className={boothGPS ? "p-button-success font-bold" : "p-button-outlined p-button-warning font-bold"} 
                          onClick={() => captureGPS(2, setBoothGPS, 'Polling Booth', setIsCapturingGPS2)} 
                          disabled={isCapturingGPS2}
                          style={{ height: '40px', width: '40px', borderRadius: '8px', padding: 0 }}
                          tooltip={boothGPS ? "GPS Locked" : "Capture GPS"}
                        />
                      </div>
                      {boothGPS && (
                        <div className="mt-1 flex align-items-center">
                          <span 
                            className="flex align-items-center gap-1.5 px-2.5 py-1 border-round text-10px font-bold"
                            style={{
                              backgroundColor: '#fef2f2',
                              color: '#dc2626',
                              border: '1px solid #fee2e2',
                              fontFamily: 'monospace',
                              borderRadius: '6px'
                            }}
                          >
                            <span className="gps-pulse-dot bg-red-600" style={{ width: '6px', height: '6px' }}></span>
                            GPS LOCK: {boothGPS}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Milometer Reading */}
                    <div className="field flex flex-column gap-1.5">
                      <label className="text-xs font-bold text-slate-600 flex align-items-center">
                        <i className="pi pi-gauge text-indigo-500 mr-1.5 text-xs"></i>
                        Milometer Reading
                      </label>
                      <div className="flex gap-2 align-items-center">
                        <InputNumber 
                          value={step2Milo} 
                          onValueChange={(e) => setStep2Milo(e.value)} 
                          placeholder="Reading" 
                          suffix=" km"
                          className="p-inputtext-sm font-semibold flex-1"
                          style={{ height: '40px', borderRadius: '8px' }}
                        />
                        <Button 
                          type="button" 
                          icon={step2Photo ? "pi pi-check-circle" : "pi pi-camera"} 
                          className={step2Photo ? "p-button-success font-bold" : "p-button-outlined p-button-secondary font-bold"} 
                          onClick={() => capturePhoto(setStep2Photo, 'Milometer Photo')} 
                          style={{ height: '40px', width: '40px', borderRadius: '8px', padding: 0 }}
                          tooltip={step2Photo ? "Photo OK" : "Capture Photo"}
                        />
                      </div>
                    </div>

                    {/* Distance Covered */}
                    <div className="field flex flex-column gap-1.5 justify-content-center">
                      <label className="text-xs font-bold text-slate-600 flex align-items-center">
                        <i className="pi pi-map text-indigo-500 mr-1.5 text-xs"></i>
                        Distance Covered
                      </label>
                      <div className="flex align-items-center w-full" style={{ height: '40px' }}>
                        {step2Milo && step1Milo && step2Milo >= step1Milo ? (
                          <span 
                            className="font-extrabold text-xs px-3 py-1.5 border-round-lg flex align-items-center gap-1.5 animate-fade-in w-full justify-content-center"
                            style={{ backgroundColor: '#dcfce7', color: '#15803d', border: '1px solid #bbf7d0' }}
                          >
                            <i className="pi pi-map text-xs"></i>
                            {step2Milo - step1Milo} km Covered
                          </span>
                        ) : (
                          <span 
                            className="text-xs font-semibold px-3 py-1.5 border-round-lg text-slate-500 bg-slate-100 w-full text-center"
                            style={{ border: '1px solid #cbd5e1' }}
                          >
                            {step2Milo && step2Milo < step1Milo ? "Error: Must exceed start value" : "Waiting for Milometer reading..."}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })()}
          </div>

          {/* Card 3: Return Leaving */}
          <div style={{ width: '380px', flexShrink: 0 }}>
            {(() => {
              const isUnlocked = isDepartSigned && step2Time && step2Milo && step2Milo >= step1Milo && boothGPS;
              const isCompleted = isUnlocked && step3Time && step3Milo && (!step2Milo || step3Milo >= step2Milo);
              const borderTopColor = !isUnlocked ? '#cbd5e1' : (isCompleted ? '#10b981' : '#6366f1');
              const bgOpacity = !isUnlocked ? 0.6 : 1;
              const statusLabel = !isUnlocked ? 'Locked' : (isCompleted ? 'Departed' : 'In Progress');

              return (
                <Card 
                  className="glass-panel h-full" 
                  style={{ 
                    borderTop: `6px solid ${borderTopColor}`,
                    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.02)',
                    opacity: bgOpacity,
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                  title={
                    <div className="flex justify-content-between align-items-center pb-2" style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <span className="text-base font-bold text-slate-800 flex align-items-center">
                        <div 
                          className="flex align-items-center justify-content-center border-circle font-bold"
                          style={{
                            width: '32px',
                            height: '32px',
                            backgroundColor: isCompleted ? '#ecfdf5' : (!isUnlocked ? '#f1f5f9' : '#e0e7ff'),
                            color: isCompleted ? '#10b981' : (!isUnlocked ? '#94a3b8' : '#6366f1'),
                            border: isCompleted ? '1.5px solid #a7f3d0' : (!isUnlocked ? '1.5px solid #cbd5e1' : '1.5px solid #c7d2fe'),
                            fontSize: '12px',
                            marginRight: '10px'
                          }}
                        >
                          <i className="pi pi-sign-out text-xs"></i>
                        </div>
                        3. Return Leaving
                      </span>
                      <span 
                        className="text-10px font-extrabold px-2.5 py-1 border-round uppercase"
                        style={{ 
                          backgroundColor: isCompleted ? '#d1fae5' : (!isUnlocked ? '#f1f5f9' : '#e0e7ff'), 
                          color: isCompleted ? '#059669' : (!isUnlocked ? '#64748b' : '#4f46e5')
                        }}
                      >
                        {statusLabel}
                      </span>
                    </div>
                  }
                >
                  <div className="p-fluid flex flex-column gap-3 mt-1" style={{ pointerEvents: isUnlocked ? 'auto' : 'none' }}>
                    {/* Leaving Time */}
                    <div className="field flex flex-column gap-1.5">
                      <label className="text-xs font-bold text-slate-600 flex align-items-center">
                        <i className="pi pi-clock text-indigo-500 mr-1.5 text-xs"></i>
                        Date & Time of Leaving
                      </label>
                      <Calendar 
                        value={step3Time} 
                        onChange={(e) => setStep3Time(e.value)} 
                        showTime 
                        hourFormat="12" 
                        placeholder="Select Time" 
                        className="p-inputtext-sm font-semibold w-full"
                        style={{ height: '40px', borderRadius: '8px' }}
                      />
                    </div>

                    {/* Milometer Reading */}
                    <div className="field flex flex-column gap-1.5">
                      <label className="text-xs font-bold text-slate-600 flex align-items-center">
                        <i className="pi pi-gauge text-indigo-500 mr-1.5 text-xs"></i>
                        Milometer Reading
                      </label>
                      <InputNumber 
                        value={step3Milo} 
                        onValueChange={(e) => setStep3Milo(e.value)} 
                        placeholder="Enter Reading" 
                        suffix=" km"
                        className="p-inputtext-sm font-semibold w-full"
                        style={{ height: '40px', borderRadius: '8px' }}
                      />
                    </div>
                  </div>
                </Card>
              );
            })()}
          </div>

          {/* Card 4: Vitran Return */}
          <div style={{ width: '380px', flexShrink: 0 }}>
            {(() => {
              const isUnlocked = isDepartSigned && step2Time && step2Milo && step2Milo >= step1Milo && boothGPS && step3Time && step3Milo && (!step2Milo || step3Milo >= step2Milo);
              const isCompleted = isUnlocked && isLogClosed;
              const borderTopColor = !isUnlocked ? '#cbd5e1' : (isCompleted ? '#10b981' : '#6366f1');
              const bgOpacity = !isUnlocked ? 0.6 : 1;
              const statusLabel = !isUnlocked ? 'Locked' : (isCompleted ? 'Returned' : 'In Progress');

              return (
                <Card 
                  className="glass-panel h-full" 
                  style={{ 
                    borderTop: `6px solid ${borderTopColor}`,
                    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.02)',
                    opacity: bgOpacity,
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                  title={
                    <div className="flex justify-content-between align-items-center pb-2" style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <span className="text-base font-bold text-slate-800 flex align-items-center">
                        <div 
                          className="flex align-items-center justify-content-center border-circle font-bold"
                          style={{
                            width: '32px',
                            height: '32px',
                            backgroundColor: isCompleted ? '#ecfdf5' : (!isUnlocked ? '#f1f5f9' : '#e0e7ff'),
                            color: isCompleted ? '#10b981' : (!isUnlocked ? '#94a3b8' : '#6366f1'),
                            border: isCompleted ? '1.5px solid #a7f3d0' : (!isUnlocked ? '1.5px solid #cbd5e1' : '1.5px solid #c7d2fe'),
                            fontSize: '12px',
                            marginRight: '10px'
                          }}
                        >
                          <i className="pi pi-check-circle text-xs"></i>
                        </div>
                        4. Vitran Return
                      </span>
                      <span 
                        className="text-10px font-extrabold px-2.5 py-1 border-round uppercase"
                        style={{ 
                          backgroundColor: isCompleted ? '#d1fae5' : (!isUnlocked ? '#f1f5f9' : '#e0e7ff'), 
                          color: isCompleted ? '#059669' : (!isUnlocked ? '#64748b' : '#4f46e5')
                        }}
                      >
                        {statusLabel}
                      </span>
                    </div>
                  }
                >
                  <div className="p-fluid flex flex-column gap-3 mt-1" style={{ pointerEvents: isUnlocked ? 'auto' : 'none' }}>
                    {/* Place Name */}
                    <div className="field flex flex-column gap-1.5">
                      <label className="text-xs font-bold text-slate-600 flex align-items-center">
                        <i className="pi pi-home text-indigo-500 mr-1.5 text-xs"></i>
                        Place Name
                      </label>
                      <div className="flex gap-2 align-items-center">
                        <InputText 
                          value={startPoint} 
                          readOnly 
                          className="p-inputtext-sm font-semibold bg-slate-100/50 text-slate-500 cursor-not-allowed flex-1"
                          style={{ height: '40px', borderRadius: '8px' }}
                        />
                        <Button 
                          type="button" 
                          icon={isCapturingGPS4 ? "pi pi-spin pi-spinner" : (returnGPS ? "pi pi-check" : "pi pi-globe")} 
                          className={returnGPS ? "p-button-success font-bold" : "p-button-outlined p-button-warning font-bold"} 
                          onClick={() => captureGPS(4, setReturnGPS, 'Return Destination', setIsCapturingGPS4)} 
                          disabled={isCapturingGPS4}
                          style={{ height: '40px', width: '40px', borderRadius: '8px', padding: 0 }}
                          tooltip={returnGPS ? "GPS Locked" : "Capture GPS"}
                        />
                      </div>
                      {returnGPS && (
                        <div className="mt-1 flex align-items-center">
                          <span 
                            className="flex align-items-center gap-1.5 px-2.5 py-1 border-round text-10px font-bold"
                            style={{
                              backgroundColor: '#fef2f2',
                              color: '#dc2626',
                              border: '1px solid #fee2e2',
                              fontFamily: 'monospace',
                              borderRadius: '6px'
                            }}
                          >
                            <span className="gps-pulse-dot bg-red-600" style={{ width: '6px', height: '6px' }}></span>
                            GPS LOCK: {returnGPS}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Arrival Time */}
                    <div className="field flex flex-column gap-1.5">
                      <label className="text-xs font-bold text-slate-600 flex align-items-center">
                        <i className="pi pi-clock text-indigo-500 mr-1.5 text-xs"></i>
                        Arrival Time
                      </label>
                      <Calendar 
                        value={step4Time} 
                        onChange={(e) => setStep4Time(e.value)} 
                        showTime 
                        hourFormat="12" 
                        placeholder="Select Time" 
                        className="p-inputtext-sm font-semibold w-full"
                        style={{ height: '40px', borderRadius: '8px' }}
                      />
                    </div>

                    {/* Milometer Reading */}
                    <div className="field flex flex-column gap-1.5">
                      <label className="text-xs font-bold text-slate-600 flex align-items-center">
                        <i className="pi pi-gauge text-indigo-500 mr-1.5 text-xs"></i>
                        Milometer Reading
                      </label>
                      <InputNumber 
                        value={step4Milo} 
                        onValueChange={(e) => setStep4Milo(e.value)} 
                        placeholder="Enter Reading" 
                        suffix=" km"
                        className="p-inputtext-sm font-semibold w-full"
                        style={{ height: '40px', borderRadius: '8px' }}
                      />
                    </div>

                    {/* Return Distance Covered */}
                    <div className="field flex flex-column gap-1.5 justify-content-center">
                      <label className="text-xs font-bold text-slate-600 flex align-items-center">
                        <i className="pi pi-map text-indigo-500 mr-1.5 text-xs"></i>
                        Return Distance Covered
                      </label>
                      <div className="flex align-items-center w-full" style={{ height: '40px' }}>
                        {step4Milo && step3Milo && step4Milo >= step3Milo ? (
                          <span 
                            className="font-extrabold text-xs px-3 py-1.5 border-round-lg flex align-items-center gap-1.5 animate-fade-in w-full justify-content-center"
                            style={{ backgroundColor: '#dcfce7', color: '#15803d', border: '1px solid #bbf7d0' }}
                          >
                            <i className="pi pi-map text-xs"></i>
                            {step4Milo - step3Milo} km Covered
                          </span>
                        ) : (
                          <span 
                            className="text-xs font-semibold px-3 py-1.5 border-round-lg text-slate-500 bg-slate-100 w-full text-center"
                            style={{ border: '1px solid #cbd5e1' }}
                          >
                            {step4Milo && step4Milo < step3Milo ? "Error: Must exceed return departure" : "Waiting for reading..."}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Close Log Action */}
                    <div className="mt-2 pt-2 border-top-1 border-slate-100" style={{ borderTop: '1px solid #f1f5f9' }}>
                      {isLogClosed ? (
                        <div 
                          className="flex align-items-center justify-content-center gap-1.5 bg-green-50 text-green-700 font-extrabold text-xs border-1 border-green-200 border-round-lg w-full"
                          style={{ height: '40px' }}
                        >
                          <i className="pi pi-check-circle"></i>
                          Transit Log Closed
                        </div>
                      ) : (
                        <Button 
                          type="button" 
                          label="Final e-Sign & Close Log" 
                          icon="pi pi-check-circle" 
                          className="p-button-success font-bold w-full animate-pulse" 
                          onClick={handleFinalSign} 
                          disabled={!step4Time || !step4Milo || (step4Milo && step4Milo < step3Milo) || !returnGPS}
                          style={{ height: '40px', borderRadius: '8px', background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', border: 'none' }}
                        />
                      )}
                    </div>
                  </div>
                </Card>
              );
            })()}
          </div>
        </div>
      </div>

      {/* 3. Official Report Card Dialog Modal Preview */}
      <Dialog 
        header="रिपोर्ट पूर्वावलोकन (Report Preview)" 
        visible={showReportDialog} 
        style={{ width: '85vw', maxWidth: '900px' }} 
        modal 
        onHide={() => setShowReportDialog(false)}
        footer={
          <div className="flex justify-content-end gap-2">
            <Button label="बंद करें" icon="pi pi-times" className="p-button-text p-button-secondary" onClick={() => setShowReportDialog(false)} />
            <Button label="प्रिंट करें (Print)" icon="pi pi-print" className="p-button-indigo font-bold" onClick={handlePrintReport} />
          </div>
        }
      >
        <div 
          id="transit-report-card-preview"
          style={{
            backgroundColor: '#ffffff',
            color: '#000000',
            fontFamily: "'Noto Sans Devanagari', 'Outfit', sans-serif",
            padding: '24px',
            border: '2px solid #000000',
            borderRadius: '0px',
            margin: '10px 0',
            fontSize: '11px',
            lineHeight: '1.6'
          }}
        >
          {/* Header Title */}
          <div 
            style={{ 
              textAlign: 'center', 
              fontSize: '18px', 
              fontWeight: 'bold', 
              marginBottom: '20px', 
              borderBottom: '2px double #000000', 
              paddingBottom: '8px' 
            }}
          >
            वाहन के आवागमन का हिसाब पत्रक (लॉग कार्ड)
          </div>

          {/* Profile fields layout in two columns */}
          <div className="grid m-0 p-0 mb-4" style={{ rowGap: '8px' }}>
            {/* Left column */}
            <div className="col-12 md:col-6 p-0 pr-2">
              <div className="flex align-items-end mb-2">
                <span style={{ fontWeight: 'bold', whiteSpace: 'nowrap', marginRight: '6px' }}>ड्राइवर का नाम:</span>
                <span style={{ borderBottom: '1px dashed #000000', flexGrow: 1, paddingLeft: '5px', fontWeight: 'normal', minHeight: '18px' }}>
                  {driverName || 'Kamlesh Solanki'}
                </span>
              </div>
              <div className="flex align-items-end mb-2">
                <span style={{ fontWeight: 'bold', whiteSpace: 'nowrap', marginRight: '6px' }}>वाहन नंबर:</span>
                <span style={{ borderBottom: '1px dashed #000000', flexGrow: 1, paddingLeft: '5px', fontWeight: 'normal', minHeight: '18px' }}>
                  {vehicleNo || 'MP04-CE-1025'}
                </span>
              </div>
              <div className="flex align-items-end mb-2">
                <span style={{ fontWeight: 'bold', whiteSpace: 'nowrap', marginRight: '6px' }}>ड्यूटी पर रिपोर्ट करने का समय व तारीख:</span>
                <span style={{ borderBottom: '1px dashed #000000', flexGrow: 1, paddingLeft: '5px', fontWeight: 'normal', minHeight: '18px' }}>
                  {reportingTime ? new Date(reportingTime).toLocaleDateString('en-GB') + ' ' + new Date(reportingTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '........................'}
                </span>
              </div>
              <div className="flex align-items-end mb-2">
                <span style={{ fontWeight: 'bold', whiteSpace: 'nowrap', marginRight: '6px' }}>ड्यूटी से छूटने का समय व तारीख:</span>
                <span style={{ borderBottom: '1px dashed #000000', flexGrow: 1, paddingLeft: '5px', fontWeight: 'normal', minHeight: '18px' }}>
                  {step4Time ? new Date(step4Time).toLocaleDateString('en-GB') + ' ' + new Date(step4Time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '........................'}
                </span>
              </div>
              <div className="flex align-items-end mb-2">
                <span style={{ fontWeight: 'bold', whiteSpace: 'nowrap', marginRight: '6px' }}>उपयोगकर्ता अधिकारी का नाम:</span>
                <span style={{ borderBottom: '1px dashed #000000', flexGrow: 1, paddingLeft: '5px', fontWeight: 'normal', minHeight: '18px' }}>
                  Shri S. K. Dwivedi
                </span>
              </div>
            </div>

            {/* Right column */}
            <div className="col-12 md:col-6 p-0 pl-2">
              <div className="flex align-items-end mb-2">
                <span style={{ fontWeight: 'bold', whiteSpace: 'nowrap', marginRight: '6px' }}>वाहन मालिक/विभाग का नाम:</span>
                <span style={{ borderBottom: '1px dashed #000000', flexGrow: 1, paddingLeft: '5px', fontWeight: 'normal', minHeight: '18px' }}>
                  {ownerName || 'PWD (Public Works Dept)'}
                </span>
              </div>
              <div className="flex align-items-end mb-2">
                <span style={{ fontWeight: 'bold', whiteSpace: 'nowrap', marginRight: '6px' }}>वाहन की किस्म:</span>
                <span style={{ borderBottom: '1px dashed #000000', flexGrow: 1, paddingLeft: '5px', fontWeight: 'normal', minHeight: '18px' }}>
                  {vehicleType || 'Loading van'}
                </span>
              </div>
              <div className="flex align-items-end mb-2">
                <span style={{ fontWeight: 'bold', whiteSpace: 'nowrap', marginRight: '6px' }}>डीजल/पेट्रोल की मात्रा:</span>
                <span style={{ borderBottom: '1px dashed #000000', flexGrow: 1, paddingLeft: '5px', fontWeight: 'normal', minHeight: '18px' }}>
                  {fuelAmount ? `${fuelAmount} L` : '........................'}
                </span>
              </div>
              <div className="flex align-items-end mb-2">
                <span style={{ fontWeight: 'bold', whiteSpace: 'nowrap', marginRight: '6px' }}>माईलोमीटर रीडिंग (On Reporting):</span>
                <span style={{ borderBottom: '1px dashed #000000', flexGrow: 1, paddingLeft: '5px', fontWeight: 'normal', minHeight: '18px' }}>
                  {step1Milo ? `${step1Milo} km` : '........................'}
                </span>
              </div>
              <div className="flex align-items-end mb-2">
                <span style={{ fontWeight: 'bold', whiteSpace: 'nowrap', marginRight: '6px' }}>माईलोमीटर रीडिंग (On Releasing):</span>
                <span style={{ borderBottom: '1px dashed #000000', flexGrow: 1, paddingLeft: '5px', fontWeight: 'normal', minHeight: '18px' }}>
                  {step4Milo ? `${step4Milo} km` : '........................'}
                </span>
              </div>
              <div className="flex align-items-end mb-2">
                <span style={{ fontWeight: 'bold', whiteSpace: 'nowrap', marginRight: '6px' }}>पदनाम:</span>
                <span style={{ borderBottom: '1px dashed #000000', flexGrow: 1, paddingLeft: '5px', fontWeight: 'normal', minHeight: '18px' }}>
                  Presiding Officer (PO-1)
                </span>
              </div>
            </div>
          </div>

          {/* Table */}
          <div style={{ overflowX: 'auto', marginBottom: '25px' }}>
            <table 
              style={{ 
                width: '100%', 
                borderCollapse: 'collapse', 
                textAlign: 'center',
                fontSize: '9px'
              }}
            >
              <thead>
                <tr style={{ backgroundColor: '#f2f2f2' }}>
                  <th rowspan="2" style={{ border: '1px solid #000000', padding: '6px 4px' }}>तारीख</th>
                  <th colspan="2" style={{ border: '1px solid #000000', padding: '6px 4px' }}>समय</th>
                  <th colspan="2" style={{ border: '1px solid #000000', padding: '6px 4px' }}>माईलोमीटर रीडिंग</th>
                  <th rowspan="2" style={{ border: '1px solid #000000', padding: '6px 4px' }}>कितने किलोमीटर यात्रा की</th>
                  <th colspan="2" style={{ border: '1px solid #000000', padding: '6px 4px' }}>वे स्थान जहाँ गए</th>
                  <th rowspan="2" style={{ border: '1px solid #000000', padding: '6px 4px' }}>यात्रा का प्रयोजन</th>
                  <th rowspan="2" style={{ border: '1px solid #000000', padding: '6px 4px' }}>पेट्रोल / डीजल, या मोबिल ऑयल जो लिया</th>
                  <th rowspan="2" style={{ border: '1px solid #000000', padding: '6px 4px' }}>उपयोगकर्ता अधिकारी के हस्ताक्षर</th>
                </tr>
                <tr style={{ backgroundColor: '#f2f2f2' }}>
                  <th style={{ border: '1px solid #000000', padding: '6px 4px' }}>बजे से</th>
                  <th style={{ border: '1px solid #000000', padding: '6px 4px' }}>बजे तक</th>
                  <th style={{ border: '1px solid #000000', padding: '6px 4px' }}>प्रस्थान के समय</th>
                  <th style={{ border: '1px solid #000000', padding: '6px 4px' }}>वापसी के समय</th>
                  <th style={{ border: '1px solid #000000', padding: '6px 4px' }}>कहाँ से</th>
                  <th style={{ border: '1px solid #000000', padding: '6px 4px' }}>कहाँ तक</th>
                </tr>
                <tr style={{ backgroundColor: '#eaeaea', fontWeight: 'bold' }}>
                  <td style={{ border: '1px solid #000000', padding: '3px' }}>1</td>
                  <td style={{ border: '1px solid #000000', padding: '3px' }}>2</td>
                  <td style={{ border: '1px solid #000000', padding: '3px' }}>3</td>
                  <td style={{ border: '1px solid #000000', padding: '3px' }}>4</td>
                  <td style={{ border: '1px solid #000000', padding: '3px' }}>5</td>
                  <td style={{ border: '1px solid #000000', padding: '3px' }}>6</td>
                  <td style={{ border: '1px solid #000000', padding: '3px' }}>7</td>
                  <td style={{ border: '1px solid #000000', padding: '3px' }}>8</td>
                  <td style={{ border: '1px solid #000000', padding: '3px' }}>9</td>
                  <td style={{ border: '1px solid #000000', padding: '3px' }}>10</td>
                  <td style={{ border: '1px solid #000000', padding: '3px' }}>11</td>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>
                    {step1Time ? new Date(step1Time).toLocaleDateString('en-GB') : '................'}
                  </td>
                  <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>
                    {step1Time ? new Date(step1Time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '................'}
                  </td>
                  <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>
                    {step2Time ? new Date(step2Time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '................'}
                  </td>
                  <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>
                    {step1Milo ? step1Milo : '................'}
                  </td>
                  <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>
                    {step2Milo ? step2Milo : '................'}
                  </td>
                  <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>
                    {step2Milo && step1Milo && step2Milo >= step1Milo ? (step2Milo - step1Milo) : '................'}
                  </td>
                  <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>
                    {startPoint ? startPoint.split(' - ')[0] : '................'}
                  </td>
                  <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>
                    {placeName ? placeName.split(' - ')[0] : '................'}
                  </td>
                  <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>
                    Polling Party
                  </td>
                  <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>
                    {fuelAmount ? `${fuelAmount} L` : '................'}
                  </td>
                  <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>
                    {isDepartSigned ? 'e-Signed' : '................'}
                  </td>
                </tr>

                <tr>
                  <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>
                    {step3Time ? new Date(step3Time).toLocaleDateString('en-GB') : '................'}
                  </td>
                  <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>
                    {step3Time ? new Date(step3Time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '................'}
                  </td>
                  <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>
                    {step4Time ? new Date(step4Time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '................'}
                  </td>
                  <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>
                    {step3Milo ? step3Milo : '................'}
                  </td>
                  <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>
                    {step4Milo ? step4Milo : '................'}
                  </td>
                  <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>
                    {step4Milo && step3Milo && step4Milo >= step3Milo ? (step4Milo - step3Milo) : '................'}
                  </td>
                  <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>
                    {placeName ? placeName.split(' - ')[0] : '................'}
                  </td>
                  <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>
                    {startPoint ? startPoint.split(' - ')[0] : '................'}
                  </td>
                  <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>
                    {step3Time ? 'Poll Party Return' : '................'}
                  </td>
                  <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>
                    ................
                  </td>
                  <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>
                    {isReturnSigned ? 'e-Signed' : '................'}
                  </td>
                </tr>

                {[...Array(8)].map((_, idx) => (
                  <tr key={idx}>
                    <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>................</td>
                    <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>................</td>
                    <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>................</td>
                    <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>................</td>
                    <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>................</td>
                    <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>................</td>
                    <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>................</td>
                    <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>................</td>
                    <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>................</td>
                    <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>................</td>
                    <td style={{ border: '1px solid #000000', padding: '5px 3px' }}>................</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Signature Blocks */}
          <div className="flex justify-content-between align-items-center mt-5" style={{ padding: '0 15px' }}>
            <div style={{ textAlign: 'center', width: '180px' }}>
              <div style={{ borderTop: '1px solid #000000', marginBottom: '4px' }}></div>
              <span style={{ fontWeight: 'bold' }}>वाहन चालक के हस्ताक्षर</span>
            </div>
            <div style={{ textAlign: 'center', width: '180px' }}>
              <div style={{ borderTop: '1px solid #000000', marginBottom: '4px' }}></div>
              <span style={{ fontWeight: 'bold' }}>उपयोगकर्ता के हस्ताक्षर</span>
            </div>
          </div>
        </div>
      </Dialog>
    </div>
  );
}

/* ----------------------------------------------------
   5. VEHICLE RELEASE SCREEN
---------------------------------------------------- */
export function VehicleRelease() {
  const toast = useRef(null);

  const getReleaseVehicleIcon = (type) => {
    const t = type ? type.toLowerCase() : '';
    if (t.includes('bus')) return 'pi-truck';
    if (t.includes('car')) return 'pi-car';
    if (t.includes('loading')) return 'pi-shopping-bag';
    return 'pi-car';
  };
  const [vehicleNo, setVehicleNo] = useState('MP04-CE-1025');
  const [owner, setOwner] = useState('PWD (Public Works Dept)');
  const [vType, setVType] = useState('Loading van');
  const [routeInfo, setRouteInfo] = useState('Route 1 (Vitran Kendra to Phanda)');
  const [sectorInfo, setSectorInfo] = useState('Sector-01 (Sarangpur)');
  const [blockInfo, setBlockInfo] = useState('Sarangpur');
  const [distance, setDistance] = useState(145);
  const [days, setDays] = useState(3);
  const [fuelFilled, setFuelFilled] = useState(45);

  const [reportDate, setReportDate] = useState(new Date('2026-05-27T08:30:00'));
  const [reportMilo, setReportMilo] = useState(12450);
  const [releaseDate, setReleaseDate] = useState(new Date('2026-05-30T13:30:00'));
  const [releaseMilo, setReleaseMilo] = useState(12595);
  const [releaseFuel, setReleaseFuel] = useState(45);
  const [isReleased, setIsReleased] = useState(false);
  const [showReleaseReport, setShowReleaseReport] = useState(false);

  // Returning Officer block-level state and data
  const [selectedRoBlock, setSelectedRoBlock] = useState('Sarangpur');

  const roBlockData = {
    'Sarangpur': [
      { sector: 'Sector-01', total: 15, returned: 12, released: 8 },
      { sector: 'Sector-02', total: 12, returned: 10, released: 6 },
      { sector: 'Sector-03', total: 10, returned: 8, released: 5 },
      { sector: 'Sector-04', total: 14, returned: 13, released: 9 }
    ],
    'Pachore': [
      { sector: 'Sector-01', total: 13, returned: 11, released: 7 },
      { sector: 'Sector-02', total: 11, returned: 9, released: 5 },
      { sector: 'Sector-03', total: 9, returned: 7, released: 4 },
      { sector: 'Sector-04', total: 12, returned: 10, released: 8 }
    ],
    'Shujalpur': [
      { sector: 'Sector-01', total: 16, returned: 14, released: 10 },
      { sector: 'Sector-02', total: 11, returned: 9, released: 6 },
      { sector: 'Sector-03', total: 13, returned: 11, released: 7 },
      { sector: 'Sector-04', total: 10, returned: 8, released: 5 }
    ],
    'Biaora': [
      { sector: 'Sector-01', total: 14, returned: 12, released: 9 },
      { sector: 'Sector-02', total: 10, returned: 8, released: 6 },
      { sector: 'Sector-03', total: 12, returned: 10, released: 7 },
      { sector: 'Sector-04', total: 11, returned: 9, released: 5 }
    ],
    'Narsinghgarh': [
      { sector: 'Sector-01', total: 18, returned: 15, released: 11 },
      { sector: 'Sector-02', total: 13, returned: 10, released: 7 },
      { sector: 'Sector-03', total: 11, returned: 9, released: 6 },
      { sector: 'Sector-04', total: 15, returned: 13, released: 9 }
    ],
    'Rajgarh': [
      { sector: 'Sector-01', total: 12, returned: 10, released: 7 },
      { sector: 'Sector-02', total: 14, returned: 12, released: 8 },
      { sector: 'Sector-03', total: 10, returned: 8, released: 4 },
      { sector: 'Sector-04', total: 13, returned: 11, released: 8 }
    ],
    'Khujner': [
      { sector: 'Sector-01', total: 9, returned: 7, released: 5 },
      { sector: 'Sector-02', total: 11, returned: 9, released: 6 },
      { sector: 'Sector-03', total: 10, returned: 8, released: 5 },
      { sector: 'Sector-04', total: 8, returned: 6, released: 4 }
    ],
    'Jhiranya': [
      { sector: 'Sector-01', total: 10, returned: 8, released: 6 },
      { sector: 'Sector-02', total: 12, returned: 10, released: 7 },
      { sector: 'Sector-03', total: 11, returned: 9, released: 5 },
      { sector: 'Sector-04', total: 9, returned: 7, released: 4 }
    ]
  };

  // Options for block dropdown
  const blocks = Object.keys(roBlockData).map(b => ({ label: b, value: b }));

  // Compute aggregated metrics for the selected block
  const allSectors = roBlockData[selectedRoBlock] || [];
  const [selectedSector, setSelectedSector] = useState(null); // null = show all

  const activeSectors = selectedSector
    ? allSectors.filter(s => s.sector === selectedSector)
    : allSectors;
  const roTotalFleet = activeSectors.reduce((sum, s) => sum + s.total, 0);
  const roTotalReturned = activeSectors.reduce((sum, s) => sum + s.returned, 0);
  const roTotalReleased = activeSectors.reduce((sum, s) => sum + s.released, 0);
  const roPendingRelease = roTotalReturned - roTotalReleased;



  const releaseVehicleLookup = {
    'MP04-CE-1025': {
      owner: 'PWD (Public Works Dept)',
      type: 'Loading van',
      route: 'Route 1 (Vitran Kendra to Phanda)',
      sector: 'Sector-01 (Sarangpur)',
      block: 'Sarangpur',
      distance: 145,
      days: 3,
      fuelFilled: 45,
      reportDate: new Date('2026-05-27T08:30:00'),
      reportMilo: 12450,
      releaseDate: new Date('2026-05-30T13:30:00'),
      releaseMilo: 12595
    },
    'MP04-AA-1111': {
      owner: 'Ramesh Chandra (Private)',
      type: 'Car',
      route: 'Route 2 (Vitran Kendra to Phanda Crossing)',
      sector: 'Sector-01 (Sarangpur)',
      block: 'Sarangpur',
      distance: 98,
      days: 2,
      fuelFilled: 30,
      reportDate: new Date('2026-05-28T09:00:00'),
      reportMilo: 34120,
      releaseDate: new Date('2026-05-30T11:00:00'),
      releaseMilo: 34218
    },
    'MP04-BB-2222': {
      owner: 'Verma Travels Agency',
      type: 'Bus',
      route: 'Route 3 (Vitran Kendra to Barkhera)',
      sector: 'Sector-02 (Pachore)',
      block: 'Pachore',
      distance: 220,
      days: 4,
      fuelFilled: 90,
      reportDate: new Date('2026-05-26T07:00:00'),
      reportMilo: 89450,
      releaseDate: new Date('2026-05-30T12:00:00'),
      releaseMilo: 89670
    },
    'MP04-CC-3333': {
      owner: 'Sita Ram Logistics',
      type: 'Loading van',
      route: 'Route 1 (Vitran Kendra to Barkhera)',
      sector: 'Sector-01 (Sarangpur)',
      block: 'Sarangpur',
      distance: 120,
      days: 3,
      fuelFilled: 45,
      reportDate: new Date('2026-05-27T08:00:00'),
      reportMilo: 54100,
      releaseDate: new Date('2026-05-30T10:00:00'),
      releaseMilo: 54220
    },
    'MP09-XY-9999': {
      owner: 'Anil Kumar Jain',
      type: 'Car',
      route: 'Route 4 (Vitran Kendra to Kolar)',
      sector: 'Sector-03 (Narsinghgarh)',
      block: 'Narsinghgarh',
      distance: 160,
      days: 3,
      fuelFilled: 35,
      reportDate: new Date('2026-05-27T08:30:00'),
      reportMilo: 21350,
      releaseDate: new Date('2026-05-30T13:00:00'),
      releaseMilo: 21510
    },
    'MP09-ZZ-8888': {
      owner: 'Dhar Transport Services',
      type: 'Bus',
      route: 'Route 2 (Vitran Kendra to Talab Chowk)',
      sector: 'Sector-02 (Pachore)',
      block: 'Pachore',
      distance: 280,
      days: 4,
      fuelFilled: 110,
      reportDate: new Date('2026-05-26T07:30:00'),
      reportMilo: 67120,
      releaseDate: new Date('2026-05-30T12:30:00'),
      releaseMilo: 67400
    },
    'MP09-AB-1234': {
      owner: 'Panchayat Supply Corp',
      type: 'Loading van',
      route: 'Route 3 (Vitran Kendra to Phanda)',
      sector: 'Sector-01 (Sarangpur)',
      block: 'Sarangpur',
      distance: 115,
      days: 3,
      fuelFilled: 40,
      reportDate: new Date('2026-05-27T08:30:00'),
      reportMilo: 14500,
      releaseDate: new Date('2026-05-30T13:30:00'),
      releaseMilo: 14615
    }
  };

  const handleVehicleNoChange = (val) => {
    setVehicleNo(val);
    const normalizedInput = val.replace(/[\s-]/g, '').toUpperCase();
    const lookupKey = Object.keys(releaseVehicleLookup).find(key => {
      return key.replace(/[\s-]/g, '').toUpperCase() === normalizedInput;
    });

    if (lookupKey) {
      const match = releaseVehicleLookup[lookupKey];
      setOwner(match.owner);
      setVType(match.type);
      setRouteInfo(match.route);
      setSectorInfo(match.sector);
      setBlockInfo(match.block);
      setDistance(match.distance);
      setDays(match.days);
      setFuelFilled(match.fuelFilled);
      setReportDate(match.reportDate);
      setReportMilo(match.reportMilo);
      setReleaseDate(match.releaseDate);
      setReleaseMilo(match.releaseMilo);
      setReleaseFuel(match.fuelFilled);
      toast.current.show({
        severity: 'info',
        summary: 'Vehicle Release Details Loaded',
        detail: `Plate resolved: ${lookupKey}. Owner: ${match.owner}, Type: ${match.type}`,
        life: 2500
      });
    } else {
      setOwner('Simulated Owner Name');
      setVType('Car');
      setRouteInfo('Route 5 (Simulated)');
      setSectorInfo('Sector-01');
      setBlockInfo('Sarangpur');
      setDistance(120);
      setDays(3);
      setFuelFilled(40);
      setReportDate(new Date('2026-05-27T08:00:00'));
      setReportMilo(10000);
      setReleaseDate(new Date());
      setReleaseMilo(10120);
      setReleaseFuel(35);
    }
  };

  const handleDscRelease = () => {
    if (!releaseDate) {
      toast.current.show({ severity: 'error', summary: 'Validation Failed', detail: 'Please select Date & Time of Release.', life: 3000 });
      return;
    }
    if (!releaseMilo || releaseMilo < reportMilo) {
      toast.current.show({ severity: 'error', summary: 'Validation Failed', detail: `Releasing Milometer must be at least ${reportMilo} km (Reporting value).`, life: 3000 });
      return;
    }
    if (releaseFuel === null || releaseFuel === undefined) {
      toast.current.show({ severity: 'error', summary: 'Validation Failed', detail: 'Please enter Fuel level at Release.', life: 3000 });
      return;
    }

    setIsReleased(true);
    toast.current.show({
      severity: 'success',
      summary: 'Vehicle Release Signed',
      detail: `Release order finalized under DSC verification for vehicle ${vehicleNo}.`,
      life: 5000
    });
  };

  const logCurrentTime = (setter) => {
    setter(new Date());
    toast.current.show({
      severity: 'info',
      summary: 'Timestamp Logged',
      detail: `Recorded Release Time: ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      life: 2000
    });
  };

  const handlePrintReleaseReport = () => {
    const printWindow = window.open('', '_blank', 'width=900,height=1100');
    if (!printWindow) {
      toast.current.show({
        severity: 'error',
        summary: 'Popup Blocked',
        detail: 'Please allow popups to print the release form.',
        life: 3000
      });
      return;
    }

    const formatDate = (date) => date ? new Date(date).toLocaleDateString('en-GB') : '................';
    const formatTime = (date) => date ? new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }) : '................';

    const documentContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>वाहन मुक्ति आदेश</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;700&family=Outfit:wght@400;700&display=swap');
          
          @page {
            size: A4 portrait;
            margin: 0.5in;
          }
          
          body {
            font-family: 'Noto Sans Devanagari', 'Outfit', sans-serif;
            color: #000;
            background-color: #fff;
            margin: 0;
            padding: 0;
            font-size: 13px;
            line-height: 2.2;
          }
          
          .print-card-wrapper {
            border: 2px solid #000;
            padding: 40px 30px;
            background: #fff;
            position: relative;
            box-sizing: border-box;
            min-height: 95%;
          }
          
          .card-header-title {
            text-align: center;
            font-size: 18px;
            font-weight: 700;
            margin-top: 0;
            margin-bottom: 8px;
          }

          .card-subheader-title {
            text-align: center;
            font-size: 16px;
            font-weight: 700;
            margin-bottom: 25px;
          }

          .detail-row {
            margin-bottom: 15px;
            font-size: 13px;
          }

          .line-separator {
            text-align: center;
            font-weight: 700;
            margin: 30px 0;
            font-size: 14px;
          }

          .indent-paragraph {
            text-indent: 40px;
            text-align: justify;
            margin-bottom: 20px;
          }

          .underline-val {
            text-decoration: underline;
            font-weight: 700;
            padding: 0 4px;
          }
          
          .footer-signature-container {
            display: flex;
            justify-content: space-between;
            margin-top: 80px;
            padding: 0 10px;
          }
          
          .signature-box {
            text-align: center;
            width: 200px;
          }
          
          .signature-line {
            border-top: 1px solid #000;
            margin-bottom: 5px;
            width: 100%;
          }
          
          .signature-label {
            font-weight: 700;
            font-size: 12px;
          }
          
          @media print {
            body {
              background-color: #fff;
            }
          }
        </style>
      </head>
      <body>
        <div class="print-card-wrapper">
          <div class="card-header-title">कार्यालय जिला निर्वाचन अधिकारी (स्थानीय निर्वाचन) जिला बैतूल.</div>
          <div class="card-subheader-title">::वाहन मुक्ति आदेश::</div>
          
          <div class="detail-row">
            <span style="font-weight: bold;">1- वाहन का नंबर तथा प्रकार :</span>
            <span class="underline-val">&nbsp;&nbsp;${vehicleNo} / ${vType}&nbsp;&nbsp;</span>
          </div>

          <div class="detail-row" style="margin-bottom: 30px;">
            <span style="font-weight: bold;">2- वाहन स्वामी/विभाग का नाम :</span>
            <span class="underline-val">&nbsp;&nbsp;${owner}&nbsp;&nbsp;</span>
          </div>

          <div class="line-separator">—:00:—</div>

          <p class="indent-paragraph">
            पंचायत निर्वाचन 2022 हेतु उपर दर्शाया गया वाहन जिला निर्वाचन अधिकारी बैतूल के आदेशानुसार अधिग्रहित किया गया था। 
            उक्त वाहन दिनांक <span class="underline-val">${formatDate(reportMilo ? reportDate : null)}</span> को 
            समय <span class="underline-val">${reportMilo ? formatTime(reportDate) : '................'}</span> बजे 
            माईलोमीटर रीडिंग <span class="underline-val">${reportMilo ? `${reportMilo} km` : '................'}</span> पर कार्यालय में प्राप्त हुआ।
          </p>

          <p class="indent-paragraph" style="margin-bottom: 60px;">
            उक्त वाहन दिनांक <span class="underline-val">${formatDate(releaseMilo ? releaseDate : null)}</span> को 
            समय <span class="underline-val">${releaseMilo ? formatTime(releaseDate) : '................'}</span> बजे 
            निर्वाचन कार्य से मुक्त किया गया। वाहन मुक्त करते समय वाहन की माईलोमीटर रीडिंग 
            <span class="underline-val">${releaseMilo ? `${releaseMilo} km` : '................'}</span> तथा 
            डीजल/पेट्रोल की मात्रा <span class="underline-val">${releaseFuel ? `${releaseFuel} L` : '................'}</span> थी।
          </p>
          
          <div class="footer-signature-container">
            <div class="signature-box">
              <div class="signature-line"></div>
              <div class="signature-label">(वाहन चालक के हस्ताक्षर)</div>
            </div>
            <div class="signature-box">
              <div class="signature-line"></div>
              <div class="signature-label">प्रभारी अधिकारी (यातायात)</div>
              <div class="signature-label" style="font-weight: normal; margin-top: 2px;">बैतूल</div>
            </div>
          </div>
        </div>
        
        <script>
          window.onload = function() {
            setTimeout(function() {
              window.print();
              window.close();
            }, 500);
          }
        </script>
      </body>
      </html>
    `;

    printWindow.document.open();
    printWindow.document.write(documentContent);
    printWindow.document.close();
  };

  const formatDate = (date) => date ? new Date(date).toLocaleDateString('en-GB') : '................';
  const formatTime = (date) => date ? new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }) : '................';

  return (
    <div className="grid animate-fade-in">
      <Toast ref={toast} />
      
      {/* Top Header Panel */}
      <div className="col-12 flex align-items-center justify-content-between mb-2 flex-wrap gap-2">
        <div>
          <h2 className="m-0 font-bold gradient-text text-3xl">Vehicle Release Clearance</h2>
          <p className="text-slate-500 m-0 mt-1 text-sm font-medium">Search for active transit vehicles to perform official releasing clearance and output release forms.</p>
        </div>
      </div>

      {/* Returning Officer Progress Console */}
      <div className="col-12 mb-3 animate-fade-in">
        <Card 
          className="glass-panel" 
          title={
            <div className="flex align-items-center justify-content-between flex-wrap gap-3 w-full">
              <div className="flex align-items-center gap-2">
                <i className="pi pi-chart-bar text-indigo-500 text-xl"></i>
                <span className="text-lg font-extrabold text-slate-700">Returning Officer Progress Console</span>
              </div>
              <div className="flex align-items-center gap-3">
                {/* Sector label + circular number buttons */}
                <span className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Sector</span>
                <div 
                  style={{ 
                    display: 'flex', 
                    gap: '8px', 
                    overflowX: 'auto', 
                    paddingBottom: '2px',
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none',
                    maxWidth: '480px'
                  }}
                >
                  {/* "All" button */}
                  <button
                    onClick={() => setSelectedSector(null)}
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      border: selectedSector === null ? '2px solid #6366f1' : '1.5px solid #cbd5e1',
                      background: selectedSector === null ? '#6366f1' : '#f8fafc',
                      color: selectedSector === null ? '#fff' : '#64748b',
                      fontWeight: 800,
                      fontSize: '10px',
                      cursor: 'pointer',
                      transition: 'all 0.18s',
                      flexShrink: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                    title="All Sectors"
                  >
                    All
                  </button>
                  {allSectors.map((s, idx) => {
                    const sNum = idx + 1;
                    const isActive = selectedSector === s.sector;
                    return (
                      <button
                        key={s.sector}
                        onClick={() => setSelectedSector(isActive ? null : s.sector)}
                        style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: '50%',
                          border: isActive ? '2px solid #6366f1' : '1.5px solid #cbd5e1',
                          background: isActive ? '#6366f1' : '#f8fafc',
                          color: isActive ? '#fff' : '#64748b',
                          fontWeight: 800,
                          fontSize: '14px',
                          cursor: 'pointer',
                          transition: 'all 0.18s',
                          flexShrink: 0,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                        title={s.sector}
                      >
                        {sNum}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          }
        >
          <div className="flex flex-column gap-4">
            
            {/* Sector Cards Grid */}
            <div className="grid">

              {/* Card 1: Total Fleet */}
              <div className="col-12 sm:col-6 lg:col-3">
                <div 
                  className="p-3 border-round-xl border-1 flex align-items-center justify-content-between animate-fade-in"
                  style={{ backgroundColor: '#eef2ff', borderColor: '#c7d2fe', borderLeft: '4px solid #6366f1' }}
                >
                  <div>
                    <span className="text-10px font-extrabold text-indigo-600 uppercase tracking-widest block">Total Vehicles</span>
                    <span className="text-2xl font-black text-slate-800 block mt-1">{roTotalFleet} Vehicles</span>
                  </div>
                  <i className="pi pi-car text-indigo-400 text-3xl opacity-70"></i>
                </div>
              </div>

              {/* Card 2: Returned to Vitran Kendra */}
              <div className="col-12 sm:col-6 lg:col-3">
                <div 
                  className="p-3 border-round-xl border-1 flex align-items-center justify-content-between animate-fade-in"
                  style={{ backgroundColor: '#fffbeb', borderColor: '#fef3c7', borderLeft: '4px solid #f59e0b' }}
                >
                  <div>
                    <span className="text-10px font-extrabold text-amber-600 uppercase tracking-widest block">Returned to Kendra</span>
                    <span className="text-2xl font-black text-slate-800 block mt-1">{roTotalReturned} Vehicles</span>
                  </div>
                  <i className="pi pi-home text-amber-400 text-3xl opacity-70"></i>
                </div>
              </div>

              {/* Card 3: Cleared & Released */}
              <div className="col-12 sm:col-6 lg:col-3">
                <div 
                  className="p-3 border-round-xl border-1 flex align-items-center justify-content-between animate-fade-in"
                  style={{ backgroundColor: '#f0fdf4', borderColor: '#dcfce7', borderLeft: '4px solid #10b981' }}
                >
                  <div>
                    <span className="text-10px font-extrabold text-green-600 uppercase tracking-widest block">Released & Cleared</span>
                    <span className="text-2xl font-black text-slate-800 block mt-1">{roTotalReleased} Vehicles</span>
                  </div>
                  <i className="pi pi-check-circle text-green-400 text-3xl opacity-70"></i>
                </div>
              </div>

              {/* Card 4: Pending Release */}
              <div className="col-12 sm:col-6 lg:col-3">
                <div 
                  className="p-3 border-round-xl border-1 flex align-items-center justify-content-between animate-fade-in"
                  style={{ backgroundColor: '#fff5f5', borderColor: '#fed7d7', borderLeft: '4px solid #ef4444' }}
                >
                  <div>
                    <span className="text-10px font-extrabold text-red-500 uppercase tracking-widest block">Pending Clearance</span>
                    <span className="text-2xl font-black text-slate-800 block mt-1">{roPendingRelease} Vehicles</span>
                  </div>
                  <i className="pi pi-clock text-red-400 text-3xl opacity-70"></i>
                </div>
              </div>

            </div>

          </div>
        </Card>
      </div>

      {/* Main Grid content */}
      <div className="col-12 md:col-7">
        <Card 
          className="glass-panel h-full" 
          title={
            <div className="flex align-items-center gap-2">
              <i className="pi pi-id-card text-indigo-500 text-lg"></i>
              <span className="text-base font-bold text-slate-700">Vehicle Operational Details</span>
            </div>
          }
        >
          <div className="p-fluid flex flex-column gap-4">
            
            {/* Search Input Box */}
            <div className="field flex flex-column gap-1.5">
              <label className="text-xs font-bold text-slate-600">Enter Vehicle Plate Number</label>
              <div className="p-input-icon-left w-full">
                <i className="pi pi-search text-slate-400" style={{ left: '12px' }} />
                <InputText 
                  value={vehicleNo} 
                  onChange={(e) => handleVehicleNoChange(e.target.value)} 
                  placeholder="E.g. MP04-CE-1025" 
                  className="p-inputtext font-bold" 
                  style={{ paddingLeft: '2.5rem', height: '42px', borderRadius: '8px' }}
                />
              </div>

              {/* Demo Quick Chips */}
              <div className="flex flex-wrap align-items-center gap-1.5 mt-2">
                <span className="text-10px font-extrabold text-slate-400 uppercase tracking-wider mr-1">Quick Plates:</span>
                {Object.keys(releaseVehicleLookup).map(plate => (
                  <span 
                    key={plate} 
                    onClick={() => handleVehicleNoChange(plate)}
                    className="text-10px font-bold px-2.5 py-1 border-round cursor-pointer hover:bg-indigo-100 transition-colors"
                    style={{ 
                      backgroundColor: vehicleNo.toUpperCase() === plate.toUpperCase() ? '#e0e7ff' : '#f1f5f9',
                      color: vehicleNo.toUpperCase() === plate.toUpperCase() ? '#4f46e5' : '#475569',
                      border: vehicleNo.toUpperCase() === plate.toUpperCase() ? '1px solid #c7d2fe' : '1px solid #e2e8f0'
                    }}
                  >
                    {plate}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-top-1 border-slate-100 my-1" style={{ borderTop: '1px solid #f1f5f9' }}></div>


            {/* Premium Informational Cards (No white-box inputs) */}
            <div className="flex flex-column gap-3 mt-1">
              
              {/* 1. Header Information Block */}
              <div 
                className="p-3 border-round-xl border-1 flex flex-column gap-2"
                style={{ backgroundColor: '#f8fafc', borderColor: '#e2e8f0', borderLeft: '4px solid #6366f1' }}
              >
                <div className="flex align-items-center justify-content-between">
                  <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider flex align-items-center gap-2">
                    <i className="pi pi-user text-indigo-500"></i>
                    Vehicle Assignment
                  </span>
                  <div className="flex flex-column align-items-center gap-1">
                    <div 
                      className="border-circle flex align-items-center justify-content-center bg-indigo-50 text-indigo-600 font-bold border-1" 
                      style={{ width: '36px', height: '36px', borderColor: '#c7d2fe' }}
                    >
                      <i className={`pi ${getReleaseVehicleIcon(vType)} text-sm`}></i>
                    </div>
                    <span className="text-9px font-extrabold text-indigo-600 uppercase tracking-wider text-center" style={{ maxWidth: '70px', lineHeight: '1.3' }}>{vType}</span>
                  </div>
                </div>
                <div className="text-sm font-bold text-slate-800 mt-1">
                  Owner: <span className="text-slate-900 font-extrabold">{owner}</span>
                </div>
              </div>

              {/* 2. Route & Location Details */}
              <div 
                className="p-3 border-round-xl border-1 flex flex-column gap-2"
                style={{ backgroundColor: '#f8fafc', borderColor: '#e2e8f0', borderLeft: '4px solid #8b5cf6' }}
              >
                <span className="text-xs font-extrabold text-slate-400 uppercase tracking-wider flex align-items-center gap-2">
                  <i className="pi pi-map-marker text-purple-500"></i>
                  Route & Territory
                </span>
                <div className="text-xs font-bold text-slate-700 leading-relaxed mt-1">
                  <div className="text-slate-800 font-bold mb-1 flex align-items-center gap-2">
                    <i className="pi pi-compass text-slate-500 text-xs"></i>
                    {routeInfo}
                  </div>
                  <div className="flex gap-4 text-10px text-slate-500 mt-1.5">
                    <span>SECTOR: <strong className="text-slate-700">{sectorInfo}</strong></span>
                  </div>
                </div>
              </div>

              {/* 3. Three-column premium statistics grid */}
              <div className="grid col-12 p-0 m-0 gap-3 justify-content-between mt-2 flex-wrap sm:flex-nowrap">
                {/* Stat 1: Total Distance */}
                <div 
                  className="col p-3 border-round-xl border-1 text-center flex flex-column justify-content-center"
                  style={{ backgroundColor: '#faf5ff', borderColor: '#f3e8ff', minWidth: '100px' }}
                >
                  <span className="text-xl font-black text-purple-600 block">{distance} km</span>
                  <span className="text-9px font-bold text-slate-400 uppercase mt-1">Total Distance</span>
                </div>

                {/* Stat 2: Active Duty Days */}
                <div 
                  className="col p-3 border-round-xl border-1 text-center flex flex-column justify-content-center"
                  style={{ backgroundColor: '#f0fdf4', borderColor: '#dcfce7', minWidth: '100px' }}
                >
                  <span className="text-xl font-black text-green-600 block">{days} Days</span>
                  <span className="text-9px font-bold text-slate-400 uppercase mt-1">Active Duty</span>
                </div>

                {/* Stat 3: Fuel Filled */}
                <div 
                  className="col p-3 border-round-xl border-1 text-center flex flex-column justify-content-center"
                  style={{ backgroundColor: '#fef2f2', borderColor: '#fee2e2', minWidth: '100px' }}
                >
                  <span className="text-xl font-black text-red-600 block">{fuelFilled} L</span>
                  <span className="text-9px font-bold text-slate-400 uppercase mt-1">Fuel Filled</span>
                </div>
              </div>

            </div>
          </div>
        </Card>
      </div>

      <div className="col-12 md:col-5">
        <Card 
          className="glass-panel h-full flex flex-column justify-content-between shadow-2xs" 
          style={{ background: '#ffffff', borderTop: '6px solid #6366f1' }}
          title={
            <span className="text-base font-bold text-slate-700">
              <i className="pi pi-verified mr-2 text-indigo-500"></i>
              Release Clearance Inputs & Actions
            </span>
          }
        >
          <div className="flex flex-column gap-3 justify-content-between h-full">
            <div className="p-fluid flex flex-column gap-3.5">
              
              {/* Operational inputs section */}
              {/* 1. Date & Time of Release */}
              <div className="field flex flex-column gap-1.5">
                <label className="text-xs font-bold text-slate-600 flex align-items-center">
                  <i className="pi pi-clock text-indigo-500 mr-2 text-xs"></i>
                  Date & Time of Release
                </label>
                <div className="flex gap-2">
                  <Calendar 
                    value={releaseDate} 
                    onChange={(e) => setReleaseDate(e.value)} 
                    showTime 
                    hourFormat="12" 
                    placeholder="Select Time" 
                    className="p-inputtext-sm font-semibold flex-1"
                    style={{ height: '40px', borderRadius: '8px' }}
                  />
                  <Button 
                    type="button" 
                    icon="pi pi-clock" 
                    className="p-button-outlined p-button-indigo" 
                    onClick={() => logCurrentTime(setReleaseDate)} 
                    style={{ height: '40px', width: '40px', borderRadius: '8px', padding: 0 }}
                    tooltip="Set Current Time"
                  />
                </div>
              </div>

              {/* 2. Releasing Milometer Reading */}
              <div className="field flex flex-column gap-1.5">
                <label className="text-xs font-bold text-slate-600 flex align-items-center">
                  <i className="pi pi-gauge text-indigo-500 mr-2 text-xs"></i>
                  Releasing Milometer Reading
                </label>
                <InputNumber 
                  value={releaseMilo} 
                  onValueChange={(e) => setReleaseMilo(e.value)} 
                  placeholder="Enter Final Reading" 
                  suffix=" km"
                  className="p-inputtext-sm font-semibold w-full"
                  style={{ height: '40px', borderRadius: '8px' }}
                />
              </div>

              {/* 3. Releasing Fuel Level */}
              <div className="field flex flex-column gap-1.5">
                <label className="text-xs font-bold text-slate-600 flex align-items-center">
                  <i className="pi pi-filter text-indigo-500 mr-2 text-xs"></i>
                  Fuel Level at Release (Litres)
                </label>
                <InputNumber 
                  value={releaseFuel} 
                  onValueChange={(e) => setReleaseFuel(e.value)} 
                  placeholder="Enter Fuel Quantity" 
                  suffix=" L"
                  className="p-inputtext-sm font-semibold w-full"
                  style={{ height: '40px', borderRadius: '8px' }}
                />
              </div>

              {releaseMilo && reportMilo && releaseMilo < reportMilo && (
                <div 
                  className="p-2.5 border-round-lg text-center font-bold text-xs"
                  style={{ backgroundColor: '#fef2f2', color: '#dc2626', border: '1px solid #fee2e2' }}
                >
                  <i className="pi pi-exclamation-circle mr-2 text-xs"></i>
                  Odometer must exceed reporting value ({reportMilo} km)
                </div>
              )}

              {isReleased && (
                <div className="flex align-items-center justify-content-center gap-2 p-3 bg-green-50 text-green-700 font-bold text-sm border-round-lg border-1 border-green-200 animate-fade-in">
                  <i className="pi pi-check-circle text-base"></i>
                  Vehicle Released & Cleared Successfully
                </div>
              )}
            </div>

            <div className="flex flex-column gap-2 pt-3 border-top-1 border-slate-100" style={{ borderTop: '1px solid #f1f5f9' }}>
              <Button
                label={isReleased ? "Cleared" : "Sign with DSC & Release Vehicle"}
                icon="pi pi-check-circle"
                className="p-button-success w-full font-bold"
                onClick={handleDscRelease}
                disabled={isReleased}
                style={{ 
                  height: '44px', 
                  borderRadius: '8px',
                  background: isReleased ? '#e2e8f0' : 'linear-gradient(135deg, #10b981 0%, #059669 100%)', 
                  border: 'none',
                  color: isReleased ? '#94a3b8' : '#ffffff' 
                }}
              />
              <Button
                label="Download release form"
                icon="pi pi-print"
                className="p-button-outlined p-button-indigo font-bold w-full py-3"
                onClick={() => setShowReleaseReport(true)}
                style={{ height: '44px', borderRadius: '8px' }}
              />
            </div>
          </div>
        </Card>
      </div>

      {/* Official Hindi Vehicle Release Form Dialog Preview */}
      <Dialog
        header="वाहन मुक्ति आदेश पूर्वावलोकन (Release Order Preview)"
        visible={showReleaseReport}
        style={{ width: '85vw', maxWidth: '800px' }}
        modal
        onHide={() => setShowReleaseReport(false)}
        footer={
          <div className="flex justify-content-end gap-2">
            <Button label="बंद करें" icon="pi pi-times" className="p-button-text p-button-secondary" onClick={() => setShowReleaseReport(false)} />
            <Button label="प्रिंट करें (Print)" icon="pi pi-print" className="p-button-indigo font-bold" onClick={handlePrintReleaseReport} />
          </div>
        }
      >
        <div 
          id="vehicle-release-card-preview"
          style={{
            backgroundColor: '#ffffff',
            color: '#000000',
            fontFamily: "'Noto Sans Devanagari', 'Outfit', sans-serif",
            padding: '24px',
            border: '2px solid #000000',
            borderRadius: '0px',
            margin: '10px 0',
            fontSize: '12px',
            lineHeight: '2.0'
          }}
        >
          {/* Header Title */}
          <div style={{ textAlign: 'center', fontSize: '16px', fontWeight: 'bold', marginBottom: '4px' }}>
            कार्यालय जिला निर्वाचन अधिकारी (स्थानीय निर्वाचन) जिला बैतूल.
          </div>
          <div style={{ textAlign: 'center', fontSize: '14px', fontWeight: 'bold', marginBottom: '20px' }}>
            ::वाहन मुक्ति आदेश::
          </div>

          <div style={{ marginBottom: '12px', display: 'flex', alignItems: 'center' }}>
            <span style={{ fontWeight: 'bold', whiteSpace: 'nowrap' }}>1-&nbsp;&nbsp;वाहन का नंबर तथा प्रकार :</span>
            <span style={{ borderBottom: '1px dashed #000', flexGrow: 1, paddingLeft: '8px', fontWeight: 'bold', fontSize: '13px' }}>
              &nbsp;{vehicleNo} / {vType}
            </span>
          </div>

          <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center' }}>
            <span style={{ fontWeight: 'bold', whiteSpace: 'nowrap' }}>2-&nbsp;&nbsp;वाहन स्वामी/विभाग का नाम :</span>
            <span style={{ borderBottom: '1px dashed #000', flexGrow: 1, paddingLeft: '8px', fontWeight: 'bold', fontSize: '13px' }}>
              &nbsp;{owner}
            </span>
          </div>

          <div style={{ textAlign: 'center', fontWeight: 'bold', margin: '15px 0', fontSize: '13px' }}>
            —:00:—
          </div>

          <p style={{ textIndent: '40px', textAlign: 'justify', marginBottom: '14px', margin: '0 0 14px 0' }}>
            पंचायत निर्वाचन 2022 हेतु उपर दर्शाया गया वाहन जिला निर्वाचन अधिकारी बैतूल के आदेशानुसार अधिग्रहित किया गया था। 
            उक्त वाहन दिनांक <span style={{ textDecoration: 'underline', fontWeight: 'bold', padding: '0 4px' }}>{formatDate(reportMilo ? reportDate : null)}</span> को 
            समय <span style={{ textDecoration: 'underline', fontWeight: 'bold', padding: '0 4px' }}>{reportMilo ? formatTime(reportDate) : '................'}</span> बजे 
            माईलोमीटर रीडिंग <span style={{ textDecoration: 'underline', fontWeight: 'bold', padding: '0 4px' }}>{reportMilo ? `${reportMilo} km` : '................'}</span> पर कार्यालय में प्राप्त हुआ।
          </p>

          <p style={{ textIndent: '40px', textAlign: 'justify', marginBottom: '40px', margin: '0 0 40px 0' }}>
            उक्त वाहन दिनांक <span style={{ textDecoration: 'underline', fontWeight: 'bold', padding: '0 4px' }}>{formatDate(releaseMilo ? releaseDate : null)}</span> को 
            समय <span style={{ textDecoration: 'underline', fontWeight: 'bold', padding: '0 4px' }}>{releaseMilo ? formatTime(releaseDate) : '................'}</span> बजे 
            निर्वाचन कार्य से मुक्त किया गया। वाहन मुक्त करते समय वाहन की माईलोमीटर रीडिंग 
            <span style={{ textDecoration: 'underline', fontWeight: 'bold', padding: '0 4px' }}>{releaseMilo ? `${releaseMilo} km` : '................'}</span> तथा 
            डीजल/पेट्रोल की मात्रा <span style={{ textDecoration: 'underline', fontWeight: 'bold', padding: '0 4px' }}>{releaseFuel ? `${releaseFuel} L` : '................'}</span> थी।
          </p>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '50px', padding: '0 10px' }}>
            <div style={{ textAlign: 'center', width: '200px' }}>
              <div style={{ borderTop: '1px solid #000', marginBottom: '5px' }}></div>
              <div style={{ fontWeight: 'bold', fontSize: '11px' }}>(वाहन चालक के हस्ताक्षर)</div>
            </div>
            <div style={{ textAlign: 'center', width: '200px' }}>
              <div style={{ borderTop: '1px solid #000', marginBottom: '5px' }}></div>
              <div style={{ fontWeight: 'bold', fontSize: '11px' }}>प्रभारी अधिकारी (यातायात)</div>
              <div style={{ fontWeight: 'bold', fontSize: '11px', marginTop: '2px' }}>बैतूल</div>
            </div>
          </div>
        </div>
      </Dialog>
    </div>
  );
}

/* ----------------------------------------------------
   6. FUEL STATION ASSIGNMENT SCREEN
---------------------------------------------------- */
export function FuelStationAssignment({ onNext }) {
  const toast = useRef(null);
  
  const blocks = [
    'Dhar', 'Badnawar', 'Sardarpur', 'Kukshi', 'Gandhwani', 
    'Manawar', 'Dharampuri', 'Nisarpur', 'Nalchha', 'Tirla', 
    'Dahi', 'Umarban', 'Bagh'
  ];

  const [selectedBlock, setSelectedBlock] = useState('Dhar');
  const [stationName, setStationName] = useState('');
  const [stationAddress, setStationAddress] = useState('');
  const [contactNo, setContactNo] = useState('');
  const [bankName, setBankName] = useState('');
  const [bankAccNo, setBankAccNo] = useState('');
  const [ifscCode, setIfscCode] = useState('');

  // Initial mock stations per block to demonstrate the system working immediately
  const [fuelStations, setFuelStations] = useState({
    'Dhar': [
      { id: 'fs-dhar-1', name: 'Bharat Petroleum - Dhar Central', address: 'Indore-Ahmedabad Highway, Dhar', bankName: 'State Bank of India', bankAccNo: '30981012345', ifscCode: 'SBIN0003021', contactNo: '+91 94250 12345', status: 'Authorized' },
      { id: 'fs-dhar-2', name: 'Indian Oil - Mandu Crossing', address: 'Mandu Road, Dhar Rural', bankName: 'Bank of Baroda', bankAccNo: '085401000213', ifscCode: 'BARB0DHARXX', contactNo: '+91 98930 67890', status: 'Authorized' }
    ],
    'Badnawar': [
      { id: 'fs-bad-1', name: 'HP Fuel Oasis - Badnawar Town', address: 'Main Bazar, Badnawar', bankName: 'Punjab National Bank', bankAccNo: '401200150004', ifscCode: 'PUNB0401200', contactNo: '+91 73120 45678', status: 'Authorized' }
    ],
    'Sardarpur': [
      { id: 'fs-sar-1', name: 'Balaji Fuels - Sardarpur', address: 'Rajgarh Road, Sardarpur', bankName: 'State Bank of India', bankAccNo: '30554012901', ifscCode: 'SBIN0001254', contactNo: '+91 94254 99112', status: 'Authorized' }
    ],
    'Kukshi': [
      { id: 'fs-kuk-1', name: 'Narmada Fuel Depot', address: 'Kukshi Bypass Road, Kukshi', bankName: 'HDFC Bank', bankAccNo: '5010022340561', ifscCode: 'HDFC0001824', contactNo: '+91 98260 11223', status: 'Authorized' }
    ]
  });

  const blockStations = fuelStations[selectedBlock] || [];

  const handleAddStation = () => {
    if (!stationName.trim()) {
      toast.current.show({ severity: 'error', summary: 'Validation Failed', detail: 'Please enter Fuel Station Name.', life: 3000 });
      return;
    }
    if (!stationAddress.trim()) {
      toast.current.show({ severity: 'error', summary: 'Validation Failed', detail: 'Please enter Fuel Station Address.', life: 3000 });
      return;
    }
    if (!contactNo.trim()) {
      toast.current.show({ severity: 'error', summary: 'Validation Failed', detail: 'Please enter Fuel Station Contact Number.', life: 3000 });
      return;
    }
    if (!bankName.trim()) {
      toast.current.show({ severity: 'error', summary: 'Validation Failed', detail: 'Please enter Bank Name.', life: 3000 });
      return;
    }
    if (!bankAccNo.trim()) {
      toast.current.show({ severity: 'error', summary: 'Validation Failed', detail: 'Please enter Bank Account Number.', life: 3000 });
      return;
    }
    if (!ifscCode.trim()) {
      toast.current.show({ severity: 'error', summary: 'Validation Failed', detail: 'Please enter Bank IFSC Code.', life: 3000 });
      return;
    }

    const newStation = {
      id: `fs-${selectedBlock.toLowerCase().slice(0, 3)}-${Date.now()}`,
      name: stationName,
      address: stationAddress,
      contactNo: contactNo,
      bankName: bankName,
      bankAccNo: bankAccNo,
      ifscCode: ifscCode,
      status: 'Authorized'
    };

    setFuelStations(prev => ({
      ...prev,
      [selectedBlock]: [...(prev[selectedBlock] || []), newStation]
    }));

    // Reset Form Fields
    setStationName('');
    setStationAddress('');
    setContactNo('');
    setBankName('');
    setBankAccNo('');
    setIfscCode('');

    toast.current.show({
      severity: 'success',
      summary: 'Fuel Station Registered',
      detail: `Successfully assigned ${stationName} to ${selectedBlock} Block.`,
      life: 3000
    });
  };

  const handleDeleteStation = (stationId) => {
    setFuelStations(prev => ({
      ...prev,
      [selectedBlock]: (prev[selectedBlock] || []).filter(s => s.id !== stationId)
    }));

    toast.current.show({
      severity: 'info',
      summary: 'Station De-allocated',
      detail: 'Fuel station successfully removed from this block.',
      life: 2000
    });
  };

  const handleSaveAll = () => {
    toast.current.show({
      severity: 'success',
      summary: 'Quota Broadcast Dispatched',
      detail: 'Authorized vehicle quotas and plate numbers successfully sent to all fuel station owners.',
      life: 4000
    });
    if (onNext) {
      setTimeout(() => onNext('route-planning'), 1500);
    }
  };

  return (
    <div className="grid animate-fade-in">
      <Toast ref={toast} />

      {/* Top Header Panel */}
      <div className="col-12 flex align-items-center justify-content-between mb-2">
        <div>
          <h2 className="m-0 font-bold gradient-text text-3xl">Fuel Station Mapping</h2>
          <p className="text-slate-500 m-0 mt-1 text-sm font-medium">DEO Administrative Node • Assign block-wise authorized retail outlets and register reimbursement accounts.</p>
        </div>
      </div>

      {/* Block selection Tab Strip */}
      <div className="col-12 mb-3">
        <div 
          className="p-4 border-round-xl shadow-xs flex flex-column gap-3 bg-white border-1 border-slate-200"
          style={{ boxShadow: '0 4px 10px rgba(0, 0, 0, 0.015)' }}
        >
          <div className="flex align-items-center gap-2">
            <span className="border-circle bg-orange-500 inline-block animate-pulse" style={{ width: '8px', height: '8px', background: '#f97316' }}></span>
            <span className="font-extrabold text-base uppercase tracking-widest text-slate-700" style={{ color: '#475569' }}>Select Block</span>
          </div>

          <div
            className="flex gap-3 overflow-x-auto pb-2 px-1 hide-scrollbar"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              borderBottom: '1px solid #f1f5f9'
            }}
          >
            {blocks.map((block) => {
              const isActive = selectedBlock === block;
              const stationsCount = (fuelStations[block] || []).length;

              // Geometry for the active-stations arc-ring that wraps the circle
              const ringSize = 70;
              const radius = 31;
              const circumference = 2 * Math.PI * radius;
              const segCount = stationsCount || 1;
              const gap = 5; // arc-length gap between segments
              const segArc = circumference / segCount;
              const dash = Math.max(segArc - gap, 1);

              return (
                <button
                  key={block}
                  className="border-none cursor-pointer bg-transparent transition-all flex-shrink-0 flex flex-column align-items-center gap-2 p-1"
                  onClick={() => { setSelectedBlock(block); }}
                  style={{ outline: 'none', width: '84px' }}
                  title={`${block} • ${stationsCount} Active Stations`}
                >
                  {/* Circular block button with active-stations arc-ring wrapped around it */}
                  <span
                    className="relative flex align-items-center justify-content-center transition-all"
                    style={{ width: `${ringSize}px`, height: `${ringSize}px`, flexShrink: 0 }}
                  >
                    {/* Active-stations arc-ring */}
                    <svg
                      width={ringSize}
                      height={ringSize}
                      viewBox={`0 0 ${ringSize} ${ringSize}`}
                      style={{ position: 'absolute', top: 0, left: 0, transform: 'rotate(-90deg)' }}
                    >
                      {stationsCount === 0 ? (
                        <circle
                          cx={ringSize / 2}
                          cy={ringSize / 2}
                          r={radius}
                          fill="none"
                          stroke="#e2e8f0"
                          strokeWidth="4"
                        />
                      ) : (
                        Array.from({ length: stationsCount }).map((_, i) => (
                          <circle
                            key={i}
                            cx={ringSize / 2}
                            cy={ringSize / 2}
                            r={radius}
                            fill="none"
                            stroke="#f97316"
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeDasharray={`${dash} ${circumference - dash}`}
                            strokeDashoffset={-i * segArc}
                            style={{ transition: 'stroke 0.3s ease' }}
                          />
                        ))
                      )}
                    </svg>

                    {/* Inner letter circle */}
                    <span
                      className="flex align-items-center justify-content-center border-circle font-extrabold transition-all"
                      style={{
                        width: '52px',
                        height: '52px',
                        fontSize: '18px',
                        background: isActive ? 'linear-gradient(135deg, #f97316 0%, #d97706 100%)' : '#f8fafc',
                        boxShadow: isActive ? '0 6px 16px rgba(249, 115, 22, 0.25)' : 'none',
                        border: isActive ? '2px solid #fdba74' : '2px solid #e2e8f0',
                        color: isActive ? '#ffffff' : '#475569'
                      }}
                    >
                      {block.charAt(0)}
                    </span>
                  </span>

                  {/* Block name (without the word "Block") */}
                  <span
                    className="font-extrabold text-10px white-space-nowrap"
                    style={{ color: isActive ? '#ea580c' : '#334155' }}
                  >
                    {block}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Two Column Split Layout */}
      <div className="col-12 lg:col-4 mb-4">
        {/* Left Side: Register New Outlet Card */}
        <Card 
          className="glass-panel border-top-3" 
          style={{ borderTop: '3px solid #f97316' }}
          title={
            <div className="flex align-items-center pb-2 border-bottom-1 border-slate-100" style={{ borderBottom: '1px solid #f1f5f9' }}>
              <i className="pi pi-plus-circle text-orange-500 mr-2.5 text-lg"></i>
              <span className="text-base font-bold text-slate-800">Register Fuel Station</span>
            </div>
          }
        >
          <div className="p-fluid flex flex-column gap-3 mt-2">
            <div className="field flex flex-column gap-1.5">
              <label className="text-xs font-bold text-slate-500">Fuel Station Name</label>
              <InputText 
                value={stationName} 
                onChange={(e) => setStationName(e.target.value)} 
                placeholder="E.g. Balaji Fuels" 
                className="p-inputtext-sm font-semibold"
                style={{ height: '40px', borderRadius: '8px' }}
              />
            </div>

            <div className="field flex flex-column gap-1.5">
              <label className="text-xs font-bold text-slate-500">Address / Location</label>
              <InputText 
                value={stationAddress} 
                onChange={(e) => setStationAddress(e.target.value)} 
                placeholder="E.g. Indore Highway, Dhar" 
                className="p-inputtext-sm font-semibold"
                style={{ height: '40px', borderRadius: '8px' }}
              />
            </div>

            <div className="field flex flex-column gap-1.5">
              <label className="text-xs font-bold text-slate-500">Contact Number</label>
              <InputText 
                value={contactNo} 
                onChange={(e) => setContactNo(e.target.value)} 
                placeholder="E.g. +91 94250 XXXXX" 
                className="p-inputtext-sm font-semibold"
                style={{ height: '40px', borderRadius: '8px' }}
              />
            </div>

            <div className="field flex flex-column gap-1.5">
              <label className="text-xs font-bold text-slate-500">Bank Name</label>
              <InputText 
                value={bankName} 
                onChange={(e) => setBankName(e.target.value)} 
                placeholder="E.g. State Bank of India" 
                className="p-inputtext-sm font-semibold"
                style={{ height: '40px', borderRadius: '8px' }}
              />
            </div>

            <div className="field flex flex-column gap-1.5">
              <label className="text-xs font-bold text-slate-500">Bank Account No</label>
              <InputText 
                value={bankAccNo} 
                onChange={(e) => setBankAccNo(e.target.value)} 
                placeholder="Enter Account Number" 
                className="p-inputtext-sm font-semibold"
                style={{ height: '40px', borderRadius: '8px' }}
              />
            </div>

            <div className="field flex flex-column gap-1.5">
              <label className="text-xs font-bold text-slate-500">Bank IFSC Code</label>
              <InputText 
                value={ifscCode} 
                onChange={(e) => setIfscCode(e.target.value)} 
                placeholder="Enter 11-digit IFSC" 
                className="p-inputtext-sm font-semibold"
                style={{ height: '40px', borderRadius: '8px' }}
              />
            </div>

            <Button 
              label="Assign to Block" 
              icon="pi pi-check-circle" 
              className="p-button-sm p-button-warning mt-2 py-3"
              style={{ background: 'linear-gradient(135deg, #f97316 0%, #d97706 100%)', border: 'none', borderRadius: '8px', color: '#ffffff' }}
              onClick={handleAddStation}
            />
          </div>
        </Card>
      </div>

      {/* Right Side: Block Station List */}
      <div className="col-12 lg:col-8 mb-4 animate-fade-in">
        <Card 
          className="glass-panel"
          title={
            <div className="flex align-items-center justify-content-between pb-2 border-bottom-1 border-slate-100" style={{ borderBottom: '1px solid #f1f5f9' }}>
              <div className="flex align-items-center">
                <i className="pi pi-building text-orange-500 mr-2.5 text-lg"></i>
                <span className="text-base font-bold text-slate-800">Assigned Outlets ({blockStations.length})</span>
              </div>
              <span className="text-10px font-extrabold border-round-pill px-2.5 py-1 uppercase bg-orange-50 text-orange-700 border-1" style={{ borderColor: '#fed7aa' }}>
                Active in {selectedBlock}
              </span>
            </div>
          }
        >
          {blockStations.length === 0 ? (
            <div className="flex flex-column align-items-center justify-content-center py-6 text-center animate-fade-in">
              <span className="p-4 bg-slate-50 text-slate-400 border-circle mb-3 flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
                <i className="pi pi-map-marker text-3xl"></i>
              </span>
              <h4 className="text-slate-700 m-0 font-bold">No Stations Assigned</h4>
              <p className="text-slate-400 text-xs mt-1.5 max-w-15rem">Register an authorized retail outlet in the left panel to allow vehicles to claim fuel within this block.</p>
            </div>
          ) : (
            <div className="flex flex-column mt-2 overflow-y-auto pr-1" style={{ gap: '14px', maxHeight: '460px' }}>
              {blockStations.map((station) => (
                <div 
                  key={station.id} 
                  className="p-3 border-round-xl border-1 border-slate-200 bg-white flex flex-column md:flex-row justify-content-between align-items-start md:align-items-center gap-3 animate-fade-in hover:bg-slate-50/50 transition-all duration-200"
                  style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.01)' }}
                >
                  <div className="flex align-items-center gap-3">
                    <span className="p-2.5 bg-orange-50 text-orange-600 border-circle flex align-items-center justify-content-center" style={{ width: '40px', height: '40px', border: '1px solid #ffedd5' }}>
                      <i className="pi pi-map text-sm"></i>
                    </span>
                    <div className="flex flex-column gap-1">
                      <span className="font-bold text-slate-800 text-sm">{station.name}</span>
                      <div className="flex flex-wrap gap-2.5 align-items-center text-xs text-slate-500 font-medium">
                        <span className="flex align-items-center gap-1.5">
                          <i className="pi pi-compass text-slate-400 text-xs"></i>
                          {station.address}
                        </span>
                        {station.contactNo && (
                          <span className="flex align-items-center gap-1.5 border-left-1 pl-2.5 border-slate-200">
                            <i className="pi pi-phone text-slate-400 text-xs"></i>
                            {station.contactNo}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-column md:align-items-end gap-2.5 w-full md:w-auto">
                    <div 
                      className="flex align-items-center gap-3 px-3 py-1.5 border-round-lg border-1 bg-slate-50"
                      style={{ borderColor: '#e2e8f0', minWidth: '220px' }}
                    >
                      <i className="pi pi-credit-card text-slate-400 text-sm"></i>
                      <div className="flex flex-column text-10px text-slate-500 font-medium leading-tight">
                        <span className="font-bold text-slate-700">{station.bankName}</span>
                        <span>A/c: {station.bankAccNo} • IFSC: {station.ifscCode}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex align-items-center gap-2 justify-content-end w-full md:w-auto border-top-1 md:border-none pt-2.5 md:pt-0" style={{ borderTop: '1px solid #f1f5f9' }}>
                    <span 
                      className="text-10px font-extrabold border-round px-2 py-0.5 uppercase bg-green-50 text-green-700 border-1 flex align-items-center gap-1"
                      style={{ borderColor: '#bbf7d0', borderRadius: '4px' }}
                    >
                      <i className="pi pi-verified text-10px"></i>
                      {station.status}
                    </span>
                    <Button 
                      icon="pi pi-trash" 
                      className="p-button-rounded p-button-text p-button-sm text-red-500 hover:bg-red-50"
                      style={{ width: '32px', height: '32px' }}
                      onClick={() => handleDeleteStation(station.id)}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Broadcast Action Banner */}
      <div className="col-12 mt-2">
        <Card className="glass-panel flex align-items-center justify-content-between p-2 shadow-sm">
          <div className="flex flex-column gap-1">
            <span className="text-xs text-slate-500 font-medium">Transmit quota listings to all station owners. Automatically maps vehicle plate registrations to their fuel allotments.</span>
            <span className="text-xs text-orange-600 font-bold"><i className="pi pi-volume-up mr-1"></i>Broadcast Channel Status: Active & Connected</span>
          </div>
          <Button
            label="Broadcast Vehicle Quotas & Lock Mappings"
            icon="pi pi-send"
            className="p-button-warning p-button-lg px-4 py-3"
            onClick={handleSaveAll}
            style={{ background: 'linear-gradient(135deg, #f97316 0%, #d97706 100%)', border: 'none', color: '#ffffff' }}
          />
        </Card>
      </div>
    </div>
  );
}

/* ----------------------------------------------------
   7. FUEL BILLING & RECONCILIATION PORTAL
---------------------------------------------------- */
export function FuelBillingPortal() {
  const toast = useRef(null);

  const getVehicleTypeIcon = (type) => {
    const t = (type || 'Car').toLowerCase();
    if (t.includes('van') || t.includes('loading') || t.includes('truck')) {
      return 'pi-truck';
    } else if (t.includes('bus')) {
      return 'pi-truck';
    }
    return 'pi-car';
  };

  const getVehicleTypeTag = (type) => {
    const t = (type || 'Car').toLowerCase();
    let bg = 'rgba(100, 116, 139, 0.1)';
    let color = '#64748b';
    let border = '1px solid rgba(100, 116, 139, 0.2)';
    
    if (t.includes('van') || t.includes('loading')) {
      bg = 'rgba(99, 102, 241, 0.1)';
      color = '#6366f1';
      border = '1px solid rgba(99, 102, 241, 0.2)';
    } else if (t.includes('bus')) {
      bg = 'rgba(139, 92, 246, 0.1)';
      color = '#8b5cf6';
      border = '1px solid rgba(139, 92, 246, 0.2)';
    } else if (t.includes('car') || t.includes('bolero') || t.includes('suv')) {
      bg = 'rgba(59, 130, 246, 0.1)';
      color = '#3b82f6';
      border = '1px solid rgba(59, 130, 246, 0.2)';
    }

    return (
      <span 
        className="text-10px font-bold px-2 py-0.5 border-round"
        style={{ background: bg, color: color, border: border, borderRadius: '4px', display: 'inline-flex', alignItems: 'center' }}
      >
        {type}
      </span>
    );
  };

  // Available fuel stations for selection
  const fuelStationsList = [
    { label: 'Bharat Petroleum - Dhar Central', value: 'fs-dhar-1', address: 'Indore-Ahmedabad Highway, Dhar' },
    { label: 'Indian Oil - Mandu Crossing', value: 'fs-dhar-2', address: 'Mandu Road, Dhar Rural' },
    { label: 'HP Fuel Oasis - Badnawar Town', value: 'fs-bad-1', address: 'Main Bazar, Badnawar' },
    { label: 'Balaji Fuels - Sardarpur', value: 'fs-sar-1', address: 'Rajgarh Road, Sardarpur' },
    { label: 'Narmada Fuel Depot', value: 'fs-kuk-1', address: 'Kukshi Bypass Road, Kukshi' }
  ];

  // Acquired vehicles available to pick for logging.
  // owner: 'Private' vehicles earn per-day rent; 'Department' vehicles do not.
  const mockVehicles = [
    { label: 'MP04-CE-1025 ( Tata Ace - Private )', value: 'MP04-CE-1025', type: 'Loading van', owner: 'Private' },
    { label: 'MP04-CE-1026 ( Mahindra Bolero - PWD )', value: 'MP04-CE-1026', type: 'Car', owner: 'Department' },
    { label: 'MP04-CE-1028 ( Tata Starbus - Municipal Corp )', value: 'MP04-CE-1028', type: 'Bus', owner: 'Department' },
    { label: 'MP04-CE-1030 ( Eicher Skyline - Department )', value: 'MP04-CE-1030', type: 'Bus', owner: 'Department' }
  ];

  // Per-day rent master by vehicle type. NOTE: temporary defaults — these will
  // be sourced from the dedicated Rent Master page (to be built) where each
  // vehicle type's rent/day is pre-decided.
  const RENT_PER_DAY = {
    'Bus': 2500,
    'Minibus': 1800,
    'SUV': 1800,
    'Jeep': 1400,
    'Car': 1500,
    'Loading van': 1200
  };

  const [selectedStation, setSelectedStation] = useState('fs-dhar-1');
  const [selectedVehicle, setSelectedVehicle] = useState('MP04-CE-1025');
  const [litres, setLitres] = useState('40');
  const [rate, setRate] = useState('96.50');
  const [amountPaid, setAmountPaid] = useState('2000');
  // No. of days the vehicle is deployed — auto-filled (default 1) but editable
  const [noOfDays, setNoOfDays] = useState('1');
  const [logType, setLogType] = useState('fuel'); // 'fuel' or 'rent'

  // Logs database
  const [billingLogs, setBillingLogs] = useState({
    'fs-dhar-1': [
      { id: 'log-1', date: '27/05/2026 10:15 am', stationName: 'Bharat Petroleum - Dhar Central', vehicleNo: 'MP04-CE-1025', vehicleType: 'Loading van', owner: 'Private', quantity: 45, rate: 96.50, days: 1, rentPerDay: 1200, rent: 1200.00, fuelCost: 4342.50, fuelPaid: 4342.50, fuelDue: 0.00, fuelStatus: 'Settled', rentPaid: 0.00, rentDue: 1200.00, rentStatus: 'Pending' },
      { id: 'log-2', date: '27/05/2026 02:30 pm', stationName: 'Bharat Petroleum - Dhar Central', vehicleNo: 'MP04-CE-1028', vehicleType: 'Bus', owner: 'Department', quantity: 120, rate: 96.50, days: 1, rentPerDay: 0, rent: 0.00, fuelCost: 11580.00, fuelPaid: 8000.00, fuelDue: 3580.00, fuelStatus: 'Pending', rentPaid: 0.00, rentDue: 0.00, rentStatus: 'Settled' }
    ],
    'fs-dhar-2': [
      { id: 'log-3', date: '27/05/2026 11:45 am', stationName: 'Indian Oil - Mandu Crossing', vehicleNo: 'MP04-CE-1026', vehicleType: 'Car', owner: 'Department', quantity: 35, rate: 96.50, days: 1, rentPerDay: 0, rent: 0.00, fuelCost: 3377.50, fuelPaid: 0.00, fuelDue: 3377.50, fuelStatus: 'Pending', rentPaid: 0.00, rentDue: 0.00, rentStatus: 'Settled' }
    ],
    'fs-bad-1': [
      { id: 'log-4', date: '27/05/2026 09:00 am', stationName: 'HP Fuel Oasis - Badnawar Town', vehicleNo: 'MP04-CE-1030', vehicleType: 'Bus', owner: 'Department', quantity: 80, rate: 96.50, days: 1, rentPerDay: 0, rent: 0.00, fuelCost: 7720.00, fuelPaid: 7720.00, fuelDue: 0.00, fuelStatus: 'Settled', rentPaid: 0.00, rentDue: 0.00, rentStatus: 'Settled' }
    ],
    'fs-sar-1': [],
    'fs-kuk-1': []
  });

  const activeLogs = billingLogs[selectedStation] || [];

  // Calculate totals
  const totalLitres = activeLogs.reduce((acc, log) => acc + log.quantity, 0);
  const totalCost = activeLogs.reduce((acc, log) => acc + (log.fuelCost || 0) + (log.rent || 0), 0);
  const totalFuelDue = activeLogs.reduce((acc, log) => acc + (log.fuelDue || 0), 0);
  const totalRentDue = activeLogs.reduce((acc, log) => acc + (log.rentDue || 0), 0);
  const uniqueVehiclesCount = new Set(activeLogs.map(log => log.vehicleNo)).size;

  const handleAddLog = () => {
    const qtyNum = parseFloat(litres);
    const rateNum = parseFloat(rate);
    const paidNum = parseFloat(amountPaid) || 0;

    if (!selectedVehicle) {
      toast.current.show({ severity: 'error', summary: 'Input Required', detail: 'Please select a vehicle.', life: 3000 });
      return;
    }
    if (isNaN(qtyNum) || qtyNum <= 0) {
      toast.current.show({ severity: 'error', summary: 'Invalid Quantity', detail: 'Please enter a valid quantity of litres.', life: 3000 });
      return;
    }
    if (isNaN(rateNum) || rateNum <= 0) {
      toast.current.show({ severity: 'error', summary: 'Invalid Rate', detail: 'Please enter a valid rate per litre.', life: 3000 });
      return;
    }
    if (isNaN(paidNum) || paidNum < 0) {
      toast.current.show({ severity: 'error', summary: 'Invalid Payment', detail: 'Please enter a valid paid amount.', life: 3000 });
      return;
    }

    const matchedVeh = mockVehicles.find(v => v.value === selectedVehicle);
    const matchedStation = fuelStationsList.find(s => s.value === selectedStation);

    // Rent component = no. of days × per-day rent — only for Private vehicles.
    // Department-owned vehicles do not earn any per-day rent.
    const ownerType = matchedVeh ? matchedVeh.owner : 'Private';
    const daysNum = Math.max(0, parseInt(noOfDays) || 0);
    const rentPerDayNum = ownerType === 'Private' ? (RENT_PER_DAY[matchedVeh ? matchedVeh.type : 'Car'] || 0) : 0;
    const rentCalculated = daysNum * rentPerDayNum;

    const fuelCost = qtyNum * rateNum;
    
    // Settlement logic: Payment applies to fuel first, then to rent.
    let remainingPayment = paidNum;
    
    let fuelPaid = Math.min(remainingPayment, fuelCost);
    let fuelDue = fuelCost - fuelPaid;
    let fuelStatus = fuelDue <= 0 ? 'Settled' : 'Pending';
    remainingPayment -= fuelPaid;
    
    let rentPaid = Math.min(remainingPayment, rentCalculated);
    let rentDue = rentCalculated - rentPaid;
    let rentStatus = rentDue <= 0 ? 'Settled' : 'Pending';

    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }) + ' ' + now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }).toLowerCase();

    const newLog = {
      id: `log-${Date.now()}`,
      date: formattedDate,
      stationName: matchedStation ? matchedStation.label : 'Unknown Station',
      vehicleNo: selectedVehicle,
      vehicleType: matchedVeh ? matchedVeh.type : 'Car',
      owner: ownerType,
      quantity: qtyNum,
      rate: rateNum,
      days: daysNum,
      rentPerDay: rentPerDayNum,
      rent: rentCalculated,
      fuelCost: fuelCost,
      fuelPaid: fuelPaid,
      fuelDue: fuelDue,
      fuelStatus: fuelStatus,
      rentPaid: rentPaid,
      rentDue: rentDue,
      rentStatus: rentStatus
    };

    setBillingLogs(prev => ({
      ...prev,
      [selectedStation]: [newLog, ...(prev[selectedStation] || [])]
    }));

    // Reset Inputs
    setLitres('');
    setAmountPaid('');

    toast.current.show({
      severity: 'success',
      summary: 'Filling Logged',
      detail: `Successfully recorded filling of ${qtyNum}L for ${selectedVehicle}.`,
      life: 3000
    });
  };

  const handleClearAllLogs = () => {
    setBillingLogs(prev => ({
      ...prev,
      [selectedStation]: []
    }));
    toast.current.show({ severity: 'info', summary: 'Logs Cleared', detail: 'All billing logs for this station have been reset.', life: 2000 });
  };

  const handleSettleFuel = (stationId) => {
    setBillingLogs(prev => {
      const stationLogs = prev[stationId] || [];
      const updatedLogs = stationLogs.map(log => ({
        ...log,
        fuelPaid: log.fuelCost,
        fuelDue: 0.00,
        fuelStatus: 'Settled'
      }));
      return {
        ...prev,
        [stationId]: updatedLogs
      };
    });

    toast.current.show({
      severity: 'success',
      summary: 'Fuel Settled',
      detail: 'Successfully settled outstanding fuel amount for the station.',
      life: 2500
    });
  };

  const handleSettleRent = (vehicleNo) => {
    setBillingLogs(prev => {
      const newLogs = { ...prev };
      Object.keys(newLogs).forEach(stationId => {
        newLogs[stationId] = newLogs[stationId].map(log => {
          if (log.vehicleNo === vehicleNo) {
            return {
              ...log,
              rentPaid: log.rent,
              rentDue: 0.00,
              rentStatus: 'Settled'
            };
          }
          return log;
        });
      });
      return newLogs;
    });

    toast.current.show({
      severity: 'success',
      summary: 'Rent Settled',
      detail: 'Successfully settled outstanding rent amount for the vehicle.',
      life: 2500
    });
  };

  const currentStationObj = fuelStationsList.find(s => s.value === selectedStation);

  // Aggregated Fuel Logs (Grouped by Station)
  const aggregatedFuelLogs = Object.keys(billingLogs).map(stationId => {
    const logs = billingLogs[stationId];
    if (!logs || logs.length === 0) return null;
    const stationObj = fuelStationsList.find(s => s.value === stationId);
    
    const totalLitres = logs.reduce((sum, log) => sum + log.quantity, 0);
    const totalFuelCost = logs.reduce((sum, log) => sum + log.fuelCost, 0);
    const totalFuelDue = logs.reduce((sum, log) => sum + log.fuelDue, 0);
    const isSettled = totalFuelDue <= 0;
    
    // count vehicles by type
    const vehicleCounts = {};
    logs.forEach(log => {
      vehicleCounts[log.vehicleType] = (vehicleCounts[log.vehicleType] || 0) + 1;
    });

    return {
      stationId,
      stationName: stationObj ? stationObj.label : 'Unknown Station',
      totalLitres,
      totalFuelCost,
      totalFuelDue,
      isSettled,
      vehicleCounts,
      date: logs[0].date // use latest date
    };
  }).filter(Boolean);

  // Aggregated Rent Logs (Grouped by Vehicle)
  const rentLogsByVehicle = {};
  Object.values(billingLogs).flat().forEach(log => {
    if (log.rent > 0) {
      if (!rentLogsByVehicle[log.vehicleNo]) {
         rentLogsByVehicle[log.vehicleNo] = {
            vehicleNo: log.vehicleNo,
            vehicleType: log.vehicleType,
            owner: log.owner,
            totalDays: 0,
            totalRent: 0,
            totalRentDue: 0,
            date: log.date
         };
      }
      rentLogsByVehicle[log.vehicleNo].totalDays += log.days;
      rentLogsByVehicle[log.vehicleNo].totalRent += log.rent;
      rentLogsByVehicle[log.vehicleNo].totalRentDue += log.rentDue;
    }
  });
  const aggregatedRentLogs = Object.values(rentLogsByVehicle);

  // Live rent calculation for the form preview
  const selectedVehObj = mockVehicles.find(v => v.value === selectedVehicle) || {};
  const selectedVehType = selectedVehObj.type || 'Car';
  const selectedOwner = selectedVehObj.owner || 'Private';
  const isDeptVehicle = selectedOwner === 'Department';
  const rentPerDay = isDeptVehicle ? 0 : (RENT_PER_DAY[selectedVehType] || 0);
  const rentPreview = (Math.max(0, parseInt(noOfDays) || 0)) * rentPerDay;
  const fuelPreview = (parseFloat(litres) || 0) * (parseFloat(rate) || 0);
  const billPreview = fuelPreview + rentPreview;

  return (
    <div className="grid animate-fade-in">
      <Toast ref={toast} />

      {/* Top Header Panel */}
      <div className="col-12 flex align-items-center justify-content-between mb-2">
        <div>
          <h2 className="m-0 font-bold gradient-text text-3xl">Billing & Settlement</h2>
          <p className="text-slate-500 m-0 mt-1 text-sm font-medium">Reconciliation Node • Record fuel refills and vehicle rent, track billing, and settle outstanding dues with owners.</p>
        </div>
      </div>

      {/* Left Side: Record Fuel Filling Card */}
      <div className="col-12 lg:col-4 mb-4 animate-fade-in">
        <Card 
          className="glass-panel border-top-3" 
          style={{ borderTop: '3px solid #14b8a6' }}
          title={
            <div className="flex align-items-center pb-2 border-bottom-1 border-slate-100" style={{ borderBottom: '1px solid #f1f5f9' }}>
              <i className="pi pi-plus-circle text-teal-500 text-lg" style={{ marginRight: '10px' }}></i>
              <span className="text-base font-bold text-slate-800">Record Fuel Filling</span>
            </div>
          }
        >
          <div className="p-fluid flex flex-column gap-3 mt-2">
            
            {/* Fuel Station Selector Inside Form */}
            <div className="field flex flex-column gap-1.5 animate-fade-in">
              <label className="text-xs font-bold text-slate-500">Fuel Station Outlet</label>
              <Dropdown 
                value={selectedStation} 
                options={fuelStationsList} 
                onChange={(e) => setSelectedStation(e.value)} 
                placeholder="Select Outlet" 
                className="font-semibold"
              />
            </div>

            <div className="field flex flex-column gap-1.5">
              <label className="text-xs font-bold text-slate-500 flex align-items-center justify-content-between">
                <span>Authorized Vehicle</span>
                {/* Owner type derived from the selected vehicle number */}
                <span
                  className="text-10px font-extrabold px-2 py-0.5 border-round-pill flex align-items-center gap-1 uppercase tracking-wider"
                  style={isDeptVehicle
                    ? { background: '#eff6ff', color: '#1d4ed8', border: '1px solid #bfdbfe' }
                    : { background: '#f0fdf4', color: '#15803d', border: '1px solid #bbf7d0' }}
                >
                  <i className={`pi ${isDeptVehicle ? 'pi-building' : 'pi-user'} text-9px`}></i>
                  {selectedOwner}
                </span>
              </label>
              <Dropdown
                value={selectedVehicle}
                options={mockVehicles}
                onChange={(e) => setSelectedVehicle(e.value)}
                placeholder="Choose active plate number"
                className="font-semibold"
              />
            </div>

            <div className="field flex flex-column gap-1.5">
              <label className="text-xs font-bold text-slate-500">Fuel Quantity (Litres)</label>
              <InputText
                value={litres}
                onChange={(e) => setLitres(e.target.value)}
                placeholder="E.g. 45"
                className="p-inputtext-sm font-semibold"
                style={{ height: '40px', borderRadius: '8px' }}
              />
            </div>

            {/* No. of Days (auto-filled, editable) + auto rent */}
            <div className="field flex flex-column gap-1.5">
              <label className="text-xs font-bold text-slate-500 flex align-items-center justify-content-between">
                <span>No. of Days</span>
                <span className="text-10px font-semibold text-slate-400">Auto-filled · editable</span>
              </label>
              <InputText
                value={noOfDays}
                onChange={(e) => setNoOfDays(e.target.value.replace(/[^0-9]/g, ''))}
                inputMode="numeric"
                placeholder="E.g. 1"
                className="p-inputtext-sm font-semibold"
                style={{ height: '40px', borderRadius: '8px' }}
              />
            </div>

            {/* Auto-calculated vehicle rent (read-only) */}
            <div className="field flex flex-column gap-1.5">
              <label className="text-xs font-bold text-slate-500 flex align-items-center justify-content-between">
                <span>Vehicle Rent (auto)</span>
                <span className="text-10px font-semibold text-slate-400">
                  {isDeptVehicle ? 'Department vehicle' : `₹${rentPerDay.toLocaleString('en-IN')}/day · ${selectedVehType}`}
                </span>
              </label>
              {isDeptVehicle ? (
                <div
                  className="flex align-items-center gap-2 px-3 font-bold text-blue-700 bg-blue-50 border-round-lg border-1 border-blue-200"
                  style={{ height: '40px' }}
                >
                  <i className="pi pi-info-circle text-xs"></i>
                  <span className="text-xs">No per-day rent for department vehicles</span>
                </div>
              ) : (
                <div
                  className="flex align-items-center justify-content-between px-3 font-bold text-slate-600 bg-slate-100 border-round-lg border-1 border-slate-200"
                  style={{ height: '40px' }}
                >
                  <span className="text-xs text-slate-400">{Math.max(0, parseInt(noOfDays) || 0)} day(s) × ₹{rentPerDay.toLocaleString('en-IN')}</span>
                  <span className="text-sm text-teal-700">₹{rentPreview.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              )}
            </div>

            <div className="field flex flex-column gap-1.5">
              <label className="text-xs font-bold text-slate-500">Amount Paid (₹)</label>
              <InputText
                value={amountPaid}
                onChange={(e) => setAmountPaid(e.target.value)}
                placeholder="E.g. 2500"
                className="p-inputtext-sm font-semibold"
                style={{ height: '40px', borderRadius: '8px' }}
              />
            </div>

            {/* Live refilling math display: fuel + rent */}
            {(fuelPreview > 0 || rentPreview > 0) && (
              <div className="bg-teal-50/50 p-3 border-round-lg border-1 border-teal-100 flex flex-column gap-2 text-xs font-bold text-teal-800 animate-fade-in mt-1">
                <div className="flex justify-content-between text-slate-500 font-semibold">
                  <span>Fuel ({(parseFloat(litres) || 0)}L × ₹{(parseFloat(rate) || 0)})</span>
                  <span>₹{fuelPreview.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-content-between text-slate-500 font-semibold">
                  <span>Rent ({Math.max(0, parseInt(noOfDays) || 0)} day(s))</span>
                  <span>₹{rentPreview.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-content-between align-items-end pt-2 border-top-1 border-teal-100" style={{ borderTop: '1px solid #ccfbf1' }}>
                  <div className="flex flex-column gap-1">
                    <span className="font-semibold text-slate-400">Total Bill</span>
                    <span className="text-base text-teal-900">₹{billPreview.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                  <div className="flex flex-column gap-1 text-right">
                    <span className="font-semibold text-slate-400">Amount Due</span>
                    <span className="text-base text-red-600">₹{Math.max(0, billPreview - (parseFloat(amountPaid) || 0)).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                  </div>
                </div>
              </div>
            )}

            <Button 
              label="Record Fuel Filling" 
              icon="pi pi-check-circle" 
              className="p-button-sm p-button-teal mt-2 py-3"
              style={{ background: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)', border: 'none', borderRadius: '8px', color: '#ffffff' }}
              onClick={handleAddLog}
            />
          </div>
        </Card>
      </div>

      {/* Right Side: Billing Ledger & Metrics */}
      <div className="col-12 lg:col-8 mb-4 animate-fade-in">
        <div className="flex flex-column w-full" style={{ gap: '16px' }}>
          
          {/* Quick Metrics Cards */}
          <div className="flex flex-column md:flex-row gap-3 w-full justify-content-between">
            <div className="flex-1 flex align-items-center gap-3 p-3 bg-white border-1 border-slate-200 border-round-xl shadow-2xs">
              <span className="p-2.5 bg-indigo-50 text-indigo-600 border-circle flex align-items-center justify-content-center" style={{ width: '40px', height: '40px', border: '1px solid #c7d2fe' }}><i className="pi pi-car text-sm"></i></span>
              <div className="flex flex-column">
                <span className="text-10px font-extrabold text-slate-400 uppercase tracking-wider">Number of Vehicles</span>
                <span className="text-base font-bold text-slate-700">{uniqueVehiclesCount}</span>
              </div>
            </div>

            <div className="flex-1 flex align-items-center gap-3 p-3 bg-white border-1 border-slate-200 border-round-xl shadow-2xs animate-fade-in">
              <span className="p-2.5 bg-orange-50 text-orange-600 border-circle flex align-items-center justify-content-center" style={{ width: '40px', height: '40px', border: '1px solid #fed7aa' }}><i className="pi pi-map-marker text-sm"></i></span>
              <div className="flex flex-column">
                <span className="text-10px font-extrabold text-slate-400 uppercase tracking-wider">No of Fuel Stations</span>
                <span className="text-base font-bold text-slate-700">{fuelStationsList.length}</span>
              </div>
            </div>

            <div className="flex-1 flex align-items-center gap-3 p-3 bg-white border-1 border-slate-200 border-round-xl shadow-2xs">
              <span className="p-2.5 bg-teal-50 text-teal-600 border-circle flex align-items-center justify-content-center" style={{ width: '40px', height: '40px', border: '1px solid #b2f5ea' }}><i className="pi pi-filter text-sm"></i></span>
              <div className="flex flex-column">
                <span className="text-10px font-extrabold text-slate-400 uppercase tracking-wider">Dispensed</span>
                <span className="text-base font-bold text-slate-700">{totalLitres.toFixed(1)} Litres</span>
              </div>
            </div>

            <div className="flex-1 flex align-items-center gap-3 p-3 bg-white border-1 border-slate-200 border-round-xl shadow-2xs">
              <span className="p-2.5 bg-red-50 text-red-600 border-circle flex align-items-center justify-content-center" style={{ width: '40px', height: '40px', border: '1px solid #fecaca' }}><i className="pi pi-exclamation-circle text-sm"></i></span>
              <div className="flex flex-column gap-2" style={{ flex: '1 1 0' }}>
                <div className="flex align-items-center justify-content-between bg-red-50 p-2 border-round shadow-2xs">
                  <span className="text-10px font-extrabold text-red-500 uppercase tracking-wider">Fuel Due</span>
                  <span className="text-sm font-bold text-red-600">₹{totalFuelDue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
                <div className="flex align-items-center justify-content-between bg-amber-50 p-2 border-round shadow-2xs">
                  <span className="text-10px font-extrabold text-amber-600 uppercase tracking-wider">Rent Due</span>
                  <span className="text-sm font-bold text-amber-700">₹{totalRentDue.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Logbook List Card */}
          <Card 
            className="glass-panel"
            title={
              <div className="flex align-items-center justify-content-between pb-2 border-bottom-1 border-slate-100" style={{ borderBottom: '1px solid #f1f5f9' }}>
                <div className="flex align-items-center gap-4">
                  <div className="flex align-items-center">
                    <i className="pi pi-history text-teal-600 mr-2.5 text-lg"></i>
                    <span className="text-base font-bold text-slate-800">Logbook</span>
                  </div>
                  <div className="flex bg-slate-100 border-round p-1">
                    <button 
                      className={`border-none px-3 py-1.5 border-round text-xs font-bold cursor-pointer transition-colors ${logType === 'fuel' ? 'bg-white text-indigo-600 shadow-1' : 'bg-transparent text-slate-500 hover:text-slate-700'}`}
                      onClick={() => setLogType('fuel')}
                    >
                      <i className="pi pi-tint mr-1 text-10px"></i>Fuel
                    </button>
                    <button 
                      className={`border-none px-3 py-1.5 border-round text-xs font-bold cursor-pointer transition-colors ${logType === 'rent' ? 'bg-white text-amber-600 shadow-1' : 'bg-transparent text-slate-500 hover:text-slate-700'}`}
                      onClick={() => setLogType('rent')}
                    >
                      <i className="pi pi-calendar mr-1 text-10px"></i>Rent
                    </button>
                  </div>
                </div>
                {activeLogs.length > 0 && (
                  <Button 
                    label="Reset Station Logs" 
                    icon="pi pi-trash" 
                    className="p-button-text p-button-sm text-red-500 font-bold p-0" 
                    onClick={handleClearAllLogs}
                  />
                )}
              </div>
            }
          >
            {(logType === 'fuel' ? aggregatedFuelLogs : aggregatedRentLogs).length === 0 ? (
              <div className="flex flex-column align-items-center justify-content-center py-6 text-center animate-fade-in">
                <span className="p-4 bg-slate-50 text-slate-400 border-circle mb-3 flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
                  <i className="pi pi-history text-3xl"></i>
                </span>
                <h4 className="text-slate-700 m-0 font-bold">No Records Found</h4>
                <p className="text-slate-400 text-xs mt-1.5 max-w-15rem">Enter details on the left form to capture logs and track payment settlement claims.</p>
              </div>
            ) : (
              <div className="flex flex-column mt-2 overflow-y-auto pr-1" style={{ gap: '14px', maxHeight: '380px' }}>
                {logType === 'fuel' ? aggregatedFuelLogs.map((log) => {
                  const isSettled = log.isSettled;
                  return (
                    <div 
                      key={log.stationId}
                      className="p-3 border-round-xl border-1 border-slate-200 bg-white flex flex-column animate-fade-in hover:bg-slate-50/50 transition-all duration-200"
                      style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.01)', overflow: 'hidden' }}
                    >
                      {/* Top Row: Station Identity */}
                      <div className="flex align-items-center gap-2 mb-2 pb-2" style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <span 
                          className="border-circle flex align-items-center justify-content-center flex-shrink-0"
                          style={{ 
                            width: '34px', 
                            height: '34px', 
                            background: isSettled ? '#ecfdf5' : '#fff5f5', 
                            color: isSettled ? '#10b981' : '#ef4444',
                            border: isSettled ? '1px solid #a7f3d0' : '1px solid #fca5a5'
                          }}
                        >
                          <i className="pi pi-map-marker" style={{ fontSize: '13px' }}></i>
                        </span>
                        <span className="font-bold text-slate-800" style={{ fontSize: '13px' }}>{log.stationName}</span>
                        <div className="flex gap-1.5 align-items-center ml-auto">
                          {Object.entries(log.vehicleCounts).map(([type, count]) => (
                            <span key={type} className="text-10px font-bold px-2 py-0.5 border-round bg-slate-100 text-slate-600 flex align-items-center gap-1" style={{ border: '1px solid #cbd5e1' }}>
                              {type} <span className="text-white bg-slate-400 border-circle flex align-items-center justify-content-center font-bold" style={{ fontSize: '9px', width: '14px', height: '14px' }}>{count}</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Bottom Row */}
                      <div className="flex align-items-stretch gap-0" style={{ margin: '0 -2px' }}>
                        <div className="flex align-items-center gap-3 px-2" style={{ flex: '1 1 0', minWidth: 0 }}>
                          <span className="border-round flex align-items-center justify-content-center flex-shrink-0" style={{ width: '32px', height: '32px', background: '#eef2ff', border: '1px solid #e0e7ff', color: '#6366f1' }}>
                            <i className="pi pi-tint" style={{ fontSize: '12px' }}></i>
                          </span>
                          <div className="flex flex-column" style={{ minWidth: 0 }}>
                            <span className="font-bold text-slate-400 uppercase" style={{ fontSize: '10px', letterSpacing: '0.04em' }}>Total Dispensed</span>
                            <span className="font-bold text-slate-700" style={{ fontSize: '14px' }}>
                              {log.totalLitres}L
                            </span>
                            <span className="font-extrabold" style={{ fontSize: '14px', color: '#6366f1' }}>
                              ₹{log.totalFuelCost.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                            </span>
                          </div>
                        </div>
                        
                        <div style={{ width: '1px', background: '#f1f5f9', flexShrink: 0 }}></div>

                        <div className="flex flex-column align-items-end justify-content-center px-2" style={{ flex: '1 1 0', minWidth: 0 }}>
                           <span className="font-bold text-slate-400 uppercase mb-1" style={{ fontSize: '9px', letterSpacing: '0.04em' }}>Payment Status</span>
                           {isSettled ? (
                              <span className="text-10px font-extrabold border-round px-3 py-1.5 uppercase bg-green-50 text-green-700 border-1 flex align-items-center gap-1" style={{ borderColor: '#bbf7d0', borderRadius: '4px' }}>
                                <i className="pi pi-check text-10px"></i> Settled
                              </span>
                           ) : (
                              <div className="flex align-items-center gap-3">
                                <div className="flex flex-column align-items-end">
                                  <span className="text-xs font-bold text-slate-400">Due</span>
                                  <span className="text-sm font-extrabold text-red-500">₹{(log.totalFuelDue || 0).toFixed(2)}</span>
                                </div>
                                <Button label="Settle Now" icon="pi pi-check" className="p-button-outlined p-button-success p-button-xs py-1.5 px-3 text-xs font-bold" style={{ borderRadius: '6px', fontSize: '11px', height: '30px', background: '#ecfdf5', borderColor: '#34d399', color: '#059669', borderWidth: '1px' }} onClick={() => handleSettleFuel(log.stationId)} />
                              </div>
                           )}
                           <span className="text-slate-400 font-medium mt-1" style={{ fontSize: '9px' }}>Latest: {log.date}</span>
                        </div>
                      </div>
                    </div>
                  );
                }) : aggregatedRentLogs.map((log) => {
                  const isSettled = log.totalRentDue <= 0;
                  return (
                    <div 
                      key={log.vehicleNo}
                      className="p-3 border-round-xl border-1 border-slate-200 bg-white flex flex-column animate-fade-in hover:bg-slate-50/50 transition-all duration-200"
                      style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.01)', overflow: 'hidden' }}
                    >
                      {/* Top Row: Vehicle Identity */}
                      <div className="flex align-items-center gap-2 mb-2 pb-2" style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <span 
                          className="border-circle flex align-items-center justify-content-center flex-shrink-0"
                          style={{ 
                            width: '34px', 
                            height: '34px', 
                            background: isSettled ? '#ecfdf5' : '#fff5f5', 
                            color: isSettled ? '#10b981' : '#ef4444',
                            border: isSettled ? '1px solid #a7f3d0' : '1px solid #fca5a5'
                          }}
                        >
                          <i className={`pi ${getVehicleTypeIcon(log.vehicleType)}`} style={{ fontSize: '13px' }}></i>
                        </span>
                        <span className="font-bold text-slate-800" style={{ fontSize: '13px' }}>{log.vehicleNo}</span>
                        <div className="flex gap-1.5 align-items-center ml-auto">
                          {getVehicleTypeTag(log.vehicleType)}
                          {log.owner && (
                            <span
                              className="font-extrabold border-round flex align-items-center gap-1 uppercase"
                              style={{ fontSize: '9px', padding: '2px 6px',
                                ...(log.owner === 'Department'
                                  ? { background: '#eff6ff', color: '#1d4ed8', border: '1px solid #bfdbfe', borderRadius: '4px' }
                                  : { background: '#f0fdf4', color: '#15803d', border: '1px solid #bbf7d0', borderRadius: '4px' })
                              }}
                            >
                              <i className={`pi ${log.owner === 'Department' ? 'pi-building' : 'pi-user'}`} style={{ fontSize: '8px' }}></i>
                              {log.owner}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Bottom Row */}
                      <div className="flex align-items-stretch gap-0" style={{ margin: '0 -2px' }}>
                        <div className="flex align-items-center gap-3 px-2" style={{ flex: '1 1 0', minWidth: 0 }}>
                          <span className="border-round flex align-items-center justify-content-center flex-shrink-0" style={{ width: '32px', height: '32px', background: '#fffbeb', border: '1px solid #fef3c7', color: '#d97706' }}>
                            <i className="pi pi-calendar" style={{ fontSize: '12px' }}></i>
                          </span>
                          <div className="flex flex-column" style={{ minWidth: 0 }}>
                            <span className="font-bold text-slate-400 uppercase" style={{ fontSize: '10px', letterSpacing: '0.04em' }}>Total Deployment</span>
                            <span className="font-bold text-slate-700" style={{ fontSize: '14px' }}>
                              {log.totalDays} {log.totalDays > 1 ? 'Days' : 'Day'}
                            </span>
                            <span className="font-extrabold" style={{ fontSize: '14px', color: '#d97706' }}>
                              ₹{log.totalRent.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                            </span>
                          </div>
                        </div>
                        
                        <div style={{ width: '1px', background: '#f1f5f9', flexShrink: 0 }}></div>

                        <div className="flex flex-column align-items-end justify-content-center px-2" style={{ flex: '1 1 0', minWidth: 0 }}>
                           <span className="font-bold text-slate-400 uppercase mb-1" style={{ fontSize: '9px', letterSpacing: '0.04em' }}>Payment Status</span>
                           {isSettled ? (
                              <span className="text-10px font-extrabold border-round px-3 py-1.5 uppercase bg-green-50 text-green-700 border-1 flex align-items-center gap-1" style={{ borderColor: '#bbf7d0', borderRadius: '4px' }}>
                                <i className="pi pi-check text-10px"></i> Settled
                              </span>
                           ) : (
                              <div className="flex align-items-center gap-3">
                                <div className="flex flex-column align-items-end">
                                  <span className="text-xs font-bold text-slate-400">Due</span>
                                  <span className="text-sm font-extrabold text-amber-600">₹{(log.totalRentDue || 0).toFixed(2)}</span>
                                </div>
                                <Button label="Settle Now" icon="pi pi-check" className="p-button-outlined p-button-warning p-button-xs py-1.5 px-3 text-xs font-bold" style={{ borderRadius: '6px', fontSize: '11px', height: '30px', background: '#fffbeb', borderColor: '#fbbf24', color: '#d97706', borderWidth: '1px' }} onClick={() => handleSettleRent(log.vehicleNo)} />
                              </div>
                           )}
                           <span className="text-slate-400 font-medium mt-1" style={{ fontSize: '9px' }}>Latest: {log.date}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}

export function SectorMagistrateAppointment({ onNext }) {
  return (
    <div className="flex align-items-center justify-content-center min-h-screen text-slate-500 font-medium">
      <h2>Sector Magistrate Appointment Mock</h2>
      <button className="p-button" onClick={() => onNext('dashboard')}>Go Back</button>
    </div>
  );
}
