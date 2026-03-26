const DashboardStat = ({ label, value }) => (
  <div className="dashboard-stat">
    <span>{label}</span>
    <strong>{value}</strong>
  </div>
);

export default DashboardStat;
