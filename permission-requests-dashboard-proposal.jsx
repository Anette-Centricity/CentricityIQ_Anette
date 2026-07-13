// Proposal: Government Permission Requests Control Panel
// English interface for tracking citizen and contractor permission requests.

const { useMemo, useState, useRef, useEffect, useCallback } = React;

// ─── Icons ────────────────────────────────────────────────────────────────────

function StatCard({ title, value, subtitle, accent }) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow duration-200 hover:-translate-y-0.5 hover:shadow-lg">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <p className="mt-1 text-3xl font-semibold text-slate-900">{value}</p>
          <p className="mt-2 text-xs text-slate-500">{subtitle}</p>
        </div>
        <span className="h-12 w-3 rounded-full" style={{ background: accent }} />
      </div>
    </article>
  );
}

function DepartmentChip({ label, count, tone, icon }) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium shadow-sm"
      style={{ background: tone, color: '#333333' }}
    >
      <span className="flex h-5 w-5 items-center justify-center text-[#1B4F89]">{icon}</span>
      {label} · {count}
    </span>
  );
}

function ConstructionIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
      <path d="M4 20h16" strokeLinecap="round" />
      <path d="M7 20V9l5-4 5 4v11" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 20v-4h4v4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FireIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
      <path d="M12 3c2 3 4 5 4 8a4 4 0 1 1-8 0c0-3 2-5 4-8Z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 13c1 1 2 1.5 3 1.5s2-.5 3-1.5" strokeLinecap="round" />
    </svg>
  );
}

function PlanningIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
      <path d="M12 21s7-4.8 7-11a4.5 4.5 0 0 0-8-2.3A4.5 4.5 0 0 0 5 10c0 6.2 7 11 7 11Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HealthIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
      <path d="M12 4 7 9v6l5 5 5-5V9l-5-5Z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 8v8M8 12h8" strokeLinecap="round" />
    </svg>
  );
}

function EngineeringIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
      <path d="M12 3 4 7v5c0 4 2.7 7.6 8 9 5.3-1.4 8-5 8-9V7l-8-4Z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FolderPlanIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 13h6M12 10v6" strokeLinecap="round" />
    </svg>
  );
}

function BotIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <rect x="3" y="8" width="18" height="12" rx="3" strokeLinejoin="round" />
      <path d="M8 8V6a4 4 0 0 1 8 0v2" strokeLinecap="round" />
      <circle cx="9" cy="14" r="1" fill="currentColor" />
      <circle cx="15" cy="14" r="1" fill="currentColor" />
      <path d="M9 17.5c.8.7 2 1 3 1s2.2-.3 3-1" strokeLinecap="round" />
    </svg>
  );
}

function FileIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 2v6h6M9 13h6M9 17h4" strokeLinecap="round" />
    </svg>
  );
}

function ClockIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronDownIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SendIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <path d="m22 2-11 11M22 2 15 22l-4-9-9-4 20-7Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HistoryIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <path d="M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.36 2.64L3 8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 3v5h5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 7v5l3 3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function InspectionIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <path d="M9 11l3 3L22 4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function RevisionsIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function AttachIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66L9.41 17.41a2 2 0 0 1-2.83-2.83l8.49-8.48" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function XIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ExpandMessageIcon({ className = "h-3.5 w-3.5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7Z" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlusIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
    </svg>
  );
}

function SearchIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.35-4.35" strokeLinecap="round" />
    </svg>
  );
}

function PermitListIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M8 8h8M8 12h8M8 16h5" strokeLinecap="round" />
    </svg>
  );
}

// ─── Virtual Assistant ────────────────────────────────────────────────────────

const ASSISTANT_KNOWLEDGE = [
  {
    keywords: ['status', 'estado', 'plan'],
    reply: "Your active plans are listed on the left. Each card shows the current status and the permits grouped under that plan. Click any plan card to expand the full permit list.",
    file: null,
  },
  {
    keywords: ['document', 'file', 'upload', 'attach', 'archivo'],
    reply: "Here is the required document checklist for permit submissions. You can download and complete it before uploading to your plan.",
    file: { name: 'Document_Checklist_v3.pdf', size: '142 KB', type: 'PDF' },
  },
  {
    keywords: ['permit', 'permiso', 'construction', 'construccion'],
    reply: "For construction permits you need: (1) Site plan, (2) Safety checklist, (3) Contractor license copy, and (4) Insurance certificate. I'm attaching the full requirements guide.",
    file: { name: 'Construction_Permit_Requirements.pdf', size: '380 KB', type: 'PDF' },
  },
  {
    keywords: ['contact', 'officer', 'person', 'help', 'ayuda'],
    reply: "Each plan has an assigned review officer visible in the plan detail. You can also reach the permits office at permits@centricitygis.com or call (555) 200-4000 Mon–Fri 8am–5pm.",
    file: null,
  },
  {
    keywords: ['history', 'historial', 'past', 'previous', 'anterior'],
    reply: "Switch to the 'Plan History' tab using the toggle at the top of the plans list to see all completed, rejected, and archived plans sorted by date.",
    file: null,
  },
  {
    keywords: ['access', 'acceso', 'external', 'externo', 'internal', 'interno'],
    reply: "Plans support three access roles: Internal (company staff), External (contractors & third parties), and Requesters (applicants). Each role sees the information relevant to them. Contact your admin to change access.",
    file: null,
  },
  {
    keywords: ['approve', 'aprobado', 'review', 'revision'],
    reply: "Approval typically takes 4–8 business days. Once a reviewer acts on a permit, the status updates automatically and you receive an email notification.",
    file: null,
  },
  {
    keywords: ['map', 'site', 'location', 'ubicacion', 'mapa'],
    reply: "I'm sending the GIS data submission template. Fill in the coordinates and parcel ID before uploading to your plan.",
    file: { name: 'GIS_Site_Map_Template.xlsx', size: '54 KB', type: 'XLSX' },
  },
];

function getAssistantReply(input) {
  const lower = input.toLowerCase();
  for (const entry of ASSISTANT_KNOWLEDGE) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      return { text: entry.reply, file: entry.file };
    }
  }
  return {
    text: "I can help with plan status, permit requirements, document uploads, access roles, or contacting review officers. Try asking about any of those topics.",
    file: null,
  };
}

function FileAttachment({ file }) {
  const colors = { PDF: '#e74c3c', XLSX: '#27ae60', DOCX: '#2980b9' };
  return (
    <div className="mt-2 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs shadow-sm">
      <span
        className="rounded px-1.5 py-0.5 text-[10px] font-bold text-white"
        style={{ background: colors[file.type] || '#555' }}
      >
        {file.type}
      </span>
      <FileIcon className="h-3.5 w-3.5 text-slate-500" />
      <span className="font-medium text-slate-700">{file.name}</span>
      <span className="text-slate-400">{file.size}</span>
      <button
        type="button"
        className="ml-1 rounded-lg bg-[#1B4F89] px-2 py-0.5 text-[10px] font-semibold text-white hover:bg-[#163a66]"
      >
        Download
      </button>
    </div>
  );
}

function VirtualAssistant() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      text: "Hello! I'm your Plans Assistant. Ask me about permit requirements, plan status, document uploads, access roles, or anything else related to your plans.",
      file: null,
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  function handleSend() {
    const text = input.trim();
    if (!text) return;
    const userMsg = { id: Date.now(), role: 'user', text, file: null };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      const reply = getAssistantReply(text);
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: 'assistant', text: reply.text, file: reply.file },
      ]);
    }, 900);
  }

  const quickPrompts = ['Document requirements', 'Plan status', 'Who to contact', 'Access roles'];

  return (
    <article className="flex flex-col bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden" style={{ height: 520 }}>
      <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4 bg-gradient-to-r from-[#1B4F89] to-[#22A6DE]">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
          <BotIcon className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Plans Assistant</p>
          <p className="text-xs text-sky-100">Answers questions · delivers files</p>
        </div>
        <span className="ml-auto flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium text-white">
          <span className="h-1.5 w-1.5 rounded-full bg-green-300" />
          Online
        </span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 p-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[82%] ${msg.role === 'user' ? '' : 'flex gap-2.5'}`}>
              {msg.role === 'assistant' && (
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#edf7ff]">
                  <BotIcon className="h-4 w-4 text-[#1B4F89]" />
                </div>
              )}
              <div>
                <div
                  className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#1B4F89] text-white'
                      : 'bg-slate-50 border border-slate-200 text-slate-800'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.file && <FileAttachment file={msg.file} />}
              </div>
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex justify-start gap-2.5">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#edf7ff]">
              <BotIcon className="h-4 w-4 text-[#1B4F89]" />
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3">
              <span className="flex gap-1">
                <span className="h-2 w-2 rounded-full bg-slate-300 animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="h-2 w-2 rounded-full bg-slate-300 animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="h-2 w-2 rounded-full bg-slate-300 animate-bounce" style={{ animationDelay: '300ms' }} />
              </span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="border-t border-slate-100 p-3 space-y-2">
        <div className="flex flex-wrap gap-1.5">
          {quickPrompts.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => { setInput(q); }}
              className="rounded-full border border-[#d7ebfb] bg-[#f4fbff] px-2.5 py-1 text-xs font-medium text-[#1B4F89] hover:bg-[#e0f1ff] transition-colors"
            >
              {q}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about permits, documents, status…"
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#22A6DE] focus:ring-2 focus:ring-[#22A6DE]/20"
          />
          <button
            type="button"
            onClick={handleSend}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1B4F89] text-white shadow-sm hover:bg-[#163a66] transition-colors"
          >
            <SendIcon />
          </button>
        </div>
      </div>
    </article>
  );
}

// ─── User Directory ───────────────────────────────────────────────────────────

const ROLE_USERS_INITIAL = {
  Internal: [
    { id: 'u1', name: 'Jorge Morales', email: 'j.morales@gov.city', title: 'Senior Permit Officer', department: 'Construction', plans: ['PLN-001', 'PLN-H01', 'PLN-H06'] },
    { id: 'u2', name: 'Sandra Alvarez', email: 's.alvarez@gov.city', title: 'Zoning Review Officer', department: 'Planning', plans: ['PLN-002', 'PLN-H02', 'PLN-H05'] },
    { id: 'u3', name: 'Raymond Chen', email: 'r.chen@gov.city', title: 'Health & Safety Inspector', department: 'Health', plans: ['PLN-003', 'PLN-H03'] },
    { id: 'u4', name: 'Luis Torres', email: 'l.torres@gov.city', title: 'Engineering Plan Reviewer', department: 'Engineering', plans: ['PLN-004', 'PLN-H04', 'PLN-H05'] },
    { id: 'u5', name: 'Maria Rivera', email: 'm.rivera@gov.city', title: 'Field Inspector', department: 'Construction', plans: ['PLN-001', 'PLN-003', 'PLN-H01'] },
  ],
  Collaborators: [
    { id: 'u6', name: 'Thomas Ng', email: 't.ng@bridgeworks.com', title: 'Structural Engineer', department: 'Engineering', plans: ['PLN-001', 'PLN-002', 'PLN-H02'] },
    { id: 'u7', name: 'Diana Kim', email: 'd.kim@trafficstudies.com', title: 'Traffic Consultant', department: 'Construction', plans: ['PLN-004', 'PLN-H05'] },
    { id: 'u8', name: 'Laura Park', email: 'l.park@healthconsult.com', title: 'Environmental Analyst', department: 'Health', plans: ['PLN-004', 'PLN-H02', 'PLN-H03'] },
    { id: 'u9', name: 'Aaron Watts', email: 'a.watts@firesafety.com', title: 'Fire Safety Consultant', department: 'Firefighters', plans: ['PLN-001', 'PLN-004', 'PLN-H03'] },
  ],
  Requesters: [
    { id: 'u10', name: 'Metro Build Group', email: 'permits@metrobuild.com', title: 'Developer', department: 'Private', plans: ['PLN-001', 'PLN-H01', 'PLN-H06'] },
    { id: 'u11', name: 'North District Planning Office', email: 'contact@ndpo.gov', title: 'District Office', department: 'Government', plans: ['PLN-002', 'PLN-H05'] },
    { id: 'u12', name: 'Green Valley Clinic', email: 'admin@greenvalley.org', title: 'Healthcare Facility', department: 'Health', plans: ['PLN-003', 'PLN-H03'] },
    { id: 'u13', name: 'BridgeWorks Engineering', email: 'ops@bridgeworks.com', title: 'Engineering Firm', department: 'Engineering', plans: ['PLN-004', 'PLN-H02'] },
  ],
  Contractors: [
    { id: 'u14', name: 'Carlos Reyes', email: 'c.reyes@reyesplumbing.com', title: 'Master Plumber', department: 'Construction', plans: ['PLN-003'] },
    { id: 'u15', name: 'Elena Vasquez', email: 'e.vasquez@varchitects.com', title: 'Architect', department: 'Construction', plans: ['PLN-001', 'PLN-H06'] },
    { id: 'u16', name: 'Paul Okafor', email: 'p.okafor@okaforelectric.com', title: 'Electrician', department: 'Engineering', plans: ['PLN-001', 'PLN-H02'] },
    { id: 'u17', name: 'Mia Fontaine', email: 'm.fontaine@mfcivil.com', title: 'Civil Engineer', department: 'Engineering', plans: ['PLN-004', 'PLN-H04'] },
    { id: 'u18', name: 'Jake Sullivan', email: 'j.sullivan@sullivanroofing.com', title: 'Roofing Contractor', department: 'Construction', plans: ['PLN-H01'] },
  ],
  Stakeholders: [
    { id: 'u19', name: 'Patricia Morales', email: 'p.morales@gmail.com', title: 'Family member', department: 'Personal', plans: ['PLN-003'] },
    { id: 'u20', name: 'Dr. Samuel Ortiz', email: 's.ortiz@cityhospital.org', title: 'Attending physician', department: 'Health', plans: ['PLN-003', 'PLN-H03'] },
    { id: 'u21', name: 'Residents Association — South Side', email: 'info@southsideras.org', title: 'Community group', department: 'Community', plans: ['PLN-004', 'PLN-H05'] },
    { id: 'u22', name: 'Roberto Lins', email: 'r.lins@gmail.com', title: 'Emergency contact', department: 'Personal', plans: ['PLN-001'] },
    { id: 'u23', name: 'City Ombudsman Office', email: 'ombudsman@gov.city', title: 'Oversight body', department: 'Government', plans: ['PLN-004'] },
  ],
};

function getInitials(name) {
  return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
}

const AVATAR_COLORS = ['#1B4F89', '#15803d', '#a16207', '#7e22ce', '#0891b2', '#be185d', '#b45309'];
function avatarColor(id) {
  const n = parseInt(id.replace('u', ''), 10);
  return AVATAR_COLORS[n % AVATAR_COLORS.length];
}

function UserDirectoryModal({ role, roleIcon, onClose }) {
  const [users, setUsers] = useState(ROLE_USERS_INITIAL[role] || []);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', title: '', department: '', plans: '' });
  const [formError, setFormError] = useState('');

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    u.title.toLowerCase().includes(search.toLowerCase())
  );

  function handleAdd() {
    if (!form.name.trim() || !form.email.trim()) {
      setFormError('Name and email are required.');
      return;
    }
    const newUser = {
      id: 'u' + Date.now(),
      name: form.name.trim(),
      email: form.email.trim(),
      title: form.title.trim() || '—',
      department: form.department.trim() || '—',
      plans: form.plans ? form.plans.split(',').map(p => p.trim()).filter(Boolean) : [],
    };
    setUsers(prev => [newUser, ...prev]);
    setForm({ name: '', email: '', title: '', department: '', plans: '' });
    setFormError('');
    setShowForm(false);
  }

  const c = ROLE_COLORS[role] || ROLE_COLORS['Internal'];

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 9999, background: 'rgba(15,23,42,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden" style={{ maxHeight: '90vh' }}>
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: c.bg, border: `1.5px solid ${c.border}` }}>
              {roleIcon}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-semibold text-slate-900">Directory</h2>
                <RoleBadge role={role} />
              </div>
              <p className="text-xs text-slate-500">{users.length} member{users.length !== 1 ? 's' : ''} · click a member to view details</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100 transition-colors">
            <XIcon className="h-4 w-4" />
          </button>
        </div>

        {/* Search + Add */}
        <div className="flex gap-2 px-6 py-3 border-b border-slate-100">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by name, email or title…"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 outline-none focus:border-[#22A6DE] focus:ring-2 focus:ring-[#22A6DE]/20"
            />
          </div>
          <button
            type="button"
            onClick={() => { setShowForm(v => !v); setFormError(''); }}
            className="flex items-center gap-1.5 rounded-xl bg-[#1B4F89] px-3 py-2 text-xs font-semibold text-white hover:bg-[#163a66] transition-colors shrink-0"
          >
            <PlusIcon className="h-3.5 w-3.5" />
            Add User
          </button>
        </div>

        {/* Add user form */}
        {showForm && (
          <div className="px-6 py-4 border-b border-slate-100 bg-[#f8fbff] space-y-3">
            <p className="text-xs font-semibold text-[#1B4F89] tracking-wide">New {role.toLowerCase()} user</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                { key: 'name', label: 'Full name *', placeholder: 'e.g. Ana García' },
                { key: 'email', label: 'Email *', placeholder: 'e.g. ana@example.com' },
                { key: 'title', label: 'Title / trade', placeholder: 'e.g. Architect' },
                { key: 'department', label: 'Department', placeholder: 'e.g. Engineering' },
              ].map(({ key, label, placeholder }) => (
                <label key={key} className="flex flex-col gap-1 text-xs font-medium text-slate-600">
                  {label}
                  <input
                    type="text"
                    value={form[key]}
                    onChange={e => setForm(prev => ({ ...prev, [key]: e.target.value }))}
                    placeholder={placeholder}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#22A6DE] focus:ring-2 focus:ring-[#22A6DE]/20"
                  />
                </label>
              ))}
              <label className="flex flex-col gap-1 text-xs font-medium text-slate-600 sm:col-span-2">
                Assigned plans (comma separated)
                <input
                  type="text"
                  value={form.plans}
                  onChange={e => setForm(prev => ({ ...prev, plans: e.target.value }))}
                  placeholder="e.g. PLN-001, PLN-003"
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#22A6DE] focus:ring-2 focus:ring-[#22A6DE]/20"
                />
              </label>
            </div>
            {formError && <p className="text-xs text-red-500">{formError}</p>}
            <div className="flex gap-2 pt-1">
              <button type="button" onClick={handleAdd} className="rounded-xl bg-[#1B4F89] px-4 py-2 text-xs font-semibold text-white hover:bg-[#163a66] transition-colors">
                Save User
              </button>
              <button type="button" onClick={() => { setShowForm(false); setFormError(''); }} className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* User list */}
        <div className="overflow-y-auto flex-1 px-6 py-3 space-y-2">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-400">No users match your search.</div>
          ) : (
            filtered.map(user => (
              <div key={user.id} className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 hover:bg-[#f4fbff] hover:border-[#d7ebfb] transition-colors cursor-pointer">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                  style={{ background: avatarColor(user.id) }}
                >
                  {getInitials(user.name)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-slate-900">{user.name}</p>
                    <span className="text-xs text-slate-500">{user.title}</span>
                  </div>
                  <p className="text-xs text-slate-500 truncate">{user.email}</p>
                  {user.plans.length > 0 && (
                    <div className="mt-1 flex flex-wrap gap-1">
                      {user.plans.map(p => (
                        <span key={p} className="rounded-full bg-[#edf7ff] border border-[#d7ebfb] px-2 py-0.5 text-[10px] font-semibold text-[#1B4F89]">{p}</span>
                      ))}
                    </div>
                  )}
                </div>
                <span className="shrink-0 rounded-lg bg-white border border-slate-200 px-2 py-1 text-[11px] font-medium text-slate-500">{user.department}</span>
              </div>
            ))
          )}
        </div>

        <div className="px-6 py-3 border-t border-slate-100 flex items-center justify-between">
          <p className="text-xs text-slate-400">{filtered.length} of {users.length} shown</p>
          <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Plans Screen ─────────────────────────────────────────────────────────────

const ROLE_COLORS = {
  Internal:      { bg: '#edf7ff', text: '#1B4F89', border: '#d7ebfb' },
  Collaborators: { bg: '#f0fdf4', text: '#15803d', border: '#bbf7d0' },
  Requesters:    { bg: '#fefce8', text: '#a16207', border: '#fde68a' },
  Contractors:   { bg: '#fdf4ff', text: '#7e22ce', border: '#e9d5ff' },
  Stakeholders:  { bg: '#fff1f2', text: '#be123c', border: '#fecdd3' },
};

function RoleBadge({ role }) {
  const c = ROLE_COLORS[role] || ROLE_COLORS['Internal'];
  return (
    <span
      className="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold"
      style={{ background: c.bg, color: c.text, border: `1px solid ${c.border}` }}
    >
      {role}
    </span>
  );
}

const STATUS_STYLES = {
  'Active': { bg: '#edf7ff', text: '#1B4F89' },
  'In Review': { bg: '#fef9c3', text: '#854d0e' },
  'Approved': { bg: '#f0fdf4', text: '#15803d' },
  'On Hold': { bg: '#fef2f2', text: '#b91c1c' },
  'Completed': { bg: '#f1f5f9', text: '#475569' },
  'Archived': { bg: '#f1f5f9', text: '#94a3b8' },
};

function StatusBadge({ status }) {
  const s = STATUS_STYLES[status] || STATUS_STYLES['Active'];
  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold"
      style={{ background: s.bg, color: s.text }}
    >
      {status}
    </span>
  );
}

const PLAN_TABS = [
  { key: 'permits',     label: 'Permits',     Icon: PermitListIcon },
  { key: 'history',     label: 'History',     Icon: HistoryIcon },
  { key: 'revisions',   label: 'Revisions',   Icon: RevisionsIcon },
  { key: 'inspections', label: 'Inspections', Icon: InspectionIcon },
  { key: 'files',       label: 'Files',       Icon: AttachIcon },
];

const HISTORY_TYPE_STYLES = {
  submit:     { bg: '#edf7ff', text: '#1B4F89', dot: '#22A6DE' },
  status:     { bg: '#f0fdf4', text: '#15803d', dot: '#22c55e' },
  review:     { bg: '#fefce8', text: '#a16207', dot: '#eab308' },
  comment:    { bg: '#f8fafc', text: '#475569', dot: '#94a3b8' },
  inspection: { bg: '#fdf4ff', text: '#7e22ce', dot: '#a855f7' },
  rejection:  { bg: '#fef2f2', text: '#b91c1c', dot: '#ef4444' },
  approval:   { bg: '#f0fdf4', text: '#15803d', dot: '#22c55e' },
  upload:     { bg: '#eff6ff', text: '#1d4ed8', dot: '#3b82f6' },
};

function TimelineEvent({ event }) {
  const s = HISTORY_TYPE_STYLES[event.type] || HISTORY_TYPE_STYLES.comment;
  return (
    <div className="flex gap-3 pb-4 last:pb-0">
      <div className="flex flex-col items-center shrink-0">
        <span className="mt-1 h-2.5 w-2.5 rounded-full border-2 border-white shadow-sm" style={{ background: s.dot }} />
        <span className="mt-1 flex-1 w-px bg-slate-100" style={{ minHeight: 16 }} />
      </div>
      <div className="min-w-0 pb-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold" style={{ color: s.text }}>{event.event}</span>
          <span className="rounded-full px-1.5 py-0.5 text-[10px] font-semibold" style={{ background: s.bg, color: s.text }}>{event.type}</span>
        </div>
        <p className="text-[11px] text-slate-500 mt-0.5">{event.user} · {event.date} {event.time}</p>
        {event.note && <p className="mt-1 text-xs text-slate-600 bg-slate-50 rounded-lg px-2.5 py-1.5 border border-slate-100">{event.note}</p>}
      </div>
    </div>
  );
}

const INSPECTION_RESULT_STYLES = {
  Passed:  { bg: '#f0fdf4', text: '#15803d', border: '#bbf7d0' },
  Failed:  { bg: '#fef2f2', text: '#b91c1c', border: '#fecaca' },
  Pending: { bg: '#fefce8', text: '#a16207', border: '#fde68a' },
};

function InspectionRow({ item }) {
  const s = INSPECTION_RESULT_STYLES[item.result] || INSPECTION_RESULT_STYLES.Pending;
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xs font-mono text-slate-400 shrink-0">{item.id}</span>
          <span className="text-sm font-medium text-slate-800 truncate">{item.name}</span>
        </div>
        <span className="rounded-full px-2 py-0.5 text-[11px] font-bold shrink-0" style={{ background: s.bg, color: s.text, border: `1px solid ${s.border}` }}>{item.result}</span>
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500">
        <span>Inspector: <span className="font-medium text-slate-700">{item.inspector}</span></span>
        <span>Dept: <span className="font-medium text-slate-700">{item.department}</span></span>
        <span>{item.date}</span>
      </div>
      {item.notes && <p className="text-[11px] text-slate-500 italic">{item.notes}</p>}
    </div>
  );
}

const REVISION_STATUS_STYLES = {
  Approved: { bg: '#f0fdf4', text: '#15803d' },
  Rejected: { bg: '#fef2f2', text: '#b91c1c' },
  Pending:  { bg: '#fefce8', text: '#a16207' },
  Draft:    { bg: '#f1f5f9', text: '#475569' },
};

function RevisionRow({ item }) {
  const s = REVISION_STATUS_STYLES[item.status] || REVISION_STATUS_STYLES.Draft;
  return (
    <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3">
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white border border-slate-200 text-xs font-bold text-[#1B4F89]">{item.version}</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-slate-800 truncate">{item.summary}</p>
          <span className="rounded-full px-2 py-0.5 text-[10px] font-bold shrink-0" style={{ background: s.bg, color: s.text }}>{item.status}</span>
        </div>
        <p className="text-[11px] text-slate-500 mt-0.5">{item.author} · {item.date}</p>
        {item.changes && <p className="mt-1 text-[11px] text-slate-500">{item.changes}</p>}
      </div>
    </div>
  );
}

const FILE_TYPE_COLORS = { PDF: '#e74c3c', XLSX: '#27ae60', DOCX: '#2980b9', DWG: '#7e22ce', JPG: '#ea580c', PNG: '#0891b2', ZIP: '#78716c' };

// Maps a file's raw revision key (item.version, e.g. 'v3') to the same
// per-permit sequential label shown in Compare (e.g. 'v2') — plan.revisions
// (plus any applicant-uploaded extraRevisions) is newest-first per permit,
// so oldest-first position + 1 is the label. Keeping this in sync with
// Compare's own numbering is what prevents Files from skipping a version.
function displayVersionFor(plan, permitId, rawVersion, extraRevisions) {
  if (!plan || !rawVersion) return null;
  const merged = [...(extraRevisions || []).slice().reverse(), ...(plan.revisions || [])];
  const orderedOldestFirst = merged.filter(r => r.permitId === permitId).slice().reverse();
  const idx = orderedOldestFirst.findIndex(r => r.version === rawVersion);
  return idx === -1 ? null : `v${idx + 1}`;
}

// ─── Multi-Page Sheet Previews ────────────────────────────────────────────────

function SheetPreviewSVG({ sheet, title, fileName }) {
  const prefix = (sheet || '').split('-')[0];
  const num = parseInt(((sheet || 'X-1').split('-')[1])) || 1;
  const pid = (sheet || 'x').replace(/[^a-z0-9]/gi, '_');

  const headerEl = (
    <>
      <rect x="0" y="0" width="280" height="27" fill="#1B4F89" />
      <text x="10" y="11" fontSize="6.5" fontWeight="600" fill="white">{fileName}</text>
      <text x="10" y="22" fontSize="5.5" fill="#93c5fd">{sheet} · {title}</text>
      <text x="268" y="16" fontSize="7" fontWeight="bold" fill="white" textAnchor="end">{sheet}</text>
    </>
  );

  if (prefix === 'SP' && num === 1) {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        <defs>
          <pattern id={`hatch_${pid}`} patternUnits="userSpaceOnUse" width="5" height="5" patternTransform="rotate(45)">
            <rect width="5" height="5" fill="#eef5fb" />
            <line x1="0" y1="0" x2="0" y2="5" stroke="#bcd4ea" strokeWidth="1" />
          </pattern>
        </defs>
        {headerEl}
        <rect x="25" y="45" width="230" height="208" fill="none" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3 2" />
        <text x="27" y="41" fontSize="5.5" fill="#94a3b8">PROPERTY LINE</text>
        <rect x="46" y="60" width="194" height="175" fill={`url(#hatch_${pid})`} stroke="#1B4F89" strokeWidth="1.6" />
        <line x1="46" y1="107" x2="240" y2="107" stroke="#1B4F89" strokeWidth="0.75" />
        <line x1="46" y1="155" x2="240" y2="155" stroke="#1B4F89" strokeWidth="0.75" />
        <line x1="143" y1="60" x2="143" y2="235" stroke="#1B4F89" strokeWidth="0.75" />
        <text x="58" y="86" fontSize="6.5" fill="#1B4F89">LOBBY</text>
        <text x="158" y="86" fontSize="6.5" fill="#1B4F89">RETAIL</text>
        <text x="58" y="134" fontSize="6.5" fill="#1B4F89">CORE</text>
        <text x="158" y="134" fontSize="6.5" fill="#1B4F89">UNITS A</text>
        <text x="58" y="200" fontSize="6.5" fill="#1B4F89">UNITS B</text>
        <text x="158" y="200" fontSize="6.5" fill="#1B4F89">UNITS C</text>
        <line x1="218" y1="60" x2="218" y2="274" stroke="#1B4F89" strokeWidth="1.2" strokeDasharray="4 2" />
        <line x1="218" y1="266" x2="252" y2="266" stroke="#334155" strokeWidth="1" />
        <text x="235" y="279" fontSize="7" fontWeight="bold" fill="#1B4F89" textAnchor="middle">5m setback</text>
        <text x="28" y="262" fontSize="5.5" fill="#94a3b8">PARKING</text>
        {[0,1,2,3].map(i => <rect key={i} x={28+i*18} y="264" width="14" height="22" fill="none" stroke="#94a3b8" strokeWidth="0.75" />)}
        <g transform="translate(256,45)">
          <polygon points="0,-9 3,4 0,1 -3,4" fill="#334155" />
          <text x="0" y="14" fontSize="6" fontWeight="bold" textAnchor="middle" fill="#334155">N</text>
        </g>
        <g transform="translate(14,310)">
          <line x1="0" y1="0" x2="40" y2="0" stroke="#334155" strokeWidth="1.5" />
          <line x1="0" y1="-3" x2="0" y2="3" stroke="#334155" strokeWidth="1" />
          <line x1="40" y1="-3" x2="40" y2="3" stroke="#334155" strokeWidth="1" />
          <text x="20" y="11" fontSize="5.5" textAnchor="middle" fill="#334155">0 — 10m · SCALE 1:200</text>
        </g>
      </svg>
    );
  }

  if (prefix === 'SP' && num === 2) {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        {headerEl}
        <rect x="30" y="50" width="220" height="245" fill="white" stroke="#1B4F89" strokeWidth="2" />
        <rect x="30" y="142" width="220" height="20" fill="#f1f5f9" stroke="#1B4F89" strokeWidth="0.75" />
        <text x="140" y="155" fontSize="5.5" fill="#475569" textAnchor="middle">CORRIDOR</text>
        {[0,1,2,3].map(i => (
          <g key={i}>
            <rect x={30+i*55} y="50" width="55" height="92" fill="#eef5fb" stroke="#1B4F89" strokeWidth="0.75" />
            <text x={57+i*55} y="96" fontSize="5.5" fill="#1B4F89" textAnchor="middle">UNIT {String.fromCharCode(65+i)}</text>
            <text x={57+i*55} y="106" fontSize="5" fill="#64748b" textAnchor="middle">42 m²</text>
          </g>
        ))}
        {[0,1,2,3].map(i => (
          <g key={i}>
            <rect x={30+i*55} y="162" width="55" height="133" fill="#eef5fb" stroke="#1B4F89" strokeWidth="0.75" />
            <text x={57+i*55} y="226" fontSize="5.5" fill="#1B4F89" textAnchor="middle">UNIT {String.fromCharCode(69+i)}</text>
            <text x={57+i*55} y="236" fontSize="5" fill="#64748b" textAnchor="middle">58 m²</text>
          </g>
        ))}
        <line x1="30" y1="306" x2="250" y2="306" stroke="#334155" strokeWidth="0.75" />
        <line x1="30" y1="303" x2="30" y2="309" stroke="#334155" strokeWidth="0.75" />
        <line x1="250" y1="303" x2="250" y2="309" stroke="#334155" strokeWidth="0.75" />
        <text x="140" y="318" fontSize="5.5" fontWeight="bold" fill="#334155" textAnchor="middle">44.0 m</text>
        <rect x="115" y="50" width="30" height="30" fill="#dbeafe" stroke="#3b82f6" strokeWidth="0.75" />
        {[1,2,3,4].map(i => <line key={i} x1="115" y1={50+i*6} x2="145" y2={50+i*6} stroke="#3b82f6" strokeWidth="0.5" />)}
        <text x="130" y="91" fontSize="4.5" fill="#3b82f6" textAnchor="middle">STAIR</text>
        <rect x="148" y="50" width="22" height="22" fill="#fef9c3" stroke="#ca8a04" strokeWidth="0.75" />
        <text x="159" y="66" fontSize="4.5" fill="#ca8a04" textAnchor="middle">LIFT</text>
        <text x="140" y="338" fontSize="6" fill="#475569" textAnchor="middle" fontWeight="500">TYPICAL FLOOR PLAN · LEVELS 3–15</text>
        <g transform="translate(14,322)">
          <line x1="0" y1="0" x2="36" y2="0" stroke="#334155" strokeWidth="1.5" />
          <line x1="0" y1="-3" x2="0" y2="3" stroke="#334155" strokeWidth="1" />
          <line x1="36" y1="-3" x2="36" y2="3" stroke="#334155" strokeWidth="1" />
          <text x="18" y="11" fontSize="5.5" textAnchor="middle" fill="#334155">0 — 9m · 1:150</text>
        </g>
      </svg>
    );
  }

  if (prefix === 'SP' && num === 3) {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        {headerEl}
        <line x1="20" y1="312" x2="262" y2="312" stroke="#334155" strokeWidth="2" />
        <text x="22" y="323" fontSize="5" fill="#94a3b8">GROUND LINE (GL ±0.00)</text>
        <rect x="50" y="78" width="180" height="234" fill="#eef5fb" stroke="#1B4F89" strokeWidth="1.5" />
        {Array.from({length:12}, (_,i) => (
          <line key={i} x1="50" y1={78+i*19.5} x2="230" y2={78+i*19.5} stroke="#bcd4ea" strokeWidth="0.5" />
        ))}
        {Array.from({length:11}, (_,row) =>
          [0,1,2,3,4].map(col => (
            <rect key={`${row}-${col}`} x={58+col*34} y={83+row*19.5} width="21" height="12" fill="#dbeafe" stroke="#3b82f6" strokeWidth="0.5" rx="1" />
          ))
        )}
        <rect x="50" y="68" width="180" height="10" fill="#1B4F89" />
        <rect x="50" y="293" width="180" height="19" fill="#f1f5f9" stroke="#1B4F89" strokeWidth="0.75" />
        <rect x="105" y="282" width="70" height="30" fill="#bfdbfe" stroke="#1B4F89" strokeWidth="1" />
        <text x="140" y="300" fontSize="5.5" fill="#1B4F89" textAnchor="middle">MAIN ENTRY</text>
        {Array.from({length:6}, (_,i) => (
          <g key={i}>
            <line x1="40" y1={78+i*39} x2="50" y2={78+i*39} stroke="#334155" strokeWidth="0.75" />
            <text x="38" y={81+i*39} fontSize="5" fill="#475569" textAnchor="end">FL {12-i*2}</text>
          </g>
        ))}
        <line x1="240" y1="68" x2="240" y2="312" stroke="#334155" strokeWidth="0.75" />
        <line x1="237" y1="68" x2="243" y2="68" stroke="#334155" strokeWidth="0.75" />
        <line x1="237" y1="312" x2="243" y2="312" stroke="#334155" strokeWidth="0.75" />
        <text x="252" y="192" fontSize="5.5" fontWeight="bold" fill="#334155" textAnchor="middle" transform="rotate(90,252,192)">48.0 m</text>
        <text x="140" y="342" fontSize="6.5" fill="#1B4F89" textAnchor="middle" fontWeight="600">NORTH ELEVATION · 1:200</text>
      </svg>
    );
  }

  if (prefix === 'SP' && num === 4) {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        {headerEl}
        <text x="140" y="52" fontSize="6" fontWeight="600" fill="#1B4F89" textAnchor="middle">SECTION A-A · FOUNDATION DETAIL</text>
        {Array.from({length:8}, (_,i) => (
          <line key={i} x1={35+i*12} y1="292" x2={28+i*12} y2="302" stroke="#94a3b8" strokeWidth="0.75" />
        ))}
        <line x1="30" y1="292" x2="252" y2="292" stroke="#334155" strokeWidth="2" />
        <text x="252" y="300" fontSize="5" fill="#94a3b8">N.G.L.</text>
        <rect x="80" y="248" width="120" height="44" fill="#e2e8f0" stroke="#334155" strokeWidth="1" />
        <text x="140" y="273" fontSize="5.5" fill="#334155" textAnchor="middle">CONCRETE PAD FOOTING</text>
        <text x="140" y="283" fontSize="5" fill="#64748b" textAnchor="middle">1200 × 1200 × 450</text>
        <rect x="120" y="120" width="40" height="128" fill="#cbd5e1" stroke="#334155" strokeWidth="1" />
        <text x="140" y="188" fontSize="5.5" fill="#334155" textAnchor="middle">300×300</text>
        <text x="140" y="198" fontSize="5" fill="#64748b" textAnchor="middle">COL</text>
        {[90,105,120,135,155,170,185,200].map(y => (
          <line key={y} x1="125" y1={y} x2="155" y2={y} stroke="#dc2626" strokeWidth="0.75" strokeDasharray="2 1" />
        ))}
        {[258,268,278].map(y => (
          <line key={y} x1="82" y1={y} x2="198" y2={y} stroke="#dc2626" strokeWidth="0.75" strokeDasharray="2 1" />
        ))}
        <line x1="80" y1="320" x2="200" y2="320" stroke="#334155" strokeWidth="0.75" />
        <polygon points="80,320 86,317 86,323" fill="#334155" />
        <polygon points="200,320 194,317 194,323" fill="#334155" />
        <text x="140" y="331" fontSize="5.5" fontWeight="bold" fill="#334155" textAnchor="middle">1200 mm</text>
        <line x1="58" y1="248" x2="58" y2="292" stroke="#334155" strokeWidth="0.75" />
        <polygon points="58,248 55,254 61,254" fill="#334155" />
        <polygon points="58,292 55,286 61,286" fill="#334155" />
        <text x="50" y="273" fontSize="5.5" fontWeight="bold" fill="#334155" textAnchor="end">450</text>
        <rect x="15" y="308" width="6" height="6" fill="#cbd5e1" stroke="#334155" strokeWidth="0.75" />
        <text x="24" y="315" fontSize="5" fill="#334155">Concrete f'c 30 MPa</text>
        <line x1="15" y1="320" x2="21" y2="320" stroke="#dc2626" strokeWidth="0.75" strokeDasharray="2 1" />
        <text x="24" y="324" fontSize="5" fill="#334155">Rebar Y16 @ 200 mm c/c</text>
        <text x="140" y="345" fontSize="5.5" fill="#475569" textAnchor="middle">SCALE 1:20 · ALL DIMS IN mm UNLESS NOTED</text>
      </svg>
    );
  }

  /* ── SP-05 South Elevation ─────────────────────────────────────────── */
  if (prefix === 'SP' && num === 5) {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        {headerEl}
        <line x1="20" y1="310" x2="262" y2="310" stroke="#334155" strokeWidth="2" />
        <text x="22" y="321" fontSize="5" fill="#94a3b8">G.L. ±0.00</text>
        <rect x="60" y="80" width="160" height="230" fill="#f8fafc" stroke="#1B4F89" strokeWidth="1.5" />
        {Array.from({length:11}, (_,r) => [0,1,2].map(c => (
          <rect key={`${r}-${c}`} x={68+c*50} y={86+r*19} width="34" height="12" fill="#bfdbfe" stroke="#3b82f6" strokeWidth="0.5" rx="1" />
        )))}
        <rect x="60" y="70" width="160" height="10" fill="#1B4F89" />
        <rect x="60" y="295" width="160" height="15" fill="#e2e8f0" stroke="#1B4F89" strokeWidth="0.75" />
        <rect x="100" y="270" width="80" height="25" fill="#bfdbfe" stroke="#1B4F89" strokeWidth="1" />
        <text x="140" y="286" fontSize="5" fill="#1B4F89" textAnchor="middle">SOUTH ENTRY</text>
        <rect x="115" y="80" width="50" height="15" fill="#1B4F89" opacity="0.3" />
        <text x="140" y="340" fontSize="6.5" fill="#1B4F89" textAnchor="middle" fontWeight="600">SOUTH ELEVATION · 1:200</text>
      </svg>
    );
  }

  /* ── SP-06 East Elevation ──────────────────────────────────────────── */
  if (prefix === 'SP' && num === 6) {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        {headerEl}
        <line x1="20" y1="310" x2="262" y2="310" stroke="#334155" strokeWidth="2" />
        <text x="22" y="321" fontSize="5" fill="#94a3b8">G.L. ±0.00</text>
        <rect x="80" y="65" width="120" height="245" fill="#f8fafc" stroke="#1B4F89" strokeWidth="1.5" />
        {Array.from({length:12}, (_,r) => [0,1].map(c => (
          <rect key={`${r}-${c}`} x={90+c*56} y={71+r*18} width="38" height="11" fill="#dbeafe" stroke="#3b82f6" strokeWidth="0.5" rx="1" />
        )))}
        <rect x="80" y="55" width="120" height="10" fill="#0f172a" />
        <rect x="80" y="295" width="120" height="15" fill="#e2e8f0" stroke="#334155" strokeWidth="0.75" />
        <line x1="249" y1="65" x2="249" y2="310" stroke="#334155" strokeWidth="0.75" />
        <text x="258" y="190" fontSize="5.5" fontWeight="bold" fill="#334155" textAnchor="middle" transform="rotate(90,258,190)">48.0 m</text>
        <text x="140" y="340" fontSize="6.5" fill="#1B4F89" textAnchor="middle" fontWeight="600">EAST ELEVATION · 1:200</text>
      </svg>
    );
  }

  /* ── SP-07 West Elevation ──────────────────────────────────────────── */
  if (prefix === 'SP' && num === 7) {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        {headerEl}
        <line x1="20" y1="310" x2="262" y2="310" stroke="#334155" strokeWidth="2" />
        <text x="22" y="321" fontSize="5" fill="#94a3b8">G.L. ±0.00</text>
        <rect x="80" y="65" width="120" height="245" fill="#f0f9ff" stroke="#1B4F89" strokeWidth="1.5" />
        {Array.from({length:12}, (_,r) => [0,1].map(c => (
          <rect key={`${r}-${c}`} x={90+c*56} y={71+r*18} width="38" height="11" fill="#e0f2fe" stroke="#0284c7" strokeWidth="0.5" rx="1" />
        )))}
        <rect x="80" y="55" width="120" height="10" fill="#1B4F89" />
        <rect x="80" y="280" width="120" height="30" fill="#f1f5f9" stroke="#1B4F89" strokeWidth="0.75" />
        <text x="140" y="299" fontSize="5" fill="#475569" textAnchor="middle">SERVICE ENTRY</text>
        <rect x="105" y="255" width="30" height="25" fill="none" stroke="#64748b" strokeWidth="1" strokeDasharray="2 1" />
        <text x="120" y="270" fontSize="4.5" fill="#64748b" textAnchor="middle">A/C</text>
        <text x="140" y="340" fontSize="6.5" fill="#1B4F89" textAnchor="middle" fontWeight="600">WEST ELEVATION · 1:200</text>
      </svg>
    );
  }

  /* ── SP-08 Roof Plan ───────────────────────────────────────────────── */
  if (prefix === 'SP' && num === 8) {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        {headerEl}
        <text x="140" y="48" fontSize="6" fontWeight="600" fill="#1B4F89" textAnchor="middle">ROOF PLAN · LEVEL 16</text>
        <rect x="30" y="55" width="220" height="250" fill="#f0fdf4" stroke="#1B4F89" strokeWidth="1.5" />
        <rect x="42" y="67" width="196" height="226" fill="none" stroke="#94a3b8" strokeWidth="0.75" strokeDasharray="3 2" />
        {/* Roof equipment */}
        <rect x="55" y="75" width="50" height="35" fill="#d1fae5" stroke="#059669" strokeWidth="1" rx="2" />
        <text x="80" y="96" fontSize="5" fill="#059669" textAnchor="middle">HVAC-1</text>
        <rect x="115" y="75" width="50" height="35" fill="#d1fae5" stroke="#059669" strokeWidth="1" rx="2" />
        <text x="140" y="96" fontSize="5" fill="#059669" textAnchor="middle">HVAC-2</text>
        <rect x="175" y="75" width="40" height="35" fill="#d1fae5" stroke="#059669" strokeWidth="1" rx="2" />
        <text x="195" y="96" fontSize="5" fill="#059669" textAnchor="middle">HVAC-3</text>
        <circle cx="80" cy="150" r="18" fill="#fef9c3" stroke="#ca8a04" strokeWidth="1" />
        <text x="80" y="154" fontSize="5" fill="#ca8a04" textAnchor="middle">SOLAR</text>
        <circle cx="140" cy="150" r="18" fill="#fef9c3" stroke="#ca8a04" strokeWidth="1" />
        <text x="140" y="154" fontSize="5" fill="#ca8a04" textAnchor="middle">SOLAR</text>
        <circle cx="200" cy="150" r="18" fill="#fef9c3" stroke="#ca8a04" strokeWidth="1" />
        <text x="200" y="154" fontSize="5" fill="#ca8a04" textAnchor="middle">SOLAR</text>
        <rect x="110" y="195" width="60" height="55" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" rx="2" />
        <text x="140" y="226" fontSize="5" fill="#3b82f6" textAnchor="middle">LIFT OVERRUN</text>
        <rect x="55" y="215" width="35" height="30" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1" rx="2" />
        <text x="72" y="234" fontSize="5" fill="#7c3aed" textAnchor="middle">TANK</text>
        <rect x="190" y="215" width="35" height="30" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1" rx="2" />
        <text x="207" y="234" fontSize="5" fill="#7c3aed" textAnchor="middle">TANK</text>
        <line x1="30" y1="275" x2="250" y2="275" stroke="#94a3b8" strokeWidth="0.5" strokeDasharray="2 2" />
        <text x="55" y="290" fontSize="5" fill="#94a3b8">DRAIN ↓</text>
        <text x="190" y="290" fontSize="5" fill="#94a3b8">DRAIN ↓</text>
        <g transform="translate(248,65)">
          <polygon points="0,-8 2.5,4 0,1 -2.5,4" fill="#334155" />
          <text x="0" y="14" fontSize="6" fontWeight="bold" textAnchor="middle" fill="#334155">N</text>
        </g>
        <text x="140" y="330" fontSize="5.5" fill="#475569" textAnchor="middle">SCALE 1:200 · ROOF DRAINAGE SLOPE 1.5%</text>
      </svg>
    );
  }

  /* ── SP-09 Basement Level Plan ─────────────────────────────────────── */
  if (prefix === 'SP' && num === 9) {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        {headerEl}
        <text x="140" y="48" fontSize="6" fontWeight="600" fill="#1B4F89" textAnchor="middle">BASEMENT LEVEL · B1</text>
        <rect x="20" y="55" width="240" height="255" fill="#f8fafc" stroke="#334155" strokeWidth="1.5" />
        {/* Parking bays */}
        {Array.from({length:5}, (_,r) => Array.from({length:4}, (_,c) => (
          <rect key={`${r}-${c}`} x={25+c*56} y={60+r*46} width="50" height="38" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.75" rx="1" />
        )))}
        {/* Driving lane */}
        <rect x="20" y="149" width="240" height="18" fill="#f1f5f9" stroke="none" />
        <line x1="20" y1="158" x2="260" y2="158" stroke="#fbbf24" strokeWidth="1" strokeDasharray="6 3" />
        {/* Ramp */}
        <polygon points="20,55 60,55 60,90 20,55" fill="#cbd5e1" stroke="#64748b" strokeWidth="0.75" />
        <text x="35" y="78" fontSize="4.5" fill="#475569" transform="rotate(-30,35,78)">RAMP</text>
        <rect x="220" y="270" width="40" height="40" fill="#bfdbfe" stroke="#1B4F89" strokeWidth="0.75" rx="2" />
        <text x="240" y="294" fontSize="4.5" fill="#1B4F89" textAnchor="middle">LIFT</text>
        <rect x="170" y="270" width="40" height="40" fill="#dbeafe" stroke="#3b82f6" strokeWidth="0.75" rx="2" />
        <text x="190" y="294" fontSize="4.5" fill="#3b82f6" textAnchor="middle">STAIR</text>
        <text x="25" y="325" fontSize="5" fill="#64748b">P1–P20 · 2.5m × 5.0m TYP.</text>
        <text x="140" y="340" fontSize="5.5" fill="#475569" textAnchor="middle">SCALE 1:250 · 20 PARKING BAYS</text>
      </svg>
    );
  }

  /* ── SP-10 Ground Floor Plan ───────────────────────────────────────── */
  if (prefix === 'SP' && num === 10) {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        {headerEl}
        <text x="140" y="48" fontSize="6" fontWeight="600" fill="#1B4F89" textAnchor="middle">GROUND FLOOR PLAN · LEVEL 0</text>
        <rect x="20" y="55" width="240" height="260" fill="white" stroke="#1B4F89" strokeWidth="1.5" />
        {/* Lobby */}
        <rect x="20" y="55" width="120" height="130" fill="#eff6ff" stroke="#1B4F89" strokeWidth="0.75" />
        <text x="80" y="125" fontSize="7" fill="#1B4F89" textAnchor="middle" fontWeight="600">LOBBY</text>
        <text x="80" y="136" fontSize="5" fill="#64748b" textAnchor="middle">Reception & Waiting</text>
        {/* Retail A */}
        <rect x="140" y="55" width="120" height="130" fill="#f0fdf4" stroke="#059669" strokeWidth="0.75" />
        <text x="200" y="118" fontSize="7" fill="#059669" textAnchor="middle" fontWeight="600">RETAIL A</text>
        <text x="200" y="130" fontSize="5" fill="#64748b" textAnchor="middle">120 m²</text>
        {/* Corridor */}
        <rect x="20" y="185" width="240" height="20" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="0.5" />
        <text x="140" y="198" fontSize="5" fill="#475569" textAnchor="middle">MAIN CORRIDOR</text>
        {/* Retail B */}
        <rect x="20" y="205" width="110" height="110" fill="#fff7ed" stroke="#ea580c" strokeWidth="0.75" />
        <text x="75" y="262" fontSize="7" fill="#ea580c" textAnchor="middle" fontWeight="600">RETAIL B</text>
        <text x="75" y="274" fontSize="5" fill="#64748b" textAnchor="middle">95 m²</text>
        {/* Core */}
        <rect x="130" y="205" width="60" height="110" fill="#dbeafe" stroke="#3b82f6" strokeWidth="0.75" />
        <text x="160" y="262" fontSize="5.5" fill="#3b82f6" textAnchor="middle">CORE</text>
        {/* Services */}
        <rect x="190" y="205" width="70" height="110" fill="#faf5ff" stroke="#7c3aed" strokeWidth="0.75" />
        <text x="225" y="255" fontSize="5.5" fill="#7c3aed" textAnchor="middle">SERVICES</text>
        {/* Entry doors */}
        <rect x="115" y="308" width="50" height="7" fill="#bfdbfe" stroke="#1B4F89" strokeWidth="1" />
        <text x="140" y="322" fontSize="5" fill="#1B4F89" textAnchor="middle">MAIN ENTRY</text>
        <text x="140" y="345" fontSize="5.5" fill="#475569" textAnchor="middle">SCALE 1:150</text>
      </svg>
    );
  }

  /* ── SP-11 Mezzanine Level Plan ────────────────────────────────────── */
  if (prefix === 'SP' && num === 11) {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        {headerEl}
        <text x="140" y="48" fontSize="6" fontWeight="600" fill="#1B4F89" textAnchor="middle">MEZZANINE LEVEL · L1.5</text>
        <rect x="20" y="55" width="240" height="260" fill="white" stroke="#1B4F89" strokeWidth="1.5" />
        {/* Mezzanine slab outline */}
        <rect x="20" y="55" width="240" height="110" fill="#f0fdf4" stroke="#059669" strokeWidth="1" strokeDasharray="4 2" />
        <text x="140" y="115" fontSize="6" fill="#059669" textAnchor="middle">MEZZANINE SLAB EXTENT</text>
        {/* Void/atrium */}
        <rect x="80" y="70" width="120" height="80" fill="#ffe4e6" stroke="#dc2626" strokeWidth="1" strokeDasharray="3 2" />
        <text x="140" y="113" fontSize="5.5" fill="#dc2626" textAnchor="middle">VOID / ATRIUM</text>
        {/* Offices */}
        <rect x="20" y="175" width="100" height="140" fill="#eff6ff" stroke="#1B4F89" strokeWidth="0.75" />
        <text x="70" y="248" fontSize="6" fill="#1B4F89" textAnchor="middle">OPEN OFFICE</text>
        <text x="70" y="260" fontSize="5" fill="#64748b" textAnchor="middle">180 m²</text>
        <rect x="130" y="175" width="130" height="68" fill="#faf5ff" stroke="#7c3aed" strokeWidth="0.75" />
        <text x="195" y="213" fontSize="5.5" fill="#7c3aed" textAnchor="middle">MEETING ROOMS</text>
        <rect x="130" y="247" width="130" height="68" fill="#fff7ed" stroke="#ea580c" strokeWidth="0.75" />
        <text x="195" y="284" fontSize="5.5" fill="#ea580c" textAnchor="middle">BREAKOUT AREA</text>
        <text x="140" y="338" fontSize="5.5" fill="#475569" textAnchor="middle">SCALE 1:150</text>
      </svg>
    );
  }

  /* ── SP-12 Section B-B Longitudinal ───────────────────────────────── */
  if (prefix === 'SP' && num === 12) {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        {headerEl}
        <text x="140" y="48" fontSize="6" fontWeight="600" fill="#1B4F89" textAnchor="middle">SECTION B-B · LONGITUDINAL</text>
        <line x1="15" y1="308" x2="265" y2="308" stroke="#334155" strokeWidth="2" />
        <text x="15" y="320" fontSize="4.5" fill="#94a3b8">G.L. ±0.00</text>
        {/* Building cross section */}
        <rect x="35" y="58" width="210" height="250" fill="#f8fafc" stroke="#1B4F89" strokeWidth="1.5" />
        {/* Floor lines */}
        {Array.from({length:14}, (_,i) => (
          <line key={i} x1="35" y1={76+i*16} x2="245" y2={76+i*16} stroke="#cbd5e1" strokeWidth="0.5" />
        ))}
        {/* Floor labels */}
        {Array.from({length:7}, (_,i) => (
          <text key={i} x="28" y={80+i*32} fontSize="4.5" fill="#64748b" textAnchor="end">L{14-i*2}</text>
        ))}
        {/* Core shaft */}
        <rect x="120" y="58" width="40" height="250" fill="#dbeafe" stroke="#3b82f6" strokeWidth="0.75" />
        <text x="140" y="188" fontSize="5" fill="#3b82f6" textAnchor="middle" transform="rotate(90,140,188)">CORE</text>
        {/* Basement */}
        <rect x="35" y="308" width="210" height="30" fill="#e2e8f0" stroke="#334155" strokeWidth="1" />
        <text x="140" y="327" fontSize="5" fill="#475569" textAnchor="middle">BASEMENT B1 · –3.5m</text>
        <text x="140" y="345" fontSize="5.5" fill="#475569" textAnchor="middle">SCALE 1:200</text>
      </svg>
    );
  }

  /* ── SP-13 Section C-C Transverse ─────────────────────────────────── */
  if (prefix === 'SP' && num === 13) {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        {headerEl}
        <text x="140" y="48" fontSize="6" fontWeight="600" fill="#1B4F89" textAnchor="middle">SECTION C-C · TRANSVERSE</text>
        <line x1="15" y1="308" x2="265" y2="308" stroke="#334155" strokeWidth="2" />
        <text x="15" y="320" fontSize="4.5" fill="#94a3b8">G.L. ±0.00</text>
        <rect x="60" y="60" width="160" height="248" fill="#f8fafc" stroke="#1B4F89" strokeWidth="1.5" />
        {Array.from({length:13}, (_,i) => (
          <line key={i} x1="60" y1={79+i*17} x2="220" y2={79+i*17} stroke="#e2e8f0" strokeWidth="0.75" />
        ))}
        {/* Left units */}
        <rect x="60" y="60" width="55" height="248" fill="#eff6ff" stroke="#1B4F89" strokeWidth="0.5" />
        {/* Right units */}
        <rect x="165" y="60" width="55" height="248" fill="#eff6ff" stroke="#1B4F89" strokeWidth="0.5" />
        {/* Core centre */}
        <rect x="115" y="60" width="50" height="248" fill="#dbeafe" stroke="#3b82f6" strokeWidth="0.75" />
        <text x="140" y="192" fontSize="5" fill="#3b82f6" textAnchor="middle" transform="rotate(90,140,192)">CORE / LIFT</text>
        <text x="87" y="192" fontSize="5" fill="#1B4F89" textAnchor="middle" transform="rotate(90,87,192)">UNITS</text>
        <text x="192" y="192" fontSize="5" fill="#1B4F89" textAnchor="middle" transform="rotate(90,192,192)">UNITS</text>
        {/* Width dim */}
        <line x1="60" y1="325" x2="220" y2="325" stroke="#334155" strokeWidth="0.75" />
        <polygon points="60,325 66,322 66,328" fill="#334155" />
        <polygon points="220,325 214,322 214,328" fill="#334155" />
        <text x="140" y="335" fontSize="5.5" fontWeight="bold" fill="#334155" textAnchor="middle">32.0 m</text>
        <text x="140" y="348" fontSize="5.5" fill="#475569" textAnchor="middle">SCALE 1:200</text>
      </svg>
    );
  }

  /* ── SP-14 Staircase & Lift Core Detail ────────────────────────────── */
  if (prefix === 'SP' && num === 14) {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        {headerEl}
        <text x="140" y="48" fontSize="6" fontWeight="600" fill="#1B4F89" textAnchor="middle">STAIRCASE & LIFT CORE · DETAIL</text>
        {/* Lift shaft */}
        <rect x="100" y="65" width="80" height="100" fill="#bfdbfe" stroke="#1B4F89" strokeWidth="1.5" />
        <text x="140" y="120" fontSize="6" fill="#1B4F89" textAnchor="middle">LIFT SHAFT</text>
        <rect x="112" y="78" width="56" height="74" fill="none" stroke="#3b82f6" strokeWidth="0.75" strokeDasharray="3 2" />
        <line x1="112" y1="78" x2="168" y2="152" stroke="#3b82f6" strokeWidth="0.5" />
        <line x1="168" y1="78" x2="112" y2="152" stroke="#3b82f6" strokeWidth="0.5" />
        <text x="140" y="160" fontSize="5" fill="#3b82f6" textAnchor="middle">2000 × 1600 CAR</text>
        {/* Stair A */}
        <rect x="30" y="65" width="65" height="100" fill="#d1fae5" stroke="#059669" strokeWidth="1.5" />
        <text x="62" y="110" fontSize="5.5" fill="#059669" textAnchor="middle">STAIR A</text>
        {Array.from({length:8}, (_,i) => (
          <line key={i} x1="32" y1={68+i*11} x2="93" y2={68+i*11} stroke="#059669" strokeWidth="0.5" />
        ))}
        {/* Stair B */}
        <rect x="185" y="65" width="65" height="100" fill="#d1fae5" stroke="#059669" strokeWidth="1.5" />
        <text x="217" y="110" fontSize="5.5" fill="#059669" textAnchor="middle">STAIR B</text>
        {Array.from({length:8}, (_,i) => (
          <line key={i} x1="187" y1={68+i*11} x2="248" y2={68+i*11} stroke="#059669" strokeWidth="0.5" />
        ))}
        {/* Section below — landing detail */}
        <rect x="30" y="185" width="220" height="120" fill="#f8fafc" stroke="#334155" strokeWidth="1" />
        <text x="140" y="200" fontSize="5.5" fill="#334155" textAnchor="middle" fontWeight="600">LANDING DETAIL · SCALE 1:20</text>
        {Array.from({length:10}, (_,i) => (
          <rect key={i} x={35+i*20} y="220" width="18" height="8" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.5" rx="1" />
        ))}
        <line x1="35" y1="228" x2="235" y2="228" stroke="#334155" strokeWidth="1.5" />
        {/* Handrail */}
        <line x1="35" y1="218" x2="235" y2="218" stroke="#7c3aed" strokeWidth="1.5" />
        <text x="140" y="250" fontSize="5" fill="#7c3aed" textAnchor="middle">HANDRAIL 900mm AFF</text>
        <text x="140" y="290" fontSize="5" fill="#64748b" textAnchor="middle">TREAD 270mm · RISER 175mm</text>
        <text x="140" y="340" fontSize="5.5" fill="#475569" textAnchor="middle">SCALE 1:50 (CORE) · 1:20 (DETAIL)</text>
      </svg>
    );
  }

  /* ── SP-15 Parking Level P1 ────────────────────────────────────────── */
  if (prefix === 'SP' && num === 15) {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        {headerEl}
        <text x="140" y="48" fontSize="6" fontWeight="600" fill="#1B4F89" textAnchor="middle">PARKING LEVEL P1 · –3.5m</text>
        <rect x="15" y="55" width="250" height="265" fill="#f8fafc" stroke="#334155" strokeWidth="1.5" />
        {/* Bay rows top */}
        {Array.from({length:8}, (_,c) => (
          <g key={c}>
            <rect x={18+c*28} y="60" width="24" height="52" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.75" rx="1" />
            <line x1={30+c*28} y1="62" x2={30+c*28} y2="110" stroke="#cbd5e1" strokeWidth="0.5" />
          </g>
        ))}
        {/* Driving aisle */}
        <rect x="15" y="112" width="250" height="22" fill="#f1f5f9" />
        <line x1="15" y1="123" x2="265" y2="123" stroke="#fbbf24" strokeWidth="1" strokeDasharray="6 3" />
        {/* Bay rows middle */}
        {Array.from({length:8}, (_,c) => (
          <g key={c}>
            <rect x={18+c*28} y="134" width="24" height="52" fill="#dbeafe" stroke="#3b82f6" strokeWidth="0.75" rx="1" />
          </g>
        ))}
        {/* Aisle 2 */}
        <rect x="15" y="186" width="250" height="22" fill="#f1f5f9" />
        <line x1="15" y1="197" x2="265" y2="197" stroke="#fbbf24" strokeWidth="1" strokeDasharray="6 3" />
        {/* Bay rows bottom */}
        {Array.from({length:8}, (_,c) => (
          <g key={c}>
            <rect x={18+c*28} y="208" width="24" height="52" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.75" rx="1" />
          </g>
        ))}
        {/* Ramp */}
        <polygon points="15,260 60,260 15,315" fill="#fde68a" stroke="#ca8a04" strokeWidth="1" />
        <text x="27" y="295" fontSize="4.5" fill="#92400e" transform="rotate(-45,27,295)">RAMP↑</text>
        {/* Core */}
        <rect x="220" y="260" width="45" height="60" fill="#bfdbfe" stroke="#1B4F89" strokeWidth="1" rx="2" />
        <text x="242" y="294" fontSize="5" fill="#1B4F89" textAnchor="middle">CORE</text>
        <text x="140" y="340" fontSize="5.5" fill="#475569" textAnchor="middle">24 BAYS · SCALE 1:250</text>
      </svg>
    );
  }

  /* ── SP-16 Parking Level P2 ────────────────────────────────────────── */
  if (prefix === 'SP' && num === 16) {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        {headerEl}
        <text x="140" y="48" fontSize="6" fontWeight="600" fill="#1B4F89" textAnchor="middle">PARKING LEVEL P2 · –7.0m</text>
        <rect x="15" y="55" width="250" height="265" fill="#f8fafc" stroke="#334155" strokeWidth="1.5" />
        {/* Similar to P1 but with accessible bays highlighted */}
        {Array.from({length:8}, (_,c) => (
          <rect key={c} x={18+c*28} y="60" width="24" height="52" fill={c<2?'#bbf7d0':'#e2e8f0'} stroke={c<2?'#16a34a':'#94a3b8'} strokeWidth="0.75" rx="1" />
        ))}
        <rect x="15" y="112" width="250" height="22" fill="#f1f5f9" />
        <line x1="15" y1="123" x2="265" y2="123" stroke="#fbbf24" strokeWidth="1" strokeDasharray="6 3" />
        {Array.from({length:8}, (_,c) => (
          <rect key={c} x={18+c*28} y="134" width="24" height="52" fill="#dbeafe" stroke="#3b82f6" strokeWidth="0.75" rx="1" />
        ))}
        <rect x="15" y="186" width="250" height="22" fill="#f1f5f9" />
        <line x1="15" y1="197" x2="265" y2="197" stroke="#fbbf24" strokeWidth="1" strokeDasharray="6 3" />
        {Array.from({length:6}, (_,c) => (
          <rect key={c} x={18+c*28} y="208" width="24" height="52" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.75" rx="1" />
        ))}
        {/* Accessible label */}
        <text x="35" y="125" fontSize="4.5" fill="#16a34a" textAnchor="middle">♿ × 2</text>
        {/* Ramp down arrow */}
        <polygon points="245,260 265,260 265,315 245,315" fill="#fde68a" stroke="#ca8a04" strokeWidth="1" />
        <text x="255" y="295" fontSize="4.5" fill="#92400e" transform="rotate(90,255,295)">RAMP↓</text>
        <rect x="15" y="260" width="50" height="55" fill="#bfdbfe" stroke="#1B4F89" strokeWidth="1" rx="2" />
        <text x="40" y="291" fontSize="5" fill="#1B4F89" textAnchor="middle">CORE</text>
        <text x="18" y="330" fontSize="5" fill="#16a34a">♿ Accessible bays shaded green</text>
        <text x="140" y="345" fontSize="5.5" fill="#475569" textAnchor="middle">22 BAYS · SCALE 1:250</text>
      </svg>
    );
  }

  /* ── SP-17 Façade — Curtain Wall ────────────────────────────────────── */
  if (prefix === 'SP' && num === 17) {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        {headerEl}
        <text x="140" y="48" fontSize="6" fontWeight="600" fill="#1B4F89" textAnchor="middle">FAÇADE DETAIL · CURTAIN WALL</text>
        {/* Curtain wall grid */}
        <rect x="30" y="55" width="220" height="255" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
        {/* Mullions vertical */}
        {Array.from({length:6}, (_,c) => (
          <rect key={c} x={30+c*36} y="55" width="5" height="255" fill="#94a3b8" />
        ))}
        {/* Transoms horizontal */}
        {Array.from({length:8}, (_,r) => (
          <rect key={r} x="30" y={55+r*32} width="220" height="4" fill="#94a3b8" />
        ))}
        {/* Glass panels */}
        {Array.from({length:8}, (_,r) => Array.from({length:5}, (_,c) => (
          <rect key={`${r}-${c}`} x={35+c*36} y={59+r*32} width="31" height="28"
            fill={r%2===0 ? '#bfdbfe' : '#e0f2fe'} stroke="none" opacity="0.7" />
        )))}
        {/* Detail callout */}
        <circle cx="105" cy="135" r="20" fill="none" stroke="#dc2626" strokeWidth="1.5" />
        <line x1="125" y1="135" x2="165" y2="145" stroke="#dc2626" strokeWidth="1" />
        <rect x="165" y="130" width="75" height="55" fill="white" stroke="#dc2626" strokeWidth="1" rx="2" />
        <text x="202" y="145" fontSize="4.5" fill="#dc2626" textAnchor="middle" fontWeight="600">DET. A</text>
        <text x="202" y="157" fontSize="4" fill="#475569" textAnchor="middle">Thermal break</text>
        <text x="202" y="167" fontSize="4" fill="#475569" textAnchor="middle">50mm cavity</text>
        <text x="202" y="177" fontSize="4" fill="#475569" textAnchor="middle">DGU 6/12/6</text>
        <text x="140" y="328" fontSize="5.5" fill="#475569" textAnchor="middle">SCALE 1:20 · CURTAIN WALL SYSTEM CW-01</text>
      </svg>
    );
  }

  /* ── SP-18 Façade — Cladding Panels ─────────────────────────────────── */
  if (prefix === 'SP' && num === 18) {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        {headerEl}
        <text x="140" y="48" fontSize="6" fontWeight="600" fill="#1B4F89" textAnchor="middle">FAÇADE DETAIL · CLADDING PANELS</text>
        {/* Panel grid — alternating colours */}
        {Array.from({length:9}, (_,r) => Array.from({length:4}, (_,c) => (
          <rect key={`${r}-${c}`}
            x={25+c*57} y={55+r*28}
            width="54" height="25"
            fill={(r+c)%2===0 ? '#f1f5f9' : '#cbd5e1'}
            stroke="#64748b" strokeWidth="0.75" />
        )))}
        {/* Reveal joint lines */}
        {Array.from({length:9}, (_,r) => (
          <line key={r} x1="25" y1={55+r*28} x2="253" y2={55+r*28} stroke="#475569" strokeWidth="1.5" />
        ))}
        {/* Panel callout */}
        <rect x="60" y="180" width="54" height="25" fill="none" stroke="#dc2626" strokeWidth="1.5" />
        <line x1="114" y1="192" x2="165" y2="192" stroke="#dc2626" strokeWidth="1" />
        <rect x="165" y="175" width="80" height="50" fill="white" stroke="#dc2626" strokeWidth="1" rx="2" />
        <text x="205" y="190" fontSize="4.5" fill="#dc2626" textAnchor="middle" fontWeight="600">TYP. PANEL</text>
        <text x="205" y="202" fontSize="4" fill="#475569" textAnchor="middle">600 × 300 mm</text>
        <text x="205" y="212" fontSize="4" fill="#475569" textAnchor="middle">Fibre cement</text>
        <text x="205" y="222" fontSize="4" fill="#475569" textAnchor="middle">t = 12mm</text>
        <text x="140" y="328" fontSize="5.5" fill="#475569" textAnchor="middle">SCALE 1:20 · CLADDING SYSTEM CL-02 (revised)</text>
      </svg>
    );
  }

  /* ── SP-19 Mechanical Room Layout ───────────────────────────────────── */
  if (prefix === 'SP' && num === 19) {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        {headerEl}
        <text x="140" y="48" fontSize="6" fontWeight="600" fill="#1B4F89" textAnchor="middle">MECHANICAL ROOM · LEVEL B1</text>
        <rect x="20" y="55" width="240" height="265" fill="#f0fdf4" stroke="#059669" strokeWidth="1.5" />
        {/* AHU */}
        <rect x="30" y="68" width="80" height="55" fill="#d1fae5" stroke="#059669" strokeWidth="1.2" rx="2" />
        <text x="70" y="98" fontSize="6" fill="#059669" textAnchor="middle" fontWeight="600">AHU-1</text>
        <text x="70" y="108" fontSize="4.5" fill="#064e3b" textAnchor="middle">Air Handling Unit</text>
        {/* Boiler */}
        <rect x="130" y="68" width="60" height="55" fill="#fef3c7" stroke="#d97706" strokeWidth="1.2" rx="2" />
        <text x="160" y="98" fontSize="5.5" fill="#92400e" textAnchor="middle" fontWeight="600">BOILER</text>
        <text x="160" y="108" fontSize="4.5" fill="#92400e" textAnchor="middle">500 MBH</text>
        {/* Chiller */}
        <rect x="200" y="68" width="55" height="55" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.2" rx="2" />
        <text x="227" y="98" fontSize="5.5" fill="#075985" textAnchor="middle" fontWeight="600">CHILLER</text>
        <text x="227" y="108" fontSize="4.5" fill="#075985" textAnchor="middle">120 TR</text>
        {/* Pipes */}
        <line x1="70" y1="123" x2="70" y2="145" stroke="#059669" strokeWidth="2" />
        <line x1="160" y1="123" x2="160" y2="145" stroke="#d97706" strokeWidth="2" />
        <line x1="227" y1="123" x2="227" y2="145" stroke="#0284c7" strokeWidth="2" />
        <line x1="30" y1="145" x2="255" y2="145" stroke="#334155" strokeWidth="2" />
        <text x="140" y="158" fontSize="5" fill="#334155" textAnchor="middle">MAIN DISTRIBUTION HEADER</text>
        {/* Pumps */}
        {[50,120,190].map((x,i) => (
          <g key={i}>
            <circle cx={x} cy="185" r="14" fill="#dbeafe" stroke="#3b82f6" strokeWidth="1" />
            <text x={x} y="189" fontSize="5" fill="#1d4ed8" textAnchor="middle">P-{i+1}</text>
          </g>
        ))}
        <text x="140" y="215" fontSize="5" fill="#475569" textAnchor="middle">CIRCULATION PUMPS</text>
        {/* Expansion tank */}
        <rect x="95" y="230" width="90" height="45" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1" rx="3" />
        <text x="140" y="256" fontSize="5.5" fill="#7c3aed" textAnchor="middle">EXPANSION TANK</text>
        <text x="140" y="266" fontSize="4.5" fill="#7c3aed" textAnchor="middle">1000 L</text>
        <text x="140" y="338" fontSize="5.5" fill="#475569" textAnchor="middle">SCALE 1:100 · ALL CONNECTIONS DIAGRAMMATIC</text>
      </svg>
    );
  }

  /* ── SP-20 Electrical Room & Riser Diagram ──────────────────────────── */
  if (prefix === 'SP' && num === 20) {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        {headerEl}
        <text x="140" y="48" fontSize="6" fontWeight="600" fill="#1B4F89" textAnchor="middle">ELECTRICAL RISER DIAGRAM</text>
        {/* Main switchboard */}
        <rect x="90" y="58" width="100" height="30" fill="#fef9c3" stroke="#ca8a04" strokeWidth="1.5" rx="2" />
        <text x="140" y="78" fontSize="6" fill="#92400e" textAnchor="middle" fontWeight="600">MAIN SWITCHBOARD</text>
        {/* Riser line */}
        <line x1="140" y1="88" x2="140" y2="310" stroke="#334155" strokeWidth="2" />
        {/* Sub-boards per level group */}
        {[
          { y:108, label:'SUB-DB L1–L4',  color:'#dbeafe', stroke:'#3b82f6' },
          { y:148, label:'SUB-DB L5–L8',  color:'#dbeafe', stroke:'#3b82f6' },
          { y:188, label:'SUB-DB L9–L12', color:'#dbeafe', stroke:'#3b82f6' },
          { y:228, label:'SUB-DB L13–L15',color:'#dbeafe', stroke:'#3b82f6' },
          { y:268, label:'BASEMENT DB',   color:'#fef3c7', stroke:'#d97706' },
        ].map(({y,label,color,stroke}) => (
          <g key={y}>
            <line x1="140" y1={y+10} x2="175" y2={y+10} stroke="#334155" strokeWidth="1" />
            <rect x="175" y={y} width="75" height="20" fill={color} stroke={stroke} strokeWidth="1" rx="2" />
            <text x="212" y={y+13} fontSize="4.5" fill={stroke} textAnchor="middle">{label}</text>
          </g>
        ))}
        {/* Emergency */}
        <line x1="140" y1="118" x2="100" y2="118" stroke="#dc2626" strokeWidth="1" />
        <rect x="25" y="108" width="75" height="20" fill="#fee2e2" stroke="#dc2626" strokeWidth="1" rx="2" />
        <text x="62" y="121" fontSize="4.5" fill="#dc2626" textAnchor="middle">EMERG. PANEL</text>
        <text x="140" y="335" fontSize="5.5" fill="#475569" textAnchor="middle">NOT TO SCALE · SCHEMATIC ONLY</text>
      </svg>
    );
  }

  /* ── SP-21 Drainage & Stormwater Plan ──────────────────────────────── */
  if (prefix === 'SP' && num === 21) {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        {headerEl}
        <text x="140" y="48" fontSize="6" fontWeight="600" fill="#1B4F89" textAnchor="middle">DRAINAGE & STORMWATER PLAN</text>
        <rect x="15" y="55" width="250" height="255" fill="#f0f9ff" stroke="#0284c7" strokeWidth="1.5" />
        {/* Site boundary */}
        <rect x="25" y="65" width="230" height="235" fill="none" stroke="#94a3b8" strokeWidth="0.75" strokeDasharray="3 2" />
        {/* Building footprint */}
        <rect x="55" y="90" width="170" height="170" fill="#e2e8f0" stroke="#334155" strokeWidth="1" />
        <text x="140" y="180" fontSize="6" fill="#475569" textAnchor="middle">BUILDING</text>
        {/* Drainage pipes */}
        <line x1="140" y1="260" x2="140" y2="295" stroke="#0284c7" strokeWidth="2.5" />
        <line x1="55" y1="175" x2="25" y2="175" stroke="#0284c7" strokeWidth="2" />
        <line x1="225" y1="175" x2="255" y2="175" stroke="#0284c7" strokeWidth="2" />
        <line x1="25" y1="175" x2="25" y2="295" stroke="#0284c7" strokeWidth="2" />
        <line x1="255" y1="175" x2="255" y2="295" stroke="#0284c7" strokeWidth="2" />
        <line x1="25" y1="295" x2="255" y2="295" stroke="#0284c7" strokeWidth="3" />
        {/* Detention pit */}
        <rect x="95" y="295" width="90" height="18" fill="#bfdbfe" stroke="#0284c7" strokeWidth="1.5" rx="2" />
        <text x="140" y="308" fontSize="5" fill="#0369a1" textAnchor="middle">DETENTION PIT</text>
        {/* Flow arrows */}
        <polygon points="140,292 137,284 143,284" fill="#0284c7" />
        <polygon points="25,292 22,284 28,284" fill="#0284c7" />
        <polygon points="255,292 252,284 258,284" fill="#0284c7" />
        {/* Pits */}
        {[[65,260],[215,260],[65,90],[215,90]].map(([x,y],i) => (
          <circle key={i} cx={x} cy={y} r="5" fill="#7dd3fc" stroke="#0284c7" strokeWidth="1" />
        ))}
        <text x="25" y="330" fontSize="4.5" fill="#0284c7">● Stormwater pit</text>
        <text x="140" y="345" fontSize="5.5" fill="#475569" textAnchor="middle">SCALE 1:200 · updated setbacks</text>
      </svg>
    );
  }

  /* ── SP-22 Landscaping & Hardscape Plan ─────────────────────────────── */
  if (prefix === 'SP' && num === 22) {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        {headerEl}
        <text x="140" y="48" fontSize="6" fontWeight="600" fill="#1B4F89" textAnchor="middle">LANDSCAPING & HARDSCAPE PLAN</text>
        <rect x="15" y="55" width="250" height="260" fill="#f0fdf4" stroke="#15803d" strokeWidth="1.5" />
        {/* Building footprint */}
        <rect x="65" y="85" width="150" height="165" fill="#e2e8f0" stroke="#334155" strokeWidth="1" />
        <text x="140" y="172" fontSize="5.5" fill="#475569" textAnchor="middle">BUILDING</text>
        {/* Lawn areas */}
        <rect x="15" y="55" width="50" height="260" fill="#bbf7d0" stroke="#15803d" strokeWidth="0.5" opacity="0.7" />
        <rect x="215" y="55" width="50" height="260" fill="#bbf7d0" stroke="#15803d" strokeWidth="0.5" opacity="0.7" />
        <rect x="15" y="250" width="250" height="65" fill="#bbf7d0" stroke="#15803d" strokeWidth="0.5" opacity="0.7" />
        {/* Trees */}
        {[[30,100],[30,160],[30,220],[250,100],[250,160],[250,220],[70,275],[140,275],[210,275]].map(([x,y],i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="12" fill="#86efac" stroke="#15803d" strokeWidth="1" />
            <circle cx={x} cy={y} r="4" fill="#15803d" />
          </g>
        ))}
        {/* Paving */}
        <rect x="65" y="250" width="150" height="15" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.75" />
        <text x="140" y="262" fontSize="4.5" fill="#475569" textAnchor="middle">PAVED ENTRY PLAZA</text>
        {/* Paths */}
        <line x1="65" y1="172" x2="15" y2="172" stroke="#d4d4d4" strokeWidth="4" />
        <line x1="215" y1="172" x2="265" y2="172" stroke="#d4d4d4" strokeWidth="4" />
        {/* Legend */}
        <circle cx="25" cy="325" r="5" fill="#86efac" stroke="#15803d" strokeWidth="1" />
        <text x="34" y="329" fontSize="4.5" fill="#15803d">Canopy tree (typ.)</text>
        <rect x="115" y="320" width="10" height="8" fill="#bbf7d0" stroke="#15803d" strokeWidth="0.5" />
        <text x="129" y="328" fontSize="4.5" fill="#15803d">Lawn</text>
        <text x="140" y="345" fontSize="5.5" fill="#475569" textAnchor="middle">SCALE 1:200</text>
      </svg>
    );
  }

  /* ── SP-23 Accessibility & Egress Plan ──────────────────────────────── */
  if (prefix === 'SP' && num === 23) {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        {headerEl}
        <text x="140" y="48" fontSize="6" fontWeight="600" fill="#1B4F89" textAnchor="middle">ACCESSIBILITY & EGRESS PLAN</text>
        <rect x="20" y="55" width="240" height="255" fill="white" stroke="#334155" strokeWidth="1.5" />
        {/* Floor zones */}
        <rect x="20" y="55" width="80" height="255" fill="#dbeafe" stroke="#3b82f6" strokeWidth="0.5" opacity="0.5" />
        <rect x="180" y="55" width="80" height="255" fill="#dbeafe" stroke="#3b82f6" strokeWidth="0.5" opacity="0.5" />
        <rect x="100" y="55" width="80" height="255" fill="#fee2e2" stroke="#dc2626" strokeWidth="0.5" opacity="0.4" />
        <text x="60" y="188" fontSize="5" fill="#3b82f6" textAnchor="middle" transform="rotate(90,60,188)">EGRESS ZONE A</text>
        <text x="220" y="188" fontSize="5" fill="#3b82f6" textAnchor="middle" transform="rotate(90,220,188)">EGRESS ZONE B</text>
        <text x="140" y="175" fontSize="5" fill="#dc2626" textAnchor="middle">CORE</text>
        {/* Egress arrows */}
        {[[60,280],[220,280],[60,80],[220,80]].map(([x,y],i) => (
          <g key={i}>
            <polygon points={`${x},${y} ${x-6},${y+12} ${x+6},${y+12}`} fill="#16a34a" transform={i<2?'':'rotate(180,'+x+','+y+')'} />
            <text x={x} y={y+(i<2?22:-12)} fontSize="4.5" fill="#16a34a" textAnchor="middle">EXIT</text>
          </g>
        ))}
        {/* Ramp detail */}
        <rect x="30" y="290" width="50" height="15" fill="#86efac" stroke="#15803d" strokeWidth="1" rx="1" />
        <text x="55" y="301" fontSize="4.5" fill="#14532d" textAnchor="middle">♿ RAMP 1:12</text>
        {/* Travel path */}
        <line x1="60" y1="270" x2="60" y2="310" stroke="#16a34a" strokeWidth="1.5" strokeDasharray="3 2" />
        <line x1="220" y1="270" x2="220" y2="310" stroke="#16a34a" strokeWidth="1.5" strokeDasharray="3 2" />
        {/* Legend */}
        <rect x="20" y="320" width="8" height="6" fill="#dbeafe" stroke="#3b82f6" strokeWidth="0.5" />
        <text x="32" y="327" fontSize="4.5" fill="#3b82f6">Egress zone</text>
        <rect x="100" y="320" width="8" height="6" fill="#fee2e2" stroke="#dc2626" strokeWidth="0.5" />
        <text x="112" y="327" fontSize="4.5" fill="#dc2626">Fire core</text>
        <polygon points="180,322 174,330 186,330" fill="#16a34a" />
        <text x="192" y="329" fontSize="4.5" fill="#16a34a">Egress dir.</text>
        <text x="140" y="345" fontSize="5.5" fill="#475569" textAnchor="middle">SCALE 1:150 · COMPLIES BCA D1.2</text>
      </svg>
    );
  }

  /* ── SP-24 Fire Compartmentation Plan ───────────────────────────────── */
  if (prefix === 'SP' && num === 24) {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        {headerEl}
        <text x="140" y="48" fontSize="6" fontWeight="600" fill="#1B4F89" textAnchor="middle">FIRE COMPARTMENTATION PLAN</text>
        <rect x="20" y="55" width="240" height="255" fill="white" stroke="#dc2626" strokeWidth="1.5" />
        {/* Fire zones */}
        {[
          { x:20,  y:55,  w:80,  h:130, fill:'#fee2e2', stroke:'#dc2626', label:'ZONE 1A' },
          { x:100, y:55,  w:80,  h:130, fill:'#fef3c7', stroke:'#d97706', label:'ZONE 1B' },
          { x:180, y:55,  w:80,  h:130, fill:'#fee2e2', stroke:'#dc2626', label:'ZONE 1C' },
          { x:20,  y:185, w:80,  h:125, fill:'#d1fae5', stroke:'#059669', label:'ZONE 2A' },
          { x:100, y:185, w:80,  h:125, fill:'#dbeafe', stroke:'#3b82f6', label:'ZONE 2B' },
          { x:180, y:185, w:80,  h:125, fill:'#d1fae5', stroke:'#059669', label:'ZONE 2C' },
        ].map(({x,y,w,h,fill,stroke,label}) => (
          <g key={label}>
            <rect x={x} y={y} width={w} height={h} fill={fill} stroke={stroke} strokeWidth="1.5" />
            <text x={x+w/2} y={y+h/2} fontSize="6" fill={stroke} textAnchor="middle" fontWeight="600">{label}</text>
          </g>
        ))}
        {/* Fire doors */}
        {[[100,55],[180,55],[100,185],[180,185],[100,310],[180,310]].map(([x,y],i) => (
          <rect key={i} x={x-4} y={y-4} width="8" height="8" fill="#dc2626" stroke="white" strokeWidth="1" rx="1" />
        ))}
        {/* Legend */}
        <rect x="20" y="325" width="8" height="6" fill="#fee2e2" stroke="#dc2626" strokeWidth="0.75" />
        <text x="32" y="332" fontSize="4.5" fill="#dc2626">Class 5 compartment</text>
        <rect x="120" y="325" width="8" height="6" fill="#d1fae5" stroke="#059669" strokeWidth="0.75" />
        <text x="132" y="332" fontSize="4.5" fill="#059669">Service zone</text>
        <rect x="196" y="322" width="8" height="8" fill="#dc2626" stroke="white" strokeWidth="0.5" rx="1" />
        <text x="208" y="329" fontSize="4.5" fill="#dc2626">Fire door</text>
        <text x="140" y="345" fontSize="5.5" fill="#475569" textAnchor="middle">SCALE 1:150 · COMPLIES NCC 2022 SPEC C1.1</text>
      </svg>
    );
  }

  if (prefix === 'SP') {
    return (
      <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
        {headerEl}
        <text x="140" y="188" fontSize="6" fill="#94a3b8" textAnchor="middle">{sheet}</text>
        <text x="140" y="202" fontSize="5" fill="#cbd5e1" textAnchor="middle">{title}</text>
      </svg>
    );
  }

  // SC-* and other prefixes → engineering calculation sheets
  return (
    <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
      {headerEl}
      {num === 1 ? (
        <>
          <text x="140" y="88" fontSize="8" fontWeight="700" fill="#1B4F89" textAnchor="middle">STRUCTURAL CALCULATIONS</text>
          <text x="140" y="102" fontSize="6" fill="#475569" textAnchor="middle">Downtown Mixed-Use Development</text>
          <text x="140" y="114" fontSize="5.5" fill="#64748b" textAnchor="middle">PR-1048 · Foundation &amp; Excavation</text>
          <line x1="40" y1="120" x2="240" y2="120" stroke="#cbd5e1" strokeWidth="1" />
          {[
            ['Project:', 'Downtown Mixed-Use Tower'],
            ['Client:', 'Metro Build Group'],
            ['Engineer:', 'BridgeWorks Engineering'],
            ['Date:', '2026-06-04'],
            ['Revision:', 'Rev A'],
            ['Code:', 'NZS 3101:2006'],
          ].map(([k,v], i) => (
            <g key={k}>
              <text x="50" y={142+i*18} fontSize="5.5" fill="#64748b">{k}</text>
              <text x="115" y={142+i*18} fontSize="5.5" fontWeight="600" fill="#334155">{v}</text>
            </g>
          ))}
          <line x1="40" y1="258" x2="240" y2="258" stroke="#cbd5e1" strokeWidth="1" />
          <text x="140" y="276" fontSize="5.5" fill="#94a3b8" textAnchor="middle">TABLE OF CONTENTS</text>
          {['SC-02  Load Analysis','SC-03  Beam & Column Schedule','SC-04  Foundation Calculations','SC-05  Connection Details','SC-06  Soil Report Summary'].map((item,i) => (
            <text key={i} x="70" y={290+i*13} fontSize="5.5" fill="#475569">{item}</text>
          ))}
        </>
      ) : (
        <>
          <text x="15" y="48" fontSize="6" fontWeight="700" fill="#334155">{title}</text>
          <line x1="15" y1="52" x2="265" y2="52" stroke="#e2e8f0" strokeWidth="1" />
          {['DESCRIPTION','VALUE','UNIT','REF'].map((h,i) => (
            <text key={h} x={[15,148,195,235][i]} y="63" fontSize="5" fontWeight="700" fill="#1B4F89">{h}</text>
          ))}
          <line x1="15" y1="67" x2="265" y2="67" stroke="#94a3b8" strokeWidth="0.75" />
          {[
            ['Dead Load (G)','5.5','kPa','AS/NZS 1170.1'],
            ['Live Load (Q)','2.0','kPa','AS/NZS 1170.1'],
            ['Wind Load (Wu)','0.85','kPa','AS/NZS 1170.2'],
            ['Seismic Zone','Zone 2','—','NZS 1170.5'],
            ['Load Combo 1','1.2G+1.5Q','kPa','AS/NZS 1170.0'],
            ['Load Combo 2','1.2G+Wu','kPa','AS/NZS 1170.0'],
            ['Factored Load','12.4','kPa','Calc. above'],
            ['Footing Capacity','>15.0','kPa','NZS 3101'],
            ['Beam Span (L)','8.4','m','Drawing SP-01'],
            ['Beam Depth (d)','600','mm','Adopted'],
            ['Width (bw)','300','mm','Adopted'],
            ['Ast required','1840','mm²','Calc.'],
          ].map(([desc,val,unit,ref],i) => (
            <g key={i}>
              <rect x="15" y={70+i*18} width="250" height="17" fill={i%2===0?'#f8fafc':'white'} />
              <text x="18" y={82+i*18} fontSize="5" fill="#334155">{desc}</text>
              <text x="150" y={82+i*18} fontSize="5" fontWeight="600" fill="#1B4F89">{val}</text>
              <text x="197" y={82+i*18} fontSize="5" fill="#475569">{unit}</text>
              <text x="237" y={82+i*18} fontSize="4.5" fill="#94a3b8">{ref}</text>
            </g>
          ))}
          <line x1="15" y1={70+12*18} x2="265" y2={70+12*18} stroke="#94a3b8" strokeWidth="0.75" />
          <text x="15" y={70+12*18+13} fontSize="5" fontWeight="700" fill="#16a34a">✓  All load combinations satisfied. Proceed with design.</text>
          <line x1="15" y1="338" x2="265" y2="338" stroke="#e2e8f0" strokeWidth="0.75" />
          <text x="15" y="349" fontSize="4.5" fill="#94a3b8">BridgeWorks Engineering · PR-1048 · 2026-06-04</text>
          <text x="265" y="349" fontSize="4.5" fill="#94a3b8" textAnchor="end">Page {num} of 6</text>
        </>
      )}
    </svg>
  );
}

// ─── File Row ─────────────────────────────────────────────────────────────────

function FileRow({ item, plan, onCompare, extraRevisions }) {
  const displayVersion = plan && item.version
    ? (displayVersionFor(plan, item.permitId, item.version, extraRevisions) || 'v1')
    : 'v1';
  const permitRevisionCount = plan
    ? (plan.revisions || []).filter(r => r.permitId === item.permitId).length
    : 0;
  const canCompare = !!item.version && permitRevisionCount > 1;
  const hasPages = item.pages && item.pages.length > 1;
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5">
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white border border-slate-200 text-xs font-bold text-[#1B4F89]">{displayVersion}</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium text-slate-800 truncate">{item.name}</p>
          {hasPages && (
            <span className="shrink-0 rounded-full bg-[#edf7ff] px-2 py-0.5 text-[10px] font-semibold text-[#1B4F89] border border-[#bcd4ea]">{item.pages.length} pages</span>
          )}
        </div>
        <p className="text-[11px] text-slate-500">{item.type} · {item.category} · {item.size} · {item.uploadedBy} · {item.date}</p>
      </div>
      {plan && onCompare && (
        <button
          type="button"
          onClick={canCompare ? () => onCompare(plan, item.permitId) : undefined}
          disabled={!canCompare}
          className={`shrink-0 rounded-lg border px-2.5 py-1 text-[10px] font-semibold transition-colors ${
            canCompare
              ? 'border-[#1B4F89] text-[#1B4F89] hover:bg-[#edf7ff]'
              : 'border-slate-200 text-slate-300 cursor-not-allowed'
          }`}
        >
          Compare
        </button>
      )}
      <button type="button" className="shrink-0 rounded-lg bg-[#1B4F89] px-2.5 py-1 text-[10px] font-semibold text-white hover:bg-[#163a66] transition-colors">Download</button>
    </div>
  );
}

// ─── Document Compare (Phase 1: viewer + diff · Phase 2: markup tools) ────────

const TODAY = '2026-06-16';

const REVIEWERS = [
  { name: 'J. Morales',        role: 'Planning Officer', color: '#1B4F89' },
  { name: 'City Fire Unit A',  role: 'Fire Dept',         color: '#dc2626' },
  { name: 'M. Rivera',         role: 'Inspections',       color: '#7e22ce' },
  { name: 'T. Ng',             role: 'Engineering',       color: '#0891b2' },
];

// Stand-in for the authenticated session user. In production this comes
// from auth, not a picker — markup attribution should never require the
// reviewer to manually declare who they are.
const CURRENT_USER = REVIEWERS[0];

const MARKUP_TOOLS = [
  { key: 'arrow',       label: 'Arrow' },
  { key: 'line',        label: 'Line' },
  { key: 'rect',        label: 'Shape' },
  { key: 'cloud',       label: 'Cloud' },
  { key: 'icons',       label: 'Icons' },
  { key: 'pen',         label: 'Pen' },
  { key: 'highlighter', label: 'Highlight' },
  { key: 'text',        label: 'Note' },
  { key: 'distance',    label: 'Distance' },
  { key: 'area',        label: 'Area' },
  { key: 'pan',         label: 'Pan' },
  { key: 'favorites',   label: '★ Favorites' },
];

const ICON_OPTIONS = [
  { key: '📍', label: 'Pin' },
  { key: '⚠️', label: 'Warning' },
  { key: '✅', label: 'OK' },
  { key: '❌', label: 'Remove' },
  { key: '❗', label: 'Alert' },
  { key: '❓', label: 'Question' },
  { key: '🔴', label: 'Red dot' },
  { key: '🟡', label: 'Yellow dot' },
  { key: '🟢', label: 'Green dot' },
  { key: '🔵', label: 'Blue dot' },
  { key: '⭕', label: 'Circle' },
  { key: '🔶', label: 'Diamond' },
  { key: '🔧', label: 'Tool' },
  { key: '📏', label: 'Ruler' },
  { key: '🏗️', label: 'Structure' },
  { key: '🚧', label: 'Caution' },
  { key: '💡', label: 'Idea' },
  { key: '📌', label: 'Tack' },
];

const STROKE_WIDTHS = [
  { key: 'thin',   value: 1.5, label: 'Thin' },
  { key: 'medium', value: 2.5, label: 'Medium' },
  { key: 'thick',  value: 4,   label: 'Thick' },
];

// Plain color palette for recoloring a shape — independent of reviewer
// identity, so changing a stroke's color never reassigns who made it.
const ANNOTATION_COLORS = ['#1B4F89'];

// Swatch row with built-in "add a color" and "edit this swatch" affordances,
// backed by the native OS color picker. `palette` is owned by the caller so
// additions/edits persist across the drawing and recolor (Select tool) UIs.
let _recentColors = [];
function addRecentColor(c) {
  _recentColors = [c, ..._recentColors.filter(x => x !== c)].slice(0, 16);
}

function ColorPaletteRow({ activeColor, onSelect }) {
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState(false);
  const [recents, setRecents] = useState(_recentColors);


  const bg = chosen
    ? activeColor
    : 'conic-gradient(red, #ff8c00, yellow, lime, aqua, blue, magenta, red)';

  function pick(c) {
    addRecentColor(c);
    setRecents([..._recentColors]);
    setChosen(true);
    onSelect(c);
    setOpen(false);
  }

  return (
    <div className="relative">
      <div
        title="Elegir color"
        onClick={() => setOpen(o => !o)}
        className="shrink-0 cursor-pointer rounded-full transition-all duration-300"
        style={{ width: 26, height: 26, background: bg, boxShadow: chosen ? `0 0 0 2px white, 0 0 0 3.5px ${activeColor}` : '0 1px 3px rgba(0,0,0,0.25)' }}
      />

      {open && (
        <div className="absolute z-50 mt-1.5 w-48 rounded-xl border border-slate-200 bg-white p-3 shadow-xl" style={{ top: '100%', left: 0 }}>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] font-semibold text-slate-600">Recents</span>
            <button type="button" onClick={() => setOpen(false)} className="flex h-5 w-5 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 text-xs">✕</button>
          </div>

          {recents.length === 0 ? (
            <p className="mb-3 text-[10px] text-slate-400">No recent colors yet.</p>
          ) : (
            <div className="mb-3 flex flex-wrap gap-2.5">
              {recents.map(c => (
                <button
                  key={c}
                  type="button"
                  onClick={() => pick(c)}
                  className="h-5 w-5 rounded-full border transition-transform hover:scale-110"
                  style={{ background: c, borderColor: 'rgba(0,0,0,0.12)', outline: activeColor === c ? `2px solid ${c}` : 'none', outlineOffset: 2 }}
                />
              ))}
            </div>
          )}

          <div className="flex items-center gap-2 border-t border-slate-100 pt-2">
            <span className="text-[10px] text-slate-400">Custom</span>
            <input
              type="color"
              value={activeColor}
              onChange={(e) => { setChosen(true); onSelect(e.target.value); }}
              className="h-6 w-10 cursor-pointer rounded border border-slate-200 p-0.5"
            />
            <button
              type="button"
              onClick={() => { addRecentColor(activeColor); setRecents([..._recentColors]); setOpen(false); }}
              className="rounded-md bg-[#1B4F89] px-2 py-1 text-[10px] font-semibold text-white hover:bg-[#163a66]"
            >Done</button>
          </div>
        </div>
      )}
    </div>
  );
}

const SHAPE_KINDS = [
  { key: 'rect',     label: 'Rectangle' },
  { key: 'ellipse',  label: 'Oval' },
  { key: 'triangle', label: 'Triangle' },
];

// Matches the 0—10m scale bar drawn at the bottom-left of DocumentPreviewSVG
// (a 40-unit-long line stands for 10m) — used as the default until the user
// adjusts it. Distances/areas are always stored in meters (canonical), and
// converted to the chosen display unit only for presentation.
const SCALE_M_PER_UNIT = 10 / 40;

const UNIT_OPTIONS = [
  { key: 'm',  label: 'Meters (m)' },
  { key: 'cm', label: 'Centimeters (cm)' },
  { key: 'ft', label: 'Feet (ft)' },
  { key: 'in', label: 'Inches (in)' },
  { key: 'px', label: 'Sheet units (px)' },
];
const UNIT_SUFFIX = { m: 'm', cm: 'cm', ft: 'ft', in: 'in', px: 'px' };
const AREA_UNIT_SUFFIX = { m: 'm²', cm: 'cm²', ft: 'ft²', in: 'in²', px: 'px²' };

function convertLength(meters, unit, metersPerUnit) {
  switch (unit) {
    case 'cm': return meters * 100;
    case 'ft': return meters * 3.28084;
    case 'in': return meters * 39.3701;
    case 'px': return meters / metersPerUnit;
    default: return meters;
  }
}

function convertArea(sqMeters, unit, metersPerUnit) {
  switch (unit) {
    case 'cm': return sqMeters * 10000;
    case 'ft': return sqMeters * 10.7639;
    case 'in': return sqMeters * 1550.0031;
    case 'px': return sqMeters / (metersPerUnit * metersPerUnit);
    default: return sqMeters;
  }
}

// Groups a plan's flat file list by the permit (application) each file was
// uploaded for, so it's clear which application a document belongs to.
function groupFilesByPermit(files, permits) {
  const groups = [];
  const byPermit = {};
  (files || []).forEach(file => {
    const permit = (permits || []).find(p => p.id === file.permitId);
    const key = permit ? permit.id : 'general';
    if (!byPermit[key]) {
      byPermit[key] = { key, label: permit ? `${permit.id} · ${permit.name}` : 'General / Not linked to a permit', files: [] };
      groups.push(byPermit[key]);
    }
    byPermit[key].files.push(file);
  });
  return groups;
}

function arrowHeadPoints(x1, y1, x2, y2, size = 7) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const a1 = angle + Math.PI * 0.82;
  const a2 = angle - Math.PI * 0.82;
  return [
    `${x2},${y2}`,
    `${x2 + size * Math.cos(a1)},${y2 + size * Math.sin(a1)}`,
    `${x2 + size * Math.cos(a2)},${y2 + size * Math.sin(a2)}`,
  ].join(' ');
}

// Classic architectural "revision cloud": a scalloped outline traced around
// a bounding box, used to flag the area a reviewer wants changed.
function revisionCloudPath(x, y, w, h, bump = 9) {
  const cx = x + w / 2, cy = y + h / 2;
  const edges = [
    [x, y, x + w, y],
    [x + w, y, x + w, y + h],
    [x + w, y + h, x, y + h],
    [x, y + h, x, y],
  ];
  let d = '';
  edges.forEach(([ex1, ey1, ex2, ey2]) => {
    const dist = Math.hypot(ex2 - ex1, ey2 - ey1) || 1;
    const steps = Math.max(1, Math.round(dist / bump));
    for (let i = 0; i < steps; i++) {
      const t1 = i / steps, t2 = (i + 1) / steps;
      const sx1 = ex1 + (ex2 - ex1) * t1, sy1 = ey1 + (ey2 - ey1) * t1;
      const sx2 = ex1 + (ex2 - ex1) * t2, sy2 = ey1 + (ey2 - ey1) * t2;
      const mx = (sx1 + sx2) / 2, my = (sy1 + sy2) / 2;
      const nx = mx - cx, ny = my - cy;
      const len = Math.hypot(nx, ny) || 1;
      const r = Math.hypot(sx2 - sx1, sy2 - sy1) / 2;
      const bx = mx + (nx / len) * r * 0.7, by = my + (ny / len) * r * 0.7;
      d += d === '' ? `M ${sx1},${sy1} ` : '';
      d += `Q ${bx},${by} ${sx2},${sy2} `;
    }
  });
  return d + 'Z';
}

const SHAPE_TYPE_LABELS = {
  arrow: 'Arrow', line: 'Line', rect: 'Rectangle', ellipse: 'Oval', triangle: 'Triangle',
  cloud: 'Cloud', pen: 'Pen', highlighter: 'Highlight', text: 'Note', icon: 'Icon',
  'measure-line': 'Distance', 'measure-rect': 'Area',
};

// Library of building-material textures a marked-up/measured shape can be
// filled with, so traces can represent what they actually point at (a wall,
// a floor, a window…) instead of just a flat color.
const TEXTURE_OPTIONS = [
  { key: 'none',     label: 'Solid' },
  { key: 'wall',     label: 'Wall' },
  { key: 'floor',    label: 'Floor' },
  { key: 'window',   label: 'Window' },
  { key: 'door',     label: 'Door' },
  { key: 'concrete', label: 'Concrete' },
];

function patternIdFor(texture, color) {
  return `tex-${texture}-${color.replace('#', '')}`;
}

function TexturePatternDef({ id, color, texture }) {
  if (texture === 'wall') {
    return (
      <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="6" height="6" fill={color} fillOpacity="0.1" />
        <line x1="0" y1="0" x2="0" y2="6" stroke={color} strokeWidth="1.5" />
      </pattern>
    );
  }
  if (texture === 'floor') {
    return (
      <pattern id={id} width="14" height="7" patternUnits="userSpaceOnUse">
        <rect width="14" height="7" fill={color} fillOpacity="0.08" />
        <line x1="0" y1="7" x2="14" y2="7" stroke={color} strokeWidth="1" />
        <line x1="7" y1="0" x2="7" y2="7" stroke={color} strokeWidth="0.6" strokeOpacity="0.6" />
      </pattern>
    );
  }
  if (texture === 'window') {
    return (
      <pattern id={id} width="8" height="8" patternUnits="userSpaceOnUse">
        <rect width="8" height="8" fill={color} fillOpacity="0.05" />
        <line x1="0" y1="0" x2="8" y2="8" stroke={color} strokeWidth="0.75" />
        <line x1="8" y1="0" x2="0" y2="8" stroke={color} strokeWidth="0.75" />
      </pattern>
    );
  }
  if (texture === 'door') {
    return (
      <pattern id={id} width="10" height="10" patternUnits="userSpaceOnUse">
        <rect width="10" height="10" fill={color} fillOpacity="0.08" />
        <line x1="3" y1="1" x2="3" y2="9" stroke={color} strokeWidth="1" />
        <line x1="7" y1="1" x2="7" y2="9" stroke={color} strokeWidth="1" />
      </pattern>
    );
  }
  if (texture === 'concrete') {
    return (
      <pattern id={id} width="6" height="6" patternUnits="userSpaceOnUse">
        <rect width="6" height="6" fill={color} fillOpacity="0.06" />
        <circle cx="1.5" cy="1.5" r="0.6" fill={color} />
        <circle cx="4.5" cy="4.5" r="0.6" fill={color} />
      </pattern>
    );
  }
  return null;
}

// Small preview tile used in texture pickers — shows the actual pattern
// rendered with the currently active color, not just a label.
function TextureSwatch({ texture, color, active, onClick }) {
  const pid = patternIdFor(texture, color) + '-swatch';
  return (
    <button
      type="button"
      title={TEXTURE_OPTIONS.find(t => t.key === texture)?.label || texture}
      onClick={onClick}
      className={`h-7 w-7 overflow-hidden rounded-md border-2 ${active ? 'border-[#1B4F89]' : 'border-slate-200'}`}
    >
      <svg viewBox="0 0 16 16" className="h-full w-full">
        {texture !== 'none' && <defs><TexturePatternDef id={pid} color={color} texture={texture} /></defs>}
        <rect width="16" height="16" fill={texture === 'none' ? color : `url(#${pid})`} fillOpacity={texture === 'none' ? 0.5 : undefined} />
      </svg>
    </button>
  );
}

function shapeBody({ type, shape, color, sw }) {
  const textured = shape.texture && shape.texture !== 'none';
  const pid = textured ? patternIdFor(shape.texture, color) : null;
  const fillProps = textured ? { fill: `url(#${pid})` } : { fill: color, fillOpacity: '0.12' };
  const defs = textured ? <defs><TexturePatternDef id={pid} color={color} texture={shape.texture} /></defs> : null;

  if (type === 'rect') {
    return <>{defs}<rect x={shape.x} y={shape.y} width={shape.w} height={shape.h} {...fillProps} stroke={color} strokeWidth={sw} /></>;
  }
  if (type === 'ellipse') {
    return <>{defs}<ellipse cx={shape.x + shape.w / 2} cy={shape.y + shape.h / 2} rx={shape.w / 2} ry={shape.h / 2} {...fillProps} stroke={color} strokeWidth={sw} /></>;
  }
  if (type === 'triangle') {
    const points = `${shape.x + shape.w / 2},${shape.y} ${shape.x + shape.w},${shape.y + shape.h} ${shape.x},${shape.y + shape.h}`;
    return <>{defs}<polygon points={points} {...fillProps} stroke={color} strokeWidth={sw} strokeLinejoin="round" /></>;
  }
  if (type === 'cloud') {
    return <>{defs}<path d={revisionCloudPath(shape.x, shape.y, shape.w, shape.h)} {...fillProps} stroke={color} strokeWidth={sw} strokeLinejoin="round" /></>;
  }
  if (type === 'line' || type === 'arrow') {
    return (
      <g>
        <line x1={shape.x1} y1={shape.y1} x2={shape.x2} y2={shape.y2} stroke={color} strokeWidth={shape.strokeWidth || 2.5} strokeLinecap="round" />
        {type === 'arrow' && <polygon points={arrowHeadPoints(shape.x1, shape.y1, shape.x2, shape.y2)} fill={color} />}
      </g>
    );
  }
  if (type === 'pen') {
    const d = shape.points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
    return <path d={d} fill="none" stroke={color} strokeWidth={shape.strokeWidth || 2.5} strokeLinecap="round" strokeLinejoin="round" />;
  }
  if (type === 'highlighter') {
    const d = shape.points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
    return <path d={d} fill="none" stroke={color} strokeWidth={shape.strokeWidth || 12} strokeOpacity="0.35" strokeLinecap="round" strokeLinejoin="round" />;
  }
  if (type === 'text') {
    const fs = shape.fontSize || 11;
    const ff = shape.fontFamily || 'Arial';
    const fw = shape.fontWeight || 'normal';
    const fi = shape.fontStyle || 'normal';
    const maxW = shape.w || (275 - shape.x);
    const lines = wrapTextLines(shape.note || '', fs, maxW);
    const lh = fs * 1.3;
    const clipId = `tc-${shape.x}-${shape.y}-${shape.w || 0}`;
    const boxH = lines.length * lh + fs * 0.3;
    return (
      <g>
        <defs>
          <clipPath id={clipId}>
            <rect x={shape.x} y={shape.y - fs} width={maxW} height={boxH} />
          </clipPath>
        </defs>
        <text clipPath={`url(#${clipId})`} fontSize={fs} fontFamily={ff} fontWeight={fw} fontStyle={fi} fill={color} style={{ userSelect: 'none' }}>
          {lines.map((ln, i) => (
            <tspan key={i} x={shape.x} y={shape.y + i * lh}>{ln}</tspan>
          ))}
        </text>
      </g>
    );
  }
  if (type === 'icon') {
    const sz = shape.size || 24;
    const half = sz / 2;
    if (shape.icon && shape.icon.startsWith('data:')) {
      return (
        <image x={shape.x - half} y={shape.y - half} width={sz} height={sz} href={shape.icon} style={{ userSelect: 'none' }} />
      );
    }
    return (
      <text x={shape.x} y={shape.y} fontSize={sz * 0.67} textAnchor="middle" dominantBaseline="middle" style={{ userSelect: 'none' }}>{shape.icon}</text>
    );
  }
  return null;
}

// Where to anchor an optional caption tag for each shape type.
function shapeLabelAnchor(shape) {
  if (BOX_SHAPE_TYPES.includes(shape.type)) return { x: shape.x + shape.w / 2, y: shape.y + shape.h + 11 };
  if (shape.type === 'line' || shape.type === 'arrow') return { x: (shape.x1 + shape.x2) / 2, y: (shape.y1 + shape.y2) / 2 - 9 };
  if (FREEHAND_TYPES.includes(shape.type) && shape.points?.length) return { x: shape.points[0].x, y: shape.points[0].y - 9 };
  if (shape.type === 'icon') return { x: shape.x, y: shape.y + (shape.size || 24) / 2 + 8 };
  return null;
}

// A shape's optional text label renders as its own little tag next to the
// shape (see AnnotationShape) — e.g. an icon's label sits well below its
// tiny 24px glyph. Neither the click hit-test nor the selection outline
// accounted for that tag, so clicking directly on visible label text (often
// the most prominent part of the marking) silently missed the shape.
function shapeLabelBounds(shape) {
  if (!shape.label) return null;
  const anchor = shapeLabelAnchor(shape);
  if (!anchor) return null;
  const w = shape.label.length * 5.2 + 4;
  const h = 10;
  return { x: anchor.x - shape.label.length * 2.6, y: anchor.y - 7, w, h };
}

// Estimate text line breaks for SVG — approximates character width for common fonts.
// maxW is in SVG units; returns array of strings, one per rendered line.
function wrapTextLines(text, fontSize, maxW) {
  if (!text) return [''];
  const charW = fontSize * 0.62;
  const maxChars = Math.max(1, Math.floor(maxW / charW));
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const candidate = line ? line + ' ' + word : word;
    if (candidate.length <= maxChars) {
      line = candidate;
    } else {
      if (line) lines.push(line);
      if (word.length > maxChars) {
        lines.push(word.slice(0, maxChars - 1) + '…');
        line = '';
      } else {
        line = word;
      }
    }
  }
  if (line) lines.push(line);
  return lines.length ? lines : [''];
}

function AnnotationShape({ shape, selected, unit = 'm', metersPerUnit = SCALE_M_PER_UNIT }) {
  const { type, color } = shape;
  const sw = shape.strokeWidth || 2;

  if (type === 'measure-line') {
    const midX = (shape.x1 + shape.x2) / 2, midY = (shape.y1 + shape.y2) / 2;
    const angle = Math.atan2(shape.y2 - shape.y1, shape.x2 - shape.x1) + Math.PI / 2;
    const tickEnds = (cx, cy) => ({
      x1: cx + 5 * Math.cos(angle), y1: cy + 5 * Math.sin(angle),
      x2: cx - 5 * Math.cos(angle), y2: cy - 5 * Math.sin(angle),
    });
    const t1 = tickEnds(shape.x1, shape.y1), t2 = tickEnds(shape.x2, shape.y2);
    const label = `${convertLength(shape.distance, unit, metersPerUnit).toFixed(1)}${UNIT_SUFFIX[unit]}`;
    return (
      <g>
        <line x1={shape.x1} y1={shape.y1} x2={shape.x2} y2={shape.y2} stroke={color} strokeWidth="1.5" />
        <line x1={t1.x1} y1={t1.y1} x2={t1.x2} y2={t1.y2} stroke={color} strokeWidth="1.5" />
        <line x1={t2.x1} y1={t2.y1} x2={t2.x2} y2={t2.y2} stroke={color} strokeWidth="1.5" />
        <rect x={midX - label.length * 2.8} y={midY - 9} width={label.length * 5.6} height="11" fill="#ffffff" fillOpacity="0.85" />
        <text x={midX} y={midY} fontSize="8" fontWeight="bold" fill={color} textAnchor="middle" dominantBaseline="middle">{label}</text>
      </g>
    );
  }
  if (type === 'measure-rect') {
    const label = `${convertArea(shape.area, unit, metersPerUnit).toFixed(1)}${AREA_UNIT_SUFFIX[unit]}`;
    const cx = shape.x + shape.w / 2, cy = shape.y + shape.h / 2;
    const textured = shape.texture && shape.texture !== 'none';
    const pid = textured ? patternIdFor(shape.texture, color) : null;
    return (
      <g>
        {textured && <defs><TexturePatternDef id={pid} color={color} texture={shape.texture} /></defs>}
        <rect
          x={shape.x} y={shape.y} width={shape.w} height={shape.h}
          fill={textured ? `url(#${pid})` : color} fillOpacity={textured ? undefined : '0.08'}
          stroke={color} strokeWidth="1.5" strokeDasharray="4 2"
        />
        <rect x={cx - label.length * 2.8} y={cy - 6} width={label.length * 5.6} height="12" fill="#ffffff" fillOpacity="0.85" />
        <text x={cx} y={cy} fontSize="8" fontWeight="bold" fill={color} textAnchor="middle" dominantBaseline="middle">{label}</text>
      </g>
    );
  }

  const body = shapeBody({ type, shape, color, sw });
  if (!body) return null;
  const labelAnchor = shape.label ? shapeLabelAnchor(shape) : null;

  return (
    <g>
      {body}
      {labelAnchor && (
        <g>
          <rect x={labelAnchor.x - shape.label.length * 2.6} y={labelAnchor.y - 7} width={shape.label.length * 5.2 + 4} height="10" fill="#ffffff" fillOpacity="0.9" stroke={color} strokeWidth="0.5" rx="2" />
          <text x={labelAnchor.x} y={labelAnchor.y} fontSize="7.5" fontWeight="600" fill={color} textAnchor="middle" dominantBaseline="middle">{shape.label}</text>
        </g>
      )}
    </g>
  );
}

function AnnotationLayer({ shapes, draft, interactive, onPointerDown, onPointerMove, onPointerUp, onSvgMouseMove, onSvgContextMenu, onDblClick, svgRef, cursorClass, selectedIndex, hoverIndex, unit, metersPerUnit, onCommentClick, commentPanelOpen, selectedCommentCount, onViewShapeComments }) {
  const hoverBounds = (hoverIndex != null && shapes[hoverIndex]) ? shapeBounds(shapes[hoverIndex], 5) : null;
  const selectedShape = (selectedIndex != null) ? shapes[selectedIndex] : null;
  const selBounds = selectedShape ? shapeBounds(selectedShape, 4) : null;
  const handles = selectedShape ? getHandles(selectedShape) : [];

  const commentBtnW = 24;
  const commentBtnH = 13;
  const commentBtnX = selBounds ? Math.min(selBounds.x + selBounds.w - commentBtnW + 4, 280 - commentBtnW - 1) : 0;
  const commentBtnY = selBounds ? Math.max(1, selBounds.y - commentBtnH - 2) : 0;

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 280 360"
      className={`absolute inset-0 w-full h-full ${interactive ? (cursorClass || 'cursor-crosshair') : 'pointer-events-none'}`}
      onPointerDown={interactive ? onPointerDown : undefined}
      onPointerMove={interactive ? onPointerMove : undefined}
      onPointerUp={interactive ? onPointerUp : undefined}
      onMouseMove={interactive ? onSvgMouseMove : undefined}
      onDoubleClick={interactive ? onDblClick : undefined}
      onContextMenu={interactive ? onSvgContextMenu : undefined}
    >
      {shapes.map((s, i) => <AnnotationShape key={i} shape={s} selected={false} unit={unit} metersPerUnit={metersPerUnit} />)}
      {draft && <AnnotationShape shape={draft} unit={unit} metersPerUnit={metersPerUnit} />}
      {hoverBounds && (
        <rect
          x={hoverBounds.x} y={hoverBounds.y} width={hoverBounds.w} height={hoverBounds.h}
          fill="none" stroke="#1B4F89" strokeWidth="1.5" strokeDasharray="4 2"
          rx="3" opacity="0.8" pointerEvents="none"
        />
      )}
      {selBounds && (
        <g pointerEvents="none">
          <rect x={selBounds.x} y={selBounds.y} width={selBounds.w} height={selBounds.h}
            fill="none" stroke="#1B4F89" strokeWidth="1.2" strokeDasharray="3 2" rx="3" />
          {handles.map(h => (
            <rect key={h.key} x={h.cx - 4} y={h.cy - 4} width={8} height={8}
              fill="white" stroke="#1B4F89" strokeWidth="1.5" rx="1" />
          ))}
        </g>
      )}
      {selBounds && onCommentClick && (
        <foreignObject x={commentBtnX} y={commentBtnY} width={commentBtnW} height={commentBtnH} style={{ overflow: 'visible' }}>
          <div
            onPointerDown={e => e.stopPropagation()}
            onMouseDown={e => e.stopPropagation()}
            onClick={e => { e.stopPropagation(); onCommentClick(); }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '2px',
              background: commentPanelOpen ? '#1B4F89' : '#ffffff',
              border: '1.5px solid #1B4F89',
              borderRadius: '5px',
              padding: '1px 4px',
              fontSize: '7.5px',
              fontWeight: '700',
              fontFamily: 'Arial, sans-serif',
              color: commentPanelOpen ? '#ffffff' : '#1B4F89',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              lineHeight: 1,
              boxShadow: '0 1px 4px rgba(27,79,137,0.25)',
              userSelect: 'none',
            }}
          >
            <svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {selectedCommentCount > 0 ? selectedCommentCount : 'Comment'}
          </div>
        </foreignObject>
      )}
      {/* Shapes with comments always show a marker, even unselected — the
          full toggle button above only appears on the active selection. */}
      {shapes.map((s, i) => {
        if (i === selectedIndex || !(s.comments?.length > 0)) return null;
        const b = shapeBounds(s, 4);
        const bx = Math.min(b.x + b.w - commentBtnW + 4, 280 - commentBtnW - 1);
        const by = Math.max(1, b.y - commentBtnH - 2);
        return (
          <foreignObject key={`comment-marker-${i}`} x={bx} y={by} width={commentBtnW} height={commentBtnH} style={{ overflow: 'visible' }}>
            <div
              onPointerDown={e => e.stopPropagation()}
              onMouseDown={e => e.stopPropagation()}
              onClick={onViewShapeComments ? (e => { e.stopPropagation(); onViewShapeComments(i); }) : undefined}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '2px',
                background: '#ffffff',
                border: '1.5px solid #1B4F89',
                borderRadius: '5px',
                padding: '1px 4px',
                fontSize: '7.5px',
                fontWeight: '700',
                fontFamily: 'Arial, sans-serif',
                color: '#1B4F89',
                cursor: onViewShapeComments ? 'pointer' : 'default',
                whiteSpace: 'nowrap',
                lineHeight: 1,
                boxShadow: '0 1px 4px rgba(27,79,137,0.25)',
                userSelect: 'none',
              }}
            >
              <svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {s.comments.length}
            </div>
          </foreignObject>
        );
      })}
    </svg>
  );
}

// Dedicated drag handles for resizing a viewer's width/height. They live as
// separate elements alongside the (possibly pointer-hungry, e.g. drawing)
// viewer content, so they never fight child elements for pointer events.
function ResizeHandle({ direction, onPointerDown }) {
  if (direction === 'x') {
    return (
      <div onPointerDown={onPointerDown} title="Drag to resize width" className="flex w-3 cursor-ew-resize select-none items-center justify-center rounded-r-lg border border-l-0 border-slate-200 bg-slate-50 hover:bg-slate-100">
        <div className="h-8 w-0.5 rounded-full bg-slate-300" />
      </div>
    );
  }
  if (direction === 'corner') {
    return <div onPointerDown={onPointerDown} title="Drag to resize" className="cursor-nwse-resize rounded-br-lg border border-l-0 border-t-0 border-slate-200 bg-slate-100 hover:bg-slate-200" />;
  }
  return (
    <div onPointerDown={onPointerDown} title="Drag to resize height" className="flex h-3 cursor-ns-resize select-none items-center justify-center rounded-b-lg border border-t-0 border-slate-200 bg-slate-50 hover:bg-slate-100">
      <div className="h-0.5 w-8 rounded-full bg-slate-300" />
    </div>
  );
}

function beginResize(e, { width, height, setWidth, setHeight, resizeX, resizeY }) {
  e.preventDefault();
  const startX = e.clientX, startY = e.clientY;
  function onMove(ev) {
    if (resizeX) setWidth(Math.max(220, width + (ev.clientX - startX)));
    if (resizeY) setHeight(Math.max(200, height + (ev.clientY - startY)));
  }
  function onUp() {
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
  }
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
}

// Wraps a preview in zoom (+/- buttons), pan (click-drag, or scroll/touch),
// and a resize handle. Used in read-only views; the interactive Markup canvas
// handles zoom/pan/resize itself since it also owns pointer events for drawing.
function ZoomPanViewer({ children, maxHeight = 510, maxWidth = 390 }) {
  const [scale, setScale] = useState(1);
  const [boxWidth, setBoxWidth] = useState(maxWidth);
  const [boxHeight, setBoxHeight] = useState(maxHeight);
  const containerRef = useRef(null);
  const draggingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });

  function zoomIn() { setScale(s => Math.min(3, +(s + 0.25).toFixed(2))); }
  function zoomOut() { setScale(s => Math.max(1, +(s - 0.25).toFixed(2))); }
  function reset() {
    setScale(1);
    if (containerRef.current) { containerRef.current.scrollLeft = 0; containerRef.current.scrollTop = 0; }
  }

  function onMouseDown(e) {
    if (scale <= 1) return;
    draggingRef.current = true;
    lastPosRef.current = { x: e.clientX, y: e.clientY };
  }
  function onMouseMove(e) {
    if (!draggingRef.current || !containerRef.current) return;
    containerRef.current.scrollLeft -= e.clientX - lastPosRef.current.x;
    containerRef.current.scrollTop -= e.clientY - lastPosRef.current.y;
    lastPosRef.current = { x: e.clientX, y: e.clientY };
  }
  function onMouseUp() { draggingRef.current = false; }

  const resize = (resizeX, resizeY) => (e) => beginResize(e, { width: boxWidth, height: boxHeight, setWidth: setBoxWidth, setHeight: setBoxHeight, resizeX, resizeY });

  return (
    <div className="relative" style={{ width: boxWidth, maxWidth: '100%' }}>
      <div className="absolute top-1.5 right-1.5 z-10 flex items-center gap-0.5 rounded-lg border border-slate-200 bg-white/95 p-0.5 shadow-sm">
        <button type="button" onClick={zoomOut} disabled={scale <= 1} className="h-6 w-6 rounded-md text-sm font-bold text-slate-600 hover:bg-slate-100 disabled:opacity-30">−</button>
        <span className="px-1 text-[10px] text-slate-500 tabular-nums">{Math.round(scale * 100)}%</span>
        <button type="button" onClick={zoomIn} disabled={scale >= 3} className="h-6 w-6 rounded-md text-sm font-bold text-slate-600 hover:bg-slate-100 disabled:opacity-30">+</button>
        <button type="button" onClick={reset} disabled={scale === 1} className="rounded-md px-1.5 text-[10px] font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-30">Reset</button>
      </div>
      <div className="grid" style={{ gridTemplateColumns: '1fr 12px', gridTemplateRows: `${boxHeight}px 12px` }}>
        <div
          ref={containerRef}
          className={`overflow-auto rounded-tl-lg border border-b-0 border-r-0 border-slate-200 ${scale > 1 ? 'cursor-grab active:cursor-grabbing' : ''}`}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
        >
          <div style={{ width: `${scale * 100}%` }}>
            {children}
          </div>
        </div>
        <ResizeHandle direction="x" onPointerDown={resize(true, false)} />
        <ResizeHandle direction="y" onPointerDown={resize(false, true)} />
        <ResizeHandle direction="corner" onPointerDown={resize(true, true)} />
      </div>
    </div>
  );
}

const BOX_SHAPE_TYPES = ['rect', 'ellipse', 'triangle', 'cloud'];
const FREEHAND_TYPES = ['pen', 'highlighter'];

// Simple bounding/proximity hit-test used by the Erase tool — generous
// tolerance so clicking near a shape (not pixel-perfect on it) removes it.
function shapeContainsPoint(shape, p, pad = 6) {
  let hit = false;
  if (BOX_SHAPE_TYPES.includes(shape.type) || shape.type === 'measure-rect') {
    hit = p.x >= shape.x - pad && p.x <= shape.x + shape.w + pad && p.y >= shape.y - pad && p.y <= shape.y + shape.h + pad;
  } else if (shape.type === 'line' || shape.type === 'arrow' || shape.type === 'measure-line') {
    const { x1, y1, x2, y2 } = shape;
    const A = p.x - x1, B = p.y - y1, C = x2 - x1, D = y2 - y1;
    const lenSq = C * C + D * D;
    let t = lenSq !== 0 ? (A * C + B * D) / lenSq : -1;
    t = Math.max(0, Math.min(1, t));
    const dist = Math.hypot(p.x - (x1 + t * C), p.y - (y1 + t * D));
    hit = dist <= pad;
    if (!hit && shape.type === 'measure-line') {
      // The distance readout ("1.4m") renders in its own small badge at the
      // segment's midpoint, jutting out to the side of the thin line itself
      // — without this, only the line's few pixels of width are clickable
      // and the (usually wider) visible number is not.
      const midX = (x1 + x2) / 2, midY = (y1 + y2) / 2;
      hit = Math.abs(p.x - midX) <= 16 && Math.abs(p.y - midY) <= 8;
    }
  } else if (FREEHAND_TYPES.includes(shape.type)) {
    hit = shape.points.some(pt => Math.hypot(pt.x - p.x, pt.y - p.y) <= pad + 4);
  } else if (shape.type === 'text') {
    const b = shapeBounds(shape, pad);
    hit = p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
  } else if (shape.type === 'icon') {
    const half = (shape.size || 24) / 2;
    hit = p.x >= shape.x - half - pad && p.x <= shape.x + half + pad && p.y >= shape.y - half - pad && p.y <= shape.y + half + pad;
  }
  if (hit) return true;
  const labelBox = shapeLabelBounds(shape);
  if (labelBox) {
    // The label box is already sized to the visible tag, so it's tested as-is
    // (no extra pad bleed) — otherwise its tolerance zone can swallow clicks
    // meant for an unrelated shape sitting close by on the sheet.
    return p.x >= labelBox.x && p.x <= labelBox.x + labelBox.w && p.y >= labelBox.y && p.y <= labelBox.y + labelBox.h;
  }
  return false;
}

// Bounding box used to draw the selection halo around any shape type.
function shapeBounds(shape, pad = 6) {
  let base;
  if (BOX_SHAPE_TYPES.includes(shape.type) || shape.type === 'measure-rect') {
    base = { x: shape.x - pad, y: shape.y - pad, w: shape.w + pad * 2, h: shape.h + pad * 2 };
  } else if (shape.type === 'line' || shape.type === 'arrow' || shape.type === 'measure-line') {
    let minX = Math.min(shape.x1, shape.x2) - pad, minY = Math.min(shape.y1, shape.y2) - pad;
    let maxX = Math.max(shape.x1, shape.x2) + pad, maxY = Math.max(shape.y1, shape.y2) + pad;
    if (shape.type === 'measure-line') {
      // Widen to include the distance badge at the midpoint, which can jut
      // out past the line itself (see shapeContainsPoint for the same fix).
      const midX = (shape.x1 + shape.x2) / 2, midY = (shape.y1 + shape.y2) / 2;
      minX = Math.min(minX, midX - 16); maxX = Math.max(maxX, midX + 16);
      minY = Math.min(minY, midY - 8); maxY = Math.max(maxY, midY + 8);
    }
    base = { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
  } else if (FREEHAND_TYPES.includes(shape.type)) {
    const xs = shape.points.map(p => p.x), ys = shape.points.map(p => p.y);
    const minX = Math.min(...xs) - pad, minY = Math.min(...ys) - pad, maxX = Math.max(...xs) + pad, maxY = Math.max(...ys) + pad;
    base = { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
  } else if (shape.type === 'text') {
    const fs = shape.fontSize || 11;
    const maxW = shape.w || (275 - shape.x);
    const lines = wrapTextLines(shape.note || '', fs, maxW);
    const lh = fs * 1.3;
    const boxW = shape.w || Math.min(275 - shape.x, Math.max(...lines.map(l => l.length * fs * 0.62)));
    const boxH = lines.length * lh;
    base = { x: shape.x - pad, y: shape.y - fs - pad, w: boxW + pad * 2, h: boxH + pad * 2 };
  } else if (shape.type === 'icon') {
    const half = (shape.size || 24) / 2;
    base = { x: shape.x - half - pad, y: shape.y - half - pad, w: half * 2 + pad * 2, h: half * 2 + pad * 2 };
  } else {
    base = { x: shape.x - 10, y: shape.y - 10, w: 20, h: 20 };
  }

  const labelBox = shapeLabelBounds(shape);
  if (!labelBox) return base;
  const minX = Math.min(base.x, labelBox.x), minY = Math.min(base.y, labelBox.y);
  const maxX = Math.max(base.x + base.w, labelBox.x + labelBox.w), maxY = Math.max(base.y + base.h, labelBox.y + labelBox.h);
  return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
}

function getHandles(shape) {
  if (BOX_SHAPE_TYPES.includes(shape.type) || shape.type === 'measure-rect') {
    const { x, y, w, h } = shape;
    return [
      { key: 'nw', cx: x,       cy: y       },
      { key: 'n',  cx: x + w/2, cy: y       },
      { key: 'ne', cx: x + w,   cy: y       },
      { key: 'e',  cx: x + w,   cy: y + h/2 },
      { key: 'se', cx: x + w,   cy: y + h   },
      { key: 's',  cx: x + w/2, cy: y + h   },
      { key: 'sw', cx: x,       cy: y + h   },
      { key: 'w',  cx: x,       cy: y + h/2 },
    ];
  }
  if (['line', 'arrow', 'measure-line'].includes(shape.type)) {
    return [
      { key: 'p1', cx: shape.x1, cy: shape.y1 },
      { key: 'p2', cx: shape.x2, cy: shape.y2 },
    ];
  }
  if (shape.type === 'text') {
    const b = shapeBounds(shape, 0);
    return [
      { key: 'nw', cx: b.x,               cy: b.y           },
      { key: 'n',  cx: b.x + b.w / 2,     cy: b.y           },
      { key: 'ne', cx: b.x + b.w,         cy: b.y           },
      { key: 'e',  cx: b.x + b.w,         cy: b.y + b.h / 2 },
      { key: 'se', cx: b.x + b.w,         cy: b.y + b.h     },
      { key: 's',  cx: b.x + b.w / 2,     cy: b.y + b.h     },
      { key: 'sw', cx: b.x,               cy: b.y + b.h     },
      { key: 'w',  cx: b.x,               cy: b.y + b.h / 2 },
    ];
  }
  if (shape.type === 'icon') {
    const half = (shape.size || 24) / 2;
    return [
      { key: 'nw', cx: shape.x - half, cy: shape.y - half },
      { key: 'ne', cx: shape.x + half, cy: shape.y - half },
      { key: 'se', cx: shape.x + half, cy: shape.y + half },
      { key: 'sw', cx: shape.x - half, cy: shape.y + half },
    ];
  }
  return [];
}

function hitTestHandle(shape, p, radius = 7) {
  return getHandles(shape).find(h => Math.hypot(h.cx - p.x, h.cy - p.y) <= radius) || null;
}

function applyMove(shape, dx, dy) {
  if (BOX_SHAPE_TYPES.includes(shape.type) || ['measure-rect', 'text', 'icon'].includes(shape.type)) {
    return { ...shape, x: shape.x + dx, y: shape.y + dy };
  }
  if (['line', 'arrow', 'measure-line'].includes(shape.type)) {
    return { ...shape, x1: shape.x1 + dx, y1: shape.y1 + dy, x2: shape.x2 + dx, y2: shape.y2 + dy };
  }
  if (FREEHAND_TYPES.includes(shape.type)) {
    return { ...shape, points: shape.points.map(pt => ({ x: pt.x + dx, y: pt.y + dy })) };
  }
  return shape;
}

function applyResize(origShape, handleKey, dx, dy, metersPerUnit) {
  if (BOX_SHAPE_TYPES.includes(origShape.type) || origShape.type === 'measure-rect') {
    let { x, y, w, h } = origShape;
    if (handleKey.includes('n')) { y += dy; h -= dy; }
    if (handleKey.includes('s')) { h += dy; }
    if (handleKey.includes('w')) { x += dx; w -= dx; }
    if (handleKey.includes('e')) { w += dx; }
    if (w < 4) { w = 4; if (handleKey.includes('w')) x = origShape.x + origShape.w - 4; }
    if (h < 4) { h = 4; if (handleKey.includes('n')) y = origShape.y + origShape.h - 4; }
    if (origShape.type === 'measure-rect') {
      return { ...origShape, x, y, w, h, area: (w * metersPerUnit) * (h * metersPerUnit) };
    }
    return { ...origShape, x, y, w, h };
  }
  if (['line', 'arrow', 'measure-line'].includes(origShape.type)) {
    if (handleKey === 'p1') return { ...origShape, x1: origShape.x1 + dx, y1: origShape.y1 + dy };
    if (handleKey === 'p2') return { ...origShape, x2: origShape.x2 + dx, y2: origShape.y2 + dy };
  }
  if (origShape.type === 'text') {
    let x = origShape.x;
    let w = origShape.w || (275 - origShape.x);
    const fs = origShape.fontSize || 11;
    // N/S midpoints → change font size (drag up = bigger, drag down = smaller)
    if (handleKey === 'n') {
      return { ...origShape, fontSize: Math.max(7, Math.min(48, Math.round(fs - dy * 0.5))) };
    }
    if (handleKey === 's') {
      return { ...origShape, fontSize: Math.max(7, Math.min(48, Math.round(fs + dy * 0.5))) };
    }
    // Corners → proportional resize: scale width and font size together
    if (handleKey === 'ne' || handleKey === 'nw' || handleKey === 'se' || handleKey === 'sw') {
      const scaleDx = handleKey.includes('w') ? -dx : dx;
      const newW = Math.max(20, w + scaleDx);
      if (handleKey.includes('w')) x += (w - newW);
      const scale = newW / w;
      const newFs = Math.max(7, Math.min(48, Math.round(fs * scale)));
      return { ...origShape, x, w: newW, fontSize: newFs };
    }
    // E/W → width only
    if (handleKey === 'e') return { ...origShape, w: Math.max(20, w + dx) };
    if (handleKey === 'w') { const newW = Math.max(20, w - dx); return { ...origShape, x: x + (w - newW), w: newW }; }
    return { ...origShape, x, w };
  }
  if (origShape.type === 'icon') {
    const s = origShape.size || 24;
    const eastDelta  = handleKey.includes('e') ? dx : -dx;
    const southDelta = handleKey.includes('s') ? dy : -dy;
    const delta = (eastDelta + southDelta) / 2;
    return { ...origShape, size: Math.max(8, Math.min(120, Math.round(s + delta))) };
  }
  return origShape;
}

// ─── Shape Comment Panel ─────────────────────────────────────────────────────

function ShapeCommentPanel({ shape, onAddComment, onClose }) {
  const [text, setText] = useState('');
  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const comments = shape?.comments || [];

  useEffect(() => {
    inputRef.current?.focus();
    function handleClick(e) {
      if (panelRef.current && !panelRef.current.contains(e.target)) onClose();
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  function handleSend() {
    const t = text.trim();
    if (!t) return;
    onAddComment(t);
    setText('');
    inputRef.current?.focus();
  }

  return (
    <div
      ref={panelRef}
      className="w-80 rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden"
      onMouseDown={e => e.stopPropagation()}
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-[#f8fbff]">
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-[#1B4F89]" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-[12px] font-semibold text-[#1B4F89]">Comments</span>
          {shape?.label && <span className="text-[11px] text-slate-400">— {shape.label}</span>}
        </div>
        <button type="button" onClick={onClose} className="flex h-6 w-6 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors">
          <XIcon className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="max-h-56 overflow-y-auto divide-y divide-slate-50">
        {comments.length === 0 ? (
          <p className="px-4 py-5 text-center text-[11px] text-slate-400">No comments yet. Be the first to add one.</p>
        ) : (
          comments.map(c => (
            <div key={c.id} className="flex gap-3 px-4 py-3">
              <div
                className="shrink-0 h-7 w-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                style={{ background: c.color || '#1B4F89' }}
              >
                {getInitials(c.author)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-1.5 flex-wrap">
                  <span className="text-[11px] font-semibold text-slate-800">{c.author}</span>
                  <span className="text-[10px] text-slate-400">{c.role}</span>
                  <span className="ml-auto text-[10px] text-slate-300 shrink-0">{c.createdAt}</span>
                </div>
                <p className="mt-0.5 text-[11px] text-slate-600 leading-relaxed break-words">{c.text}</p>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="flex gap-2 px-3 py-3 border-t border-slate-100 bg-[#f8fbff]">
        <input
          ref={inputRef}
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => { e.stopPropagation(); if (e.key === 'Enter') handleSend(); }}
          placeholder="Add a comment…"
          className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[11px] text-slate-900 outline-none focus:border-[#22A6DE] focus:ring-2 focus:ring-[#22A6DE]/20"
        />
        <button
          type="button"
          onClick={handleSend}
          disabled={!text.trim()}
          className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#1B4F89] text-white hover:bg-[#163a66] transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
        >
          <SendIcon />
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────

function MarkupEditor({ plan, revision, meters, nextLetter, onSave, onCancel, initialPageKey, existingShapes, editingLayer }) {
  const [tool, setTool] = useState('arrow');
  const [shapeKind, setShapeKind] = useState('rect');
  const [shapeTexture, setShapeTexture] = useState('none');
  const [strokeWidthKey, setStrokeWidthKey] = useState('medium');
  // shapes keyed by page: '' = schematic view, 'SP-01' = page sheet key.
  // When editingLayer is set, this seeds from its existing shapes instead of
  // starting blank — full parity with drawing a new markup: the same drag,
  // resize, recolor, and comment tools apply to shapes that were already
  // saved, not just brand-new ones.
  const [pageShapes, setPageShapes] = useState(() => {
    if (!editingLayer) return { '': [] };
    const grouped = {};
    (editingLayer.shapes || []).forEach(s => {
      const k = (s.page === undefined || s.page === 'schematic') ? '' : s.page;
      (grouped[k] = grouped[k] || []).push(s);
    });
    return Object.keys(grouped).length > 0 ? grouped : { '': [] };
  });
  const [draft, setDraft] = useState(null);
  const [note, setNote] = useState(() => editingLayer?.note || '');
  const [scale, setScale] = useState(1);
  const [panning, setPanning] = useState(false);
  const [boxWidth, setBoxWidth] = useState(390);
  const [boxHeight, setBoxHeight] = useState(510);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [palette, setPalette] = useState(ANNOTATION_COLORS);
  const [drawColor, setDrawColor] = useState(ANNOTATION_COLORS[0]);
  const [noteText, setNoteText] = useState('');
  const noteTextRef = useRef('');
  const [noteFontFamily, setNoteFontFamily] = useState('Arial');
  const [noteFontSize, setNoteFontSize] = useState(11);
  const [noteBold, setNoteBold] = useState(false);
  const [noteItalic, setNoteItalic] = useState(false);
  const [shapeTag, setShapeTag] = useState('');
  const shapeTagRef = useRef('');
  // activePage: null = schematic, or { sheet, title, fileName } for a real page
  const [activePage, setActivePage] = useState(null);
  const [activeIcon, setActiveIcon] = useState(ICON_OPTIONS[0].key);
  const [customIcons, setCustomIcons] = useState([]);
  const customIconInputRef = useRef(null);
  const [editingTextIndex, setEditingTextIndex] = useState(null);
  const [editTextValue, setEditTextValue] = useState('');
  const editTextValueRef = useRef('');
  const [editTextPos, setEditTextPos] = useState(null);
  const editInputRef = useRef(null);
  const [placingTextPos, setPlacingTextPos] = useState(null);
  const placingTextValueRef = useRef('');
  const [placingTextValue, setPlacingTextValue] = useState('');
  const placingTextInputRef = useRef(null);
  const [favorites, setFavorites] = useState([]);
  const [hoverIndex, setHoverIndex] = useState(null);
  const [contextMenu, setContextMenu] = useState(null); // { clientX, clientY, shapeIdx }
  const [commentPanelOpen, setCommentPanelOpen] = useState(false);
  const [pageSearch, setPageSearch] = useState('');
  // measure state
  const [metersPerUnit, setMetersPerUnit] = useState(SCALE_M_PER_UNIT);
  const [displayUnit, setDisplayUnit] = useState('m');
  const [areaTexture, setAreaTexture] = useState('none');
  const svgRef = useRef(null);
  const startRef = useRef(null);
  const panStartRef = useRef(null);
  const containerRef = useRef(null);
  const dragStateRef = useRef(null); // { mode:'move'|'resize', handle, startP, origShape, shapeIdx }
  const commentBtnRef = useRef(null);
  // Comments added while a tool is still being configured (no shape drawn
  // yet) have nothing to attach to — held here until the next shape is
  // created, then merged onto it.
  const [pendingComments, setPendingComments] = useState([]);
  const reviewer = CURRENT_USER;

  function handleCustomIconUpload(e) {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target.result;
      setCustomIcons(prev => prev.includes(dataUrl) ? prev : [...prev, dataUrl]);
      setActiveIcon(dataUrl);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  }

  function addToFavorites() {
    if (tool === 'favorites' || tool === 'pan') return;
    const toolLabel = MARKUP_TOOLS.find(t => t.key === tool)?.label || tool;
    const isIcon = tool === 'icons';
    setFavorites(prev => [...prev, {
      id: Date.now(),
      tool,
      label: isIcon
        ? (activeIcon.startsWith('data:') ? 'Custom icon' : activeIcon)
        : toolLabel,
      color: drawColor,
      strokeWidthKey,
      shapeKind,
      shapeTexture,
      activeIcon: isIcon ? activeIcon : null,
    }]);
  }

  function applyFavorite(fav) {
    setTool(fav.tool);
    setDrawColor(fav.color);
    setStrokeWidthKey(fav.strokeWidthKey);
    setShapeKind(fav.shapeKind);
    setShapeTexture(fav.shapeTexture);
    if (fav.activeIcon) setActiveIcon(fav.activeIcon);
  }

  function removeFavorite(id) {
    setFavorites(prev => prev.filter(f => f.id !== id));
  }
  const strokeWidth = STROKE_WIDTHS.find(s => s.key === strokeWidthKey).value;
  const resize = (resizeX, resizeY) => (e) => beginResize(e, { width: boxWidth, height: boxHeight, setWidth: setBoxWidth, setHeight: setBoxHeight, resizeX, resizeY });

  // Find multi-page files linked to this revision's permit + version
  const revisionFiles = useMemo(() => {
    if (!plan || !revision) return [];
    return (plan.files || []).filter(f =>
      f.permitId === revision.permitId &&
      f.version === revision.version &&
      f.pages && f.pages.length > 1
    );
  }, [plan, revision]);

  // All page options: schematic first, then each real page
  const pageOptions = useMemo(() => {
    const opts = [{ key: '', label: 'Schematic', sheet: null, title: 'Generated plan view', fileName: null }];
    revisionFiles.forEach(f => {
      const shortName = f.name.replace(/\.(pdf|PDF)$/, '');
      f.pages.forEach(p => opts.push({ key: p.sheet, label: p.sheet, sheet: p.sheet, title: p.title, fileName: shortName }));
    });
    return opts;
  }, [revisionFiles]);

  // Open on whichever page the reviewer was looking at in Compare before
  // clicking "+ Add markup" — otherwise the editor silently jumps back to
  // the schematic view, which reads as if the wrong page loaded. Runs once
  // per mount (this component is remounted per editRevision via its key).
  const initialPageAppliedRef = useRef(false);
  useEffect(() => {
    if (initialPageAppliedRef.current || !initialPageKey) return;
    const opt = pageOptions.find(o => o.key === initialPageKey);
    if (opt && opt.key !== '') {
      setActivePage({ key: opt.key, sheet: opt.sheet, title: opt.title, fileName: opt.fileName });
    }
    initialPageAppliedRef.current = true;
  }, [initialPageKey, pageOptions]);

  const currentKey = activePage ? activePage.key : '';
  const shapes = pageShapes[currentKey] || [];
  const selectedShape = selectedIndex != null ? shapes[selectedIndex] : null;
  const totalAnnotations = Object.values(pageShapes).reduce((n, arr) => n + arr.length, 0);
  const measureShapes = shapes.filter(s => s.type === 'measure-line' || s.type === 'measure-rect');
  // Shapes already marked by other reviewers on this page — shown read-only
  // beneath the drawing layer so a reviewer can see what's already flagged
  // instead of drawing blind over an empty sheet.
  const existingShapesOnPage = (existingShapes || []).filter(s => {
    const k = (s.page === undefined || s.page === 'schematic') ? '' : s.page;
    return k === currentKey;
  });
  // Drives the dot next to each page name below — lets a reviewer spot which
  // pages already have markings before clicking through to each one.
  const pagesWithExisting = useMemo(() => {
    const set = new Set();
    (existingShapes || []).forEach(s => set.add((s.page === undefined || s.page === 'schematic') ? '' : s.page));
    return set;
  }, [existingShapes]);

  useEffect(() => { setSelectedIndex(null); setCommentPanelOpen(false); }, [tool]);

  // Set by viewShapeComments() so the sync effect below opens the comment
  // panel for that selection instead of closing it — a plain shape click
  // should close any open panel, but "view comments" from the history list
  // should select the shape AND open its comments in one action.
  const openCommentOnSelectRef = useRef(false);
  function viewShapeComments(i) {
    openCommentOnSelectRef.current = true;
    setSelectedIndex(i);
  }

  // Sync text panel when a text shape is selected
  useEffect(() => {
    if (openCommentOnSelectRef.current) {
      openCommentOnSelectRef.current = false;
      setCommentPanelOpen(true);
    } else {
      setCommentPanelOpen(false);
    }
    if (selectedShape) {
      const tag = selectedShape.label || '';
      shapeTagRef.current = tag;
      setShapeTag(tag);
      if (selectedShape.type === 'text') {
        noteTextRef.current = selectedShape.note || '';
        setNoteText(selectedShape.note || '');
        setNoteFontFamily(selectedShape.fontFamily || 'Arial');
        setNoteFontSize(selectedShape.fontSize || 11);
        setNoteBold((selectedShape.fontWeight || 'normal') === 'bold');
        setNoteItalic((selectedShape.fontStyle || 'normal') === 'italic');
        setDrawColor(selectedShape.color || drawColor);
      }
    } else {
      shapeTagRef.current = '';
      setShapeTag('');
    }
  }, [selectedIndex]);

  useEffect(() => {
    if (placingTextPos) {
      const t = setTimeout(() => placingTextInputRef.current?.focus(), 50);
      return () => clearTimeout(t);
    }
  }, [placingTextPos]);

  function zoomIn() { setScale(s => Math.min(3, +(s + 0.25).toFixed(2))); }
  function zoomOut() { setScale(s => Math.max(1, +(s - 0.25).toFixed(2))); }
  function resetZoom() {
    setScale(1);
    if (containerRef.current) { containerRef.current.scrollLeft = 0; containerRef.current.scrollTop = 0; }
  }

  function toPoint(e) {
    const rect = svgRef.current.getBoundingClientRect();
    return { x: ((e.clientX - rect.left) / rect.width) * 280, y: ((e.clientY - rect.top) / rect.height) * 360 };
  }

  // Helper: update pageShapes for the current page key
  function setCurrentShapes(updater) {
    setPageShapes(prev => ({ ...prev, [currentKey]: updater(prev[currentKey] || []) }));
  }

  function updateSelectedShape(patch) {
    setCurrentShapes(prev => prev.map((s, i) => i === selectedIndex ? { ...s, ...patch, lastEditedBy: reviewer.name, lastEditedRole: reviewer.role, lastEditedAt: TODAY } : s));
  }

  function addShapeComment(text) {
    const comment = {
      id: Date.now(),
      author: reviewer.name,
      role: reviewer.role,
      color: reviewer.color,
      createdAt: TODAY,
      text,
    };
    if (selectedIndex === null) {
      setPendingComments(prev => [...prev, comment]);
      return;
    }
    setCurrentShapes(prev => prev.map((s, i) =>
      i === selectedIndex ? { ...s, comments: [...(s.comments || []), comment] } : s
    ));
  }

  // Applied at the moment a new shape is created so comments written while
  // configuring the tool land on it instead of being lost.
  function withPendingComments(shape) {
    if (pendingComments.length === 0) return shape;
    const merged = { ...shape, comments: [...(shape.comments || []), ...pendingComments] };
    setPendingComments([]);
    return merged;
  }

  function handleAddText() {
    const text = noteTextRef.current.trim();
    if (!text) return;
    const textCount = shapes.filter(s => s.type === 'text').length;
    const col = textCount % 3;
    const row = Math.floor(textCount / 3);
    const x = 20 + col * 80;
    const available = 275 - x;
    const singleW = text.length * noteFontSize * 0.58;
    const w = Math.min(available, Math.max(50, singleW));
    setCurrentShapes(prev => [...prev, withPendingComments({
      type: 'text',
      x, y: 40 + row * (noteFontSize + 10),
      w,
      color: drawColor,
      note: text,
      fontFamily: noteFontFamily,
      fontSize: noteFontSize,
      fontWeight: noteBold ? 'bold' : 'normal',
      fontStyle: noteItalic ? 'italic' : 'normal',
      author: reviewer.name, role: reviewer.role, date: TODAY, label: shapeTagRef.current,
    })]);
    noteTextRef.current = '';
    setNoteText('');
  }

  function toSvgPoint(e) {
    const rect = svgRef.current.getBoundingClientRect();
    return { x: ((e.clientX - rect.left) / rect.width) * 280, y: ((e.clientY - rect.top) / rect.height) * 360 };
  }

  function handleSvgMouseMove(e) {
    if (draft || panning) { setHoverIndex(null); return; }
    const p = toSvgPoint(e);
    const rev = [...shapes].reverse();
    const idx = rev.findIndex(s => shapeContainsPoint(s, p));
    setHoverIndex(idx === -1 ? null : shapes.length - 1 - idx);
  }

  function handleSvgDblClick(e) {
    const p = toPoint(e);
    const rev = [...shapes].reverse();
    const idx = rev.findIndex(s => s.type === 'text' && shapeContainsPoint(s, p));
    if (idx === -1) return;
    const shapeIdx = shapes.length - 1 - idx;
    const shape = shapes[shapeIdx];
    const svgRect = svgRef.current.getBoundingClientRect();
    const scaleX = svgRect.width / 280;
    const scaleY = svgRect.height / 360;
    const fs = shape.fontSize || 11;
    setSelectedIndex(shapeIdx);
    setEditingTextIndex(shapeIdx);
    editTextValueRef.current = shape.note || '';
    setEditTextValue(shape.note || '');
    setEditTextPos({
      left: svgRect.left + shape.x * scaleX,
      top: svgRect.top + (shape.y - fs) * scaleY,
      width: (shape.w || 200) * scaleX,
      fontSize: fs * scaleY,
      fontFamily: shape.fontFamily || 'Arial',
      fontWeight: shape.fontWeight || 'normal',
      fontStyle: shape.fontStyle || 'normal',
    });
  }

  function finishTextEdit() {
    if (editingTextIndex === null) return;
    const trimmed = editTextValueRef.current.trim();
    if (trimmed) {
      setCurrentShapes(prev => prev.map((s, i) =>
        i === editingTextIndex ? { ...s, note: trimmed } : s
      ));
    }
    setEditingTextIndex(null);
    setEditTextPos(null);
  }

  function finishPlacingText() {
    const text = placingTextValueRef.current.trim();
    if (text && placingTextPos) {
      const available = 275 - placingTextPos.svgX;
      const singleW = text.length * noteFontSize * 0.58;
      const w = Math.min(available, Math.max(50, singleW));
      setCurrentShapes(prev => [...prev, withPendingComments({
        type: 'text',
        x: placingTextPos.svgX,
        y: placingTextPos.svgY,
        w,
        color: drawColor,
        note: text,
        fontFamily: noteFontFamily,
        fontSize: noteFontSize,
        fontWeight: noteBold ? 'bold' : 'normal',
        fontStyle: noteItalic ? 'italic' : 'normal',
        author: reviewer.name, role: reviewer.role, date: TODAY, label: shapeTagRef.current,
      })]);
    }
    setPlacingTextPos(null);
    placingTextValueRef.current = '';
    setPlacingTextValue('');
  }

  function handleSvgContextMenu(e) {
    e.preventDefault();
    const p = toSvgPoint(e);
    const rev = [...shapes].reverse();
    const idx = rev.findIndex(s => shapeContainsPoint(s, p));
    if (idx === -1) { setContextMenu(null); return; }
    const shapeIdx = shapes.length - 1 - idx;
    setContextMenu({ clientX: e.clientX, clientY: e.clientY, shapeIdx });
  }

  function switchPage(opt) {
    setSelectedIndex(null);
    setDraft(null);
    setActivePage(opt.key === '' ? null : opt);
  }

  function handlePointerDown(e) {
    e.currentTarget.setPointerCapture(e.pointerId);
    if (tool === 'favorites') return;
    if (tool === 'pan') {
      setPanning(true);
      panStartRef.current = { x: e.clientX, y: e.clientY, scrollLeft: containerRef.current.scrollLeft, scrollTop: containerRef.current.scrollTop };
      return;
    }
    const p = toPoint(e);

    // If a shape is selected, check handles (resize) then body (move)
    if (selectedIndex !== null && shapes[selectedIndex]) {
      const sel = shapes[selectedIndex];
      const handle = hitTestHandle(sel, p);
      if (handle) {
        dragStateRef.current = { mode: 'resize', handle: handle.key, startP: p, origShape: { ...sel }, shapeIdx: selectedIndex };
        return;
      }
      if (shapeContainsPoint(sel, p)) {
        dragStateRef.current = { mode: 'move', handle: null, startP: p, origShape: { ...sel }, shapeIdx: selectedIndex };
        return;
      }
    }

    if (tool === 'select') {
      const idx = [...shapes].reverse().findIndex(s => shapeContainsPoint(s, p));
      setSelectedIndex(idx === -1 ? null : shapes.length - 1 - idx);
      return;
    }

    // Left-click on any shape with a drawing tool → select it (don't draw)
    const hitIdx = [...shapes].reverse().findIndex(s => shapeContainsPoint(s, p));
    if (hitIdx !== -1) {
      setSelectedIndex(shapes.length - 1 - hitIdx);
      return;
    }

    // Clicking empty space → deselect and start drawing
    setSelectedIndex(null);
    if (tool === 'icons') {
      setCurrentShapes(prev => [...prev, withPendingComments({ type: 'icon', x: p.x, y: p.y, size: 24, icon: activeIcon, color: drawColor, author: reviewer.name, role: reviewer.role, date: TODAY, label: shapeTagRef.current })]);
      return;
    }
    if (tool === 'text') {
      const rect = svgRef.current.getBoundingClientRect();
      const scaleX = rect.width / 280;
      const scaleY = rect.height / 360;
      const fs = noteFontSize;
      setPlacingTextPos({
        svgX: p.x, svgY: p.y,
        left: rect.left + p.x * scaleX,
        top: rect.top + (p.y - fs) * scaleY,
        width: Math.min(200, 275 - p.x) * scaleX,
        fontSize: fs * scaleY,
        fontFamily: noteFontFamily,
        fontWeight: noteBold ? 'bold' : 'normal',
        fontStyle: noteItalic ? 'italic' : 'normal',
      });
      placingTextValueRef.current = '';
      setPlacingTextValue('');
      return;
    }
    if (tool === 'eraser') {
      const idx = [...shapes].reverse().findIndex(s => shapeContainsPoint(s, p));
      if (idx !== -1) {
        const realIdx = shapes.length - 1 - idx;
        setCurrentShapes(prev => prev.filter((_, i) => i !== realIdx));
      }
      return;
    }
    startRef.current = p;
    const base = { color: drawColor, strokeWidth, author: reviewer.name, role: reviewer.role, date: TODAY, label: shapeTagRef.current };
    if (tool === 'rect')        setDraft({ type: shapeKind, x: p.x, y: p.y, w: 0, h: 0, texture: shapeTexture, ...base });
    else if (tool === 'cloud')  setDraft({ type: 'cloud', x: p.x, y: p.y, w: 0, h: 0, texture: shapeTexture, ...base });
    else if (tool === 'pen')    setDraft({ type: 'pen', points: [p], ...base });
    else if (tool === 'highlighter') setDraft({ type: 'highlighter', points: [p], ...base, strokeWidth: 12 });
    else if (tool === 'area')   setDraft({ type: 'measure-rect', x: p.x, y: p.y, w: 0, h: 0, color: drawColor, area: 0, texture: areaTexture });
    else if (tool === 'distance') setDraft({ type: 'measure-line', x1: p.x, y1: p.y, x2: p.x, y2: p.y, color: drawColor, distance: 0 });
    else setDraft({ type: tool, x1: p.x, y1: p.y, x2: p.x, y2: p.y, ...base });
  }

  function handlePointerMove(e) {
    if (tool === 'pan') {
      if (!panStartRef.current || !containerRef.current) return;
      containerRef.current.scrollLeft = panStartRef.current.scrollLeft - (e.clientX - panStartRef.current.x);
      containerRef.current.scrollTop = panStartRef.current.scrollTop - (e.clientY - panStartRef.current.y);
      return;
    }
    if (dragStateRef.current) {
      const p = toPoint(e);
      const { mode, handle, startP, origShape, shapeIdx } = dragStateRef.current;
      const dx = p.x - startP.x, dy = p.y - startP.y;
      const updated = mode === 'move'
        ? applyMove(origShape, dx, dy)
        : applyResize(origShape, handle, dx, dy, metersPerUnit);
      setCurrentShapes(prev => prev.map((s, i) => i === shapeIdx ? updated : s));
      return;
    }
    if (!draft) return;
    const p = toPoint(e);
    if (draft.type === 'measure-rect') {
      const start = startRef.current;
      const x = Math.min(start.x, p.x), y = Math.min(start.y, p.y);
      const w = Math.abs(p.x - start.x), h = Math.abs(p.y - start.y);
      setDraft({ ...draft, x, y, w, h, area: (w * metersPerUnit) * (h * metersPerUnit) });
    } else if (draft.type === 'measure-line') {
      const distance = Math.hypot(p.x - draft.x1, p.y - draft.y1) * metersPerUnit;
      setDraft({ ...draft, x2: p.x, y2: p.y, distance });
    } else if (BOX_SHAPE_TYPES.includes(draft.type)) {
      const start = startRef.current;
      setDraft({ ...draft, x: Math.min(start.x, p.x), y: Math.min(start.y, p.y), w: Math.abs(p.x - start.x), h: Math.abs(p.y - start.y) });
    } else if (FREEHAND_TYPES.includes(draft.type)) {
      setDraft({ ...draft, points: [...draft.points, p] });
    } else {
      setDraft({ ...draft, x2: p.x, y2: p.y });
    }
  }

  function handlePointerUp() {
    if (tool === 'pan') { setPanning(false); panStartRef.current = null; return; }
    if (dragStateRef.current) { dragStateRef.current = null; return; }
    if (!draft) return;
    const tooSmall =
      (draft.type === 'measure-rect' && draft.w < 3 && draft.h < 3) ||
      (draft.type === 'measure-line' && Math.hypot(draft.x2 - draft.x1, draft.y2 - draft.y1) < 3) ||
      (BOX_SHAPE_TYPES.includes(draft.type) && draft.w < 3 && draft.h < 3) ||
      ((draft.type === 'line' || draft.type === 'arrow') && Math.hypot(draft.x2 - draft.x1, draft.y2 - draft.y1) < 3);
    if (!tooSmall) setCurrentShapes(prev => [...prev, withPendingComments(draft)]);
    setDraft(null);
  }

  function save() {
    if (totalAnnotations === 0) { window.alert('Add at least one annotation before saving.'); return; }
    // Flatten all page shapes, tagging each with its page key
    const allShapes = Object.entries(pageShapes).flatMap(([pageKey, arr]) =>
      arr.map(s => ({ ...s, page: pageKey }))
    );
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    onSave({ author: reviewer.name, role: reviewer.role, color: reviewer.color, date: TODAY, time, note, shapes: allShapes, kind: 'markup' });
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex flex-wrap gap-0.5 rounded-lg border border-slate-200 p-0.5">
          {MARKUP_TOOLS.map(t => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTool(t.key)}
              className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${tool === t.key ? 'bg-[#1B4F89] text-white' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => setCurrentShapes(prev => prev.slice(0, -1))} disabled={shapes.length === 0} className="rounded-lg border border-slate-200 px-2 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40">Undo</button>
        <button type="button" onClick={() => setCurrentShapes(() => [])} disabled={shapes.length === 0} className="rounded-lg border border-slate-200 px-2 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40">Clear</button>
        {!['pan', 'favorites'].includes(tool) && (
          <button
            type="button"
            onClick={addToFavorites}
            title="Save current tool & settings to Favorites"
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-500 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-700 transition-colors"
          >
            ★ Save
          </button>
        )}
      </div>

      {['arrow', 'line', 'rect', 'cloud', 'pen', 'highlighter', 'distance', 'area', 'icons'].includes(tool) && (
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-slate-500">Color:</span>
          <ColorPaletteRow palette={palette} setPalette={setPalette} activeColor={drawColor} onSelect={(c) => { setDrawColor(c); if (selectedIndex !== null) updateSelectedShape({ color: c }); }} />
          <input
            type="text"
            placeholder="Tag..."
            className="w-24 rounded-lg border border-slate-200 px-2 py-1 text-[11px] focus:border-[#1B4F89] focus:outline-none"
            value={shapeTag}
            onChange={e => { shapeTagRef.current = e.target.value; setShapeTag(e.target.value); if (selectedIndex !== null) updateSelectedShape({ label: e.target.value }); }}
            onKeyDown={e => e.stopPropagation()}
          />
          <div className="relative shrink-0">
            <button
              ref={commentBtnRef}
              type="button"
              title={selectedIndex !== null ? 'Comments' : 'Comment — attaches to the next shape you draw'}
              onClick={() => setCommentPanelOpen(v => !v)}
              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${commentPanelOpen ? 'border-[#1B4F89] bg-[#edf7ff] text-[#1B4F89]' : 'border-slate-200 bg-white text-slate-500 hover:border-[#1B4F89] hover:text-[#1B4F89]'}`}
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {(selectedIndex !== null ? selectedShape?.comments?.length : pendingComments.length) > 0
                ? <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#1B4F89] px-1 text-[9px] font-bold text-white">{selectedIndex !== null ? selectedShape.comments.length : pendingComments.length}</span>
                : <span>Comment</span>
              }
            </button>
          </div>
        </div>
      )}

      {tool === 'text' && (
        <div className="flex flex-wrap items-center gap-2">
          <ColorPaletteRow palette={palette} setPalette={setPalette} activeColor={drawColor} onSelect={(c) => { setDrawColor(c); if (selectedIndex !== null) updateSelectedShape({ color: c }); }} />
          <input
            type="text"
            placeholder="Add Tag..."
            className="w-20 rounded-lg border border-slate-200 px-2 py-1.5 text-[11px] focus:border-[#1B4F89] focus:outline-none"
            value={shapeTag}
            onChange={e => { shapeTagRef.current = e.target.value; setShapeTag(e.target.value); if (selectedIndex !== null) updateSelectedShape({ label: e.target.value }); }}
            onKeyDown={e => e.stopPropagation()}
          />
          {/* Text content */}
          <input
            type="text"
            placeholder="Type your note…"
            value={noteText}
            onChange={e => { noteTextRef.current = e.target.value; setNoteText(e.target.value); }}
            onKeyDown={e => { e.stopPropagation(); if (e.key === 'Enter') handleAddText(); }}
            className="min-w-[200px] flex-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] focus:border-[#1B4F89] focus:outline-none"
          />
          {/* Font family */}
          <select
            value={noteFontFamily}
            onChange={e => { setNoteFontFamily(e.target.value); if (selectedIndex !== null) updateSelectedShape({ fontFamily: e.target.value }); }}
            className="rounded-lg border border-slate-200 px-2 py-1.5 text-[11px] text-slate-600 focus:border-[#1B4F89] focus:outline-none"
          >
            {['Arial', 'Georgia', 'Verdana', 'Courier New', 'Times New Roman'].map(f => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
          {/* Font size */}
          <select
            value={noteFontSize}
            onChange={e => { setNoteFontSize(Number(e.target.value)); if (selectedIndex !== null) updateSelectedShape({ fontSize: Number(e.target.value) }); }}
            className="rounded-lg border border-slate-200 px-2 py-1.5 text-[11px] text-slate-600 focus:border-[#1B4F89] focus:outline-none"
          >
            {[7, 8, 9, 10, 11, 12, 14, 16, 18, 20, 24].map(s => (
              <option key={s} value={s}>{s}pt</option>
            ))}
          </select>
          {/* Bold */}
          <button
            type="button"
            title="Bold"
            onClick={() => { const next = !noteBold; setNoteBold(next); if (selectedIndex !== null) updateSelectedShape({ fontWeight: next ? 'bold' : 'normal' }); }}
            className={`h-8 w-8 rounded-lg border text-[13px] font-bold transition-colors ${noteBold ? 'border-[#1B4F89] bg-[#edf7ff] text-[#1B4F89]' : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300'}`}
          >B</button>
          {/* Italic */}
          <button
            type="button"
            title="Italic"
            onClick={() => { const next = !noteItalic; setNoteItalic(next); if (selectedIndex !== null) updateSelectedShape({ fontStyle: next ? 'italic' : 'normal' }); }}
            className={`h-8 w-8 rounded-lg border text-[13px] italic transition-colors ${noteItalic ? 'border-[#1B4F89] bg-[#edf7ff] text-[#1B4F89]' : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300'}`}
          >I</button>
          {/* Add text button */}
          <button
            type="button"
            onClick={handleAddText}
            disabled={!noteText.trim()}
            className="rounded-lg bg-[#1B4F89] px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#163a66] disabled:opacity-40 disabled:cursor-not-allowed"
          >Add Note</button>
          {/* Comment button for text shapes */}
          <div className="relative shrink-0">
            <button
              ref={commentBtnRef}
              type="button"
              title={selectedIndex !== null ? 'Comments' : 'Comment — attaches to the next shape you draw'}
              onClick={() => setCommentPanelOpen(v => !v)}
              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${commentPanelOpen ? 'border-[#1B4F89] bg-[#edf7ff] text-[#1B4F89]' : 'border-slate-200 bg-white text-slate-500 hover:border-[#1B4F89] hover:text-[#1B4F89]'}`}
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {(selectedIndex !== null ? selectedShape?.comments?.length : pendingComments.length) > 0
                ? <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#1B4F89] px-1 text-[9px] font-bold text-white">{selectedIndex !== null ? selectedShape.comments.length : pendingComments.length}</span>
                : <span>Comment</span>
              }
            </button>
          </div>
        </div>
      )}

      {tool === 'icons' && (
        <div className="flex flex-wrap gap-1.5">
          {ICON_OPTIONS.map(ic => (
            <button
              key={ic.key}
              type="button"
              title={ic.label}
              onClick={() => setActiveIcon(ic.key)}
              className={`flex h-8 w-8 items-center justify-center rounded-lg border text-lg transition-colors ${activeIcon === ic.key ? 'border-[#1B4F89] bg-[#edf7ff]' : 'border-slate-200 hover:border-slate-300 bg-white'}`}
            >
              {ic.key}
            </button>
          ))}
          {customIcons.map((dataUrl, i) => (
            <button
              key={`custom-${i}`}
              type="button"
              title="Custom icon"
              onClick={() => setActiveIcon(dataUrl)}
              className={`flex h-8 w-8 items-center justify-center rounded-lg border overflow-hidden transition-colors ${activeIcon === dataUrl ? 'border-[#1B4F89] bg-[#edf7ff]' : 'border-slate-200 hover:border-slate-300 bg-white'}`}
            >
              <img src={dataUrl} alt="custom" className="h-6 w-6 object-contain" />
            </button>
          ))}
          <button
            type="button"
            title="Upload image as icon"
            onClick={() => customIconInputRef.current?.click()}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white text-slate-400 hover:border-[#1B4F89] hover:text-[#1B4F89] transition-colors"
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M8 3v10M3 8h10" />
            </svg>
          </button>
          <input
            ref={customIconInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleCustomIconUpload}
          />
        </div>
      )}

      {tool === 'favorites' && (
        <div className="space-y-2">
          {favorites.length === 0 ? (
            <p className="text-[11px] text-slate-400 py-3">
              No favorites yet. Select a tool, configure color, stroke or icon, then click <span className="font-semibold text-amber-600">★ Save</span> in the toolbar.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {favorites.map(fav => {
                const isIcon = fav.tool === 'icons';
                const isCustomImg = isIcon && fav.activeIcon?.startsWith('data:');
                const toolLabel = MARKUP_TOOLS.find(t => t.key === fav.tool)?.label || fav.tool;
                return (
                  <div
                    key={fav.id}
                    className="group flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 cursor-pointer hover:border-[#1B4F89] hover:bg-[#edf7ff] transition-colors"
                    onClick={() => applyFavorite(fav)}
                    title={`Apply: ${toolLabel}`}
                  >
                    {isCustomImg
                      ? <img src={fav.activeIcon} alt="icon" className="h-5 w-5 object-contain shrink-0" />
                      : isIcon
                        ? <span className="text-base leading-none shrink-0">{fav.activeIcon}</span>
                        : <span className="h-3.5 w-3.5 rounded-full shrink-0 shadow-sm ring-1 ring-white" style={{ background: fav.color }} />
                    }
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-slate-800">{toolLabel}</p>
                      {!isIcon && <p className="text-[10px] text-slate-400">{fav.strokeWidthKey}</p>}
                    </div>
                    <button
                      type="button"
                      title="Remove"
                      onClick={(e) => { e.stopPropagation(); removeFavorite(fav.id); }}
                      className="ml-1 hidden group-hover:flex h-4 w-4 items-center justify-center rounded-full text-slate-300 hover:bg-red-100 hover:text-red-400 text-[10px] leading-none transition-colors"
                    >
                      ✕
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        {['arrow', 'line', 'rect', 'cloud', 'pen'].includes(tool) && (
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-500">Stroke:</span>
            <div className="flex gap-0.5 rounded-lg border border-slate-200 p-0.5">
              {STROKE_WIDTHS.map(s => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setStrokeWidthKey(s.key)}
                  className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${strokeWidthKey === s.key ? 'bg-[#1B4F89] text-white' : 'text-slate-500 hover:bg-slate-50'}`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {tool === 'rect' && (
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-500">Shape type:</span>
            <div className="flex gap-0.5 rounded-lg border border-slate-200 p-0.5">
              {SHAPE_KINDS.map(s => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setShapeKind(s.key)}
                  className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${shapeKind === s.key ? 'bg-[#1B4F89] text-white' : 'text-slate-500 hover:bg-slate-50'}`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {['rect', 'cloud'].includes(tool) && (
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-500">Texture:</span>
            <div className="flex gap-1">
              {TEXTURE_OPTIONS.map(t => (
                <TextureSwatch key={t.key} texture={t.key} color={drawColor} active={shapeTexture === t.key} onClick={() => setShapeTexture(t.key)} />
              ))}
            </div>
          </div>
        )}

        {tool === 'area' && (
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-slate-500">Texture:</span>
            <div className="flex gap-1">
              {TEXTURE_OPTIONS.map(t => (
                <TextureSwatch key={t.key} texture={t.key} color={drawColor} active={areaTexture === t.key} onClick={() => setAreaTexture(t.key)} />
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Page selector strip — only shown when the revision has multi-page files */}
      {pageOptions.length > 1 && (() => {
        const q = pageSearch.trim().toLowerCase();
        const visiblePages = q
          ? pageOptions.filter(o =>
              (o.label || '').toLowerCase().includes(q) ||
              (o.title || '').toLowerCase().includes(q) ||
              (o.key || '').toLowerCase().includes(q)
            )
          : pageOptions;
        return (
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-2 space-y-1.5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[11px] font-semibold text-slate-500 shrink-0">
                Select page to annotate
              </p>
              <div className="flex items-center gap-2 ml-auto">
                <div className="relative w-[220px]">
                  <svg viewBox="0 0 24 24" className="absolute left-2 top-1/2 -translate-y-1/2 h-3 w-3 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="7" /><path d="m21 21-4.35-4.35" strokeLinecap="round" />
                  </svg>
                  <input
                    type="text"
                    value={pageSearch}
                    onChange={e => setPageSearch(e.target.value)}
                    onKeyDown={e => e.stopPropagation()}
                    placeholder="Search pages…"
                    className="w-full rounded-lg border border-slate-200 bg-white py-1 pl-6 pr-6 text-[11px] text-slate-800 outline-none focus:border-[#1B4F89] focus:ring-1 focus:ring-[#1B4F89]/20"
                  />
                  {pageSearch && (
                    <button
                      type="button"
                      onClick={() => setPageSearch('')}
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
                      </svg>
                    </button>
                  )}
                </div>
                <select
                  value={currentKey}
                  onChange={e => {
                    const opt = pageOptions.find(o => o.key === e.target.value);
                    if (opt) switchPage(opt);
                  }}
                  title="Jump to page"
                  className="shrink-0 max-w-[130px] rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-[#1B4F89] outline-none focus:border-[#1B4F89] focus:ring-1 focus:ring-[#1B4F89]/20"
                >
                  {pageOptions.map(opt => (
                    <option key={opt.key} value={opt.key}>{opt.key === '' ? 'Schematic' : opt.label}{pagesWithExisting.has(opt.key) ? ' ●' : ''}</option>
                  ))}
                </select>
                {q && (
                  <span className="shrink-0 text-[10px] text-slate-400">
                    {visiblePages.length} / {pageOptions.length}
                  </span>
                )}
              </div>
            </div>
            {visiblePages.length === 0 ? (
              <p className="py-3 text-center text-[11px] text-slate-400">No pages match "{pageSearch}"</p>
            ) : (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {visiblePages.map(opt => {
                  const isActive = opt.key === currentKey;
                  const count = (pageShapes[opt.key] || []).length;
                  const hasExisting = pagesWithExisting.has(opt.key);
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => switchPage(opt)}
                      title={hasExisting ? 'Has existing markings' : undefined}
                      className={`shrink-0 flex flex-col rounded-xl border-2 overflow-hidden transition-colors text-left ${isActive ? 'border-[#1B4F89]' : 'border-slate-200 hover:border-slate-300 bg-white'}`}
                      style={{ width: 90 }}
                    >
                      {opt.sheet ? (
                        <SheetPreviewSVG sheet={opt.sheet} title={opt.title} fileName={opt.fileName} />
                      ) : (
                        <DocumentPreviewSVG plan={plan} revision={revision} meters={meters} />
                      )}
                      <div className={`px-1.5 py-1 border-t ${isActive ? 'bg-[#1B4F89]' : 'bg-white border-slate-100'}`}>
                        <div className="flex items-center justify-between gap-1">
                          <p className={`text-[9px] font-mono font-bold truncate ${isActive ? 'text-white' : 'text-[#1B4F89]'}`}>
                            {opt.key === '' ? 'Schematic' : opt.label}
                            {hasExisting && <span className={isActive ? 'text-white' : 'text-[#1B4F89]'}> ●</span>}
                          </p>
                          {count > 0 && (
                            <span className={`shrink-0 rounded-full px-1 text-[8px] font-bold ${isActive ? 'bg-white/20 text-white' : 'bg-[#1B4F89] text-white'}`}>{count}</span>
                          )}
                        </div>
                        <p className={`text-[8px] truncate leading-tight ${isActive ? 'text-blue-200' : 'text-slate-400'}`}>{opt.title}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );
      })()}

      <div className="relative" style={{ width: boxWidth, maxWidth: '100%' }}>
        <div className="absolute top-1.5 right-1.5 z-10 flex items-center gap-0.5 rounded-lg border border-slate-200 bg-white/95 p-0.5 shadow-sm">
          <button type="button" onClick={zoomOut} disabled={scale <= 1} className="h-6 w-6 rounded-md text-sm font-bold text-slate-600 hover:bg-slate-100 disabled:opacity-30">−</button>
          <span className="px-1 text-[10px] text-slate-500 tabular-nums">{Math.round(scale * 100)}%</span>
          <button type="button" onClick={zoomIn} disabled={scale >= 3} className="h-6 w-6 rounded-md text-sm font-bold text-slate-600 hover:bg-slate-100 disabled:opacity-30">+</button>
          <button type="button" onClick={resetZoom} disabled={scale === 1} className="rounded-md px-1.5 text-[10px] font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-30">Reset</button>
        </div>
        {activePage && (
          <div className="absolute top-1.5 left-1.5 z-10 flex items-center gap-1 rounded-lg bg-[#1B4F89]/90 px-2 py-1 shadow-sm">
            <span className="text-[10px] font-mono font-bold text-white">{activePage.sheet}</span>
            <span className="text-[10px] text-blue-200">·</span>
            <span className="text-[10px] text-blue-100 max-w-[120px] truncate">{activePage.title}</span>
          </div>
        )}
        <div className="grid" style={{ gridTemplateColumns: '1fr 12px', gridTemplateRows: `${boxHeight}px 12px` }}>
          <div ref={containerRef} className="overflow-auto rounded-tl-lg border border-b-0 border-r-0 border-slate-200">
            <div className="relative" style={{ width: `${scale * 100}%` }}>
              {activePage ? (
                <SheetPreviewSVG sheet={activePage.sheet} title={activePage.title} fileName={activePage.fileName} />
              ) : (
                <DocumentPreviewSVG plan={plan} revision={revision} meters={meters} />
              )}
              {existingShapesOnPage.length > 0 && (
                <AnnotationLayer shapes={existingShapesOnPage} interactive={false} />
              )}
              <AnnotationLayer
                shapes={shapes}
                draft={draft}
                interactive
                cursorClass={
                  tool === 'pan' ? (panning ? 'cursor-grabbing' : 'cursor-grab')
                  : dragStateRef.current ? (dragStateRef.current.mode === 'move' ? 'cursor-move' : 'cursor-grabbing')
                  : 'cursor-crosshair'
                }
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onSvgMouseMove={handleSvgMouseMove}
                onSvgContextMenu={handleSvgContextMenu}
                onDblClick={handleSvgDblClick}
                svgRef={svgRef}
                selectedIndex={selectedIndex}
                hoverIndex={hoverIndex}
                onCommentClick={() => setCommentPanelOpen(v => !v)}
                commentPanelOpen={commentPanelOpen}
                selectedCommentCount={selectedShape?.comments?.length || 0}
                onViewShapeComments={viewShapeComments}
              />
            </div>
          </div>
          <ResizeHandle direction="x" onPointerDown={resize(true, false)} />
          <ResizeHandle direction="y" onPointerDown={resize(false, true)} />
          <ResizeHandle direction="corner" onPointerDown={resize(true, true)} />
        </div>
      </div>

      <p className="text-[11px] text-slate-400">Select the <strong>Pan</strong> tool to drag around when zoomed in. Drag the edges to resize.</p>

      {measureShapes.length > 0 && (
        <MeasureInfoPanel
          plan={plan}
          revision={revision}
          shapes={measureShapes}
          metersPerUnit={metersPerUnit}
          setMetersPerUnit={setMetersPerUnit}
          displayUnit={displayUnit}
          setDisplayUnit={setDisplayUnit}
        />
      )}

      {totalAnnotations > 0 && (
        <div className="rounded-lg border border-slate-200 bg-white p-2">
          <p className="mb-1.5 text-[11px] font-semibold text-slate-500">
            Annotation history (this session)
            {pageOptions.length > 1 && <span className="ml-1 font-normal text-slate-400">— {totalAnnotations} total across {Object.values(pageShapes).filter(a => a.length > 0).length} page{Object.values(pageShapes).filter(a => a.length > 0).length !== 1 ? 's' : ''}</span>}
          </p>
          <div className="max-h-32 space-y-1 overflow-auto">
            {shapes.map((s, i) => (
              <div key={i} className="flex items-center gap-2 rounded-md px-1.5 py-1 text-[11px] hover:bg-slate-50 group">
                {s.type === 'icon'
                  ? s.icon?.startsWith('data:')
                    ? <img src={s.icon} alt="icon" className="shrink-0 h-4 w-4 object-contain" />
                    : <span className="shrink-0 text-sm leading-none">{s.icon}</span>
                  : <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: s.color }} />
                }
                <span className="shrink-0 font-semibold text-slate-700">{SHAPE_TYPE_LABELS[s.type] || s.type}</span>
                <span className="flex-1 truncate text-slate-600">{s.label || '—'}</span>
                {s.comments?.length > 0 && (
                  <button
                    type="button"
                    title="View comments"
                    onClick={() => viewShapeComments(i)}
                    className="shrink-0 flex items-center gap-0.5 rounded-full bg-[#edf7ff] border border-[#d7ebfb] px-1.5 py-0.5 text-[9px] font-bold text-[#1B4F89] hover:bg-[#dcefff] transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {s.comments.length}
                  </button>
                )}
                <span className="shrink-0 text-slate-400">
                  {s.lastEditedBy ? `edited by ${s.lastEditedBy} · ${s.lastEditedAt}` : `${s.author || reviewer.name} · ${s.date || TODAY}`}
                </span>
                <button
                  type="button"
                  title="Delete"
                  onClick={() => setCurrentShapes(prev => prev.filter((_, j) => j !== i))}
                  className="shrink-0 opacity-0 group-hover:opacity-100 flex h-4 w-4 items-center justify-center rounded text-slate-400 hover:bg-red-50 hover:text-red-500 transition-opacity"
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6M14 11v6" /><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {editingTextIndex !== null && editTextPos && (
        <textarea
          ref={editInputRef}
          className="fixed z-[9998] rounded border border-[#1B4F89] bg-white/95 p-0.5 shadow-lg outline-none resize-none leading-tight"
          style={{
            left: editTextPos.left,
            top: editTextPos.top,
            width: editTextPos.width + 8,
            fontSize: editTextPos.fontSize,
            fontFamily: editTextPos.fontFamily,
            fontWeight: editTextPos.fontWeight,
            fontStyle: editTextPos.fontStyle,
            lineHeight: 1.3,
            minHeight: editTextPos.fontSize * 1.4,
            color: shapes[editingTextIndex]?.color || '#1B4F89',
          }}
          value={editTextValue}
          onChange={e => { editTextValueRef.current = e.target.value; setEditTextValue(e.target.value); }}
          onBlur={finishTextEdit}
          onKeyDown={e => {
            e.stopPropagation();
            if (e.key === 'Escape') { setEditingTextIndex(null); setEditTextPos(null); }
            if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); editInputRef.current?.blur(); }
          }}
          autoFocus
        />
      )}

      {placingTextPos && (
        <textarea
          ref={placingTextInputRef}
          className="fixed z-[9998] rounded border border-[#1B4F89] bg-white/95 p-0.5 shadow-lg outline-none resize-none leading-tight"
          style={{
            left: placingTextPos.left,
            top: placingTextPos.top,
            width: placingTextPos.width + 8,
            fontSize: placingTextPos.fontSize,
            fontFamily: placingTextPos.fontFamily,
            fontWeight: placingTextPos.fontWeight,
            fontStyle: placingTextPos.fontStyle,
            lineHeight: 1.3,
            minHeight: placingTextPos.fontSize * 1.4,
            color: drawColor,
          }}
          value={placingTextValue}
          placeholder="Add Note"
          onChange={e => { placingTextValueRef.current = e.target.value; setPlacingTextValue(e.target.value); }}
          onBlur={finishPlacingText}
          onKeyDown={e => {
            e.stopPropagation();
            if (e.key === 'Escape') { setPlacingTextPos(null); placingTextValueRef.current = ''; setPlacingTextValue(''); }
            if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); placingTextInputRef.current?.blur(); }
          }}
        />
      )}

      {contextMenu && (
        <div
          className="fixed z-[9999] min-w-[140px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
          style={{ top: contextMenu.clientY, left: contextMenu.clientX }}
          onMouseLeave={() => setContextMenu(null)}
        >
          <button
            type="button"
            onClick={() => {
              setCurrentShapes(prev => prev.filter((_, i) => i !== contextMenu.shapeIdx));
              setContextMenu(null);
              setHoverIndex(null);
            }}
            className="flex w-full items-center gap-2 px-3 py-2 text-left text-[12px] text-red-600 hover:bg-red-50"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6M14 11v6" />
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
            Delete
          </button>
        </div>
      )}


      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Summary of these annotations (optional)…"
        rows={2}
        className="w-full rounded-lg border border-slate-200 px-2 py-1.5 text-xs"
      />

      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
        <button type="button" onClick={save} className="rounded-lg bg-[#1B4F89] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#163a66]">
          {editingLayer
            ? `Save changes to ${revision.displayVersion || revision.version} (${editingLayer.letter})`
            : `Save as ${revision.displayVersion || revision.version} (${nextLetter})`}
          {totalAnnotations > 0 && pageOptions.length > 1 && <span className="ml-1 opacity-75">· {totalAnnotations} annotations</span>}
        </button>
      </div>

      {/* Comment panel — rendered fixed so it's never clipped by overflow containers */}
      {commentPanelOpen && selectedIndex !== null && selectedShape && (() => {
        if (!svgRef.current) return null;
        const svgRect = svgRef.current.getBoundingClientRect();
        const selBounds = shapeBounds(selectedShape, 4);
        const btnW = 24;
        const btnSvgX = Math.min(selBounds.x + selBounds.w - btnW + 4, 280 - btnW - 1);
        const btnSvgY = Math.max(1, selBounds.y - 13 - 2);
        const scaleX = svgRect.width / 280;
        const scaleY = svgRect.height / 360;
        const btnScreenX = svgRect.left + btnSvgX * scaleX;
        const btnScreenY = svgRect.top + btnSvgY * scaleY;
        const panelW = 320;
        const gap = 6;
        const spaceRight = window.innerWidth - (btnScreenX + btnW * scaleX + gap);
        const left = spaceRight >= panelW
          ? btnScreenX + btnW * scaleX + gap
          : btnScreenX - panelW - gap;
        return (
          <div style={{ position: 'fixed', top: Math.max(8, btnScreenY), left: Math.max(8, left), zIndex: 9999 }}>
            <ShapeCommentPanel
              shape={selectedShape}
              onAddComment={addShapeComment}
              onClose={() => setCommentPanelOpen(false)}
            />
          </div>
        );
      })()}

      {/* Draft comments: no shape exists yet, so anchor the panel to the
          Comment button instead of a shape's bounds. */}
      {commentPanelOpen && selectedIndex === null && commentBtnRef.current && (() => {
        const btnRect = commentBtnRef.current.getBoundingClientRect();
        const panelW = 320;
        const gap = 6;
        const spaceRight = window.innerWidth - (btnRect.right + gap);
        const left = spaceRight >= panelW ? btnRect.right + gap : btnRect.left - panelW - gap;
        return (
          <div style={{ position: 'fixed', top: Math.max(8, btnRect.top), left: Math.max(8, left), zIndex: 9999 }}>
            <ShapeCommentPanel
              shape={{ comments: pendingComments }}
              onAddComment={addShapeComment}
              onClose={() => setCommentPanelOpen(false)}
            />
          </div>
        );
      })()}
    </div>
  );
}

function MeasureInfoPanel({ plan, revision, shapes, metersPerUnit, setMetersPerUnit, displayUnit, setDisplayUnit }) {
  const permit = plan.permits?.find(p => p.id === revision.permitId);
  const statusStyle = REVISION_STATUS_STYLES[revision.status] || REVISION_STATUS_STYLES.Draft;
  const totalDistanceM = shapes.filter(s => s.type === 'measure-line').reduce((sum, s) => sum + s.distance, 0);
  const totalAreaM = shapes.filter(s => s.type === 'measure-rect').reduce((sum, s) => sum + s.area, 0);
  const len = (m) => convertLength(m, displayUnit, metersPerUnit).toFixed(2);
  const area = (m2) => convertArea(m2, displayUnit, metersPerUnit).toFixed(2);

  return (
    <div className="min-w-[230px] flex-1 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
      <div>
        <p className="text-xs font-semibold text-[#1B4F89]">{plan.name}</p>
        {permit && <p className="mt-0.5 text-[11px] text-slate-500">{permit.id} · {permit.name} ({permit.department})</p>}
        <div className="mt-1.5 flex items-center gap-1.5">
          <span className="text-[11px] font-semibold text-slate-700">{revision.displayVersion || revision.version}</span>
          <span className="rounded-full px-1.5 py-0.5 text-[10px] font-bold" style={{ background: statusStyle.bg, color: statusStyle.text }}>{revision.status}</span>
        </div>
        <p className="text-[11px] text-slate-400">{revision.author} · {revision.date}</p>
      </div>

      <div className="border-t border-slate-200 pt-2 space-y-1.5">
        <p className="text-[11px] font-semibold text-slate-500">Scale</p>
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] text-slate-500">1 sheet unit =</span>
          <input
            type="number"
            min="0.01"
            step="0.01"
            value={metersPerUnit}
            onChange={(e) => { const v = Number(e.target.value); if (v > 0) setMetersPerUnit(v); }}
            className="w-16 rounded-lg border border-slate-200 px-1.5 py-1 text-[11px]"
          />
          <span className="text-[11px] text-slate-500">m</span>
        </div>
        <p className="text-[10px] text-slate-400">New measurements use this scale. Existing ones keep the scale they were drawn at.</p>
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] text-slate-500">Show as</span>
          <select value={displayUnit} onChange={(e) => setDisplayUnit(e.target.value)} className="rounded-lg border border-slate-200 px-1.5 py-1 text-[11px] flex-1">
            {UNIT_OPTIONS.map(u => <option key={u.key} value={u.key}>{u.label}</option>)}
          </select>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-2">
        <p className="mb-1 text-[11px] font-semibold text-slate-500">Measurements ({shapes.length})</p>
        {shapes.length === 0 ? (
          <p className="text-[11px] text-slate-400">No measurements yet — use Distance or Area to start.</p>
        ) : (
          <div className="max-h-40 space-y-1 overflow-auto">
            {shapes.map((s, i) => (
              <div key={i} className="flex items-center gap-1.5 text-[11px]">
                <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: s.color }} />
                <span className="shrink-0 font-semibold text-slate-700">{s.type === 'measure-rect' ? 'Area' : 'Distance'}</span>
                <span className="flex-1 truncate text-slate-500">{s.label || '—'}</span>
                <span className="shrink-0 font-semibold text-slate-700">
                  {s.type === 'measure-rect' ? `${area(s.area)}${AREA_UNIT_SUFFIX[displayUnit]}` : `${len(s.distance)}${UNIT_SUFFIX[displayUnit]}`}
                </span>
              </div>
            ))}
          </div>
        )}
        {shapes.length > 0 && (
          <div className="mt-2 space-y-0.5 border-t border-slate-200 pt-2 text-[11px] text-slate-600">
            {totalDistanceM > 0 && <p>Total distance: <span className="font-semibold">{len(totalDistanceM)}{UNIT_SUFFIX[displayUnit]}</span></p>}
            {totalAreaM > 0 && <p>Total area: <span className="font-semibold">{area(totalAreaM)}{AREA_UNIT_SUFFIX[displayUnit]}</span></p>}
          </div>
        )}
      </div>
    </div>
  );
}

function LayersPanel({ revision, layers, visible, onToggle, onToggleAll, onAddClick }) {
  const allKeys = layers.map(l => `${revision.version}:${l.letter}`);
  const allVisible = allKeys.length > 0 && allKeys.every(k => visible.includes(k));
  const noneVisible = allKeys.every(k => !visible.includes(k));
  return (
    <div className="mt-2">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold text-slate-500">Markup & measurement layers on {revision.displayVersion || revision.version}</p>
        {onAddClick && <button type="button" onClick={onAddClick} className="text-[11px] font-semibold text-[#1B4F89] hover:underline">+ Add markup</button>}
      </div>
      {layers.length === 0 ? (
        <p className="text-[11px] text-slate-400 mt-1">No annotations yet.</p>
      ) : (
        <div className="mt-1 space-y-1">
          {layers.length > 0 && onToggleAll && (
            <button
              type="button"
              onClick={() => onToggleAll(allKeys, !allVisible)}
              className="text-[11px] font-semibold text-[#1B4F89] hover:underline"
            >
              {allVisible ? 'Deselect all' : 'Select all'}
            </button>
          )}
          {layers.map(l => {
            const key = `${revision.version}:${l.letter}`; // raw version — must match the storage key used elsewhere
            return (
              <label key={key} className="flex items-center gap-2 text-[11px] text-slate-600 cursor-pointer">
                <input type="checkbox" checked={visible.includes(key)} onChange={() => onToggle(key)} />
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: l.color }} />
                <span className="font-semibold">{revision.displayVersion || revision.version} ({l.letter})</span>
                {l.kind === 'measurement' && <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">measure</span>}
                {l.kind === 'merge' && <span className="rounded-full bg-[#edf7ff] px-1.5 py-0.5 text-[10px] font-semibold text-[#1B4F89]">merged</span>}
                <span className="text-slate-400">{l.author} · {l.date}</span>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
}

function hashStr(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

// Until real files are wired to a backend renderer (pdf.js / preview service),
// this generates a deterministic schematic preview per version so the compare
// UI, diffing, and attribution flow can be demonstrated end-to-end.
function setbackMetersForStep(planId, stepIndex) {
  const base = 2 + (hashStr(planId) % 3);
  return base + stepIndex;
}

const REVISION_STAMP_STYLES = {
  Approved: { stroke: '#16a34a', text: 'APPROVED' },
  Rejected: { stroke: '#dc2626', text: 'REJECTED' },
  Pending:  { stroke: '#ca8a04', text: 'PENDING' },
  Draft:    { stroke: '#64748b', text: 'DRAFT' },
};

function DocumentPreviewSVG({ plan, revision, meters, prevMeters, labelDy = 0 }) {
  const px = (m) => 252 - m * 14;
  const lineX = px(meters);
  const prevLineX = prevMeters != null ? px(prevMeters) : null;
  const stamp = REVISION_STAMP_STYLES[revision.status] || REVISION_STAMP_STYLES.Draft;
  const hasDiff = prevLineX != null && prevLineX !== lineX;
  const dimY = 278;
  const permit = plan.permits?.find(p => p.id === revision.permitId);
  const displayVersion = revision.displayVersion || revision.version;
  const subtitle = permit
    ? `${permit.id} · ${permit.name} · ${displayVersion} · ${revision.date}`
    : `SITE PLAN · SHEET SP-${displayVersion.replace('v', '')} · ${displayVersion} · ${revision.date}`;

  return (
    <svg viewBox="0 0 280 360" className="w-full h-auto rounded-lg border border-slate-300 bg-white">
      <defs>
        <pattern id="bp-grid" patternUnits="userSpaceOnUse" width="10" height="10">
          <path d="M10 0H0V10" fill="none" stroke="#f1f5f9" strokeWidth="1" />
        </pattern>
        <pattern id="bp-hatch" patternUnits="userSpaceOnUse" width="5" height="5" patternTransform="rotate(45)">
          <rect width="5" height="5" fill="#eef5fb" />
          <line x1="0" y1="0" x2="0" y2="5" stroke="#bcd4ea" strokeWidth="1" />
        </pattern>
      </defs>

      <rect x="0" y="0" width="280" height="360" fill="url(#bp-grid)" />
      <rect x="1.5" y="1.5" width="277" height="357" fill="none" stroke="#94a3b8" strokeWidth="1.5" />
      <rect x="5" y="5" width="270" height="350" fill="none" stroke="#cbd5e1" strokeWidth="0.75" />

      {/* title block */}
      <text x="12" y="16" fontSize="7.5" fontWeight="600" fill="#1B4F89">{plan.name}</text>
      <text x="12" y="27" fontSize="6.5" fill="#64748b">{subtitle}</text>

      {/* north arrow */}
      <g transform="translate(254, 20)">
        <polygon points="0,-10 4,4 0,1 -4,4" fill="#334155" />
        <text x="0" y="15" fontSize="7" fontWeight="bold" textAnchor="middle" fill="#334155">N</text>
      </g>

      {/* property boundary */}
      <rect x="30" y="44" width="222" height="220" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 2" />
      <text x="32" y="40" fontSize="6.5" fill="#94a3b8">PROPERTY LINE</text>

      {/* building footprint */}
      <rect x="46" y="64" width="194" height="180" fill="url(#bp-hatch)" stroke="#1B4F89" strokeWidth="1.6" />
      <line x1="46" y1="118" x2="240" y2="118" stroke="#1B4F89" strokeWidth="0.75" />
      <line x1="46" y1="172" x2="240" y2="172" stroke="#1B4F89" strokeWidth="0.75" />
      <line x1="143" y1="64" x2="143" y2="244" stroke="#1B4F89" strokeWidth="0.75" />
      <text x="58" y="94" fontSize="7" fill="#1B4F89">LOBBY</text>
      <text x="158" y="94" fontSize="7" fill="#1B4F89">RETAIL</text>
      <text x="58" y="148" fontSize="7" fill="#1B4F89">CORE</text>
      <text x="158" y="148" fontSize="7" fill="#1B4F89">UNITS A</text>
      <text x="58" y="212" fontSize="7" fill="#1B4F89">UNITS B</text>
      <text x="158" y="212" fontSize="7" fill="#1B4F89">UNITS C</text>

      {hasDiff && (
        <rect
          x={Math.min(lineX, prevLineX)} y="64"
          width={Math.abs(lineX - prevLineX)} height="180"
          fill="#ef4444" opacity="0.18"
        />
      )}
      {hasDiff && (
        <line x1={prevLineX} y1="64" x2={prevLineX} y2={dimY + 6} stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 3" />
      )}

      {/* setback dimension (architectural style: extension lines + arrowheads) */}
      <line x1={lineX} y1="64" x2={lineX} y2={dimY + 6} stroke="#1B4F89" strokeWidth="1.6" strokeDasharray="5 3" />
      <line x1={lineX} y1={dimY} x2="252" y2={dimY} stroke="#334155" strokeWidth="1" />
      <line x1={lineX} y1={dimY - 6} x2={lineX} y2={dimY + 6} stroke="#334155" strokeWidth="1" />
      <line x1="252" y1={dimY - 6} x2="252" y2={dimY + 6} stroke="#334155" strokeWidth="1" />
      <polygon points={`${lineX},${dimY} ${lineX + 6},${dimY - 3} ${lineX + 6},${dimY + 3}`} fill="#334155" />
      <polygon points={`252,${dimY} ${252 - 6},${dimY - 3} ${252 - 6},${dimY + 3}`} fill="#334155" />
      <text x={(lineX + 252) / 2} y={dimY + 18 + labelDy} fontSize="8" fontWeight="bold" fill="#1B4F89" textAnchor="middle">{meters}m setback</text>
      {hasDiff && <text x={(lineX + 252) / 2} y={dimY + 30} fontSize="7" fill="#dc2626" textAnchor="middle">changed from {prevMeters}m</text>}

      {/* parking */}
      <text x="33" y="270" fontSize="6" fill="#94a3b8">PARKING</text>
      {[0, 1, 2, 3, 4].map(i => (
        <rect key={i} x={33 + i * 19} y="274" width="15" height="26" fill="none" stroke="#94a3b8" strokeWidth="0.75" />
      ))}

      {/* landscaping */}
      <text x="190" y="306" fontSize="6" fill="#94a3b8">LANDSCAPING</text>
      {[0, 1, 2].map(i => (
        <g key={i} transform={`translate(${195 + i * 16}, 316)`}>
          <circle r="5" fill="#bbf7d0" stroke="#16a34a" strokeWidth="0.75" />
          <line x1="-3" y1="0" x2="3" y2="0" stroke="#16a34a" strokeWidth="0.75" />
          <line x1="0" y1="-3" x2="0" y2="3" stroke="#16a34a" strokeWidth="0.75" />
        </g>
      ))}

      {/* scale bar */}
      <g transform="translate(14, 318)">
        <line x1="0" y1="0" x2="40" y2="0" stroke="#334155" strokeWidth="1.5" />
        <line x1="0" y1="-3" x2="0" y2="3" stroke="#334155" strokeWidth="1" />
        <line x1="40" y1="-3" x2="40" y2="3" stroke="#334155" strokeWidth="1" />
        <text x="20" y="11" fontSize="6" textAnchor="middle" fill="#334155">0 — 10m · SCALE 1:200</text>
      </g>

      {/* status stamp */}
      <g transform="translate(150, 230) rotate(-12)">
        <rect x="-2" y="-12" width="74" height="18" fill="none" stroke={stamp.stroke} strokeWidth="1.5" rx="3" />
        <text x="35" y="1" fontSize="9" fontWeight="bold" fill={stamp.stroke} textAnchor="middle">{stamp.text}</text>
      </g>
    </svg>
  );
}

function CompareSlider({ plan, revA, revB, metersA, metersB, shapesA, shapesB, bgA, bgB }) {
  const [pct, setPct] = useState(50);
  return (
    <div>
      <ZoomPanViewer>
        <div className="relative">
          <div className="absolute inset-0">
            {bgA || <DocumentPreviewSVG plan={plan} revision={revA} meters={metersA} labelDy={14} />}
            <AnnotationLayer shapes={shapesA} interactive={false} />
          </div>
          <div className="relative overflow-hidden" style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}>
            {bgB || <DocumentPreviewSVG plan={plan} revision={revB} meters={metersB} labelDy={-14} />}
            <AnnotationLayer shapes={shapesB} interactive={false} />
          </div>
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-[#1B4F89] pointer-events-none"
            style={{ left: `${pct}%` }}
          />
        </div>
      </ZoomPanViewer>
      <input
        type="range"
        min="0"
        max="100"
        value={pct}
        onChange={(e) => setPct(Number(e.target.value))}
        className="mt-2 w-full max-w-[390px] accent-[#1B4F89]"
      />
      <div className="flex justify-between text-[10px] text-slate-400 max-w-[390px]">
        <span>{revB.displayVersion} (left)</span>
        <span>{revA.displayVersion} (right)</span>
      </div>
    </div>
  );
}

// Internal/Collaborators-only discussion thread for one history row. This
// component (and the column around it) is simply never rendered for other
// roles — the comments never reach the DOM, not just hidden via CSS.
const COMMENT_PREVIEW_LIMIT = 70;

function CommentModal({ comment, onClose }) {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 9999, background: 'rgba(15,23,42,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden" style={{ maxHeight: '80vh' }}>
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-slate-100">
          <div>
            <p className="text-sm font-semibold text-slate-800">{comment.author}</p>
            <p className="text-[11px] text-slate-400">{comment.date} · {comment.time}</p>
          </div>
          <button type="button" onClick={onClose} className="shrink-0 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600">
            <XIcon className="h-4 w-4" />
          </button>
        </div>
        <div className="px-5 py-4 overflow-y-auto">
          <p className="text-sm text-slate-700 whitespace-pre-wrap break-words [overflow-wrap:anywhere]">{comment.text}</p>
        </div>
      </div>
    </div>
  );
}

function InternalNotesCell({ comments, onAdd }) {
  const [draft, setDraft] = useState('');
  const [openComment, setOpenComment] = useState(null);
  function submit() {
    const text = draft.trim();
    if (!text) return;
    onAdd(text);
    setDraft('');
  }
  return (
    <div className="min-w-[180px] max-w-[220px] space-y-1">
      {openComment && <CommentModal comment={openComment} onClose={() => setOpenComment(null)} />}
      {comments.length > 0 && (
        <div className="space-y-1 mb-1">
          {comments.map((c, i) => {
            const isLong = c.text.length > COMMENT_PREVIEW_LIMIT;
            return (
              <p key={i} className="rounded bg-amber-50 border border-amber-100 px-1.5 py-1 text-[10px] text-amber-800 whitespace-pre-wrap break-words [overflow-wrap:anywhere]">
                <span className="font-semibold">{c.author}</span> <span className="text-amber-600">· {c.date} {c.time}</span><br />
                {isLong ? `${c.text.slice(0, COMMENT_PREVIEW_LIMIT)}… ` : c.text}
                {isLong && (
                  <button
                    type="button"
                    onClick={() => setOpenComment(c)}
                    title="View full comment"
                    className="inline-flex items-center align-middle text-amber-700 hover:text-amber-900"
                  >
                    <ExpandMessageIcon className="h-3 w-3" />
                  </button>
                )}
              </p>
            );
          })}
        </div>
      )}
      <div className="flex items-center gap-1">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') submit(); }}
          placeholder="Add internal comment…"
          className="w-full rounded border border-slate-200 px-1.5 py-1 text-[10px]"
        />
        <button type="button" onClick={submit} className="shrink-0 rounded bg-[#1B4F89] px-1.5 py-1 text-[10px] font-semibold text-white hover:bg-[#163a66]">Add</button>
      </div>
    </div>
  );
}

function ChangeHistoryTable({ entries, canSeeInternalNotes, comments, onAddComment }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-100">
      <table className="w-full text-left text-[11px]">
        <thead>
          <tr className="bg-slate-50 text-slate-500">
            <th className="px-3 py-2 font-semibold">Version</th>
            <th className="px-3 py-2 font-semibold">Session</th>
            <th className="px-3 py-2 font-semibold">User</th>
            <th className="px-3 py-2 font-semibold">Change</th>
            <th className="px-3 py-2 font-semibold whitespace-nowrap">Date & Time</th>
            <th className="px-3 py-2 font-semibold">Page</th>
            <th className="px-3 py-2 font-semibold">Comment</th>
            {canSeeInternalNotes && <th className="px-3 py-2 font-semibold">Internal notes</th>}
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, i) => (
            <tr key={i} className={`border-t border-slate-100 ${entry.retracted ? 'opacity-60' : ''}`}>
              <td className="px-3 py-2 font-semibold whitespace-nowrap" style={{ color: entry.color || '#1B4F89' }}>
                <span className="flex items-center gap-1.5 whitespace-nowrap">
                  {entry.color && <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: entry.color }} />}
                  <span className={entry.retracted ? 'line-through' : ''}>{entry.version}</span>
                  {entry.retracted && (
                    <span
                      className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500"
                      title={entry.retractedBy ? `Withdrawn by ${entry.retractedBy}${entry.retractedAt ? ` · ${entry.retractedAt}` : ''}` : 'Withdrawn'}
                    >
                      Withdrawn
                    </span>
                  )}
                </span>
              </td>
              <td className="px-3 py-2 text-slate-500">{entry.session}</td>
              <td className="px-3 py-2 text-slate-700">
                {entry.author}{entry.role && <span className="text-slate-400"> · {entry.role}</span>}
              </td>
              <td className={`px-3 py-2 text-slate-700 ${entry.retracted ? 'line-through' : ''}`}>{entry.change}</td>
              <td className="px-3 py-2 text-slate-500 whitespace-nowrap">
                <span>{entry.date}</span>
                {entry.time && entry.time !== '—' && <span className="ml-1 text-slate-400">{entry.time}</span>}
              </td>
              <td className="px-3 py-2 text-slate-500 whitespace-nowrap">
                {entry.pages
                  ? entry.pages.map(p => (
                      <span key={p} className="mr-1 inline-block rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-mono font-semibold text-slate-600">{p}</span>
                    ))
                  : <span className="text-slate-300">—</span>
                }
              </td>
              <td className="px-3 py-2 text-slate-500">{entry.comment}</td>
              {canSeeInternalNotes && (
                <td className="px-3 py-2 align-top">
                  <InternalNotesCell comments={comments[entry.rowKey] || []} onAdd={(text) => onAddComment(entry.rowKey, text)} />
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Upload & Diff (Phase 3: automatic pixel diff on real uploaded files) ─────

const DIFF_W = 320;
const DIFF_H = 400;

function loadScriptOnce(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) { resolve(); return; }
    const s = document.createElement('script');
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(s);
  });
}

async function ensurePdfJs() {
  if (window.pdfjsLib) return window.pdfjsLib;
  await loadScriptOnce('https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.min.js');
  window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
  return window.pdfjsLib;
}

// Renders any supported file (image or single-page PDF) into a fixed-size,
// letterboxed canvas so two different-sized uploads become directly comparable.
async function fileToCanvas(file, targetW, targetH) {
  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, targetW, targetH);

  if (file.type === 'application/pdf') {
    const pdfjsLib = await ensurePdfJs();
    const buf = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
    const page = await pdf.getPage(1);
    const baseViewport = page.getViewport({ scale: 1 });
    const scale = Math.min(targetW / baseViewport.width, targetH / baseViewport.height);
    const viewport = page.getViewport({ scale });
    const off = document.createElement('canvas');
    off.width = viewport.width;
    off.height = viewport.height;
    await page.render({ canvasContext: off.getContext('2d'), viewport }).promise;
    ctx.drawImage(off, (targetW - off.width) / 2, (targetH - off.height) / 2);
  } else {
    const img = await new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Could not read image file'));
      image.src = URL.createObjectURL(file);
    });
    const scale = Math.min(targetW / img.width, targetH / img.height, 1);
    const w = img.width * scale, h = img.height * scale;
    ctx.drawImage(img, (targetW - w) / 2, (targetH - h) / 2, w, h);
  }
  return canvas;
}

// Per-pixel Euclidean RGB distance; pixels past the threshold are flagged as
// "changed" and painted red, everything else is dimmed to grayscale context.
function diffCanvases(canvasA, canvasB, threshold = 40) {
  const w = canvasA.width, h = canvasA.height;
  const dataA = canvasA.getContext('2d').getImageData(0, 0, w, h).data;
  const dataB = canvasB.getContext('2d').getImageData(0, 0, w, h).data;
  const diffCanvas = document.createElement('canvas');
  diffCanvas.width = w;
  diffCanvas.height = h;
  const diffCtx = diffCanvas.getContext('2d');
  const out = diffCtx.createImageData(w, h);
  let changed = 0;

  for (let i = 0; i < dataA.length; i += 4) {
    const dr = dataA[i] - dataB[i];
    const dg = dataA[i + 1] - dataB[i + 1];
    const db = dataA[i + 2] - dataB[i + 2];
    const dist = Math.sqrt(dr * dr + dg * dg + db * db);
    if (dist > threshold) {
      out.data[i] = 239; out.data[i + 1] = 68; out.data[i + 2] = 68; out.data[i + 3] = 210;
      changed++;
    } else {
      const gray = (dataB[i] + dataB[i + 1] + dataB[i + 2]) / 3;
      out.data[i] = gray; out.data[i + 1] = gray; out.data[i + 2] = gray; out.data[i + 3] = 90;
    }
  }
  diffCtx.putImageData(out, 0, 0);
  return { diffCanvas, pct: (changed / (w * h)) * 100 };
}

function CanvasView({ canvas, label }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!canvas || !ref.current) return;
    ref.current.width = canvas.width;
    ref.current.height = canvas.height;
    ref.current.getContext('2d').drawImage(canvas, 0, 0);
  }, [canvas]);
  return (
    <div>
      <canvas ref={ref} className="w-full h-auto rounded-lg border border-slate-200 bg-white" />
      {label && <p className="mt-1 text-[11px] text-slate-500 truncate">{label}</p>}
    </div>
  );
}

function UploadDiffTool() {
  const [fileA, setFileA] = useState(null);
  const [fileB, setFileB] = useState(null);
  const [canvasA, setCanvasA] = useState(null);
  const [canvasB, setCanvasB] = useState(null);
  const [diffResult, setDiffResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [log, setLog] = useState([]);

  async function runCompare() {
    if (!fileA || !fileB) return;
    setBusy(true);
    setError(null);
    try {
      const [ca, cb] = await Promise.all([fileToCanvas(fileA, DIFF_W, DIFF_H), fileToCanvas(fileB, DIFF_W, DIFF_H)]);
      setCanvasA(ca);
      setCanvasB(cb);
      setDiffResult(diffCanvases(ca, cb));
    } catch (err) {
      setError('Could not compare these files. Try PNG, JPG, or a single-page PDF.');
    } finally {
      setBusy(false);
    }
  }

  function logComparison() {
    if (!diffResult) return;
    setLog(prev => [{
      id: Date.now(), author: CURRENT_USER.name, role: CURRENT_USER.role, color: CURRENT_USER.color,
      date: TODAY, pct: diffResult.pct, nameA: fileA.name, nameB: fileB.name,
    }, ...prev]);
  }

  return (
    <div className="space-y-3">
      <div className="rounded-lg bg-[#f0fdf4] border border-[#bbf7d0] px-3 py-2 text-[11px] text-[#15803d]">
        This runs on the actual files you choose below — PNG, JPG, or a single-page PDF — no mock data. Pixel differences are detected automatically and highlighted in red.
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <label className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 cursor-pointer hover:bg-slate-50">
          {fileA ? fileA.name : 'Choose version A file'}
          <input type="file" accept="image/*,application/pdf" className="hidden" onChange={(e) => setFileA(e.target.files[0] || null)} />
        </label>
        <label className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 cursor-pointer hover:bg-slate-50">
          {fileB ? fileB.name : 'Choose version B file'}
          <input type="file" accept="image/*,application/pdf" className="hidden" onChange={(e) => setFileB(e.target.files[0] || null)} />
        </label>
        <button
          type="button"
          onClick={runCompare}
          disabled={!fileA || !fileB || busy}
          className="rounded-lg bg-[#1B4F89] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#163a66] disabled:opacity-40"
        >
          {busy ? 'Comparing…' : 'Compare files'}
        </button>
      </div>

      {error && <p className="text-xs text-red-600">{error}</p>}

      {canvasA && canvasB && (
        <div className="grid grid-cols-3 gap-3">
          <CanvasView canvas={canvasA} label={fileA.name} />
          <CanvasView canvas={canvasB} label={fileB.name} />
          <CanvasView canvas={diffResult?.diffCanvas} label={diffResult ? `${diffResult.pct.toFixed(1)}% of area changed` : ''} />
        </div>
      )}

      {diffResult && (
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={logComparison} className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50">Log this comparison</button>
        </div>
      )}

      {log.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-[#1B4F89] mb-1.5">Upload comparisons logged this session</p>
          <div className="space-y-1.5">
            {log.map(entry => (
              <div key={entry.id} className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-xs font-bold" style={{ color: entry.color }}>
                    <span className="h-2 w-2 rounded-full" style={{ background: entry.color }} />
                    {entry.pct.toFixed(1)}% changed
                  </span>
                  <span className="text-[10px] text-slate-400">{entry.date}</span>
                </div>
                <p className="text-xs text-slate-700 mt-0.5">{entry.nameA} → {entry.nameB}</p>
                <p className="text-[11px] text-slate-500 mt-1">Reviewed by <span className="font-semibold text-slate-700">{entry.author}</span> <span className="text-slate-400">· {entry.role}</span></p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const INTERNAL_NOTE_ROLES = ['Internal', 'Collaborators'];

// ─── Review tab: the single-pane "final marked-up version" view used to close
// out internal review before sending a version to the applicant. Shows every
// markup/measurement layer on the latest upload together, lets any Internal
// user mark up, edit a note, or withdraw (soft-delete) a layer — a withdrawn
// layer stops rendering and stops counting toward "ready to send", but stays
// in Change history for audit instead of disappearing outright.
function ReviewLayerRow({ layer, displayVersion, pages, canEdit, locked, checked, onToggle, onEdit, onRetract, onRestore, onHoverStart, onHoverEnd }) {
  return (
    <div
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className={`rounded-lg border px-2.5 py-2 ${layer.retracted ? 'border-slate-100 bg-slate-50 opacity-60' : 'border-slate-200 bg-white'}`}>
      <div className="flex items-start gap-2">
        {!layer.retracted && (
          <input type="checkbox" className="mt-0.5" checked={checked} onChange={onToggle} title="Show/hide this layer" />
        )}
        <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: layer.color }} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className={`text-[11px] font-semibold text-slate-700 ${layer.retracted ? 'line-through' : ''}`}>{displayVersion} ({layer.letter})</span>
            {layer.kind === 'measurement' && <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">measure</span>}
            {layer.kind === 'merge' && <span className="rounded-full bg-[#edf7ff] px-1.5 py-0.5 text-[10px] font-semibold text-[#1B4F89]">merged</span>}
            {layer.retracted && <span className="rounded-full bg-slate-200 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">Withdrawn</span>}
            {pages && pages.map(p => (
              <span key={p} className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-mono font-semibold text-slate-600">{p}</span>
            ))}
            <span className="text-[10px] text-slate-400">{layer.author} · {layer.date}</span>
          </div>

          <p className={`mt-0.5 text-[11px] text-slate-600 ${layer.retracted ? 'line-through' : ''}`}>{layer.note || 'No note.'}</p>

          {layer.retracted && (
            <p className="mt-0.5 text-[10px] text-slate-400">
              Withdrawn by {layer.retractedBy}{layer.retractedAt ? ` · ${layer.retractedAt}` : ''}
            </p>
          )}

          {canEdit && (
            <div className="mt-1 flex gap-2">
              {!layer.retracted && (
                <>
                  <button type="button" onClick={onEdit} className="text-[10px] font-semibold text-[#1B4F89] hover:underline">Edit</button>
                  {!locked && (
                    <button type="button" onClick={() => onRetract()} className="text-[10px] font-semibold text-red-600 hover:underline">Delete</button>
                  )}
                </>
              )}
              {layer.retracted && !locked && (
                <button type="button" onClick={() => onRestore()} className="text-[10px] font-semibold text-[#1B4F89] hover:underline">Restore</button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ReviewTab({
  plan, revision, displayVersion, meters, pageOptions, layers, canEdit,
  reviewLock, onStartReview, sentInfo, hasLayers, onSend,
  newVersionFile, onChooseNewVersionFile, newVersionComment, onChangeNewVersionComment, onSubmitNewVersion, nextVersionLabel,
  onAddAnnotation, onEditLayer, onRetract, onRestore,
}) {
  const pageKeyOf = (s) => (s.page === undefined || s.page === 'schematic') ? '' : s.page;
  const activeLayers = layers.filter(l => !l.retracted);
  const reviewStarted = !!reviewLock;
  const locked = !!sentInfo;
  // A version must be explicitly claimed ("Start review") before anyone can
  // mark it up — this is what keeps two internal reviewers from editing the
  // same version at once. Once sent to the applicant, it's locked outright.
  const canAct = canEdit && reviewStarted && !locked;

  // Always opens on Schematic (the file's first page), regardless of which
  // page has the most markings — a reviewer should land somewhere
  // predictable, not have the view jump around based on marking counts.
  const [page, setPage] = useState('');
  useEffect(() => { setPage(''); }, [revision.version]);
  const validPage = pageOptions.some(o => o.key === page) ? page : '';
  const pageInfo = pageOptions.find(o => o.key === validPage) || pageOptions[0];

  const [visibleLetters, setVisibleLetters] = useState(() => activeLayers.map(l => l.letter));
  useEffect(() => { setVisibleLetters(activeLayers.map(l => l.letter)); }, [revision.version, activeLayers.length]);
  function toggleLetter(letter) {
    setVisibleLetters(prev => prev.includes(letter) ? prev.filter(x => x !== letter) : [...prev, letter]);
  }

  // The page with the most shapes in a just-saved entry — used to land the
  // view on wherever a save actually put its shapes, since MarkupEditor's
  // own page picker can diverge from the one in this view.
  function bestPageOf(shapes) {
    const counts = {};
    (shapes || []).forEach(s => { const k = pageKeyOf(s); counts[k] = (counts[k] || 0) + 1; });
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || '';
  }

  const [adding, setAdding] = useState(false);
  // Which existing layer, if any, is open in the full editor — move, resize,
  // recolor, retag, add more shapes, edit its note, all the same tools
  // available when drawing a brand-new markup, unified instead of the old
  // note-only quick edit.
  const [editingLetter, setEditingLetter] = useState(null);
  const editingLayer = editingLetter ? layers.find(l => l.letter === editingLetter) : null;
  const nextLetter = String.fromCharCode(97 + layers.length);

  // "Scan document" — a quick, document-wide summary of everything marked so
  // far (every page, not just the one currently open), with a brief scanning
  // animation over the sheet so it reads as an active pass over the document
  // rather than an instant, static tally.
  const [scanning, setScanning] = useState(false);
  const [scanSummary, setScanSummary] = useState(null);
  function runScan() {
    setScanSummary(null);
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      const active = layers.filter(l => !l.retracted);
      const withdrawnCount = layers.length - active.length;
      const byKind = {};
      active.forEach(l => { const k = l.kind || 'markup'; byKind[k] = (byKind[k] || 0) + 1; });
      const pagesTouched = new Set();
      active.forEach(l => (l.shapes || []).forEach(s => pagesTouched.add(pageKeyOf(s))));
      const authors = [...new Set(active.map(l => l.author))];
      setScanSummary({
        total: active.length,
        withdrawn: withdrawnCount,
        markup: byKind.markup || 0,
        measurement: byKind.measurement || 0,
        merge: byKind.merge || 0,
        pages: pagesTouched.size,
        authors,
      });
    }, 1700);
  }

  // Pairs each on-canvas shape with the layer it belongs to, so clicking a
  // shape can select, edit, or delete the layer behind it — without this,
  // the only way to act on a marking is to find its card in the side list.
  const shapeEntries = activeLayers
    .filter(l => visibleLetters.includes(l.letter))
    .flatMap(l => (l.shapes || []).filter(s => pageKeyOf(s) === validPage).map(s => ({ shape: s, layer: l })));
  const shapesOnPage = shapeEntries.map(e => e.shape);
  // Unfiltered by the visibility toggles above AND by page — MarkupEditor
  // has its own internal page picker the reviewer can use once inside the
  // "add markup" flow, and it filters this list itself against whatever
  // page it currently has open, so pre-filtering here would go stale the
  // moment they switch pages with that picker instead of this one. The
  // layer currently open for editing is excluded so its live, editable
  // shapes don't also show as a frozen duplicate underneath themselves.
  const allActiveShapes = activeLayers.filter(l => l.letter !== editingLetter).flatMap(l => l.shapes || []);

  const [selectedShapeIdx, setSelectedShapeIdx] = useState(null);
  useEffect(() => { setSelectedShapeIdx(null); }, [validPage, revision.version, adding, editingLetter]);
  const selectedEntry = selectedShapeIdx != null ? shapeEntries[selectedShapeIdx] : null;

  // Hovering a marking's card in the side list highlights its shape(s) on
  // the canvas — same dashed outline treatment used for a click-selection,
  // just transient (mouse enter/leave) instead of sticky.
  const [hoveredLetter, setHoveredLetter] = useState(null);
  useEffect(() => { setHoveredLetter(null); }, [validPage, revision.version]);
  const hoverBoundsList = hoveredLetter
    ? shapeEntries.filter(e => e.layer.letter === hoveredLetter).map(e => shapeBounds(e.shape, 4))
    : [];

  function selectShape(i) {
    setSelectedShapeIdx(i);
  }
  function editSelected() {
    if (!selectedEntry) return;
    setEditingLetter(selectedEntry.layer.letter);
    setSelectedShapeIdx(null);
  }
  function deleteSelected() {
    if (!selectedEntry) return;
    onRetract(selectedEntry.layer.letter);
    setSelectedShapeIdx(null);
  }

  // Move/resize directly on the canvas — same two-step interaction as
  // Markup's own drawing canvas (click once to select, then drag the body
  // or a handle), reusing its exact hit-testing and geometry math, so an
  // already-saved marking behaves identically to one still being drawn.
  const canvasSvgRef = useRef(null);
  // The canvas box is user-resizable (drag handle on ZoomPanViewer), so the
  // hint text and "Scan document" button below it track its actual rendered
  // width via ResizeObserver instead of a hardcoded value — keeps them
  // flush with the canvas's right edge whether the window or the box itself
  // changes size.
  const canvasBoxRef = useRef(null);
  const [canvasBoxWidth, setCanvasBoxWidth] = useState(390);
  useEffect(() => {
    const el = canvasBoxRef.current;
    if (!el) return;
    const observer = new ResizeObserver(entries => {
      const w = entries[0]?.contentRect?.width;
      if (w) setCanvasBoxWidth(w);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const dragStateRef = useRef(null);
  const [liveDrag, setLiveDrag] = useState(null); // { entryIdx, shape } — visual-only until pointerup commits it
  const displayShapesOnPage = shapesOnPage.map((s, i) => (liveDrag && liveDrag.entryIdx === i) ? liveDrag.shape : s);

  function toCanvasPoint(e) {
    const rect = canvasSvgRef.current.getBoundingClientRect();
    return { x: (e.clientX - rect.left) / rect.width * 280, y: (e.clientY - rect.top) / rect.height * 360 };
  }
  function commitShapeChange(entryIdx, newShape) {
    const entry = shapeEntries[entryIdx];
    if (!entry) return;
    const shapeIdx = entry.layer.shapes.indexOf(entry.shape);
    if (shapeIdx === -1) return;
    const newShapes = entry.layer.shapes.map((s, i) => i === shapeIdx ? newShape : s);
    onEditLayer(entry.layer.letter, { shapes: newShapes });
  }
  function handleCanvasPointerDown(e) {
    const p = toCanvasPoint(e);
    if (canAct && selectedShapeIdx != null && shapeEntries[selectedShapeIdx]) {
      const sel = shapeEntries[selectedShapeIdx].shape;
      const handle = hitTestHandle(sel, p);
      if (handle) {
        dragStateRef.current = { mode: 'resize', handle: handle.key, startP: p, origShape: { ...sel }, entryIdx: selectedShapeIdx };
        return;
      }
      if (shapeContainsPoint(sel, p)) {
        dragStateRef.current = { mode: 'move', startP: p, origShape: { ...sel }, entryIdx: selectedShapeIdx };
        return;
      }
    }
    const revIdx = [...shapeEntries].reverse().findIndex(en => shapeContainsPoint(en.shape, p));
    if (revIdx !== -1) {
      selectShape(shapeEntries.length - 1 - revIdx);
    } else {
      setSelectedShapeIdx(null);
    }
  }
  function handleCanvasPointerMove(e) {
    if (!dragStateRef.current) return;
    const p = toCanvasPoint(e);
    const { mode, handle, startP, origShape, entryIdx } = dragStateRef.current;
    const dx = p.x - startP.x, dy = p.y - startP.y;
    const updated = mode === 'move' ? applyMove(origShape, dx, dy) : applyResize(origShape, handle, dx, dy, SCALE_M_PER_UNIT);
    setLiveDrag({ entryIdx, shape: updated });
  }
  function handleCanvasPointerUp() {
    if (dragStateRef.current && liveDrag) {
      commitShapeChange(liveDrag.entryIdx, liveDrag.shape);
    }
    dragStateRef.current = null;
    setLiveDrag(null);
  }

  const bgSvg = (validPage && pageInfo?.sheet)
    ? <SheetPreviewSVG sheet={pageInfo.sheet} title={pageInfo.title} fileName={pageInfo.fileName} />
    : null;

  // The side list mirrors whatever page the viewer is showing — a marking
  // on SP-08 has no business cluttering the list while looking at SP-01.
  const layersOnPage = layers.filter(l => (l.shapes || []).some(s => pageKeyOf(s) === validPage));

  function pageLabelOf(key) {
    if (key === '') return 'Schematic';
    return pageOptions.find(o => o.key === key)?.label || key;
  }
  function pageLabelsForLayer(layer) {
    const keys = [...new Set((layer.shapes || []).map(s => pageKeyOf(s)))];
    return keys.map(pageLabelOf);
  }
  // Drives the dot next to each page name in the picker below — lets a
  // reviewer see at a glance which pages have open markings without having
  // to click through every one of them.
  const pagesWithMarkings = useMemo(() => {
    const set = new Set();
    activeLayers.forEach(l => (l.shapes || []).forEach(s => set.add(pageKeyOf(s))));
    return set;
  }, [activeLayers]);

  return (
    <div className="space-y-3">
      <div className="rounded-lg bg-[#edf7ff] border border-[#d7ebfb] px-3 py-2 text-[11px] text-[#1B4F89]">
        This is the final, consolidated view of {displayVersion} — every markup and measurement marked by internal reviewers, all in one place. Add, edit, or delete a marking here, then send the version to the applicant when review is complete.
      </div>

      <div className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs text-slate-600">
          {locked ? (
            <>Sent to the applicant on <span className="font-semibold">{sentInfo.date} · {sentInfo.time}</span> by <span className="font-semibold">{sentInfo.by}</span>. Waiting for the new version.</>
          ) : reviewStarted ? (
            <><span className="font-semibold text-[#1B4F89]">In Review</span> — claimed by <span className="font-semibold">{reviewLock.by}</span> on {reviewLock.date} · {reviewLock.time}. No one else can edit <span className="font-semibold">{displayVersion}</span> until it's sent to the applicant.</>
          ) : (
            <><span className="font-semibold">{displayVersion}</span> hasn't been claimed for review yet. {canEdit ? 'Start review to lock it to you and begin marking changes.' : 'Waiting for an internal reviewer to start review.'}</>
          )}
        </div>
        {!locked && !reviewStarted && canEdit && (
          <button
            type="button"
            onClick={onStartReview}
            className="shrink-0 rounded-lg bg-[#1B4F89] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#163a66] transition-colors"
          >
            Start review
          </button>
        )}
        {reviewStarted && !locked && hasLayers && (
          <button
            type="button"
            onClick={onSend}
            className="shrink-0 rounded-lg bg-[#1B4F89] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#163a66] transition-colors"
          >
            Send to applicant
          </button>
        )}
        {locked && (
          <div className="flex flex-wrap items-center gap-2">
            <label className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 cursor-pointer hover:bg-slate-50">
              {newVersionFile ? newVersionFile.name : `Choose file for ${nextVersionLabel}`}
              <input type="file" accept="image/*,application/pdf" className="hidden" onChange={(e) => onChooseNewVersionFile(e.target.files[0] || null)} />
            </label>
            <input
              type="text"
              value={newVersionComment}
              onChange={(e) => onChangeNewVersionComment(e.target.value)}
              placeholder="Applicant's comment (optional)"
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
            />
            <button
              type="button"
              onClick={onSubmitNewVersion}
              disabled={!newVersionFile}
              className="shrink-0 rounded-lg bg-[#1B4F89] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#163a66] disabled:opacity-40 transition-colors"
            >
              Upload as {nextVersionLabel}
            </button>
          </div>
        )}
      </div>

      {pageOptions.length > 1 && (
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-semibold text-slate-500">Page:</span>
          <select
            value={validPage}
            onChange={(e) => setPage(e.target.value)}
            className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs text-[#1B4F89] font-semibold"
          >
            {pageOptions.map(p => <option key={p.key} value={p.key}>{p.label}{pagesWithMarkings.has(p.key) ? ' ●' : ''}</option>)}
          </select>
        </div>
      )}

      {(adding || editingLayer) ? (
        // While adding or editing, the read-only viewer below would just
        // push the tool row (and the canvas it belongs to) below the fold —
        // MarkupEditor has its own canvas with the toolbar already above it,
        // so it fully replaces the viewer here instead of stacking under it.
        <MarkupEditor
          key={`${revision.version}-${editingLayer ? `edit-${editingLayer.letter}` : `add-${nextLetter}`}`}
          plan={plan}
          revision={{ ...revision, displayVersion }}
          meters={meters}
          nextLetter={nextLetter}
          editingLayer={editingLayer}
          initialPageKey={validPage}
          existingShapes={allActiveShapes}
          onSave={(entry) => {
            // MarkupEditor has its own page picker independent of the one
            // above — a reviewer can draw (or move an edited shape) on a
            // different page than whatever this view was showing when they
            // opened it. Land on wherever the shapes actually ended up, or
            // the save would look like it silently did nothing: the new/
            // edited marking would exist but not appear in the list or on
            // the canvas until the page selector was changed by hand.
            const landingPage = bestPageOf(entry.shapes);
            if (editingLayer) {
              onEditLayer(editingLayer.letter, { shapes: entry.shapes, note: entry.note });
              setEditingLetter(null);
            } else {
              onAddAnnotation(entry);
              setAdding(false);
            }
            setPage(landingPage);
          }}
          onCancel={() => { setAdding(false); setEditingLetter(null); }}
        />
      ) : (
        <div className="flex flex-wrap gap-3">
          <div>
            <div ref={canvasBoxRef} className="inline-block">
            <ZoomPanViewer>
              <div className="relative">
                {bgSvg || <DocumentPreviewSVG plan={plan} revision={revision} meters={meters} />}
                <AnnotationLayer
                  shapes={displayShapesOnPage}
                  interactive={canAct}
                  cursorClass={dragStateRef.current ? (dragStateRef.current.mode === 'move' ? 'cursor-move' : 'cursor-grabbing') : 'cursor-pointer'}
                  onPointerDown={handleCanvasPointerDown}
                  onPointerMove={handleCanvasPointerMove}
                  onPointerUp={handleCanvasPointerUp}
                  svgRef={canvasSvgRef}
                  selectedIndex={selectedShapeIdx}
                />
                {!canAct && (
                  // Read-only viewers (not claimed for review, or already sent)
                  // still need click-to-select for viewing a note, just without
                  // any drag/resize — AnnotationLayer's interactive pointer
                  // handlers are unavailable here, so a lightweight click layer
                  // covers selection only.
                  <svg
                    viewBox="0 0 280 360"
                    className="absolute inset-0 h-full w-full cursor-pointer"
                    onClick={() => setSelectedShapeIdx(null)}
                  >
                    {shapeEntries.map((entry, i) => {
                      const b = shapeBounds(entry.shape, 6);
                      return (
                        <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h} fill="transparent"
                          onClick={(e) => { e.stopPropagation(); selectShape(i); }} />
                      );
                    })}
                  </svg>
                )}
                <svg viewBox="0 0 280 360" className="absolute inset-0 h-full w-full pointer-events-none">
                  {hoverBoundsList.map((b, i) => (
                    <rect
                      key={`hover-${i}`}
                      x={b.x} y={b.y} width={b.w} height={b.h}
                      fill="none" stroke="#1B4F89" strokeWidth="1.5" strokeDasharray="4 2"
                      rx="3" opacity="0.8"
                    />
                  ))}
                  {selectedEntry && (() => {
                    const liveShape = (liveDrag && liveDrag.entryIdx === selectedShapeIdx) ? liveDrag.shape : selectedEntry.shape;
                    const b = shapeBounds(liveShape, 4);
                    const cardW = 150;
                    const cardX = Math.min(Math.max(b.x, 2), 280 - cardW - 2);
                    const cardY = b.y + b.h + 4 > 360 - 60 ? Math.max(2, b.y - 62) : b.y + b.h + 4;
                    return (
                      <foreignObject x={cardX} y={cardY} width={cardW} height={62} style={{ overflow: 'visible', pointerEvents: 'auto' }}>
                        <div
                          onPointerDown={e => e.stopPropagation()}
                          onClick={e => e.stopPropagation()}
                          style={{
                            background: '#fff', border: '1px solid #cbd5e1', borderRadius: 8,
                            padding: '6px 7px', boxShadow: '0 2px 8px rgba(15,23,42,0.15)',
                            fontFamily: 'Arial, sans-serif', fontSize: 9.5, color: '#334155',
                          }}
                        >
                          <div style={{ fontWeight: 700, color: '#1B4F89', marginBottom: 2 }}>
                            {displayVersion} ({selectedEntry.layer.letter}) · {selectedEntry.layer.author}
                          </div>
                          <div style={{ marginBottom: 3, lineHeight: 1.3 }}>{selectedEntry.layer.note || 'No note.'}</div>
                          {canAct && (
                            <div style={{ display: 'flex', gap: 8 }}>
                              <button type="button" onClick={editSelected} style={{ background: 'none', border: 'none', color: '#1B4F89', fontWeight: 700, fontSize: 9, cursor: 'pointer', padding: 0 }}>Edit note / tag</button>
                              <button type="button" onClick={deleteSelected} style={{ background: 'none', border: 'none', color: '#dc2626', fontWeight: 700, fontSize: 9, cursor: 'pointer', padding: 0 }}>Delete</button>
                            </div>
                          )}
                        </div>
                      </foreignObject>
                    );
                  })()}
                </svg>
                {scanning && (
                  <div className="absolute inset-0 overflow-hidden rounded-lg pointer-events-none">
                    <style>{`
                      @keyframes reviewScanSweep { 0% { top: -6%; } 100% { top: 100%; } }
                      @keyframes reviewScanFade { 0%, 100% { opacity: 0.35; } 50% { opacity: 0.7; } }
                    `}</style>
                    <div className="absolute inset-0 bg-[#1B4F89]/5" style={{ animation: 'reviewScanFade 1.1s ease-in-out infinite' }} />
                    <div
                      className="absolute left-0 right-0"
                      style={{
                        height: '14%',
                        background: 'linear-gradient(to bottom, transparent, rgba(34,166,222,0.35), transparent)',
                        animation: 'reviewScanSweep 1.7s linear',
                      }}
                    />
                    <div
                      className="absolute left-0 right-0 h-[2px] bg-[#22A6DE]"
                      style={{ boxShadow: '0 0 10px 2px rgba(34,166,222,0.9)', animation: 'reviewScanSweep 1.7s linear' }}
                    />
                  </div>
                )}
              </div>
            </ZoomPanViewer>
            </div>
            <p className="mt-1 text-[11px] text-slate-500">{revision.author} · {revision.date}</p>
            {canAct && shapeEntries.length > 0 && <p className="text-[10px] text-slate-400 text-right" style={{ maxWidth: canvasBoxWidth }}>Click a marking to select it, then drag its body or handles to move/resize — same as drawing a new one.</p>}

            <div className="mt-2 flex flex-col items-end" style={{ maxWidth: canvasBoxWidth }}>
              <button
                type="button"
                onClick={runScan}
                disabled={scanning}
                className="rounded-lg bg-[#1B4F89] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#163f6d] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {scanning ? 'Scanning…' : 'Scan document'}
              </button>

              {scanSummary && (
                <div className="mt-2 rounded-lg border border-[#d7ebfb] bg-[#edf7ff] px-3 py-2.5 text-[11px] text-[#1B4F89] space-y-1 max-w-[380px]">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">Scan summary — {displayVersion}</p>
                    <button type="button" onClick={() => setScanSummary(null)} className="text-[10px] font-semibold text-slate-500 hover:text-slate-700">Dismiss</button>
                  </div>
                  <p>
                    <span className="font-semibold">{scanSummary.total}</span> active marking{scanSummary.total === 1 ? '' : 's'} across <span className="font-semibold">{scanSummary.pages}</span> page{scanSummary.pages === 1 ? '' : 's'}
                    {(scanSummary.markup > 0 || scanSummary.measurement > 0) && (
                      <> ({[
                        scanSummary.markup > 0 ? `${scanSummary.markup} markup${scanSummary.markup === 1 ? '' : 's'}` : null,
                        scanSummary.measurement > 0 ? `${scanSummary.measurement} measurement${scanSummary.measurement === 1 ? '' : 's'}` : null,
                        scanSummary.merge > 0 ? `${scanSummary.merge} merged` : null,
                      ].filter(Boolean).join(', ')})</>
                    )}.
                  </p>
                  {scanSummary.withdrawn > 0 && (
                    <p>{scanSummary.withdrawn} withdrawn marking{scanSummary.withdrawn === 1 ? '' : 's'} kept in the change history for audit.</p>
                  )}
                  <p>Reviewers involved: {scanSummary.authors.length > 0 ? scanSummary.authors.join(', ') : 'none yet'}.</p>
                  {scanSummary.total === 0 && (
                    <p className="text-slate-500">No open issues found on this document.</p>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="min-w-[240px] flex-1 space-y-1.5">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-semibold text-slate-500">Markings on {pageLabelOf(validPage)}</p>
              {canAct && (
                <button type="button" onClick={() => setAdding(true)} className="text-[11px] font-semibold text-[#1B4F89] hover:underline">+ Add markup</button>
              )}
            </div>

            {layersOnPage.length === 0 ? (
              <p className="text-[11px] text-slate-400">No annotations yet on this page.</p>
            ) : (
              layersOnPage.map(l => (
                <ReviewLayerRow
                  key={l.letter}
                  layer={l}
                  displayVersion={displayVersion}
                  pages={pageLabelsForLayer(l)}
                  canEdit={canAct}
                  locked={locked}
                  checked={visibleLetters.includes(l.letter)}
                  onToggle={() => toggleLetter(l.letter)}
                  onEdit={() => setEditingLetter(l.letter)}
                  onRetract={() => onRetract(l.letter)}
                  onRestore={() => onRestore(l.letter)}
                  onHoverStart={() => setHoveredLetter(l.letter)}
                  onHoverEnd={() => setHoveredLetter(null)}
                />
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function ComparePanel({ plan, annotations, onAddAnnotation, onUpdateAnnotation, initialPermitId, sentStatus, onSendToApplicant, reviewLock, onStartReview, extraRevisions, onAddRevision, onAddFile, internalComments, onAddComment }) {
  const [viewerRole, setViewerRole] = useState('Internal'); // simulates who is looking at this screen
  // Applicant-uploaded versions (v2, v3…) are layered in front of the mock
  // base revisions — newest first, matching how plan.revisions is ordered.
  const allRevisions = useMemo(
    () => [...(extraRevisions || []).slice().reverse(), ...(plan.revisions || [])],
    [plan.revisions, extraRevisions]
  );
  const revisionPermitIds = useMemo(() => [...new Set(allRevisions.map(r => r.permitId).filter(Boolean))], [allRevisions]);
  const permitOptions = useMemo(() => (plan.permits || []).filter(p => revisionPermitIds.includes(p.id)), [plan.permits, revisionPermitIds]);
  const [selectedPermitId, setSelectedPermitId] = useState(
    (initialPermitId && revisionPermitIds.includes(initialPermitId)) ? initialPermitId : (permitOptions[0]?.id || null)
  );
  const revisions = selectedPermitId ? allRevisions.filter(r => r.permitId === selectedPermitId) : allRevisions; // newest -> oldest

  function layersFor(version) { return annotations[version] || []; }
  const normalPageKey = (s) => (s.page === undefined || s.page === 'schematic') ? '' : s.page;
  // Only layers with at least one shape on the page currently being viewed —
  // a layer that exists but has nothing on this page would toggle on with no
  // visible effect, which reads as broken rather than "nothing here".
  function layersForPage(version, page) {
    return layersFor(version).filter(l => !l.retracted && (l.shapes || []).some(s => normalPageKey(s) === page));
  }

  // Flat, oldest-to-newest list of every comparable thing: each uploaded
  // version AND every markup/measurement layer saved on top of it — so you
  // can compare an upload against its own markup (v1 vs v1 (a)), or two
  // markups of the same upload against each other (v1 (a) vs v1 (b)).
  const timeline = useMemo(() => {
    const orderedUploads = revisions.slice().reverse(); // oldest -> newest
    const entries = [];
    orderedUploads.forEach((rev, uploadIdx) => {
      entries.push({ key: rev.version, kind: 'upload', baseVersion: rev.version, uploadIdx, rev, displayVersion: `v${uploadIdx + 1}` });
      layersFor(rev.version).forEach(layer => {
        entries.push({
          key: `${rev.version}:${layer.letter}`,
          kind: layer.kind || 'markup',
          baseVersion: rev.version,
          uploadIdx,
          rev,
          layer,
          displayVersion: `v${uploadIdx + 1} (${layer.letter})`,
        });
      });
    });
    return entries;
  }, [revisions, annotations]);

  const timelineNewestFirst = useMemo(() => timeline.slice().reverse(), [timeline]);
  const hasVersions = timeline.length >= 2;

  // Default the comparison to the two latest base versions (e.g. v1 vs v2),
  // not sub-versions — reviewers pick a, b, c… explicitly via the dropdowns
  // if that's what they want to compare.
  const uploadEntries = useMemo(() => timeline.filter(e => e.kind === 'upload'), [timeline]);
  function defaultCompareKeys() {
    if (uploadEntries.length >= 2) {
      return [uploadEntries[uploadEntries.length - 2].key, uploadEntries[uploadEntries.length - 1].key];
    }
    return [timeline[timeline.length - 2]?.key, timeline[timeline.length - 1]?.key];
  }

  const [verAKey, setVerAKey] = useState(() => defaultCompareKeys()[0]);
  const [verBKey, setVerBKey] = useState(() => defaultCompareKeys()[1]);
  const [mode, setMode] = useState('compare');
  // Review is an internal-only workspace with no role switcher of its own —
  // treat everyone there as Internal instead of trusting whatever role was
  // last selected on the Compare/Markup tabs.
  const canSeeInternalNotes = mode === 'review' ? true : INTERNAL_NOTE_ROLES.includes(viewerRole);
  const [compareView, setCompareView] = useState(hasVersions ? 'side' : 'upload');
  const [comparePageA, setComparePageA] = useState('');
  const [comparePageB, setComparePageB] = useState('');
  // Layer visibility is tracked per side (A/B), not globally — toggling or
  // adding a markup while looking at the right panel must never change what
  // the left panel shows, and vice versa.
  const [visibleLayersA, setVisibleLayersA] = useState([]); // keys "version:letter"
  const [visibleLayersB, setVisibleLayersB] = useState([]);
  // Markup mode used to reuse Compare's A/B slots to pick what to draw on —
  // confusing (it looked like a comparison) and the page dropdown silently
  // did nothing once the editor was open, since MarkupEditor only reads its
  // initialPageKey prop on mount. It gets its own single version+page picker
  // instead, and remounts (via key) whenever either one changes.
  const [markupVersionKey, setMarkupVersionKey] = useState(() => uploadEntries[uploadEntries.length - 1]?.key);
  const [markupPageKey, setMarkupPageKey] = useState('');
  const [visibleLayersMarkup, setVisibleLayersMarkup] = useState([]);

  useEffect(() => {
    const [a, b] = defaultCompareKeys();
    setVerAKey(a);
    setVerBKey(b);
    setComparePageA('');
    setComparePageB('');
    setMarkupVersionKey(uploadEntries[uploadEntries.length - 1]?.key);
    setMarkupPageKey('');
  }, [selectedPermitId, revisions.length]);

  const entryA = hasVersions ? (timeline.find(e => e.key === verAKey) || timeline[timeline.length - 2]) : null;
  const entryB = hasVersions ? (timeline.find(e => e.key === verBKey) || timeline[timeline.length - 1]) : null;

  // Every markup/measurement layer on each side starts visible — a reviewer
  // switching to Compare should immediately see what's already been marked,
  // not a blank sheet with unchecked boxes to hunt through below.
  useEffect(() => {
    if (!hasVersions || !entryA) return;
    setVisibleLayersA(layersFor(entryA.baseVersion).filter(l => !l.retracted).map(l => `${entryA.baseVersion}:${l.letter}`));
  }, [entryA?.baseVersion]);
  useEffect(() => {
    if (!hasVersions || !entryB) return;
    setVisibleLayersB(layersFor(entryB.baseVersion).filter(l => !l.retracted).map(l => `${entryB.baseVersion}:${l.letter}`));
  }, [entryB?.baseVersion]);

  // Drives the dot next to each page in the A/B page pickers — same idea as
  // the dot in Markup and Review, applied to whichever entry the side is
  // currently showing (a full base version, or a specific sub-version layer).
  function pagesWithMarkingsFor(entry) {
    const set = new Set();
    if (!entry) return set;
    const layers = entry.kind !== 'upload' ? (entry.layer ? [entry.layer] : []) : layersFor(entry.baseVersion).filter(l => !l.retracted);
    layers.forEach(l => (l.shapes || []).forEach(s => set.add(normalPageKey(s))));
    return set;
  }
  const pagesWithMarkingsA = useMemo(() => pagesWithMarkingsFor(entryA), [entryA, annotations]);
  const pagesWithMarkingsB = useMemo(() => pagesWithMarkingsFor(entryB), [entryB, annotations]);

  function entryToRevisionLike(entry) {
    if (!entry) return null;
    if (entry.kind === 'upload') return { ...entry.rev, displayVersion: entry.displayVersion };
    // A markup/measurement entry shows who annotated and when, but keeps the
    // base document's status/summary since the underlying plan is unchanged.
    return { ...entry.rev, displayVersion: entry.displayVersion, author: entry.layer.author, date: entry.layer.date };
  }

  const revA = entryToRevisionLike(entryA);
  const revB = entryToRevisionLike(entryB);

  const metersA = hasVersions ? setbackMetersForStep(plan.id, entryA.uploadIdx) : 0;
  const metersB = hasVersions ? setbackMetersForStep(plan.id, entryB.uploadIdx) : 0;

  const lowIdx = hasVersions ? Math.min(entryA.uploadIdx, entryB.uploadIdx) : 0;
  const highIdx = hasVersions ? Math.max(entryA.uploadIdx, entryB.uploadIdx) : 0;
  const orderedUploads = useMemo(() => revisions.slice().reverse(), [revisions]); // oldest -> newest
  const uploadsInRange = hasVersions ? orderedUploads.slice(lowIdx, highIdx + 1) : []; // oldest -> newest, inclusive

  const swap = () => {
    if (!hasVersions) return;
    setVerAKey(entryB.key);
    setVerBKey(entryA.key);
    setComparePageA(comparePageB);
    setComparePageB(comparePageA);
  };

  const pagesForEntry = useCallback((entry) => {
    const base = [{ key: '', label: 'Schematic', title: 'Generated plan view', sheet: null, fileName: null }];
    if (!entry) return base;
    const ver = entry.baseVersion;
    const matchingFiles = (plan.files || []).filter(f =>
      f.permitId === selectedPermitId && f.version === ver && f.pages?.length > 0
    );
    const sheetPages = matchingFiles.flatMap(f =>
      f.pages.map(p => ({
        key: p.sheet, label: p.sheet, title: p.title,
        sheet: p.sheet, fileName: f.name.replace(/\.(pdf|PDF)$/, ''),
      }))
    );
    return [...base, ...sheetPages];
  }, [plan.files, selectedPermitId]);

  // Computed once per render and reused by both the toolbar selects and the
  // compare-mode body below, instead of re-filtering plan.files twice for
  // the same entryA/entryB.
  const pagesA = useMemo(() => pagesForEntry(entryA), [pagesForEntry, entryA]);
  const pagesB = useMemo(() => pagesForEntry(entryB), [pagesForEntry, entryB]);
  const validPageA = pagesA.some(o => o.key === comparePageA) ? comparePageA : '';
  const validPageB = pagesB.some(o => o.key === comparePageB) ? comparePageB : '';

  function entryOptionLabel(e) {
    const ver = `v${e.uploadIdx + 1}`;
    if (e.kind === 'upload') {
      return ver;
    }
    return `${ver} · (${e.layer.letter})${e.layer.retracted ? ' · withdrawn' : ''}`;
  }

  function makeSlotHelpers(visibleLayers, setVisibleLayers) {
    function toggleLayer(key) { setVisibleLayers(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]); }
    function toggleAllLayers(allKeys, selectAll) { setVisibleLayers(prev => selectAll ? [...new Set([...prev, ...allKeys])] : prev.filter(k => !allKeys.includes(k))); }
    function visibleShapesFor(version) {
      return layersFor(version).filter(l => !l.retracted && visibleLayers.includes(`${version}:${l.letter}`)).flatMap(l => l.shapes);
    }
    // Viewing one specific markup/measurement layer shows exactly what was
    // saved in it — not blended with other layers toggled on for the base,
    // so e.g. v1 (a) and v1 (b) of the same upload render distinctly. The
    // toggle list only applies when looking at a plain upload version. A
    // retracted layer renders nothing — it was soft-deleted from the review.
    function shapesForEntry(entry) {
      if (entry.kind !== 'upload') return entry.layer.retracted ? [] : entry.layer.shapes;
      return visibleShapesFor(entry.baseVersion);
    }
    return { toggleLayer, toggleAllLayers, visibleShapesFor, shapesForEntry, visibleLayers };
  }
  const slotA = makeSlotHelpers(visibleLayersA, setVisibleLayersA);
  const slotB = makeSlotHelpers(visibleLayersB, setVisibleLayersB);
  const markupSlot = makeSlotHelpers(visibleLayersMarkup, setVisibleLayersMarkup);

  const logEntries = useMemo(() => {
    const entries = [];
    uploadsInRange.forEach((rev, i) => {
      const displayVersion = `v${lowIdx + i + 1}`;
      entries.push({
        rowKey: rev.version,
        kind: 'upload', version: displayVersion, session: '—', date: rev.date, time: rev.time || '—',
        author: rev.author, role: null, color: null,
        change: i === 0
          ? `Initial version uploaded${rev.summary ? `: ${rev.summary}` : ''}`
          : `New version uploaded${rev.summary ? `: ${rev.summary}` : ''}`,
        comment: rev.changes || '—',
      });
      layersFor(rev.version).forEach(l => {
        const kind = l.kind || 'markup';
        const labels = l.shapes.filter(s => s.label).map(s => s.label);
        const defaultText = kind === 'measurement'
          ? l.shapes.map(s => s.type === 'measure-rect' ? `${s.area.toFixed(1)}m²` : `${s.distance.toFixed(1)}m`).join(', ')
          : kind === 'merge'
            ? `Merged ${l.shapes.length} annotation${l.shapes.length === 1 ? '' : 's'} from earlier sub-versions`
            : labels.length > 0
              ? labels.join(', ')
              : `${l.shapes.length} annotation${l.shapes.length === 1 ? '' : 's'} added`;
          const shapePages = [...new Set(l.shapes.map(s => s.page !== undefined ? (s.page === '' ? 'Schematic' : s.page) : null).filter(Boolean))];
        entries.push({
          rowKey: `${rev.version}:${l.letter}`,
          kind, version: `${displayVersion} (${l.letter})`, session: l.session || '—', date: l.date, time: l.time || '—',
          author: l.author, role: l.role, color: l.color,
          change: defaultText,
          comment: l.note || '—',
          pages: shapePages.length > 0 ? shapePages : null,
          retracted: !!l.retracted,
          retractedBy: l.retractedBy || null,
          retractedAt: l.retractedAt || null,
        });
      });
    });
    return entries.reverse();
  }, [uploadsInRange, annotations, lowIdx]);

  const markupEntry = hasVersions ? (uploadEntries.find(e => e.key === markupVersionKey) || uploadEntries[uploadEntries.length - 1]) : null;
  const markupRevision = markupEntry ? { ...markupEntry.rev, displayVersion: `v${markupEntry.uploadIdx + 1}` } : null;
  const markupMeters = markupEntry ? setbackMetersForStep(plan.id, markupEntry.uploadIdx) : 0;
  const markupPages = pagesForEntry(markupEntry);
  const validMarkupPage = markupPages.some(o => o.key === markupPageKey) ? markupPageKey : '';
  const markupAllLayers = markupEntry ? layersFor(markupEntry.baseVersion) : []; // includes withdrawn — letters must never be reused
  const markupExisting = markupAllLayers.filter(l => !l.retracted); // what the layers list shows/toggles
  const markupNextLetter = String.fromCharCode(97 + markupAllLayers.length); // every save is the next sub-version letter: (a), (b), (c)…
  const markupLocked = markupEntry ? !!sentStatus[markupEntry.baseVersion] : false;
  // Not pre-filtered to validMarkupPage — MarkupEditor has its own internal
  // page picker (the thumbnail strip) that a reviewer can use to switch
  // pages without touching the selector above. If we filtered down to one
  // page here, its shapes would go stale wherever the internal picker took
  // them next since this prop doesn't update on that
  // navigation. MarkupEditor itself filters this list against whichever
  // page it currently has open.
  const markupExistingShapes = markupEntry ? markupSlot.visibleShapesFor(markupEntry.baseVersion) : [];
  // Drives the dot next to each page in the "Version:" selector above the
  // editor, mirroring the one in MarkupEditor's own page picker.
  const markupPagesWithMarkings = useMemo(() => {
    const set = new Set();
    markupExisting.forEach(l => (l.shapes || []).forEach(s => set.add(normalPageKey(s))));
    return set;
  }, [markupExisting]);

  // Every existing markup on this version starts visible in the reviewer's
  // toolbox, so switching to Markup shows what's already flagged instead of
  // a blank sheet the first time a version is opened here.
  useEffect(() => {
    if (!markupEntry) return;
    setVisibleLayersMarkup(layersFor(markupEntry.baseVersion).filter(l => !l.retracted).map(l => `${markupEntry.baseVersion}:${l.letter}`));
  }, [markupEntry?.baseVersion]);

  const latestRev = revisions[0] || null; // newest upload for the selected permit
  const latestSentInfo = latestRev ? sentStatus[latestRev.version] : null;
  const latestLayers = latestRev ? layersFor(latestRev.version) : []; // includes withdrawn layers, for the Review tab's full audit list
  const latestActiveLayers = latestLayers.filter(l => !l.retracted);
  const latestHasLayers = latestActiveLayers.length > 0;
  const latestReviewLock = latestRev ? reviewLock[latestRev.version] : null;

  const [newVersionFile, setNewVersionFile] = useState(null);
  const [newVersionComment, setNewVersionComment] = useState('');

  function submitNewVersion() {
    if (!newVersionFile || !selectedPermitId) return;
    const now = new Date();
    const versionKey = `extra-${selectedPermitId}-${Date.now()}`;
    onAddRevision({
      version: versionKey,
      permitId: selectedPermitId,
      date: TODAY,
      author: latestRev?.author || 'External Applicant',
      summary: newVersionFile.name,
      status: 'Draft',
      changes: newVersionComment || null,
      time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
    // Keep Files in lockstep with Compare — every new base version here is
    // also the next file in the Files tab, so the version sequence never skips.
    if (onAddFile) {
      const ext = (newVersionFile.name.split('.').pop() || 'file').toUpperCase();
      const sizeMb = newVersionFile.size / (1024 * 1024);
      const nextParentName = `v${uploadEntries.length + 1}`;
      onAddFile({
        name: nextParentName,
        permitId: selectedPermitId,
        version: versionKey,
        type: ext,
        size: sizeMb >= 0.1 ? `${sizeMb.toFixed(1)} MB` : `${Math.max(1, Math.round(newVersionFile.size / 1024))} KB`,
        category: 'Site Plans',
        uploadedBy: latestRev?.author || 'External Applicant',
        date: TODAY,
      });
    }
    setNewVersionFile(null);
    setNewVersionComment('');
  }

  return (
    <div className="space-y-3">
      <div className="rounded-lg bg-[#edf7ff] border border-[#d7ebfb] px-3 py-2 text-[11px] text-[#1B4F89]">
        Parent documents (full file set) are named v1, v2… Each internal markup or measurement saved on top is a sub-version — v1 · (a), v1 · (b), v1 · (c)… followed by the page(s) changed. Once review is finished, send the version to the applicant; their next upload becomes the next parent (e.g. v2).
      </div>

      {permitOptions.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-semibold text-slate-500">Application:</span>
          <select
            value={selectedPermitId || ''}
            onChange={(e) => setSelectedPermitId(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-[#1B4F89]"
          >
            {permitOptions.map(p => (
              <option key={p.id} value={p.id}>{p.id} · {p.name} ({p.department})</option>
            ))}
          </select>
          <span className="text-[11px] text-slate-400">Files and versions below belong only to this permit application.</span>
        </div>
      )}

      {mode !== 'review' && (
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-semibold text-slate-500">Viewing as:</span>
        <div className="flex flex-wrap gap-1">
          {['Internal', 'Collaborators', 'Requesters', 'Contractors', 'Stakeholders'].map(role => (
            <button
              key={role}
              type="button"
              onClick={() => setViewerRole(role)}
              className="rounded-full px-2 py-0.5 text-[11px] font-semibold transition-colors"
              style={viewerRole === role
                ? { background: (ROLE_COLORS[role] || ROLE_COLORS.Internal).text, color: '#fff' }
                : { background: (ROLE_COLORS[role] || ROLE_COLORS.Internal).bg, color: (ROLE_COLORS[role] || ROLE_COLORS.Internal).text, border: `1px solid ${(ROLE_COLORS[role] || ROLE_COLORS.Internal).border}` }}
            >
              {role}
            </button>
          ))}
        </div>
        <span className="text-[11px] text-slate-400">Only Internal and Collaborators can see and add internal notes on the history below.</span>
      </div>
      )}
      <div className="flex flex-wrap items-center gap-2">
        {mode === 'compare' && hasVersions && (
            <>
              {/* Side A */}
              <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2 py-1 shadow-sm">
                <span className="text-[10px] font-bold text-[#1B4F89] mr-0.5">A</span>
                <select
                  value={entryA.key}
                  onChange={e => { setVerAKey(e.target.value); setComparePageA(''); }}
                  className="rounded-md border-0 bg-transparent text-xs text-slate-700 outline-none cursor-pointer pr-1"
                >
                  {timelineNewestFirst.map(e => (
                    <option key={e.key} value={e.key}>{entryOptionLabel(e)}</option>
                  ))}
                </select>
                {pagesA.length > 1 && (
                  <>
                    <span className="text-slate-300 text-xs">·</span>
                    <select
                      value={validPageA}
                      onChange={e => setComparePageA(e.target.value)}
                      className="rounded-md border-0 bg-transparent text-xs text-[#1B4F89] font-semibold outline-none cursor-pointer"
                    >
                      {pagesA.map(p => (
                        <option key={p.key} value={p.key}>{p.label}{pagesWithMarkingsA.has(p.key) ? ' ●' : ''}</option>
                      ))}
                    </select>
                  </>
                )}
              </div>

              <span className="text-xs text-slate-400">vs</span>

              {/* Side B */}
              <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2 py-1 shadow-sm">
                <span className="text-[10px] font-bold text-[#059669] mr-0.5">B</span>
                <select
                  value={entryB.key}
                  onChange={e => { setVerBKey(e.target.value); setComparePageB(''); }}
                  className="rounded-md border-0 bg-transparent text-xs text-slate-700 outline-none cursor-pointer pr-1"
                >
                  {timelineNewestFirst.map(e => (
                    <option key={e.key} value={e.key}>{entryOptionLabel(e)}</option>
                  ))}
                </select>
                {pagesB.length > 1 && (
                  <>
                    <span className="text-slate-300 text-xs">·</span>
                    <select
                      value={validPageB}
                      onChange={e => setComparePageB(e.target.value)}
                      className="rounded-md border-0 bg-transparent text-xs text-[#059669] font-semibold outline-none cursor-pointer"
                    >
                      {pagesB.map(p => (
                        <option key={p.key} value={p.key}>{p.label}{pagesWithMarkingsB.has(p.key) ? ' ●' : ''}</option>
                      ))}
                    </select>
                  </>
                )}
              </div>

              <button type="button" onClick={swap} className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50">Swap</button>
            </>
        )}
        {mode === 'compare' && !hasVersions && <span className="text-xs text-slate-400">Only one version on file — version compare unlocks once a second upload exists.</span>}

        {mode === 'markup' && hasVersions && markupEntry && (
          <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2 py-1 shadow-sm">
            <span className="text-[11px] font-semibold text-slate-500 mr-0.5">Version:</span>
            <select
              value={markupEntry.key}
              onChange={e => { setMarkupVersionKey(e.target.value); setMarkupPageKey(''); }}
              className="rounded-md border-0 bg-transparent text-xs text-slate-700 outline-none cursor-pointer pr-1"
            >
              {uploadEntries.map(e => (
                <option key={e.key} value={e.key}>{`v${e.uploadIdx + 1}`}</option>
              ))}
            </select>
            {markupPages.length > 1 && (
              <>
                <span className="text-slate-300 text-xs">·</span>
                <select
                  value={validMarkupPage}
                  onChange={e => setMarkupPageKey(e.target.value)}
                  className="rounded-md border-0 bg-transparent text-xs text-[#1B4F89] font-semibold outline-none cursor-pointer"
                >
                  {markupPages.map(p => (
                    <option key={p.key} value={p.key}>{p.label}{markupPagesWithMarkings.has(p.key) ? ' ●' : ''}</option>
                  ))}
                </select>
              </>
            )}
          </div>
        )}
        {mode === 'markup' && !hasVersions && <span className="text-xs text-slate-400">Only one version on file — markup unlocks once a second upload exists.</span>}

        <div className="ml-auto flex flex-wrap gap-0.5 rounded-lg border border-slate-200 bg-white p-0.5">
          {[['compare', 'Compare'], ['markup', 'Markup'], ['review', `Final Review${latestActiveLayers.length > 0 ? ` (${latestActiveLayers.length})` : ''}`]].map(([key, label]) => (
            <button
              key={key}
              type="button"
              disabled={(key === 'markup' && !hasVersions) || (key === 'review' && !latestRev)}
              onClick={() => setMode(key)}
              className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors disabled:opacity-30 disabled:cursor-not-allowed ${mode === key ? 'bg-[#1B4F89] text-white' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {mode === 'compare' && (() => {
        const allShapesA = hasVersions ? slotA.shapesForEntry(entryA) : [];
        const allShapesB = hasVersions ? slotB.shapesForEntry(entryB) : [];

        // Per-side page resolution using the independent states
        const pageInfoA = pagesA.find(o => o.key === validPageA) || pagesA[0];
        const pageInfoB = pagesB.find(o => o.key === validPageB) || pagesB[0];

        const shapesA = allShapesA.filter(s => normalPageKey(s) === validPageA);
        const shapesB = allShapesB.filter(s => normalPageKey(s) === validPageB);

        const bgSvgA = (validPageA && pageInfoA?.sheet)
          ? <SheetPreviewSVG sheet={pageInfoA.sheet} title={pageInfoA.title} fileName={pageInfoA.fileName} />
          : null;
        const bgSvgB = (validPageB && pageInfoB?.sheet)
          ? <SheetPreviewSVG sheet={pageInfoB.sheet} title={pageInfoB.title} fileName={pageInfoB.fileName} />
          : null;

        return (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-0.5 rounded-lg border border-slate-200 bg-slate-50 p-0.5 w-fit">
            {[['side', 'Side by side'], ['slider', 'Slider'], ['diff', 'Diff highlight'], ['upload', 'Upload & Diff']].map(([key, label]) => (
              <button
                key={key}
                type="button"
                disabled={!hasVersions && key !== 'upload'}
                onClick={() => setCompareView(key)}
                className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors disabled:opacity-30 disabled:cursor-not-allowed ${compareView === key ? 'bg-[#1B4F89] text-white' : 'text-slate-500 hover:bg-slate-50'}`}
              >
                {label}
              </button>
            ))}
          </div>

          {compareView === 'side' && hasVersions && (
            <div className="flex flex-wrap gap-3">
              <div>
                <ZoomPanViewer>
                  <div className="relative">
                    {bgSvgA || <DocumentPreviewSVG plan={plan} revision={revA} meters={metersA} />}
                    <AnnotationLayer shapes={shapesA} interactive={false} />
                  </div>
                </ZoomPanViewer>
                <p className="mt-1 text-[11px] text-slate-500">{revA.author} · {revA.date}</p>
                <LayersPanel revision={{ ...revA, displayVersion: `v${entryA.uploadIdx + 1}` }} layers={layersForPage(entryA.baseVersion, validPageA)} visible={slotA.visibleLayers} onToggle={slotA.toggleLayer} onToggleAll={slotA.toggleAllLayers} onAddClick={sentStatus[entryA.baseVersion] ? null : () => { setMarkupVersionKey(entryA.baseVersion); setMarkupPageKey(validPageA); setMode('markup'); }} />
              </div>
              <div>
                <ZoomPanViewer>
                  <div className="relative">
                    {bgSvgB || <DocumentPreviewSVG plan={plan} revision={revB} meters={metersB} />}
                    <AnnotationLayer shapes={shapesB} interactive={false} />
                  </div>
                </ZoomPanViewer>
                <p className="mt-1 text-[11px] text-slate-500">{revB.author} · {revB.date}</p>
                <LayersPanel revision={{ ...revB, displayVersion: `v${entryB.uploadIdx + 1}` }} layers={layersForPage(entryB.baseVersion, validPageB)} visible={slotB.visibleLayers} onToggle={slotB.toggleLayer} onToggleAll={slotB.toggleAllLayers} onAddClick={sentStatus[entryB.baseVersion] ? null : () => { setMarkupVersionKey(entryB.baseVersion); setMarkupPageKey(validPageB); setMode('markup'); }} />
              </div>
            </div>
          )}

          {compareView === 'slider' && hasVersions && (
            <>
              <CompareSlider
                plan={plan}
                revA={revA}
                revB={revB}
                metersA={metersA}
                metersB={metersB}
                shapesA={shapesA}
                shapesB={shapesB}
                bgA={bgSvgA}
                bgB={bgSvgB}
              />
              <p className="text-[11px] text-slate-400">Drag the slider to reveal each side's markup. To toggle extra layers on or off, switch to Side by side or Diff highlight.</p>
            </>
          )}

          {compareView === 'diff' && hasVersions && (
            <div>
              <ZoomPanViewer>
                <div className="relative">
                  {bgSvgB || <DocumentPreviewSVG plan={plan} revision={revB} meters={metersB} prevMeters={metersA} />}
                  <AnnotationLayer shapes={shapesB} interactive={false} />
                </div>
              </ZoomPanViewer>
              <p className="mt-1 text-[11px] text-slate-500">Red zone = area changed between {revA.displayVersion} and {revB.displayVersion}</p>
              <LayersPanel revision={{ ...revB, displayVersion: `v${entryB.uploadIdx + 1}` }} layers={layersForPage(entryB.baseVersion, validPageB)} visible={slotB.visibleLayers} onToggle={slotB.toggleLayer} onToggleAll={slotB.toggleAllLayers} onAddClick={sentStatus[entryB.baseVersion] ? null : () => { setMarkupVersionKey(entryB.baseVersion); setMarkupPageKey(validPageB); setMode('markup'); }} />
            </div>
          )}

          {compareView === 'upload' && <UploadDiffTool />}
        </div>
        );
      })()}

      {mode === 'markup' && hasVersions && markupEntry && (
        <div className="space-y-2">
          {markupLocked ? (
            <p className="rounded-lg bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-700">
              {markupRevision.displayVersion} was already sent to the applicant — wait for the new version upload before adding more markups.
            </p>
          ) : (
            <>
              <MarkupEditor
                key={`${markupRevision.version}-${validMarkupPage}`}
                plan={plan}
                revision={markupRevision}
                meters={markupMeters}
                nextLetter={markupNextLetter}
                initialPageKey={validMarkupPage}
                existingShapes={markupExistingShapes}
                onSave={(entry) => { onAddAnnotation(markupRevision.version, entry); markupSlot.toggleLayer(`${markupRevision.version}:${markupNextLetter}`); setMode('compare'); }}
                onCancel={() => setMode('compare')}
              />
              <LayersPanel revision={markupRevision} layers={markupExisting} visible={markupSlot.visibleLayers} onToggle={markupSlot.toggleLayer} onToggleAll={markupSlot.toggleAllLayers} onAddClick={null} />
            </>
          )}
        </div>
      )}

      {mode === 'review' && selectedPermitId && latestRev && (
        <div className="space-y-3">
          <ReviewTab
            plan={plan}
            revision={latestRev}
            displayVersion={`v${revisions.length}`}
            meters={setbackMetersForStep(plan.id, revisions.length - 1)}
            pageOptions={pagesForEntry({ baseVersion: latestRev.version })}
            layers={latestLayers}
            canEdit={true}
            reviewLock={latestReviewLock}
            onStartReview={() => onStartReview(latestRev.version)}
            sentInfo={latestSentInfo}
            hasLayers={latestHasLayers}
            onSend={() => onSendToApplicant(latestRev.version)}
            newVersionFile={newVersionFile}
            onChooseNewVersionFile={setNewVersionFile}
            newVersionComment={newVersionComment}
            onChangeNewVersionComment={setNewVersionComment}
            onSubmitNewVersion={submitNewVersion}
            nextVersionLabel={`v${revisions.length + 1}`}
            onAddAnnotation={(entry) => onAddAnnotation(latestRev.version, entry)}
            onEditLayer={(letter, patch) => onUpdateAnnotation(latestRev.version, letter, { ...patch, editedBy: CURRENT_USER.name, editedAt: TODAY })}
            onRetract={(letter) => onUpdateAnnotation(latestRev.version, letter, { retracted: true, retractedBy: CURRENT_USER.name, retractedAt: TODAY })}
            onRestore={(letter) => onUpdateAnnotation(latestRev.version, letter, { retracted: false, retractedBy: null, retractedAt: null })}
          />
        </div>
      )}

      {hasVersions && (
        <div>
          <p className="text-xs font-semibold text-[#1B4F89] mb-1.5">Change history</p>
          {logEntries.length > 0 ? (
            <ChangeHistoryTable
              entries={logEntries}
              canSeeInternalNotes={canSeeInternalNotes}
              comments={internalComments}
              onAddComment={onAddComment}
            />
          ) : (
            <p className="text-xs text-slate-400">No changes recorded between these versions.</p>
          )}
        </div>
      )}
    </div>
  );
}

function derivePermitSteps(status) {
  const base = [
    { id: 1, label: 'Submitted' },
    { id: 2, label: 'Doc Review' },
    { id: 3, label: 'Inspection' },
    { id: 4, label: 'Dept Review' },
    { id: 5, label: 'Decision' },
  ];
  const map = {
    'Approved':  ['completed', 'completed', 'completed', 'completed', 'completed'],
    'Completed': ['completed', 'completed', 'completed', 'completed', 'completed'],
    'Archived':  ['completed', 'completed', 'completed', 'completed', 'completed'],
    'In Review': ['completed', 'completed', 'completed', 'current',   'pending'],
    'Active':    ['completed', 'completed', 'current',   'pending',   'pending'],
    'On Hold':   ['completed', 'completed', 'blocked',   'pending',   'pending'],
  };
  const statuses = map[status] || map['Active'];
  return base.map((step, i) => ({ ...step, status: statuses[i] }));
}

function PlanCard({ plan, isExpanded, onToggle, onCompare, extraFiles, extraRevisions }) {
  const [activeTab, setActiveTab] = useState('permits');
  const [expandedPermit,      setExpandedPermit]      = useState(null);
  const [permitActiveTabMap,  setPermitActiveTabMap]  = useState({});
  const [permitStepsMap,      setPermitStepsMap]      = useState({});
  const [showAddStepFor,      setShowAddStepFor]      = useState(null);
  const [modalAction,         setModalAction]         = useState(null);
  const [modalStep,           setModalStep]           = useState(null);

  function handlePermitAction(type, step) { setModalAction(type); setModalStep(step); }
  function handleModalClose()             { setModalAction(null); setModalStep(null); }

  function getPermitSteps(permit) {
    return permitStepsMap[permit.id] || derivePermitSteps(permit.status);
  }

  function handleAddPermitStep(permitId, baseSteps, { label, actionType, assignee, position }) {
    const newStep = { id: Date.now(), label, status: 'pending', actor: assignee || null, date: null, actionType: actionType || undefined };
    const arr = [...baseSteps];
    const insertAt = position != null ? position - 1 : arr.length;
    arr.splice(insertAt, 0, newStep);
    setPermitStepsMap(prev => ({ ...prev, [permitId]: arr }));
    setShowAddStepFor(null);
  }

  return (
    <>
    <WorkflowActionModal actionType={modalAction} step={modalStep} onClose={handleModalClose} />
    <article className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full text-left p-4 hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#edf7ff]">
              <FolderPlanIcon className="h-5 w-5 text-[#1B4F89]" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-slate-400">{plan.id}</span>
                <StatusBadge status={plan.status} />
              </div>
              <p className="mt-1 text-sm font-semibold text-slate-900">{plan.name}</p>
              <p className="text-xs text-slate-500 mt-0.5">{plan.description}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {plan.roles.map((r) => <RoleBadge key={r} role={r} />)}
              </div>
            </div>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1.5">
            <span className="rounded-full bg-[#f4fbff] border border-[#d7ebfb] px-2.5 py-1 text-xs font-semibold text-[#1B4F89]">
              {plan.permits.length} permit{plan.permits.length !== 1 ? 's' : ''}
            </span>
            <div className="flex items-center gap-1 text-xs text-slate-400">
              <ClockIcon className="h-3.5 w-3.5" />
              {plan.date}
            </div>
            <ChevronDownIcon className={`h-4 w-4 text-slate-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
          </div>
        </div>
      </button>

      {isExpanded && (
        <div className="border-t border-slate-100">
          {/* Tabs + action buttons in one row */}
          <div className="flex items-center justify-between border-b border-slate-100 pl-4 pr-3 overflow-x-auto">
            <div className="flex gap-0.5">
              {PLAN_TABS.map(({ key, label, Icon }) => {
                const counts = {
                  permits: plan.permits.length,
                  history: plan.history?.length,
                  inspections: plan.inspections?.length,
                  revisions: plan.revisions?.length,
                  files: plan.files?.length,
                  compare: plan.revisions?.length > 1 ? plan.revisions.length : undefined,
                };
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setActiveTab(key); }}
                    className={`flex shrink-0 items-center gap-1.5 border-b-2 px-3 py-2.5 text-xs font-semibold transition-colors ${
                      activeTab === key
                        ? 'border-[#1B4F89] text-[#1B4F89]'
                        : 'border-transparent text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                    {counts[key] > 0 && (
                      <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${activeTab === key ? 'bg-[#edf7ff] text-[#1B4F89]' : 'bg-slate-100 text-slate-500'}`}>
                        {counts[key]}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <div className="flex shrink-0 items-center gap-1.5 pl-3">
              <button type="button" className="rounded-lg bg-[#1B4F89] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#163a66] transition-colors">View Full Plan</button>
              <button type="button" className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Export</button>
              <button type="button" className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Share</button>
            </div>
          </div>

          {/* Officer bar */}
          <div className="px-4 pt-2 pb-1">
            <span className="text-xs text-slate-400">Review officer: <span className="font-semibold text-slate-600">{plan.officer}</span></span>
          </div>

          {/* Tab content */}
          <div className="px-4 py-3 space-y-2">
            {activeTab === 'permits' && plan.permits.map((permit) => {
              const isPermitOpen = expandedPermit === permit.id;
              const steps = getPermitSteps(permit);
              const completedCount = steps.filter(s => s.status === 'completed').length;
              return (
                <div key={permit.id} className="rounded-xl border border-slate-100 overflow-hidden">
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setExpandedPermit(isPermitOpen ? null : permit.id); }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 gap-3 text-left transition-colors ${isPermitOpen ? 'bg-[#edf7ff]' : 'bg-slate-50 hover:bg-[#f4fbff]'}`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-xs font-mono text-slate-400 shrink-0">{permit.id}</span>
                      <span className="text-sm text-slate-700 truncate">{permit.name}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex items-center gap-1.5">
                        <div className="w-12 h-1 rounded-full bg-slate-200 overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${Math.round((completedCount / steps.length) * 100)}%`,
                              background: permit.status === 'Approved' || permit.status === 'Completed' ? '#22c55e' : '#22A6DE',
                            }}
                          />
                        </div>
                        <span className="text-[10px] text-slate-400">{completedCount}/{steps.length}</span>
                      </div>
                      <span className="text-xs text-slate-500">{permit.department}</span>
                      <StatusBadge status={permit.status} />
                      <ChevronDownIcon className={`h-3.5 w-3.5 text-slate-400 transition-transform ${isPermitOpen ? 'rotate-180' : ''}`} />
                    </div>
                  </button>

                  {isPermitOpen && (() => {
                    const permitTab = permitActiveTabMap[permit.id] || 'steps';
                    const permitInspections = (plan.inspections || []).filter(ins => ins.permitId === permit.id);
                    const permitRevisions   = (plan.revisions   || []).filter(r   => r.permitId   === permit.id);
                    const permitFiles       = (plan.files       || []).filter(f   => f.permitId   === permit.id);
                    const PERMIT_TABS = [
                      { key: 'steps',       label: 'Steps',       Icon: PermitListIcon, count: steps.length },
                      { key: 'history',     label: 'History',     Icon: HistoryIcon,    count: permit.events?.length || 0 },
                      { key: 'revisions',   label: 'Revisions',   Icon: RevisionsIcon,  count: permitRevisions.length },
                      { key: 'inspections', label: 'Inspections', Icon: InspectionIcon, count: permitInspections.length },
                      { key: 'files',       label: 'Files',       Icon: AttachIcon,     count: permitFiles.length },
                    ];
                    return (
                      <div className="border-t border-[#d7ebfb] bg-[#f8fbff]">
                        <div className="flex gap-0.5 border-b border-[#d7ebfb] px-4 overflow-x-auto">
                          {PERMIT_TABS.map(({ key, label, Icon, count }) => (
                            <button
                              key={key}
                              type="button"
                              onClick={(e) => { e.stopPropagation(); setPermitActiveTabMap(prev => ({ ...prev, [permit.id]: key })); }}
                              className={`flex shrink-0 items-center gap-1.5 border-b-2 px-3 py-2 text-xs font-semibold transition-colors ${
                                permitTab === key
                                  ? 'border-[#1B4F89] text-[#1B4F89]'
                                  : 'border-transparent text-slate-500 hover:text-slate-800'
                              }`}
                            >
                              <Icon className="h-3.5 w-3.5" />
                              {label}
                              {count > 0 && (
                                <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${permitTab === key ? 'bg-[#edf7ff] text-[#1B4F89]' : 'bg-slate-100 text-slate-500'}`}>
                                  {count}
                                </span>
                              )}
                            </button>
                          ))}
                        </div>
                        <div className="px-4 py-3 space-y-3">
                          {permitTab === 'steps' && (
                            <div>
                              <WorkflowStepper
                                steps={steps}
                                onAction={handlePermitAction}
                                onAddStep={() => setShowAddStepFor(permit.id)}
                              />
                              {showAddStepFor === permit.id && (
                                <AddStepForm
                                  steps={steps}
                                  onSave={(data) => handleAddPermitStep(permit.id, steps, data)}
                                  onCancel={() => setShowAddStepFor(null)}
                                />
                              )}
                            </div>
                          )}
                          {permitTab === 'history' && (
                            permit.events && permit.events.length > 0
                              ? <div className="bg-white rounded-xl border border-slate-100 p-3">
                                  {permit.events.map((ev, i) => <ActivityEventRow key={i} ev={ev} />)}
                                </div>
                              : <p className="text-xs text-slate-400 py-2">No activity recorded yet.</p>
                          )}
                          {permitTab === 'inspections' && (
                            permitInspections.length > 0
                              ? <div className="space-y-2">{permitInspections.map(item => <InspectionRow key={item.id} item={item} />)}</div>
                              : <p className="text-xs text-slate-400 py-2">No inspections linked to this permit.</p>
                          )}
                          {permitTab === 'revisions' && (
                            permitRevisions.length > 0
                              ? <div className="space-y-2">{permitRevisions.map((item, i) => <RevisionRow key={i} item={item} />)}</div>
                              : <p className="text-xs text-slate-400 py-2">No revisions for this permit.</p>
                          )}
                          {permitTab === 'files' && (
                            permitFiles.length > 0
                              ? <div className="space-y-2">{permitFiles.map((file, i) => <FileRow key={i} item={file} plan={plan} onCompare={onCompare} extraRevisions={extraRevisions} />)}</div>
                              : <p className="text-xs text-slate-400 py-2">No files attached to this permit.</p>
                          )}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              );
            })}

            {activeTab === 'history' && (
              <div className="pt-1">
                {plan.history?.map((event, i) => <TimelineEvent key={i} event={event} />)}
              </div>
            )}

            {activeTab === 'inspections' && (
              <div className="space-y-2">
                {plan.inspections?.map((item) => <InspectionRow key={item.id} item={item} />)}
              </div>
            )}

            {activeTab === 'revisions' && (
              <div className="space-y-2">
                {plan.revisions?.map((item, i) => <RevisionRow key={i} item={item} />)}
              </div>
            )}

            {activeTab === 'files' && (
              <div className="space-y-4">
                {groupFilesByPermit([...(plan.files || []), ...(extraFiles || [])], plan.permits).map(group => (
                  <div key={group.key}>
                    <p className="mb-1.5 text-xs font-semibold text-[#1B4F89]">{group.label}</p>
                    <div className="space-y-2">
                      {group.files.map((item, i) => <FileRow key={i} item={item} plan={plan} onCompare={onCompare} extraRevisions={extraRevisions} />)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </article>
    </>
  );
}

function PlanHistoryItem({ item }) {
  return (
    <div className="flex gap-4 pb-5 last:pb-0">
      <div className="flex flex-col items-center">
        <div className={`h-3 w-3 rounded-full border-2 ${item.status === 'Completed' ? 'border-green-400 bg-green-100' : 'border-slate-300 bg-white'}`} />
        <div className="mt-1 flex-1 w-px bg-slate-200 last:hidden" style={{ minHeight: 24 }} />
      </div>
      <div className="pb-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-slate-400">{item.id}</span>
          <StatusBadge status={item.status} />
        </div>
        <p className="mt-0.5 text-sm font-medium text-slate-800">{item.name}</p>
        <p className="text-xs text-slate-500">{item.date} · {item.permits} permits · {item.department}</p>
      </div>
    </div>
  );
}

// Worked example of the full review process, seeded on PLN-001's Foundation &
// Excavation Permit (PR-1048): the applicant's v1 submission gets marked up
// and measured by internal reviewers across three sub-versions — v1 (a), v1
// (b), v1 (c) — is sent to the applicant, and the applicant's real v2
// resubmission already on file (raw key 'v3') shows the setback corrected
// from 3m to 5m exactly as the internal markups requested.
const EXAMPLE_ANNOTATIONS_PLN_001 = {
  v1: [
    {
      letter: 'a', session: 1, kind: 'markup',
      author: 'J. Morales', role: 'Planning Officer', color: '#1B4F89',
      date: '2026-06-02', time: '10:15 AM',
      note: 'East boundary setback looks tighter than code allows — flagging for engineering to confirm before this goes further.',
      shapes: [
        { type: 'rect', x: 239, y: 90, w: 13, h: 90, color: '#1B4F89', strokeWidth: 2, texture: 'none', author: 'J. Morales', role: 'Planning Officer', date: '2026-06-02', label: 'Check setback' },
      ],
    },
    {
      letter: 'b', session: 2, kind: 'measurement',
      author: 'T. Ng', role: 'Engineering', color: '#0891b2',
      date: '2026-06-03', time: '02:40 PM',
      note: 'Measured the east boundary setback directly on the sheet: 3m. Code minimum for this zone is 5m.',
      shapes: [
        { type: 'measure-line', x1: 240, y1: 150, x2: 252, y2: 150, color: '#0891b2', distance: 3 },
      ],
    },
    {
      letter: 'c', session: 3, kind: 'markup',
      author: 'M. Rivera', role: 'Inspections', color: '#7e22ce',
      date: '2026-06-04', time: '09:05 AM',
      note: 'Added the required 5m setback line. Please move the east wall back to this line and resubmit.',
      shapes: [
        { type: 'arrow', x1: 240, y1: 200, x2: 210, y2: 200, color: '#7e22ce', strokeWidth: 2, author: 'M. Rivera', role: 'Inspections', date: '2026-06-04', label: 'Move to 5m line' },
      ],
    },
  ],
  // v3 is PR-1048's current latest upload (not yet sent) — used to demo the
  // Review tab out of the box with several markups still open, one already
  // withdrawn, so a reviewer can see edit/delete/restore and Send to
  // applicant without having to draw anything first.
  v3: [
    {
      letter: 'a', session: 1, kind: 'markup',
      author: 'J. Morales', role: 'Planning Officer', color: '#1B4F89',
      date: '2026-06-06', time: '09:12 AM',
      note: 'Landscaping buffer along the west edge looks narrower than the 2m minimum — please confirm on next submission.',
      shapes: [
        { type: 'rect', x: 25, y: 260, w: 55, h: 14, color: '#1B4F89', strokeWidth: 2, texture: 'none', author: 'J. Morales', role: 'Planning Officer', date: '2026-06-06', label: 'Check buffer width' },
      ],
    },
    {
      letter: 'b', session: 2, kind: 'measurement',
      author: 'T. Ng', role: 'Engineering', color: '#0891b2',
      date: '2026-06-06', time: '11:30 AM',
      note: 'Measured the west landscaping buffer directly on the sheet: 1.4m. Code minimum for this zone is 2m.',
      shapes: [
        { type: 'measure-line', x1: 30, y1: 260, x2: 30, y2: 225, color: '#0891b2', distance: 1.4 },
      ],
    },
    {
      letter: 'c', session: 3, kind: 'markup',
      author: 'M. Rivera', role: 'Inspections', color: '#7e22ce',
      date: '2026-06-07', time: '08:50 AM',
      note: 'Parking count checked against the approved site plan — correct, no further action needed here.',
      shapes: [
        { type: 'arrow', x1: 110, y1: 280, x2: 140, y2: 280, color: '#7e22ce', strokeWidth: 2, author: 'M. Rivera', role: 'Inspections', date: '2026-06-07', label: 'Parking OK' },
      ],
      retracted: true,
      retractedBy: 'M. Rivera',
      retractedAt: '2026-06-07',
    },
    {
      letter: 'd', session: 4, kind: 'markup',
      author: 'M. Rivera', role: 'Inspections', color: '#7e22ce',
      date: '2026-06-07', time: '10:20 AM',
      note: 'Retail entry door swings inward on this sheet — code requires it to swing outward for egress. Please correct.',
      shapes: [
        { type: 'rect', x: 165, y: 95, w: 50, h: 35, color: '#7e22ce', strokeWidth: 2, texture: 'none', author: 'M. Rivera', role: 'Inspections', date: '2026-06-07', label: 'Fix door swing' },
      ],
    },
    {
      letter: 'e', session: 5, kind: 'measurement',
      author: 'T. Ng', role: 'Engineering', color: '#0891b2',
      date: '2026-06-07', time: '01:15 PM',
      note: 'Corridor width measured at 4.2m between Units A and the core — matches the approved plan, no issue.',
      shapes: [
        { type: 'measure-line', x1: 165, y1: 150, x2: 210, y2: 150, color: '#0891b2', distance: 4.2 },
      ],
    },
    {
      letter: 'f', session: 6, kind: 'markup',
      author: 'J. Morales', role: 'Planning Officer', color: '#1B4F89',
      date: '2026-06-08', time: '08:40 AM',
      note: 'Confirm the fire-rated wall assembly between Core and Units A is called out on the structural sheet.',
      shapes: [
        { type: 'arrow', x1: 130, y1: 170, x2: 155, y2: 170, color: '#1B4F89', strokeWidth: 2, author: 'J. Morales', role: 'Planning Officer', date: '2026-06-08', label: 'Confirm fire rating' },
      ],
    },
    {
      letter: 'g', session: 7, kind: 'markup',
      author: 'City Fire Unit A', role: 'Fire Dept', color: '#dc2626',
      date: '2026-06-08', time: '11:05 AM',
      note: 'Missing accessible route signage near Units B — add to the next revision before resubmission.',
      shapes: [
        { type: 'icon', x: 70, y: 230, size: 24, icon: '⚠️', color: '#dc2626', author: 'City Fire Unit A', role: 'Fire Dept', date: '2026-06-08', label: 'Missing signage' },
      ],
    },
    {
      letter: 'h', session: 8, kind: 'markup',
      author: 'M. Rivera', role: 'Inspections', color: '#7e22ce',
      date: '2026-06-09', time: '09:30 AM',
      note: 'Confirm one of the marked parking stalls is designated ADA-accessible per the site plan requirements.',
      shapes: [
        { type: 'rect', x: 150, y: 270, w: 30, h: 12, color: '#7e22ce', strokeWidth: 2, texture: 'none', author: 'M. Rivera', role: 'Inspections', date: '2026-06-09', label: 'Mark ADA stall' },
      ],
    },
    // Every markup so far lived on the Schematic view — these five are
    // spread across different sheet pages, so the Review tab's page
    // dropdown and per-page layer filtering both have something to show.
    {
      letter: 'i', session: 9, kind: 'markup',
      author: 'J. Morales', role: 'Planning Officer', color: '#1B4F89',
      date: '2026-06-09', time: '10:05 AM',
      note: 'Fire lane clearance along the north edge looks under the 6m minimum — confirm dimensions on resubmission.',
      shapes: [
        { type: 'rect', x: 60, y: 140, w: 90, h: 20, color: '#1B4F89', strokeWidth: 2, texture: 'none', page: 'SP-01', author: 'J. Morales', role: 'Planning Officer', date: '2026-06-09', label: 'Check fire lane width' },
      ],
    },
    {
      letter: 'j', session: 10, kind: 'markup',
      author: 'T. Ng', role: 'Engineering', color: '#0891b2',
      date: '2026-06-09', time: '02:30 PM',
      note: 'Rooftop mechanical unit setback from the parapet edge needs a dimension called out here.',
      shapes: [
        { type: 'arrow', x1: 90, y1: 120, x2: 120, y2: 140, color: '#0891b2', strokeWidth: 2, page: 'SP-08', author: 'T. Ng', role: 'Engineering', date: '2026-06-09', label: 'Dimension setback' },
      ],
    },
    {
      letter: 'k', session: 11, kind: 'markup',
      author: 'M. Rivera', role: 'Inspections', color: '#7e22ce',
      date: '2026-06-10', time: '09:15 AM',
      note: 'Confirm the accessible entrance ramp slope does not exceed 1:12 per code — not dimensioned on this sheet.',
      shapes: [
        { type: 'rect', x: 40, y: 200, w: 60, h: 18, color: '#7e22ce', strokeWidth: 2, texture: 'none', page: 'SP-10', author: 'M. Rivera', role: 'Inspections', date: '2026-06-10', label: 'Check ramp slope' },
      ],
    },
    {
      letter: 'l', session: 12, kind: 'markup',
      author: 'City Fire Unit A', role: 'Fire Dept', color: '#dc2626',
      date: '2026-06-10', time: '11:40 AM',
      note: 'No fire lane signage shown at the P1 garage entrance — add before resubmission.',
      shapes: [
        { type: 'icon', x: 130, y: 90, size: 24, icon: '⚠️', color: '#dc2626', page: 'SP-15', author: 'City Fire Unit A', role: 'Fire Dept', date: '2026-06-10', label: 'Missing fire lane signage' },
      ],
    },
    {
      letter: 'm', session: 13, kind: 'measurement',
      author: 'T. Ng', role: 'Engineering', color: '#0891b2',
      date: '2026-06-10', time: '03:50 PM',
      note: 'Egress corridor width measured at 1.2m on this sheet — code requires 1.5m minimum for this occupancy.',
      shapes: [
        { type: 'measure-line', x1: 70, y1: 180, x2: 70, y2: 230, color: '#0891b2', page: 'SP-23', distance: 1.2 },
      ],
    },
    {
      letter: 'n', session: 14, kind: 'markup',
      author: 'J. Morales', role: 'Planning Officer', color: '#1B4F89',
      date: '2026-06-11', time: '09:20 AM',
      note: 'Unit A layout on the typical floor plan does not match the ground floor core position — confirm alignment between sheets.',
      shapes: [
        { type: 'rect', x: 150, y: 90, w: 60, h: 30, color: '#1B4F89', strokeWidth: 2, texture: 'none', page: 'SP-02', author: 'J. Morales', role: 'Planning Officer', date: '2026-06-11', label: 'Check core alignment' },
      ],
    },
    {
      letter: 'o', session: 15, kind: 'markup',
      author: 'M. Rivera', role: 'Inspections', color: '#7e22ce',
      date: '2026-06-11', time: '11:50 AM',
      note: 'East elevation shows a window opening within 1m of the property line — verify fire-rating requirement for this facade.',
      shapes: [
        { type: 'arrow', x1: 100, y1: 140, x2: 130, y2: 160, color: '#7e22ce', strokeWidth: 2, page: 'SP-06', author: 'M. Rivera', role: 'Inspections', date: '2026-06-11', label: 'Check window fire rating' },
      ],
    },
    {
      letter: 'p', session: 16, kind: 'measurement',
      author: 'T. Ng', role: 'Engineering', color: '#0891b2',
      date: '2026-06-12', time: '08:15 AM',
      note: 'Section B-B shows a 2.6m floor-to-ceiling clearance at the mezzanine — confirm this meets the minimum for occupied space.',
      shapes: [
        { type: 'measure-line', x1: 120, y1: 100, x2: 120, y2: 150, color: '#0891b2', page: 'SP-12', distance: 2.6 },
      ],
    },
    {
      letter: 'q', session: 17, kind: 'markup',
      author: 'City Fire Unit A', role: 'Fire Dept', color: '#dc2626',
      date: '2026-06-12', time: '02:05 PM',
      note: 'Fire compartmentation boundary on this sheet does not extend through the mechanical shaft — close the gap before resubmission.',
      shapes: [
        { type: 'icon', x: 140, y: 180, size: 24, icon: '⚠️', color: '#dc2626', page: 'SP-24', author: 'City Fire Unit A', role: 'Fire Dept', date: '2026-06-12', label: 'Compartment gap' },
      ],
    },
    {
      letter: 'r', session: 18, kind: 'markup',
      author: 'J. Morales', role: 'Planning Officer', color: '#1B4F89',
      date: '2026-06-12', time: '04:30 PM',
      note: 'Basement level plan is missing a dimension for the drive aisle width near the loading dock — add before resubmission.',
      shapes: [
        { type: 'rect', x: 60, y: 220, w: 70, h: 20, color: '#1B4F89', strokeWidth: 2, texture: 'none', page: 'SP-09', author: 'J. Morales', role: 'Planning Officer', date: '2026-06-12', label: 'Dimension drive aisle' },
      ],
    },
  ],
};

const EXAMPLE_SENT_STATUS_PLN_001 = {
  v1: { date: '2026-06-04', time: '04:30 PM', by: 'J. Morales' },
};

// v3 is already claimed in this example, matching its pre-seeded markups
// above — otherwise the demo would show open markings on a version nobody
// has started reviewing yet.
const EXAMPLE_REVIEW_LOCK_PLN_001 = {
  v3: { by: 'J. Morales', date: '2026-06-06', time: '09:00 AM' },
};

function PlansScreen({ onBack }) {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [activeTab, setActiveTab] = useState('active');
  const [expandedPlan, setExpandedPlan] = useState(null);
  const [roleFilter, setRoleFilter] = useState('All');
  const [directoryRole, setDirectoryRole] = useState(null);
  const [compareTarget, setCompareTarget] = useState(null); // { plan, permitId }
  const [annotationsByPlan, setAnnotationsByPlan] = useState({ 'PLN-001': EXAMPLE_ANNOTATIONS_PLN_001 }); // { [planId]: { [baseVersion]: [{ letter, session, author, role, color, date, time, note, shapes }] } }
  const [sentStatusByPlan, setSentStatusByPlan] = useState({ 'PLN-001': EXAMPLE_SENT_STATUS_PLN_001 }); // { [planId]: { [baseVersion]: { date, time, by } } }
  const [reviewLockByPlan, setReviewLockByPlan] = useState({ 'PLN-001': EXAMPLE_REVIEW_LOCK_PLN_001 }); // { [planId]: { [baseVersion]: { by, date, time } } } — who has a version claimed for review
  const [extraRevisionsByPlan, setExtraRevisionsByPlan] = useState({}); // { [planId]: [revision, …] } — new versions uploaded by the applicant during this session
  const [extraFilesByPlan, setExtraFilesByPlan] = useState({}); // { [planId]: [file, …] } — keeps Files in sync with each new version, so the list never skips from v1 straight to a later version
  const [internalCommentsByPlan, setInternalCommentsByPlan] = useState({}); // { [planId]: { [rowKey]: [{ author, role, date, time, text }] } } — private discussion on a history row, visible only to Internal/Collaborators

  // Internal review queue: every saved markup or measurement on a base
  // version (v1, v2…) becomes its own new sub-version letter in order —
  // v1 (a), v1 (b), v1 (c), v1 (d)… — regardless of whether it was a markup
  // or a measurement. Each entry keeps a session number, the acting user,
  // and a timestamp so the full review history can be reconstructed.
  function handleAddAnnotation(planId, baseVersion, entry) {
    setAnnotationsByPlan(prev => {
      const planAnnotations = prev[planId] || {};
      const existing = planAnnotations[baseVersion] || [];
      const letter = String.fromCharCode(97 + existing.length);
      const newLayer = { ...entry, letter, session: existing.length + 1 };
      return { ...prev, [planId]: { ...planAnnotations, [baseVersion]: [...existing, newLayer] } };
    });
  }

  // Patches a single layer in place — used for editing its note and for
  // soft-deleting it (retracted: true). Retraction never removes the row:
  // it stays in the change history for audit purposes, just excluded from
  // the active review view and from the shapes rendered on top of the sheet.
  function handleUpdateAnnotation(planId, baseVersion, letter, patch) {
    setAnnotationsByPlan(prev => {
      const planAnnotations = prev[planId] || {};
      const existing = planAnnotations[baseVersion] || [];
      const updated = existing.map(l => (l.letter === letter ? { ...l, ...patch } : l));
      return { ...prev, [planId]: { ...planAnnotations, [baseVersion]: updated } };
    });
  }

  // Once internal review is done, the marked-up version is sent to the
  // external applicant for them to act on. This closes the review round for
  // that base version until the applicant uploads a new file (the next
  // base version, e.g. v2).
  function handleSendToApplicant(planId, baseVersion) {
    const now = new Date();
    setSentStatusByPlan(prev => ({
      ...prev,
      [planId]: {
        ...(prev[planId] || {}),
        [baseVersion]: { date: TODAY, time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), by: CURRENT_USER.name },
      },
    }));
  }

  // Claims a version for review — until this is called, no one can mark it
  // up, which is what keeps two internal reviewers from editing the same
  // version at once.
  function handleStartReview(planId, baseVersion) {
    const now = new Date();
    setReviewLockByPlan(prev => ({
      ...prev,
      [planId]: {
        ...(prev[planId] || {}),
        [baseVersion]: { by: CURRENT_USER.name, date: TODAY, time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
      },
    }));
  }

  function handleAddRevision(planId, revision) {
    setExtraRevisionsByPlan(prev => ({ ...prev, [planId]: [...(prev[planId] || []), revision] }));
  }

  function handleAddFile(planId, file) {
    setExtraFilesByPlan(prev => ({ ...prev, [planId]: [...(prev[planId] || []), file] }));
  }

  // Internal/Collaborators-only discussion thread attached to one row of the
  // change history. Requesters, Contractors and Stakeholders never receive
  // this prop, so there is nothing in the DOM for them to see.
  function handleAddComment(planId, rowKey, text) {
    const now = new Date();
    setInternalCommentsByPlan(prev => {
      const planComments = prev[planId] || {};
      const existing = planComments[rowKey] || [];
      const newComment = { author: CURRENT_USER.name, role: CURRENT_USER.role, date: TODAY, time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), text };
      return { ...prev, [planId]: { ...planComments, [rowKey]: [...existing, newComment] } };
    });
  }

  const activePlans = useMemo(() => [
    {
      id: 'PLN-001',
      name: 'Downtown Mixed-Use Development',
      description: 'Multi-department review for commercial and residential mixed-use tower.',
      status: 'In Review',
      date: '2026-06-01',
      officer: 'J. Morales',
      roles: ['Internal', 'Collaborators', 'Requesters', 'Contractors'],
      permits: [
        { id: 'PR-1048', name: 'Foundation & Excavation Permit', department: 'Construction', status: 'Approved', events: [
          { date: '2026-06-01', time: '09:00', type: 'submit',     event: 'Permit submitted',                  actor: 'Metro Build Group' },
          { date: '2026-06-03', time: '10:00', type: 'review',     event: 'Document review passed',            actor: 'J. Morales' },
          { date: '2026-06-07', time: '14:00', type: 'inspection', event: 'Foundation depth inspection passed', actor: 'M. Rivera', note: 'Depth meets code. Soil compaction satisfactory.' },
          { date: '2026-06-07', time: '16:30', type: 'approval',   event: 'Permit approved',                  actor: 'J. Morales' },
        ]},
        { id: 'PR-1052', name: 'Electrical Infrastructure', department: 'Engineering', status: 'In Review', events: [
          { date: '2026-06-01', time: '10:30', type: 'submit',     event: 'Permit submitted',                                actor: 'Metro Build Group' },
          { date: '2026-06-03', time: '11:00', type: 'review',     event: 'Documents accepted',                             actor: 'J. Morales' },
          { date: '2026-06-08', time: '09:15', type: 'inspection', event: 'Conduit inspection failed — floors 3–5',          actor: 'T. Ng', note: 'NEC clearance not met. Re-inspection required.' },
          { date: '2026-06-09', time: '11:42', type: 'review',     event: 'Sent for secondary review',                      actor: 'J. Morales', note: 'Structural load calculations require external verification.' },
        ]},
        { id: 'PR-1060', name: 'Fire Suppression System', department: 'Firefighters', status: 'Active', events: [
          { date: '2026-06-01', time: '09:00', type: 'submit',   event: 'Permit submitted',                 actor: 'Metro Build Group' },
          { date: '2026-06-03', time: '14:20', type: 'comment',  event: 'Specs flagged as incomplete',      actor: 'City Fire Unit A', note: 'Missing sprinkler density table for floors 8–22.' },
          { date: '2026-06-04', time: '09:00', type: 'request',  event: 'Revised specs requested',          actor: 'J. Morales' },
          { date: '2026-06-12', time: '—',     type: 'inspection', event: 'Dry-run inspection scheduled',   actor: 'A. Watts', note: 'Pending applicant resubmission.' },
        ]},
        { id: 'PR-1061', name: 'Occupancy & Health Compliance', department: 'Health', status: 'Active', events: [
          { date: '2026-06-01', time: '09:00', type: 'submit',  event: 'Permit submitted',         actor: 'Metro Build Group' },
          { date: '2026-06-05', time: '10:00', type: 'review',  event: 'Initial review started',   actor: 'R. Chen', note: 'Awaiting fire suppression sign-off before health inspection.' },
        ]},
      ],
      history: [
        { date: '2026-06-09', time: '11:42', event: 'Engineering permit sent for secondary review', user: 'J. Morales', type: 'review', note: 'Structural load calculations require verification by external consultant.' },
        { date: '2026-06-08', time: '09:15', event: 'Site inspection scheduled for Jun 12', user: 'R. Chen', type: 'inspection' },
        { date: '2026-06-07', time: '16:30', event: 'Foundation permit approved', user: 'J. Morales', type: 'approval' },
        { date: '2026-06-05', time: '10:00', event: 'Revised site plan uploaded by Metro Build Group', user: 'Metro Build Group', type: 'upload' },
        { date: '2026-06-03', time: '14:20', event: 'Comment: fire suppression specs incomplete', user: 'City Fire Unit A', type: 'comment', note: 'Missing sprinkler density table for floors 8–22.' },
        { date: '2026-06-01', time: '08:55', event: 'Plan submitted for multi-department review', user: 'Metro Build Group', type: 'submit' },
      ],
      inspections: [
        { id: 'INS-041', name: 'Foundation Depth Verification', inspector: 'M. Rivera', department: 'Construction', date: '2026-06-07', result: 'Passed', notes: 'Depth meets code requirements. Soil compaction satisfactory.', permitId: 'PR-1048' },
        { id: 'INS-042', name: 'Electrical Conduit Rough-In', inspector: 'T. Ng', department: 'Engineering', date: '2026-06-08', result: 'Failed', notes: 'Conduit spacing on floors 3–5 does not meet NEC clearance. Re-inspection required.', permitId: 'PR-1052' },
        { id: 'INS-043', name: 'Fire Suppression Dry Run', inspector: 'A. Watts', department: 'Firefighters', date: '2026-06-12', result: 'Pending', notes: null, permitId: 'PR-1060' },
      ],
      revisions: [
        { version: 'v6', permitId: 'PR-1052', date: '2026-06-09', author: 'Metro Build Group', summary: 'Conduit layout resubmitted after failed inspection', status: 'Pending', changes: 'Conduit spacing on floors 3–5 corrected to meet NEC clearance; structural load calculations sent for external verification.' },
        { version: 'v4', permitId: 'PR-1060', date: '2026-06-06', author: 'Metro Build Group', summary: 'Revised fire suppression layout resubmitted', status: 'Pending', changes: 'Added sprinkler density table for floors 8–22 per fire department request. Awaiting dry-run inspection.' },
        { version: 'v8', permitId: 'PR-1061', date: '2026-06-05', author: 'Metro Build Group', summary: 'Compliance package under initial review', status: 'Pending', changes: 'Awaiting fire suppression permit sign-off before occupancy review can proceed.' },
        { version: 'v3', permitId: 'PR-1048', date: '2026-06-05', author: 'Metro Build Group', summary: 'Updated site plan with revised setbacks', status: 'Approved', changes: 'East boundary setback increased from 3m to 5m per council feedback.' },
        { version: 'v2', permitId: 'PR-1060', date: '2026-06-03', author: 'Metro Build Group', summary: 'Fire suppression layout resubmission', status: 'Rejected', changes: 'Sprinkler density table still missing. Returned to applicant.' },
        { version: 'v7', permitId: 'PR-1061', date: '2026-06-01', author: 'Metro Build Group', summary: 'Initial occupancy & health compliance package submitted', status: 'Draft', changes: null },
        { version: 'v5', permitId: 'PR-1052', date: '2026-06-01', author: 'Metro Build Group', summary: 'Initial electrical infrastructure submission', status: 'Draft', changes: null },
        { version: 'v1', permitId: 'PR-1048', date: '2026-06-01', author: 'Metro Build Group', summary: 'Initial plan package submission', status: 'Draft', changes: null },
      ],
      files: [
        { name: 'v1', permitId: 'PR-1048', version: 'v1', type: 'PDF', size: '3.9 MB', category: 'Site Plans', uploadedBy: 'Metro Build Group', date: '2026-06-01',
          pages: [
            { sheet: 'SP-01', title: 'Site Plan Overview' },
            { sheet: 'SP-02', title: 'Typical Floor Plan · Levels 3–15' },
            { sheet: 'SP-03', title: 'North Elevation' },
            { sheet: 'SP-04', title: 'Foundation Detail — Section A-A' },
            { sheet: 'SP-05', title: 'South Elevation' },
            { sheet: 'SP-06', title: 'East Elevation' },
            { sheet: 'SP-07', title: 'West Elevation' },
            { sheet: 'SP-08', title: 'Roof Plan' },
            { sheet: 'SP-09', title: 'Basement Level Plan' },
            { sheet: 'SP-10', title: 'Ground Floor Plan' },
            { sheet: 'SP-11', title: 'Mezzanine Level Plan' },
            { sheet: 'SP-12', title: 'Section B-B · Longitudinal' },
            { sheet: 'SP-13', title: 'Section C-C · Transverse' },
            { sheet: 'SP-14', title: 'Staircase & Lift Core Detail' },
            { sheet: 'SP-15', title: 'Parking Level P1 Layout' },
            { sheet: 'SP-16', title: 'Parking Level P2 Layout' },
            { sheet: 'SP-17', title: 'Façade Details — Curtain Wall' },
            { sheet: 'SP-18', title: 'Façade Details — Cladding Panels' },
            { sheet: 'SP-19', title: 'Mechanical Room Layout' },
            { sheet: 'SP-20', title: 'Electrical Room & Riser Diagram' },
            { sheet: 'SP-21', title: 'Drainage & Stormwater Plan' },
            { sheet: 'SP-22', title: 'Landscaping & Hardscape Plan' },
            { sheet: 'SP-23', title: 'Accessibility & Egress Plan' },
            { sheet: 'SP-24', title: 'Fire Compartmentation Plan' },
          ]
        },
        { name: 'v2', permitId: 'PR-1048', version: 'v3', type: 'PDF', size: '4.2 MB', category: 'Site Plans', uploadedBy: 'Metro Build Group', date: '2026-06-05',
          pages: [
            { sheet: 'SP-01', title: 'Site Plan Overview' },
            { sheet: 'SP-02', title: 'Typical Floor Plan · Levels 3–15' },
            { sheet: 'SP-03', title: 'North Elevation' },
            { sheet: 'SP-04', title: 'Foundation Detail — Section A-A' },
            { sheet: 'SP-05', title: 'South Elevation' },
            { sheet: 'SP-06', title: 'East Elevation' },
            { sheet: 'SP-07', title: 'West Elevation' },
            { sheet: 'SP-08', title: 'Roof Plan' },
            { sheet: 'SP-09', title: 'Basement Level Plan' },
            { sheet: 'SP-10', title: 'Ground Floor Plan' },
            { sheet: 'SP-11', title: 'Mezzanine Level Plan' },
            { sheet: 'SP-12', title: 'Section B-B · Longitudinal' },
            { sheet: 'SP-13', title: 'Section C-C · Transverse' },
            { sheet: 'SP-14', title: 'Staircase & Lift Core Detail' },
            { sheet: 'SP-15', title: 'Parking Level P1 Layout' },
            { sheet: 'SP-16', title: 'Parking Level P2 Layout' },
            { sheet: 'SP-17', title: 'Façade Details — Curtain Wall' },
            { sheet: 'SP-18', title: 'Façade Details — Cladding Panels (revised)' },
            { sheet: 'SP-19', title: 'Mechanical Room Layout' },
            { sheet: 'SP-20', title: 'Electrical Room & Riser Diagram' },
            { sheet: 'SP-21', title: 'Drainage & Stormwater Plan (updated setbacks)' },
            { sheet: 'SP-22', title: 'Landscaping & Hardscape Plan' },
            { sheet: 'SP-23', title: 'Accessibility & Egress Plan' },
            { sheet: 'SP-24', title: 'Fire Compartmentation Plan' },
          ]
        },
        { name: 'Structural_Calculations.pdf', permitId: 'PR-1048', type: 'PDF', size: '2.8 MB', category: 'Engineering', uploadedBy: 'BridgeWorks Engineering', date: '2026-06-04',
          pages: [
            { sheet: 'SC-01', title: 'Cover & Project Summary' },
            { sheet: 'SC-02', title: 'Load Analysis' },
            { sheet: 'SC-03', title: 'Beam & Column Schedule' },
            { sheet: 'SC-04', title: 'Foundation Calculations' },
            { sheet: 'SC-05', title: 'Connection Details' },
            { sheet: 'SC-06', title: 'Soil Report Summary' },
          ]
        },
        { name: 'Electrical_Layout_v2.dwg', permitId: 'PR-1052', type: 'DWG', size: '1.1 MB', category: 'Engineering', uploadedBy: 'Metro Build Group', date: '2026-06-03' },
        { name: 'Insurance_Certificate_2026.pdf', permitId: 'PR-1061', type: 'PDF', size: '310 KB', category: 'Compliance', uploadedBy: 'Metro Build Group', date: '2026-06-01' },
        { name: 'Contractor_License_Metro.pdf', permitId: 'PR-1061', type: 'PDF', size: '180 KB', category: 'Compliance', uploadedBy: 'Metro Build Group', date: '2026-06-01' },
        { name: 'Inspection_Photos_Jun7.zip', permitId: 'PR-1048', type: 'ZIP', size: '18.4 MB', category: 'Inspections', uploadedBy: 'M. Rivera', date: '2026-06-07' },
      ],
    },
    {
      id: 'PLN-002',
      name: 'Riverside Park Expansion',
      description: 'Public green space expansion requiring zoning, environmental, and safety approvals.',
      status: 'Active',
      date: '2026-06-04',
      officer: 'S. Alvarez',
      roles: ['Internal', 'Collaborators'],
      permits: [
        { id: 'PR-1050', name: 'Land Use & Zoning Variance', department: 'Planning', status: 'In Review', events: [
          { date: '2026-06-04', time: '11:10', type: 'submit',  event: 'Zoning variance submitted',            actor: 'N. District Planning' },
          { date: '2026-06-06', time: '15:45', type: 'upload',  event: 'Environmental impact report uploaded', actor: 'N. District Planning' },
          { date: '2026-06-07', time: '09:30', type: 'review',  event: 'Documents accepted — review started', actor: 'S. Alvarez' },
          { date: '2026-06-09', time: '13:00', type: 'review',  event: 'Sent to council for vote',            actor: 'S. Alvarez', note: 'Council session June 18. Outcome unlocks remaining permits.' },
        ]},
        { id: 'PR-1055', name: 'Utility Relocation', department: 'Engineering', status: 'Active', events: [
          { date: '2026-06-04', time: '11:10', type: 'submit',  event: 'Utility relocation plan submitted',   actor: 'N. District Planning' },
          { date: '2026-06-07', time: '09:30', type: 'approval', event: 'Relocation plan accepted',           actor: 'S. Alvarez' },
          { date: '2026-06-08', time: '—',     type: 'inspection', event: 'Underground utility mapping — Pending', actor: 'T. Ng', note: 'Inspection scheduled, results pending.' },
        ]},
        { id: 'PR-1056', name: 'Public Safety Access', department: 'Firefighters', status: 'Active', events: [
          { date: '2026-06-04', time: '11:10', type: 'submit',  event: 'Safety access permit submitted',      actor: 'N. District Planning' },
          { date: '2026-06-05', time: '10:00', type: 'review',  event: 'Initial review — pending zoning outcome', actor: 'S. Alvarez', note: 'Blocked until council approves zoning variance.' },
        ]},
      ],
      history: [
        { date: '2026-06-09', time: '13:00', event: 'Zoning variance sent to council for vote', user: 'S. Alvarez', type: 'review', note: 'Council session scheduled June 18. Outcome will unlock remaining permits.' },
        { date: '2026-06-07', time: '09:30', event: 'Utility relocation plan accepted', user: 'S. Alvarez', type: 'approval' },
        { date: '2026-06-06', time: '15:45', event: 'Environmental impact report uploaded', user: 'North District Planning', type: 'upload' },
        { date: '2026-06-04', time: '11:10', event: 'Plan initiated by North District Planning Office', user: 'North District Planning', type: 'submit' },
      ],
      inspections: [
        { id: 'INS-050', name: 'Wetland Buffer Compliance', inspector: 'P. Santos', department: 'Planning', date: '2026-06-06', result: 'Passed', notes: 'Buffer zone maintained at 30m. No encroachment.', permitId: 'PR-1050' },
        { id: 'INS-051', name: 'Underground Utility Mapping', inspector: 'T. Ng', department: 'Engineering', date: '2026-06-08', result: 'Pending', notes: null, permitId: 'PR-1055' },
      ],
      revisions: [
        { version: 'v2', permitId: 'PR-1050', date: '2026-06-06', author: 'North District Planning', summary: 'Environmental report added to package', status: 'Approved', changes: 'Full EIA report appended. Species impact section updated.' },
        { version: 'v1', permitId: 'PR-1050', date: '2026-06-04', author: 'North District Planning', summary: 'Initial zoning variance application', status: 'Draft', changes: null },
      ],
      files: [
        { name: 'Environmental_Impact_Report.pdf', permitId: 'PR-1050', type: 'PDF', size: '6.7 MB', category: 'Environmental', uploadedBy: 'North District Planning', date: '2026-06-06' },
        { name: 'Zoning_Variance_Application.pdf', permitId: 'PR-1050', type: 'PDF', size: '1.4 MB', category: 'Permits', uploadedBy: 'North District Planning', date: '2026-06-04' },
        { name: 'Utility_Relocation_Plan.dwg', permitId: 'PR-1055', type: 'DWG', size: '980 KB', category: 'Engineering', uploadedBy: 'North District Planning', date: '2026-06-05' },
        { name: 'Park_Layout_Master.pdf', permitId: 'PR-1050', type: 'PDF', size: '3.1 MB', category: 'Site Plans', uploadedBy: 'North District Planning', date: '2026-06-04' },
      ],
    },
    {
      id: 'PLN-003',
      name: 'Community Health Center Renovation',
      description: 'Facility upgrade including structural, sanitation, and emergency systems.',
      status: 'On Hold',
      date: '2026-05-28',
      officer: 'R. Chen',
      roles: ['Internal', 'Requesters', 'Contractors'],
      permits: [
        { id: 'PR-1051', name: 'Structural Modification', department: 'Construction', status: 'On Hold', events: [
          { date: '2026-05-28', time: '08:20', type: 'submit',     event: 'Permit submitted',                        actor: 'Green Valley Clinic' },
          { date: '2026-05-30', time: '11:00', type: 'inspection', event: 'Preliminary site walkthrough',            actor: 'R. Chen', note: 'Pre-1980 materials flagged — asbestos assessment required.' },
          { date: '2026-06-04', time: '14:00', type: 'rejection',  event: 'Structural inspection failed',            actor: 'M. Rivera', note: 'Load-bearing wall removal not compliant with updated seismic code.' },
          { date: '2026-06-06', time: '10:15', type: 'blocked',    event: 'Permit placed on hold',                   actor: 'R. Chen', note: 'Awaiting abatement assessment. ETA: June 20.' },
        ]},
        { id: 'PR-1057', name: 'Sanitation & HVAC Update', department: 'Health', status: 'Active', events: [
          { date: '2026-05-28', time: '08:20', type: 'submit',     event: 'Permit submitted',                        actor: 'Green Valley Clinic' },
          { date: '2026-06-02', time: '09:30', type: 'inspection', event: 'Sanitation baseline inspection passed',   actor: 'L. Park', note: 'Existing plumbing meets code. HVAC ducting replacement approved.' },
          { date: '2026-06-02', time: '09:30', type: 'approval',   event: 'HVAC permit accepted and active',        actor: 'R. Chen' },
        ]},
      ],
      history: [
        { date: '2026-06-06', time: '10:15', event: 'Plan placed on hold pending asbestos report', user: 'R. Chen', type: 'status', note: 'Pre-1980 construction materials flagged during preliminary inspection. Abatement assessment required before work can proceed.' },
        { date: '2026-06-04', time: '14:00', event: 'Structural inspection failed', user: 'M. Rivera', type: 'rejection', note: 'Load-bearing wall removal plan not compliant with updated seismic code.' },
        { date: '2026-06-02', time: '09:30', event: 'HVAC permit accepted and active', user: 'R. Chen', type: 'approval' },
        { date: '2026-05-30', time: '11:00', event: 'Initial site walkthrough completed', user: 'R. Chen', type: 'inspection' },
        { date: '2026-05-28', time: '08:20', event: 'Plan submitted by Green Valley Clinic', user: 'Green Valley Clinic', type: 'submit' },
      ],
      inspections: [
        { id: 'INS-060', name: 'Pre-Renovation Structural Assessment', inspector: 'M. Rivera', department: 'Construction', date: '2026-06-04', result: 'Failed', notes: 'Seismic upgrade required for load-bearing wall removal. New structural drawings needed.', permitId: 'PR-1051' },
        { id: 'INS-061', name: 'Sanitation System Baseline', inspector: 'L. Park', department: 'Health', date: '2026-06-02', result: 'Passed', notes: 'Existing plumbing meets current code. HVAC ducting replacement approved.', permitId: 'PR-1057' },
      ],
      revisions: [
        { version: 'v2', permitId: 'PR-1051', date: '2026-06-05', author: 'Green Valley Clinic', summary: 'Asbestos abatement plan added', status: 'Pending', changes: 'Third-party abatement contractor engaged. Report ETA: June 20.' },
        { version: 'v1', permitId: 'PR-1051', date: '2026-05-28', author: 'Green Valley Clinic', summary: 'Original renovation scope submission', status: 'Draft', changes: null },
      ],
      files: [
        { name: 'Renovation_Scope_v1.pdf', permitId: 'PR-1051', type: 'PDF', size: '2.0 MB', category: 'Permits', uploadedBy: 'Green Valley Clinic', date: '2026-05-28' },
        { name: 'Structural_Assessment_Fail_Report.pdf', permitId: 'PR-1051', type: 'PDF', size: '1.2 MB', category: 'Inspections', uploadedBy: 'M. Rivera', date: '2026-06-04' },
        { name: 'Asbestos_Abatement_Plan_Draft.pdf', permitId: 'PR-1051', type: 'PDF', size: '540 KB', category: 'Compliance', uploadedBy: 'Green Valley Clinic', date: '2026-06-05' },
        { name: 'HVAC_Replacement_Specs.pdf', permitId: 'PR-1057', type: 'PDF', size: '880 KB', category: 'Engineering', uploadedBy: 'Green Valley Clinic', date: '2026-05-28' },
      ],
    },
    {
      id: 'PLN-004',
      name: 'Industrial Zone Re-zoning Package',
      description: 'Re-classification of industrial parcels to mixed commercial/light-industrial.',
      status: 'Active',
      date: '2026-06-07',
      officer: 'L. Torres',
      roles: ['Internal', 'Collaborators', 'Requesters', 'Contractors'],
      permits: [
        { id: 'PR-1062', name: 'Zoning Re-classification', department: 'Planning', status: 'Active', events: [
          { date: '2026-06-07', time: '08:45', type: 'submit',  event: 'Permit submitted',                   actor: 'BridgeWorks Engineering' },
          { date: '2026-06-07', time: '14:15', type: 'review',  event: 'Environmental review initiated',     actor: 'L. Torres', note: 'Awaiting hazmat and traffic clearances before zoning can proceed.' },
        ]},
        { id: 'PR-1063', name: 'Environmental Impact Review', department: 'Engineering', status: 'Active', events: [
          { date: '2026-06-07', time: '08:45', type: 'submit',     event: 'Environmental study submitted',      actor: 'BridgeWorks Engineering' },
          { date: '2026-06-07', time: '14:15', type: 'review',     event: 'Phase 1 environmental review started', actor: 'L. Torres' },
          { date: '2026-06-09', time: '16:00', type: 'inspection', event: 'Soil contamination screening — Pending', actor: 'A. Watts', note: 'Lab results for parcels 14, 17, 21 pending. ETA June 13.' },
        ]},
        { id: 'PR-1064', name: 'Traffic & Access Study', department: 'Construction', status: 'In Review', events: [
          { date: '2026-06-07', time: '08:45', type: 'submit',     event: 'Traffic study submitted',             actor: 'BridgeWorks Engineering' },
          { date: '2026-06-08', time: '09:00', type: 'inspection', event: 'Traffic volume count — Main Ave passed', actor: 'D. Kim', note: 'Peak-hour volume within capacity. No signal upgrade required.' },
          { date: '2026-06-08', time: '10:30', type: 'review',     event: 'Peer review requested',               actor: 'L. Torres' },
          { date: '2026-06-08', time: '—',     type: 'revision',   event: 'Updated traffic study uploaded (v2)', actor: 'BridgeWorks Engineering', note: 'Added AM/PM split counts for 5 intersections.' },
        ]},
        { id: 'PR-1065', name: 'Hazmat Clearance', department: 'Firefighters', status: 'In Review', events: [
          { date: '2026-06-07', time: '08:45', type: 'submit',     event: 'Hazmat clearance request submitted',  actor: 'BridgeWorks Engineering' },
          { date: '2026-06-09', time: '16:00', type: 'inspection', event: 'Hazmat site assessment underway',     actor: 'City Fire Unit A', note: '3 parcels flagged for legacy chemical storage. Results expected June 13.' },
        ]},
        { id: 'PR-1066', name: 'Noise & Air Quality', department: 'Health', status: 'Active', events: [
          { date: '2026-06-07', time: '08:45', type: 'submit',     event: 'Noise & air quality permit submitted', actor: 'BridgeWorks Engineering' },
          { date: '2026-06-08', time: '09:00', type: 'inspection', event: 'Ambient noise baseline completed',    actor: 'L. Park', note: 'Daytime avg 58 dB. Within residential-adjacent threshold.' },
          { date: '2026-06-08', time: '09:00', type: 'approval',   event: 'Baseline measurement approved',      actor: 'L. Torres' },
        ]},
      ],
      history: [
        { date: '2026-06-09', time: '16:00', event: 'Hazmat site assessment underway', user: 'City Fire Unit A', type: 'inspection', note: '3 parcels flagged for legacy chemical storage. Results expected June 13.' },
        { date: '2026-06-08', time: '10:30', event: 'Traffic study peer review requested', user: 'L. Torres', type: 'review' },
        { date: '2026-06-08', time: '09:00', event: 'Noise baseline measurement completed', user: 'L. Park', type: 'status' },
        { date: '2026-06-07', time: '14:15', event: 'Environmental review initiated', user: 'L. Torres', type: 'review' },
        { date: '2026-06-07', time: '08:45', event: 'Full re-zoning package submitted', user: 'BridgeWorks Engineering', type: 'submit' },
      ],
      inspections: [
        { id: 'INS-070', name: 'Soil Contamination Screening', inspector: 'A. Watts', department: 'Firefighters', date: '2026-06-09', result: 'Pending', notes: 'Lab results pending for parcels 14, 17, and 21.', permitId: 'PR-1065' },
        { id: 'INS-071', name: 'Traffic Volume Count — Main Ave', inspector: 'D. Kim', department: 'Construction', date: '2026-06-08', result: 'Passed', notes: 'Peak-hour volume within projected capacity. No signal upgrade required.', permitId: 'PR-1064' },
        { id: 'INS-072', name: 'Ambient Noise Baseline', inspector: 'L. Park', department: 'Health', date: '2026-06-08', result: 'Passed', notes: 'Daytime average 58 dB. Within residential-adjacent threshold.', permitId: 'PR-1066' },
      ],
      revisions: [
        { version: 'v2', permitId: 'PR-1064', date: '2026-06-08', author: 'BridgeWorks Engineering', summary: 'Traffic study updated with peak-hour data', status: 'Pending', changes: 'Added AM/PM split counts for 5 intersections adjacent to rezoned parcels.' },
        { version: 'v1', permitId: 'PR-1062', date: '2026-06-07', author: 'BridgeWorks Engineering', summary: 'Initial re-zoning application package', status: 'Draft', changes: null },
      ],
      files: [
        { name: 'Rezoning_Application_Package.pdf', permitId: 'PR-1062', type: 'PDF', size: '5.5 MB', category: 'Permits', uploadedBy: 'BridgeWorks Engineering', date: '2026-06-07' },
        { name: 'Environmental_Study_Phase1.pdf', permitId: 'PR-1063', type: 'PDF', size: '3.8 MB', category: 'Environmental', uploadedBy: 'BridgeWorks Engineering', date: '2026-06-07' },
        { name: 'Traffic_Study_v2.xlsx', permitId: 'PR-1064', type: 'XLSX', size: '740 KB', category: 'Engineering', uploadedBy: 'BridgeWorks Engineering', date: '2026-06-08' },
        { name: 'Parcel_Map_Industrial_Zone.dwg', permitId: 'PR-1062', type: 'DWG', size: '2.1 MB', category: 'Site Plans', uploadedBy: 'BridgeWorks Engineering', date: '2026-06-07' },
        { name: 'Noise_Baseline_Report.pdf', permitId: 'PR-1066', type: 'PDF', size: '620 KB', category: 'Health', uploadedBy: 'L. Park', date: '2026-06-08' },
        { name: 'Hazmat_Screening_Protocol.pdf', permitId: 'PR-1065', type: 'PDF', size: '480 KB', category: 'Safety', uploadedBy: 'City Fire Unit A', date: '2026-06-09' },
      ],
    },
  ], []);

  const historyPlans = useMemo(() => [
    {
      id: 'PLN-H01',
      name: 'Central Library Roof Repair',
      description: 'Emergency roof replacement and waterproofing for the main public library.',
      status: 'Completed',
      date: '2026-04-15',
      officer: 'J. Morales',
      roles: ['Internal', 'Contractors'],
      permits: [
        { id: 'PR-0901', name: 'Structural Roof Permit', department: 'Construction', status: 'Approved' },
        { id: 'PR-0902', name: 'Waterproofing Compliance', department: 'Engineering', status: 'Approved' },
        { id: 'PR-0903', name: 'Public Safety Closure', department: 'Firefighters', status: 'Approved' },
      ],
      history: [
        { date: '2026-04-15', time: '16:00', event: 'Plan closed — all permits approved', user: 'J. Morales', type: 'approval' },
        { date: '2026-04-12', time: '10:30', event: 'Final inspection passed', user: 'M. Rivera', type: 'inspection' },
        { date: '2026-04-05', time: '09:00', event: 'Waterproofing layer approved', user: 'T. Ng', type: 'approval' },
        { date: '2026-03-28', time: '11:15', event: 'Roof permit submitted', user: 'Metro Build Group', type: 'submit' },
      ],
      inspections: [
        { id: 'INS-010', name: 'Roof Structural Integrity', inspector: 'M. Rivera', department: 'Construction', date: '2026-04-12', result: 'Passed', notes: 'All load points within tolerance. Drainage slope approved.' },
        { id: 'INS-011', name: 'Waterproofing Membrane', inspector: 'T. Ng', department: 'Engineering', date: '2026-04-05', result: 'Passed', notes: 'Membrane applied correctly. No gaps detected.' },
      ],
      revisions: [
        { version: 'v2', permitId: 'PR-0901', date: '2026-04-02', author: 'Metro Build Group', summary: 'Updated drainage layout', status: 'Approved', changes: 'Added secondary drain on north face per inspector feedback.' },
        { version: 'v1', permitId: 'PR-0901', date: '2026-03-28', author: 'Metro Build Group', summary: 'Initial roof repair submission', status: 'Approved', changes: null },
      ],
      files: [
        { name: 'Roof_Permit_Approved.pdf', permitId: 'PR-0901', type: 'PDF', size: '1.1 MB', category: 'Permits', uploadedBy: 'Metro Build Group', date: '2026-03-28' },
        { name: 'Final_Inspection_Report.pdf', permitId: 'PR-0901', type: 'PDF', size: '820 KB', category: 'Inspections', uploadedBy: 'M. Rivera', date: '2026-04-12' },
        { name: 'Waterproofing_Specs.pdf', permitId: 'PR-0902', type: 'PDF', size: '640 KB', category: 'Engineering', uploadedBy: 'Metro Build Group', date: '2026-04-02' },
      ],
    },
    {
      id: 'PLN-H02',
      name: 'School District HVAC Upgrade',
      description: 'Full HVAC replacement across 4 district schools to meet energy efficiency standards.',
      status: 'Completed',
      date: '2026-03-22',
      officer: 'S. Alvarez',
      roles: ['Internal', 'Collaborators', 'Contractors'],
      permits: [
        { id: 'PR-0880', name: 'HVAC Installation Permit', department: 'Engineering', status: 'Approved' },
        { id: 'PR-0881', name: 'Electrical Load Update', department: 'Engineering', status: 'Approved' },
        { id: 'PR-0882', name: 'Air Quality Compliance', department: 'Health', status: 'Approved' },
        { id: 'PR-0883', name: 'Fire Suppression Integration', department: 'Firefighters', status: 'Approved' },
      ],
      history: [
        { date: '2026-03-22', time: '15:45', event: 'Plan completed — all 4 schools cleared', user: 'S. Alvarez', type: 'approval' },
        { date: '2026-03-20', time: '11:00', event: 'Air quality final check passed', user: 'L. Park', type: 'inspection' },
        { date: '2026-03-15', time: '09:30', event: 'Electrical load re-inspection passed', user: 'T. Ng', type: 'approval' },
        { date: '2026-03-08', time: '14:00', event: 'Electrical load test failed — resubmission required', user: 'T. Ng', type: 'rejection', note: 'Phase 3 panel overloaded at 94%. Load balancing needed.' },
        { date: '2026-02-20', time: '08:45', event: 'Plan submitted by district contractor', user: 'BridgeWorks Engineering', type: 'submit' },
      ],
      inspections: [
        { id: 'INS-020', name: 'HVAC Unit Installation', inspector: 'T. Ng', department: 'Engineering', date: '2026-03-10', result: 'Passed', notes: 'All 4 units installed per spec. Ductwork sealed.' },
        { id: 'INS-021', name: 'Electrical Load Test', inspector: 'T. Ng', department: 'Engineering', date: '2026-03-08', result: 'Failed', notes: 'Phase 3 overload. Rebalancing required.' },
        { id: 'INS-022', name: 'Electrical Load Re-test', inspector: 'T. Ng', department: 'Engineering', date: '2026-03-15', result: 'Passed', notes: 'Load balanced. All phases within limits.' },
        { id: 'INS-023', name: 'Air Quality Final Check', inspector: 'L. Park', department: 'Health', date: '2026-03-20', result: 'Passed', notes: 'CO2 and particulate levels within school occupancy standards.' },
      ],
      revisions: [
        { version: 'v3', permitId: 'PR-0881', date: '2026-03-12', author: 'BridgeWorks Engineering', summary: 'Electrical load rebalancing plan', status: 'Approved', changes: 'Phase 3 load redistributed across phases 1 and 2.' },
        { version: 'v2', permitId: 'PR-0880', date: '2026-03-01', author: 'BridgeWorks Engineering', summary: 'Updated ductwork routing', status: 'Approved', changes: null },
        { version: 'v1', permitId: 'PR-0880', date: '2026-02-20', author: 'BridgeWorks Engineering', summary: 'Initial HVAC upgrade submission', status: 'Approved', changes: null },
      ],
      files: [
        { name: 'HVAC_Installation_Final.pdf', permitId: 'PR-0880', type: 'PDF', size: '2.4 MB', category: 'Engineering', uploadedBy: 'BridgeWorks Engineering', date: '2026-03-10' },
        { name: 'Electrical_Load_Rebalance.xlsx', permitId: 'PR-0881', type: 'XLSX', size: '310 KB', category: 'Engineering', uploadedBy: 'BridgeWorks Engineering', date: '2026-03-12' },
        { name: 'AirQuality_Final_Report.pdf', permitId: 'PR-0882', type: 'PDF', size: '540 KB', category: 'Health', uploadedBy: 'L. Park', date: '2026-03-20' },
      ],
    },
    {
      id: 'PLN-H03',
      name: 'Waterfront Food Market',
      description: 'New open-air food market on the waterfront requiring zoning, health, and safety permits.',
      status: 'Completed',
      date: '2026-03-01',
      officer: 'R. Chen',
      roles: ['Internal', 'Requesters', 'Contractors'],
      permits: [
        { id: 'PR-0860', name: 'Land Use — Commercial Food', department: 'Planning', status: 'Approved' },
        { id: 'PR-0861', name: 'Food Handling License', department: 'Health', status: 'Approved' },
        { id: 'PR-0862', name: 'Structural Stall Permits', department: 'Construction', status: 'Approved' },
        { id: 'PR-0863', name: 'Fire Exit Compliance', department: 'Firefighters', status: 'Approved' },
        { id: 'PR-0864', name: 'Electrical — Vendor Hookups', department: 'Engineering', status: 'Approved' },
        { id: 'PR-0865', name: 'Wastewater Discharge', department: 'Health', status: 'Approved' },
      ],
      history: [
        { date: '2026-03-01', time: '14:00', event: 'All permits approved — market cleared to open', user: 'R. Chen', type: 'approval' },
        { date: '2026-02-25', time: '10:00', event: 'Fire exit walk-through passed', user: 'A. Watts', type: 'inspection' },
        { date: '2026-02-18', time: '13:30', event: 'Health compliance inspection passed', user: 'L. Park', type: 'inspection' },
        { date: '2026-02-10', time: '09:00', event: 'Structural stall inspection passed', user: 'M. Rivera', type: 'inspection' },
        { date: '2026-01-15', time: '08:30', event: 'Plan submitted by market operator', user: 'Green Valley Clinic', type: 'submit' },
      ],
      inspections: [
        { id: 'INS-030', name: 'Structural Stall Safety', inspector: 'M. Rivera', department: 'Construction', date: '2026-02-10', result: 'Passed', notes: 'All 24 stalls structurally sound. Wind load anchoring approved.' },
        { id: 'INS-031', name: 'Health & Sanitation', inspector: 'L. Park', department: 'Health', date: '2026-02-18', result: 'Passed', notes: 'Cold storage, handwashing, and wastewater systems compliant.' },
        { id: 'INS-032', name: 'Fire Exit & Egress', inspector: 'A. Watts', department: 'Firefighters', date: '2026-02-25', result: 'Passed', notes: '4 egress routes confirmed. Signage installed correctly.' },
      ],
      revisions: [
        { version: 'v2', permitId: 'PR-0862', date: '2026-02-05', author: 'North District Planning', summary: 'Updated stall layout for wider egress', status: 'Approved', changes: 'Central aisle widened from 2m to 3m per fire dept request.' },
        { version: 'v1', permitId: 'PR-0860', date: '2026-01-15', author: 'North District Planning', summary: 'Initial market layout submission', status: 'Approved', changes: null },
      ],
      files: [
        { name: 'Market_Layout_Final.pdf', permitId: 'PR-0862', type: 'PDF', size: '3.3 MB', category: 'Site Plans', uploadedBy: 'North District Planning', date: '2026-02-05' },
        { name: 'Health_Compliance_Certificate.pdf', permitId: 'PR-0861', type: 'PDF', size: '420 KB', category: 'Health', uploadedBy: 'L. Park', date: '2026-02-18' },
        { name: 'Fire_Egress_Sign_Off.pdf', permitId: 'PR-0863', type: 'PDF', size: '310 KB', category: 'Safety', uploadedBy: 'A. Watts', date: '2026-02-25' },
      ],
    },
    {
      id: 'PLN-H04',
      name: 'Emergency Road Closure — Bridge 7',
      description: 'Temporary closure and structural assessment of Bridge 7 after seismic event.',
      status: 'Archived',
      date: '2026-02-14',
      officer: 'L. Torres',
      roles: ['Internal', 'Collaborators'],
      permits: [
        { id: 'PR-0840', name: 'Emergency Road Closure', department: 'Construction', status: 'Approved' },
        { id: 'PR-0841', name: 'Emergency Safety Perimeter', department: 'Firefighters', status: 'Approved' },
      ],
      history: [
        { date: '2026-02-14', time: '18:00', event: 'Plan archived — bridge cleared for limited traffic', user: 'L. Torres', type: 'status' },
        { date: '2026-02-12', time: '15:00', event: 'Structural assessment completed — minor damage only', user: 'T. Ng', type: 'inspection' },
        { date: '2026-02-10', time: '07:30', event: 'Emergency closure activated', user: 'L. Torres', type: 'submit', note: 'M5.2 seismic event at 06:14. Closure triggered automatically per protocol.' },
      ],
      inspections: [
        { id: 'INS-040', name: 'Post-Seismic Structural Assessment', inspector: 'T. Ng', department: 'Engineering', date: '2026-02-12', result: 'Passed', notes: 'Minor surface cracking on north abutment. No structural compromise. Load limit reduced to 20t.' },
      ],
      revisions: [
        { version: 'v1', permitId: 'PR-0840', date: '2026-02-10', author: 'L. Torres', summary: 'Emergency closure plan activated', status: 'Approved', changes: null },
      ],
      files: [
        { name: 'Emergency_Closure_Order.pdf', permitId: 'PR-0840', type: 'PDF', size: '280 KB', category: 'Permits', uploadedBy: 'L. Torres', date: '2026-02-10' },
        { name: 'Bridge7_Structural_Assessment.pdf', permitId: 'PR-0840', type: 'PDF', size: '1.8 MB', category: 'Engineering', uploadedBy: 'T. Ng', date: '2026-02-12' },
      ],
    },
    {
      id: 'PLN-H05',
      name: 'South Side Rezoning Amendment',
      description: 'Rezoning of 8 parcels from residential R2 to mixed-use MX1.',
      status: 'Archived',
      date: '2026-01-30',
      officer: 'S. Alvarez',
      roles: ['Internal', 'Requesters'],
      permits: [
        { id: 'PR-0820', name: 'Zoning Amendment Application', department: 'Planning', status: 'Approved' },
        { id: 'PR-0821', name: 'Traffic Impact Study', department: 'Construction', status: 'Approved' },
        { id: 'PR-0822', name: 'Community Consultation Record', department: 'Planning', status: 'Approved' },
      ],
      history: [
        { date: '2026-01-30', time: '16:30', event: 'Rezoning archived — council vote passed 7-2', user: 'S. Alvarez', type: 'approval' },
        { date: '2026-01-28', time: '19:00', event: 'Council vote held', user: 'S. Alvarez', type: 'review', note: 'Motion carried 7-2. Amendment takes effect 2026-02-15.' },
        { date: '2026-01-15', time: '18:30', event: 'Public consultation meeting held', user: 'S. Alvarez', type: 'comment', note: '42 attendees. 6 formal objections filed and reviewed.' },
        { date: '2025-12-20', time: '10:00', event: 'Amendment application submitted', user: 'North District Planning', type: 'submit' },
      ],
      inspections: [
        { id: 'INS-050B', name: 'Traffic Impact Assessment', inspector: 'D. Kim', department: 'Construction', date: '2026-01-10', result: 'Passed', notes: 'Projected traffic increase of 12% manageable with existing infrastructure.' },
      ],
      revisions: [
        { version: 'v2', permitId: 'PR-0820', date: '2026-01-16', author: 'North District Planning', summary: 'Objection responses incorporated', status: 'Approved', changes: 'Height limit on parcels 3 and 4 reduced to 4 floors per community feedback.' },
        { version: 'v1', permitId: 'PR-0820', date: '2025-12-20', author: 'North District Planning', summary: 'Initial amendment application', status: 'Approved', changes: null },
      ],
      files: [
        { name: 'Zoning_Amendment_Final.pdf', permitId: 'PR-0820', type: 'PDF', size: '2.1 MB', category: 'Permits', uploadedBy: 'North District Planning', date: '2026-01-16' },
        { name: 'Public_Consultation_Minutes.pdf', permitId: 'PR-0822', type: 'PDF', size: '680 KB', category: 'Compliance', uploadedBy: 'S. Alvarez', date: '2026-01-15' },
        { name: 'Traffic_Impact_Report.pdf', permitId: 'PR-0821', type: 'PDF', size: '1.2 MB', category: 'Engineering', uploadedBy: 'D. Kim', date: '2026-01-10' },
      ],
    },
    {
      id: 'PLN-H06',
      name: 'Sports Complex Expansion',
      description: 'Extension of the municipal sports complex including new courts, parking, and facilities.',
      status: 'Completed',
      date: '2025-12-10',
      officer: 'J. Morales',
      roles: ['Internal', 'Collaborators', 'Contractors'],
      permits: [
        { id: 'PR-0780', name: 'Building Expansion Permit', department: 'Construction', status: 'Approved' },
        { id: 'PR-0781', name: 'Parking Structure Review', department: 'Engineering', status: 'Approved' },
        { id: 'PR-0782', name: 'Zoning — Recreational Use', department: 'Planning', status: 'Approved' },
        { id: 'PR-0783', name: 'Fire Safety — New Wing', department: 'Firefighters', status: 'Approved' },
        { id: 'PR-0784', name: 'Accessibility Compliance', department: 'Health', status: 'Approved' },
        { id: 'PR-0785', name: 'Electrical — Court Lighting', department: 'Engineering', status: 'Approved' },
        { id: 'PR-0786', name: 'Landscaping & Drainage', department: 'Construction', status: 'Approved' },
      ],
      history: [
        { date: '2025-12-10', time: '17:00', event: 'All 7 permits approved — complex open', user: 'J. Morales', type: 'approval' },
        { date: '2025-12-05', time: '10:00', event: 'Final walkthrough passed', user: 'J. Morales', type: 'inspection' },
        { date: '2025-11-20', time: '14:00', event: 'Accessibility audit passed', user: 'L. Park', type: 'inspection' },
        { date: '2025-11-10', time: '09:00', event: 'Fire safety new wing passed', user: 'A. Watts', type: 'inspection' },
        { date: '2025-08-01', time: '08:30', event: 'Project plan submitted', user: 'Metro Build Group', type: 'submit' },
      ],
      inspections: [
        { id: 'INS-080', name: 'Structural — New Wing', inspector: 'M. Rivera', department: 'Construction', date: '2025-11-05', result: 'Passed', notes: 'All columns and beams within spec.' },
        { id: 'INS-081', name: 'Fire Safety — New Wing', inspector: 'A. Watts', department: 'Firefighters', date: '2025-11-10', result: 'Passed', notes: 'Sprinkler coverage complete. Emergency exits adequate.' },
        { id: 'INS-082', name: 'Accessibility Audit', inspector: 'L. Park', department: 'Health', date: '2025-11-20', result: 'Passed', notes: 'Ramps, lifts, and signage meet ADA standards.' },
        { id: 'INS-083', name: 'Final Walkthrough', inspector: 'J. Morales', department: 'Construction', date: '2025-12-05', result: 'Passed', notes: 'All punch-list items resolved. Certificate of occupancy issued.' },
      ],
      revisions: [
        { version: 'v3', permitId: 'PR-0784', date: '2025-10-15', author: 'Metro Build Group', summary: 'Accessibility layout updated', status: 'Approved', changes: 'Added second elevator and widened corridors per health dept request.' },
        { version: 'v2', permitId: 'PR-0781', date: '2025-09-10', author: 'Metro Build Group', summary: 'Parking structure revised', status: 'Approved', changes: 'Reduced to 3 levels. Added EV charging stations.' },
        { version: 'v1', permitId: 'PR-0780', date: '2025-08-01', author: 'Metro Build Group', summary: 'Initial expansion submission', status: 'Approved', changes: null },
      ],
      files: [
        { name: 'Expansion_Plans_Final.pdf', permitId: 'PR-0780', type: 'PDF', size: '7.2 MB', category: 'Site Plans', uploadedBy: 'Metro Build Group', date: '2025-10-15' },
        { name: 'Parking_Structure_Drawings.dwg', permitId: 'PR-0781', type: 'DWG', size: '3.1 MB', category: 'Engineering', uploadedBy: 'Metro Build Group', date: '2025-09-10' },
        { name: 'Certificate_of_Occupancy.pdf', permitId: 'PR-0780', type: 'PDF', size: '290 KB', category: 'Permits', uploadedBy: 'J. Morales', date: '2025-12-10' },
        { name: 'Accessibility_Audit_Report.pdf', permitId: 'PR-0784', type: 'PDF', size: '760 KB', category: 'Health', uploadedBy: 'L. Park', date: '2025-11-20' },
        { name: 'Final_Inspection_Photos.zip', permitId: 'PR-0780', type: 'ZIP', size: '22.1 MB', category: 'Inspections', uploadedBy: 'J. Morales', date: '2025-12-05' },
      ],
    },
  ], []);

  const filteredPlans = roleFilter === 'All'
    ? activePlans
    : activePlans.filter((p) => p.roles.includes(roleFilter));

  const filteredHistory = roleFilter === 'All'
    ? historyPlans
    : historyPlans.filter((p) => p.roles.includes(roleFilter));

  if (compareTarget) {
    return (
      <CompareScreen
        plan={compareTarget.plan}
        permitId={compareTarget.permitId}
        annotations={annotationsByPlan[compareTarget.plan.id] || {}}
        onAddAnnotation={(baseVersion, entry) => handleAddAnnotation(compareTarget.plan.id, baseVersion, entry)}
        onUpdateAnnotation={(baseVersion, letter, patch) => handleUpdateAnnotation(compareTarget.plan.id, baseVersion, letter, patch)}
        sentStatus={sentStatusByPlan[compareTarget.plan.id] || {}}
        onSendToApplicant={(baseVersion) => handleSendToApplicant(compareTarget.plan.id, baseVersion)}
        reviewLock={reviewLockByPlan[compareTarget.plan.id] || {}}
        onStartReview={(baseVersion) => handleStartReview(compareTarget.plan.id, baseVersion)}
        extraRevisions={extraRevisionsByPlan[compareTarget.plan.id] || []}
        onAddRevision={(revision) => handleAddRevision(compareTarget.plan.id, revision)}
        onAddFile={(file) => handleAddFile(compareTarget.plan.id, file)}
        internalComments={internalCommentsByPlan[compareTarget.plan.id] || {}}
        onAddComment={(rowKey, text) => handleAddComment(compareTarget.plan.id, rowKey, text)}
        onBack={() => { setCompareTarget(null); requestAnimationFrame(() => window.scrollTo(0, 0)); }}
      />
    );
  }

  return (
    <section className="space-y-6 p-4 md:p-6 bg-slate-50 min-h-screen text-slate-900">
      <header className="rounded-3xl bg-gradient-to-r from-[#1B4F89] via-[#1F5D98] to-[#22A6DE] p-6 text-white shadow-xl">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-semibold">Plans</h1>
            <p className="mt-2 max-w-3xl text-slate-200">
              Group multiple permits into a single coordinated plan. Internal staff, external contractors, and requesters each see the information relevant to their role.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="rounded-xl border border-white/20 bg-white/15 px-4 py-2 font-semibold text-white shadow-sm hover:bg-white/25 transition-colors"
            >
              + New Plan
            </button>
            <button
              type="button"
              onClick={onBack}
              className="rounded-xl border border-white/20 bg-white/15 px-4 py-2 font-semibold text-white shadow-sm ring-1 ring-white/20 transition-colors hover:bg-white/25"
            >
              Dashboard
            </button>
          </div>
        </div>
      </header>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="Active Plans" value={activePlans.filter(p => p.status !== 'On Hold').length.toString()} subtitle="Currently in progress" accent="#1B4F89" />
        <StatCard title="Total Permits" value={activePlans.reduce((s, p) => s + p.permits.length, 0).toString()} subtitle="Across all active plans" accent="#22A6DE" />
        <StatCard title="On Hold" value={activePlans.filter(p => p.status === 'On Hold').length.toString()} subtitle="Awaiting action" accent="#f59e0b" />
        <StatCard title="Completed" value={historyPlans.filter(p => p.status === 'Completed').length.toString()} subtitle="Plans in history" accent="#333333" />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-6 items-start">
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex rounded-xl border border-slate-200 bg-white p-1 gap-1 w-fit shadow-sm">
              {['active', 'history'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-lg px-4 py-1.5 text-sm font-semibold transition-colors capitalize ${
                    activeTab === tab
                      ? 'bg-[#1B4F89] text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab === 'active' ? 'Active Plans' : 'Plan History'}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 font-medium">Access role:</span>
              <div className="flex rounded-lg border border-slate-200 bg-white p-0.5 gap-0.5 shadow-sm">
                {['All', 'Internal', 'Collaborators', 'Requesters', 'Contractors', 'Stakeholders'].map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setRoleFilter(role)}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                      roleFilter === role
                        ? 'bg-[#1B4F89] text-white'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {activeTab === 'active' ? (
            filteredPlans.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">
                <FolderPlanIcon className="h-10 w-10 text-slate-300 mx-auto" />
                <p className="mt-3 text-slate-500 text-sm">No plans found for the selected role filter.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredPlans.map((plan) => (
                  <PlanCard
                    key={plan.id}
                    plan={plan}
                    isExpanded={expandedPlan === plan.id}
                    onToggle={() => setExpandedPlan(expandedPlan === plan.id ? null : plan.id)}
                    onCompare={(p, permitId) => setCompareTarget({ plan: p, permitId })}
                    extraFiles={extraFilesByPlan[plan.id] || []}
                    extraRevisions={extraRevisionsByPlan[plan.id] || []}
                  />
                ))}
              </div>
            )
          ) : (
            filteredHistory.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">
                <FolderPlanIcon className="h-10 w-10 text-slate-300 mx-auto" />
                <p className="mt-3 text-slate-500 text-sm">No history plans found for the selected role filter.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredHistory.map((plan) => (
                  <PlanCard
                    key={plan.id}
                    plan={plan}
                    isExpanded={expandedPlan === plan.id}
                    onToggle={() => setExpandedPlan(expandedPlan === plan.id ? null : plan.id)}
                    onCompare={(p, permitId) => setCompareTarget({ plan: p, permitId })}
                    extraFiles={extraFilesByPlan[plan.id] || []}
                    extraRevisions={extraRevisionsByPlan[plan.id] || []}
                  />
                ))}
              </div>
            )
          )}
        </div>

        <div className="sticky top-6">
          <VirtualAssistant />
        </div>
      </section>

      <article className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-[#1B4F89]">Access Roles</h3>
          <p className="text-xs text-slate-400">Click a role to open its directory</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            {
              role: 'Internal',
              desc: 'Government staff — full visibility and edit access.',
              count: ROLE_USERS_INITIAL['Internal'].length,
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 text-[#1B4F89]">
                  <path d="M3 21h18M5 21V7l7-4 7 4v14" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M10 21v-4h4v4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ),
            },
            {
              role: 'Collaborators',
              desc: 'Consultants and staff working for the government.',
              count: ROLE_USERS_INITIAL['Collaborators'].length,
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 text-[#15803d]">
                  <circle cx="9" cy="7" r="3" />
                  <circle cx="17" cy="8" r="2.5" />
                  <path d="M2 20c0-3.3 3.1-6 7-6s7 2.7 7 6" strokeLinecap="round" />
                  <path d="M22 20c0-2.5-2-4.5-5-5" strokeLinecap="round" />
                </svg>
              ),
            },
            {
              role: 'Requesters',
              desc: 'Applicants tracking permit status and notifications.',
              count: ROLE_USERS_INITIAL['Requesters'].length,
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 text-[#a16207]">
                  <rect x="4" y="3" width="16" height="18" rx="2" />
                  <path d="M8 8h8M8 12h8M8 16h5" strokeLinecap="round" />
                </svg>
              ),
            },
            {
              role: 'Contractors',
              desc: 'Plumbers, architects, engineers hired by the applicant.',
              count: ROLE_USERS_INITIAL['Contractors'].length,
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 text-[#7e22ce]">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ),
            },
            {
              role: 'Stakeholders',
              desc: 'Family members, emergency contacts, physicians and other interested parties.',
              count: ROLE_USERS_INITIAL['Stakeholders'].length,
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 text-[#be123c]">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ),
            },
          ].map(({ role, desc, count, icon }) => {
            const c = ROLE_COLORS[role];
            return (
              <button
                key={role}
                type="button"
                onClick={() => setDirectoryRole(role)}
                className="flex flex-col gap-2 rounded-xl border bg-slate-50 p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-md"
                style={{ borderColor: c.border }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="shrink-0">{icon}</span>
                    <RoleBadge role={role} />
                  </div>
                  <span className="rounded-full px-2 py-0.5 text-[10px] font-bold" style={{ background: c.bg, color: c.text }}>{count}</span>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">{desc}</p>
                <span className="text-[10px] font-semibold" style={{ color: c.text }}>View directory →</span>
              </button>
            );
          })}
        </div>
      </article>

      {directoryRole && (
        <UserDirectoryModal
          role={directoryRole}
          roleIcon={
            directoryRole === 'Internal' ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 text-[#1B4F89]">
                <path d="M3 21h18M5 21V7l7-4 7 4v14" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M10 21v-4h4v4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : directoryRole === 'Collaborators' ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 text-[#15803d]">
                <circle cx="9" cy="7" r="3" /><circle cx="17" cy="8" r="2.5" />
                <path d="M2 20c0-3.3 3.1-6 7-6s7 2.7 7 6" strokeLinecap="round" />
                <path d="M22 20c0-2.5-2-4.5-5-5" strokeLinecap="round" />
              </svg>
            ) : directoryRole === 'Requesters' ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 text-[#a16207]">
                <rect x="4" y="3" width="16" height="18" rx="2" />
                <path d="M8 8h8M8 12h8M8 16h5" strokeLinecap="round" />
              </svg>
            ) : directoryRole === 'Contractors' ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 text-[#7e22ce]">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 text-[#be123c]">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )
          }
          onClose={() => setDirectoryRole(null)}
        />
      )}
    </section>
  );
}

// ─── Wizard Screen ────────────────────────────────────────────────────────────

function WizardScreen({ onBack, wizardDepartments }) {
  React.useEffect(() => { window.scrollTo(0, 0); }, []);
  const [selectedDepartment, setSelectedDepartment] = React.useState(null);
  const [activeStep, setActiveStep] = React.useState(0);
  const currentDepartment = wizardDepartments.find((item) => item.department === selectedDepartment) || wizardDepartments[0];
  const previewSteps = selectedDepartment
    ? currentDepartment.steps
    : ['Applicant details', 'Site map & coordinates', 'Safety checklist', 'Inspection review'];
  const currentStep = previewSteps[activeStep] || previewSteps[0];
  const previewTitle = selectedDepartment ? currentDepartment.department : 'Construction';

  return (
    <section className="space-y-6 p-4 md:p-6 bg-slate-50 min-h-screen text-slate-900">
      <header className="rounded-3xl bg-gradient-to-r from-[#1B4F89] via-[#1F5D98] to-[#22A6DE] p-6 text-white shadow-xl">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-sky-100">Department wizard</p>
            <h1 className="mt-2 text-3xl md:text-4xl font-semibold">Centricity IQ</h1>
            <p className="mt-2 max-w-3xl text-slate-200">A guided form flow for each department, designed to reduce manual follow-up and keep approvals structured.</p>
          </div>
          <button
            type="button"
            onClick={onBack}
            className="rounded-xl border border-white/20 bg-white/15 px-4 py-2 font-semibold text-white shadow-sm transition-colors hover:bg-white/25"
          >
            Back to dashboard
          </button>
        </div>
      </header>

      <section className="grid grid-cols-1 xl:grid-cols-[1fr_1.1fr] gap-6">
        <article className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-[#1B4F89]">Select a Permit Type</h2>
          <p className="mt-1 text-sm text-gray-500">A guided flow for each department to reduce manual back-and-forth.</p>
          <div className="mt-5 space-y-3">
            {wizardDepartments.map((item) => (
              <article key={item.department} className="rounded-2xl border border-slate-200 bg-[#f8fbff] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">{item.department}</h3>
                    <p className="text-sm text-slate-500">{item.focus}</p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#1B4F89] shadow-sm">{item.steps.length} steps</span>
                </div>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {item.steps.map((step, stepIndex) => (
                    <li key={`${item.department}-${step}`} className="rounded-full border border-[#d7ebfb] bg-white px-3 py-1 text-xs text-slate-700">{stepIndex + 1}. {step}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => setSelectedDepartment(item.department)}
                  className="mt-4 rounded-xl bg-[#1B4F89] px-3 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#163a66]"
                >
                  Start
                </button>
              </article>
            ))}
          </div>
        </article>

        <article className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-[#1B4F89]">Wizard Preview</h2>
          <p className="mt-1 text-sm text-gray-500">Example of the form flow a user would follow.</p>
          <div className="mt-5 rounded-3xl border border-[#d7ebfb] bg-[#f4fbff] p-5">
            <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
              {previewSteps.map((step, index) => (
                <button
                  key={`${selectedDepartment || 'default'}-${step}`}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${activeStep === index ? 'bg-[#1B4F89] text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
                >
                  {step}
                </button>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.02em] text-[#1B4F89]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#22A6DE]" />
              {selectedDepartment ? `Step ${activeStep + 1} · ${currentDepartment.department}` : `Step ${activeStep + 1} · ${currentStep}`}
            </div>
            <h3 className="mt-3 text-xl font-semibold text-slate-900">{previewTitle}</h3>
            <p className="mt-1 text-sm text-slate-600">{selectedDepartment ? currentDepartment.focus : 'Capture the main request details first, then branch into documents, inspections, and approvals.'}</p>

            <article className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#22A6DE]">Step {activeStep + 1}</p>
                  <h4 className="text-sm font-semibold text-slate-900">{currentStep}</h4>
                </div>
                <span className="rounded-full bg-[#edf7ff] px-2.5 py-1 text-[11px] font-semibold text-[#1B4F89]">{activeStep === previewSteps.length - 1 ? 'Final' : 'In progress'}</span>
              </div>
              <p className="mt-3 text-sm text-slate-600">
                {activeStep === 0
                  ? 'Enter the core applicant and project information required to start the permit flow.'
                  : activeStep === 1
                    ? 'Attach supporting plans, compliance notes, and department-specific evidence.'
                    : activeStep === 2
                      ? 'Validate the checklist items before the final review stage.'
                      : 'Complete the approval summary and submit the permit request.'}
              </p>
              <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
                {(selectedDepartment ? currentDepartment.sampleFields : ['Applicant name', 'Project type', 'Site location', 'Estimated start date']).slice(0, activeStep === previewSteps.length - 1 ? 2 : 4).map((field) => (
                  <label key={`${currentStep}-${field}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">{field}
                    <input className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 outline-none" defaultValue={field} />
                  </label>
                ))}
              </div>
              <div className="mt-4 flex justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
                  disabled={activeStep === 0}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStep((prev) => Math.min(previewSteps.length - 1, prev + 1))}
                  className="rounded-xl bg-[#1B4F89] px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#163a66]"
                >
                  {activeStep === previewSteps.length - 1 ? 'Finish' : 'Next'}
                </button>
              </div>
            </article>
          </div>
        </article>
      </section>
    </section>
  );
}

// ─── Request Workflow Timeline ───────────────────────────────────────────────

const STEP_STATUS_STYLES = {
  completed: { bg: '#f0fdf4', text: '#15803d', border: '#86efac' },
  current:   { bg: '#edf7ff', text: '#1B4F89', border: '#93c5fd' },
  pending:   { bg: '#f8fafc', text: '#94a3b8', border: '#e2e8f0' },
  blocked:   { bg: '#fef2f2', text: '#b91c1c', border: '#fca5a5' },
  revision:  { bg: '#fefce8', text: '#a16207', border: '#fde68a' },
};

const ACTIVITY_TYPE_STYLES = {
  submit:     { bg: '#edf7ff', text: '#1B4F89', dot: '#22A6DE' },
  request:    { bg: '#fefce8', text: '#a16207', dot: '#eab308' },
  upload:     { bg: '#eff6ff', text: '#1d4ed8', dot: '#3b82f6' },
  review:     { bg: '#fefce8', text: '#a16207', dot: '#eab308' },
  inspection: { bg: '#fdf4ff', text: '#7e22ce', dot: '#a855f7' },
  revision:   { bg: '#fefce8', text: '#a16207', dot: '#f59e0b' },
  approval:   { bg: '#f0fdf4', text: '#15803d', dot: '#22c55e' },
  rejection:  { bg: '#fef2f2', text: '#b91c1c', dot: '#ef4444' },
  comment:    { bg: '#f8fafc', text: '#475569', dot: '#94a3b8' },
  blocked:    { bg: '#fef2f2', text: '#b91c1c', dot: '#ef4444' },
};

function CheckCircleIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BlockedIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v4M12 16h.01" strokeLinecap="round" />
    </svg>
  );
}

// ─── Workflow Action Icons ────────────────────────────────────────────────────

function CalendarIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" />
      <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" strokeLinecap="round" />
    </svg>
  );
}

function UploadCloudIcon({ className = 'h-10 w-10' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className={className}>
      <path d="M4 16.243A6 6 0 0 1 7.757 5H8a6 6 0 0 1 11.95 1A4.5 4.5 0 0 1 19 15" strokeLinecap="round" />
      <path d="M12 12v8M9 15l3-3 3 3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckBadgeIcon({ className = 'h-12 w-12' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
      <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0 1 12 2.944a11.955 11.955 0 0 1-8.618 3.04A12.02 12.02 0 0 0 3 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Step Action Map ──────────────────────────────────────────────────────────

const STEP_ACTION_MAP = {
  'Doc Review':    { type: 'upload',   label: 'Upload Documents'    },
  'Docs Received': { type: 'upload',   label: 'Upload Documents'    },
  'Documents':     { type: 'upload',   label: 'Upload Documents'    },
  'Docs OK':       { type: 'upload',   label: 'Upload Documents'    },
  'Pending Docs':  { type: 'upload',   label: 'Upload Documents'    },
  'Revision':      { type: 'upload',   label: 'Submit Revision'     },
  'Inspection':    { type: 'schedule', label: 'Schedule Inspection' },
  'Under Review':  { type: 'review',   label: 'Add Review'          },
  'Tech Review':   { type: 'review',   label: 'Add Review'          },
  'Dept Review':   { type: 'review',   label: 'Add Review'          },
  'Review':        { type: 'review',   label: 'Add Review'          },
  'Fast-track':    { type: 'review',   label: 'Add Review'          },
  'Sign-off':      { type: 'approve',  label: 'Sign Off'            },
  'Decision':      { type: 'approve',  label: 'Make Decision'       },
  'Approval':      { type: 'approve',  label: 'Make Decision'       },
};

// ─── Modal Success Screen ─────────────────────────────────────────────────────

function ModalSuccess({ message, onClose }) {
  return (
    <div className="flex flex-col items-center justify-center py-10 gap-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-500">
        <CheckBadgeIcon className="h-10 w-10" />
      </div>
      <div className="text-center">
        <p className="text-base font-semibold text-slate-900">{message}</p>
        <p className="text-sm text-slate-500 mt-1">The record has been updated successfully.</p>
      </div>
      <button type="button" onClick={onClose} className="mt-2 rounded-xl bg-[#1B4F89] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#163a66] transition-colors">
        Done
      </button>
    </div>
  );
}

// ─── Upload Documents Modal ───────────────────────────────────────────────────

function UploadDocumentsForm({ step, onClose }) {
  const [selected, setSelected] = useState([]);
  const [category, setCategory] = useState('');
  const [notes, setNotes] = useState('');
  const [done, setDone] = useState(false);
  const inputRef = useRef(null);

  function handleDrop(e) {
    e.preventDefault();
    setSelected(prev => [...prev, ...Array.from(e.dataTransfer.files)]);
  }

  function removeFile(i) {
    setSelected(prev => prev.filter((_, idx) => idx !== i));
  }

  if (done) return <ModalSuccess message="Documents uploaded successfully" onClose={onClose} />;

  return (
    <div className="space-y-4">
      <div
        onDrop={handleDrop}
        onDragOver={e => e.preventDefault()}
        onClick={() => inputRef.current?.click()}
        className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#d7ebfb] bg-[#f4fbff] p-8 cursor-pointer hover:border-[#22A6DE] hover:bg-[#eaf6ff] transition-colors"
      >
        <UploadCloudIcon className="h-10 w-10 text-[#22A6DE]" />
        <p className="text-sm font-semibold text-[#1B4F89]">Drop files here or click to browse</p>
        <p className="text-xs text-slate-400">PDF, DWG, DOCX, XLSX, JPG, PNG — max 50 MB each</p>
        <input ref={inputRef} type="file" multiple className="hidden" onChange={e => setSelected(prev => [...prev, ...Array.from(e.target.files)])} />
      </div>
      {selected.length > 0 && (
        <div className="space-y-1.5">
          {selected.map((f, i) => (
            <div key={i} className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 px-3 py-2">
              <FileIcon className="h-4 w-4 text-slate-400 shrink-0" />
              <span className="flex-1 text-xs font-medium text-slate-700 truncate">{f.name}</span>
              <span className="text-[10px] text-slate-400 shrink-0">{(f.size / 1024).toFixed(0)} KB</span>
              <button type="button" onClick={() => removeFile(i)} className="shrink-0 text-slate-400 hover:text-red-500 transition-colors">
                <XIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
      <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600">
        Document category *
        <select value={category} onChange={e => setCategory(e.target.value)} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#22A6DE] focus:ring-2 focus:ring-[#22A6DE]/20">
          <option value="">Select a category…</option>
          {['Site Plans', 'Engineering', 'Compliance', 'Health', 'Safety', 'Environmental', 'Inspections', 'Permits', 'Other'].map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600">
        Notes (optional)
        <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={2} placeholder="Describe what's included in these files…" className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#22A6DE] focus:ring-2 focus:ring-[#22A6DE]/20 resize-none" />
      </label>
      <div className="flex gap-2 pt-1">
        <button type="button" onClick={() => { if (selected.length > 0 && category) setDone(true); }} disabled={selected.length === 0 || !category} className="flex-1 rounded-xl bg-[#1B4F89] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#163a66] transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
          Upload {selected.length > 0 ? `${selected.length} file${selected.length > 1 ? 's' : ''}` : 'Documents'}
        </button>
        <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Cancel</button>
      </div>
    </div>
  );
}

// ─── Schedule Inspection Modal ────────────────────────────────────────────────

const INTERNAL_INSPECTORS = [
  { id: 'u1', name: 'Jorge Morales',  department: 'Construction' },
  { id: 'u2', name: 'Sandra Alvarez', department: 'Planning'     },
  { id: 'u3', name: 'Raymond Chen',   department: 'Health'       },
  { id: 'u4', name: 'Luis Torres',    department: 'Engineering'  },
  { id: 'u5', name: 'Maria Rivera',   department: 'Construction' },
];

function ScheduleInspectionForm({ step, onClose }) {
  const today = new Date().toISOString().split('T')[0];
  const [form, setForm] = useState({ title: step?.label ? `${step.label} Inspection` : 'Field Inspection', date: '', time: '09:00', inspector: '', location: '', notes: '' });
  const [done, setDone] = useState(false);
  const set = (key, val) => setForm(prev => ({ ...prev, [key]: val }));
  const isValid = form.date && form.time && form.inspector;

  if (done) return <ModalSuccess message="Inspection scheduled successfully" onClose={onClose} />;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600 sm:col-span-2">
          Inspection title
          <input type="text" value={form.title} onChange={e => set('title', e.target.value)} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#22A6DE] focus:ring-2 focus:ring-[#22A6DE]/20" />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600">
          Date *
          <input type="date" min={today} value={form.date} onChange={e => set('date', e.target.value)} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#22A6DE] focus:ring-2 focus:ring-[#22A6DE]/20" />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600">
          Time *
          <input type="time" value={form.time} onChange={e => set('time', e.target.value)} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#22A6DE] focus:ring-2 focus:ring-[#22A6DE]/20" />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600 sm:col-span-2">
          Assign inspector *
          <select value={form.inspector} onChange={e => set('inspector', e.target.value)} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#22A6DE] focus:ring-2 focus:ring-[#22A6DE]/20">
            <option value="">Select inspector…</option>
            {INTERNAL_INSPECTORS.map(u => <option key={u.id} value={u.name}>{u.name} — {u.department}</option>)}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600 sm:col-span-2">
          Site location / address
          <input type="text" value={form.location} onChange={e => set('location', e.target.value)} placeholder="e.g. 123 Main St, Building A, Floor 3" className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#22A6DE] focus:ring-2 focus:ring-[#22A6DE]/20" />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600 sm:col-span-2">
          Inspection notes
          <textarea value={form.notes} onChange={e => set('notes', e.target.value)} rows={2} placeholder="What should the inspector focus on?" className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#22A6DE] focus:ring-2 focus:ring-[#22A6DE]/20 resize-none" />
        </label>
      </div>
      <div className="flex gap-2 pt-1">
        <button type="button" onClick={() => { if (isValid) setDone(true); }} disabled={!isValid} className="flex-1 rounded-xl bg-[#1B4F89] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#163a66] transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
          Schedule Inspection
        </button>
        <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Cancel</button>
      </div>
    </div>
  );
}

// ─── Add Review Modal ─────────────────────────────────────────────────────────

const REVIEW_DECISIONS = [
  { value: 'approve',  label: 'Approve',          color: '#15803d', bg: '#f0fdf4' },
  { value: 'changes',  label: 'Request Changes',  color: '#a16207', bg: '#fefce8' },
  { value: 'hold',     label: 'Place on Hold',    color: '#b45309', bg: '#fff7ed' },
  { value: 'reject',   label: 'Reject',           color: '#b91c1c', bg: '#fef2f2' },
];

function AddReviewForm({ step, onClose }) {
  const [decision, setDecision] = useState('');
  const [notes, setNotes] = useState('');
  const [items, setItems] = useState('');
  const [done, setDone] = useState(false);
  const isValid = decision && (decision === 'approve' || notes.trim().length > 0);

  if (done) return <ModalSuccess message="Review submitted successfully" onClose={onClose} />;

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-medium text-slate-600 mb-2">Review decision *</p>
        <div className="grid grid-cols-2 gap-2">
          {REVIEW_DECISIONS.map(d => (
            <button key={d.value} type="button" onClick={() => setDecision(d.value)} className="rounded-xl border-2 px-3 py-2.5 text-sm font-semibold transition-all text-left"
              style={{ borderColor: decision === d.value ? d.color : '#e2e8f0', background: decision === d.value ? d.bg : '#f8fafc', color: decision === d.value ? d.color : '#64748b' }}>
              {d.label}
            </button>
          ))}
        </div>
      </div>
      <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600">
        Review notes {decision !== 'approve' && '*'}
        <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={3}
          placeholder={decision === 'approve' ? 'Optional — add any conditions or comments…' : decision === 'changes' ? 'Describe the changes required…' : decision === 'hold' ? 'Explain why this is being placed on hold…' : decision === 'reject' ? 'Explain the reason for rejection…' : 'Select a decision above, then add your notes…'}
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#22A6DE] focus:ring-2 focus:ring-[#22A6DE]/20 resize-none" />
      </label>
      {decision === 'changes' && (
        <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600">
          Action items (one per line)
          <textarea value={items} onChange={e => setItems(e.target.value)} rows={3} placeholder={"1. Update structural drawings\n2. Re-submit NEC compliance sheet\n3. Add load schedule"} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#22A6DE] focus:ring-2 focus:ring-[#22A6DE]/20 resize-none font-mono" />
        </label>
      )}
      <div className="flex gap-2 pt-1">
        <button type="button" onClick={() => { if (isValid) setDone(true); }} disabled={!isValid} className="flex-1 rounded-xl bg-[#1B4F89] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#163a66] transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
          Submit Review
        </button>
        <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Cancel</button>
      </div>
    </div>
  );
}

// ─── Make Decision Modal ──────────────────────────────────────────────────────

function MakeDecisionForm({ step, onClose }) {
  const today = new Date().toISOString().split('T')[0];
  const [decision, setDecision] = useState('');
  const [conditions, setConditions] = useState('');
  const [effectiveDate, setEffectiveDate] = useState(today);
  const [notes, setNotes] = useState('');
  const [done, setDone] = useState(false);
  const isValid = decision && effectiveDate;

  if (done) return <ModalSuccess message={`Permit ${decision === 'approve' ? 'approved' : decision === 'reject' ? 'rejected' : 'returned for revision'}`} onClose={onClose} />;

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-medium text-slate-600 mb-2">Final decision *</p>
        <div className="grid grid-cols-3 gap-2">
          {[
            { value: 'approve',  label: 'Approve',          color: '#15803d', bg: '#f0fdf4' },
            { value: 'revision', label: 'Request Revision', color: '#a16207', bg: '#fefce8' },
            { value: 'reject',   label: 'Reject',           color: '#b91c1c', bg: '#fef2f2' },
          ].map(d => (
            <button key={d.value} type="button" onClick={() => setDecision(d.value)} className="rounded-xl border-2 px-3 py-2.5 text-sm font-bold transition-all"
              style={{ borderColor: decision === d.value ? d.color : '#e2e8f0', background: decision === d.value ? d.bg : '#f8fafc', color: decision === d.value ? d.color : '#64748b' }}>
              {d.label}
            </button>
          ))}
        </div>
      </div>
      <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600">
        Effective date *
        <input type="date" value={effectiveDate} onChange={e => setEffectiveDate(e.target.value)} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#22A6DE] focus:ring-2 focus:ring-[#22A6DE]/20" />
      </label>
      {decision === 'approve' && (
        <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600">
          Conditions of approval (optional)
          <textarea value={conditions} onChange={e => setConditions(e.target.value)} rows={2} placeholder="e.g. Subject to monthly safety inspections for the first 12 months…" className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#22A6DE] focus:ring-2 focus:ring-[#22A6DE]/20 resize-none" />
        </label>
      )}
      <label className="flex flex-col gap-1.5 text-xs font-medium text-slate-600">
        Officer notes
        <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={2} placeholder="Internal notes for the record…" className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#22A6DE] focus:ring-2 focus:ring-[#22A6DE]/20 resize-none" />
      </label>
      <div className="flex gap-2 pt-1">
        <button type="button" onClick={() => { if (isValid) setDone(true); }} disabled={!isValid} className="flex-1 rounded-xl bg-[#1B4F89] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#163a66] transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
          Confirm Decision
        </button>
        <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Cancel</button>
      </div>
    </div>
  );
}

// ─── Workflow Action Modal Wrapper ────────────────────────────────────────────

const MODAL_META = {
  upload:   { title: 'Upload Documents',    icon: <AttachIcon className="h-5 w-5 text-[#1B4F89]" /> },
  schedule: { title: 'Schedule Inspection', icon: <CalendarIcon className="h-5 w-5 text-[#1B4F89]" /> },
  review:   { title: 'Add Review',          icon: <RevisionsIcon className="h-5 w-5 text-[#1B4F89]" /> },
  approve:  { title: 'Make Decision',       icon: <InspectionIcon className="h-5 w-5 text-[#1B4F89]" /> },
};

function WorkflowActionModal({ actionType, step, onClose }) {
  if (!actionType) return null;
  const meta = MODAL_META[actionType] || {};
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 9999, background: 'rgba(15,23,42,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden" style={{ maxHeight: '90vh' }}>
        <div className="flex items-center justify-between gap-4 px-6 py-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf7ff]">{meta.icon}</div>
            <div>
              <h2 className="text-lg font-semibold text-slate-900">{meta.title}</h2>
              {step?.label && <p className="text-xs text-slate-500">Step: {step.label}</p>}
            </div>
          </div>
          <button type="button" onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100 transition-colors">
            <XIcon className="h-4 w-4" />
          </button>
        </div>
        <div className="overflow-y-auto flex-1 px-6 py-5">
          {actionType === 'upload'   && <UploadDocumentsForm    step={step} onClose={onClose} />}
          {actionType === 'schedule' && <ScheduleInspectionForm step={step} onClose={onClose} />}
          {actionType === 'review'   && <AddReviewForm          step={step} onClose={onClose} />}
          {actionType === 'approve'  && <MakeDecisionForm       step={step} onClose={onClose} />}
        </div>
      </div>
    </div>
  );
}

// ─── Add Step Form ────────────────────────────────────────────────────────────

const STEP_ACTION_OPTIONS = [
  { value: '',         label: 'No action required'  },
  { value: 'upload',   label: 'Upload Documents'    },
  { value: 'schedule', label: 'Schedule Inspection' },
  { value: 'review',   label: 'Add Review'          },
  { value: 'approve',  label: 'Make Decision'       },
];

function AddStepForm({ steps, onSave, onCancel }) {
  const totalSteps = steps.length;
  const [label,      setLabel]      = useState('');
  const [actionType, setActionType] = useState('');
  const [assignee,   setAssignee]   = useState('');
  const [position,   setPosition]   = useState(totalSteps + 1);
  const isValid = label.trim().length > 0;

  return (
    <div className="rounded-2xl border-2 border-dashed border-[#d7ebfb] bg-[#f4fbff] p-4 mt-3 space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-[#1B4F89]">New step</p>
        <span className="rounded-full bg-[#edf7ff] border border-[#d7ebfb] px-2 py-0.5 text-[10px] font-bold text-[#1B4F89]">
          Step {position}
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
          Step name *
          <input
            type="text"
            value={label}
            onChange={e => setLabel(e.target.value)}
            placeholder="e.g. Legal Review, Environmental Sign-off…"
            autoFocus
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#22A6DE] focus:ring-2 focus:ring-[#22A6DE]/20"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
          Required action
          <select
            value={actionType}
            onChange={e => setActionType(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#22A6DE] focus:ring-2 focus:ring-[#22A6DE]/20"
          >
            {STEP_ACTION_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
          Position
          <select
            value={position}
            onChange={e => setPosition(Number(e.target.value))}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#22A6DE] focus:ring-2 focus:ring-[#22A6DE]/20"
          >
            {steps.map((s, i) => (
              <option key={i} value={i + 1}>Step {i + 1} — before "{s.label}"</option>
            ))}
            <option value={totalSteps + 1}>Step {totalSteps + 1} — at the end</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs font-medium text-slate-600">
          Assigned to (optional)
          <input
            type="text"
            value={assignee}
            onChange={e => setAssignee(e.target.value)}
            placeholder="e.g. S. Alvarez, City Fire Unit A…"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#22A6DE] focus:ring-2 focus:ring-[#22A6DE]/20"
          />
        </label>
      </div>
      {actionType && (
        <p className="text-[11px] text-slate-500 bg-white rounded-xl border border-slate-100 px-3 py-2">
          <span className="font-semibold text-[#1B4F89]">Action: </span>
          {STEP_ACTION_OPTIONS.find(o => o.value === actionType)?.label} — a button will appear on this step when it becomes active.
        </p>
      )}
      <div className="flex gap-2 pt-1">
        <button
          type="button"
          onClick={() => { if (isValid) onSave({ label: label.trim(), actionType, assignee: assignee.trim(), position }); }}
          disabled={!isValid}
          className="rounded-xl bg-[#1B4F89] px-4 py-2 text-xs font-semibold text-white hover:bg-[#163a66] transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5"
        >
          <PlusIcon className="h-3.5 w-3.5" /> Add Step
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────

function WorkflowStepper({ steps, onAction, onAddStep }) {
  return (
    <div className="flex gap-1.5 overflow-x-auto pb-1">
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1;
        const isDone    = step.status === 'completed';
        const isCurrent = step.status === 'current';
        const isBlocked = step.status === 'blocked';
        const isPending = step.status === 'pending';
        const stripeColor = isDone ? '#22c55e' : isCurrent ? '#22A6DE' : isBlocked ? '#ef4444' : '#e2e8f0';
        const s = STEP_STATUS_STYLES[step.status] || STEP_STATUS_STYLES.pending;
        const action = step.actionType
          ? { type: step.actionType, label: MODAL_META[step.actionType]?.title || step.actionType }
          : STEP_ACTION_MAP[step.label];
        const canAct = (isCurrent || isBlocked) && action?.type && onAction;
        return (
          <React.Fragment key={step.id || i}>
            <div
              className="shrink-0 rounded-xl border overflow-hidden flex flex-col"
              style={{ borderColor: s.border, background: isPending ? '#f8fafc' : s.bg, minWidth: 108 }}
            >
              {/* Status stripe */}
              <div className="h-1 w-full" style={{ background: stripeColor }} />
              <div className="px-3 py-2 flex flex-col gap-1 flex-1">
                {/* Step number + status icon */}
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[9px] font-semibold text-slate-400">Step {i + 1}</span>
                  {isDone && (
                    <span className="flex items-center justify-center h-4 w-4 rounded-full bg-green-100">
                      <CheckCircleIcon className="h-3 w-3 text-green-600" />
                    </span>
                  )}
                  {isCurrent && (
                    <span className="h-2 w-2 rounded-full animate-pulse" style={{ background: '#22A6DE' }} />
                  )}
                  {isBlocked && (
                    <span className="flex items-center justify-center h-4 w-4 rounded-full bg-red-100">
                      <BlockedIcon className="h-3 w-3 text-red-500" />
                    </span>
                  )}
                </div>
                {/* Step name */}
                <p className="text-[11px] font-bold leading-tight" style={{ color: isPending ? '#94a3b8' : '#1e293b' }}>
                  {step.label}
                </p>
                {/* Date + actor */}
                {(step.date || step.actor) && (
                  <div className="flex flex-col gap-0.5 mt-0.5">
                    {step.date  && <span className="text-[9px] font-semibold" style={{ color: s.text }}>{step.date}</span>}
                    {step.actor && <span className="text-[9px] text-slate-400 truncate">{step.actor}</span>}
                  </div>
                )}
              </div>
              {/* Action button */}
              {canAct && (
                <div className="px-2 pb-2">
                  <button
                    type="button"
                    onClick={() => onAction(action.type, step)}
                    className="w-full rounded-lg px-2 py-1.5 text-[10px] font-bold transition-colors"
                    style={{
                      background: isBlocked ? '#fef2f2' : '#1B4F89',
                      color: isBlocked ? '#b91c1c' : '#fff',
                      border: isBlocked ? '1px solid #fca5a5' : 'none',
                    }}
                  >
                    {isBlocked ? 'Resolve' : action.label}
                  </button>
                </div>
              )}
            </div>
            {/* Arrow connector */}
            {!isLast && (
              <div className="flex items-center shrink-0 self-center">
                <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4" style={{ color: steps[i + 1]?.status !== 'pending' ? '#22A6DE' : '#cbd5e1' }}>
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            )}
          </React.Fragment>
        );
      })}

      {/* Add Step button */}
      {onAddStep && (
        <>
          <div className="flex items-center shrink-0 self-center">
            <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4 text-slate-300">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <button
            type="button"
            onClick={onAddStep}
            className="shrink-0 rounded-xl border-2 border-dashed border-[#d7ebfb] bg-[#f4fbff] flex flex-col items-center justify-center gap-1.5 px-4 hover:border-[#22A6DE] hover:bg-[#eaf6ff] transition-all"
            style={{ minWidth: 80, minHeight: 72 }}
          >
            <PlusIcon className="h-4 w-4 text-[#22A6DE]" />
            <span className="text-[10px] font-bold text-[#1B4F89]">Add Step</span>
          </button>
        </>
      )}
    </div>
  );
}

function ActivityEventRow({ ev }) {
  const s = ACTIVITY_TYPE_STYLES[ev.type] || ACTIVITY_TYPE_STYLES.comment;
  return (
    <div className="flex gap-3 pb-3 last:pb-0">
      <div className="flex flex-col items-center shrink-0">
        <span className="mt-1.5 h-2 w-2 rounded-full shrink-0" style={{ background: s.dot }} />
        <span className="mt-1 flex-1 w-px bg-slate-100" style={{ minHeight: 10 }} />
      </div>
      <div className="min-w-0 pb-0.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold text-slate-800">{ev.event}</span>
          <span
            className="rounded-full px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide"
            style={{ background: s.bg, color: s.text }}
          >
            {ev.type}
          </span>
        </div>
        <p className="text-[10px] text-slate-500 mt-0.5">{ev.actor} · {ev.date} {ev.time}</p>
        {ev.note && (
          <p className="mt-1 text-[11px] text-slate-600 bg-slate-50 rounded-lg px-2 py-1.5 border border-slate-100">{ev.note}</p>
        )}
      </div>
    </div>
  );
}

function RequestDetailPanel({ request }) {
  const [steps,       setSteps]       = useState(request.workflow);
  const [showAddStep, setShowAddStep] = useState(false);
  const [modalAction, setModalAction] = useState(null);
  const [modalStep,   setModalStep]   = useState(null);

  function handleAction(type, step) { setModalAction(type); setModalStep(step); }
  function handleClose()             { setModalAction(null); setModalStep(null); }

  function handleAddStep({ label, actionType, assignee, position }) {
    const newStep = { id: Date.now(), label, status: 'pending', actor: assignee || null, date: null, actionType: actionType || undefined };
    setSteps(prev => {
      const arr = [...prev];
      const insertAt = position != null ? position - 1 : arr.length;
      arr.splice(insertAt, 0, newStep);
      return arr;
    });
    setShowAddStep(false);
  }

  return (
    <>
      <div className="bg-[#f8fbff] border-t border-[#d7ebfb] px-6 py-4 space-y-4">
        <div>
          <p className="text-sm font-semibold text-[#1B4F89] mb-3">Steps</p>
          <WorkflowStepper steps={steps} onAction={handleAction} onAddStep={() => setShowAddStep(true)} />
          {showAddStep && (
            <AddStepForm
              steps={steps}
              onSave={handleAddStep}
              onCancel={() => setShowAddStep(false)}
            />
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm font-semibold text-[#1B4F89] mb-2">Activity Log</p>
            <div className="bg-white rounded-xl border border-slate-100 p-3">
              {request.events.map((ev, i) => (
                <ActivityEventRow key={i} ev={ev} />
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <p className="text-sm font-semibold text-[#1B4F89]">Request Details</p>
            <div className="bg-white rounded-xl border border-slate-100 p-3 space-y-2">
              {[
                { label: 'Applicant',      value: request.applicant  },
                { label: 'Department',     value: request.department },
                { label: 'Priority',       value: request.priority   },
                { label: 'Submitted',      value: request.date       },
                { label: 'Current status', value: request.status     },
                ...(request.officer ? [{ label: 'Review officer', value: request.officer }] : []),
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">{label}</span>
                  <span className="font-semibold text-slate-800">{value}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" className="flex-1 rounded-xl bg-[#1B4F89] px-3 py-2 text-xs font-semibold text-white hover:bg-[#163a66] transition-colors">
                View Full Request
              </button>
              <button type="button" className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
                Add Comment
              </button>
            </div>
          </div>
        </div>
      </div>
      <WorkflowActionModal actionType={modalAction} step={modalStep} onClose={handleClose} />
    </>
  );
}

// ─── Compare screen (opened from the Files tab) ────────────────────────────────

function CompareScreen({ plan, permitId, annotations, onAddAnnotation, onUpdateAnnotation, sentStatus, onSendToApplicant, reviewLock, onStartReview, extraRevisions, onAddRevision, onAddFile, internalComments, onAddComment, onBack }) {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const permit = (plan.permits || []).find(p => p.id === permitId);
  return (
    <section className="space-y-6 p-4 md:p-6 bg-slate-50 min-h-screen text-slate-900">
      <header className="rounded-3xl bg-gradient-to-r from-[#1B4F89] via-[#1F5D98] to-[#22A6DE] p-6 text-white shadow-xl">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-mono text-slate-200">{plan.id}</p>
            <h1 className="text-3xl md:text-4xl font-semibold">Compare</h1>
            <p className="mt-2 max-w-3xl text-slate-200">
              {permit ? `${permit.name} (${permit.id})` : plan.name}
            </p>
          </div>
          <button
            type="button"
            onClick={onBack}
            className="rounded-xl border border-white/20 bg-white/15 px-4 py-2 font-semibold text-white shadow-sm ring-1 ring-white/20 transition-colors hover:bg-white/25"
          >
            Back to Plans
          </button>
        </div>
      </header>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <ComparePanel
          plan={plan}
          annotations={annotations}
          onAddAnnotation={onAddAnnotation}
          onUpdateAnnotation={onUpdateAnnotation}
          initialPermitId={permitId}
          sentStatus={sentStatus}
          onSendToApplicant={onSendToApplicant}
          reviewLock={reviewLock}
          onStartReview={onStartReview}
          extraRevisions={extraRevisions}
          onAddRevision={onAddRevision}
          onAddFile={onAddFile}
          internalComments={internalComments}
          onAddComment={onAddComment}
        />
      </div>
    </section>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────

function PermissionRequestsDashboardProposal() {
  const [activePage, setActivePage] = useState('dashboard');

  const departments = useMemo(() => [
    { label: 'Construction', count: 42, tone: 'linear-gradient(135deg, #eaf4ff 0%, #dbeefe 100%)', icon: <ConstructionIcon /> },
    { label: 'Firefighters', count: 18, tone: 'linear-gradient(135deg, #edf7ff 0%, #d9effa 100%)', icon: <FireIcon /> },
    { label: 'Planning', count: 27, tone: 'linear-gradient(135deg, #eef8ff 0%, #e1f4ff 100%)', icon: <PlanningIcon /> },
    { label: 'Health', count: 31, tone: 'linear-gradient(135deg, #f4fbff 0%, #e6f6ff 100%)', icon: <HealthIcon /> },
    { label: 'Engineering', count: 24, tone: 'linear-gradient(135deg, #eff7ff 0%, #dcebfb 100%)', icon: <EngineeringIcon /> },
  ], []);

  const requests = useMemo(() => [
    {
      id: 'PR-1048', applicant: 'Metro Build Group', department: 'Construction',
      status: 'Under Review', priority: 'High', date: '2026-06-03', officer: 'J. Morales',
      workflow: [
        { id: 1, label: 'Submitted',   date: '06-03', actor: 'Metro Build',  status: 'completed' },
        { id: 2, label: 'Doc Review',  date: '06-04', actor: 'J. Morales',   status: 'completed' },
        { id: 3, label: 'Docs Received', date: '06-05', actor: 'Metro Build', status: 'completed' },
        { id: 4, label: 'Under Review', date: '06-07', actor: 'J. Morales',  status: 'current' },
        { id: 5, label: 'Inspection',  date: null,    actor: null,            status: 'pending' },
        { id: 6, label: 'Decision',    date: null,    actor: null,            status: 'pending' },
      ],
      events: [
        { date: '2026-06-03', time: '09:00', type: 'submit',    event: 'Application submitted',              actor: 'Metro Build Group' },
        { date: '2026-06-04', time: '11:30', type: 'request',   event: 'Documents requested by officer',     actor: 'J. Morales',       note: 'Missing site plan and safety checklist' },
        { date: '2026-06-05', time: '14:15', type: 'upload',    event: 'Documents uploaded by applicant',    actor: 'Metro Build Group', note: 'Site plan v1 and safety checklist attached' },
        { date: '2026-06-07', time: '09:00', type: 'review',    event: 'Technical review started',           actor: 'J. Morales',       note: 'Structural load calculations sent to external consultant' },
      ],
    },
    {
      id: 'PR-1049', applicant: 'City Fire Unit A', department: 'Firefighters',
      status: 'Approved', priority: 'Critical', date: '2026-06-02', officer: 'J. Morales',
      workflow: [
        { id: 1, label: 'Submitted',   date: '06-02', actor: 'Fire Unit A', status: 'completed' },
        { id: 2, label: 'Fast-track',  date: '06-02', actor: 'J. Morales',  status: 'completed' },
        { id: 3, label: 'Inspection',  date: '06-02', actor: 'A. Watts',    status: 'completed' },
        { id: 4, label: 'Approved',    date: '06-02', actor: 'J. Morales',  status: 'completed' },
      ],
      events: [
        { date: '2026-06-02', time: '06:30', type: 'submit',    event: 'Emergency permit submitted',               actor: 'City Fire Unit A', note: 'Critical incident — fast-track protocol activated' },
        { date: '2026-06-02', time: '07:00', type: 'review',    event: 'Fast-track review initiated',              actor: 'J. Morales' },
        { date: '2026-06-02', time: '10:00', type: 'inspection', event: 'On-site inspection completed',            actor: 'A. Watts',         note: 'All safety egress routes verified and compliant' },
        { date: '2026-06-02', time: '11:45', type: 'approval',  event: 'Permit approved — critical clearance',     actor: 'J. Morales' },
      ],
    },
    {
      id: 'PR-1050', applicant: 'North District Planning Office', department: 'Planning',
      status: 'Pending Documents', priority: 'Medium', date: '2026-06-02', officer: 'S. Alvarez',
      workflow: [
        { id: 1, label: 'Submitted',   date: '06-02', actor: 'N. District', status: 'completed' },
        { id: 2, label: 'Doc Request', date: '06-03', actor: 'S. Alvarez',  status: 'completed' },
        { id: 3, label: 'Pending Docs', date: null,   actor: null,          status: 'blocked' },
        { id: 4, label: 'Review',      date: null,    actor: null,          status: 'pending' },
        { id: 5, label: 'Decision',    date: null,    actor: null,          status: 'pending' },
      ],
      events: [
        { date: '2026-06-02', time: '11:00', type: 'submit',   event: 'Zoning variance application submitted',     actor: 'N. District Planning' },
        { date: '2026-06-03', time: '09:15', type: 'review',   event: 'Initial document review',                   actor: 'S. Alvarez', note: 'Application is incomplete' },
        { date: '2026-06-03', time: '09:30', type: 'request',  event: 'Additional documents requested',            actor: 'S. Alvarez', note: 'Environmental impact report and parcel ownership records required' },
        { date: '2026-06-04', time: '16:00', type: 'blocked',  event: 'Application on hold — awaiting documents',  actor: 'System',     note: 'Deadline for submission: 2026-06-15' },
      ],
    },
    {
      id: 'PR-1051', applicant: 'Green Valley Clinic', department: 'Health',
      status: 'In Progress', priority: 'High', date: '2026-06-01', officer: 'R. Chen',
      workflow: [
        { id: 1, label: 'Submitted',   date: '06-01', actor: 'GV Clinic',  status: 'completed' },
        { id: 2, label: 'Docs OK',     date: '06-01', actor: 'R. Chen',    status: 'completed' },
        { id: 3, label: 'Review',      date: '06-03', actor: 'R. Chen',    status: 'completed' },
        { id: 4, label: 'Inspection',  date: '06-06', actor: 'L. Park',    status: 'current' },
        { id: 5, label: 'Revision',    date: null,    actor: null,          status: 'pending' },
        { id: 6, label: 'Decision',    date: null,    actor: null,          status: 'pending' },
      ],
      events: [
        { date: '2026-06-01', time: '08:20', type: 'submit',    event: 'Renovation permit submitted',              actor: 'Green Valley Clinic' },
        { date: '2026-06-01', time: '14:00', type: 'review',    event: 'Document check passed',                   actor: 'R. Chen', note: 'All required documents received' },
        { date: '2026-06-03', time: '10:30', type: 'review',    event: 'Technical review started',                actor: 'R. Chen' },
        { date: '2026-06-04', time: '14:00', type: 'rejection', event: 'Structural plan rejected',               actor: 'R. Chen', note: 'Load-bearing wall removal not compliant with updated seismic code' },
        { date: '2026-06-05', time: '09:00', type: 'revision',  event: 'Revision submitted by applicant',         actor: 'Green Valley Clinic', note: 'Asbestos abatement plan added; structural drawings updated' },
        { date: '2026-06-06', time: '11:00', type: 'inspection', event: 'Field inspection scheduled',             actor: 'L. Park', note: 'Sanitation and HVAC systems to be evaluated on-site' },
      ],
    },
    {
      id: 'PR-1052', applicant: 'BridgeWorks Engineering', department: 'Engineering',
      status: 'Awaiting Sign-off', priority: 'Medium', date: '2026-06-01', officer: 'L. Torres',
      workflow: [
        { id: 1, label: 'Submitted',   date: '06-01', actor: 'BridgeWorks', status: 'completed' },
        { id: 2, label: 'Docs OK',     date: '06-02', actor: 'L. Torres',   status: 'completed' },
        { id: 3, label: 'Tech Review', date: '06-03', actor: 'L. Torres',   status: 'completed' },
        { id: 4, label: 'Inspection',  date: '06-05', actor: 'T. Ng',       status: 'completed' },
        { id: 5, label: 'Sign-off',    date: '06-09', actor: 'L. Torres',   status: 'current' },
        { id: 6, label: 'Approval',    date: null,    actor: null,           status: 'pending' },
      ],
      events: [
        { date: '2026-06-01', time: '08:45', type: 'submit',    event: 'Electrical infrastructure permit submitted', actor: 'BridgeWorks Engineering' },
        { date: '2026-06-02', time: '10:00', type: 'review',    event: 'Document review passed',                    actor: 'L. Torres' },
        { date: '2026-06-03', time: '14:00', type: 'review',    event: 'Technical review — structural load analysis', actor: 'L. Torres', note: 'Load calculations sent to external consultant for verification' },
        { date: '2026-06-05', time: '09:30', type: 'inspection', event: 'Electrical conduit inspection',            actor: 'T. Ng', note: 'Passed. All conduits on floors 1–2 meet NEC clearance' },
        { date: '2026-06-07', time: '11:00', type: 'revision',  event: 'Minor revision requested',                  actor: 'L. Torres', note: 'Panel diagram must include load schedule per city code §4.3.2' },
        { date: '2026-06-08', time: '15:30', type: 'upload',    event: 'Revised panel diagram uploaded',            actor: 'BridgeWorks Engineering' },
        { date: '2026-06-09', time: '10:00', type: 'review',    event: 'Final review — awaiting senior sign-off',   actor: 'L. Torres' },
      ],
    },
  ], []);

  const wizardDepartments = useMemo(() => [
    {
      department: 'Construction',
      focus: 'Site permit and work-zone safety',
      steps: ['Applicant details', 'Site map & coordinates', 'Safety checklist', 'Inspection review'],
      sampleFields: ['Applicant name', 'Project type', 'Site location', 'Estimated start date'],
    },
    {
      department: 'Firefighters',
      focus: 'Emergency access and equipment authorization',
      steps: ['Incident type', 'Access route', 'Equipment list', 'Approval signature'],
      sampleFields: ['Incident type', 'Response route', 'Equipment list', 'Supervisor approval'],
    },
    {
      department: 'Planning',
      focus: 'Land use and zoning validation',
      steps: ['Project summary', 'Land use category', 'Compliance notes', 'Council review'],
      sampleFields: ['Project summary', 'Zoning category', 'Compliance notes', 'Council review'],
    },
    {
      department: 'Health',
      focus: 'Facility and public safety compliance',
      steps: ['Facility profile', 'Occupancy details', 'Sanitation review', 'Permit issuance'],
      sampleFields: ['Facility profile', 'Occupancy details', 'Sanitation review', 'Permit issuance'],
    },
    {
      department: 'Engineering',
      focus: 'Technical design and infrastructure review',
      steps: ['Design package', 'Structural notes', 'Technical clearance', 'Final sign-off'],
      sampleFields: ['Design package', 'Structural notes', 'Technical clearance', 'Final sign-off'],
    },
  ], []);

  const [expandedRequest, setExpandedRequest] = useState(null);

  function goToPage(page) {
    setActivePage(page);
    window.scrollTo(0, 0);
  }

  if (activePage === 'wizard') {
    return <WizardScreen onBack={() => goToPage('dashboard')} wizardDepartments={wizardDepartments} />;
  }

  if (activePage === 'plans') {
    return <PlansScreen onBack={() => goToPage('dashboard')} />;
  }

  return (
    <section className="space-y-6 p-4 md:p-6 bg-slate-50 min-h-screen text-slate-900">
      <header className="rounded-3xl bg-gradient-to-r from-[#1B4F89] via-[#1F5D98] to-[#22A6DE] p-6 text-white shadow-xl">
        <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-semibold">Centricity IQ</h1>
            <p className="mt-2 text-slate-200 max-w-3xl">A centralized English-language dashboard for managing permits, approvals, document checks, and department-specific review workflows.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => goToPage('plans')}
              className="rounded-xl bg-white/20 px-4 py-2 font-semibold text-white shadow-sm ring-1 ring-white/30 transition-colors hover:bg-white/30 flex items-center gap-2"
            >
              <FolderPlanIcon className="h-4 w-4" />
              Plans
            </button>
            <button
              type="button"
              onClick={() => goToPage('wizard')}
              className="rounded-xl bg-white/15 px-4 py-2 font-semibold text-white shadow-sm ring-1 ring-white/20 transition-colors hover:bg-white/25"
            >
              + New Request
            </button>
          </div>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Total Requests" value="142" subtitle="Across all departments" accent="#1B4F89" />
        <StatCard title="Pending Review" value="36" subtitle="Waiting for officer approval" accent="#22A6DE" />
        <StatCard title="Approved Today" value="19" subtitle="Fast-track decisions completed" accent="#333333" />
        <StatCard title="Urgent Cases" value="7" subtitle="High-priority permits" accent="#1B4F89" />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-[1.2fr_0.8fr] gap-6">
        <article className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="text-xl font-semibold text-[#1B4F89]">Department Overview</h2>
              <p className="text-sm text-gray-500">Coverage for construction, firefighters, planning, health, and engineering.</p>
            </div>
            <span className="rounded-full bg-[#eef6ff] px-3 py-1 text-xs font-semibold text-[#1B4F89]">Live status</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {departments.map((item) => (
              <DepartmentChip key={item.label} label={item.label} count={item.count} tone={item.tone} icon={item.icon} />
            ))}
          </div>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200">
              <p className="text-sm text-slate-500">Average Review Time</p>
              <p className="text-2xl font-semibold text-slate-900 mt-1">4.8 days</p>
              <p className="text-xs text-slate-500 mt-2">Improved by 12% this month</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 border border-slate-200">
              <p className="text-sm text-slate-500">Document Completion Rate</p>
              <p className="text-2xl font-semibold text-slate-900 mt-1">88%</p>
              <p className="text-xs text-slate-500 mt-2">Most common issue: missing site map</p>
            </div>
          </div>
        </article>

        <article className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-[#1B4F89]">Priority Queue</h2>
          <p className="text-sm text-gray-500 mt-1">Immediate attention requests</p>
          <ul className="mt-4 space-y-3">
            {['Critical safety permits', 'Expired inspection documents', 'Cross-department coordination', 'Public facility approvals'].map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-xl border border-[#d7ebfb] bg-[#f4fbff] p-3 text-sm text-[#1B4F89]">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#22A6DE]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => goToPage('plans')}
            className="mt-4 w-full rounded-xl border border-[#d7ebfb] bg-[#f4fbff] px-3 py-2.5 text-sm font-semibold text-[#1B4F89] hover:bg-[#e0f1ff] transition-colors flex items-center justify-center gap-2"
          >
            <FolderPlanIcon className="h-4 w-4" />
            View All Plans
          </button>
        </article>
      </section>

      <section className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-[#1B4F89]">Recent Requests</h2>
            <p className="text-sm text-gray-500">Click a row to expand the workflow timeline and activity log.</p>
          </div>
          <button type="button" className="rounded-xl border border-slate-200 bg-[#f8fbff] px-3 py-2 text-sm text-[#1B4F89] hover:bg-[#eff6ff]">Export Report</button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-6 py-3 text-left font-medium">Request ID</th>
                <th className="px-6 py-3 text-left font-medium">Applicant</th>
                <th className="px-6 py-3 text-left font-medium">Department</th>
                <th className="px-6 py-3 text-left font-medium">Status</th>
                <th className="px-6 py-3 text-left font-medium">Priority</th>
                <th className="px-6 py-3 text-left font-medium">Date</th>
                <th className="px-6 py-3 text-left font-medium w-8"></th>
              </tr>
            </thead>
            <tbody>
              {requests.map((item) => {
                const isExpanded = expandedRequest === item.id;
                const currentStep = item.workflow.find(s => s.status === 'current' || s.status === 'blocked');
                const completedCount = item.workflow.filter(s => s.status === 'completed').length;
                const totalSteps = item.workflow.length;
                const progressPct = Math.round((completedCount / totalSteps) * 100);
                return (
                  <React.Fragment key={item.id}>
                    <tr
                      className={`border-t border-gray-100 cursor-pointer transition-colors ${isExpanded ? 'bg-[#f4fbff]' : 'hover:bg-slate-50'}`}
                      onClick={() => setExpandedRequest(isExpanded ? null : item.id)}
                    >
                      <td className="px-6 py-4 font-semibold text-slate-900">{item.id}</td>
                      <td className="px-6 py-4">{item.applicant}</td>
                      <td className="px-6 py-4">{item.department}</td>
                      <td className="px-6 py-4">
                        <span className="rounded-full bg-[#edf7ff] px-2.5 py-1 text-xs font-semibold text-[#1B4F89]">{item.status}</span>
                      </td>
                      <td className="px-6 py-4">{item.priority}</td>
                      <td className="px-6 py-4 text-gray-500">{item.date}</td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col items-end gap-1">
                          <div className="flex items-center gap-1.5">
                            <div className="w-16 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all"
                                style={{
                                  width: `${progressPct}%`,
                                  background: progressPct === 100 ? '#22c55e' : '#22A6DE',
                                }}
                              />
                            </div>
                            <span className="text-[10px] text-slate-400 font-medium">{completedCount}/{totalSteps}</span>
                          </div>
                          <ChevronDownIcon className={`h-3.5 w-3.5 text-slate-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                        </div>
                      </td>
                    </tr>
                    {isExpanded && (
                      <tr>
                        <td colSpan={7} className="p-0">
                          <RequestDetailPanel request={item} />
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  );
}

window.PermissionRequestsDashboardProposal = PermissionRequestsDashboardProposal;
