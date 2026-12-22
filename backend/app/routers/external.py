from fastapi import APIRouter, HTTPException
import httpx

router = APIRouter(prefix="/external", tags=["External APIs"])


@router.get("/pincode/{pincode}")
async def lookup_pincode(pincode: str):
    """Fetch city and state from the public India Post Pincode API."""
    if not pincode.isdigit() or len(pincode) != 6:
        raise HTTPException(status_code=400, detail="Pincode must be 6 digits.")

    url = f"https://api.postalpincode.in/pincode/{pincode}"
    try:
        async with httpx.AsyncClient(timeout=5.0) as client:
            res = await client.get(url)
            res.raise_for_status()
            data = res.json()
    except httpx.HTTPError:
        raise HTTPException(status_code=502, detail="Pincode service unavailable.")

    if not data or data[0].get("Status") != "Success" or not data[0].get("PostOffice"):
        raise HTTPException(status_code=404, detail="Pincode not found.")

    office = data[0]["PostOffice"][0]
    return {
        "pincode": pincode,
        "city": office.get("District", ""),
        "state": office.get("State", ""),
        "country": office.get("Country", "India"),
    }


@router.get("/rates")
async def get_currency_rates():
    """Fetch live INR exchange rates from Open Exchange Rate API."""
    url = "https://open.er-api.com/v6/latest/INR"
    try:
        async with httpx.AsyncClient(timeout=5.0) as client:
            res = await client.get(url)
            res.raise_for_status()
            data = res.json()
    except httpx.HTTPError:
        raise HTTPException(status_code=502, detail="Currency API unavailable.")

    rates = data.get("rates", {})
    return {
        "base": "INR",
        "rates": {
            "USD": rates.get("USD"),
            "EUR": rates.get("EUR"),
            "GBP": rates.get("GBP"),
        },
    }
