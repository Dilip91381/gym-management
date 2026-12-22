import { useAuth } from '../context/useAuth'

export default function Dashboard() {
  const { user } = useAuth()

  return (
    <main className="dashboard">
      <section className="dashboard-card">
        <span className="eyebrow">Member dashboard</span>
        <h1>Welcome, {user?.name}</h1>
        <p>You are signed in as {user?.email}.</p>
        <div className="dashboard-grid">
          <article>
            <strong>Membership</strong>
            <span>Active</span>
          </article>
          <article>
            <strong>Next check-in</strong>
            <span>Ready when you are</span>
          </article>
        </div>
      </section>
    </main>
  )
}
