const { PrismaClient } = require('@prisma/client');
require('dotenv').config();
const prisma = new PrismaClient();

const products = [
    {
        title: "Royal Comfort Bed",
        price: 1299.00,
        description: "Transform your bedroom into a sanctuary with this luxurious king-size bed. Features a padded headboard and premium upholstery for ultimate comfort.",
        image: "/images/beds.jpg",
        category: "Bedroom"
    },
    {
        title: "Minimalist Lounge Chair",
        price: 249.00,
        description: "A perfect blend of style and comfort. This minimalist lounge chair features a sleek design that complements any modern living space.",
        image: "/images/chair.jpg",
        category: "Living Room"
    },
    {
        title: "Scandinavian Dining Chair",
        price: 149.00,
        description: "Crafted from high-quality wood, this dining chair offers both durability and elegance. The ergonomic design ensures comfortable seating.",
        image: "/images/chair1.jpg",
        category: "Dining"
    },
    {
        title: "Premium Chaise Longue",
        price: 599.00,
        description: "Relax in style with this elegant chaise longue. Upholstered in soft velvet fabric, it's the perfect addition to your reading nook or living room.",
        image: "/images/chaise longue.jpg",
        category: "Living Room"
    },
    {
        title: "Modern Dining Table Set",
        price: 899.00,
        description: "Gather your family and friends around this stunning dining table set. Includes a spacious table and matching chairs for a complete look.",
        image: "/images/dininng.jpg",
        category: "Dining"
    },
    {
        title: "Plush Fabric Sofa",
        price: 799.00,
        description: "Sink into comfort with this plush 3-seater sofa. The durable fabric and sturdy frame make it a long-lasting addition to your home.",
        image: "/images/sofa.jpg",
        category: "Living Room"
    }
];

async function main() {
    console.log('Start seeding ...');
    // Clear existing products to avoid duplicates
    await prisma.product.deleteMany({});

    for (const p of products) {
        const product = await prisma.product.create({
            data: p,
        });
        console.log(`Created product with id: ${product.id}`);
    }
    console.log('Seeding finished.');
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
