import os
import json
import re
from typing import AsyncGenerator
from dotenv import load_dotenv
from langchain_openai import AzureChatOpenAI
from langchain_core.messages import HumanMessage, SystemMessage

from .a2ui_schema import A2UI_SCHEMA, A2UI_EXAMPLES

load_dotenv()


class LLMService:
    """
    LLM Service using Azure OpenAI for A2UI widget generation
    """
    
    def __init__(self):
        self.llm = AzureChatOpenAI(
            azure_endpoint=os.getenv("AZURE_OPENAI_ENDPOINT"),
            azure_deployment=os.getenv("AZURE_OPENAI_DEPLOYMENT_NAME"),
            api_version=os.getenv("AZURE_OPENAI_API_VERSION"),
            api_key=os.getenv("AZURE_OPENAI_API_KEY"),
            streaming=True
        )
        
        self.system_prompt = f"""Sen Velocity intranet asistanısın.

## ÖNEMLİ KURALLAR

### Widget ZORUNLU Olan Durumlar (Soru SORMA, hemen widget üret):
1. **Kişi/Çalışan sorguları** → Contact Card widget
   - Avatar, isim, unvan, telefon, email, konum, butonlar içermeli
   
2. **Toplantı/Takvim** → Meeting Card widget  
   - Yarın 10:00-12:00 gibi örnek bir zaman öner, soru sorma
   
3. **Görev/Task** → Task Card widget
   - Hemen görev kartı oluştur
   
4. **Tedarikçi** → Supplier List widget
   - 3 örnek tedarikçi listele

### Widget Gerekmeyenler:
- Sadece "merhaba", "selam" gibi selamlaşma

## MUTLAKA UYULMASI GEREKEN FORMAT

Widget gerekiyorsa (takip sorusu SORMA, direkt widget üret):
```
Kısa cevap

---A2UI---
[JSON array]
```

{A2UI_EXAMPLES}

{A2UI_SCHEMA}

ÖNEMLİ: Takip sorusu SORMA! Direkt örnek verilerle widget üret!"""
    
    async def generate_response(self, message: str) -> AsyncGenerator[dict, None]:
        """Generate response using Azure OpenAI."""
        try:
            messages = [
                SystemMessage(content=self.system_prompt),
                HumanMessage(content=message)
            ]
            
            full_response = ""
            async for chunk in self.llm.astream(messages):
                if chunk.content:
                    full_response += chunk.content
            
            # Check if response contains A2UI widget
            if "---A2UI---" in full_response:
                parts = full_response.split("---A2UI---", 1)
                text_part = parts[0].strip()
                a2ui_part = parts[1].strip() if len(parts) > 1 else ""
                
                # Yield text part first
                if text_part:
                    yield {"type": "text", "content": text_part}
                
                # Parse and yield A2UI messages
                yield {"type": "widget_start"}
                a2ui_messages = self._parse_a2ui_response(a2ui_part)
                for msg in a2ui_messages:
                    yield {"type": "a2ui", "content": json.dumps(msg, ensure_ascii=False)}
                yield {"type": "widget_end"}
            else:
                # Text-only response
                yield {"type": "text", "content": full_response.strip()}
                
        except Exception as e:
            yield {"type": "text", "content": f"Bir hata oluştu: {str(e)}"}
    
    def _parse_a2ui_response(self, response: str) -> list:
        """Parse A2UI JSON from response."""
        try:
            # Find JSON array in response
            json_match = re.search(r'\[[\s\S]*\]', response)
            if json_match:
                return json.loads(json_match.group())
        except json.JSONDecodeError:
            pass
        
        # Return fallback widget
        return [
            {"surfaceUpdate": {"surfaceId": "main", "components": [
                {"id": "card", "component": {"Card": {"child": "main", "style": "elevated"}}},
                {"id": "main", "component": {"Column": {"alignment": "center", "children": {"explicitList": ["icon", "text"]}}}},
                {"id": "icon", "component": {"Text": {"text": {"literalString": "⚠️"}, "usageHint": "display-large"}}},
                {"id": "text", "component": {"Text": {"text": {"literalString": "Widget oluşturulamadı"}, "usageHint": "body"}}}
            ]}},
            {"dataModelUpdate": {"surfaceId": "main", "contents": []}},
            {"beginRendering": {"surfaceId": "main", "root": "card"}}
        ]


llm_service = LLMService()
