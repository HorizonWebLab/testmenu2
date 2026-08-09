import MenuClient from './MenuClient';
import dbConnect from '@/lib/mongodb';
import { Category } from '@/models/Menu';

export const revalidate = 3600; // Cache the page for 1 hour

export default async function Home() {
  await dbConnect();
  // Fetch data directly from DB to avoid internal API calls
  const categoriesDocs = await Category.find({}).lean();
  
  // Serialize the Mongoose documents so they can be safely passed to a Client Component
  const categories = JSON.parse(JSON.stringify(categoriesDocs));

  return <MenuClient initialCategories={categories} />;
}
