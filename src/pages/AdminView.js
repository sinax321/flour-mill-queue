import React from 'react';
import htm from 'htm';
import { AddCustomer } from '../components/AddCustomer.js';
import { QueueBoard } from '../components/QueueBoard.js';

const html = htm.bind(React.createElement);

export function AdminView({ queue = [] }) {
    return html`
        <div class="admin-dashboard">
            <!-- Sidebar: Add customer form and Database settings configuration -->
            <div class="admin-sidebar animate-fade">
                <!-- Customer Registration Form -->
                <${AddCustomer} />

                
                
            </div>

            <!-- Queue control console: Digital Queue board in Administrative control mode -->
            <div class="admin-main animate-fade">
                <div style=${{ 
                    background: 'rgba(245, 158, 11, 0.05)', 
                    border: '1px solid rgba(245, 158, 11, 0.15)', 
                    borderRadius: 'var(--radius-md)', 
                    padding: '1rem 1.25rem', 
                    marginBottom: '1.5rem',
                    fontSize: '0.85rem',
                    color: 'var(--color-processing)',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                }}>
                    <span>🛡️</span>
                    <span>Admin Mode Active: You have absolute controls to alter statuses, trigger WhatsApp messages, and archive orders.</span>
                </div>

                <${QueueBoard} queue=${queue} isAdmin=${true} />
            </div>
        </div>
    `;
}
