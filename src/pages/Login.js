import React, { useState } from 'react';
import htm from 'htm';

const html = htm.bind(React.createElement);

export function Login({ onLoginSuccess }) {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const [error, setError] = useState('');

    const [isLoading, setIsLoading] = useState(false);

    /* ==========================================================
       LOGIN SUBMIT
    ========================================================== */

    const handleSubmit = (e) => {

        e.preventDefault();

        setError('');

        setIsLoading(true);

        // Clean mobile keyboard inputs
        const cleanUsername = username
            .trim()
            .toLowerCase()
            .replace(/\s+/g, '');

        const cleanPassword = password
            .trim()
            .replace(/\s+/g, '');

        setTimeout(() => {

            console.log('USERNAME:', cleanUsername);
            console.log('PASSWORD:', cleanPassword);

            if (
                cleanUsername === 'fasil' &&
                cleanPassword === 'fasilmon123'
            ) {

                onLoginSuccess();

            } else {

                setError(`
Invalid credentials.

Typed Username:
${cleanUsername}

Typed Password:
${cleanPassword}
                `);

                setIsLoading(false);

            }

        }, 600);

    };

    /* ==========================================================
       UI
    ========================================================== */

    return html`

        <div class="login-container">

            <div class="login-card">

                <!-- HEADER -->

                <div class="login-header">

                    <span
                        style=${{
                            fontSize: '3rem',
                            display: 'block',
                            marginBottom: '8px'
                        }}
                    >
                        🔐
                    </span>

                    <h2>
                        Admin Control Login
                    </h2>

                    <p>
                        Enter credentials to access customer queue controls.
                    </p>

                </div>

                <!-- LOGIN FORM -->

                <form onSubmit=${handleSubmit}>

                    <!-- ERROR MESSAGE -->

                    ${error && html`

                        <div class="login-error">

                            ⚠️ ${error}

                        </div>

                    `}

                    <!-- USERNAME -->

                    <div class="form-group">

                        <label>
                            Username
                        </label>

                        <input
                            type="text"
                            placeholder="e.g. admin"

                            value=${username}

                            onChange=${e =>
                                setUsername(e.target.value)
                            }

                            required

                            disabled=${isLoading}

                            autoCapitalize="off"
                            autoCorrect="off"
                            spellCheck="false"

                            style=${{
                                textTransform: 'lowercase'
                            }}
                        />

                    </div>

                    <!-- PASSWORD -->

                    <div class="form-group">

                        <label>
                            Password
                        </label>

                        <input
                            type="password"

                            placeholder="••••••••••••"

                            value=${password}

                            onChange=${e =>
                                setPassword(e.target.value)
                            }

                            required

                            disabled=${isLoading}

                            autoCapitalize="off"
                            autoCorrect="off"
                            spellCheck="false"
                            inputMode="text"
                        />

                    </div>

                    <!-- LOGIN BUTTON -->

                    <button
                        type="submit"

                        class="btn btn-primary"

                        style=${{
                            width: '100%',
                            padding: '12px',
                            marginTop: '1rem'
                        }}

                        disabled=${isLoading}
                    >

                        ${isLoading
                            ? 'Authenticating...'
                            : '🔑 Access Admin Panel'
                        }

                    </button>

                </form>

                <!-- HELP INFO -->

                <div
                    style=${{
                        marginTop: '1.5rem',
                        textAlign: 'center',
                        fontSize: '0.8rem',
                        color: 'var(--text-muted)'
                    }}
                >

                    <p
                        style=${{
                            marginBottom: '4px'
                        }}
                    >

                        <strong>
                            Default Demo Keys:
                        </strong>

                    </p>

                    <p>

                        Username:

                        <code
                            style=${{
                                background: 'rgba(255,255,255,0.05)',
                                padding: '2px 4px',
                                borderRadius: '3px'
                            }}
                        >
                            parayilla
                        </code>

                    </p>

                    <p>

                        Password:

                        <code
                            style=${{
                                background: 'rgba(255,255,255,0.05)',
                                padding: '2px 4px',
                                borderRadius: '3px'
                            }}
                        >
                            none
                        </code>

                    </p>

                </div>

            </div>

        </div>

    `;
}