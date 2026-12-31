import { useMemo, useRef, useState } from "react";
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
  Plus,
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
import DietChart from "./DietChart";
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
  "Diet Chart": "Diet Chart",
  "Billing List": "Billing & Payments",
  "Attendance": "Attendance Tracking",
  "Trainer List": "Trainer Management",
  "Batch Schedule": "Class Scheduling",
  "Report": "Reports & Analytics",
  "Notifications": "Notifications",
};

const quickActions = [
  { label: "Add member", menu: "Member", icon: Users },
  { label: "Record attendance", menu: "Attendance", icon: ClipboardList },
  { label: "Create invoice", menu: "Billing List", icon: ReceiptText },
  { label: "Schedule class", menu: "Batch Schedule", icon: CalendarDays },
];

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
  const { user, logout, updateProfilePicture } = useAuth();
  const navigate = useNavigate();
  const profilePictureInput = useRef<HTMLInputElement>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [topSearch, setTopSearch] = useState("");
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationRead, setNotificationRead] = useState(false);
  const featureSection = featureSections[activeMenu];
  const searchMatches = useMemo(() => {
    const query = topSearch.trim().toLowerCase();
    if (!query) return [];
    return menuItems.filter((item) => item.label.toLowerCase().includes(query)).slice(0, 5);
  }, [topSearch]);

  const openMenu = (menu: string) => {
    setActiveMenu(menu);
    setTopSearch("");
    setNotificationOpen(false);
    setProfileOpen(false);
    setSidebarOpen(false);
  };

  const handleProfilePicture = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const canvas = document.createElement("canvas");
        const size = 256;
        canvas.width = size;
        canvas.height = size;

        const context = canvas.getContext("2d");
        if (!context) return;

        const scale = Math.max(size / image.width, size / image.height);
        const width = image.width * scale;
        const height = image.height * scale;
        context.drawImage(image, (size - width) / 2, (size - height) / 2, width, height);
        updateProfilePicture(canvas.toDataURL("image/jpeg", 0.85));
      };
      image.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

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
          <div className="search-wrap">
            <label className="search-box">
            <Search size={18} />
              <input
                value={topSearch}
                onChange={(event) => setTopSearch(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && searchMatches[0]) openMenu(searchMatches[0].label);
                  if (event.key === "Escape") setTopSearch("");
                }}
                placeholder="Find a gym feature..."
                aria-label="Search gym features"
              />
            </label>
            {topSearch && (
              <div className="search-suggestions">
                {searchMatches.length ? searchMatches.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button key={item.label} type="button" onClick={() => openMenu(item.label)}>
                      <Icon size={15} />
                      <span>{item.label}</span>
                    </button>
                  );
                }) : <span className="search-no-result">No feature found</span>}
              </div>
            )}
          </div>
          <div className="topbar-actions">
            <button
              className="icon-button"
              aria-label="Notifications"
              aria-expanded={notificationOpen}
              onClick={() => {
                setNotificationOpen((open) => !open);
                setProfileOpen(false);
              }}
            >
              <Bell size={19} />
              {!notificationRead && <i />}
            </button>
            {notificationOpen && (
              <div className="topbar-popover notification-popover">
                <div className="popover-heading">
                  <b>Notifications</b>
                  <button type="button" onClick={() => setNotificationRead(true)}>Mark all read</button>
                </div>
                <button type="button" className="notification-item" onClick={() => openMenu("Member")}>
                  <span><Users size={16} /></span>
                  <div><b>5 new member requests</b><small>Review pending registrations</small></div>
                </button>
                <button type="button" className="notification-item" onClick={() => openMenu("Billing List")}>
                  <span><ReceiptText size={16} /></span>
                  <div><b>2 payments need review</b><small>Check pending invoices</small></div>
                </button>
              </div>
            )}
            <button
              className="profile-button"
              aria-expanded={profileOpen}
              onClick={() => {
                setProfileOpen((open) => !open);
                setNotificationOpen(false);
              }}
            >
              {user?.profilePicture ? (
                <img className="avatar avatar-image" src={user.profilePicture} alt="Profile" />
              ) : (
                <span className="avatar">{user?.name?.charAt(0) || "E"}</span>
              )}
              <span className="profile-copy">
                <b>{user?.name || "Emon"}</b>
                <small>{user?.role || "super admin"}</small>
              </span>
              <ChevronDown size={16} />
            </button>
            {profileOpen && (
              <div className="topbar-popover profile-popover">
                <div className="profile-popover-user">
                  {user?.profilePicture ? (
                    <img className="avatar avatar-image" src={user.profilePicture} alt="Profile" />
                  ) : (
                    <span className="avatar">{user?.name?.charAt(0) || "E"}</span>
                  )}
                  <div><b>{user?.name || "Emon"}</b><small>{user?.email || "admin@gym.local"}</small></div>
                </div>
                <input
                  ref={profilePictureInput}
                  className="profile-picture-input"
                  type="file"
                  accept="image/*"
                  onChange={handleProfilePicture}
                />
                <button type="button" onClick={() => profilePictureInput.current?.click()}>
                  {user?.profilePicture ? "Change profile picture" : "Add profile picture"}
                </button>
                <button type="button" onClick={() => openMenu("Dashboard")}>Dashboard overview</button>
                <button type="button" onClick={handleLogout}>Log out</button>
              </div>
            )}
          </div>
        </header>

        {activeMenu === "Diet Chart" ? (
          <DietChart />
        ) : featureSection ? (
          <OperationsCenter key={activeMenu} section={featureSection} />
        ) : (
        <div className="dashboard-content">
          <section className="welcome-card">
            <div className="welcome-copy">
              <span className="date">January 11, 2024</span>
              <h1>Welcome Back, {user?.name?.split(" ")[0] || "Emon"}</h1>
              <h2>Ready to set up your club's<br />loyalty card?</h2>
              <button onClick={() => openMenu("Member")}>Set Up</button>
              <div className="slider-dots"><i /><i /><i /></div>
            </div>
            <div className="hero-athlete" aria-hidden="true" />
          </section>

          <section className="quick-actions">
            <div className="quick-actions-heading">
              <div>
                <h3>Quick actions</h3>
                <span>Jump straight to common gym tasks</span>
              </div>
              <Plus size={18} />
            </div>
            <div className="quick-actions-grid">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <button key={action.label} type="button" onClick={() => openMenu(action.menu)}>
                    <span><Icon size={18} /></span>
                    {action.label}
                  </button>
                );
              })}
            </div>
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
