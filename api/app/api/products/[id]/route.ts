import { NextRequest, NextResponse } from 'next/server';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

// Pastikan global products ada
if (!global.products) {
  global.products = [
    { id: 1, name: 'Laptop', price: 15000000, stock: 10 },
    { id: 2, name: 'Mouse', price: 150000, stock: 50 },
  ];
}

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

export async function GET(
  request: NextRequest,
  props: { params: Promise<{ id: string }> }
) {
  const params = await props.params;
  const id = parseInt(params.id);
  const product = global.products.find((p: any) => p.id === id);
  
  if (!product) {
    return NextResponse.json(
      { success: false, message: 'Product not found' },
      { status: 404, headers: corsHeaders }
    );
  }
  
  return NextResponse.json(
    { success: true, data: product },
    { headers: corsHeaders }
  );
}

export async function PUT(
  request: NextRequest,
  props: { params: Promise<{ id: string }> }
) {
  const params = await props.params;
  const id = parseInt(params.id);
  const { name, price, stock } = await request.json();
  
  const index = global.products.findIndex((p: any) => p.id === id);
  
  if (index === -1) {
    return NextResponse.json(
      { success: false, message: 'Product not found' },
      { status: 404, headers: corsHeaders }
    );
  }
  
  global.products[index] = { id, name, price, stock };
  
  return NextResponse.json(
    { success: true, data: global.products[index] },
    { headers: corsHeaders }
  );
}

export async function DELETE(
  request: NextRequest,
  props: { params: Promise<{ id: string }> }
) {
  const params = await props.params;
  const id = parseInt(params.id);
  const index = global.products.findIndex((p: any) => p.id === id);
  
  if (index === -1) {
    return NextResponse.json(
      { success: false, message: 'Product not found' },
      { status: 404, headers: corsHeaders }
    );
  }
  
  const deleted = global.products.splice(index, 1)[0];
  
  return NextResponse.json(
    { success: true, data: deleted },
    { headers: corsHeaders }
  );
}