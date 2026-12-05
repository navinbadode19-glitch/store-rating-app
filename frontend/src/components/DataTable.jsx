<<<<<<< HEAD
import { useState } from 'react';
import './DataTable.css';

/**
 * Reusable sortable data table.
 *
 * @param {Object} props
 * @param {Array<{key: string, label: string, sortable?: boolean}>} props.columns
 * @param {Array<Object>} props.data
 * @param {function} props.onSort - Called with (sortBy, order)
 * @param {string} props.sortBy - Current sort key
 * @param {string} props.order - 'asc' or 'desc'
 * @param {function} [props.renderCell] - Custom cell renderer (row, colKey) => ReactNode
 * @param {function} [props.onRowClick] - Called when a row is clicked
 */
=======
import './DataTable.css';

// renderCell(row, key) is optional; onSort is called with (key, 'asc' | 'desc')
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
export default function DataTable({
  columns,
  data,
  onSort,
  sortBy,
  order,
  renderCell,
  onRowClick,
}) {
  const handleSort = (key) => {
    if (!onSort) return;
<<<<<<< HEAD
    const newOrder = sortBy === key && order === 'asc' ? 'desc' : 'asc';
    onSort(key, newOrder);
  };

  const getSortIndicator = (key) => {
    if (sortBy !== key) return <span className="sort-icon inactive">⇅</span>;
    return (
      <span className="sort-icon active">
        {order === 'asc' ? '↑' : '↓'}
      </span>
    );
=======
    onSort(key, sortBy === key && order === 'asc' ? 'desc' : 'asc');
  };

  const sortIcon = (key) => {
    if (sortBy !== key) return <span className="sort-icon inactive">⇅</span>;
    return <span className="sort-icon active">{order === 'asc' ? '↑' : '↓'}</span>;
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
  };

  return (
    <div className="table-container">
      <table className="data-table" id="data-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={() => col.sortable !== false && handleSort(col.key)}
                className={col.sortable !== false ? 'sortable' : ''}
                id={`th-${col.key}`}
              >
                <span className="th-content">
                  {col.label}
<<<<<<< HEAD
                  {col.sortable !== false && getSortIndicator(col.key)}
=======
                  {col.sortable !== false && sortIcon(col.key)}
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="empty-row">
                No data available
              </td>
            </tr>
          ) : (
            data.map((row, i) => (
              <tr
                key={row.id || i}
                onClick={() => onRowClick?.(row)}
                className={onRowClick ? 'clickable' : ''}
              >
                {columns.map((col) => (
                  <td key={col.key}>
                    {renderCell ? renderCell(row, col.key) : row[col.key] ?? '—'}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
