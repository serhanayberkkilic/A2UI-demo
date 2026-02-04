import { LitElement, html, css } from 'lit';

/**
 * Velocity App - Single Screen Modern Chat
 */
export class VelocityApp extends LitElement {
    static styles = css`
        :host {
            display: flex;
            flex-direction: column;
            height: 100vh;
            width: 100%;
            background: linear-gradient(135deg, #e8f4fc 0%, #f0f7ff 50%, #e8f4fc 100%);
            font-family: 'Segoe UI', 'Inter', system-ui, sans-serif;
        }

        /* Header */
        header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 12px 32px;
            background: rgba(255, 255, 255, 0.85);
            backdrop-filter: blur(12px);
            border-bottom: 1px solid rgba(0, 120, 212, 0.08);
            z-index: 100;
        }

        .logo { cursor: pointer; }
        .logo img { height: 50px; }

        /* Sidebar */
        .sidebar-trigger {
            position: fixed;
            left: 0;
            top: 50%;
            transform: translateY(-50%);
            width: 28px;
            height: 80px;
            background: white;
            border-radius: 0 12px 12px 0;
            box-shadow: 2px 0 12px rgba(0, 0, 0, 0.1);
            z-index: 200;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.2s;
        }

        .sidebar-trigger::after {
            content: '💬';
            font-size: 14px;
        }

        .sidebar-trigger:hover {
            width: 32px;
            background: #0078d4;
        }

        .sidebar-trigger:hover::after {
            content: '▶';
            color: white;
            font-size: 12px;
        }

        .sidebar {
            position: fixed;
            left: -300px;
            top: 80px;
            width: 280px;
            height: calc(100vh - 80px);
            background: white;
            box-shadow: 4px 0 20px rgba(0, 0, 0, 0.1);
            z-index: 199;
            transition: left 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            display: flex;
            flex-direction: column;
            border-top-right-radius: 16px;
            border-bottom-right-radius: 16px;
        }

        .sidebar-trigger:hover + .sidebar,
        .sidebar:hover {
            left: 0;
        }

        .sidebar-header {
            padding: 20px;
            border-bottom: 1px solid #e8e8e8;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .sidebar-header h3 {
            margin: 0;
            font-size: 14px;
            color: #1a1a2e;
            font-weight: 600;
        }

        .new-chat-btn {
            padding: 8px 16px;
            background: linear-gradient(135deg, #0078d4, #00a2e8);
            color: white;
            border: none;
            border-radius: 20px;
            font-size: 12px;
            cursor: pointer;
            font-weight: 500;
        }

        .session-list {
            flex: 1;
            overflow-y: auto;
            padding: 12px;
        }

        .session-item {
            padding: 12px 16px;
            border-radius: 12px;
            cursor: pointer;
            transition: all 0.2s;
            margin-bottom: 8px;
        }
        .session-item:hover {
            background: rgba(0, 120, 212, 0.08);
        }
        .session-item.active {
            background: rgba(0, 120, 212, 0.12);
        }

        .session-title {
            font-size: 13px;
            font-weight: 500;
            color: #1a1a2e;
            margin-bottom: 4px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .session-time {
            font-size: 11px;
            color: #718096;
        }

        .header-right {
            display: flex;
            align-items: center;
            gap: 16px;
        }

        .notification-btn {
            width: 40px;
            height: 40px;
            border: none;
            background: rgba(0, 120, 212, 0.08);
            cursor: pointer;
            font-size: 18px;
            border-radius: 50%;
            transition: all 0.2s;
        }
        .notification-btn:hover { 
            background: rgba(0, 120, 212, 0.15);
            transform: scale(1.05);
        }

        .user-avatar {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: linear-gradient(135deg, #0078d4, #00a2e8);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: 600;
            font-size: 14px;
            cursor: pointer;
            box-shadow: 0 4px 12px rgba(0, 120, 212, 0.25);
        }

        /* Main Chat Container */
        .chat-container {
            flex: 1;
            display: flex;
            flex-direction: column;
            max-width: 1000px;
            width: 95%;
            margin: 0 auto;
            padding: 24px;
            overflow: hidden;
        }

        /* Welcome Section */
        .welcome-section {
            text-align: center;
            padding: 32px 0;
        }

        .welcome-section h1 {
            font-size: 36px;
            color: #1a1a2e;
            font-weight: 300;
            margin: 0 0 12px 0;
        }
        .welcome-section h1 span {
            font-weight: 700;
            color: #0078d4;
        }

        .welcome-section p {
            color: #718096;
            font-size: 16px;
            margin: 0;
        }

        /* Suggestion Cards */
        .suggestion-cards {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
            margin-bottom: 24px;
        }

        .suggestion-card {
            background: white;
            border-radius: 24px;
            padding: 24px 28px;
            cursor: pointer;
            transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
            border: 1px solid rgba(0, 120, 212, 0.08);
            display: flex;
            align-items: flex-start;
            gap: 12px;
        }
        .suggestion-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 12px 28px rgba(0, 120, 212, 0.12);
            border-color: rgba(0, 120, 212, 0.2);
        }

        .suggestion-icon {
            width: 56px;
            height: 56px;
            border-radius: 16px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 28px;
            flex-shrink: 0;
        }
        .suggestion-icon.blue { background: rgba(0, 120, 212, 0.1); }
        .suggestion-icon.green { background: rgba(34, 197, 94, 0.1); }
        .suggestion-icon.orange { background: rgba(251, 146, 60, 0.1); }
        .suggestion-icon.purple { background: rgba(139, 92, 246, 0.1); }

        .suggestion-content h4 {
            margin: 0 0 6px 0;
            font-size: 16px;
            font-weight: 600;
            color: #1a1a2e;
        }

        .suggestion-content p {
            margin: 0;
            font-size: 14px;
            color: #718096;
            line-height: 1.4;
        }

        /* Messages */
        .messages {
            flex: 1;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 16px;
            padding: 8px 0;
        }

        .message {
            max-width: 80%;
            animation: messageIn 0.35s cubic-bezier(0.4, 0, 0.2, 1);
        }

        @keyframes messageIn {
            from { opacity: 0; transform: translateY(12px) scale(0.96); }
            to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .message.user {
            align-self: flex-end;
        }

        .message.user .bubble {
            background: linear-gradient(135deg, #0078d4, #00a2e8);
            color: white;
            padding: 14px 20px;
            border-radius: 24px 24px 6px 24px;
            font-size: 14px;
            line-height: 1.5;
            box-shadow: 0 4px 16px rgba(0, 120, 212, 0.2);
        }

        .message.system {
            align-self: flex-start;
        }

        .message.system .bubble {
            background: white;
            color: #4a5568;
            padding: 14px 20px;
            border-radius: 24px 24px 24px 6px;
            font-size: 14px;
            line-height: 1.5;
            border: 1px solid rgba(0, 120, 212, 0.08);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
        }

        /* Chat Input */
        .chat-input-wrapper {
            padding-top: 16px;
        }

        /* Widget Modal/Popup */
        .widget-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.4);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            animation: fadeIn 0.3s ease;
            backdrop-filter: blur(6px);
        }

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        .widget-popup {
            background: white;
            border-radius: 28px;
            padding: 28px;
            max-width: 420px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            animation: popIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
            box-shadow: 0 24px 64px rgba(0, 0, 0, 0.2);
            position: relative;
        }

        @keyframes popIn {
            from { opacity: 0; transform: scale(0.85) translateY(24px); }
            to { opacity: 1; transform: scale(1) translateY(0); }
        }

        .popup-close {
            position: absolute;
            top: 16px;
            right: 16px;
            width: 36px;
            height: 36px;
            border: none;
            background: #f5f5f5;
            border-radius: 50%;
            cursor: pointer;
            font-size: 16px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.2s;
        }
        .popup-close:hover { 
            background: #e8e8e8;
            transform: rotate(90deg);
        }

        /* Hide scrollbar but keep functionality */
        .messages::-webkit-scrollbar { width: 6px; }
        .messages::-webkit-scrollbar-track { background: transparent; }
        .messages::-webkit-scrollbar-thumb { 
            background: rgba(0, 120, 212, 0.2);
            border-radius: 3px;
        }

        /* Loading Animation */
        .loading-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(8px);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            z-index: 1001;
            animation: fadeIn 0.3s ease;
        }

        .spinner-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 24px;
        }

        .modern-spinner {
            width: 100px;
            height: 100px;
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .spinner-ring {
            position: absolute;
            width: 100%;
            height: 100%;
            border-radius: 50%;
            border: 3px solid rgba(255, 255, 255, 0.1);
        }

        .spinner-ring::after {
            content: '';
            position: absolute;
            top: -3px;
            left: -3px;
            right: -3px;
            bottom: -3px;
            border-radius: 50%;
            border: 3px solid transparent;
            border-top-color: #00a2e8;
            animation: spin 1s linear infinite;
        }

        @keyframes spin {
            to { transform: rotate(360deg); }
        }

        .spinner-logo {
            width: 60px;
            height: 60px;
            background: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: pulse 1.5s ease-in-out infinite;
            z-index: 1;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        }

        .spinner-logo img {
            width: 36px;
            height: 36px;
            object-fit: contain;
        }

        @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.1); opacity: 0.7; }
        }

        .loading-text {
            color: white;
            font-size: 14px;
            font-weight: 500;
            letter-spacing: 0.5px;
        }
    `;

    static properties = {
        messages: { type: Array },
        isLoading: { type: Boolean },
        showWidget: { type: Boolean },
        showSuggestions: { type: Boolean },
        widgetLoading: { type: Boolean },
        sessions: { type: Array },
        currentSessionId: { type: String }
    };

    constructor() {
        super();
        this.messages = [];
        this.isLoading = false;
        this.showWidget = false;
        this.showSuggestions = true;
        this.widgetLoading = false;
        this.sessions = [];
        this.currentSessionId = null;
        this._loadSessions();
    }

    _loadSessions() {
        try {
            const saved = localStorage.getItem('velocity_sessions');
            if (saved) {
                this.sessions = JSON.parse(saved);
            }
        } catch (e) {
            console.error('Failed to load sessions:', e);
        }
    }

    _saveSessions() {
        try {
            localStorage.setItem('velocity_sessions', JSON.stringify(this.sessions));
        } catch (e) {
            console.error('Failed to save sessions:', e);
        }
    }

    _startNewSession() {
        if (this.messages.length > 0) {
            this._saveCurrentSession();
        }
        this.currentSessionId = Date.now().toString();
        this.messages = [];
        this.showSuggestions = true;
        this.requestUpdate();
    }

    _saveCurrentSession() {
        if (this.messages.length === 0) return;

        const title = this.messages[0]?.text?.slice(0, 40) || 'New Chat';
        const session = {
            id: this.currentSessionId || Date.now().toString(),
            title,
            messages: this.messages,
            timestamp: new Date().toISOString()
        };

        const existingIndex = this.sessions.findIndex(s => s.id === session.id);
        if (existingIndex >= 0) {
            this.sessions[existingIndex] = session;
        } else {
            this.sessions.unshift(session);
        }

        // Keep only last 20 sessions
        this.sessions = this.sessions.slice(0, 20);
        this._saveSessions();
    }

    _loadSession(session) {
        this._saveCurrentSession();
        this.currentSessionId = session.id;
        this.messages = [...session.messages];
        this.showSuggestions = false;
        this.requestUpdate();
    }

    _goHome() {
        this._saveCurrentSession();
        this.messages = [];
        this.showSuggestions = true;
        this.currentSessionId = null;
        this.requestUpdate();
    }

    _formatTime(timestamp) {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = now - date;

        if (diff < 60000) return 'Just now';
        if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
        if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
        return date.toLocaleDateString();
    }

    render() {
        return html`
            <div class="sidebar-trigger"></div>
            <div class="sidebar">
                <div class="sidebar-header">
                    <h3>Chat History</h3>
                    <button class="new-chat-btn" @click=${this._startNewSession}>+ New</button>
                </div>
                <div class="session-list">
                    ${this.sessions.map(session => html`
                        <div class="session-item ${session.id === this.currentSessionId ? 'active' : ''}" 
                             @click=${() => this._loadSession(session)}>
                            <div class="session-title">${session.title}</div>
                            <div class="session-time">${this._formatTime(session.timestamp)}</div>
                        </div>
                    `)}
                    ${this.sessions.length === 0 ? html`
                        <div style="text-align: center; color: #718096; padding: 20px; font-size: 13px;">No history yet</div>
                    ` : ''}
                </div>
            </div>

            <header>
                <div class="logo" @click=${this._goHome}>
                    <img src="/logo.png" alt="Velocity" />
                </div>
                <div class="header-right">
                    <button class="notification-btn">🔔</button>
                    <div class="user-avatar">AK</div>
                </div>
            </header>

            <div class="chat-container">
                ${this.showSuggestions && this.messages.length === 0 ? html`
                    <div class="welcome-section">
                        <h1>Merhaba, <span>Ayberk</span></h1>
                        <p>Bugün sana nasıl yardımcı olabilirim?</p>
                    </div>

                    <div class="suggestion-cards">
                        <div class="suggestion-card" @click=${() => this._quickAsk("Ali Yılmaz'ın mail adresi nedir?")}>
                            <div class="suggestion-icon blue">👤</div>
                            <div class="suggestion-content">
                                <h4>Ali'nin mailini bul</h4>
                                <p>Çalışan iletişim bilgilerini hızlıca bulun</p>
                            </div>
                        </div>

                        <div class="suggestion-card" @click=${() => this._quickAsk("Yarın için 2 saatlik toplantı planla")}>
                            <div class="suggestion-icon green">📅</div>
                            <div class="suggestion-content">
                                <h4>Toplantı planla</h4>
                                <p>Uygun zaman slotlarını görüntüleyin</p>
                            </div>
                        </div>

                        <div class="suggestion-card" @click=${() => this._quickAsk("Laptop tedarikçisi öner")}>
                            <div class="suggestion-icon orange">🏭</div>
                            <div class="suggestion-content">
                                <h4>Tedarikçi bul</h4>
                                <p>En iyi tedarikçileri karşılaştırın</p>
                            </div>
                        </div>

                        <div class="suggestion-card" @click=${() => this._quickAsk("Q4 raporu için görev oluştur")}>
                            <div class="suggestion-icon purple">✅</div>
                            <div class="suggestion-content">
                                <h4>Görev oluştur</h4>
                                <p>Yeni bir görev veya hatırlatıcı ekleyin</p>
                            </div>
                        </div>
                    </div>
                ` : html`
                    <div class="messages">
                        ${this.messages.map(msg => html`
                            <div class="message ${msg.type}">
                                <div class="bubble">${msg.text}</div>
                            </div>
                        `)}
                    </div>
                `}

                <div class="chat-input-wrapper">
                    <chat-input 
                        ?disabled=${this.isLoading}
                        @send-message=${this._handleSendMessage}
                    ></chat-input>
                </div>
            </div>

            ${this.widgetLoading ? html`
                <div class="loading-overlay">
                    <div class="spinner-container">
                        <div class="modern-spinner">
                            <div class="spinner-ring"></div>
                            <div class="spinner-logo">
                                <img src="/logo.png" alt="Velocity" />
                            </div>
                        </div>
                        <span class="loading-text">Generating...</span>
                    </div>
                </div>
            ` : ''}

            ${this.showWidget && !this.widgetLoading ? html`
                <div class="widget-overlay" @click=${this._closeWidget}>
                    <div class="widget-popup" @click=${(e) => e.stopPropagation()}>
                        <button class="popup-close" @click=${this._closeWidget}>✕</button>
                        <a2ui-surface id="widget-surface"></a2ui-surface>
                    </div>
                </div>
            ` : ''}
        `;
    }

    _quickAsk(text) {
        this._handleSendMessage({ detail: { message: text } });
    }

    _closeWidget() {
        this.showWidget = false;
        const surface = this.shadowRoot.getElementById('widget-surface');
        if (surface) surface.reset();
    }

    async _handleSendMessage(e) {
        const message = e.detail.message;
        if (!message.trim()) return;

        this.showSuggestions = false;
        this.messages = [...this.messages, { type: 'user', text: message }];
        this.isLoading = true;

        // Show loading popup immediately
        this.showWidget = true;
        this.widgetLoading = true;
        this.requestUpdate();

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message })
            });

            const reader = response.body.getReader();
            const decoder = new TextDecoder();
            let buffer = '';
            let widgetMessages = [];

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                buffer += decoder.decode(value, { stream: true });
                const lines = buffer.split('\n');
                buffer = lines.pop() || '';

                for (const line of lines) {
                    if (line.startsWith('data:')) {
                        const data = line.slice(5).trim();
                        if (data === 'complete' || data === 'starting') continue;

                        try {
                            const parsed = JSON.parse(data);
                            if (parsed.message) {
                                this.messages = [...this.messages, {
                                    type: 'system',
                                    text: parsed.message
                                }];
                            } else if (parsed.surfaceUpdate || parsed.dataModelUpdate || parsed.beginRendering) {
                                widgetMessages.push(parsed);
                            }
                        } catch (e) { }
                    }
                }
            }

            // Show widget if we have data, otherwise hide popup
            if (widgetMessages.length > 0) {
                this.widgetLoading = false;
                await this.updateComplete;

                const surface = this.shadowRoot.getElementById('widget-surface');
                if (surface) {
                    for (const msg of widgetMessages) {
                        surface._processA2UIMessage(msg);
                    }
                }
            } else {
                // No widget, close popup
                this.showWidget = false;
                this.widgetLoading = false;
            }

            this.requestUpdate();

        } catch (error) {
            this.showWidget = false;
            this.widgetLoading = false;
            this.messages = [...this.messages, {
                type: 'system',
                text: `Hata: ${error.message}`
            }];
        } finally {
            this.isLoading = false;
            this.requestUpdate();
        }
    }
}

customElements.define('velocity-app', VelocityApp);
