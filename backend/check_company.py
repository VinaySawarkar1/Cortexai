import asyncio
from database import company_settings_collection

async def check_company_settings():
    result = await company_settings_collection.find_one({})
    print(f'Company settings found: {result is not None}')
    if result:
        print(f'Company name: {result.get("company_name", "N/A")}')
    else:
        print('No company settings found - this is the issue!')

asyncio.run(check_company_settings())
