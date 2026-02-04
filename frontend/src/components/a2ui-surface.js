import { LitElement, html, css } from 'lit';

/**
 * A2UI Surface Component - Rich Components Support
 */
export class A2UISurface extends LitElement {
    static styles = css`
        :host {
            display: block;
            width: 100%;
            max-width: 400px;
        }

        .surface {
            display: flex;
            flex-direction: column;
            gap: 16px;
        }

        .card {
            background: white;
            border-radius: 16px;
            padding: 20px;
            box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
            animation: cardAppear 0.4s ease;
        }

        @keyframes cardAppear {
            from { opacity: 0; transform: translateY(15px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .column {
            display: flex;
            flex-direction: column;
        }
        .column.start { align-items: flex-start; }
        .column.center { align-items: center; }
        .column.end { align-items: flex-end; }
        .column.stretch { align-items: stretch; }
        .column.gap-none { gap: 0; }
        .column.gap-small { gap: 6px; }
        .column.gap-medium { gap: 12px; }
        .column.gap-large { gap: 20px; }

        .row {
            display: flex;
            flex-direction: row;
            flex-wrap: wrap;
        }
        .row.start { align-items: flex-start; justify-content: flex-start; }
        .row.center { align-items: center; }
        .row.end { align-items: flex-end; }
        .row.baseline { align-items: baseline; }
        .row.gap-none { gap: 0; }
        .row.gap-small { gap: 8px; }
        .row.gap-medium { gap: 12px; }
        .row.gap-large { gap: 20px; }
        .row.spaceBetween { justify-content: space-between; }
        .row.spaceAround { justify-content: space-around; }

        .text { margin: 0; color: #1a1a2e; }
        .text.h1 { font-size: 24px; font-weight: 700; color: #0078d4; }
        .text.h2 { font-size: 18px; font-weight: 600; color: #1a1a2e; }
        .text.h3 { font-size: 15px; font-weight: 500; color: #2d3748; }
        .text.body { font-size: 14px; color: #4a5568; line-height: 1.5; }
        .text.caption { font-size: 12px; color: #718096; }

        .image {
            border-radius: 8px;
            object-fit: cover;
        }
        .image.avatar {
            width: 80px;
            height: 80px;
            border-radius: 50%;
            border: 3px solid #0078d4;
        }
        .image.thumbnail {
            width: 100%;
            max-width: 200px;
            height: auto;
        }

        .icon {
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #0078d4;
            font-size: 20px;
        }

        .button {
            padding: 12px 24px;
            background: linear-gradient(135deg, #0078d4, #00a2e8);
            color: white;
            border: none;
            border-radius: 50px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            box-shadow: 0 4px 15px rgba(0, 120, 212, 0.3);
            display: inline-flex;
            align-items: center;
            gap: 8px;
        }
        .button:hover {
            transform: translateY(-3px) scale(1.02);
            box-shadow: 0 8px 25px rgba(0, 120, 212, 0.4);
        }
        .button:active {
            transform: translateY(-1px);
        }
        .button.secondary {
            background: white;
            color: #0078d4;
            border: 2px solid #0078d4;
            box-shadow: none;
        }
        .button.secondary:hover {
            background: rgba(0, 120, 212, 0.08);
            transform: translateY(-3px);
            box-shadow: 0 6px 20px rgba(0, 120, 212, 0.15);
        }

        .progress-bar {
            width: 100%;
            height: 8px;
            background: #e2e8f0;
            border-radius: 4px;
            overflow: hidden;
        }
        .progress-bar-fill {
            height: 100%;
            background: linear-gradient(90deg, #0078d4, #00a2e8);
            border-radius: 4px;
            transition: width 0.3s ease;
        }

        .divider {
            width: 100%;
            height: 1px;
            background: #e2e8f0;
            margin: 4px 0;
        }

        .loading {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 16px;
            padding: 40px;
            color: #718096;
        }
        .spinner {
            width: 36px;
            height: 36px;
            border: 3px solid rgba(0, 120, 212, 0.15);
            border-top-color: #0078d4;
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
    `;

    static properties = {
        components: { type: Object },
        dataModel: { type: Object },
        rootId: { type: String },
        isLoading: { type: Boolean }
    };

    constructor() {
        super();
        this.components = {};
        this.dataModel = {};
        this.rootId = null;
        this.isLoading = false;
    }

    // Icon map
    iconMap = {
        'phone': '📞',
        'mail': '✉️',
        'location_on': '📍',
        'calendar': '📅',
        'person': '👤',
        'check': '✅',
        'close': '❌',
        'business': '🏢',
        'flight': '✈️'
    };

    render() {
        if (this.isLoading) {
            return html`<div class="loading"><div class="spinner"></div><span>Yükleniyor...</span></div>`;
        }

        if (!this.rootId || !this.components[this.rootId]) {
            return html``;
        }

        return html`<div class="surface">${this._renderComponent(this.rootId)}</div>`;
    }

    _processA2UIMessage(message) {
        if (message.surfaceUpdate) {
            for (const comp of message.surfaceUpdate.components || []) {
                this.components[comp.id] = comp.component;
            }
        } else if (message.dataModelUpdate) {
            for (const content of message.dataModelUpdate.contents || []) {
                if (content.valueMap) {
                    for (const item of content.valueMap) {
                        const fullKey = content.key ? `${content.key}/${item.key}` : item.key;
                        this.dataModel[fullKey] = item.valueString ?? item.valueInt ?? item.valueBool;
                    }
                } else if (content.valueString !== undefined) {
                    this.dataModel[content.key] = content.valueString;
                } else if (content.valueInt !== undefined) {
                    this.dataModel[content.key] = content.valueInt;
                }
            }
        } else if (message.beginRendering) {
            this.rootId = message.beginRendering.root;
        }
        this.requestUpdate();
    }

    _resolveValue(boundValue) {
        if (!boundValue) return '';
        if (boundValue.literalString !== undefined) return boundValue.literalString;
        if (boundValue.path) {
            const path = boundValue.path.startsWith('/') ? boundValue.path.slice(1) : boundValue.path;
            return this.dataModel[path] ?? '';
        }
        return String(boundValue);
    }

    _renderComponent(id) {
        const def = this.components[id];
        if (!def) return html``;
        const type = Object.keys(def)[0];
        const props = def[type];

        switch (type) {
            case 'Card':
                return html`<div class="card">${props.child ? this._renderComponent(props.child) : ''}</div>`;

            case 'Column': {
                const gap = props.gap || 'medium';
                const align = props.alignment || 'start';
                return html`<div class="column ${align} gap-${gap}">${(props.children?.explicitList || []).map(id => this._renderComponent(id))}</div>`;
            }

            case 'Row': {
                const gap = props.gap || 'medium';
                const align = props.alignment || 'start';
                const dist = props.distribution || '';
                return html`<div class="row ${align} gap-${gap} ${dist}">${(props.children?.explicitList || []).map(id => this._renderComponent(id))}</div>`;
            }

            case 'Text':
                return html`<p class="text ${props.usageHint || 'body'}">${this._resolveValue(props.text)}</p>`;

            case 'Image': {
                const url = this._resolveValue(props.url);
                const alt = this._resolveValue(props.altText) || '';
                const hint = props.usageHint || '';
                return html`<img class="image ${hint}" src="${url}" alt="${alt}" />`;
            }

            case 'Icon': {
                const name = this._resolveValue(props.name);
                const icon = this.iconMap[name] || '⚫';
                return html`<span class="icon">${icon}</span>`;
            }

            case 'Button': {
                const child = props.child ? this._renderComponent(props.child) : '';
                return html`<button class="button" @click=${() => this._handleAction(props.action)}>${child}</button>`;
            }

            case 'ProgressBar': {
                const progress = this._resolveValue(props.progress) || 0;
                return html`<div class="progress-bar"><div class="progress-bar-fill" style="width: ${progress}%"></div></div>`;
            }

            case 'Divider':
                return html`<div class="divider"></div>`;

            default:
                return html``;
        }
    }

    _handleAction(action) {
        console.log('Button action:', action);

        // Get data from dataModel for dynamic URLs
        const email = this.dataModel['email'] || 'user@velocity.com';
        const phone = this.dataModel['phone'] || '+905321234567';
        const name = this.dataModel['name'] || 'Kullanıcı';

        // Action handlers
        const actions = {
            // Contact actions
            'call': () => window.open(`tel:${phone.replace(/\s/g, '')}`, '_blank'),
            'message': () => window.open(`mailto:${email}?subject=Merhaba ${name}`, '_blank'),
            'email': () => window.open(`mailto:${email}`, '_blank'),

            // Meeting/Calendar actions
            'join': () => window.open('https://teams.microsoft.com', '_blank'),
            'decline': () => alert('Toplantı reddedildi'),
            'schedule': () => window.open('https://outlook.office.com/calendar', '_blank'),

            // Task actions
            'viewDetails': () => window.open('https://tasks.office.com', '_blank'),
            'viewTasks': () => window.open('https://tasks.office.com', '_blank'),
            'complete': () => alert('Görev tamamlandı ✅'),
            'delete': () => alert('Görev silindi'),

            // Supplier actions
            'requestQuote': () => window.open(`mailto:supplier@example.com?subject=Teklif Talebi`, '_blank'),
            'callSupplier': () => window.open('tel:+902121234567', '_blank'),

            // General actions
            'share': () => {
                if (navigator.share) {
                    navigator.share({ title: 'Velocity', text: 'Paylaş' });
                } else {
                    alert('Paylaşım linki kopyalandı!');
                }
            },
            'openOutlook': () => window.open('https://outlook.office.com', '_blank'),
            'openTeams': () => window.open('https://teams.microsoft.com', '_blank'),
        };

        // Execute action or dispatch event
        if (actions[action]) {
            actions[action]();
        } else {
            this.dispatchEvent(new CustomEvent('a2ui-action', {
                detail: { action, dataModel: this.dataModel },
                bubbles: true,
                composed: true
            }));
        }
    }

    reset() {
        this.components = {};
        this.dataModel = {};
        this.rootId = null;
        this.requestUpdate();
    }
}

customElements.define('a2ui-surface', A2UISurface);
