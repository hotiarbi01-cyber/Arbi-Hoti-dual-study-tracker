export default function CoordinatorFilters({ filters, onChange }) {
  return (
    <div className="filters">
      <input
        placeholder="Filter by student name"
        value={filters.studentName}
        onChange={(e) => onChange('studentName', e.target.value)}
      />

      <input
        placeholder="Filter by class"
        value={filters.className}
        onChange={(e) => onChange('className', e.target.value)}
      />

      <input
        type="date"
        value={filters.date}
        onChange={(e) => onChange('date', e.target.value)}
      />

      <select
        value={filters.status}
        onChange={(e) => onChange('status', e.target.value)}
      >
        <option value="">All Status</option>
        <option value="Pending">Pending</option>
        <option value="Approved">Approved</option>
        <option value="Rejected">Rejected</option>
      </select>
    </div>
  );
}
