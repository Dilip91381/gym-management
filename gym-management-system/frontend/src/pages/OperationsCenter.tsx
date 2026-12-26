import { useEffect, useMemo, useState, type FormEvent } from "react";
import { CheckCircle2, Clock3, Plus, Search, Trash2 } from "lucide-react";

interface FeatureRecord {
  id: string;
  title: string;
  subtitle: string;
  status: string;
  date: string;
  amount?: string;
}

interface FeatureConfig {
  title: string;
  description: string;
  titleLabel: string;
  subtitleLabel: string;
  dateLabel: string;
  statusOptions: string[];
  amountLabel?: string;
  seedRecords: FeatureRecord[];
}

const FEATURE_CONFIGS: Record<string, FeatureConfig> = {
  "Member Management": {
    title: "Member Management",
    description: "Add and maintain member profiles, plans, and membership status.",
    titleLabel: "Member name",
    subtitleLabel: "Membership plan",
    dateLabel: "Joined on",
    statusOptions: ["Active", "Paused", "Expired"],
    seedRecords: [
      { id: "member-1", title: "Aarav Sharma", subtitle: "Gold annual", status: "Active", date: "2026-01-12" },
      { id: "member-2", title: "Riya Patel", subtitle: "Silver monthly", status: "Paused", date: "2026-02-03" },
    ],
  },
  "Workout Plans": {
    title: "Workout Plans",
    description: "Create workout routines and track their current assignment status.",
    titleLabel: "Member name",
    subtitleLabel: "Workout routine",
    dateLabel: "Starts on",
    statusOptions: ["Active", "Draft", "Completed"],
    seedRecords: [
      { id: "workout-1", title: "Aarav Sharma", subtitle: "Strength & conditioning", status: "Active", date: "2026-12-01" },
      { id: "workout-2", title: "Meera Nair", subtitle: "Weight loss - 8 weeks", status: "Draft", date: "2026-12-27" },
    ],
  },
  "Billing & Payments": {
    title: "Billing & Payments",
    description: "Record invoices, payment amounts, and outstanding balances.",
    titleLabel: "Member name",
    subtitleLabel: "Invoice or plan",
    dateLabel: "Due date",
    statusOptions: ["Paid", "Pending", "Overdue"],
    amountLabel: "Amount",
    seedRecords: [
      { id: "bill-1", title: "Aarav Sharma", subtitle: "Gold annual renewal", status: "Paid", date: "2026-12-10", amount: "18000" },
      { id: "bill-2", title: "Riya Patel", subtitle: "Silver monthly", status: "Pending", date: "2026-12-29", amount: "2200" },
    ],
  },
  "Attendance Tracking": {
    title: "Attendance Tracking",
    description: "Record daily member check-ins and monitor attendance status.",
    titleLabel: "Member name",
    subtitleLabel: "Check-in note",
    dateLabel: "Attendance date",
    statusOptions: ["Present", "Absent", "Late"],
    seedRecords: [
      { id: "attendance-1", title: "Aarav Sharma", subtitle: "Morning session", status: "Present", date: "2026-12-26" },
      { id: "attendance-2", title: "Meera Nair", subtitle: "Evening session", status: "Late", date: "2026-12-26" },
    ],
  },
  "Trainer Management": {
    title: "Trainer Management",
    description: "Maintain trainer profiles, specialties, and availability.",
    titleLabel: "Trainer name",
    subtitleLabel: "Specialty",
    dateLabel: "Available from",
    statusOptions: ["Available", "On leave", "Busy"],
    seedRecords: [
      { id: "trainer-1", title: "Kabir Singh", subtitle: "Strength & mobility", status: "Available", date: "2026-12-26" },
      { id: "trainer-2", title: "Nisha Roy", subtitle: "Yoga & rehabilitation", status: "Busy", date: "2026-12-26" },
    ],
  },
  "Class Scheduling": {
    title: "Class Scheduling",
    description: "Schedule group classes, trainers, and upcoming sessions.",
    titleLabel: "Class name",
    subtitleLabel: "Trainer",
    dateLabel: "Class date",
    statusOptions: ["Scheduled", "Full", "Completed"],
    seedRecords: [
      { id: "class-1", title: "Morning HIIT", subtitle: "Kabir Singh", status: "Scheduled", date: "2026-12-27" },
      { id: "class-2", title: "Yoga Flow", subtitle: "Nisha Roy", status: "Full", date: "2026-12-28" },
    ],
  },
  "Reports & Analytics": {
    title: "Reports & Analytics",
    description: "Create report entries and review operational progress at a glance.",
    titleLabel: "Report name",
    subtitleLabel: "Reporting period",
    dateLabel: "Generated on",
    statusOptions: ["Ready", "Draft", "Archived"],
    seedRecords: [
      { id: "report-1", title: "Monthly membership report", subtitle: "December 2026", status: "Ready", date: "2026-12-26" },
      { id: "report-2", title: "Revenue snapshot", subtitle: "Q4 2026", status: "Draft", date: "2026-12-26" },
    ],
  },
  "Notifications": {
    title: "Notifications",
    description: "Create member announcements and track their delivery status.",
    titleLabel: "Notification title",
    subtitleLabel: "Audience",
    dateLabel: "Send date",
    statusOptions: ["Sent", "Scheduled", "Draft"],
    seedRecords: [
      { id: "notification-1", title: "Holiday gym hours", subtitle: "All members", status: "Sent", date: "2026-12-24" },
      { id: "notification-2", title: "Renewal reminder", subtitle: "Expiring members", status: "Scheduled", date: "2026-12-29" },
    ],
  },
};

const EMPTY_FORM = {
  title: "",
  subtitle: "",
  status: "",
  date: "",
  amount: "",
};

function loadRecords(section: string, seedRecords: FeatureRecord[]) {
  const key = `gym_operations_${section.toLowerCase().replaceAll(" ", "_")}`;

  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) as FeatureRecord[] : seedRecords;
  } catch (error) {
    console.error(`Could not load ${section} records`, error);
    return seedRecords;
  }
}

interface OperationsCenterProps {
  section: string;
}

export default function OperationsCenter({ section }: OperationsCenterProps) {
  const config = FEATURE_CONFIGS[section];
  const [records, setRecords] = useState<FeatureRecord[]>(() =>
    loadRecords(section, config.seedRecords)
  );
  const [form, setForm] = useState({ ...EMPTY_FORM, status: config.statusOptions[0] });
  const [search, setSearch] = useState("");

  useEffect(() => {
    const key = `gym_operations_${section.toLowerCase().replaceAll(" ", "_")}`;
    localStorage.setItem(key, JSON.stringify(records));
  }, [records, section]);

  const filteredRecords = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return records;

    return records.filter((record) =>
      [record.title, record.subtitle, record.status, record.date]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [records, search]);

  const activeCount = records.filter((record) =>
    ["Active", "Paid", "Present", "Available", "Scheduled", "Ready", "Sent"].includes(record.status)
  ).length;
  const attentionCount = records.filter((record) =>
    ["Paused", "Draft", "Pending", "Overdue", "Absent", "Late", "On leave", "Busy", "Full", "Archived"].includes(record.status)
  ).length;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.title.trim() || !form.subtitle.trim() || !form.date) return;

    setRecords((current) => [
      {
        id: globalThis.crypto.randomUUID(),
        title: form.title.trim(),
        subtitle: form.subtitle.trim(),
        status: form.status,
        date: form.date,
        amount: form.amount || undefined,
      },
      ...current,
    ]);
    setForm({ ...EMPTY_FORM, status: config.statusOptions[0] });
  };

  const deleteRecord = (id: string) => {
    setRecords((current) => current.filter((record) => record.id !== id));
  };

  const updateStatus = (id: string, status: string) => {
    setRecords((current) =>
      current.map((record) => record.id === id ? { ...record, status } : record)
    );
  };

  return (
    <div className="operations-center">
      <header className="operations-heading">
        <div>
          <p>Gym operations</p>
          <h1>{config.title}</h1>
          <span>{config.description}</span>
        </div>
        <div className="operations-date"><Clock3 size={16} /> Today · 26 Dec 2026</div>
      </header>

      <div className="operations-metrics">
        <article>
          <span>Total records</span>
          <strong>{records.length}</strong>
          <small>Saved in this browser</small>
        </article>
        <article>
          <span>Active / completed</span>
          <strong>{activeCount}</strong>
          <small><CheckCircle2 size={13} /> On track</small>
        </article>
        <article>
          <span>Needs attention</span>
          <strong>{attentionCount}</strong>
          <small>Review highlighted records</small>
        </article>
      </div>

      <div className="operations-layout">
        <form className="operations-form" onSubmit={handleSubmit}>
          <h2>Add new record</h2>
          <label>
            <span>{config.titleLabel}</span>
            <input
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
              placeholder={`Enter ${config.titleLabel.toLowerCase()}`}
              required
            />
          </label>
          <label>
            <span>{config.subtitleLabel}</span>
            <input
              value={form.subtitle}
              onChange={(event) => setForm({ ...form, subtitle: event.target.value })}
              placeholder={`Enter ${config.subtitleLabel.toLowerCase()}`}
              required
            />
          </label>
          {config.amountLabel && (
            <label>
              <span>{config.amountLabel}</span>
              <input
                type="number"
                min="0"
                value={form.amount}
                onChange={(event) => setForm({ ...form, amount: event.target.value })}
                placeholder="0"
              />
            </label>
          )}
          <label>
            <span>{config.dateLabel}</span>
            <input
              type="date"
              value={form.date}
              onChange={(event) => setForm({ ...form, date: event.target.value })}
              required
            />
          </label>
          <label>
            <span>Status</span>
            <select
              value={form.status}
              onChange={(event) => setForm({ ...form, status: event.target.value })}
            >
              {config.statusOptions.map((status) => <option key={status}>{status}</option>)}
            </select>
          </label>
          <button type="submit"><Plus size={16} /> Add record</button>
        </form>

        <section className="operations-list">
          <div className="operations-list-heading">
            <div>
              <h2>Recent records</h2>
              <span>{filteredRecords.length} shown</span>
            </div>
            <label>
              <Search size={15} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search records..."
              />
            </label>
          </div>

          <div className="operations-table">
            {filteredRecords.length === 0 ? (
              <div className="operations-empty">No records match your search.</div>
            ) : filteredRecords.map((record) => (
              <article key={record.id}>
                <div className="operations-record-copy">
                  <strong>{record.title}</strong>
                  <span>{record.subtitle}</span>
                </div>
                {record.amount && <b className="operations-amount">₹{Number(record.amount).toLocaleString("en-IN")}</b>}
                <time>{record.date}</time>
                <select
                  className={`status-select status-${record.status.toLowerCase().replaceAll(" ", "-")}`}
                  value={record.status}
                  onChange={(event) => updateStatus(record.id, event.target.value)}
                  aria-label={`Status for ${record.title}`}
                >
                  {config.statusOptions.map((status) => <option key={status}>{status}</option>)}
                </select>
                <button
                  className="operations-delete"
                  type="button"
                  onClick={() => deleteRecord(record.id)}
                  aria-label={`Delete ${record.title}`}
                >
                  <Trash2 size={15} />
                </button>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
