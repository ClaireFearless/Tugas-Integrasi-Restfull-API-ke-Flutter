import { NextRequest, NextResponse } from 'next/server';

// CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

// Data global (shared)
if (!global.products) {
  global.products = [
    { id: 1, name: 'Laptop', price: 15000000, stock: 10 },
    { id: 2, name: 'Mouse', price: 150000, stock: 50 },
  ];
}

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

export async function GET() {
  return NextResponse.json({
    success: true,
    data: global.products
  }, { headers: corsHeaders });
}

export async function POST(request: NextRequest) {
  const { name, price, stock } = await request.json();
  
  const newProduct = {
    id: global.products.length > 0 ? Math.max(...global.products.map(p => p.id)) + 1 : 1,
    name,
    price,
    stock
  };
  
  global.products.push(newProduct);
  
  return NextResponse.json({
    success: true,
    data: newProduct
  }, { headers: corsHeaders });
}