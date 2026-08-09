import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IMenuItem {
  name: string;
  price: number;
  desc?: string;
}

export interface ISubcategory {
  name: string;
  icon: string;
  items: IMenuItem[];
}

export interface ICategory extends Document {
  id: string; // The text id used previously like "beverages"
  name: string;
  subcategories: ISubcategory[];
}

const MenuItemSchema = new Schema<IMenuItem>({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  desc: { type: String, required: false },
});

const SubcategorySchema = new Schema<ISubcategory>({
  name: { type: String, required: true },
  icon: { type: String, required: true },
  items: [MenuItemSchema],
});

const CategorySchema = new Schema<ICategory>({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  subcategories: [SubcategorySchema],
});

// Avoid OverwriteModelError in Next.js development
export const Category: Model<ICategory> = mongoose.models.Category || mongoose.model<ICategory>('Category', CategorySchema);
