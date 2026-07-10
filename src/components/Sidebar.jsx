import React from 'react';
import sugamtaLogo from '../assets/sugamta_logo.png';

export default function Sidebar({ activeScreen, setActiveScreen, collapsed, setCollapsed }) {
  const menuItems = [
    {
      id: 'dashboard',
      title: 'Home',
      icon: 'pi pi-home',
      description: 'Real-time KPIs & charts'
    },
    {
      id: 'route-planning',
      title: 'Route Planning',
      icon: 'pi pi-map',
      description: 'Done by RO, Approved by DEO'
    },
    {
      id: 'official-vehicle-req',
      title: 'Add vehicle requirements',
      icon: 'pi pi-id-card',
      description: 'DEO, RO, SO, SM & Observer vehicles'
    },
    {
      id: 'vehicle-requisition',
      title: 'Vehicle Requisition',
      icon: 'pi pi-list-check',
      description: 'Register vehicles by category (RTO)'
    },
    {
      id: 'ro-vehicle-allocation',
      title: 'RO Vehicle Allocation',
      icon: 'pi pi-directions',
      description: 'Assign vehicles to official roles'
    },
    {
      id: 'sector-officer',
      title: 'Sector Officer Appt.',
      icon: 'pi pi-user-edit',
      description: 'Assign blocks & booths'
    },
    {
      id: 'sector-magistrate',
      title: 'Sector Magistrate Appt.',
      icon: 'pi pi-briefcase',
      description: 'Assign magistrates to sectors'
    },
    {
      id: 'vehicle-acquisition',
      title: 'Vehicle Acquisition',
      icon: 'pi pi-car',
      description: 'Departmental & private logs'
    },
    {
      id: 'vehicle-allocation',
      title: 'Vehicle Allocation',
      icon: 'pi pi-directions',
      description: 'Match vehicles to route'
    },
    {
      id: 'transit-log',
      title: 'Transit Log',
      icon: 'pi pi-history',
      description: 'Trip sheet & milometer logs'
    },
    {
      id: 'vehicle-release',
      title: 'Vehicle Release',
      icon: 'pi pi-verified',
      description: 'Final fuel & DSC release'
    },
    {
      id: 'fuel-station',
      title: 'Fuel Station Mapping',
      icon: 'pi pi-map-marker',
      description: 'Assign fuel stations block wise'
    },
    {
      id: 'fuel-billing',
      title: 'Billing & Settlement',
      icon: 'pi pi-wallet',
      description: 'Fuel, rent & dues settlement'
    }
  ];

  const getBadgeStyle = (badge) => ({
    background:
      badge === 'Live'     ? 'rgba(99, 102, 241, 0.2)' :
      badge === 'Active'   ? 'rgba(34, 197, 94, 0.2)'  :
      badge === 'DEO'      ? 'rgba(249, 115, 22, 0.2)' :
      badge === 'Billing'  ? 'rgba(20, 184, 166, 0.2)' :
                             'rgba(234, 179, 8, 0.2)',
    color:
      badge === 'Live'     ? '#818cf8' :
      badge === 'Active'   ? '#4ade80' :
      badge === 'DEO'      ? '#f97316' :
      badge === 'Billing'  ? '#14b8a6' :
                             '#facc15',
    fontSize: '10px'
  });

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        height: '100vh',
        width: collapsed ? '68px' : '240px',
        background: 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)',
        color: '#f8fafc',
        boxShadow: '4px 0 24px rgba(0,0,0,0.15)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        transition: 'width 0.25s cubic-bezier(0.4,0,0.2,1)',
        overflowX: 'hidden',
        overflowY: 'auto',
        zIndex: 1000,
        flexShrink: 0
      }}
    >
      <div>
        {/* Brand / Logo + Toggle */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: collapsed ? 'center' : 'space-between',
            padding: collapsed ? '20px 0 20px' : '20px 16px 20px',
            borderBottom: '1px solid #1e293b',
            gap: '12px'
          }}
        >
          {/* Logo icon always visible */}
          <div
            style={{
              width: '42px', height: '42px', flexShrink: 0,
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              overflow: 'hidden',
              background: '#ffffff',
              boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
            }}
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <img src={sugamtaLogo} alt="Sugamta Logo" style={{ width: '85%', height: '85%', objectFit: 'contain' }} />
          </div>

          {/* Brand text — hidden when collapsed */}
          {!collapsed && (
            <div style={{ flex: 1, minWidth: 0 }}>
              <h4 style={{ margin: 0, color: '#fff', fontWeight: 700, fontSize: '1.05rem', whiteSpace: 'nowrap' }}>Sugamta</h4>
            </div>
          )}

          {/* Collapse toggle button (only visible when expanded) */}
          {!collapsed && (
            <button
              onClick={() => setCollapsed(true)}
              title="Collapse sidebar"
              style={{
                background: 'transparent',
                border: 'none',
                color: '#64748b',
                cursor: 'pointer',
                padding: '4px',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'color 0.2s'
              }}
            >
              <i className="pi pi-angle-double-left" style={{ fontSize: '14px' }}></i>
            </button>
          )}
        </div>

        {/* Expand button when collapsed */}
        {collapsed && (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0 4px' }}>
            <button
              onClick={() => setCollapsed(false)}
              title="Expand sidebar"
              style={{
                background: 'transparent', border: 'none', color: '#64748b',
                cursor: 'pointer', padding: '4px', borderRadius: '6px',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}
            >
              <i className="pi pi-angle-double-right" style={{ fontSize: '14px' }}></i>
            </button>
          </div>
        )}

        {/* Navigation Menu */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '12px', padding: collapsed ? '0 6px' : '0 8px' }}>
          {menuItems.map((item) => {
            const isActive = activeScreen === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setActiveScreen(item.id)}
                title={collapsed ? item.title : undefined}
                style={{
                  display: 'flex',
                  alignItems: collapsed ? 'center' : 'flex-start',
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  gap: '12px',
                  padding: collapsed ? '10px 0' : '10px 12px',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  background: isActive
                    ? 'linear-gradient(90deg, rgba(99,102,241,0.18) 0%, rgba(99,102,241,0.07) 100%)'
                    : 'transparent',
                  borderLeft: isActive ? '3px solid #818cf8' : '3px solid transparent',
                  transition: 'all 0.2s cubic-bezier(0.4,0,0.2,1)',
                  color: isActive ? '#c7d2fe' : '#94a3b8',
                  position: 'relative'
                }}
                onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
                onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
              >
                {/* Icon — always visible */}
                <i
                  className={`${item.icon}`}
                  style={{
                    fontSize: '17px',
                    color: isActive ? '#818cf8' : '#94a3b8',
                    flexShrink: 0,
                    marginTop: collapsed ? 0 : '2px'
                  }}
                ></i>

                {/* Text + badge — hidden when collapsed */}
                {!collapsed && (
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontWeight: 600, fontSize: '13px', whiteSpace: 'nowrap' }}>{item.title}</span>
                      {item.badge && (
                        <span
                          style={{
                            ...getBadgeStyle(item.badge),
                            padding: '1px 7px',
                            borderRadius: '6px',
                            fontWeight: 700,
                            marginLeft: '6px'
                          }}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <span style={{ fontSize: '11px', color: '#64748b', display: 'block', marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {item.description}
                    </span>
                  </div>
                )}

                {/* Active dot for collapsed mode */}
                {collapsed && isActive && (
                  <span style={{
                    position: 'absolute', right: '4px', top: '50%', transform: 'translateY(-50%)',
                    width: '6px', height: '6px', borderRadius: '50%', background: '#818cf8'
                  }}></span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* No user profile here — moved to top header */}
    </div>
  );
}
