import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { Category } from '@/models/Menu';
import { z } from 'zod';

// Strict input validation schemas
const productSchema = z.object({
  categoryId: z.string().min(1),
  subcategoryName: z.string().min(1),
  name: z.string().min(1).max(200),
  price: z.number().min(0).max(100000), // Reasonable price limit
  desc: z.string().max(1000).optional().default(''),
});

const editSchema = productSchema.extend({
  itemId: z.string().min(1),
});

const deleteSchema = z.object({
  categoryId: z.string().min(1),
  subcategoryName: z.string().min(1),
  itemId: z.string().min(1),
});

// Add new product
export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();
    
    // Validate input and strip unknown fields (Mass Assignment protection)
    const validatedData = productSchema.safeParse(body);
    if (!validatedData.success) {
      return NextResponse.json({ error: 'Invalid input', details: validatedData.error.issues }, { status: 400 });
    }
    const { categoryId, subcategoryName, name, price, desc } = validatedData.data;

    // String() casting prevents NoSQL injection via object operators
    const category = await Category.findOne({ id: String(categoryId) });
    if (!category) return NextResponse.json({ error: 'Category not found' }, { status: 404 });

    const subcategory = category.subcategories.find((sub: any) => sub.name === String(subcategoryName));
    if (!subcategory) return NextResponse.json({ error: 'Subcategory not found' }, { status: 404 });

    subcategory.items.push({ name: String(name), price: Number(price), desc: String(desc) });
    await category.save();

    return NextResponse.json({ success: true, category }, { status: 201 });
  } catch (error) {
    console.error('Add product error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// Edit product
export async function PUT(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();
    
    const validatedData = editSchema.safeParse(body);
    if (!validatedData.success) {
      return NextResponse.json({ error: 'Invalid input', details: validatedData.error.issues }, { status: 400 });
    }
    const { categoryId, subcategoryName, itemId, name, price, desc } = validatedData.data;

    const category = await Category.findOne({ id: String(categoryId) });
    if (!category) return NextResponse.json({ error: 'Category not found' }, { status: 404 });

    const subcategory = category.subcategories.find((sub: any) => sub.name === String(subcategoryName));
    if (!subcategory) return NextResponse.json({ error: 'Subcategory not found' }, { status: 404 });

    const item = subcategory.items.find((item: any) => item._id.toString() === String(itemId));
    if (!item) return NextResponse.json({ error: 'Item not found' }, { status: 404 });

    item.name = String(name);
    item.price = Number(price);
    item.desc = String(desc);

    await category.save();

    return NextResponse.json({ success: true, category }, { status: 200 });
  } catch (error) {
    console.error('Edit product error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// Delete product
export async function DELETE(req: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    
    const queryParams = {
      categoryId: searchParams.get('categoryId'),
      subcategoryName: searchParams.get('subcategoryName'),
      itemId: searchParams.get('itemId')
    };

    const validatedData = deleteSchema.safeParse(queryParams);
    if (!validatedData.success) {
      return NextResponse.json({ error: 'Missing or invalid parameters' }, { status: 400 });
    }
    const { categoryId, subcategoryName, itemId } = validatedData.data;

    const category = await Category.findOne({ id: String(categoryId) });
    if (!category) return NextResponse.json({ error: 'Category not found' }, { status: 404 });

    const subcategory = category.subcategories.find((sub: any) => sub.name === String(subcategoryName));
    if (!subcategory) return NextResponse.json({ error: 'Subcategory not found' }, { status: 404 });

    const itemIndex = subcategory.items.findIndex((item: any) => item._id.toString() === String(itemId));
    if (itemIndex > -1) {
      subcategory.items.splice(itemIndex, 1);
    } else {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }

    await category.save();

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Delete product error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
