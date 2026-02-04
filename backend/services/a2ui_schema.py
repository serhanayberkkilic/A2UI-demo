"""
A2UI JSON Schema with Rich Components
Supports: Card, Column, Row, Text, Image, Icon, Button, ProgressBar, Divider
"""

A2UI_SCHEMA = """
{
  "components": {
    "Card": {"child": "string"},
    "Column": {"children": {"explicitList": [...]}, "gap": "none|small|medium|large", "alignment": "start|center|end|stretch"},
    "Row": {"children": {"explicitList": [...]}, "gap": "none|small|medium|large", "alignment": "start|center|end|baseline", "distribution": "start|center|end|spaceBetween|spaceAround"},
    "Text": {"text": {"literalString": "..."} or {"path": "/..."}, "usageHint": "h1|h2|h3|body|caption"},
    "Image": {"url": {"path": "/..."}, "altText": {"path": "/..."}, "fit": "cover|contain", "usageHint": "avatar|thumbnail"},
    "Icon": {"name": {"literalString": "phone|mail|location_on|calendar|person|check|close|..."}},
    "Button": {"child": "string", "action": "string"},
    "ProgressBar": {"progress": {"path": "/..."}},
    "Divider": {}
  }
}
"""

A2UI_EXAMPLES = """
## Widget Tasarım Kuralları:
1. Zengin layout kullan (Row, Column kombinasyonları)
2. gap ve alignment özelliklerini kullan
3. Icon ve Image ekle
4. Button ile interaktif yap
5. ProgressBar ile ilerleme göster
6. Divider ile bölümleri ayır

### Örnek 1: Kişi Kartı (Contact Card)
Kullanıcı: "Ali Yılmaz'ın bilgileri"
```json
[
  {"surfaceUpdate": {"surfaceId": "main", "components": [
    {"id": "card", "component": {"Card": {"child": "main-column"}}},
    {"id": "main-column", "component": {"Column": {"children": {"explicitList": ["avatar", "name", "title", "divider", "contact-info", "actions"]}, "gap": "medium", "alignment": "center"}}},
    {"id": "avatar", "component": {"Image": {"url": {"path": "/avatar"}, "altText": {"path": "/name"}, "fit": "cover", "usageHint": "avatar"}}},
    {"id": "name", "component": {"Text": {"text": {"path": "/name"}, "usageHint": "h2"}}},
    {"id": "title", "component": {"Text": {"text": {"path": "/title"}, "usageHint": "body"}}},
    {"id": "divider", "component": {"Divider": {}}},
    {"id": "contact-info", "component": {"Column": {"children": {"explicitList": ["phone-row", "email-row", "location-row"]}, "gap": "small"}}},
    {"id": "phone-row", "component": {"Row": {"children": {"explicitList": ["phone-icon", "phone-text"]}, "gap": "small", "alignment": "center"}}},
    {"id": "phone-icon", "component": {"Icon": {"name": {"literalString": "phone"}}}},
    {"id": "phone-text", "component": {"Text": {"text": {"path": "/phone"}, "usageHint": "body"}}},
    {"id": "email-row", "component": {"Row": {"children": {"explicitList": ["email-icon", "email-text"]}, "gap": "small", "alignment": "center"}}},
    {"id": "email-icon", "component": {"Icon": {"name": {"literalString": "mail"}}}},
    {"id": "email-text", "component": {"Text": {"text": {"path": "/email"}, "usageHint": "body"}}},
    {"id": "location-row", "component": {"Row": {"children": {"explicitList": ["loc-icon", "loc-text"]}, "gap": "small", "alignment": "center"}}},
    {"id": "loc-icon", "component": {"Icon": {"name": {"literalString": "location_on"}}}},
    {"id": "loc-text", "component": {"Text": {"text": {"path": "/location"}, "usageHint": "body"}}},
    {"id": "actions", "component": {"Row": {"children": {"explicitList": ["call-btn", "msg-btn"]}, "gap": "small"}}},
    {"id": "call-btn-text", "component": {"Text": {"text": {"literalString": "Ara"}}}},
    {"id": "call-btn", "component": {"Button": {"child": "call-btn-text", "action": "call"}}},
    {"id": "msg-btn-text", "component": {"Text": {"text": {"literalString": "Mesaj"}}}},
    {"id": "msg-btn", "component": {"Button": {"child": "msg-btn-text", "action": "message"}}}
  ]}},
  {"dataModelUpdate": {"surfaceId": "main", "contents": [
    {"key": "avatar", "valueString": "https://ui-avatars.com/api/?name=Ali+Yilmaz&background=0078d4&color=fff"},
    {"key": "name", "valueString": "Ali Yılmaz"},
    {"key": "title", "valueString": "Yazılım Müdürü"},
    {"key": "phone", "valueString": "+90 532 123 4567"},
    {"key": "email", "valueString": "ali.yilmaz@velocity.com"},
    {"key": "location", "valueString": "İstanbul, Türkiye"}
  ]}},
  {"beginRendering": {"surfaceId": "main", "root": "card"}}
]
```

### Örnek 2: Toplantı Kartı
Kullanıcı: "Yarınki toplantılar"
```json
[
  {"surfaceUpdate": {"surfaceId": "main", "components": [
    {"id": "card", "component": {"Card": {"child": "main-column"}}},
    {"id": "main-column", "component": {"Column": {"children": {"explicitList": ["header", "divider", "times-row", "attendees", "actions"]}, "gap": "medium", "alignment": "stretch"}}},
    {"id": "header", "component": {"Row": {"children": {"explicitList": ["cal-icon", "header-text"]}, "gap": "small", "alignment": "center"}}},
    {"id": "cal-icon", "component": {"Icon": {"name": {"literalString": "calendar"}}}},
    {"id": "header-text", "component": {"Column": {"children": {"explicitList": ["meeting-title", "meeting-date"]}, "gap": "none"}}},
    {"id": "meeting-title", "component": {"Text": {"text": {"path": "/title"}, "usageHint": "h3"}}},
    {"id": "meeting-date", "component": {"Text": {"text": {"path": "/date"}, "usageHint": "caption"}}},
    {"id": "divider", "component": {"Divider": {}}},
    {"id": "times-row", "component": {"Row": {"children": {"explicitList": ["start-time", "arrow", "end-time"]}, "gap": "small", "alignment": "center", "distribution": "center"}}},
    {"id": "start-time", "component": {"Text": {"text": {"path": "/startTime"}, "usageHint": "h2"}}},
    {"id": "arrow", "component": {"Text": {"text": {"literalString": "→"}, "usageHint": "h2"}}},
    {"id": "end-time", "component": {"Text": {"text": {"path": "/endTime"}, "usageHint": "h2"}}},
    {"id": "attendees", "component": {"Row": {"children": {"explicitList": ["attendee-icon", "attendee-text"]}, "gap": "small", "alignment": "center"}}},
    {"id": "attendee-icon", "component": {"Icon": {"name": {"literalString": "person"}}}},
    {"id": "attendee-text", "component": {"Text": {"text": {"path": "/attendees"}, "usageHint": "body"}}},
    {"id": "actions", "component": {"Row": {"children": {"explicitList": ["join-btn", "decline-btn"]}, "gap": "small"}}},
    {"id": "join-btn-text", "component": {"Text": {"text": {"literalString": "Katıl"}}}},
    {"id": "join-btn", "component": {"Button": {"child": "join-btn-text", "action": "join"}}},
    {"id": "decline-btn-text", "component": {"Text": {"text": {"literalString": "Reddet"}}}},
    {"id": "decline-btn", "component": {"Button": {"child": "decline-btn-text", "action": "decline"}}}
  ]}},
  {"dataModelUpdate": {"surfaceId": "main", "contents": [
    {"key": "title", "valueString": "Sprint Planlama"},
    {"key": "date", "valueString": "5 Şubat 2024, Pazartesi"},
    {"key": "startTime", "valueString": "10:00"},
    {"key": "endTime", "valueString": "12:00"},
    {"key": "attendees", "valueString": "8 katılımcı"}
  ]}},
  {"beginRendering": {"surfaceId": "main", "root": "card"}}
]
```

### Örnek 3: Görev İlerleme Kartı
Kullanıcı: "Proje durumu"
```json
[
  {"surfaceUpdate": {"surfaceId": "main", "components": [
    {"id": "card", "component": {"Card": {"child": "main-column"}}},
    {"id": "main-column", "component": {"Column": {"children": {"explicitList": ["header", "desc", "progress", "progress-label", "divider", "tasks", "actions"]}, "gap": "medium", "alignment": "stretch"}}},
    {"id": "header", "component": {"Row": {"children": {"explicitList": ["check-icon", "title"]}, "gap": "small", "alignment": "center"}}},
    {"id": "check-icon", "component": {"Icon": {"name": {"literalString": "check"}}}},
    {"id": "title", "component": {"Text": {"text": {"path": "/title"}, "usageHint": "h2"}}},
    {"id": "desc", "component": {"Text": {"text": {"path": "/description"}, "usageHint": "body"}}},
    {"id": "progress", "component": {"ProgressBar": {"progress": {"path": "/progress"}}}},
    {"id": "progress-label", "component": {"Text": {"text": {"path": "/progressLabel"}, "usageHint": "caption"}}},
    {"id": "divider", "component": {"Divider": {}}},
    {"id": "tasks", "component": {"Column": {"children": {"explicitList": ["task1", "task2", "task3"]}, "gap": "small"}}},
    {"id": "task1", "component": {"Text": {"text": {"path": "/tasks/0"}, "usageHint": "body"}}},
    {"id": "task2", "component": {"Text": {"text": {"path": "/tasks/1"}, "usageHint": "body"}}},
    {"id": "task3", "component": {"Text": {"text": {"path": "/tasks/2"}, "usageHint": "body"}}},
    {"id": "actions", "component": {"Row": {"children": {"explicitList": ["view-btn"]}, "gap": "small"}}},
    {"id": "view-btn-text", "component": {"Text": {"text": {"literalString": "Detayları Gör"}}}},
    {"id": "view-btn", "component": {"Button": {"child": "view-btn-text", "action": "viewDetails"}}}
  ]}},
  {"dataModelUpdate": {"surfaceId": "main", "contents": [
    {"key": "title", "valueString": "Q4 Rapor"},
    {"key": "description", "valueString": "Performans raporunu tamamla"},
    {"key": "progress", "valueInt": 65},
    {"key": "progressLabel", "valueString": "65% tamamlandı"},
    {"key": "tasks", "valueMap": [
      {"key": "0", "valueString": "✅ Veri toplandı"},
      {"key": "1", "valueString": "✅ Analiz yapıldı"},
      {"key": "2", "valueString": "⏳ Rapor yazılıyor"}
    ]}
  ]}},
  {"beginRendering": {"surfaceId": "main", "root": "card"}}
]
```

### Örnek 4: Tedarikçi Listesi
Kullanıcı: "Laptop tedarikçileri"
```json
[
  {"surfaceUpdate": {"surfaceId": "main", "components": [
    {"id": "card", "component": {"Card": {"child": "main-column"}}},
    {"id": "main-column", "component": {"Column": {"children": {"explicitList": ["header", "divider", "supplier1", "supplier2", "supplier3", "rec"]}, "gap": "medium", "alignment": "stretch"}}},
    {"id": "header", "component": {"Row": {"children": {"explicitList": ["header-icon", "header-text"]}, "gap": "small", "alignment": "center"}}},
    {"id": "header-icon", "component": {"Icon": {"name": {"literalString": "business"}}}},
    {"id": "header-text", "component": {"Text": {"text": {"literalString": "Tedarikçiler"}, "usageHint": "h2"}}},
    {"id": "divider", "component": {"Divider": {}}},
    {"id": "supplier1", "component": {"Row": {"children": {"explicitList": ["s1-name", "s1-rating"]}, "distribution": "spaceBetween", "alignment": "center"}}},
    {"id": "s1-name", "component": {"Text": {"text": {"path": "/suppliers/0/name"}, "usageHint": "body"}}},
    {"id": "s1-rating", "component": {"Text": {"text": {"path": "/suppliers/0/rating"}, "usageHint": "caption"}}},
    {"id": "supplier2", "component": {"Row": {"children": {"explicitList": ["s2-name", "s2-rating"]}, "distribution": "spaceBetween", "alignment": "center"}}},
    {"id": "s2-name", "component": {"Text": {"text": {"path": "/suppliers/1/name"}, "usageHint": "body"}}},
    {"id": "s2-rating", "component": {"Text": {"text": {"path": "/suppliers/1/rating"}, "usageHint": "caption"}}},
    {"id": "supplier3", "component": {"Row": {"children": {"explicitList": ["s3-name", "s3-rating"]}, "distribution": "spaceBetween", "alignment": "center"}}},
    {"id": "s3-name", "component": {"Text": {"text": {"path": "/suppliers/2/name"}, "usageHint": "body"}}},
    {"id": "s3-rating", "component": {"Text": {"text": {"path": "/suppliers/2/rating"}, "usageHint": "caption"}}},
    {"id": "rec", "component": {"Text": {"text": {"path": "/recommendation"}, "usageHint": "h3"}}}
  ]}},
  {"dataModelUpdate": {"surfaceId": "main", "contents": [
    {"key": "suppliers", "valueMap": [
      {"key": "0/name", "valueString": "ABC Tech"},
      {"key": "0/rating", "valueString": "⭐ 4.9 • 2 gün"},
      {"key": "1/name", "valueString": "XYZ Elektronik"},
      {"key": "1/rating", "valueString": "⭐ 4.5 • 3 gün"},
      {"key": "2/name", "valueString": "Mega Bilişim"},
      {"key": "2/rating", "valueString": "⭐ 4.7 • 1 gün"}
    ]},
    {"key": "recommendation", "valueString": "💡 Öneri: ABC Tech"}
  ]}},
  {"beginRendering": {"surfaceId": "main", "root": "card"}}
]
```
"""
