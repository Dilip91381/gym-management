
import {
  Users,
  IndianRupee,
  Activity,
  CalendarCheck,
  TrendingUp,
  Clock,
  ArrowUpRight,
  Dumbbell,
} from "lucide-react";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

const stats = [
  {
    title: "Total Members",
    value: "1,248",
    change: "+12.5%",
    icon: Users,
  },
  {
    title: "Monthly Revenue",
    value: "₹2.45L",
    change: "+8.2%",
    icon: IndianRupee,
  },
  {
    title: "Active Members",
    value: "986",
    change: "+5.4%",
    icon: Activity,
  },
  {
    title: "Today's Attendance",
    value: "142",
    change: "+18.2%",
    icon: CalendarCheck,
  },
];

const activities = [
  { name: "Rahul Sharma", action: "New membership registered", time: "10 min ago" },
  { name: "Priya Singh", action: "Monthly plan renewed", time: "25 min ago" },
  { name: "Amit Verma", action: "Checked in at gym", time: "40 min ago" },
  { name: "Neha Gupta", action: "Membership payment received", time: "1 hour ago" },
];

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-[#0b0d0c]">
      <Navbar />

      <main className="dashboard-container">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-gray-400">Overview / Dashboard</p>
            <h1 className="mt-2 text-3xl font-bold">
              Welcome back, <span className="text-lime">{user?.name}</span>
            </h1>
            <p className="mt-2 text-gray-400">
              Here's what's happening at your gym today.
            </p>
          </div>

          <div className="status-pill">
            <span className="status-dot" />
            Gym is operational
          </div>
        </div>

        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div className="stat-card" key={stat.title}>
                <div className="flex items-center justify-between">
                  <div className="stat-icon">
                    <Icon size={23} />
                  </div>
                  <ArrowUpRight size={20} className="text-lime" />
                </div>

                <p className="mt-6 text-sm text-gray-400">
                  {stat.title}
                </p>

                <h2 className="mt-2 text-3xl font-bold">
                  {stat.value}
                </h2>

                <p className="mt-3 text-sm">
                  <span className="text-lime">{stat.change}</span>
                  <span className="text-gray-500"> from last month</span>
                </p>
              </div>
            );
          })}
        </section>

        <section className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="dashboard-panel xl:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">Gym Overview</h2>
                <p className="mt-1 text-sm text-gray-400">
                  Weekly attendance overview
                </p>
              </div>

              <span className="text-sm text-lime">This Week</span>
            </div>

            <div className="mt-8 flex h-56 items-end justify-around gap-3">
              {[
                { day: "Mon", height: 55 },
                { day: "Tue", height: 80 },
                { day: "Wed", height: 65 },
                { day: "Thu", height: 95 },
                { day: "Fri", height: 72 },
                { day: "Sat", height: 100 },
                { day: "Sun", height: 45 },
              ].map((item) => (
                <div
                  key={item.day}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-3"
                >
                  <div
                    className="chart-bar w-full max-w-12"
                    style={{ height: `${item.height}%` }}
                  />
                  <span className="text-xs text-gray-400">{item.day}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="dashboard-panel">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Quick Summary</h2>
              <TrendingUp className="text-lime" size={22} />
            </div>

            <div className="mt-7 space-y-6">
              <div>
                <p className="text-sm text-gray-400">Membership growth</p>
                <h3 className="mt-2 text-2xl font-bold">+12.5%</h3>
              </div>

              <div>
                <p className="text-sm text-gray-400">Monthly target</p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-800">
                  <div className="h-full w-[76%] rounded-full bg-lime-400" />
                </div>
                <p className="mt-2 text-xs text-gray-400">76% completed</p>
              </div>

              <div>
                <p className="text-sm text-gray-400">Today's check-ins</p>
                <h3 className="mt-2 text-2xl font-bold">142</h3>
              </div>
            </div>
          </div>
        </section>

        <section className="dashboard-panel mt-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Recent Activities</h2>
              <p className="mt-1 text-sm text-gray-400">
                Latest gym updates
              </p>
            </div>
            <Clock size={22} className="text-lime" />
          </div>

          <div className="space-y-5">
            {activities.map((activity) => (
              <div
                key={activity.name}
                className="activity-row"
              >
                <div className="activity-icon">
                  <Dumbbell size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{activity.name}</p>
                  <p className="mt-1 text-sm text-gray-400">
                    {activity.action}
                  </p>
                </div>

                <span className="text-xs text-gray-500">
                  {activity.time}
                </span>
              </div>
            ))}
          </div>
        </section>

        <footer className="py-8 text-center text-sm text-gray-500">
          © 2026 FITZONE Gym Management System
        </footer>
      </main>
    </div>
  );
}
