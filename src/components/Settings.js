import React, { useState } from 'react';
import htm from 'htm';
import { getFirebaseConfig, saveFirebaseConfig, isFirebaseActive } from '../database.js';

const html = htm.bind(React.createElement);

export function Settings() {
    const [isOpen, setIsOpen] = useState(false);
    
    // Config states
    const activeConfig = getFirebaseConfig() || {
        apiKey: '',
        authDomain: '',
        databaseURL: '',
        projectId: '',
        storageBucket: '',
        messagingSenderId: '',
        appId: ''
    };

    const [apiKey, setApiKey] = useState(activeConfig.apiKey || '');
    const [authDomain, setAuthDomain] = useState(activeConfig.authDomain || '');
    const [databaseURL, setDatabaseURL] = useState(activeConfig.databaseURL || '');
    const [projectId, setProjectId] = useState(activeConfig.projectId || '');
    const [storageBucket, setStorageBucket] = useState(activeConfig.storageBucket || '');
    const [messagingSenderId, setMessagingSenderId] = useState(activeConfig.messagingSenderId || '');
    const [appId, setAppId] = useState(activeConfig.appId || '');

    const handleSave = (e) => {
        e.preventDefault();
        if (!apiKey.trim() || !databaseURL.trim()) {
            alert('At minimum, API Key and Database URL are required for Firebase Database Mode!');
            return;
        }

        saveFirebaseConfig({
            apiKey: apiKey.trim(),
            authDomain: authDomain.trim(),
            databaseURL: databaseURL.trim(),
            projectId: projectId.trim(),
            storageBucket: storageBucket.trim(),
            messagingSenderId: messagingSenderId.trim(),
            appId: appId.trim()
        });

        alert('Firebase settings saved successfully! Page will re-bind real-time database hooks.');
        setIsOpen(false);
    };

    const handleReset = () => {
        if (confirm('Revert to Local Demo (LocalStorage) Mode? This removes saved Firebase keys.')) {
            saveFirebaseConfig(null);
            setApiKey('');
            setAuthDomain('');
            setDatabaseURL('');
            setProjectId('');
            setStorageBucket('');
            setMessagingSenderId('');
            setAppId('');
            alert('Reverted to Local Demo Mode.');
            setIsOpen(false);
        }
    };

    const firebaseActive = isFirebaseActive();

    return html`
        <div class="settings-card" style=${{ marginTop: '1rem' }}>
            <!-- Toggle Button -->
            <button class="btn btn-secondary" style=${{ width: '100%', gap: '8px', padding: '12px' }} onClick=${() => setIsOpen(!isOpen)}>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                ${isOpen ? 'Hide Database Settings' : 'Database Connection Settings'}
            </button>

            <!-- Settings Drawer Body -->
            ${isOpen && html`
                <div class="form-card" style=${{ marginTop: '1rem', border: '1px dashed var(--border-color)', background: 'rgba(0, 0, 0, 0.1)' }}>
                    <div style=${{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                        <h3 style=${{ fontSize: '1.1rem', fontWeight: '700' }}>Connection Credentials</h3>
                        <span 
                            class="badge-status" 
                            style=${{ 
                                background: firebaseActive ? 'var(--color-ready-glow)' : 'rgba(255,255,255,0.05)', 
                                color: firebaseActive ? 'var(--color-ready)' : 'var(--text-secondary)'
                            }}
                        >
                            ${firebaseActive ? '⚡ Firebase Active' : '💻 Local Demo'}
                        </span>
                    </div>

                    <p style=${{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: '1.4' }}>
                        By default, the website runs in **Local Demo Mode** using local browser storage with instant real-time synchronization between open tabs! 
                        To sync globally across phones, TVs, and tablets, input your **Firebase Realtime Database** configuration below:
                    </p>

                    <form onSubmit=${handleSave}>
                        <div class="form-group">
                            <label>API Key *</label>
                            <input 
                                type="password" 
                                placeholder="AIzaSyA..." 
                                value=${apiKey} 
                                onChange=${e => setApiKey(e.target.value)} 
                                required
                            />
                        </div>

                        <div class="form-group">
                            <label>Database URL *</label>
                            <input 
                                type="text" 
                                placeholder="https://your-app-default-rtdb.firebaseio.com" 
                                value=${databaseURL} 
                                onChange=${e => setDatabaseURL(e.target.value)} 
                                required
                            />
                        </div>

                        <div class="form-group">
                            <label>Project ID</label>
                            <input 
                                type="text" 
                                placeholder="flour-mill-queue-project" 
                                value=${projectId} 
                                onChange=${e => setProjectId(e.target.value)} 
                            />
                        </div>

                        <div class="form-group">
                            <label>Auth Domain</label>
                            <input 
                                type="text" 
                                placeholder="project.firebaseapp.com" 
                                value=${authDomain} 
                                onChange=${e => setAuthDomain(e.target.value)} 
                            />
                        </div>

                        <div class="form-group">
                            <label>Storage Bucket</label>
                            <input 
                                type="text" 
                                placeholder="project.appspot.com" 
                                value=${storageBucket} 
                                onChange=${e => setStorageBucket(e.target.value)} 
                            />
                        </div>

                        <div class="form-group">
                            <label>Messaging Sender ID</label>
                            <input 
                                type="text" 
                                placeholder="123456789012" 
                                value=${messagingSenderId} 
                                onChange=${e => setMessagingSenderId(e.target.value)} 
                            />
                        </div>

                        <div class="form-group">
                            <label>App ID</label>
                            <input 
                                type="text" 
                                placeholder="1:1234:web:abcd" 
                                value=${appId} 
                                onChange=${e => setAppId(e.target.value)} 
                            />
                        </div>

                        <div style=${{ display: 'flex', gap: '10px', marginTop: '1rem' }}>
                            <button type="submit" class="btn btn-primary" style=${{ flex: 1, padding: '10px' }}>
                                Save & Connect
                            </button>
                            ${firebaseActive && html`
                                <button type="button" class="btn btn-danger" style=${{ background: 'var(--text-muted)' }} onClick=${handleReset}>
                                    Disconnect
                                </button>
                            `}
                        </div>
                    </form>
                </div>
            `}
        </div>
    `;
}
