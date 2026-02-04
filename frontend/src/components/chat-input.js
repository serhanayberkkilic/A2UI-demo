import { LitElement, html, css } from 'lit';

/**
 * Chat Input Component - Light Blue Theme
 */
export class ChatInput extends LitElement {
    static styles = css`
        :host {
            display: block;
        }

        .input-wrapper {
            display: flex;
            align-items: center;
            gap: 12px;
            background: #f8fafc;
            border: 1px solid rgba(0, 120, 212, 0.15);
            border-radius: 28px;
            padding: 6px 6px 6px 22px;
            transition: all 0.2s ease;
        }

        .input-wrapper:focus-within {
            border-color: #0078d4;
            box-shadow: 0 0 0 3px rgba(0, 120, 212, 0.1);
            background: white;
        }

        input {
            flex: 1;
            background: transparent;
            border: none;
            outline: none;
            color: #1a1a2e;
            font-size: 14px;
            font-family: inherit;
            padding: 12px 0;
        }

        input::placeholder {
            color: #a0aec0;
        }

        button {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 46px;
            height: 46px;
            background: linear-gradient(135deg, #0078d4, #00a2e8);
            border: none;
            border-radius: 50%;
            color: white;
            font-size: 18px;
            cursor: pointer;
            transition: all 0.2s ease;
        }

        button:hover:not(:disabled) {
            transform: scale(1.05);
            box-shadow: 0 4px 14px rgba(0, 120, 212, 0.35);
        }

        button:disabled {
            opacity: 0.5;
            cursor: not-allowed;
        }

        .loading {
            animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
            to { transform: rotate(360deg); }
        }
    `;

    static properties = {
        disabled: { type: Boolean },
        value: { type: String }
    };

    constructor() {
        super();
        this.disabled = false;
        this.value = '';
    }

    render() {
        return html`
            <div class="input-wrapper">
                <input
                    type="text"
                    placeholder="Mesaj yazın..."
                    .value=${this.value}
                    ?disabled=${this.disabled}
                    @input=${this._onInput}
                    @keydown=${this._onKeyDown}
                />
                <button 
                    @click=${this._sendMessage}
                    ?disabled=${this.disabled || !this.value.trim()}
                >
                    ${this.disabled ? html`<span class="loading">⟳</span>` : '➤'}
                </button>
            </div>
        `;
    }

    _onInput(e) {
        this.value = e.target.value;
    }

    _onKeyDown(e) {
        if (e.key === 'Enter' && !e.shiftKey && this.value.trim()) {
            this._sendMessage();
        }
    }

    _sendMessage() {
        if (!this.value.trim() || this.disabled) return;

        this.dispatchEvent(new CustomEvent('send-message', {
            detail: { message: this.value.trim() },
            bubbles: true,
            composed: true
        }));

        this.value = '';
    }
}

customElements.define('chat-input', ChatInput);
