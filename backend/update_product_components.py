#!/usr/bin/env python3
"""
Script to update all product components to use dynamic pricing from API
"""

import os
import re

def update_product_component(file_path):
    """Update a product component to fetch pricing from API"""
    
    # Read the file
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Check if it already has useState and useEffect
    if 'useState' in content and 'useEffect' in content:
        print(f"Skipping {file_path} - already updated")
        return
    
    # Check if it has hardcoded pricing
    if '₹' not in content:
        print(f"Skipping {file_path} - no hardcoded pricing")
        return
    
    # Find the product object
    product_match = re.search(r'const product = \{([^}]+)\}', content, re.DOTALL)
    if not product_match:
        print(f"Skipping {file_path} - no product object found")
        return
    
    # Extract product ID
    id_match = re.search(r"id:\s*['\"]([^'\"]+)['\"]", product_match.group(1))
    if not id_match:
        print(f"Skipping {file_path} - no product ID found")
        return
    
    product_id = id_match.group(1)
    
    # Update imports
    content = content.replace(
        "import React from 'react';",
        "import React, { useState, useEffect } from 'react';"
    )
    
    # Replace product object with state
    old_product = product_match.group(0)
    new_product = f"""const [product, setProduct] = useState({{
    id: '{product_id}',
    title: 'Product Title',
    description: 'Product Description',
    pricing: 'Starting at ₹0/month',
    features: ['Feature 1', 'Feature 2']
  }});
  const [loading, setLoading] = useState(true);

  useEffect(() => {{
    fetchProduct();
  }}, []);

  const fetchProduct = async () => {{
    try {{
      const response = await fetch('http://localhost:8000/api/products');
      if (response.ok) {{
        const products = await response.json();
        const foundProduct = products.find(p => p.id === '{product_id}');
        if (foundProduct) {{
          setProduct(foundProduct);
        }}
      }}
    }} catch (error) {{
      console.error('Error fetching product:', error);
    }} finally {{
      setLoading(false);
    }}
  }};"""
    
    content = content.replace(old_product, new_product)
    
    # Write back to file
    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(content)
    
    print(f"Updated {file_path}")

# Find all product components
components_dir = "frontend/src/components"
product_files = [
    "MailAutomationProduct.jsx",
    "HRManagementProduct.jsx", 
    "OperationManagementProduct.jsx",
    "WebDevelopmentProduct.jsx"
]

for filename in product_files:
    file_path = os.path.join(components_dir, filename)
    if os.path.exists(file_path):
        update_product_component(file_path)
    else:
        print(f"File not found: {file_path}")

print("Product component updates completed!")
