// src/components/Stats.jsx
import React from 'react';

function Stats({ tasks }) {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;
    const pendingTasks = totalTasks - completedTasks;
    const completionPercentage = totalTasks > 0
        ? Math.round((completedTasks / totalTasks) * 100)
        : 0;

    return (
        <div className="stats-container">
            <div className="stat-card">
                <h3>📊 Statistik</h3>
                <div className="stats-grid">
                    <div className="stat-item">
                        <span className="stat-label">Total Tugas</span>
                        <span className="stat-value">{totalTasks}</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-label">Selesai</span>
                        <span className="stat-value">{completedTasks}</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-label">Belum Selesai</span>
                        <span className="stat-value">{pendingTasks}</span>
                    </div>
                    <div className="stat-item">
                        <span className="stat-label">Progress</span>
                        <div className="progress-bar">
                            <div
                                className="progress-fill"
                                style={{ width: `${completionPercentage}%` }}
                            />
                            <span className="progress-text">{completionPercentage}%</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Stats;