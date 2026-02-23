import { useState, useEffect } from "react";

// ── Palette & theme ────────────────────────────────────────────────────────
const C = {
  bg:       "#0d0f14",
  surface:  "#141720",
  card:     "#1a1e2a",
  border:   "#252a38",
  accent:   "#f59e0b",
  accentDim:"#78501a",
  green:    "#22c55e",
  red:      "#ef4444",
  blue:     "#3b82f6",
  purple:   "#a855f7",
  text:     "#e2e8f0",
  muted:    "#64748b",
  light:    "#94a3b8",
};

// ── Seed data ──────────────────────────────────────────────────────────────
const SEED_EQUIPMENT = [
  { id:"EQ-001", tag:"CRSH-101", name:"Primary Jaw Crusher",        discipline:"Mechanical", status:"Active",       location:"Crushing Plant – Area 1",  criticality:"Critical",  preservationClass:"A", lastPreserved:"2025-01-15", nextDue:"2025-02-15" },
  { id:"EQ-002", tag:"CONV-202", name:"Overland Conveyor Belt",      discipline:"Mechanical", status:"Preserved",    location:"Stockpile – Area 2",        criticality:"High",      preservationClass:"B", lastPreserved:"2025-01-20", nextDue:"2025-02-20" },
  { id:"EQ-003", tag:"PUMP-305", name:"Slurry Pump #3",              discipline:"Mechanical", status:"Active",       location:"Tailings – Area 3",         criticality:"Critical",  preservationClass:"A", lastPreserved:"2025-01-10", nextDue:"2025-02-10" },
  { id:"EQ-004", tag:"COMP-401", name:"Air Compressor Station",      discipline:"Mechanical", status:"Mothballed",   location:"Utilities – Area 4",        criticality:"Medium",    preservationClass:"C", lastPreserved:"2024-11-01", nextDue:"2025-02-01" },
  { id:"EQ-005", tag:"TRSF-501", name:"11kV Main Transformer",       discipline:"Electrical", status:"Active",       location:"Substation A",              criticality:"Critical",  preservationClass:"A", lastPreserved:"2025-01-18", nextDue:"2025-02-18" },
  { id:"EQ-006", tag:"MCC-601",  name:"Motor Control Centre #2",     discipline:"Electrical", status:"Preserved",    location:"Electrical Room – CR2",     criticality:"High",      preservationClass:"B", lastPreserved:"2025-01-22", nextDue:"2025-02-22" },
  { id:"EQ-007", tag:"MILL-701", name:"SAG Mill Drive Assembly",     discipline:"Mechanical", status:"Active",       location:"Grinding – Area 7",         criticality:"Critical",  preservationClass:"A", lastPreserved:"2025-01-05", nextDue:"2025-02-05" },
  { id:"EQ-008", tag:"SCRN-801", name:"Vibrating Screen Deck",       discipline:"Mechanical", status:"Decommissioned",location:"Screen House – Area 8",     criticality:"Low",       preservationClass:"D", lastPreserved:"2024-06-01", nextDue:"N/A" },
  { id:"EQ-009", tag:"FILT-901", name:"Vacuum Filter Press",         discipline:"Process",    status:"Preserved",    location:"Filtration – Area 9",       criticality:"High",      preservationClass:"B", lastPreserved:"2025-01-12", nextDue:"2025-02-12" },
  { id:"EQ-010", tag:"GEN-001",  name:"Standby Diesel Generator",    discipline:"Electrical", status:"Active",       location:"Power House",               criticality:"Critical",  preservationClass:"A", lastPreserved:"2025-01-25", nextDue:"2025-02-25" },
];

const SEED_TASKS = [
  { id:"TSK-001", eqId:"EQ-001", eqTag:"CRSH-101", type:"Lubrication",         frequency:"Monthly",   description:"Grease main bearing – 4 points, Shell Gadus S3 V220",  status:"Completed", completedDate:"2025-01-15", completedBy:"J. Mbeki",    signedOff:true,  notes:"All points greased. Bearing temp normal." },
  { id:"TSK-002", eqId:"EQ-001", eqTag:"CRSH-101", type:"Visual Inspection",   frequency:"Weekly",    description:"Inspect crusher frame, liners and toggle plate",          status:"Overdue",   completedDate:null,          completedBy:null,          signedOff:false, notes:"" },
  { id:"TSK-003", eqId:"EQ-002", eqTag:"CONV-202", type:"Rotation",            frequency:"Weekly",    description:"Rotate conveyor belt 1/4 turn manually, check idlers",    status:"Completed", completedDate:"2025-01-20", completedBy:"T. Olawale",  signedOff:true,  notes:"Idler #14 showing wear – flagged for replacement." },
  { id:"TSK-004", eqId:"EQ-003", eqTag:"PUMP-305", type:"Lubrication",         frequency:"Monthly",   description:"Mechanical seal flush – check pressure and flow",          status:"Overdue",   completedDate:null,          completedBy:null,          signedOff:false, notes:"" },
  { id:"TSK-005", eqId:"EQ-004", eqTag:"COMP-401", type:"Preservation Coat",   frequency:"Quarterly", description:"Apply corrosion inhibitor to exposed shafts and flanges",  status:"Completed", completedDate:"2024-11-01", completedBy:"A. Singh",    signedOff:true,  notes:"Full coat applied. Silica gel bags replaced." },
  { id:"TSK-006", eqId:"EQ-005", eqTag:"TRSF-501", type:"Oil Sample",          frequency:"Monthly",   description:"Draw transformer oil sample – send to lab",               status:"Pending",   completedDate:null,          completedBy:null,          signedOff:false, notes:"" },
  { id:"TSK-007", eqId:"EQ-007", eqTag:"MILL-701", type:"Rotation",            frequency:"Weekly",    description:"Bar-over SAG mill 180° – check pinion mesh clearance",    status:"Overdue",   completedDate:null,          completedBy:null,          signedOff:false, notes:"" },
  { id:"TSK-008", eqId:"EQ-009", eqTag:"FILT-901", type:"Lubrication",         frequency:"Monthly",   description:"Grease drum bearings and chain drive",                    status:"Completed", completedDate:"2025-01-12", completedBy:"C. Nwosu",    signedOff:true,  notes:"Chain tension adjusted. Lubricated successfully." },
  { id:"TSK-009", eqId:"EQ-010", eqTag:"GEN-001",  type:"Test Run",            frequency:"Weekly",    description:"Run generator on load for 30 min – record parameters",    status:"Pending",   completedDate:null,          completedBy:null,          signedOff:false, notes:"" },
  { id:"TSK-010", eqId:"EQ-006", eqTag:"MCC-601",  type:"Visual Inspection",   frequency:"Monthly",   description:"Inspect MCC busbars, connections, and insulation resistance",status:"Completed", completedDate:"2025-01-22", completedBy:"E. Dlamini", signedOff:true,  notes:"IR test passed. No anomalies." },
];

const SEED_INHIBITS = [
  { id:"INH-001", eqId:"EQ-002", eqTag:"CONV-202", reason:"Scheduled maintenance outage – conveyor repad", raisedBy:"T. Olawale",  raisedDate:"2025-01-18", reinstatedDate:null,       reinstatedBy:null,        status:"Active",     authRef:"WO-2025-0118" },
  { id:"INH-002", eqId:"EQ-004", eqTag:"COMP-401", reason:"Equipment mothballed – no production demand",   raisedBy:"Site Manager", raisedDate:"2024-10-15", reinstatedDate:null,       reinstatedBy:null,        status:"Active",     authRef:"MOC-2024-047" },
  { id:"INH-003", eqId:"EQ-009", eqTag:"FILT-901", reason:"Process circuit isolated for filter plate swap", raisedBy:"C. Nwosu",   raisedDate:"2025-01-10", reinstatedDate:"2025-01-14",reinstatedBy:"C. Nwosu", status:"Reinstated", authRef:"WO-2025-0110" },
];

// ── Helpers ────────────────────────────────────────────────────────────────
const today = new Date("2025-02-08");
const isOverdue = (dateStr) => dateStr && dateStr !== "N/A" && new Date(dateStr) < today;
const statusColor = { Active:"#22c55e", Preserved:"#3b82f6", Mothballed:"#f59e0b", Decommissioned:"#64748b" };
const taskStatusColor = { Completed:"#22c55e", Overdue:"#ef4444", Pending:"#f59e0b" };
const critColor = { Critical:"#ef4444", High:"#f59e0b", Medium:"#3b82f6", Low:"#64748b" };

function Badge({ label, color, small }) {
  return (
    <span style={{
      background: color + "22", color, border:`1px solid ${color}55`,
      borderRadius:4, padding: small ? "1px 6px" : "3px 10px",
      fontSize: small ? 10 : 11, fontWeight:700, letterSpacing:"0.04em",
      textTransform:"uppercase", whiteSpace:"nowrap"
    }}>{label}</span>
  );
}

function StatCard({ label, value, sub, color, icon }) {
  return (
    <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:10, padding:"18px 22px",
      borderTop:`3px solid ${color}`, flex:1, minWidth:140 }}>
      <div style={{ fontSize:28, marginBottom:2 }}>{icon}</div>
      <div style={{ fontSize:32, fontWeight:800, color, fontFamily:"'Courier New', monospace" }}>{value}</div>
      <div style={{ fontSize:12, color:C.muted, textTransform:"uppercase", letterSpacing:"0.08em" }}>{label}</div>
      {sub && <div style={{ fontSize:11, color:C.light, marginTop:4 }}>{sub}</div>}
    </div>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div style={{ position:"fixed", inset:0, background:"#00000099", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}
      onClick={e => e.target===e.currentTarget && onClose()}>
      <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12, width:"100%", maxWidth:640, maxHeight:"90vh", overflowY:"auto" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"18px 24px", borderBottom:`1px solid ${C.border}` }}>
          <span style={{ fontWeight:700, fontSize:15, color:C.text }}>{title}</span>
          <button onClick={onClose} style={{ background:"none", border:"none", color:C.muted, cursor:"pointer", fontSize:20 }}>✕</button>
        </div>
        <div style={{ padding:24 }}>{children}</div>
      </div>
    </div>
  );
}

function Input({ label, value, onChange, type="text", options, required }) {
  const s = { background:C.surface, border:`1px solid ${C.border}`, borderRadius:6, color:C.text,
    padding:"8px 12px", fontSize:13, width:"100%", boxSizing:"border-box", outline:"none" };
  return (
    <div style={{ marginBottom:14 }}>
      <label style={{ display:"block", fontSize:12, color:C.muted, marginBottom:5, textTransform:"uppercase", letterSpacing:"0.06em" }}>
        {label}{required && <span style={{ color:C.accent }}> *</span>}
      </label>
      {options ? (
        <select value={value} onChange={e=>onChange(e.target.value)} style={s}>
          <option value="">— Select —</option>
          {options.map(o=><option key={o} value={o}>{o}</option>)}
        </select>
      ) : type==="textarea" ? (
        <textarea value={value} onChange={e=>onChange(e.target.value)} rows={3} style={{...s, resize:"vertical"}} />
      ) : (
        <input type={type} value={value} onChange={e=>onChange(e.target.value)} style={s} />
      )}
    </div>
  );
}

function Btn({ children, onClick, color=C.accent, outline, small, style:extra }) {
  const [hov, setHov] = useState(false);
  return (
    <button onClick={onClick}
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{ background: outline ? "transparent" : (hov ? color+"dd" : color),
        color: outline ? color : "#000", border:`1px solid ${color}`,
        borderRadius:6, padding: small ? "5px 12px" : "8px 18px",
        fontWeight:700, fontSize: small ? 11 : 13, cursor:"pointer",
        letterSpacing:"0.04em", transition:"all 0.15s", ...extra }}>
      {children}
    </button>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// DASHBOARD
// ══════════════════════════════════════════════════════════════════════════
function Dashboard({ equipment, tasks, inhibits }) {
  const overdueTasks  = tasks.filter(t=>t.status==="Overdue").length;
  const pendingTasks  = tasks.filter(t=>t.status==="Pending").length;
  const activeInhibits = inhibits.filter(i=>i.status==="Active").length;
  const overdueEquip  = equipment.filter(e=>isOverdue(e.nextDue) && e.status!=="Decommissioned").length;

  const byStatus = {};
  equipment.forEach(e=>{ byStatus[e.status]=(byStatus[e.status]||0)+1; });

  const byDiscipline = {};
  equipment.forEach(e=>{ byDiscipline[e.discipline]=(byDiscipline[e.discipline]||0)+1; });

  const recentTasks = [...tasks].filter(t=>t.completedDate).sort((a,b)=>new Date(b.completedDate)-new Date(a.completedDate)).slice(0,5);

  return (
    <div>
      <div style={{ marginBottom:24 }}>
        <div style={{ fontSize:11, color:C.accent, textTransform:"uppercase", letterSpacing:"0.12em", marginBottom:4 }}>PRESERVATION MODULE</div>
        <h2 style={{ margin:0, fontSize:22, fontWeight:800, color:C.text }}>Operations Dashboard</h2>
        <div style={{ fontSize:12, color:C.muted, marginTop:4 }}>Site Date: {today.toDateString()} · Mining / Heavy Industry</div>
      </div>

      {/* KPI Row */}
      <div style={{ display:"flex", gap:12, flexWrap:"wrap", marginBottom:24 }}>
        <StatCard label="Total Equipment"   value={equipment.length} icon="⚙️" color={C.accent} />
        <StatCard label="Overdue Tasks"     value={overdueTasks}     icon="⚠️" color={C.red}    sub={`${pendingTasks} pending`} />
        <StatCard label="Active Inhibits"   value={activeInhibits}   icon="🔒" color={C.purple} />
        <StatCard label="Equip. Past Due"   value={overdueEquip}     icon="📅" color={overdueEquip>0?C.red:C.green} />
        <StatCard label="Tasks Signed Off"  value={tasks.filter(t=>t.signedOff).length} icon="✅" color={C.green} sub={`of ${tasks.length} total`} />
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:24 }}>
        {/* Status breakdown */}
        <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:10, padding:20 }}>
          <div style={{ fontWeight:700, fontSize:13, color:C.text, marginBottom:16 }}>Equipment by Status</div>
          {Object.entries(byStatus).map(([s,n])=>(
            <div key={s} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <div style={{ width:10, height:10, borderRadius:"50%", background:statusColor[s]||C.muted }} />
                <span style={{ fontSize:13, color:C.light }}>{s}</span>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <div style={{ width:100, height:6, background:C.border, borderRadius:3, overflow:"hidden" }}>
                  <div style={{ width:`${(n/equipment.length)*100}%`, height:"100%", background:statusColor[s]||C.muted, borderRadius:3 }} />
                </div>
                <span style={{ fontSize:13, fontWeight:700, color:C.text, minWidth:20, textAlign:"right" }}>{n}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Overdue equipment list */}
        <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:10, padding:20 }}>
          <div style={{ fontWeight:700, fontSize:13, color:C.text, marginBottom:16 }}>⚠️ Preservation Overdue</div>
          {equipment.filter(e=>isOverdue(e.nextDue)&&e.status!=="Decommissioned").length===0
            ? <div style={{ color:C.green, fontSize:13 }}>✓ All equipment preservation current</div>
            : equipment.filter(e=>isOverdue(e.nextDue)&&e.status!=="Decommissioned").map(e=>(
              <div key={e.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center",
                padding:"8px 0", borderBottom:`1px solid ${C.border}` }}>
                <div>
                  <div style={{ fontSize:12, fontWeight:700, color:C.text }}>{e.tag}</div>
                  <div style={{ fontSize:11, color:C.muted }}>{e.name}</div>
                </div>
                <div style={{ fontSize:11, color:C.red }}>Due {e.nextDue}</div>
              </div>
            ))
          }
        </div>
      </div>

      {/* Recent completions */}
      <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:10, padding:20 }}>
        <div style={{ fontWeight:700, fontSize:13, color:C.text, marginBottom:16 }}>Recent Task Completions</div>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ borderBottom:`1px solid ${C.border}` }}>
              {["Task ID","Tag","Type","Completed","Completed By","Signed Off"].map(h=>(
                <th key={h} style={{ textAlign:"left", padding:"6px 10px", fontSize:11, color:C.muted, textTransform:"uppercase", letterSpacing:"0.06em" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recentTasks.map(t=>(
              <tr key={t.id} style={{ borderBottom:`1px solid ${C.border}22` }}>
                <td style={{ padding:"8px 10px", fontSize:12, color:C.accent, fontFamily:"monospace" }}>{t.id}</td>
                <td style={{ padding:"8px 10px", fontSize:12, color:C.text, fontFamily:"monospace" }}>{t.eqTag}</td>
                <td style={{ padding:"8px 10px", fontSize:12, color:C.light }}>{t.type}</td>
                <td style={{ padding:"8px 10px", fontSize:12, color:C.light }}>{t.completedDate}</td>
                <td style={{ padding:"8px 10px", fontSize:12, color:C.light }}>{t.completedBy}</td>
                <td style={{ padding:"8px 10px" }}><Badge label={t.signedOff?"Yes":"No"} color={t.signedOff?C.green:C.red} small /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// EQUIPMENT REGISTER
// ══════════════════════════════════════════════════════════════════════════
function EquipmentRegister({ equipment, setEquipment }) {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterCrit, setFilterCrit] = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState(null);
  const blankForm = { tag:"", name:"", discipline:"Mechanical", status:"Active", location:"",
    criticality:"High", preservationClass:"B", lastPreserved:"", nextDue:"" };
  const [form, setForm] = useState(blankForm);

  const filtered = equipment.filter(e=>{
    const q = search.toLowerCase();
    const matchQ = !q || e.tag.toLowerCase().includes(q)||e.name.toLowerCase().includes(q)||e.location.toLowerCase().includes(q);
    const matchS = filterStatus==="All"||e.status===filterStatus;
    const matchC = filterCrit==="All"||e.criticality===filterCrit;
    return matchQ&&matchS&&matchC;
  });

  const openEdit = (eq) => { setForm({...eq}); setSelected(eq.id); setShowAdd(true); };
  const openAdd  = () => { setForm(blankForm); setSelected(null); setShowAdd(true); };

  const save = () => {
    if (!form.tag||!form.name) return alert("Tag and Name are required.");
    if (selected) {
      setEquipment(eq=>eq.map(e=>e.id===selected?{...e,...form}:e));
    } else {
      const id = "EQ-"+String(equipment.length+1).padStart(3,"0");
      setEquipment(eq=>[...eq,{...form,id}]);
    }
    setShowAdd(false);
  };

  const fld = (k,label,opts) => <Input label={label} value={form[k]||""} onChange={v=>setForm(f=>({...f,[k]:v}))} options={opts} />;

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div>
          <div style={{ fontSize:11, color:C.accent, textTransform:"uppercase", letterSpacing:"0.1em" }}>PRESERVATION MODULE</div>
          <h2 style={{ margin:0, fontSize:20, fontWeight:800, color:C.text }}>Equipment Register</h2>
        </div>
        <Btn onClick={openAdd}>+ Add Equipment</Btn>
      </div>

      {/* Filters */}
      <div style={{ display:"flex", gap:10, marginBottom:16, flexWrap:"wrap" }}>
        <input placeholder="🔍 Search tag, name, location…" value={search} onChange={e=>setSearch(e.target.value)}
          style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:6, color:C.text,
            padding:"7px 12px", fontSize:13, flex:1, minWidth:200, outline:"none" }} />
        {["All","Active","Preserved","Mothballed","Decommissioned"].map(s=>(
          <button key={s} onClick={()=>setFilterStatus(s)}
            style={{ background:filterStatus===s?C.accent:"transparent", color:filterStatus===s?"#000":C.muted,
              border:`1px solid ${filterStatus===s?C.accent:C.border}`, borderRadius:6, padding:"6px 12px",
              fontSize:11, fontWeight:700, cursor:"pointer", textTransform:"uppercase", letterSpacing:"0.05em" }}>{s}</button>
        ))}
        <select value={filterCrit} onChange={e=>setFilterCrit(e.target.value)}
          style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:6, color:C.text, padding:"6px 10px", fontSize:12 }}>
          {["All","Critical","High","Medium","Low"].map(c=><option key={c}>{c}</option>)}
        </select>
      </div>

      {/* Table */}
      <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:10, overflow:"hidden" }}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:C.surface }}>
              {["Tag","Name","Discipline","Status","Criticality","Class","Location","Last Preserved","Next Due",""].map(h=>(
                <th key={h} style={{ textAlign:"left", padding:"10px 12px", fontSize:11, color:C.muted,
                  textTransform:"uppercase", letterSpacing:"0.06em", borderBottom:`1px solid ${C.border}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((e,i)=>(
              <tr key={e.id} style={{ background: i%2===0?"transparent":C.surface+"44",
                borderBottom:`1px solid ${C.border}22` }}>
                <td style={{ padding:"9px 12px", fontSize:12, color:C.accent, fontFamily:"monospace", fontWeight:700 }}>{e.tag}</td>
                <td style={{ padding:"9px 12px", fontSize:12, color:C.text }}>{e.name}</td>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.light }}>{e.discipline}</td>
                <td style={{ padding:"9px 12px" }}><Badge label={e.status} color={statusColor[e.status]||C.muted} small /></td>
                <td style={{ padding:"9px 12px" }}><Badge label={e.criticality} color={critColor[e.criticality]} small /></td>
                <td style={{ padding:"9px 12px", fontSize:12, color:C.text, fontWeight:700 }}>{e.preservationClass}</td>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.muted }}>{e.location}</td>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.light }}>{e.lastPreserved||"—"}</td>
                <td style={{ padding:"9px 12px", fontSize:11, color: isOverdue(e.nextDue)&&e.status!=="Decommissioned"?C.red:C.light }}>
                  {e.nextDue||"—"}{isOverdue(e.nextDue)&&e.status!=="Decommissioned"?" ⚠️":""}
                </td>
                <td style={{ padding:"9px 12px" }}>
                  <Btn onClick={()=>openEdit(e)} outline small color={C.accent}>Edit</Btn>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length===0&&<div style={{ padding:32, textAlign:"center", color:C.muted }}>No equipment matching filters.</div>}
      </div>

      {showAdd && (
        <Modal title={selected?"Edit Equipment":"Add New Equipment"} onClose={()=>setShowAdd(false)}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0 16px" }}>
            <div>{fld("tag","Equipment Tag",null)}</div>
            <div>{fld("discipline","Discipline",["Mechanical","Electrical","Process","Instrumentation","Civil","Structural"])}</div>
            <div style={{ gridColumn:"1/-1" }}>{fld("name","Equipment Name",null)}</div>
            <div>{fld("status","Status",["Active","Preserved","Mothballed","Decommissioned"])}</div>
            <div>{fld("criticality","Criticality",["Critical","High","Medium","Low"])}</div>
            <div>{fld("preservationClass","Preservation Class",["A","B","C","D"])}</div>
            <div>{fld("location","Location",null)}</div>
            <div>{fld("lastPreserved","Last Preserved Date",null)}</div>
            <div>{fld("nextDue","Next Due Date",null)}</div>
          </div>
          <div style={{ display:"flex", gap:10, justifyContent:"flex-end", marginTop:8 }}>
            <Btn onClick={()=>setShowAdd(false)} outline color={C.muted}>Cancel</Btn>
            <Btn onClick={save}>Save</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// PRESERVATION TASKS
// ══════════════════════════════════════════════════════════════════════════
function PreservationTasks({ tasks, setTasks, equipment }) {
  const [filterStatus, setFilterStatus] = useState("All");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const blank = { eqId:"", eqTag:"", type:"Lubrication", frequency:"Weekly", description:"", status:"Pending", completedDate:"", completedBy:"", signedOff:false, notes:"" };
  const [form, setForm] = useState(blank);
  const [signModal, setSignModal] = useState(null);
  const [signName, setSignName] = useState("");

  const filtered = tasks.filter(t=>{
    const q = search.toLowerCase();
    const matchQ = !q||t.eqTag.toLowerCase().includes(q)||t.description.toLowerCase().includes(q)||t.id.toLowerCase().includes(q);
    const matchS = filterStatus==="All"||t.status===filterStatus;
    return matchQ&&matchS;
  });

  const openAdd = () => { setForm(blank); setSelected(null); setShowModal(true); };
  const openEdit = (t) => { setForm({...t}); setSelected(t.id); setShowModal(true); };

  const save = () => {
    if (!form.eqId||!form.description) return alert("Equipment and description required.");
    const eq = equipment.find(e=>e.id===form.eqId);
    const eqTag = eq?.tag||form.eqTag;
    if (selected) {
      setTasks(ts=>ts.map(t=>t.id===selected?{...t,...form,eqTag}:t));
    } else {
      const id="TSK-"+String(tasks.length+1).padStart(3,"0");
      setTasks(ts=>[...ts,{...form,id,eqTag}]);
    }
    setShowModal(false);
  };

  const complete = (t) => {
    setSignModal(t); setSignName("");
  };
  const confirmComplete = () => {
    if (!signName) return alert("Enter technician name.");
    setTasks(ts=>ts.map(t=>t.id===signModal.id?{...t,status:"Completed",completedDate:today.toISOString().split("T")[0],completedBy:signName,signedOff:true}:t));
    setSignModal(null);
  };

  const fld = (k,label,opts,type) => <Input label={label} value={form[k]||""} onChange={v=>setForm(f=>({...f,[k]:v}))} options={opts} type={type} />;

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div>
          <div style={{ fontSize:11, color:C.accent, textTransform:"uppercase", letterSpacing:"0.1em" }}>PRESERVATION MODULE</div>
          <h2 style={{ margin:0, fontSize:20, fontWeight:800, color:C.text }}>Preservation Tasks</h2>
        </div>
        <Btn onClick={openAdd}>+ New Task</Btn>
      </div>

      <div style={{ display:"flex", gap:10, marginBottom:16, flexWrap:"wrap" }}>
        <input placeholder="🔍 Search task, tag, description…" value={search} onChange={e=>setSearch(e.target.value)}
          style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:6, color:C.text,
            padding:"7px 12px", fontSize:13, flex:1, minWidth:200, outline:"none" }} />
        {["All","Pending","Overdue","Completed"].map(s=>(
          <button key={s} onClick={()=>setFilterStatus(s)}
            style={{ background:filterStatus===s?(taskStatusColor[s]||C.accent):"transparent",
              color:filterStatus===s?"#000":C.muted,
              border:`1px solid ${filterStatus===s?(taskStatusColor[s]||C.accent):C.border}`,
              borderRadius:6, padding:"6px 12px", fontSize:11, fontWeight:700, cursor:"pointer",
              textTransform:"uppercase", letterSpacing:"0.05em" }}>{s}</button>
        ))}
      </div>

      <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:10, overflow:"hidden" }}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:C.surface }}>
              {["Task ID","Tag","Type","Frequency","Description","Status","Completed","Completed By","Sign-Off","Actions"].map(h=>(
                <th key={h} style={{ textAlign:"left", padding:"10px 12px", fontSize:11, color:C.muted,
                  textTransform:"uppercase", letterSpacing:"0.06em", borderBottom:`1px solid ${C.border}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((t,i)=>(
              <tr key={t.id} style={{ background:i%2===0?"transparent":C.surface+"44", borderBottom:`1px solid ${C.border}22` }}>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.accent, fontFamily:"monospace" }}>{t.id}</td>
                <td style={{ padding:"9px 12px", fontSize:12, color:C.text, fontFamily:"monospace" }}>{t.eqTag}</td>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.light }}>{t.type}</td>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.muted }}>{t.frequency}</td>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.light, maxWidth:220 }}>{t.description}</td>
                <td style={{ padding:"9px 12px" }}><Badge label={t.status} color={taskStatusColor[t.status]||C.muted} small /></td>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.light }}>{t.completedDate||"—"}</td>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.light }}>{t.completedBy||"—"}</td>
                <td style={{ padding:"9px 12px" }}><Badge label={t.signedOff?"✓ Yes":"No"} color={t.signedOff?C.green:C.muted} small /></td>
                <td style={{ padding:"9px 12px" }}>
                  <div style={{ display:"flex", gap:6 }}>
                    {t.status!=="Completed" && <Btn onClick={()=>complete(t)} small color={C.green}>Complete</Btn>}
                    <Btn onClick={()=>openEdit(t)} outline small color={C.accent}>Edit</Btn>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length===0&&<div style={{ padding:32, textAlign:"center", color:C.muted }}>No tasks matching filters.</div>}
      </div>

      {showModal && (
        <Modal title={selected?"Edit Task":"New Preservation Task"} onClose={()=>setShowModal(false)}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0 16px" }}>
            <div>
              <Input label="Equipment" value={form.eqId} onChange={v=>setForm(f=>({...f,eqId:v}))} options={null} />
              <select value={form.eqId} onChange={e=>setForm(f=>({...f,eqId:e.target.value}))}
                style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:6, color:C.text, padding:"8px 12px", fontSize:13, width:"100%", marginTop:-10, marginBottom:14 }}>
                <option value="">— Select Equipment —</option>
                {equipment.map(e=><option key={e.id} value={e.id}>{e.tag} – {e.name}</option>)}
              </select>
            </div>
            <div>{fld("type","Task Type",["Lubrication","Rotation","Visual Inspection","Oil Sample","Test Run","Preservation Coat","Cleaning","Calibration","Filter Change","Other"])}</div>
            <div>{fld("frequency","Frequency",["Daily","Weekly","Fortnightly","Monthly","Quarterly","Bi-Annual","Annual"])}</div>
            <div>{fld("status","Status",["Pending","Overdue","Completed"])}</div>
            <div style={{ gridColumn:"1/-1" }}>{fld("description","Task Description",null,"textarea")}</div>
            <div>{fld("completedDate","Completion Date",null,"date")}</div>
            <div>{fld("completedBy","Completed By",null)}</div>
            <div style={{ gridColumn:"1/-1" }}>{fld("notes","Notes / Observations",null,"textarea")}</div>
          </div>
          <div style={{ display:"flex", gap:10, justifyContent:"flex-end", marginTop:8 }}>
            <Btn onClick={()=>setShowModal(false)} outline color={C.muted}>Cancel</Btn>
            <Btn onClick={save}>Save Task</Btn>
          </div>
        </Modal>
      )}

      {signModal && (
        <Modal title="Complete & Sign Off Task" onClose={()=>setSignModal(null)}>
          <div style={{ marginBottom:16, padding:14, background:C.surface, borderRadius:8, border:`1px solid ${C.border}` }}>
            <div style={{ fontSize:11, color:C.muted }}>Task</div>
            <div style={{ fontSize:13, color:C.text, marginBottom:4 }}>{signModal.description}</div>
            <div style={{ fontSize:11, color:C.accent }}>{signModal.eqTag} · {signModal.type}</div>
          </div>
          <Input label="Technician Name (Sign-Off)" value={signName} onChange={setSignName} required />
          <div style={{ fontSize:11, color:C.muted, marginBottom:16 }}>Completion date will be recorded as: <strong style={{ color:C.text }}>{today.toISOString().split("T")[0]}</strong></div>
          <div style={{ display:"flex", gap:10, justifyContent:"flex-end" }}>
            <Btn onClick={()=>setSignModal(null)} outline color={C.muted}>Cancel</Btn>
            <Btn onClick={confirmComplete} color={C.green}>✓ Confirm & Sign Off</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// INHIBIT / REINSTATEMENT LOG
// ══════════════════════════════════════════════════════════════════════════
function InhibitLog({ inhibits, setInhibits, equipment }) {
  const [showModal, setShowModal] = useState(false);
  const [selected, setSelected]   = useState(null);
  const [reinstateModal, setReinstateModal] = useState(null);
  const [reinstateName, setReinstateName] = useState("");
  const blank = { eqId:"", eqTag:"", reason:"", raisedBy:"", raisedDate:"", authRef:"", status:"Active", reinstatedDate:"", reinstatedBy:"" };
  const [form, setForm] = useState(blank);

  const openAdd  = () => { setForm(blank); setSelected(null); setShowModal(true); };
  const openEdit = (i) => { setForm({...i}); setSelected(i.id); setShowModal(true); };

  const save = () => {
    if (!form.eqId||!form.reason) return alert("Equipment and reason required.");
    const eq = equipment.find(e=>e.id===form.eqId);
    const eqTag = eq?.tag||form.eqTag;
    if (selected) {
      setInhibits(ih=>ih.map(i=>i.id===selected?{...i,...form,eqTag}:i));
    } else {
      const id="INH-"+String(inhibits.length+1).padStart(3,"0");
      setInhibits(ih=>[...ih,{...form,id,eqTag,status:"Active"}]);
    }
    setShowModal(false);
  };

  const reinstate = (inh) => { setReinstateModal(inh); setReinstateName(""); };
  const confirmReinstate = () => {
    if (!reinstateName) return alert("Enter name for reinstatement.");
    setInhibits(ih=>ih.map(i=>i.id===reinstateModal.id?{...i,status:"Reinstated",reinstatedDate:today.toISOString().split("T")[0],reinstatedBy:reinstateName}:i));
    setReinstateModal(null);
  };

  const fld = (k,label,opts,type) => <Input label={label} value={form[k]||""} onChange={v=>setForm(f=>({...f,[k]:v}))} options={opts} type={type} />;

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div>
          <div style={{ fontSize:11, color:C.accent, textTransform:"uppercase", letterSpacing:"0.1em" }}>PRESERVATION MODULE</div>
          <h2 style={{ margin:0, fontSize:20, fontWeight:800, color:C.text }}>Inhibit & Reinstatement Log</h2>
        </div>
        <Btn onClick={openAdd} color={C.purple}>+ Raise Inhibit</Btn>
      </div>

      {/* Summary cards */}
      <div style={{ display:"flex", gap:12, marginBottom:20 }}>
        {[["Active Inhibits", inhibits.filter(i=>i.status==="Active").length, C.red],
          ["Reinstated",      inhibits.filter(i=>i.status==="Reinstated").length, C.green],
          ["Total Raised",    inhibits.length, C.accent]].map(([l,v,col])=>(
          <div key={l} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:8, padding:"14px 20px",
            borderLeft:`4px solid ${col}`, flex:1 }}>
            <div style={{ fontSize:26, fontWeight:800, color:col, fontFamily:"monospace" }}>{v}</div>
            <div style={{ fontSize:11, color:C.muted, textTransform:"uppercase", letterSpacing:"0.07em" }}>{l}</div>
          </div>
        ))}
      </div>

      <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:10, overflow:"hidden" }}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:C.surface }}>
              {["Inhibit ID","Tag","Reason","Auth Ref","Raised By","Date Raised","Status","Reinstated By","Date Reinstated","Actions"].map(h=>(
                <th key={h} style={{ textAlign:"left", padding:"10px 12px", fontSize:11, color:C.muted,
                  textTransform:"uppercase", letterSpacing:"0.06em", borderBottom:`1px solid ${C.border}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {inhibits.map((inh,i)=>(
              <tr key={inh.id} style={{ background:i%2===0?"transparent":C.surface+"44", borderBottom:`1px solid ${C.border}22` }}>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.purple, fontFamily:"monospace" }}>{inh.id}</td>
                <td style={{ padding:"9px 12px", fontSize:12, color:C.text, fontFamily:"monospace" }}>{inh.eqTag}</td>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.light, maxWidth:200 }}>{inh.reason}</td>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.accent, fontFamily:"monospace" }}>{inh.authRef||"—"}</td>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.light }}>{inh.raisedBy}</td>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.light }}>{inh.raisedDate}</td>
                <td style={{ padding:"9px 12px" }}><Badge label={inh.status} color={inh.status==="Active"?C.red:C.green} small /></td>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.light }}>{inh.reinstatedBy||"—"}</td>
                <td style={{ padding:"9px 12px", fontSize:11, color:C.light }}>{inh.reinstatedDate||"—"}</td>
                <td style={{ padding:"9px 12px" }}>
                  <div style={{ display:"flex", gap:6 }}>
                    {inh.status==="Active" && <Btn onClick={()=>reinstate(inh)} small color={C.green}>Reinstate</Btn>}
                    <Btn onClick={()=>openEdit(inh)} outline small color={C.accent}>Edit</Btn>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {inhibits.length===0&&<div style={{ padding:32, textAlign:"center", color:C.muted }}>No inhibits recorded.</div>}
      </div>

      {showModal && (
        <Modal title={selected?"Edit Inhibit":"Raise New Inhibit"} onClose={()=>setShowModal(false)}>
          <div>
            <label style={{ display:"block", fontSize:12, color:C.muted, marginBottom:5, textTransform:"uppercase", letterSpacing:"0.06em" }}>Equipment <span style={{ color:C.accent }}>*</span></label>
            <select value={form.eqId} onChange={e=>setForm(f=>({...f,eqId:e.target.value}))}
              style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:6, color:C.text, padding:"8px 12px", fontSize:13, width:"100%", marginBottom:14 }}>
              <option value="">— Select Equipment —</option>
              {equipment.map(e=><option key={e.id} value={e.id}>{e.tag} – {e.name}</option>)}
            </select>
            {fld("reason","Reason for Inhibit",null,"textarea")}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0 16px" }}>
              <div>{fld("raisedBy","Raised By",null)}</div>
              <div>{fld("raisedDate","Date Raised",null,"date")}</div>
              <div>{fld("authRef","Authority Reference (WO/MOC)",null)}</div>
              <div>{fld("status","Status",["Active","Reinstated"])}</div>
            </div>
          </div>
          <div style={{ display:"flex", gap:10, justifyContent:"flex-end", marginTop:8 }}>
            <Btn onClick={()=>setShowModal(false)} outline color={C.muted}>Cancel</Btn>
            <Btn onClick={save} color={C.purple}>Save Inhibit</Btn>
          </div>
        </Modal>
      )}

      {reinstateModal && (
        <Modal title="Confirm Reinstatement" onClose={()=>setReinstateModal(null)}>
          <div style={{ marginBottom:16, padding:14, background:C.surface, borderRadius:8, border:`1px solid ${C.border}` }}>
            <div style={{ fontSize:11, color:C.muted }}>Inhibit</div>
            <div style={{ fontSize:13, color:C.text }}>{reinstateModal.reason}</div>
            <div style={{ fontSize:11, color:C.purple, marginTop:4 }}>{reinstateModal.eqTag} · {reinstateModal.id}</div>
          </div>
          <Input label="Reinstated By (Name & Position)" value={reinstateName} onChange={setReinstateName} required />
          <div style={{ fontSize:11, color:C.muted, marginBottom:16 }}>Reinstatement date: <strong style={{ color:C.text }}>{today.toISOString().split("T")[0]}</strong></div>
          <div style={{ display:"flex", gap:10, justifyContent:"flex-end" }}>
            <Btn onClick={()=>setReinstateModal(null)} outline color={C.muted}>Cancel</Btn>
            <Btn onClick={confirmReinstate} color={C.green}>✓ Confirm Reinstatement</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// SCHEDULES VIEW
// ══════════════════════════════════════════════════════════════════════════
function Schedules({ equipment, tasks }) {
  const freqOrder = ["Daily","Weekly","Fortnightly","Monthly","Quarterly","Bi-Annual","Annual"];
  const grouped = {};
  freqOrder.forEach(f=>{ grouped[f] = tasks.filter(t=>t.frequency===f); });
  const freqColor = { Daily:C.red, Weekly:C.accent, Fortnightly:"#f97316", Monthly:C.blue, Quarterly:C.purple, "Bi-Annual":C.green, Annual:C.muted };

  return (
    <div>
      <div style={{ marginBottom:20 }}>
        <div style={{ fontSize:11, color:C.accent, textTransform:"uppercase", letterSpacing:"0.1em" }}>PRESERVATION MODULE</div>
        <h2 style={{ margin:0, fontSize:20, fontWeight:800, color:C.text }}>Preservation Schedules</h2>
      </div>

      {freqOrder.map(freq=>{
        const tList = grouped[freq];
        if (!tList.length) return null;
        const overdue  = tList.filter(t=>t.status==="Overdue").length;
        const pending  = tList.filter(t=>t.status==="Pending").length;
        const complete = tList.filter(t=>t.status==="Completed").length;
        return (
          <div key={freq} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:10, marginBottom:16, overflow:"hidden" }}>
            <div style={{ background:C.surface, borderBottom:`1px solid ${C.border}`, padding:"12px 18px",
              display:"flex", justifyContent:"space-between", alignItems:"center",
              borderLeft:`4px solid ${freqColor[freq]}` }}>
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <span style={{ fontWeight:800, fontSize:14, color:C.text }}>{freq} Tasks</span>
                <Badge label={`${tList.length} tasks`} color={freqColor[freq]} small />
              </div>
              <div style={{ display:"flex", gap:10 }}>
                {overdue>0  && <Badge label={`${overdue} overdue`}   color={C.red}   small />}
                {pending>0  && <Badge label={`${pending} pending`}   color={C.accent} small />}
                {complete>0 && <Badge label={`${complete} complete`} color={C.green} small />}
              </div>
            </div>
            <table style={{ width:"100%", borderCollapse:"collapse" }}>
              <thead>
                <tr>
                  {["Tag","Task Type","Description","Status","Next Due","Last Done","By"].map(h=>(
                    <th key={h} style={{ textAlign:"left", padding:"8px 12px", fontSize:10, color:C.muted,
                      textTransform:"uppercase", letterSpacing:"0.07em", borderBottom:`1px solid ${C.border}` }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tList.map((t,i)=>{
                  const eq = equipment.find(e=>e.id===t.eqId);
                  return (
                    <tr key={t.id} style={{ background:i%2===0?"transparent":C.surface+"33", borderBottom:`1px solid ${C.border}22` }}>
                      <td style={{ padding:"8px 12px", fontSize:12, color:C.text, fontFamily:"monospace" }}>{t.eqTag}</td>
                      <td style={{ padding:"8px 12px", fontSize:11, color:C.light }}>{t.type}</td>
                      <td style={{ padding:"8px 12px", fontSize:11, color:C.muted, maxWidth:280 }}>{t.description}</td>
                      <td style={{ padding:"8px 12px" }}><Badge label={t.status} color={taskStatusColor[t.status]||C.muted} small /></td>
                      <td style={{ padding:"8px 12px", fontSize:11, color: eq&&isOverdue(eq.nextDue)?C.red:C.light }}>{eq?.nextDue||"—"}</td>
                      <td style={{ padding:"8px 12px", fontSize:11, color:C.light }}>{t.completedDate||"—"}</td>
                      <td style={{ padding:"8px 12px", fontSize:11, color:C.light }}>{t.completedBy||"—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// ROOT APP
// ══════════════════════════════════════════════════════════════════════════
const NAV = [
  { id:"dashboard",  label:"Dashboard",     icon:"📊" },
  { id:"equipment",  label:"Equipment",     icon:"⚙️" },
  { id:"tasks",      label:"Tasks",         icon:"📋" },
  { id:"schedules",  label:"Schedules",     icon:"📅" },
  { id:"inhibits",   label:"Inhibit Log",   icon:"🔒" },
];

export default function App() {
  const [tab, setTab] = useState("dashboard");
  const [equipment, setEquipment] = useState(SEED_EQUIPMENT);
  const [tasks, setTasks]         = useState(SEED_TASKS);
  const [inhibits, setInhibits]   = useState(SEED_INHIBITS);

  const overdueTasks = tasks.filter(t=>t.status==="Overdue").length;

  return (
    <div style={{ minHeight:"100vh", background:C.bg, color:C.text, fontFamily:"'IBM Plex Sans', 'Segoe UI', sans-serif", display:"flex" }}>
      {/* Sidebar */}
      <div style={{ width:220, background:C.surface, borderRight:`1px solid ${C.border}`,
        display:"flex", flexDirection:"column", position:"fixed", top:0, left:0, bottom:0, zIndex:10 }}>
        {/* Logo */}
        <div style={{ padding:"22px 18px 18px", borderBottom:`1px solid ${C.border}` }}>
          <div style={{ fontSize:10, color:C.accent, textTransform:"uppercase", letterSpacing:"0.14em", marginBottom:4 }}>SITE MGMT SYSTEM</div>
          <div style={{ fontSize:16, fontWeight:900, color:C.text, lineHeight:1.2 }}>PRESERVATION<br/>MODULE</div>
          <div style={{ fontSize:9, color:C.muted, marginTop:6, textTransform:"uppercase", letterSpacing:"0.08em" }}>Mining / Heavy Industry</div>
        </div>
        {/* Nav */}
        <nav style={{ flex:1, padding:"12px 0" }}>
          {NAV.map(n=>(
            <button key={n.id} onClick={()=>setTab(n.id)}
              style={{ display:"flex", alignItems:"center", gap:10, width:"100%", padding:"11px 18px",
                background: tab===n.id ? C.accent+"22" : "transparent",
                color: tab===n.id ? C.accent : C.light,
                border:"none", cursor:"pointer", textAlign:"left", fontSize:13, fontWeight: tab===n.id?700:400,
                borderLeft: tab===n.id?`3px solid ${C.accent}`:"3px solid transparent",
                transition:"all 0.15s", position:"relative" }}>
              <span style={{ fontSize:16 }}>{n.icon}</span>
              {n.label}
              {n.id==="tasks" && overdueTasks>0 && (
                <span style={{ marginLeft:"auto", background:C.red, color:"#fff", borderRadius:10,
                  fontSize:10, fontWeight:800, padding:"1px 7px" }}>{overdueTasks}</span>
              )}
            </button>
          ))}
        </nav>
        {/* Footer */}
        <div style={{ padding:"14px 18px", borderTop:`1px solid ${C.border}` }}>
          <div style={{ fontSize:10, color:C.muted }}>Site Date</div>
          <div style={{ fontSize:12, color:C.text, fontFamily:"monospace" }}>{today.toISOString().split("T")[0]}</div>
          <div style={{ marginTop:8, fontSize:10, color:C.accentDim }}>v1.0 · Preservation Module</div>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex:1, marginLeft:220, padding:"32px 32px 60px" }}>
        {tab==="dashboard" && <Dashboard equipment={equipment} tasks={tasks} inhibits={inhibits} />}
        {tab==="equipment" && <EquipmentRegister equipment={equipment} setEquipment={setEquipment} />}
        {tab==="tasks"     && <PreservationTasks tasks={tasks} setTasks={setTasks} equipment={equipment} />}
        {tab==="schedules" && <Schedules equipment={equipment} tasks={tasks} />}
        {tab==="inhibits"  && <InhibitLog inhibits={inhibits} setInhibits={setInhibits} equipment={equipment} />}
      </div>
    </div>
  );
}
