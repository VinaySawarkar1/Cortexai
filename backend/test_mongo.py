import asyncio
import motor.motor_asyncio

async def test_mongo():
    try:
        client = motor.motor_asyncio.AsyncIOMotorClient('mongodb+srv://vinay:password@cluster0.ldhk4dc.mongodb.net/')
        await client.admin.command('ping')
        print("✅ MongoDB connection successful!")
        
        db = client['cortex_ai']
        products = db.products
        count = await products.count_documents({})
        print(f"✅ Products collection has {count} documents")
        
        await client.close()
    except Exception as e:
        print(f"❌ MongoDB error: {e}")

if __name__ == "__main__":
    asyncio.run(test_mongo())
