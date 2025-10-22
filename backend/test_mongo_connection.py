import asyncio
from motor.motor_asyncio import AsyncIOMotorClient

async def test_mongo():
    try:
        mongo_url = 'mongodb+srv://vinay:password@cluster0.ldhk4dc.mongodb.net/'
        client = AsyncIOMotorClient(mongo_url)
        
        # Test connection
        await client.admin.command('ping')
        print("✅ MongoDB connection successful!")
        
        # Test database access
        db = client['cortex_ai']
        products = db.products
        
        # Count products
        count = await products.count_documents({})
        print(f"✅ Products count: {count}")
        
        # List products
        async for product in products.find({}):
            print(f"Product: {product.get('title', 'No title')}")
        
        client.close()
        
    except Exception as e:
        print(f"❌ MongoDB error: {e}")

if __name__ == "__main__":
    asyncio.run(test_mongo())
