import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import htm from 'htm';

// Component/Page Imports
import { PublicView } from './pages/PublicView.js';
import { AdminView } from './pages/AdminView.js';
import { Login } from './pages/Login.js';
import { subscribeToQueue, isFirebaseActive } from './database.js';

const html = htm.bind(React.createElement);

function App() {

    /* ==========================================================
       NAVIGATION & AUTH STATES
    ========================================================== */

    const [currentView, setCurrentView] = useState('public');

    // Persistent Admin Login
    const [isAuthenticated, setIsAuthenticated] = useState(
        localStorage.getItem('mill_admin_logged_in') === 'true'
    );

    /* ==========================================================
       THEME
    ========================================================== */

    const [theme, setTheme] = useState('dark');

    /* ==========================================================
       QUEUE DATA
    ========================================================== */

    const [queue, setQueue] = useState([]);

    /* ==========================================================
       FIREBASE STATUS
    ========================================================== */

    const [firebaseActive, setFirebaseActive] = useState(
        isFirebaseActive()
    );

    /* ==========================================================
       DATABASE REALTIME SUBSCRIPTION
    ========================================================== */

    useEffect(() => {

        const unsubscribe = subscribeToQueue((data) => {

            setQueue(data);

            setFirebaseActive(
                isFirebaseActive()
            );

        });

        return () => unsubscribe();

    }, []);

    /* ==========================================================
       AUTO OPEN ADMIN IF ALREADY LOGGED IN
    ========================================================== */

    useEffect(() => {

        if (isAuthenticated) {
            setCurrentView('admin');
        }

    }, [isAuthenticated]);

    /* ==========================================================
       THEME MANAGER
    ========================================================== */

    useEffect(() => {

        document.documentElement.setAttribute(
            'data-theme',
            theme
        );

    }, [theme]);

    const toggleTheme = () => {

        setTheme(prev =>
            prev === 'dark'
                ? 'light'
                : 'dark'
        );

    };

    /* ==========================================================
       LOGIN
    ========================================================== */

    const handleLoginSuccess = () => {

        localStorage.setItem(
            'mill_admin_logged_in',
            'true'
        );

        setIsAuthenticated(true);

        setCurrentView('admin');

    };

    /* ==========================================================
       LOGOUT
    ========================================================== */

    const handleLogout = () => {

        localStorage.removeItem(
            'mill_admin_logged_in'
        );

        setIsAuthenticated(false);

        setCurrentView('public');

    };

    /* ==========================================================
       UI
    ========================================================== */

    return html`

        <div class="app-container">

            <!-- ======================================================
                 NAVBAR
            ======================================================= -->

            <nav class="navbar">

                <div class="navbar-brand">

                    <span class="brand-icon">🌾</span>

                    <div>

                        <h1>ALI FLOUR MILL</h1>

                        <span
                            class="badge-status"
                            style=${{
                                padding: '2px 6px',
                                fontSize: '0.65rem',
                                background: firebaseActive
                                    ? 'var(--color-ready-glow)'
                                    : 'rgba(255,255,255,0.04)',

                                color: firebaseActive
                                    ? 'var(--color-ready)'
                                    : 'var(--text-secondary)'
                            }}
                        >

                            ${firebaseActive
                                ? '⚡ Cloud Sync'
                                : '💻 Offline Sync'}

                        </span>

                    </div>

                </div>

                <!-- ==================================================
                     NAVBAR ACTIONS
                =================================================== -->

                <div class="navbar-actions">

                    <!-- THEME TOGGLE -->

                    <button
                        class="btn-icon"
                        onClick=${toggleTheme}
                        title="Toggle Theme"
                    >

                        ${theme === 'dark'

                            ? html`
                                <svg xmlns="http://www.w3.org/2000/svg"
                                     width="18"
                                     height="18"
                                     viewBox="0 0 24 24"
                                     fill="none"
                                     stroke="currentColor"
                                     stroke-width="2"
                                     stroke-linecap="round"
                                     stroke-linejoin="round">

                                    <circle cx="12" cy="12" r="5"></circle>

                                    <line x1="12" y1="1" x2="12" y2="3"></line>

                                    <line x1="12" y1="21" x2="12" y2="23"></line>

                                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>

                                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>

                                    <line x1="1" y1="12" x2="3" y2="12"></line>

                                    <line x1="21" y1="12" x2="23" y2="12"></line>

                                </svg>
                            `

                            : html`
                                <svg xmlns="http://www.w3.org/2000/svg"
                                     width="18"
                                     height="18"
                                     viewBox="0 0 24 24"
                                     fill="none"
                                     stroke="currentColor"
                                     stroke-width="2"
                                     stroke-linecap="round"
                                     stroke-linejoin="round">

                                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>

                                </svg>
                            `
                        }

                    </button>

                    <!-- PUBLIC PAGE -->

                    ${currentView === 'public' && html`

                        <button
                            class="btn btn-secondary"
                            onClick=${() =>
                                isAuthenticated
                                    ? setCurrentView('admin')
                                    : setCurrentView('login')
                            }
                        >

                            🛡️ Staff Login

                        </button>

                    `}

                    <!-- LOGIN PAGE -->

                    ${currentView === 'login' && html`

                        <button
                            class="btn btn-secondary"
                            onClick=${() =>
                                setCurrentView('public')
                            }
                        >

                            📺 View Queue Board

                        </button>

                    `}

                    <!-- ADMIN PAGE -->

                    ${currentView === 'admin' && html`

                        <div
                            style=${{
                                display: 'flex',
                                gap: '10px'
                            }}
                        >

                            <button
                                class="btn btn-secondary"
                                onClick=${() =>
                                    setCurrentView('public')
                                }
                            >

                                📺 View Board

                            </button>

                            <button
                                class="btn btn-danger"
                                style=${{
                                    background: 'var(--text-muted)'
                                }}
                                onClick=${handleLogout}
                            >

                                🚪 Log Out

                            </button>

                        </div>

                    `}

                </div>

            </nav>

            <!-- ======================================================
                 MAIN CONTENT
            ======================================================= -->

            <main class="main-content">

                ${currentView === 'public' &&
                    html`
                        <${PublicView}
                            queue=${queue}
                        />
                    `
                }

                ${currentView === 'login' &&
                    html`
                        <${Login}
                            onLoginSuccess=${handleLoginSuccess}
                        />
                    `
                }

                ${currentView === 'admin' &&
                    html`
                        <${AdminView}
                            queue=${queue}
                        />
                    `
                }

            </main>

            <!-- ======================================================
                 FOOTER
            ======================================================= -->

            <footer class="footer">

                <p>
                    © 2026 ALI FLOUR MILL —
                    Real-time Queue Management System
                </p>

            </footer>

        </div>

    `;
}

/* ==============================================================
   REACT ROOT
================================================================ */

const root = ReactDOM.createRoot(
    document.getElementById('root')
);

root.render(
    html`<${App} />`
);