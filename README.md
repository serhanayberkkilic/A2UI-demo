# Velocity - A2UI Demo Intranet Platform

AI destekli widget oluşturma özelliğine sahip intranet platformu. A2UI protokolünü kullanarak LLM sorgularından dinamik widget'lar oluşturur.

## 🚀 Hızlı Başlangıç

### 1. Backend Kurulumu

```bash
cd backend

# Virtual environment oluştur (opsiyonel)
python -m venv venv
venv\Scripts\activate  # Windows

# Bağımlılıkları yükle
pip install -r requirements.txt

# .env dosyasını düzenle - API key ekle
# AZURE_OPENAI_API_KEY=your_key
# AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com/
# AZURE_OPENAI_DEPLOYMENT_NAME=gpt-4

# Sunucuyu başlat
uvicorn main:app --reload --port 8000
```

### 2. Frontend Kurulumu

```bash
cd frontend

# Bağımlılıkları yükle
npm install

# Dev sunucusunu başlat
npm run dev
```

### 3. Tarayıcıda Aç

http://localhost:5173

## 🎯 Örnek Kullanım

Chat kutusuna şunları yazın:

| Komut | Widget |
|-------|--------|
| "Ali'nin doğum günü ne zaman?" | 🎂 Doğum günü kartı |
| "Yarın saat 10'da toplantı var" | 📅 Etkinlik kartı |
| "Duyuru: Yeni ofis açılıyor" | 📢 Duyuru kartı |
| "Raporu yarına hazırla görevi" | ✅ Görev kartı |
| "Ahmet kim?" | 👤 Çalışan profili |

## 🏗 Teknoloji

- **Backend**: FastAPI + LangChain + Azure OpenAI
- **Frontend**: Lit Web Components + Vite
- **Protokol**: A2UI v0.8 (Google)

## 📁 Yapı

```
A2UI-demo/
├── backend/
│   ├── main.py              # FastAPI app
│   ├── .env                 # API keys
│   ├── models.py            # Pydantic models
│   └── services/
│       ├── llm_service.py   # Azure OpenAI
│       └── a2ui_generator.py # Widget generator
│
└── frontend/
    ├── index.html
    └── src/
        ├── main.js
        ├── styles.css
        └── components/
            ├── velocity-app.js
            ├── chat-input.js
            └── a2ui-surface.js
```

## 🔧 Ortam Değişkenleri

Backend `.env` dosyasını düzenleyin:

```env
AZURE_OPENAI_API_KEY=your_api_key_here
AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com/
AZURE_OPENAI_DEPLOYMENT_NAME=gpt-4
AZURE_OPENAI_API_VERSION=2024-02-15-preview
```
