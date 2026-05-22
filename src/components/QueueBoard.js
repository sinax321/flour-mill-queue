import React from 'react';
import htm from 'htm';
import { QueueCard } from './QueueCard.js';

const html = htm.bind(React.createElement);

export function QueueBoard({ queue = [], isAdmin = false }) {
    // Filter queue by status
    const pendingList = queue.filter(item => item.status === 'pending');
    const readyList = queue.filter(item => item.status === 'ready');

    return html`
        <div>
            <!-- Live Ticker / Header -->
            <div class="board-header">
                <h2>Live Digital Queue Board</h2>
                <div class="live-indicator">
                    Real-time Updates Active
                </div>
            </div>

            <!-- 2 Column Queue Grid -->
            <div class="queue-grid">
                
                <!-- Column 1: Pending -->
                <div class="queue-column pending-col">
                    <div class="col-header">
                        <h3>⌛ Pending</h3>
                        <span class="col-badge">${pendingList.length} Orders</span>
                    </div>
                    <div class="queue-list">
                        ${pendingList.length === 0 ? html`
                            <div class="empty-state">
                                <span style=${{ fontSize: '2.5rem', marginBottom: '8px' }}>⌛</span>
                                <p>No pending orders.</p>
                                <p style=${{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Ready for new customers.</p>
                            </div>
                        ` : pendingList.map(cust => html`
                            <${QueueCard} key=${cust.id} customer=${cust} isAdmin=${isAdmin} />
                        `)}
                    </div>
                </div>

                <!-- Column 2: Ready -->
                <div class="queue-column ready-col">
                    <div class="col-header">
                        <h3>✅ Ready</h3>
                        <span class="col-badge">${readyList.length} Pickups</span>
                    </div>
                    <div class="queue-list">
                        ${readyList.length === 0 ? html`
                            <div class="empty-state">
                                <span style=${{ fontSize: '2.5rem', marginBottom: '8px' }}>✅</span>
                                <p>No completed items.</p>
                                <p style=${{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Completed bags collected.</p>
                            </div>
                        ` : readyList.map(cust => html`
                            <${QueueCard} key=${cust.id} customer=${cust} isAdmin=${isAdmin} />
                        `)}
                    </div>
                </div>

            </div>
        </div>
    `;
}
