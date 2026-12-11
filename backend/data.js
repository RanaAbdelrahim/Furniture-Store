// data.js - Member 6
// 12 products used by seed.js (member 1) to fill the database.
// Image files are in frontend/images/products/
module.exports = [
  // ---------- sofas ----------
  { name: 'Nordic 3-Seater Sofa', category: 'sofas', price: 18500, image: 'images/products/sofa-1.jpeg',
    description: 'Soft three-seater sofa with deep cushions, perfect for a family living room.',
    material: 'Linen fabric', color: 'Light grey', stock: 8, featured: true },
  { name: 'Velvet Corner Sofa', category: 'sofas', price: 27900, image: 'images/products/sofa-2.jpeg',
    description: 'L-shaped corner sofa in rich velvet with a solid wooden base.',
    material: 'Velvet', color: 'Emerald green', stock: 4, featured: true },
  { name: 'Compact Loveseat', category: 'sofas', price: 9800, image: 'images/products/sofa-3.jpeg',
    description: 'Small two-seater that fits apartments and reading corners.',
    material: 'Cotton blend', color: 'Beige', stock: 12, featured: false },

  // ---------- chairs ----------
  { name: 'Oak Dining Chair', category: 'chairs', price: 2200, image: 'images/products/chair-1.jpeg',
    description: 'Sturdy dining chair with a curved back and smooth oak finish.',
    material: 'Solid oak', color: 'Natural oak', stock: 30, featured: true },
  { name: 'Ergonomic Office Chair', category: 'chairs', price: 5400, image: 'images/products/chair-2.jpeg',
    description: 'Adjustable office chair with lumbar support and breathable mesh.',
    material: 'Mesh and steel', color: 'Black', stock: 15, featured: false },
  { name: 'Lounge Armchair', category: 'chairs', price: 7600, image: 'images/products/chair-3.jpeg',
    description: 'Wide armchair with a high back for relaxing and reading.',
    material: 'Leather', color: 'Brown', stock: 9, featured: false },

  // ---------- tables ----------
  { name: 'Round Coffee Table', category: 'tables', price: 3900, image: 'images/products/table-1.jpeg',
    description: 'Round coffee table with a marble top and thin metal legs.',
    material: 'Marble and metal', color: 'White and gold', stock: 14, featured: true },
  { name: 'Extendable Dining Table', category: 'tables', price: 14200, image: 'images/products/table-2.jpeg',
    description: 'Dining table that grows from 4 to 8 seats when you have guests.',
    material: 'Walnut wood', color: 'Dark walnut', stock: 5, featured: false },

  // ---------- beds ----------
  { name: 'Queen Upholstered Bed', category: 'beds', price: 16800, image: 'images/products/bed-1.jpeg',
    description: 'Queen size bed with a padded headboard and strong wooden frame.',
    material: 'Fabric and beech wood', color: 'Dusty blue', stock: 6, featured: true },
  { name: 'Minimal Single Bed', category: 'beds', price: 6500, image: 'images/products/bed-2.jpeg',
    description: 'Simple single bed with a clean frame, ideal for kids and guest rooms.',
    material: 'Pine wood', color: 'White', stock: 18, featured: false },

  // ---------- storage ----------
  { name: 'Five-Shelf Bookcase', category: 'storage', price: 4300, image: 'images/products/storage-1.jpeg',
    description: 'Tall open bookcase with five shelves for books and decoration.',
    material: 'Engineered wood', color: 'Walnut', stock: 20, featured: false },
  { name: 'Three-Door Wardrobe', category: 'storage', price: 12500, image: 'images/products/storage-2.jpeg',
    description: 'Spacious wardrobe with a mirror door, hanging rail and drawers.',
    material: 'MDF with veneer', color: 'Light oak', stock: 7, featured: true }
];
