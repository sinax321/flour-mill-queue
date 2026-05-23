import React from 'react';
import htm from 'htm';
import { updateCustomerStatus, deleteCustomer } from '../database.js';

const html = htm.bind(React.createElement);

// Grain Icons mapping
const GRAIN_METADATA = {
    'Coconut': { emoji: '🥥', color: '#F5E0B3', label: 'Coconut' },
    'Rice': { emoji: '🍚', color: '#FFFFFF', label: 'Rice' },
    'Wheat': { emoji: '🌾', color: '#FCD34D', label: 'Wheat' },
    'Oats': { emoji: '🥣', color: '#E2E8F0', label: 'Oats' },
    'Barley': { emoji: '🌾', color: '#E9D5FF', label: 'Barley' },
    'Spices': { emoji: '🌶️', color: '#F87171', label: 'Spices' },
    'Other': { emoji: '📦', color: '#94A3B8', label: 'Other' }
};

export function QueueCard({ customer, isAdmin = false }) {
    const { id, customerName, phone, grainType, weight, notes, status, createdAt } = customer;
    
    // Formatting time elapsed
    const formatTime = (isoString) => {
        try {
            const diffMs = Date.now() - new Date(isoString).getTime();
            const diffMins = Math.floor(diffMs / 60000);
            if (diffMins < 1) return 'Just now';
            if (diffMins < 60) return `${diffMins}m ago`;
            const diffHrs = Math.floor(diffMins / 60);
            return `${diffHrs}h ago`;
        } catch (e) {
            return '';
        }
    };

    // Mask phone number for public privacy
    const maskPhone = (num) => {
        if (!num) return '';
        if (isAdmin) return num;
        if (num.length < 4) return '***';
        return `******${num.slice(-4)}`;
    };

    const grain = GRAIN_METADATA[grainType] || GRAIN_METADATA['Other'];

    // Send WhatsApp notification
    const handleWhatsAppNotify = () => {
        if (!phone) return;
        // Clean phone number (keep digits only)
        const cleanPhone = phone.replace(/\D/g, '');
        // Default text message
        const message = `Hi ${customerName}, your ${weight} ${grainType} flour is completed and ready for pickup at ALI FLOUR MILL! ✅🌾`;
        const waUrl = `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(message)}`;
        window.open(waUrl, '_blank');
    };

    return html`
        <div class="customer-card">
            <!-- Header: Name and Grain Type -->
            <div class="card-header">
                <span class="customer-name">${customerName}</span>
                <span class="grain-badge" style=${{ borderColor: grain.color + '33', color: grain.color }}>
                    <span style=${{ marginRight: '4px' }}>${grain.emoji}</span>
                    ${grain.label}
                </span>
            </div>

            <!-- Body: Metadata (Weight, Phone, Time) -->
            <div class="card-body">
                <span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                    <strong>Weight:</strong> ${weight || 'N/A'}
                </span>
                
                ${phone && html`
                    <span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                        <strong>Phone:</strong> ${maskPhone(phone)}
                    </span>
                `}

                <span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                    <strong>Added:</strong> ${formatTime(createdAt)}
                </span>
            </div>

            <!-- Optional Notes -->
            ${notes && html`
                <div class="notes-text">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                    "${notes}"
                </div>
            `}

            <!-- Footer: Status Displays & Administrative Controls -->
            <div class="card-footer">
                <!-- Public Status Indicators -->
                <div>
                    ${status === 'pending' && html`
                        <span class="badge-status waiting" style=${{ color: 'var(--color-waiting)', background: 'var(--color-waiting-glow)' }}>
                            ⌛ Pending
                        </span>
                    `}
                    ${status === 'ready' && html`
                        <span class="ready-alert">
                            🎉 READY FOR PICKUP ✅
                        </span>
                    `}
                </div>

                <!-- Admin Controller Actions -->
                ${isAdmin && html`
                    <div class="admin-card-actions">
                        ${status === 'pending' && html`
                            <button class="btn btn-primary" style=${{ background: 'linear-gradient(135deg, var(--color-ready), #059669)' }} onClick=${() => updateCustomerStatus(id, 'ready')}>
                                ✅ Mark Ready
                            </button>
                        `}
                        
                        ${status === 'ready' && html`
                            <div style=${{ display: 'flex', gap: '6px' }}>
                                ${phone && html`
                                    <button class="btn btn-whatsapp" onClick=${handleWhatsAppNotify} title="Notify via WhatsApp">
                                        💬 WhatsApp
                                    </button>
                                `}
                                <button class="btn btn-primary" style=${{ background: 'var(--text-muted)' }} onClick=${() => updateCustomerStatus(id, 'pending')}>
                                    ↩️ Revert
                                </button>
                                <button class="btn btn-danger" onClick=${() => { if (confirm(`Archive order for ${customerName}?`)) deleteCustomer(id); }}>
                                    📦 Complete
                                </button>
                            </div>
                        `}
                        
                        ${status !== 'ready' && html`
                            <button class="btn btn-danger" style=${{ padding: '6px 10px' }} onClick=${() => { if (confirm(`Delete order for ${customerName}?`)) deleteCustomer(id); }} title="Delete Order">
                                🗑️
                            </button>
                        `}
                    </div>
                `}
            </div>
        </div>
    `;
}
