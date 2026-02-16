// app/api/products/route.js

import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

// GET /api/products
// Liste tous les produits
export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: 'desc' }
    });
    
    return NextResponse.json({
      success: true,
      count: products.length,
      products
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}

// POST /api/products
// Créer un nouveau produit
export async function POST(request) {
  try {
    const body = await request.json();
    
    const product = await prisma.product.create({
      data: {
        name: body.name,
        price: parseFloat(body.price),
        description: body.description || null,
        inStock: body.inStock !== false
      }
    });
    
    return NextResponse.json({
      success: true,
      product
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}
