from datetime import datetime
from zoneinfo import ZoneInfo

import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="SPD API", version="0.1.0")
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:5173"], allow_methods=["GET"], allow_headers=["*"])

@app.get("/api/weather")
async def weather():
    params = {"latitude": -6.2088, "longitude": 106.8456, "current": "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m", "timezone": "Asia/Jakarta"}
    try:
        async with httpx.AsyncClient(timeout=8) as client:
            response = await client.get("https://api.open-meteo.com/v1/forecast", params=params)
            response.raise_for_status()
            current = response.json()["current"]
            return {**current, "updated_at": datetime.now(ZoneInfo("Asia/Jakarta")).isoformat()}
    except (httpx.HTTPError, KeyError) as error:
        raise HTTPException(status_code=502, detail="Weather provider unavailable") from error
