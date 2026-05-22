import React, { useState } from 'react';
import htm from 'htm';
import { addCustomer } from '../database.js';

const html = htm.bind(React.createElement);

const GRAIN_TYPES = ['Wheat', 'Rice', 'Corn', 'Oats', 'Barley', 'Spices', 'Other'];

export function AddCustomer() {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [grainType, setGrainType] = useState('Wheat');
    const [weight, setWeight] = useState('');
    const [notes, setNotes] = useState('');
    
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSuccessMessage('');
        setErrorMessage('');

        if (!name.trim()) {
            setErrorMessage('Customer name is required!');
            return;
        }

        // Auto append "kg" if the input is purely numeric
        let finalWeight = weight.trim();
        if (/^\d+$/.test(finalWeight)) {
            finalWeight = finalWeight + 'kg';
        }

        try {
            await addCustomer({
                customerName: name.trim(),
                phone: phone.trim(),
                grainType,
                weight: finalWeight,
                notes: notes.trim()
            });

            // Trigger success highlight
            setSuccessMessage(`Added ${name.trim()} successfully! 🌾`);
            
            // Reset inputs
            setName('');
            setPhone('');
            setGrainType('Wheat');
            setWeight('');
            setNotes('');

            // Dismiss success after 3 seconds
            setTimeout(() => setSuccessMessage(''), 3000);
        } catch (err) {
            setErrorMessage('Error writing order. Please try again.');
        }
    };

    return html`
        <div class="form-card">
            <h2>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line></svg>
                Add Customer
            </h2>

            <form onSubmit=${handleSubmit}>
                <!-- Error Notice -->
                ${errorMessage && html`<div class="login-error" style=${{ marginBottom: '1rem', padding: '8px' }}>${errorMessage}</div>`}
                
                <!-- Success Notice -->
                ${successMessage && html`
                    <div style=${{ 
                        background: 'rgba(16, 185, 129, 0.1)', 
                        border: '1px solid rgba(16, 185, 129, 0.2)', 
                        color: 'var(--color-ready)', 
                        padding: '10px', 
                        borderRadius: 'var(--radius-sm)', 
                        fontSize: '0.85rem', 
                        fontWeight: '600', 
                        marginBottom: '1rem', 
                        textAlign: 'center' 
                    }}>
                        ${successMessage}
                    </div>
                `}

                <!-- Customer Name -->
                <div class="form-group">
                    <label>Customer Name *</label>
                    <input 
                        type="text" 
                        placeholder="e.g. Niyas Rahman" 
                        value=${name} 
                        onChange=${e => setName(e.target.value)} 
                        required 
                    />
                </div>

                <!-- Phone Number -->
<div class="form-group">

    <label>
        Phone Number (Optional)
    </label>

    <div
        style=${{
            display: 'flex',
            alignItems: 'center',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: '8px',
            overflow: 'hidden'
        }}
    >

        <!-- Fixed Country Code -->

        <span
            style=${{
                padding: '0 12px',
                color: 'var(--text-secondary)',
                fontWeight: '600',
                borderRight: '1px solid var(--border-color)'
            }}
        >
            +91
        </span>

        <!-- Phone Input -->

        <input
            type="tel"

            placeholder="9876543210"

            value=${phone}

            onChange=${e => setPhone(e.target.value)}

            style=${{
                border: 'none',
                flex: '1',
                background: 'transparent'
            }}
        />

    </div>

</div>

                <!-- Grain Selector Button Grid -->
                <div class="form-group">
                    <label>Grain Type</label>
                    <div class="grain-buttons">
                        ${GRAIN_TYPES.map(g => html`
                            <button 
                                type="button" 
                                class="grain-btn ${grainType === g ? 'active' : ''}" 
                                onClick=${() => setGrainType(g)}
                                key=${g}
                            >
                                ${g === 'Wheat' && '🌾'}
                                ${g === 'Rice' && '🍚'}
                                ${g === 'Corn' && '🌽'}
                                ${g === 'Oats' && '🥣'}
                                ${g === 'Barley' && '🌾'}
                                ${g === 'Spices' && '🌶️'}
                                ${g === 'Other' && '📦'}
                                ${g}
                            </button>
                        `)}
                    </div>
                </div>

                <!-- Weight -->
                <div class="form-group">
                    <label>Weight (Qty)</label>
                    <input 
                        type="text" 
                        placeholder="e.g. 15kg or 25" 
                        value=${weight} 
                        onChange=${e => setWeight(e.target.value)} 
                    />
                </div>

                <!-- Remarks / Notes -->
                <div class="form-group">
                    <label>Special Instructions (Notes)</label>
                    <textarea 
                        rows="2" 
                        placeholder="e.g. Very fine powder, separate bagging" 
                        value=${notes} 
                        onChange=${e => setNotes(e.target.value)}
                    ></textarea>
                </div>

                <!-- Submit -->
                <button type="submit" class="btn btn-primary" style=${{ width: '100%', padding: '12px', marginTop: '8px' }}>
                    ➕ Add To Pending List
                </button>
            </form>
        </div>
    `;
}
