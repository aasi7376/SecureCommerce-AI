import React from 'react';

const TransactionFilter = ({ filters, onChange, onClear }) => (
  <div className="card filters-card">
    <div className="filters-row">
      <div className="filter-group">
        <label className="form-label">Status</label>
        <select name="status" value={filters.status} onChange={onChange}>
          <option value="">All Status</option>
          <option value="approved">Approved</option>
          <option value="flagged">Flagged</option>
          <option value="rejected">Rejected</option>
          <option value="pending">Pending</option>
        </select>
      </div>
      <div className="filter-group">
        <label className="form-label">Start Date</label>
        <input type="date" name="startDate" value={filters.startDate} onChange={onChange} />
      </div>
      <div className="filter-group">
        <label className="form-label">End Date</label>
        <input type="date" name="endDate" value={filters.endDate} onChange={onChange} />
      </div>
      <button className="btn btn-outline" onClick={onClear}>Clear</button>
    </div>
  </div>
);

export default TransactionFilter;