from pydantic import BaseModel


class TelemetryInput(BaseModel):
    altitude: float
    velocity: float
    fuel: float
    temperature: float
    battery: float