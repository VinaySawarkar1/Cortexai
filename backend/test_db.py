import asyncio
import motor.motor_asyncio
from datetime import datetime

async def test_db():
    try:
        # Test MongoDB connection
        client = motor.motor_asyncio.AsyncIOMotorClient('mongodb+srv://vinay:password@cluster0.ldhk4dc.mongodb.net/')
        db = client['cortex_ai']
        
        # Test connection
        await client.admin.command('ping')
        print("✅ MongoDB connection successful!")
        
        # Test products collection
        products = db.products
        count = await products.count_documents({})
        print(f"✅ Products collection has {count} documents")
        
        # List all products
        cursor = products.find({})
        async for product in cursor:
            print(f"Product: {product.get('title', 'No title')} (ID: {product.get('id', 'No ID')})")
        
        await client.close()
        
    except Exception as e:
        print(f"❌ Database error: {e}")

if __name__ == "__main__":
    asyncio.run(test_db())
