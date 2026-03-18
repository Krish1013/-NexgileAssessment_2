import { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';

export default function DataTable({
  columns,
  data,
  onRowClick,
  pageSize = 10,
  searchable = true,
  emptyMessage = 'No data found',
}) {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredData = useMemo(() => {
    if (!searchQuery) return data;
    const q = searchQuery.toLowerCase();
    return data.filter(row =>
      columns.some(col => {
        const val = col.accessor
          ? typeof col.accessor === 'function' ? col.accessor(row) : row[col.accessor]
          : '';
        return String(val ?? '').toLowerCase().includes(q);
      })
    );
  }, [data, searchQuery, columns]);

  const sortedData = useMemo(() => {
    if (!sortConfig.key) return filteredData;
    return [...filteredData].sort((a, b) => {
      const col = columns.find(c => (typeof c.accessor === 'string' ? c.accessor : c.id) === sortConfig.key);
      const aVal = col && typeof col.accessor === 'function' ? col.accessor(a) : a[sortConfig.key];
      const bVal = col && typeof col.accessor === 'function' ? col.accessor(b) : b[sortConfig.key];
      if (aVal == null) return 1;
      if (bVal == null) return -1;
      if (typeof aVal === 'number' && typeof bVal === 'number')
        return sortConfig.direction === 'asc' ? aVal - bVal : bVal - aVal;
      return sortConfig.direction === 'asc'
        ? String(aVal).localeCompare(String(bVal))
        : String(bVal).localeCompare(String(aVal));
    });
  }, [filteredData, sortConfig, columns]);

  const totalPages = Math.ceil(sortedData.length / pageSize);
  const paginatedData = sortedData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
    setCurrentPage(1);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Search */}
      {searchable && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          background: 'var(--bg-base)',
          border: '1px solid var(--border-base)',
          borderRadius: 8,
          padding: '8px 12px',
          maxWidth: 280,
          transition: 'border-color 0.15s, box-shadow 0.15s',
        }}
          onFocus={e => {
            e.currentTarget.style.borderColor = 'rgba(59,130,246,0.5)';
            e.currentTarget.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.08)';
          }}
          onBlur={e => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              e.currentTarget.style.borderColor = 'var(--border-base)';
              e.currentTarget.style.boxShadow = 'none';
            }
          }}
        >
          <Search style={{ width: 15, height: 15, color: 'var(--text-tertiary)', flexShrink: 0 }} />
          <input
            type="text"
            placeholder="Search table..."
            value={searchQuery}
            onChange={e => { setSearchQuery(e.target.value); setCurrentPage(1); }}
            style={{
              background: 'transparent',
              border: 'none',
              outline: 'none',
              fontSize: 13,
              color: 'var(--text-primary)',
              width: '100%',
            }}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-tertiary)', display: 'flex' }}
            >
              <X style={{ width: 14, height: 14 }} />
            </button>
          )}
        </div>
      )}

      {/* Table */}
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map(col => {
                const key = typeof col.accessor === 'string' ? col.accessor : col.id;
                const isSorted = sortConfig.key === key;
                const sortable = col.sortable !== false && !!key;
                return (
                  <th
                    key={key || col.header}
                    onClick={() => sortable && handleSort(key)}
                    style={{
                      cursor: sortable ? 'pointer' : 'default',
                      userSelect: 'none',
                      ...(col.width ? { width: col.width } : {}),
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      {col.header}
                      {sortable && (
                        <span style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                          <ChevronUp style={{ width: 11, height: 11, color: isSorted && sortConfig.direction === 'asc' ? '#3b82f6' : 'var(--border-base)' }} />
                          <ChevronDown style={{ width: 11, height: 11, marginTop: -2, color: isSorted && sortConfig.direction === 'desc' ? '#3b82f6' : 'var(--border-base)' }} />
                        </span>
                      )}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} style={{ textAlign: 'center', padding: '48px 16px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                    <Search style={{ width: 32, height: 32, color: 'var(--border-base)' }} />
                    <p style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{emptyMessage}</p>
                  </div>
                </td>
              </tr>
            ) : (
              paginatedData.map((row, idx) => (
                <tr
                  key={row.id || idx}
                  onClick={() => onRowClick?.(row)}
                  className={onRowClick ? 'clickable' : ''}
                >
                  {columns.map(col => {
                    const key = typeof col.accessor === 'string' ? col.accessor : col.id;
                    const value = typeof col.accessor === 'function' ? col.accessor(row) : row[col.accessor];
                    return (
                      <td key={key || col.header}>
                        {col.cell ? col.cell(row) : value}
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '4px 0', fontSize: 12, color: 'var(--text-secondary)' }}>
          <span>
            Showing {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, sortedData.length)} of {sortedData.length}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              style={{
                padding: '5px 7px',
                borderRadius: 6,
                border: '1px solid var(--border-base)',
                background: 'var(--bg-surface)',
                color: 'var(--text-primary)',
                cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                opacity: currentPage === 1 ? 0.3 : 1,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <ChevronLeft style={{ width: 14, height: 14 }} />
            </button>

            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let page;
              if (totalPages <= 5) page = i + 1;
              else if (currentPage <= 3) page = i + 1;
              else if (currentPage >= totalPages - 2) page = totalPages - 4 + i;
              else page = currentPage - 2 + i;
              const active = page === currentPage;
              return (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 6,
                    border: active ? 'none' : '1px solid var(--border-base)',
                    background: active ? '#3b82f6' : 'var(--bg-surface)',
                    color: active ? '#fff' : 'var(--text-primary)',
                    fontSize: 12,
                    fontWeight: active ? 600 : 400,
                    cursor: 'pointer',
                    transition: 'all 0.1s ease',
                  }}
                >
                  {page}
                </button>
              );
            })}

            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              style={{
                padding: '5px 7px',
                borderRadius: 6,
                border: '1px solid var(--border-base)',
                background: 'var(--bg-surface)',
                color: 'var(--text-primary)',
                cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                opacity: currentPage === totalPages ? 0.3 : 1,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <ChevronRight style={{ width: 14, height: 14 }} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
