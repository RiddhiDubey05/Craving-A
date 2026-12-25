import os
from typing import Any

import httpx
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title='CravingAI Restaurant API')

allowed_origins = [origin.strip() for origin in os.getenv('FRONTEND_ORIGINS', 'http://localhost:3000,http://localhost:5173,https://craving-ai-amti.vercel.app').split(',') if origin.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=['GET'],
    allow_headers=['Content-Type'],
)


@app.get('/health')
async def health() -> dict[str, str]:
    return {'status': 'ok'}


@app.get('/api/restaurants')
async def restaurants(city: str = Query(min_length=2, max_length=80)) -> list[dict[str, Any]]:
    api_key = os.getenv('GOOGLE_PLACES_API_KEY')
    if not api_key:
        raise HTTPException(status_code=503, detail='Live restaurant ratings are not configured.')

    payload = {'textQuery': f'restaurants in {city}, India', 'languageCode': 'en'}
    headers = {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': api_key,
        'X-Goog-FieldMask': 'places.id,places.displayName,places.location,places.rating,places.userRatingCount,places.formattedAddress,places.googleMapsUri,places.primaryTypeDisplayName',
    }

    try:
        async with httpx.AsyncClient(timeout=12.0) as client:
            response = await client.post('https://places.googleapis.com/v1/places:searchText', headers=headers, json=payload)
            response.raise_for_status()
    except httpx.HTTPError as error:
        raise HTTPException(status_code=502, detail='Restaurant ratings provider is unavailable.') from error

    places = response.json().get('places', [])
    return [
        {
            'id': place.get('id'),
            'name': place.get('displayName', {}).get('text', 'Restaurant'),
            'rating': place.get('rating'),
            'reviewCount': place.get('userRatingCount'),
            'address': place.get('formattedAddress'),
            'mapsUrl': place.get('googleMapsUri'),
            'cuisine': place.get('primaryTypeDisplayName', {}).get('text', 'Restaurant'),
            'latitude': place.get('location', {}).get('latitude'),
            'longitude': place.get('location', {}).get('longitude'),
        }
        for place in places
        if place.get('location')
    ]
