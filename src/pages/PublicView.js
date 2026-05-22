import React, { useState } from 'react';
import htm from 'htm';
import { MillInfo } from '../components/MillInfo.js';
import { QueueBoard } from '../components/QueueBoard.js';

const html = htm.bind(React.createElement);

export function PublicView({ queue = [] }) {
    const [searchQuery, setSearchQuery] = useState('');

    // Filter queue list based on customer search query
    const filteredQueue = queue.filter(item => 
        item.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.grainType.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return html`
        <div class="animate-fade">
            <!-- Branding, operational info and Live analytics banner -->
            <${MillInfo} queue=${queue} />

            <!-- Interactive Search Section -->
            <div style=${{ 
                background: 'var(--bg-card)', 
                border: '1px solid var(--border-color)', 
                borderRadius: 'var(--radius-md)', 
                padding: '1.25rem', 
                marginBottom: '2rem', 
                display: 'flex', 
                flexWrap: 'wrap', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                gap: '16px',
                backdropFilter: 'var(--glass-blur)'
            }}>
                <div style=${{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <h3 style=${{ fontSize: '1.05rem', fontWeight: '700' }}>Check Your Order Status</h3>
                    <p style=${{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Enter your name to instantly locate your position in the waiting list.</p>
                </div>
                
                <div style=${{ 
                    position: 'relative', 
                    width: '100%', 
                    maxWidth: '380px',
                    display: 'flex',
                    alignItems: 'center'
                }}>
                    <input 
                        type="text" 
                        placeholder="🔍 Search your name..." 
                        value=${searchQuery} 
                        onChange=${e => setSearchQuery(e.target.value)} 
                        style=${{ 
                            width: '100%', 
                            padding: '10px 16px', 
                            paddingLeft: '14px',
                            background: 'rgba(0, 0, 0, 0.2)', 
                            border: '1px solid var(--border-color)', 
                            borderRadius: 'var(--radius-sm)',
                            outline: 'none',
                            fontSize: '0.9rem'
                        }} 
                    />
                    ${searchQuery && html`
                        <button 
                            onClick=${() => setSearchQuery('')} 
                            style=${{ 
                                position: 'absolute', 
                                right: '12px', 
                                background: 'none', 
                                border: 'none', 
                                cursor: 'pointer', 
                                color: 'var(--text-muted)' 
                            }}
                        >
                            ✕
                        </button>
                    `}
                </div>
            </div>

            <!-- Primary 3-Column Display Board -->
            <${QueueBoard} queue=${filteredQueue} isAdmin=${false} />

            <!-- Wall TV Optimization Instructions -->
            <div style=${{ 
                textAlign: 'center', 
                marginTop: '3rem', 
                padding: '1.5rem', 
                background: 'rgba(255, 255, 255, 0.01)', 
                border: '1px dashed var(--border-color)', 
                borderRadius: 'var(--radius-md)' 
            }}>
                <span style=${{ fontSize: '1.5rem', display: 'block', marginBottom: '8px' }}>📺</span>
                <h4 style=${{ fontSize: '0.95rem', fontWeight: '600', marginBottom: '4px' }}>TV / Large Display Board Mode</h4>
                <p style=${{ fontSize: '0.8rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', lineHeight: '1.4' }}>
                    This layout is mathematically optimized to fit wall-mounted smart TVs and monitors. 
                    Press <kbd style=${{ background: 'var(--border-color)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.75rem' }}>F11</kbd> to enter full screen for the perfect shop lobby experience. Updates occur dynamically!
                </p>
            </div>
        </div>
    `;
}
