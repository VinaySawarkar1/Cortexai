import asyncio
from database import team_members_collection, products_collection, testimonials_collection

async def cleanup_test_data():
    print("🧹 Cleaning up test data...")
    
    # Delete test team members
    team_result = await team_members_collection.delete_many({"name": "CRUD Test Member"})
    print(f"✅ Deleted {team_result.deleted_count} test team members")
    
    # Delete test products
    product_result = await products_collection.delete_many({"title": {"$regex": "CRUD Test"}})
    print(f"✅ Deleted {product_result.deleted_count} test products")
    
    # Delete test testimonials
    testimonial_result = await testimonials_collection.delete_many({"name": {"$regex": "CRUD Test"}})
    print(f"✅ Deleted {testimonial_result.deleted_count} test testimonials")
    
    print("🎉 Test data cleanup completed!")

if __name__ == "__main__":
    asyncio.run(cleanup_test_data())
