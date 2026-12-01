// src/components/FilterBar.jsx
import React from 'react';

function FilterBar({
    currentFilter,
    onFilterChange,
    searchQuery,
    onSearchChange,
    onClearCompleted,
    taskCount
}) {
    const filters = [
        { key: 'all', label: 'Semua' },
        { key: 'active', label: 'Aktif' },
        { key: 'completed', label: 'Selesai' }
    ];

    return (
        <div className="filter-bar">
            <div className="search-container">
                <input
                    type="text"
                    placeholder="Cari tugas..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="search-input"
                />
                {searchQuery && (
                    <button
                        onClick={() => onSearchChange('')}
                        className="clear-search"
                    >
                        ✕
                    </button>
                )}
            </div>

            <div className="filter-buttons">
                {filters.map(filter => (
                    <button
                        key={filter.key}
                        onClick={() => onFilterChange(filter.key)}
                        className={`filter-btn ${currentFilter === filter.key ? 'active' : ''}`}
                    >
                        {filter.label}
                    </button>
                ))}
            </div>

            <div className="action-buttons">
                <button
                    onClick={onClearCompleted}
                    className="clear-btn"
                    disabled={taskCount === 0}
                >
                    🧹 Hapus Selesai
                </button>
            </div>
        </div>
    );
}

export default FilterBar;