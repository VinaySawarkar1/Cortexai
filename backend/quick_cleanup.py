import asyncio
from database import team_members_collection

async def cleanup():
    result = await team_members_collection.delete_many({"name": "CRUD Test Member"})
    print(f"Deleted {result.deleted_count} test team members")

asyncio.run(cleanup())
