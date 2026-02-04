from pydantic import BaseModel
from typing import Optional, List, Any, Dict
from enum import Enum


class WidgetType(str, Enum):
    BIRTHDAY = "birthday"
    ANNOUNCEMENT = "announcement"
    TASK = "task"
    EVENT = "event"
    EMPLOYEE = "employee"
    UNKNOWN = "unknown"


class ChatRequest(BaseModel):
    message: str
    session_id: Optional[str] = None


class WidgetIntent(BaseModel):
    widget_type: WidgetType
    data: Dict[str, Any]
    confidence: float = 1.0


class A2UIComponent(BaseModel):
    id: str
    component: Dict[str, Any]


class SurfaceUpdate(BaseModel):
    surfaceId: str = "main"
    components: List[A2UIComponent]


class DataModelContent(BaseModel):
    key: str
    valueMap: Optional[List[Dict[str, Any]]] = None
    valueString: Optional[str] = None
    valueInt: Optional[int] = None


class DataModelUpdate(BaseModel):
    surfaceId: str = "main"
    contents: List[DataModelContent]


class BeginRendering(BaseModel):
    surfaceId: str = "main"
    root: str
