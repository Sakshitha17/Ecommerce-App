import dotenv from 'dotenv';
import { connectDB } from '../config/db.js';
import Product from '../models/Product.js';
import { products } from '../data/products.js';

dotenv.config();

const seedProducts = async () => {
  await connectDB();

  try {
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Sample products seeded successfully.');
    process.exit(0);
  } catch (error) {
    console.error(`Seeding failed: ${error.message}`);
    process.exit(1);
  }
};

seedProducts();
