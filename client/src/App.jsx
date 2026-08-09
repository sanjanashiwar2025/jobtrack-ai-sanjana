import { useEffect, useMemo, useRef, useState } from "react";

import {
  LayoutDashboard,
  BriefcaseBusiness,
  CalendarClock,
  Mic,
  FileText,
  Bot,
  BarChart3,
  Settings,
  Plus,
  Search,
  Bell,
  ChevronDown,
  MoreHorizontal,
  ExternalLink,
  Pencil,
  Trash2,
  X,
  Check,
  Clock3,
  MapPin,
  Link as LinkIcon,
  Building2,
  Sparkles,
  Play,
  Square,
  RotateCcw,
  Save,
  Upload,
  Download,
  Filter,
  ArrowUpRight,
  TrendingUp,
  Target,
  Award,
  CircleAlert,
  CheckCircle2,
  XCircle,
  Menu,
  Moon,
  Palette,
  User,
  Shield,
  Database,
  ChevronRight,
} from "lucide-react";

import "./App.css";

const initialApplications = [
  {
    id: 1,
    company: "Google",
    role: "AI / ML Intern",
    location: "Bangalore",
    locationType: "Hybrid",
    salary: "₹50,000/month",
    source: "LinkedIn",
    resume: "AI Resume v2",
    dateApplied: "2026-08-02",
    deadline: "2026-08-10",
    status: "Interview",
    notes: "Prepare ML fundamentals and Python.",
    lastUpdate: "2026-08-04",
    referral: "",
  },
  {
    id: 2,
    company: "Microsoft",
    role: "Software Engineer Intern",
    location: "Hyderabad",
    locationType: "Onsite",
    salary: "₹45,000/month",
    source: "Campus",
    resume: "Software Resume",
    dateApplied: "2026-08-01",
    deadline: "2026-08-12",
    status: "Applied",
    notes: "Waiting for OA.",
    lastUpdate: "2026-08-01",
    referral: "",
  },
  {
    id: 3,
    company: "Amazon",
    role: "Data Analyst Intern",
    location: "Bangalore",
    locationType: "Hybrid",
    salary: "₹40,000/month",
    source: "Internshala",
    resume: "Data Resume",
    dateApplied: "2026-07-30",
    deadline: "2026-08-15",
    status: "Screening",
    notes: "SQL and analytics preparation.",
    lastUpdate: "2026-08-03",
    referral: "",
  },
  {
    id: 4,
    company: "Tesla",
    role: "AI Research Intern",
    location: "Remote",
    locationType: "Remote",
    salary: "₹60,000/month",
    source: "LinkedIn",
    resume: "AI Resume v2",
    dateApplied: "2026-08-04",
    deadline: "2026-08-18",
    status: "Applied",
    notes: "Research role. Follow up after one week.",
    lastUpdate: "2026-08-04",
    referral: "",
  },
];

const interviewQuestions = {
  "AI / ML": [
    "Tell me about yourself and your interest in AI.",
    "Explain overfitting and how you would prevent it.",
    "What is the difference between supervised and unsupervised learning?",
    "Tell me about an AI project you have worked on.",
    "How would you evaluate a machine learning model?",
  ],
  "Software Engineering": [
    "Tell me about yourself.",
    "Explain a challenging programming problem you solved.",
    "What is the difference between an array and a linked list?",
    "How do you debug code that is not working?",
    "Tell me about a project you are proud of.",
  ],
  "Data": [
    "Tell me about yourself.",
    "How would you clean a messy dataset?",
    "What is the difference between correlation and causation?",
    "Explain SQL joins.",
    "How would you communicate insights to a non-technical person?",
  ],
  General: [
    "Tell me about yourself.",
    "Why do you want this role?",
    "What are your strengths?",
    "Tell me about a challenge you faced.",
    "Where do you see yourself in five years?",
  ],
};

const stages = [
  "Saved",
  "Applied",
  "OA / Assessment",
  "Interview",
  "Offer",
  "Rejected",
  "Withdrawn",
];

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem("jobtrack-applications");
    return saved ? JSON.parse(saved) : initialApplications;
  });

  const [interviews, setInterviews] = useState(() => {
    const saved = localStorage.getItem("jobtrack-interviews");
    return saved ? JSON.parse(saved) : [];
  });

  const [resumes, setResumes] = useState(() => {
    const saved = localStorage.getItem("jobtrack-resumes");
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            name: "AI Resume v2",
            type: "AI / ML",
            updated: "Aug 2, 2026",
            applications: 3,
          },
          {
            id: 2,
            name: "Software Resume",
            type: "Software Engineering",
            updated: "Jul 28, 2026",
            applications: 2,
          },
          {
            id: 3,
            name: "Data Resume",
            type: "Data Analytics",
            updated: "Jul 24, 2026",
            applications: 1,
          },
        ];
  });

  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);

  const [applicationForm, setApplicationForm] = useState({
    company: "",
    role: "",
    location: "",
    locationType: "Hybrid",
    salary: "",
    source: "LinkedIn",
    resume: "",
    referral: "",
    dateApplied: "",
    deadline: "",
    status: "Applied",
    notes: "",
  });

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const [selectedInterview, setSelectedInterview] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      "jobtrack-applications",
      JSON.stringify(applications)
    );
  }, [applications]);

  useEffect(() => {
    localStorage.setItem("jobtrack-interviews", JSON.stringify(interviews));
  }, [interviews]);

  useEffect(() => {
    localStorage.setItem("jobtrack-resumes", JSON.stringify(resumes));
  }, [resumes]);

  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const matchesSearch =
        app.company.toLowerCase().includes(search.toLowerCase()) ||
        app.role.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        filterStatus === "All" || app.status === filterStatus;

      return matchesSearch && matchesStatus;
    });
  }, [applications, search, filterStatus]);

  const stats = {
    total: applications.length,
    interviews: applications.filter((a) => a.status === "Interview").length,
    offers: applications.filter((a) => a.status === "Offer").length,
    rejected: applications.filter((a) => a.status === "Rejected").length,
    applied: applications.filter((a) => a.status === "Applied").length,
    screening: applications.filter((a) => a.status === "Screening").length,
  };

  const responseRate =
    stats.total > 0
      ? Math.round(
          ((stats.interviews + stats.offers + stats.screening) /
            stats.total) *
            100
        )
      : 0;

  const offerRate =
    stats.total > 0 ? Math.round((stats.offers / stats.total) * 100) : 0;

  function openNewApplication() {
    setEditingApplication(null);

    setApplicationForm({
      company: "",
      role: "",
      location: "",
      locationType: "Hybrid",
      salary: "",
      source: "LinkedIn",
      resume: resumes[0]?.name || "",
      referral: "",
      dateApplied: new Date().toISOString().slice(0, 10),
      deadline: "",
      status: "Applied",
      notes: "",
    });

    setShowApplicationModal(true);
  }

  function editApplication(app) {
    setEditingApplication(app);
    setApplicationForm({
      company: app.company || "",
      role: app.role || "",
      location: app.location || "",
      locationType: app.locationType || "Hybrid",
      salary: app.salary || "",
      source: app.source || "LinkedIn",
      resume: app.resume || "",
      referral: app.referral || "",
      dateApplied: app.dateApplied || "",
      deadline: app.deadline || "",
      status: app.status || "Applied",
      notes: app.notes || "",
    });

    setShowApplicationModal(true);
  }

  function saveApplication(e) {
    e.preventDefault();

    if (!applicationForm.company || !applicationForm.role) {
      return;
    }

    if (editingApplication) {
      setApplications((prev) =>
        prev.map((app) =>
          app.id === editingApplication.id
            ? {
                ...app,
                ...applicationForm,
                lastUpdate: new Date().toISOString().slice(0, 10),
              }
            : app
        )
      );
    } else {
      const newApplication = {
        id: Date.now(),
        ...applicationForm,
        lastUpdate: new Date().toISOString().slice(0, 10),
      };

      setApplications((prev) => [newApplication, ...prev]);
    }

    setShowApplicationModal(false);
  }

  function deleteApplication(id) {
    setApplications((prev) => prev.filter((app) => app.id !== id));
  }

  function changeStatus(id, status) {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === id
          ? {
              ...app,
              status,
              lastUpdate: new Date().toISOString().slice(0, 10),
            }
          : app
      )
    );
  }

  function navigate(page) {
    setActivePage(page);
    setSidebarOpen(false);
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">J</div>

          <div>
            <div className="brand-name">
              JobTrack <span>AI</span>
            </div>

            <div className="brand-subtitle">Career command center</div>
          </div>
        </div>

        <div className="sidebar-divider" />

        <div className="nav-label">WORKSPACE</div>

        <NavItem
          icon={<LayoutDashboard size={18} />}
          label="Dashboard"
          active={activePage === "Dashboard"}
          onClick={() => navigate("Dashboard")}
        />

        <NavItem
          icon={<BriefcaseBusiness size={18} />}
          label="Applications"
          active={activePage === "Applications"}
          onClick={() => navigate("Applications")}
        />

        <NavItem
          icon={<CalendarClock size={18} />}
          label="Deadlines"
          active={activePage === "Deadlines"}
          onClick={() => navigate("Deadlines")}
          badge={applications.filter((a) => a.deadline).length}
        />

        <NavItem
          icon={<Mic size={18} />}
          label="Interviews"
          active={activePage === "Interviews"}
          onClick={() => navigate("Interviews")}
        />

        <div className="nav-label nav-label-space">TOOLS</div>

        <NavItem
          icon={<FileText size={18} />}
          label="Resume Studio"
          active={activePage === "Resume Studio"}
          onClick={() => navigate("Resume Studio")}
        />

        <NavItem
          icon={<Bot size={18} />}
          label="AI Interview"
          active={activePage === "AI Interview"}
          onClick={() => navigate("AI Interview")}
          special
        />

        <NavItem
          icon={<BarChart3 size={18} />}
          label="Analytics"
          active={activePage === "Analytics"}
          onClick={() => navigate("Analytics")}
        />

        <div className="nav-label nav-label-space">SYSTEM</div>

        <NavItem
          icon={<Settings size={18} />}
          label="Settings"
          active={activePage === "Settings"}
          onClick={() => navigate("Settings")}
        />

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <Sparkles size={18} />

            <div>
              <strong>JobTrack AI</strong>
              <span>Build your career smarter.</span>
            </div>
          </div>

          <div className="user-card">
            <div className="user-avatar">S</div>

            <div className="user-info">
              <strong>Sanjana</strong>
              <span>Job Seeker</span>
            </div>

            <ChevronDown size={15} />
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <main className="main-content">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={22} />
          </button>

          <div className="breadcrumb">
            <span>JobTrack AI</span>
            <ChevronRight size={14} />
            <strong>{activePage}</strong>
          </div>

          <div className="topbar-actions">
            <div className="search-mini">
              <Search size={17} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search applications..."
              />
            </div>

            <button className="icon-button">
              <Bell size={19} />
              <span className="notification-dot" />
            </button>

            <div className="top-avatar">S</div>
          </div>
        </header>

        {activePage === "Dashboard" && (
          <Dashboard
            applications={applications}
            stats={stats}
            responseRate={responseRate}
            offerRate={offerRate}
            onAdd={openNewApplication}
            onNavigate={navigate}
          />
        )}

        {activePage === "Applications" && (
          <ApplicationsPage
            applications={filteredApplications}
            allApplications={applications}
            search={search}
            setSearch={setSearch}
            filterStatus={filterStatus}
            setFilterStatus={setFilterStatus}
            onAdd={openNewApplication}
            onEdit={editApplication}
            onDelete={deleteApplication}
            onStatusChange={changeStatus}
          />
        )}

        {activePage === "Deadlines" && (
          <DeadlinesPage
            applications={applications}
            onEdit={editApplication}
            onAdd={openNewApplication}
          />
        )}

        {activePage === "Interviews" && (
          <InterviewsPage
            applications={applications}
            interviews={interviews}
            onNavigate={navigate}
            onSelect={setSelectedInterview}
          />
        )}

        {activePage === "AI Interview" && (
          <MockInterviewPage
            applications={applications}
            interviews={interviews}
            setInterviews={setInterviews}
            selectedInterview={selectedInterview}
            setSelectedInterview={setSelectedInterview}
          />
        )}

        {activePage === "Resume Studio" && (
          <ResumePage resumes={resumes} setResumes={setResumes} />
        )}

        {activePage === "Analytics" && (
          <AnalyticsPage
            applications={applications}
            stats={stats}
            responseRate={responseRate}
            offerRate={offerRate}
          />
        )}

        {activePage === "Settings" && <SettingsPage />}
      </main>

      {showApplicationModal && (
        <ApplicationModal
          editing={editingApplication}
          form={applicationForm}
          setForm={setApplicationForm}
          onClose={() => setShowApplicationModal(false)}
          onSave={saveApplication}
          resumes={resumes}
        />
      )}
    </div>
  );
}

function NavItem({ icon, label, active, onClick, badge, special }) {
  return (
    <button
      className={`nav-item ${active ? "active" : ""} ${
        special ? "nav-special" : ""
      }`}
      onClick={onClick}
    >
      <span className="nav-icon">{icon}</span>
      <span>{label}</span>

      {badge !== undefined && <small>{badge}</small>}
    </button>
  );
}

function Dashboard({
  applications,
  stats,
  responseRate,
  offerRate,
  onAdd,
  onNavigate,
}) {
  const recent = applications.slice(0, 4);

  return (
    <div className="page">
      <div className="hero-header">
        <div>
          <div className="eyebrow">
            <span />
            YOUR CAREER COMMAND CENTER
          </div>

          <h1>
            Good evening, <em>Sanjana.</em>
          </h1>

          <p>
            Stay organised, stay prepared, and turn every application into an
            opportunity.
          </p>
        </div>

        <button className="gold-button" onClick={onAdd}>
          <Plus size={18} />
          Add Application
        </button>
      </div>

      <div className="stat-grid">
        <StatCard
          icon={<BriefcaseBusiness size={21} />}
          label="Applications"
          value={stats.total}
          note="Total tracked"
        />

        <StatCard
          icon={<Mic size={21} />}
          label="Interviews"
          value={stats.interviews}
          note={`${responseRate}% response rate`}
        />

        <StatCard
          icon={<Award size={21} />}
          label="Offers"
          value={stats.offers}
          note={`${offerRate}% offer rate`}
        />

        <StatCard
          icon={<Target size={21} />}
          label="In Progress"
          value={stats.applied + stats.screening}
          note="Keep pushing"
        />
      </div>

      <div className="dashboard-grid">
        <section className="lux-card pipeline-card">
          <CardHeading
            eyebrow="APPLICATION FLOW"
            title="Your Pipeline"
            subtitle="A snapshot of where your opportunities stand."
            action={
              <button
                className="text-button"
                onClick={() => onNavigate("Applications")}
              >
                View all <ArrowUpRight size={15} />
              </button>
            }
          />

          <div className="pipeline-visual">
            {[
              ["Applied", stats.applied, "green"],
              ["Screening", stats.screening, "gold"],
              ["Interview", stats.interviews, "wine"],
              ["Offer", stats.offers, "cream"],
              [
                "Rejected",
                applications.filter((a) => a.status === "Rejected").length,
                "muted",
              ],
            ].map(([label, value, color]) => (
              <div className="pipeline-stage" key={label}>
                <div className={`pipeline-circle ${color}`}>{value}</div>
                <span>{label}</span>
              </div>
            ))}
          </div>

          <div className="pipeline-line">
            <div style={{ width: `${Math.min(100, stats.total * 8)}%` }} />
          </div>
        </section>

        <section className="lux-card focus-card">
          <CardHeading
            eyebrow="TODAY"
            title="Your Focus"
            subtitle="Small actions compound into big results."
          />

          <div className="focus-list">
            <FocusItem
              icon={<CircleAlert size={17} />}
              title="Follow up with Google"
              subtitle="No update for 2 days"
              urgent
            />

            <FocusItem
              icon={<CalendarClock size={17} />}
              title="Microsoft assessment"
              subtitle="Deadline in 2 days"
            />

            <FocusItem
              icon={<Mic size={17} />}
              title="Practice mock interview"
              subtitle="10 minutes recommended"
            />
          </div>

          <button
            className="outline-button full"
            onClick={() => onNavigate("AI Interview")}
          >
            <Sparkles size={16} />
            Start AI Practice
          </button>
        </section>
      </div>

      <div className="dashboard-grid lower">
        <section className="lux-card">
          <CardHeading
            eyebrow="LATEST"
            title="Recent Applications"
            subtitle="Your latest career moves."
            action={
              <button
                className="text-button"
                onClick={() => onNavigate("Applications")}
              >
                Manage <ArrowUpRight size={15} />
              </button>
            }
          />

          <ApplicationMiniList applications={recent} />
        </section>

        <section className="lux-card">
          <CardHeading
            eyebrow="UP NEXT"
            title="Deadlines"
            subtitle="Never let an opportunity slip."
            action={
              <button
                className="text-button"
                onClick={() => onNavigate("Deadlines")}
              >
                Calendar <ArrowUpRight size={15} />
              </button>
            }
          />

          <DeadlineMiniList applications={applications} />
        </section>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, note }) {
  return (
    <div className="lux-card stat-card">
      <div className="stat-icon">{icon}</div>

      <div className="stat-content">
        <span>{label}</span>
        <strong>{value}</strong>
        <small>{note}</small>
      </div>

      <TrendingUp className="stat-trend" size={17} />
    </div>
  );
}

function CardHeading({ eyebrow, title, subtitle, action }) {
  return (
    <div className="card-heading">
      <div>
        <div className="card-eyebrow">{eyebrow}</div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>

      {action}
    </div>
  );
}

function FocusItem({ icon, title, subtitle, urgent }) {
  return (
    <div className="focus-item">
      <div className={`focus-icon ${urgent ? "urgent" : ""}`}>{icon}</div>

      <div>
        <strong>{title}</strong>
        <span>{subtitle}</span>
      </div>

      <ChevronRight size={16} />
    </div>
  );
}

function ApplicationMiniList({ applications }) {
  return (
    <div className="mini-list">
      {applications.map((app) => (
        <div className="mini-row" key={app.id}>
          <div className="company-mark">
            {app.company.slice(0, 1).toUpperCase()}
          </div>

          <div className="mini-main">
            <strong>{app.company}</strong>
            <span>{app.role}</span>
          </div>

          <StatusBadge status={app.status} />
        </div>
      ))}
    </div>
  );
}

function DeadlineMiniList({ applications }) {
  const items = applications
    .filter((a) => a.deadline)
    .sort((a, b) => a.deadline.localeCompare(b.deadline))
    .slice(0, 3);

  return (
    <div className="mini-list">
      {items.map((app) => (
        <div className="deadline-row" key={app.id}>
          <div className="date-box">
            <strong>{app.deadline.slice(8, 10)}</strong>
            <span>{new Date(app.deadline).toLocaleString("en", { month: "short" })}</span>
          </div>

          <div>
            <strong>{app.company}</strong>
            <span>{app.role}</span>
          </div>

          <ChevronRight size={16} />
        </div>
      ))}
    </div>
  );
}

function ApplicationsPage({
  applications,
  allApplications,
  search,
  setSearch,
  filterStatus,
  setFilterStatus,
  onAdd,
  onEdit,
  onDelete,
  onStatusChange,
}) {
  const [view, setView] = useState("table");

  return (
    <div className="page">
      <PageTitle
        eyebrow="APPLICATIONS"
        title="Your Opportunities"
        subtitle="Track every application from first click to final offer."
        action={
          <button className="gold-button" onClick={onAdd}>
            <Plus size={18} />
            Add Application
          </button>
        }
      />

      <div className="toolbar lux-card">
        <div className="big-search">
          <Search size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search company or role..."
          />
        </div>

        <div className="filter-control">
          <Filter size={16} />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="All">All stages</option>
            {stages.map((stage) => (
              <option value={stage} key={stage}>
                {stage}
              </option>
            ))}
          </select>
        </div>

        <div className="view-switch">
          <button
            className={view === "table" ? "active" : ""}
            onClick={() => setView("table")}
          >
            List
          </button>

          <button
            className={view === "kanban" ? "active" : ""}
            onClick={() => setView("kanban")}
          >
            Kanban
          </button>
        </div>
      </div>

      {view === "table" ? (
        <section className="lux-card applications-table-card">
          <div className="table-head">
            <span>Company / Role</span>
            <span>Location</span>
            <span>Source</span>
            <span>Deadline</span>
            <span>Status</span>
            <span />
          </div>

          {applications.length === 0 ? (
            <EmptyState />
          ) : (
            applications.map((app) => (
              <div className="application-row" key={app.id}>
                <div className="company-cell">
                  <div className="company-mark large">
                    {app.company.slice(0, 1).toUpperCase()}
                  </div>

                  <div>
                    <strong>{app.company}</strong>
                    <span>{app.role}</span>
                  </div>
                </div>

                <div className="location-cell">
                  <MapPin size={14} />
                  <span>{app.location || "Remote"}</span>
                </div>

                <span className="source-pill">{app.source}</span>

                <div className="deadline-cell">
                  {app.deadline ? (
                    <>
                      <Clock3 size={14} />
                      {new Date(app.deadline).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                      })}
                    </>
                  ) : (
                    "—"
                  )}
                </div>

                <select
                  className={`status-select ${statusClass(app.status)}`}
                  value={app.status}
                  onChange={(e) => onStatusChange(app.id, e.target.value)}
                >
                  {stages.map((stage) => (
                    <option key={stage}>{stage}</option>
                  ))}
                </select>

                <div className="row-actions">
                  {app.url && (
                    <button className="small-icon">
                      <ExternalLink size={15} />
                    </button>
                  )}

                  <button
                    className="small-icon"
                    onClick={() => onEdit(app)}
                  >
                    <Pencil size={15} />
                  </button>

                  <button
                    className="small-icon danger"
                    onClick={() => onDelete(app.id)}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))
          )}
        </section>
      ) : (
        <Kanban applications={allApplications} onEdit={onEdit} />
      )}
    </div>
  );
}

function Kanban({ applications, onEdit }) {
  const kanbanStages = [
    "Saved",
    "Applied",
    "OA / Assessment",
    "Interview",
    "Offer",
  ];

  return (
    <div className="kanban">
      {kanbanStages.map((stage) => {
        const apps = applications.filter((a) => a.status === stage);

        return (
          <div className="kanban-column" key={stage}>
            <div className="kanban-heading">
              <span>{stage}</span>
              <b>{apps.length}</b>
            </div>

            <div className="kanban-cards">
              {apps.map((app) => (
                <div
                  className="kanban-card"
                  key={app.id}
                  onClick={() => onEdit(app)}
                >
                  <div className="kanban-card-top">
                    <div className="company-mark">
                      {app.company.slice(0, 1)}
                    </div>

                    <MoreHorizontal size={17} />
                  </div>

                  <strong>{app.company}</strong>
                  <span>{app.role}</span>

                  <div className="kanban-meta">
                    <span>
                      <MapPin size={12} />
                      {app.location}
                    </span>

                    {app.deadline && (
                      <span>
                        <Clock3 size={12} />
                        {new Date(app.deadline).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                        })}
                      </span>
                    )}
                  </div>
                </div>
              ))}

              {apps.length === 0 && (
                <div className="kanban-empty">No applications</div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function DeadlinesPage({ applications, onEdit, onAdd }) {
  const deadlineApps = applications
    .filter((a) => a.deadline)
    .sort((a, b) => a.deadline.localeCompare(b.deadline));

  return (
    <div className="page">
      <PageTitle
        eyebrow="DEADLINES & FOLLOW UPS"
        title="Never Miss the Moment"
        subtitle="Keep applications, assessments and follow-ups under control."
        action={
          <button className="gold-button" onClick={onAdd}>
            <Plus size={18} />
            Add Application
          </button>
        }
      />

      <div className="deadline-overview">
        <div className="lux-card deadline-stat">
          <CalendarClock size={21} />
          <div>
            <span>Upcoming</span>
            <strong>{deadlineApps.length}</strong>
          </div>
        </div>

        <div className="lux-card deadline-stat urgent-card">
          <CircleAlert size={21} />
          <div>
            <span>Needs attention</span>
            <strong>
              {deadlineApps.filter((a) => daysUntil(a.deadline) <= 3).length}
            </strong>
          </div>
        </div>

        <div className="lux-card deadline-stat">
          <CheckCircle2 size={21} />
          <div>
            <span>On track</span>
            <strong>
              {deadlineApps.filter((a) => daysUntil(a.deadline) > 3).length}
            </strong>
          </div>
        </div>
      </div>

      <section className="lux-card deadline-list-card">
        <CardHeading
          eyebrow="YOUR CALENDAR"
          title="Upcoming Deadlines"
          subtitle="Prioritised by urgency."
        />

        <div className="deadline-full-list">
          {deadlineApps.map((app) => {
            const days = daysUntil(app.deadline);

            return (
              <div className="deadline-full-row" key={app.id}>
                <div className={`big-date ${days <= 3 ? "urgent" : ""}`}>
                  <strong>
                    {new Date(app.deadline).toLocaleDateString("en-IN", {
                      day: "2-digit",
                    })}
                  </strong>

                  <span>
                    {new Date(app.deadline).toLocaleDateString("en-IN", {
                      month: "short",
                    })}
                  </span>
                </div>

                <div className="deadline-info">
                  <strong>{app.company}</strong>
                  <span>{app.role}</span>
                  <small>
                    {days === 0
                      ? "Due today"
                      : days < 0
                      ? "Past deadline"
                      : `${days} days remaining`}
                  </small>
                </div>

                <StatusBadge status={app.status} />

                <button
                  className="outline-button"
                  onClick={() => onEdit(app)}
                >
                  <Pencil size={15} />
                  Edit
                </button>
              </div>
            );
          })}

          {deadlineApps.length === 0 && <EmptyState />}
        </div>
      </section>
    </div>
  );
}

function InterviewsPage({ applications, interviews, onNavigate, onSelect }) {
  const interviewApps = applications.filter((a) => a.status === "Interview");

  return (
    <div className="page">
      <PageTitle
        eyebrow="INTERVIEW HUB"
        title="Interview Command Center"
        subtitle="Prepare smarter before every conversation."
        action={
          <button
            className="gold-button"
            onClick={() => onNavigate("AI Interview")}
          >
            <Sparkles size={18} />
            Start Mock Interview
          </button>
        }
      />

      <div className="interview-layout">
        <section className="lux-card">
          <CardHeading
            eyebrow="UPCOMING"
            title="Interview Schedule"
            subtitle="Your active interview opportunities."
          />

          <div className="interview-list">
            {interviewApps.map((app) => (
              <div className="interview-card" key={app.id}>
                <div className="company-mark large">
                  {app.company.slice(0, 1)}
                </div>

                <div className="interview-main">
                  <strong>{app.company}</strong>
                  <span>{app.role}</span>

                  <div className="interview-details">
                    <span>
                      <CalendarClock size={14} />
                      Schedule interview
                    </span>

                    <span>
                      <MapPin size={14} />
                      {app.location}
                    </span>
                  </div>
                </div>

                <button
                  className="outline-button"
                  onClick={() => onNavigate("AI Interview")}
                >
                  Practice
                </button>
              </div>
            ))}

            {interviewApps.length === 0 && (
              <EmptyState
                title="No interviews yet"
                subtitle="Applications that reach Interview will appear here."
              />
            )}
          </div>
        </section>

        <section className="lux-card">
          <CardHeading
            eyebrow="HISTORY"
            title="Previous Sessions"
            subtitle="Your mock interview progress."
          />

          <div className="history-list">
            {interviews.slice(0, 5).map((item) => (
              <button
                className="history-row"
                key={item.id}
                onClick={() => onSelect(item)}
              >
                <div className="history-score">
                  {item.score || "--"}
                </div>

                <div>
                  <strong>{item.role}</strong>
                  <span>{item.date}</span>
                </div>

                <ChevronRight size={16} />
              </button>
            ))}

            {interviews.length === 0 && (
              <EmptyState
                title="No sessions yet"
                subtitle="Complete a mock interview to build your history."
              />
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function MockInterviewPage({
  applications,
  interviews,
  setInterviews,
  selectedInterview,
  setSelectedInterview,
}) {
  const [mode, setMode] = useState("setup");
  const [role, setRole] = useState("AI / ML");
  const [company, setCompany] = useState("");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [recording, setRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioUrl, setAudioUrl] = useState("");
  const [feedback, setFeedback] = useState(null);

  const recorderRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);

  const questions =
    interviewQuestions[role] || interviewQuestions.General;

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  function startInterview() {
    setMode("interview");
    setQuestionIndex(0);
    setAnswer("");
    setFeedback(null);
    setAudioUrl("");
    setRecordingTime(0);
  }

  async function startRecording() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      chunksRef.current = [];

      const recorder = new MediaRecorder(stream);

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, {
          type: "audio/webm",
        });

        const url = URL.createObjectURL(blob);
        setAudioUrl(url);

        stream.getTracks().forEach((track) => track.stop());
      };

      recorderRef.current = recorder;
      recorder.start();

      setRecording(true);
      setRecordingTime(0);

      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } catch {
      alert(
        "Microphone permission is required for recording. You can still type your answer."
      );
    }
  }

  function stopRecording() {
    if (recorderRef.current) {
      recorderRef.current.stop();
    }

    setRecording(false);

    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  }

  function generateFeedback() {
    const text = answer.trim();

    if (!text) {
      alert("Type an answer first, or record your answer.");
      return;
    }

    const wordCount = text.split(/\s+/).length;

    const fillerWords = [
      "like",
      "basically",
      "umm",
      "uh",
      "actually",
      "you know",
      "maybe",
    ];

    const foundFillers = fillerWords.filter((word) =>
      text.toLowerCase().includes(word)
    );

    const clarity = Math.min(
      95,
      Math.max(55, 65 + Math.min(25, wordCount / 4))
    );

    const relevance = Math.min(
      95,
      Math.max(50, 60 + Math.min(30, wordCount / 5))
    );

    const communication = Math.max(
      45,
      Math.min(95, 82 - foundFillers.length * 5)
    );

    const score = Math.round(
      (clarity + relevance + communication) / 3
    );

    setFeedback({
      score,
      clarity: Math.round(clarity),
      relevance: Math.round(relevance),
      communication: Math.round(communication),
      fillerWords: foundFillers,
      wordCount,
      suggestions: [
        wordCount < 35
          ? "Your answer is a little short. Add a concrete example."
          : "Good answer length. Keep the structure concise.",
        foundFillers.length
          ? `Try reducing filler words such as ${foundFillers.join(", ")}.`
          : "Your answer does not rely heavily on filler words.",
        "Use the STAR structure when answering behavioural questions.",
      ],
      improved:
        "Start with a clear point, explain the situation or context, describe what you personally did, and finish with a measurable result or lesson learned.",
    });

    setMode("feedback");
  }

  function nextQuestion() {
    if (questionIndex < questions.length - 1) {
      setQuestionIndex((prev) => prev + 1);
      setAnswer("");
      setAudioUrl("");
      setFeedback(null);
      setMode("interview");
    } else {
      const score = feedback?.score || 78;

      const session = {
        id: Date.now(),
        role,
        company: company || "General Practice",
        score,
        date: new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        questions: questions.length,
      };

      setInterviews((prev) => [session, ...prev]);
      setSelectedInterview(session);
      setMode("complete");
    }
  }

  if (mode === "setup") {
    return (
      <div className="page">
        <PageTitle
          eyebrow="AI INTERVIEW LAB"
          title="Practice Before They Ask"
          subtitle="Train your answers, record yourself, and get instant feedback."
        />

        <div className="mock-hero">
          <div className="mock-copy">
            <div className="gold-symbol">
              <Bot size={30} />
            </div>

            <div className="card-eyebrow">MOCK INTERVIEW</div>

            <h2>
              Walk into your interview
              <br />
              <em>already prepared.</em>
            </h2>

            <p>
              Choose a role, answer realistic questions by voice or text, and
              review your performance afterwards.
            </p>

            <div className="feature-pills">
              <span>
                <Mic size={14} /> Voice recording
              </span>
              <span>
                <FileText size={14} /> Typed answers
              </span>
              <span>
                <Sparkles size={14} /> AI feedback
              </span>
            </div>
          </div>

          <div className="mock-setup lux-card">
            <label>Target role</label>

            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option>AI / ML</option>
              <option>Software Engineering</option>
              <option>Data</option>
              <option>General</option>
            </select>

            <label>Company</label>

            <input
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Optional — e.g. Google"
            />

            <div className="setup-info">
              <div>
                <strong>{questions.length}</strong>
                <span>Questions</span>
              </div>

              <div>
                <strong>10–15</strong>
                <span>Minutes</span>
              </div>

              <div>
                <strong>AI</strong>
                <span>Feedback</span>
              </div>
            </div>

            <button className="gold-button full" onClick={startInterview}>
              <Play size={17} />
              Start Mock Interview
            </button>
          </div>
        </div>

        <section className="lux-card interview-history-section">
          <CardHeading
            eyebrow="YOUR PROGRESS"
            title="Previous Interviews"
            subtitle="Your practice sessions stay here."
          />

          <div className="history-grid">
            {interviews.map((item) => (
              <div className="history-card" key={item.id}>
                <div className="score-ring">{item.score}</div>

                <div>
                  <strong>{item.role}</strong>
                  <span>{item.company}</span>
                  <small>{item.date}</small>
                </div>
              </div>
            ))}

            {interviews.length === 0 && (
              <EmptyState
                title="Your interview history is empty"
                subtitle="Complete your first practice session above."
              />
            )}
          </div>
        </section>
      </div>
    );
  }

  if (mode === "interview") {
    return (
      <div className="page">
        <div className="interview-top">
          <div>
            <div className="card-eyebrow">
              QUESTION {questionIndex + 1} OF {questions.length}
            </div>

            <h1>Mock Interview</h1>
          </div>

          <button
            className="outline-button"
            onClick={() => setMode("setup")}
          >
            <X size={16} />
            Exit
          </button>
        </div>

        <div className="question-progress">
          <div
            style={{
              width: `${
                ((questionIndex + 1) / questions.length) * 100
              }%`,
            }}
          />
        </div>

        <section className="question-card lux-card">
          <div className="question-number">
            Q{String(questionIndex + 1).padStart(2, "0")}
          </div>

          <h2>{questions[questionIndex]}</h2>

          <p>
            Take a moment to think. You can answer using your microphone or
            type your response below.
          </p>
        </section>

        <div className="answer-area">
          <section className="lux-card answer-card">
            <div className="answer-tabs">
              <span className="active">Your Answer</span>
              <span>Tips</span>
            </div>

            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Type your answer here..."
            />

            <div className="answer-footer">
              <span>{answer.length} characters</span>

              <div className="recording-area">
                {!recording ? (
                  <button
                    className="record-button"
                    onClick={startRecording}
                  >
                    <Mic size={18} />
                    Record Answer
                  </button>
                ) : (
                  <button
                    className="record-button recording"
                    onClick={stopRecording}
                  >
                    <Square size={15} />
                    Recording {formatTime(recordingTime)}
                  </button>
                )}

                {audioUrl && (
                  <audio controls src={audioUrl} className="audio-player" />
                )}
              </div>
            </div>
          </section>

          <aside className="lux-card interview-tip">
            <Sparkles size={19} />

            <div>
              <strong>AI Coach Tip</strong>

              <p>
                Structure behavioural answers using <b>Situation → Task →
                Action → Result</b>.
              </p>
            </div>
          </aside>
        </div>

        <div className="interview-actions">
          <button
            className="outline-button"
            onClick={() => {
              setAnswer("");
              setAudioUrl("");
            }}
          >
            <RotateCcw size={16} />
            Reset Answer
          </button>

          <button className="gold-button" onClick={generateFeedback}>
            <Sparkles size={17} />
            Analyse My Answer
          </button>
        </div>
      </div>
    );
  }

  if (mode === "feedback") {
    return (
      <div className="page">
        <PageTitle
          eyebrow="AI ANSWER REVIEW"
          title="Here's How You Did"
          subtitle="Use this feedback to make your next answer sharper."
        />

        {feedback && (
          <div className="feedback-layout">
            <section className="lux-card score-card-large">
              <div className="score-ring huge">{feedback.score}</div>

              <span>Overall Score</span>

              <h2>
                {feedback.score >= 80
                  ? "Strong answer."
                  : feedback.score >= 65
                  ? "Good foundation."
                  : "Room to improve."}
              </h2>

              <p>
                Keep practising. Small improvements in structure and clarity
                can make a big difference.
              </p>
            </section>

            <section className="lux-card">
              <CardHeading
                eyebrow="BREAKDOWN"
                title="Your Performance"
                subtitle="Three areas we looked at."
              />

              <ScoreBar
                label="Clarity"
                value={feedback.clarity}
              />

              <ScoreBar
                label="Relevance"
                value={feedback.relevance}
              />

              <ScoreBar
                label="Communication"
                value={feedback.communication}
              />
            </section>
          </div>
        )}

        {feedback && (
          <div className="feedback-grid">
            <section className="lux-card">
              <div className="card-eyebrow">WHAT TO IMPROVE</div>
              <h2>AI Editor Notes</h2>

              <div className="feedback-list">
                {feedback.suggestions.map((item, index) => (
                  <div className="feedback-item" key={index}>
                    <CircleAlert size={17} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {feedback.fillerWords.length > 0 && (
                <div className="mistake-box">
                  <strong>Detected filler words</strong>

                  <div>
                    {feedback.fillerWords.map((word) => (
                      <span key={word}>{word}</span>
                    ))}
                  </div>
                </div>
              )}
            </section>

            <section className="lux-card improved-answer">
              <div className="card-eyebrow">BETTER STRUCTURE</div>

              <h2>Try this approach</h2>

              <p>{feedback.improved}</p>

              <div className="star-grid">
                <span>S</span>
                <div>
                  <strong>Situation</strong>
                  <small>Set the context.</small>
                </div>

                <span>T</span>
                <div>
                  <strong>Task</strong>
                  <small>Explain your responsibility.</small>
                </div>

                <span>A</span>
                <div>
                  <strong>Action</strong>
                  <small>Focus on what you did.</small>
                </div>

                <span>R</span>
                <div>
                  <strong>Result</strong>
                  <small>Show the outcome.</small>
                </div>
              </div>
            </section>
          </div>
        )}

        <div className="interview-actions">
          <button
            className="outline-button"
            onClick={() => setMode("interview")}
          >
            <RotateCcw size={16} />
            Try Again
          </button>

          <button className="gold-button" onClick={nextQuestion}>
            {questionIndex < questions.length - 1
              ? "Next Question"
              : "Finish Interview"}
            <ChevronRight size={17} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="completion-card lux-card">
        <div className="completion-symbol">
          <Check size={34} />
        </div>

        <div className="card-eyebrow">SESSION COMPLETE</div>

        <h1>Interview practice complete.</h1>

        <p>
          Great job. Your session has been saved to your interview history.
        </p>

        <div className="completion-actions">
          <button className="gold-button" onClick={() => setMode("setup")}>
            <RotateCcw size={17} />
            Practice Again
          </button>

          <button
            className="outline-button"
            onClick={() => setMode("setup")}
          >
            View History
          </button>
        </div>
      </div>
    </div>
  );
}

function ScoreBar({ label, value }) {
  return (
    <div className="score-bar">
      <div>
        <span>{label}</span>
        <strong>{value}%</strong>
      </div>

      <div className="score-track">
        <div style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function ResumePage({ resumes, setResumes }) {
  function addResume() {
    const name = prompt("Enter your resume name:");

    if (!name) return;

    setResumes((prev) => [
      ...prev,
      {
        id: Date.now(),
        name,
        type: "General",
        updated: "Just now",
        applications: 0,
      },
    ]);
  }

  function deleteResume(id) {
    setResumes((prev) => prev.filter((r) => r.id !== id));
  }

  return (
    <div className="page">
      <PageTitle
        eyebrow="RESUME STUDIO"
        title="Your Resume Library"
        subtitle="Keep different versions ready for different opportunities."
        action={
          <button className="gold-button" onClick={addResume}>
            <Plus size={18} />
            Add Resume
          </button>
        }
      />

      <div className="resume-hero lux-card">
        <div className="resume-hero-icon">
          <FileText size={27} />
        </div>

        <div>
          <div className="card-eyebrow">RESUME MANAGEMENT</div>
          <h2>One career. Multiple strategies.</h2>
          <p>
            Maintain targeted resumes for AI, software, data and other roles.
          </p>
        </div>

        <button className="outline-button">
          <Upload size={16} />
          Upload PDF
        </button>
      </div>

      <div className="resume-grid">
        {resumes.map((resume) => (
          <div className="resume-card lux-card" key={resume.id}>
            <div className="resume-preview">
              <FileText size={30} />

              <div className="preview-lines">
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className="resume-card-body">
              <div>
                <strong>{resume.name}</strong>
                <span>{resume.type}</span>
              </div>

              <button
                className="small-icon danger"
                onClick={() => deleteResume(resume.id)}
              >
                <Trash2 size={15} />
              </button>
            </div>

            <div className="resume-meta">
              <span>Updated {resume.updated}</span>
              <span>{resume.applications} applications</span>
            </div>

            <div className="resume-actions">
              <button className="outline-button">
                <Pencil size={15} />
                Edit
              </button>

              <button className="gold-button">
                <Download size={15} />
                Export
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AnalyticsPage({
  applications,
  stats,
  responseRate,
  offerRate,
}) {
  const funnel = [
    ["Applied", applications.length],
    [
      "Screening",
      applications.filter((a) => a.status === "Screening").length,
    ],
    [
      "Interview",
      applications.filter((a) => a.status === "Interview").length,
    ],
    ["Offer", applications.filter((a) => a.status === "Offer").length],
  ];

  return (
    <div className="page">
      <PageTitle
        eyebrow="ANALYTICS"
        title="Your Search, In Numbers"
        subtitle="Turn your job search activity into useful insights."
      />

      <div className="analytics-stat-grid">
        <AnalyticsStat
          label="Response Rate"
          value={`${responseRate}%`}
          icon={<TrendingUp size={20} />}
        />

        <AnalyticsStat
          label="Interview Conversion"
          value={`${stats.total ? Math.round((stats.interviews / stats.total) * 100) : 0}%`}
          icon={<Mic size={20} />}
        />

        <AnalyticsStat
          label="Offer Rate"
          value={`${offerRate}%`}
          icon={<Award size={20} />}
        />

        <AnalyticsStat
          label="Applications"
          value={stats.total}
          icon={<BriefcaseBusiness size={20} />}
        />
      </div>

      <div className="analytics-grid">
        <section className="lux-card">
          <CardHeading
            eyebrow="FUNNEL"
            title="Application Funnel"
            subtitle="See where opportunities are moving."
          />

          <div className="funnel">
            {funnel.map(([label, value], index) => (
              <div className="funnel-row" key={label}>
                <div className="funnel-label">
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>

                <div className="funnel-track">
                  <div
                    style={{
                      width: `${Math.max(
                        8,
                        applications.length
                          ? (value / applications.length) * 100
                          : 0
                      )}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="lux-card">
          <CardHeading
            eyebrow="CONSISTENCY"
            title="Weekly Activity"
            subtitle="A simple view of your application rhythm."
          />

          <div className="bar-chart">
            {[35, 55, 40, 72, 48, 88, 64].map((height, index) => (
              <div className="bar-column" key={index}>
                <div
                  className="chart-bar"
                  style={{ height: `${height}%` }}
                />

                <span>
                  {["M", "T", "W", "T", "F", "S", "S"][index]}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="lux-card insight-card">
        <div className="insight-icon">
          <Sparkles size={22} />
        </div>

        <div>
          <div className="card-eyebrow">JOBTRACK INSIGHT</div>

          <h2>
            Consistency beats random bursts.
          </h2>

          <p>
            Keep applying regularly and follow up on older applications. Your
            dashboard becomes more valuable as you build more data.
          </p>
        </div>
      </section>
    </div>
  );
}

function AnalyticsStat({ label, value, icon }) {
  return (
    <div className="lux-card analytics-stat">
      <div>{icon}</div>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [reminders, setReminders] = useState(true);
  const [compact, setCompact] = useState(false);

  return (
    <div className="page">
      <PageTitle
        eyebrow="SETTINGS"
        title="Make JobTrack Yours"
        subtitle="Control how your career workspace behaves."
      />

      <div className="settings-layout">
        <aside className="settings-nav lux-card">
          <button className="active">
            <User size={17} />
            Profile
          </button>

          <button>
            <Bell size={17} />
            Notifications
          </button>

          <button>
            <Palette size={17} />
            Appearance
          </button>

          <button>
            <Shield size={17} />
            Privacy
          </button>

          <button>
            <Database size={17} />
            Data & Backup
          </button>
        </aside>

        <div className="settings-content">
          <section className="lux-card settings-section">
            <div className="card-eyebrow">PROFILE</div>
            <h2>Personal information</h2>

            <div className="settings-profile">
              <div className="profile-large">S</div>

              <div>
                <strong>Sanjana</strong>
                <span>Job Seeker</span>
              </div>

              <button className="outline-button">
                Change photo
              </button>
            </div>

            <div className="settings-form">
              <label>
                Name
                <input defaultValue="Sanjana" />
              </label>

              <label>
                Email
                <input
                  defaultValue="sanjana@example.com"
                  type="email"
                />
              </label>

              <label>
                Target role
                <input defaultValue="AI / ML Intern" />
              </label>

              <label>
                Preferred location
                <input defaultValue="Bangalore / Remote" />
              </label>
            </div>

            <button className="gold-button">
              <Save size={16} />
              Save Changes
            </button>
          </section>

          <section className="lux-card settings-section">
            <div className="card-eyebrow">PREFERENCES</div>
            <h2>Workspace preferences</h2>

            <SettingToggle
              icon={<Bell size={18} />}
              title="Application notifications"
              subtitle="Receive reminders about your application activity."
              enabled={notifications}
              setEnabled={setNotifications}
            />

            <SettingToggle
              icon={<CalendarClock size={18} />}
              title="Deadline reminders"
              subtitle="Highlight applications approaching their deadlines."
              enabled={reminders}
              setEnabled={setReminders}
            />

            <SettingToggle
              icon={<Moon size={18} />}
              title="Compact workspace"
              subtitle="Use a denser layout for larger application lists."
              enabled={compact}
              setEnabled={setCompact}
            />
          </section>
        </div>
      </div>
    </div>
  );
}

function SettingToggle({
  icon,
  title,
  subtitle,
  enabled,
  setEnabled,
}) {
  return (
    <div className="setting-row">
      <div className="setting-icon">{icon}</div>

      <div>
        <strong>{title}</strong>
        <span>{subtitle}</span>
      </div>

      <button
        className={`toggle ${enabled ? "on" : ""}`}
        onClick={() => setEnabled(!enabled)}
      >
        <span />
      </button>
    </div>
  );
}

function ApplicationModal({
  editing,
  form,
  setForm,
  onClose,
  onSave,
  resumes,
}) {
  function update(name, value) {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div
        className="application-modal"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="modal-top">
          <div>
            <div className="card-eyebrow">
              {editing ? "EDIT APPLICATION" : "NEW OPPORTUNITY"}
            </div>

            <h2>
              {editing ? "Update Application" : "Add Application"}
            </h2>

            <p>
              Capture everything you need to stay organised.
            </p>
          </div>

          <button className="close-modal" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={onSave}>
          <div className="form-section-title">
            <Building2 size={16} />
            Job Details
          </div>

          <div className="form-grid">
            <FormField
              label="Company *"
              value={form.company}
              onChange={(v) => update("company", v)}
              placeholder="e.g. Google"
            />

            <FormField
              label="Role / Title *"
              value={form.role}
              onChange={(v) => update("role", v)}
              placeholder="e.g. AI / ML Intern"
            />

            <FormField
              label="Location"
              value={form.location}
              onChange={(v) => update("location", v)}
              placeholder="e.g. Bangalore"
            />

            <div className="form-field">
              <label>Work mode</label>
              <select
                value={form.locationType}
                onChange={(e) =>
                  update("locationType", e.target.value)
                }
              >
                <option>Remote</option>
                <option>Hybrid</option>
                <option>Onsite</option>
              </select>
            </div>

            <FormField
              label="Salary range"
              value={form.salary}
              onChange={(v) => update("salary", v)}
              placeholder="₹50,000/month"
            />

            <div className="form-field">
              <label>Job source</label>

              <select
                value={form.source}
                onChange={(e) => update("source", e.target.value)}
              >
                <option>LinkedIn</option>
                <option>Internshala</option>
                <option>Campus</option>
                <option>Referral</option>
                <option>Company Website</option>
                <option>Cold Apply</option>
                <option>Other</option>
              </select>
            </div>

            <FormField
              label="Referral contact"
              value={form.referral}
              onChange={(v) => update("referral", v)}
              placeholder="Name (optional)"
            />

            <div className="form-field">
              <label>Resume used</label>

              <select
                value={form.resume}
                onChange={(e) => update("resume", e.target.value)}
              >
                <option value="">Select resume</option>

                {resumes.map((resume) => (
                  <option key={resume.id}>{resume.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-section-title">
            <CalendarClock size={16} />
            Timeline
          </div>

          <div className="form-grid">
            <div className="form-field">
              <label>Applied date</label>
              <input
                type="date"
                value={form.dateApplied}
                onChange={(e) =>
                  update("dateApplied", e.target.value)
                }
              />
            </div>

            <div className="form-field">
              <label>Deadline</label>
              <input
                type="date"
                value={form.deadline}
                onChange={(e) =>
                  update("deadline", e.target.value)
                }
              />
            </div>

            <div className="form-field">
              <label>Current stage</label>

              <select
                value={form.status}
                onChange={(e) =>
                  update("status", e.target.value)
                }
              >
                {stages.map((stage) => (
                  <option key={stage}>{stage}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-section-title">
            <LinkIcon size={16} />
            Job link
          </div>

          <input
            className="full-input"
            placeholder="Paste LinkedIn / Internshala / company job link"
          />

          <div className="form-section-title">
            <FileText size={16} />
            Notes
          </div>

          <textarea
            className="full-textarea"
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
            placeholder="Company research, recruiter details, preparation notes..."
          />

          <div className="modal-actions">
            <button
              type="button"
              className="outline-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="gold-button">
              <Save size={16} />
              {editing ? "Save Changes" : "Save Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function FormField({ label, value, onChange, placeholder }) {
  return (
    <div className="form-field">
      <label>{label}</label>

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

function PageTitle({ eyebrow, title, subtitle, action }) {
  return (
    <div className="page-title">
      <div>
        <div className="eyebrow">
          <span />
          {eyebrow}
        </div>

        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      {action}
    </div>
  );
}

function StatusBadge({ status }) {
  return (
    <span className={`status-badge ${statusClass(status)}`}>
      {status}
    </span>
  );
}

function statusClass(status) {
  switch (status) {
    case "Offer":
      return "status-offer";

    case "Interview":
      return "status-interview";

    case "Screening":
      return "status-screening";

    case "Rejected":
      return "status-rejected";

    case "Withdrawn":
      return "status-withdrawn";

    case "OA / Assessment":
      return "status-assessment";

    case "Saved":
      return "status-saved";

    default:
      return "status-applied";
  }
}

function EmptyState({
  title = "Nothing here yet",
  subtitle = "Add something to get started.",
}) {
  return (
    <div className="empty-state">
      <BriefcaseBusiness size={28} />
      <strong>{title}</strong>
      <span>{subtitle}</span>
    </div>
  );
}

function daysUntil(date) {
  const today = new Date();
  const target = new Date(date);

  today.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);

  return Math.ceil(
    (target.getTime() - today.getTime()) /
      (1000 * 60 * 60 * 24)
  );
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");

  const secs = (seconds % 60).toString().padStart(2, "0");

  return `${mins}:${secs}`;
}

export default App;