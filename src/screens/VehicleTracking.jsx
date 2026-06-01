import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Dropdown } from 'primereact/dropdown';
import { MP_DISTRICTS, MP_VIEWBOX } from '../data/mpDistricts';

/* ============================================================
   STATE VEHICLE TRACKING  (State heads' live command view)
   - Real Madhya Pradesh district map (SVG)
   - Drill-down: State > District > Block > Sector with animated zoom
   - Each sector has 2-4 routes; each route runs through 8-12 polling
     booths (villages) from a Vitran Kendra. A vehicle glides per route.
   NOTE: positions/telemetry are mocked. A real GPS/websocket feed would
   replace the SIMULATED LIVE FEED block below.
   ============================================================ */

const { width: W, height: H } = MP_VIEWBOX;

const STATUS = {
  'In Transit': { color: '#6366f1', icon: 'pi-send' },
  'At Booth':   { color: '#f59e0b', icon: 'pi-flag' },
  'Returning':  { color: '#8b5cf6', icon: 'pi-replay' },
  'Idle':       { color: '#64748b', icon: 'pi-pause' },
  'Offline':    { color: '#ef4444', icon: 'pi-times-circle' }
};
const STATUS_KEYS = Object.keys(STATUS);
const ROUTE_COLORS = ['#6366f1', '#10b981', '#ec4899', '#f59e0b'];

// Real Dhar district blocks (13). Other districts get generic blocks.
const DHAR_BLOCKS = ['Dhar', 'Badnawar', 'Sardarpur', 'Kukshi', 'Gandhwani', 'Manawar', 'Dharampuri', 'Nisarpur', 'Nalchha', 'Tirla', 'Dahi', 'Umarban', 'Bagh'];
const GENERIC_BLOCKS = ['Central', 'Rural', 'North', 'South', 'East'];

const DEPLOY_DISTRICTS = ['Dhar', 'Indore', 'Bhopal', 'Ujjain', 'Gwalior', 'Jabalpur', 'Sagar', 'Rewa'];
const VEHICLE_TYPES = ['Bus', 'Car', 'Loading van', 'Minibus'];
const VEHICLE_ICON = { 'Bus': 'pi-truck', 'Minibus': 'pi-truck', 'Car': 'pi-car', 'Loading van': 'pi-truck' };

// Pool of plausible village / polling-booth names
const VILLAGES = ['Barkhera', 'Khajuri', 'Phanda', 'Ratibad', 'Misrod', 'Govindpura', 'Kolar', 'Habibganj', 'Bairagarh', 'Awadhpuri', 'Gandhinagar', 'Karond', 'Bhayana', 'Sujalpur', 'Kankariya', 'Pipalya', 'Chhapra', 'Kotra', 'Amjhera', 'Tanda', 'Lebad', 'Dhamnod', 'Gujari', 'Rajod', 'Bakaner', 'Kesur', 'Digthan', 'Nagda', 'Sulibardi', 'Mardana', 'Sagwal', 'Kanwan', 'Balwari', 'Jhakroda', 'Borlai', 'Tonki', 'Pithampur', 'Dattigaon'];

// deterministic pseudo-random (stable across renders)
const hashStr = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0); };
const rng = (seed) => { let x = seed || 1; return () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return ((x >>> 0) % 100000) / 100000; }; };

const pathBBox = (d) => {
  const nums = (d.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
  let minx = Infinity, miny = Infinity, maxx = -Infinity, maxy = -Infinity;
  for (let i = 0; i + 1 < nums.length; i += 2) {
    const x = nums[i], y = nums[i + 1];
    if (x < minx) minx = x; if (x > maxx) maxx = x;
    if (y < miny) miny = y; if (y > maxy) maxy = y;
  }
  return { x: minx, y: miny, w: maxx - minx, h: maxy - miny };
};

const fitBBox = (b, pad = 0.14) => {
  const px = b.w * pad, py = b.h * pad;
  const x = b.x - px, y = b.y - py, w = b.w + 2 * px, h = b.h + 2 * py;
  const s = Math.min(W / w, H / h);
  const tx = -x * s + (W - w * s) / 2;
  const ty = -y * s + (H - h * s) / 2;
  return { s, tx, ty };
};
const easeInOutCubic = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const lerp = (a, b, t) => a + (b - a) * t;

// White halo behind dark label text so it stays legible on any map fill.
// Keep the stroke thin — a thick halo on small (viewBox-scaled) text reads as blur.
const labelHalo = { paintOrder: 'stroke', stroke: '#ffffff', strokeWidth: 1.4, strokeLinejoin: 'round', strokeLinecap: 'round' };
const labelHaloThin = { paintOrder: 'stroke', stroke: '#ffffff', strokeWidth: 1, strokeLinejoin: 'round', strokeLinecap: 'round' };

export default function VehicleTracking({ onNavigate }) {
  const districtIndex = useMemo(() => {
    const map = {};
    MP_DISTRICTS.forEach(d => { map[d.name] = { ...d, bbox: pathBBox(d.path) }; });
    return map;
  }, []);

  // -------- generate deployment tree (district>block>sector) + routes (with booths) --------
  const { routesSeed, tree } = useMemo(() => {
    const routes = [];           // flat list of route objects
    const tree = {};             // district -> { blocks: { block -> [sectors] } }

    DEPLOY_DISTRICTS.forEach((dName, di) => {
      const dObj = districtIndex[dName];
      if (!dObj) return;
      const bb = dObj.bbox;
      const r = rng(hashStr(dName));
      const blockNames = dName === 'Dhar' ? DHAR_BLOCKS : GENERIC_BLOCKS.slice(0, 2 + Math.floor(r() * 3)).map(b => `${dName} ${b}`);
      tree[dName] = { blocks: {} };

      blockNames.forEach((bName, bi) => {
        const br = rng(hashStr(dName + bName));
        // block anchor inside district bbox
        const ax = bb.x + bb.w * (0.18 + 0.64 * br());
        const ay = bb.y + bb.h * (0.18 + 0.64 * br());
        const nSectors = 2 + Math.floor(br() * 2); // 2-3
        const sectors = [];

        for (let si = 0; si < nSectors; si++) {
          const sName = `Sector 0${si + 1}`;
          sectors.push(sName);
          const sr = rng(hashStr(dName + bName + sName));
          // Vitran Kendra (hub) for this sector, near block anchor
          const kx = ax + bb.w * 0.12 * (sr() - 0.5);
          const ky = ay + bb.h * 0.12 * (sr() - 0.5);

          const nRoutes = 2 + Math.floor(sr() * 3);  // 2-4 routes
          const nBooths = 8 + Math.floor(sr() * 5);  // 8-12 booths
          // distribute booths across routes (each route >= 2 booths)
          const perRoute = [];
          let remaining = nBooths;
          for (let i = 0; i < nRoutes; i++) {
            const left = nRoutes - i;
            if (i === nRoutes - 1) { perRoute.push(remaining); break; }
            const minForOthers = (left - 1) * 2;            // others still need >= 2 each
            let take = Math.round(remaining / left + (sr() - 0.5));
            take = Math.max(2, Math.min(take, remaining - minForOthers));
            perRoute.push(take);
            remaining -= take;
          }
          // village name picker (unique-ish within sector)
          const startIdx = Math.floor(sr() * VILLAGES.length);
          let vptr = 0;
          const cluster = Math.max(bb.w, bb.h) * 0.07; // spatial spread of the sector

          for (let ri = 0; ri < nRoutes; ri++) {
            const rr = rng(hashStr(dName + bName + sName + ri));
            // route heads out in a direction; booths sequenced along it
            const dir = (ri / nRoutes) * Math.PI * 2 + rr() * 0.6;
            const booths = [];
            const count = perRoute[ri] || 2;
            for (let k = 0; k < count; k++) {
              const dist = cluster * (0.25 + 0.75 * ((k + 1) / count));
              const wobble = (rr() - 0.5) * cluster * 0.4;
              booths.push({
                name: VILLAGES[(startIdx + vptr++) % VILLAGES.length],
                no: 100 + ri * 20 + k,
                x: kx + Math.cos(dir) * dist + Math.cos(dir + 1.57) * wobble,
                y: ky + Math.sin(dir) * dist + Math.sin(dir + 1.57) * wobble
              });
            }
            const status = STATUS_KEYS[Math.floor(rr() * STATUS_KEYS.length)];
            routes.push({
              id: `${dName}-${bi}-${si}-${ri}`,
              district: dName, block: bName, sector: sName,
              routeName: `Route ${ri + 1}`,
              color: ROUTE_COLORS[ri % ROUTE_COLORS.length],
              plate: `MP${10 + di}-${String.fromCharCode(65 + (bi % 26))}${String.fromCharCode(65 + ri)}-${1000 + bi * 11 + si * 5 + ri}`,
              type: VEHICLE_TYPES[Math.floor(rr() * VEHICLE_TYPES.length)],
              status,
              kx, ky, ax, ay,
              booths,
              progress: rr() // 0..1 position along the route
            });
          }
        }
        tree[dName].blocks[bName] = sectors;
      });
    });
    return { routesSeed: routes, tree };
  }, [districtIndex]);

  const [routes, setRoutes] = useState(routesSeed);
  const [lastUpdate, setLastUpdate] = useState(0);

  // -------- SIMULATED LIVE FEED (replace with real telemetry) --------
  useEffect(() => {
    const move = setInterval(() => {
      setRoutes(prev => prev.map(rt => {
        if (rt.status === 'Offline' || rt.status === 'Idle') return rt;
        let p = rt.progress + 0.06;
        if (p > 1) p = 0;
        return { ...rt, progress: p };
      }));
      setLastUpdate(0);
    }, 1500);
    const ageing = setInterval(() => setLastUpdate(s => s + 1), 1000);
    const churn = setInterval(() => {
      setRoutes(prev => {
        const i = Math.floor((Date.now() / 1000) % prev.length);
        return prev.map((rt, idx) => idx === i ? { ...rt, status: STATUS_KEYS[(STATUS_KEYS.indexOf(rt.status) + 1) % STATUS_KEYS.length] } : rt);
      });
    }, 3500);
    return () => { clearInterval(move); clearInterval(ageing); clearInterval(churn); };
  }, []);

  // -------- selection --------
  const [district, setDistrict] = useState(null);
  const [block, setBlock] = useState(null);
  const [sector, setSector] = useState(null);
  const level = sector ? 'sector' : block ? 'block' : district ? 'district' : 'state';

  const districtOptions = DEPLOY_DISTRICTS.map(d => ({ label: d, value: d }));
  const blockOptions = district && tree[district] ? Object.keys(tree[district].blocks).map(b => ({ label: b.replace(`${district} `, ''), value: b })) : [];
  const sectorOptions = district && block && tree[district] ? (tree[district].blocks[block] || []).map(s => ({ label: s, value: s })) : [];

  // routes in current scope (one route == one tracked vehicle)
  const scoped = useMemo(() => routes.filter(rt =>
    (!district || rt.district === district) &&
    (!block || rt.block === block) &&
    (!sector || rt.sector === sector)
  ), [routes, district, block, sector]);

  const counts = useMemo(() => {
    const c = {}; STATUS_KEYS.forEach(k => c[k] = 0);
    scoped.forEach(rt => { c[rt.status]++; });
    return c;
  }, [scoped]);

  const districtCounts = useMemo(() => {
    const c = {}; routes.forEach(rt => { c[rt.district] = (c[rt.district] || 0) + 1; });
    return c;
  }, [routes]);
  const maxDistrictCount = Math.max(1, ...Object.values(districtCounts));

  // vehicle point along a route polyline [kendra, ...booths] at progress p
  const vehiclePoint = (rt) => {
    const pts = [{ x: rt.kx, y: rt.ky }, ...rt.booths];
    const segs = pts.length - 1;
    const f = Math.min(0.999, Math.max(0, rt.progress)) * segs;
    const i = Math.floor(f);
    const t = f - i;
    return { x: lerp(pts[i].x, pts[i + 1].x, t), y: lerp(pts[i].y, pts[i + 1].y, t) };
  };

  // -------- zoom target --------
  const targetTf = useMemo(() => {
    if (level === 'state') return fitBBox({ x: 0, y: 0, w: W, h: H }, 0.02);
    if (level === 'district') return fitBBox(districtIndex[district].bbox);
    // block/sector: fit around relevant kendra + booths
    const rel = routes.filter(rt => rt.district === district && (level === 'sector' ? rt.block === block && rt.sector === sector : rt.block === block));
    if (!rel.length) return fitBBox(districtIndex[district].bbox);
    let minx = Infinity, miny = Infinity, maxx = -Infinity, maxy = -Infinity;
    rel.forEach(rt => {
      [{ x: rt.kx, y: rt.ky }, ...rt.booths].forEach(p => {
        minx = Math.min(minx, p.x); maxx = Math.max(maxx, p.x);
        miny = Math.min(miny, p.y); maxy = Math.max(maxy, p.y);
      });
    });
    return fitBBox({ x: minx, y: miny, w: maxx - minx, h: maxy - miny }, 0.25);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level, district, block, sector, districtIndex]);

  // -------- animated transform (rAF tween) --------
  const [tf, setTf] = useState(() => fitBBox({ x: 0, y: 0, w: W, h: H }, 0.02));
  const tfRef = useRef(tf); tfRef.current = tf;
  const rafRef = useRef();
  const targetKey = `${level}|${district}|${block}|${sector}`;
  useEffect(() => {
    const from = tfRef.current, to = targetTf, dur = 700;
    let start = null;
    cancelAnimationFrame(rafRef.current);
    const step = (ts) => {
      if (start === null) start = ts;
      const p = Math.min(1, (ts - start) / dur);
      const e = easeInOutCubic(p);
      setTf({ s: from.s + (to.s - from.s) * e, tx: from.tx + (to.tx - from.tx) * e, ty: from.ty + (to.ty - from.ty) * e });
      if (p < 1) rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetKey]);

  const px = (x) => x * tf.s + tf.tx;
  const py = (y) => y * tf.s + tf.ty;

  const selectDistrict = (d) => { setDistrict(d); setBlock(null); setSector(null); };
  const selectBlock = (b) => { setBlock(b); setSector(null); };
  const resetTo = (lvl) => {
    if (lvl === 'state') { setDistrict(null); setBlock(null); setSector(null); }
    else if (lvl === 'district') { setBlock(null); setSector(null); }
    else if (lvl === 'block') { setSector(null); }
  };

  const totalReporting = scoped.filter(rt => rt.status !== 'Offline').length;
  const sectorBoothCount = level === 'sector' ? scoped.reduce((a, rt) => a + rt.booths.length, 0) : 0;

  return (
    <div className="grid animate-fade-in">
      {/* Header */}
      <div className="col-12 flex align-items-center justify-content-between mb-2 flex-wrap gap-2">
        <div>
          <button
            type="button"
            onClick={() => onNavigate && onNavigate('dashboard')}
            className="flex align-items-center gap-1 border-none bg-transparent cursor-pointer text-xs font-bold text-slate-400 hover:text-indigo-600 p-0 mb-1"
          >
            <i className="pi pi-arrow-left text-xs"></i> Back to Dashboard
          </button>
          <h2 className="m-0 font-bold gradient-text text-3xl">State Vehicle Tracking</h2>
          <p className="text-slate-500 m-0 mt-1 text-sm font-medium">Live deployment across Madhya Pradesh • Drill into District → Block → Sector → Routes & Booths.</p>
        </div>
        <div className="flex align-items-center gap-2 bg-white px-3 py-2 border-round-xl border-1 border-slate-200 shadow-2xs">
          <span className="gps-pulse-dot bg-green-500" style={{ width: '8px', height: '8px', background: '#22c55e' }}></span>
          <span className="text-xs font-bold text-slate-600">LIVE</span>
          <span className="text-10px font-semibold text-slate-400">· updated {lastUpdate === 0 ? 'just now' : `${lastUpdate}s ago`}</span>
        </div>
      </div>

      {/* Breadcrumb + selectors */}
      <div className="col-12 mb-3">
        <div className="bg-white p-3 border-round-xl shadow-2xs border-1 border-slate-200 flex flex-column gap-3">
          <div className="flex align-items-center gap-2 flex-wrap text-sm font-bold">
            <span className="cursor-pointer flex align-items-center gap-1" style={{ color: level === 'state' ? '#4f46e5' : '#64748b' }} onClick={() => resetTo('state')}><i className="pi pi-map text-xs"></i> Madhya Pradesh</span>
            {district && (<><i className="pi pi-angle-right text-slate-300 text-xs"></i><span className="cursor-pointer" style={{ color: level === 'district' ? '#4f46e5' : '#64748b' }} onClick={() => resetTo('district')}>{district}</span></>)}
            {block && (<><i className="pi pi-angle-right text-slate-300 text-xs"></i><span className="cursor-pointer" style={{ color: level === 'block' ? '#4f46e5' : '#64748b' }} onClick={() => resetTo('block')}>{block.replace(`${district} `, '')}</span></>)}
            {sector && (<><i className="pi pi-angle-right text-slate-300 text-xs"></i><span style={{ color: '#4f46e5' }}>{sector}</span></>)}
          </div>
          <div className="flex gap-3 flex-wrap align-items-end">
            <div className="flex flex-column gap-1">
              <label className="text-10px font-bold uppercase tracking-wider text-slate-400">District</label>
              <Dropdown value={district} options={districtOptions} onChange={(e) => selectDistrict(e.value)} placeholder="Select District" showClear className="p-inputtext-sm font-semibold" style={{ width: '200px' }} />
            </div>
            <div className="flex flex-column gap-1">
              <label className="text-10px font-bold uppercase tracking-wider text-slate-400">Block {district === 'Dhar' && <span className="text-slate-300">(13)</span>}</label>
              <Dropdown value={block} options={blockOptions} onChange={(e) => selectBlock(e.value)} placeholder={district ? 'Select Block' : '— select district —'} disabled={!district} showClear filter className="p-inputtext-sm font-semibold" style={{ width: '200px' }} />
            </div>
            <div className="flex flex-column gap-1">
              <label className="text-10px font-bold uppercase tracking-wider text-slate-400">Sector</label>
              <Dropdown value={sector} options={sectorOptions} onChange={(e) => setSector(e.value)} placeholder={block ? 'Select Sector' : '— select block —'} disabled={!block} showClear className="p-inputtext-sm font-semibold" style={{ width: '180px' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Map + summary rail */}
      <div className="col-12 lg:col-8 mb-3">
        <div className="bg-white border-round-xl shadow-2xs border-1 border-slate-200 overflow-hidden" style={{ position: 'relative' }}>
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '560px', display: 'block', background: 'linear-gradient(180deg,#f8fafc 0%,#eef2ff 100%)' }}>
            {/* Map layer */}
            <g transform={`translate(${tf.tx} ${tf.ty}) scale(${tf.s})`}>
              {MP_DISTRICTS.map(d => {
                const deployed = DEPLOY_DISTRICTS.includes(d.name);
                const isSel = d.name === district;
                const intensity = deployed ? 0.25 + 0.55 * ((districtCounts[d.name] || 0) / maxDistrictCount) : 0;
                const fill = isSel ? '#6366f1' : deployed ? `rgba(99,102,241,${intensity.toFixed(2)})` : '#e9eef5';
                return (
                  <path key={d.name} d={d.path} fill={fill} stroke={isSel ? '#4338ca' : '#cbd5e1'} strokeWidth={isSel ? 1.4 : 0.6} vectorEffect="non-scaling-stroke"
                    style={{ cursor: deployed ? 'pointer' : 'default', transition: 'fill 0.3s' }} onClick={() => { if (deployed) selectDistrict(d.name); }}>
                    <title>{d.name}{deployed ? ` — ${districtCounts[d.name] || 0} routes` : ''}</title>
                  </path>
                );
              })}
            </g>

            {/* Overlay layer (constant-size, projected) */}
            <g>
              {/* STATE: district bubbles */}
              {level === 'state' && DEPLOY_DISTRICTS.map(dName => {
                const d = districtIndex[dName]; if (!d) return null;
                const cx = px(d.cx), cy = py(d.cy);
                return (
                  <g key={dName} style={{ cursor: 'pointer' }} onClick={() => selectDistrict(dName)}>
                    <circle cx={cx} cy={cy} r={13} fill="#4f46e5" stroke="#fff" strokeWidth={2} />
                    <text x={cx} y={cy + 3.5} textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">{districtCounts[dName] || 0}</text>
                    <text x={cx} y={cy + 24} textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e293b" style={labelHalo}>{dName}</text>
                  </g>
                );
              })}

              {/* DISTRICT: block pins */}
              {level === 'district' && Object.keys(tree[district].blocks).map(bName => {
                const anchor = routes.find(rt => rt.block === bName);
                if (!anchor) return null;
                const cx = px(anchor.ax), cy = py(anchor.ay);
                const n = routes.filter(rt => rt.block === bName).length;
                return (
                  <g key={bName} style={{ cursor: 'pointer' }} onClick={() => selectBlock(bName)}>
                    <circle cx={cx} cy={cy} r={11} fill="#0ea5e9" stroke="#fff" strokeWidth={2} />
                    <text x={cx} y={cy + 3} textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">{n}</text>
                    <text x={cx} y={cy - 16} textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e293b" style={labelHalo}>{bName.replace(`${district} `, '')}</text>
                  </g>
                );
              })}

              {/* BLOCK: sector pins + faint vehicle dots */}
              {level === 'block' && tree[district].blocks[block].map(sName => {
                const anchor = routes.find(rt => rt.block === block && rt.sector === sName);
                if (!anchor) return null;
                const cx = px(anchor.kx), cy = py(anchor.ky);
                const n = routes.filter(rt => rt.block === block && rt.sector === sName).length;
                return (
                  <g key={sName} style={{ cursor: 'pointer' }} onClick={() => setSector(sName)}>
                    <circle cx={cx} cy={cy} r={10} fill="#8b5cf6" stroke="#fff" strokeWidth={2} />
                    <text x={cx} y={cy + 3} textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">{n}</text>
                    <text x={cx} y={cy - 15} textAnchor="middle" fontSize="11" fontWeight="800" fill="#1e293b" style={labelHalo}>{sName} · {n} routes</text>
                  </g>
                );
              })}
              {level === 'block' && scoped.map(rt => { const p = vehiclePoint(rt); return <circle key={rt.id} cx={px(p.x)} cy={py(p.y)} r={3.5} fill={STATUS[rt.status].color} opacity={0.85} />; })}

              {/* SECTOR: routes (polylines) + booths (villages) + vehicles */}
              {level === 'sector' && (
                <>
                  {/* Vitran Kendra hub (shared start) */}
                  {scoped[0] && (
                    <g>
                      <rect x={px(scoped[0].kx) - 6} y={py(scoped[0].ky) - 6} width={12} height={12} rx={2} fill="#1e293b" stroke="#fff" strokeWidth={1.5} transform={`rotate(45 ${px(scoped[0].kx)} ${py(scoped[0].ky)})`} />
                      <text x={px(scoped[0].kx)} y={py(scoped[0].ky) - 15} textAnchor="middle" fontSize="10" fontWeight="800" fill="#1e293b" style={labelHalo}>Vitran Kendra</text>
                    </g>
                  )}
                  {/* route polylines */}
                  {scoped.map(rt => {
                    const pts = [{ x: rt.kx, y: rt.ky }, ...rt.booths];
                    const dStr = 'M' + pts.map(p => `${px(p.x)},${py(p.y)}`).join('L');
                    return <path key={`l-${rt.id}`} d={dStr} fill="none" stroke={rt.color} strokeWidth={2} strokeLinejoin="round" strokeDasharray="1 6" strokeLinecap="round" opacity={0.7} />;
                  })}
                  {/* booths (villages) */}
                  {scoped.map(rt => rt.booths.map((b, k) => (
                    <g key={`b-${rt.id}-${k}`}>
                      <circle cx={px(b.x)} cy={py(b.y)} r={4} fill="#fff" stroke={rt.color} strokeWidth={2} />
                      <text x={px(b.x)} y={py(b.y) - 7} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1e293b" style={labelHaloThin}>{b.name}</text>
                    </g>
                  )))}
                  {/* vehicles gliding per route */}
                  {scoped.map(rt => {
                    const p = vehiclePoint(rt); const sc = STATUS[rt.status];
                    return (
                      <g key={`v-${rt.id}`} style={{ transition: 'transform 1.4s linear' }} transform={`translate(${px(p.x)} ${py(p.y)})`}>
                        {rt.status !== 'Offline' && rt.status !== 'Idle' && <circle r={13} fill={sc.color} opacity={0.18}><animate attributeName="r" values="9;16;9" dur="2s" repeatCount="indefinite" /></circle>}
                        <circle r={8} fill={sc.color} stroke="#fff" strokeWidth={2} />
                        <text y={3} textAnchor="middle" fontSize="8" fontWeight="800" fill="#fff">{rt.routeName.replace('Route ', 'R')}</text>
                      </g>
                    );
                  })}
                </>
              )}
            </g>
          </svg>

          {/* Legend */}
          <div className="flex gap-3 flex-wrap px-3 py-2 border-top-1 border-slate-100" style={{ borderTop: '1px solid #f1f5f9' }}>
            {STATUS_KEYS.map(k => (
              <span key={k} className="flex align-items-center gap-1 text-10px font-bold text-slate-500"><span className="border-circle" style={{ width: '8px', height: '8px', background: STATUS[k].color }}></span>{k}</span>
            ))}
            <span className="text-10px font-semibold text-slate-300 ml-auto">{level === 'sector' ? `${sectorBoothCount} polling booths · ${scoped.length} routes` : level === 'state' ? 'Tap a highlighted district to drill in' : 'Tap a pin to drill in · breadcrumb to zoom out'}</span>
          </div>
        </div>
      </div>

      {/* Summary rail */}
      <div className="col-12 lg:col-4 mb-3">
        <div className="flex flex-column gap-3">
          {/* status summary */}
          <div className="bg-white p-3 border-round-xl shadow-2xs border-1 border-slate-200">
            <div className="flex align-items-center justify-content-between mb-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">{level === 'state' ? 'Statewide' : (sector || block?.replace(`${district} `, '') || district)}</span>
              <span className="text-10px font-bold text-green-600">{totalReporting}/{scoped.length} reporting</span>
            </div>
            <div className="flex flex-column gap-2">
              {STATUS_KEYS.map(k => {
                const n = counts[k];
                const pct = scoped.length ? Math.round((n / scoped.length) * 100) : 0;
                return (
                  <div key={k} className="flex align-items-center gap-2">
                    <span className="border-circle flex-shrink-0" style={{ width: '9px', height: '9px', background: STATUS[k].color }}></span>
                    <span className="text-xs font-bold text-slate-600" style={{ width: '78px' }}>{k}</span>
                    <div className="flex-1 bg-slate-100 border-round-pill overflow-hidden" style={{ height: '7px' }}><div style={{ width: `${pct}%`, height: '100%', background: STATUS[k].color, transition: 'width 0.4s' }}></div></div>
                    <span className="text-xs font-extrabold text-slate-700" style={{ width: '22px', textAlign: 'right' }}>{n}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTOR: routes with their booths (villages) */}
          {level === 'sector' ? (
            <div className="bg-white p-3 border-round-xl shadow-2xs border-1 border-slate-200">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Routes in {sector} ({scoped.length})</span>
              <div className="flex flex-column gap-2 mt-2 overflow-y-auto pr-1" style={{ maxHeight: '340px' }}>
                {scoped.map(rt => {
                  const sc = STATUS[rt.status];
                  return (
                    <div key={rt.id} className="border-round-lg border-1 border-slate-100 p-2" style={{ borderLeft: `4px solid ${rt.color}` }}>
                      <div className="flex align-items-center gap-2">
                        <span className="border-circle flex align-items-center justify-content-center flex-shrink-0" style={{ width: '26px', height: '26px', background: `${rt.color}1a`, color: rt.color }}><i className={`pi ${VEHICLE_ICON[rt.type] || 'pi-car'} text-xs`}></i></span>
                        <div className="flex flex-column" style={{ lineHeight: 1.2 }}>
                          <span className="text-xs font-extrabold text-slate-700">{rt.routeName} · {rt.plate}</span>
                          <span className="text-10px font-medium text-slate-400">{rt.type} · {rt.booths.length} booths</span>
                        </div>
                        <span className="ml-auto text-10px font-extrabold px-2 py-0.5 border-round-pill" style={{ background: `${sc.color}1a`, color: sc.color }}>{rt.status}</span>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {rt.booths.map((b, k) => (
                          <span key={k} className="text-10px font-semibold px-2 py-0.5 border-round-pill bg-slate-50 text-slate-500 border-1 border-slate-200">{b.no} {b.name}</span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* other levels: tracked-vehicle list */
            <div className="bg-white p-3 border-round-xl shadow-2xs border-1 border-slate-200">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Vehicles / Routes ({scoped.length})</span>
              <div className="flex flex-column gap-2 mt-2 overflow-y-auto pr-1" style={{ maxHeight: '320px' }}>
                {scoped.length === 0 && <span className="text-xs text-slate-400 font-medium py-3 text-center">No routes in this scope.</span>}
                {scoped.map(rt => {
                  const sc = STATUS[rt.status];
                  return (
                    <div key={rt.id} className="flex align-items-center gap-2 p-2 border-round-lg border-1 border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer"
                      onClick={() => { selectDistrict(rt.district); setBlock(rt.block); setSector(rt.sector); }}>
                      <span className="border-circle flex align-items-center justify-content-center flex-shrink-0" style={{ width: '30px', height: '30px', background: `${sc.color}1a`, color: sc.color }}><i className={`pi ${VEHICLE_ICON[rt.type] || 'pi-car'} text-xs`}></i></span>
                      <div className="flex flex-column" style={{ lineHeight: 1.25 }}>
                        <span className="text-xs font-bold text-slate-700">{rt.plate}</span>
                        <span className="text-10px font-medium text-slate-400">{rt.district} · {rt.block.replace(`${rt.district} `, '')} · {rt.sector}</span>
                      </div>
                      <span className="ml-auto text-10px font-extrabold px-2 py-0.5 border-round-pill" style={{ background: `${sc.color}1a`, color: sc.color }}>{rt.status}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
