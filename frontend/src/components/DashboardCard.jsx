export default function DashboardCard({ title, value, icon: Icon, tone, detail }) {
  return (
    <article className={`dashboard-card tone-${tone}`}>
      <div className="card-icon"><Icon size={22} /></div>
      <div className="card-copy">
        <p>{title}</p>
        <strong>{value}</strong>
        {detail && <span>{detail}</span>}
      </div>
    </article>
  );
}
