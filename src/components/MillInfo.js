import React from 'react';
import htm from 'htm';

const html = htm.bind(React.createElement);

export function MillInfo({ queue = [] }) {
    // Derive real-time analytics from the active queue
    const countPending = queue.filter(c => c.status === 'pending').length;
    const countReady = queue.filter(c => c.status === 'ready').length;

    // Custom Lucide icons are mounted in index.html, we can use their class names or simple SVG icons.
    // Let's render clean, responsive SVG icons directly to ensure they load flawlessly without external assets.
    return html`
        <div class="mill-info-panel">
            <!-- Branding Card -->
            <div class="info-card">
                <div class="info-card-icon">
                    <span style=${{ fontSize: '1.8rem' }}>🌾</span>
                </div>
                <div class="info-card-content">
                    <h3>ALI FLOUR MILL</h3>
                    <div class="status-badge" style=${{ marginTop: '4px' }}>
                        <span class="status-dot"></span>
                        
                        
                    </div>
                </div>
            </div>

            <!-- Contact & Address Card -->
            <div class="info-card">
                <div class="info-card-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                </div>
                <a 
   href="https://maps.app.goo.gl/9U4eLU5tVtpNY4Hs8"
   target="_blank"
   class="btn btn-primary"
>
   📍 Find Our Mill
</a>
                <div class="info-card-content">
                    <h3>Contact & Address</h3>
                    <p style=${{ fontSize: '0.95rem' }}>+91 9061202126</p>
                    <p style=${{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>variyath road,randathani</p>
                </div>
            </div>
            

            <!-- Timings Card -->
            <div class="info-card">
                <div class="info-card-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                </div>
                <div class="info-card-content">
                    <h3>Working Hours</h3>
                    <p style=${{ fontSize: '0.95rem' }}>08:00 AM - 06:30 PM</p>
                    <p style=${{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Sunday Holiday</p>
                </div>
            </div>

            <!-- Live Analytics Summary Card -->
            <div class="info-card" style=${{ background: 'rgba(22, 30, 49, 0.4)', borderStyle: 'dashed' }}>
                <div class="info-card-icon" style=${{ color: 'var(--color-waiting)' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                </div>
                <div class="info-card-content" style=${{ width: '100%' }}>
                    <h3>Live Statistics</h3>
                    <div style=${{ display: 'flex', gap: '16px', fontSize: '0.85rem', marginTop: '4px', fontWeight: '600' }}>
                        <span style=${{ color: 'var(--color-waiting)' }}>Pending: ${countPending}</span>
                        <span style=${{ color: 'var(--color-ready)' }}>Ready: ${countReady}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}
