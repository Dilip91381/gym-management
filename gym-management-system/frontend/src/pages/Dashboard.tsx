import { useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  CalendarDays,
  ChevronDown,
  ClipboardList,
  Dumbbell,
  LayoutDashboard,
  LogOut,
  Menu,
  MoreVertical,
  ReceiptText,
  Search,
  Settings,
  UserRound,
  Users,
  Utensils,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import OperationsCenter from "./OperationsCenter";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Member", icon: Users },
  { label: "Workout Routine", icon: CalendarDays },
  { label: "Diet Chart", icon: Utensils },
  { label: "Batch Schedule", icon: ClipboardList },
  { label: "Trainer List", icon: UserRound },
  { label: "Billing List", icon: ReceiptText },
  { label: "Report", icon: BarChart3 },
  { label: "Attendance", icon: ClipboardList },
  { label: "Notifications", icon: Bell },
];

const featureSections: Record<string, string> = {
  "Member": "Member Management",
  "Workout Routine": "Workout Plans",
  "Billing List": "Billing & Payments",
  "Attendance": "Attendance Tracking",
  "Trainer List": "Trainer Management",
  "Batch Schedule": "Class Scheduling",
  "Report": "Reports & Analytics",
  "Notifications": "Notifications",
};

const summaryCards = [
  { title: "Current Members", value: "5,890", trend: "+8.40%", icon: Users, up: true },
  { title: "New Members", value: "2,000", trend: "+1.30%", icon: CalendarDays, up: true },
  { title: "Today Visitor", value: "500", trend: "+3.30%", icon: UserRound, up: true },
];

const chartPoints = [
  "0,83 35,68 70,79 105,53 140,72 175,42 210,64 245,48 280,74 315,58 350,82 385,48 420,68",
  "0,74 35,88 70,66 105,91 140,61 175,85 210,51 245,77 280,56 315,81 350,66 385,89 420,59",
  "0,91 35,73 70,88 105,62 140,74 175,56 210,79 245,61 280,87 315,69 350,90 385,72 420,81",
];

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const featureSection = featureSections[activeMenu];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="gym-app">
      <aside className={`gym-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-mark"><Dumbbell size={19} /></div>
          <span>Fit<span>flow</span></span>
          <button className="sidebar-close" onClick={() => setSidebarOpen(false)} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={activeMenu === item.label ? "nav-item active" : "nav-item"}
                onClick={() => {
                  setActiveMenu(item.label);
                  setSidebarOpen(false);
                }}
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </button>
            );
          })}
          <button className="nav-item" onClick={() => setActiveMenu("Setting")}>
            <Settings size={17} />
            <span>Setting</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="upgrade-card">
            <span>Upgrade to <b>PRO</b></span>
            <strong>Basic</strong>
            <small>21 Days Left</small>
            <button>Upgrade Plan</button>
          </div>
          <button className="nav-item logout" onClick={handleLogout}>
            <LogOut size={17} />
            <span>Log Out</span>
          </button>
        </div>
      </aside>

      {sidebarOpen && <button className="sidebar-overlay" onClick={() => setSidebarOpen(false)} aria-label="Close menu" />}

      <main className="gym-main">
        <header className="topbar">
          <button className="menu-button" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
            <Menu size={22} />
          </button>
          <label className="search-box">
            <Search size={18} />
            <input placeholder="Find something here..." />
          </label>
          <div className="topbar-actions">
            <button className="icon-button" aria-label="Notifications"><Bell size={19} /><i /></button>
            <button className="profile-button">
              <span className="avatar">{user?.name?.charAt(0) || "E"}</span>
              <span className="profile-copy">
                <b>{user?.name || "Emon"}</b>
                <small>{user?.role || "super admin"}</small>
              </span>
              <ChevronDown size={16} />
            </button>
          </div>
        </header>

        {featureSection ? (
          <OperationsCenter key={activeMenu} section={featureSection} />
        ) : (
        <div className="dashboard-content">
          <section className="welcome-card">
            <div className="welcome-copy">
              <span className="date">January 11, 2024</span>
              <h1>Welcome Back, {user?.name?.split(" ")[0] || "Emon"}</h1>
              <h2>Ready to set up your club's<br />loyalty card?</h2>
              <button>Set Up</button>
              <div className="slider-dots"><i /><i /><i /></div>
            </div>
            <div className="hero-athlete" aria-hidden="true" />
          </section>

          <section className="activity-card">
            <div className="card-heading">
              <h3>Member Activity</h3>
              <MoreVertical size={18} />
            </div>
            <div className="bubble-chart">
              <div className="bubble bubble-orange"><strong>90%</strong></div>
              <div className="bubble bubble-yellow"><strong>89%</strong></div>
              <div className="bubble bubble-green"><strong>65%</strong></div>
              <div className="bubble bubble-blue"><b>→</b></div>
            </div>
            <div className="activity-legend">
              <span><i className="red" />08:00-10:00</span>
              <span><i className="yellow" />10:00-14:00</span>
              <span><i className="orange" />10:00-14:00</span>
              <span><i className="green" />16:00-14:00</span>
            </div>
          </section>

          <section className="summary-grid">
            {summaryCards.map((card) => {
              const Icon = card.icon;
              return (
                <article className="summary-card" key={card.title}>
                  <div className="summary-title">
                    <span>{card.title}</span>
                    <Icon size={22} />
                  </div>
                  <strong>{card.value}</strong>
                  <small className={card.up ? "up" : "down"}>
                    {card.up ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                    {card.trend} (3.88%)
                  </small>
                </article>
              );
            })}
          </section>

          <section className="status-card panel">
            <div className="card-heading">
              <h3>Membership Status Report</h3>
              <MoreVertical size={18} />
            </div>
            <div className="chart-legend">
              <span><i className="orange" />Gold</span>
              <span><i className="silver" />Silver</span>
              <span><i className="platinum" />Platinum</span>
            </div>
            <div className="line-chart">
              <svg viewBox="0 0 420 110" preserveAspectRatio="none" role="img" aria-label="Membership status chart">
                {[20, 40, 60, 80, 100].map((y) => <line key={y} x1="0" y1={y} x2="420" y2={y} className="grid-line" />)}
                {chartPoints.map((points, index) => (
                  <polyline key={points} points={points} className={`chart-line chart-${index}`} />
                ))}
              </svg>
              <div className="chart-months">{["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month) => <span key={month}>{month}</span>)}</div>
            </div>
          </section>

          <section className="target-card panel">
            <div className="card-heading">
              <h3>Membership Target</h3>
              <MoreVertical size={18} />
            </div>
            <div className="target-select">Gold <ChevronDown size={13} /></div>
            <div className="target-gauge">
              <div className="gauge-value"><strong>75.55%</strong><span>+10%</span></div>
            </div>
            <p>It's higher than yesterday</p>
            <div className="target-totals">
              <span><b>200</b> <small>Target</small></span>
              <span><b>250</b> <small>Today</small></span>
            </div>
          </section>

          <section className="statistic-card panel">
            <div className="card-heading">
              <h3>Statistic</h3>
              <MoreVertical size={18} />
            </div>
            <div className="statistic-bars">
              {[52, 38, 70, 48, 80, 60, 90, 65, 78, 55, 86, 72].map((height, index) => (
                <span key={index} style={{ height: `${height}%` }} />
              ))}
            </div>
          </section>

          <section className="satisfaction-card panel">
            <div className="card-heading">
              <h3>Member Satisfaction</h3>
              <MoreVertical size={18} />
            </div>
            <div className="satisfaction-content">
              <div className="satisfaction-ring"><strong>92%</strong></div>
              <div>
                <b>Excellent</b>
                <p>Based on 1,240 responses</p>
              </div>
            </div>
          </section>
        </div>
        )}
      </main>
    </div>
  );
}
