
const products = [
  {
    id: 1,
    name: "Master Bed",
    category: "Beds",
    price: 120000,
    oldPrice: 140000,
    discount: 14,
    images: [
      "/images/decor3.png",
      "/images/decor.png",
      "/images/decor2.png"
    ],
    description: "A beautifully crafted master bed featuring a sturdy wooden frame, elegant finishing, and a comfortable design that brings sophistication to your bedroom."
  },
  {
    id: 2,
    name: "Luxury Sofa Set",
    category: "Sofas",
    price: 185000,
    oldPrice: 210000,
    discount: 12,
    images: [
      "/images/decor.png",
      "/images/decor2.png",
      "/images/decor4.png"
    ],
    description: "An elegant sofa set designed with premium upholstery, plush cushioning, and a timeless silhouette for comfortable family gatherings."
  },
  {
    id: 3,
    name: "Modern Dining Table",
    category: "Dining",
    price: 95000,
    oldPrice: null,
    discount: 0,
    images: [
      "/images/decor2.png",
      "/images/decor3.png",
      "/images/decor.png"
    ],
    description: "A contemporary dining table with a solid and durable structure, perfect for bringing family and friends together over everyday meals."
  },
  {
    id: 4,
    name: "Arco Floor Lamp",
    category: "Accessories",
    price: 45000,
    oldPrice: 52000,
    discount: 13,
    images: [
      "/images/decor4.png",
      "/images/decor.png",
      "/images/decor2.png"
    ],
    description: "A stylish floor lamp with a graceful curved design that adds ambient lighting and a refined touch to modern interiors."
  },
  {
    id: 5,
    name: "Wooden Wardrobe",
    category: "Accessories",
    price: 78000,
    oldPrice: null,
    discount: 0,
    images: [
      "/images/decor.png",
      "/images/decor3.png",
      "/images/decor4.png"
    ],
    description: "A spacious wooden wardrobe featuring practical storage compartments, a durable finish, and an elegant design for organized living."
  },
  {
    id: 6,
    name: "Accent Lounge Chair",
    category: "Sofas",
    price: 42000,
    oldPrice: 48000,
    discount: 13,
    images: [
      "/images/decor3.png",
      "/images/decor2.png",
      "/images/decor.png"
    ],
    description: "A contemporary accent chair with soft upholstery and ergonomic support, ideal for creating a cozy reading or relaxation corner."
  },
  {
    id: 7,
    name: "Bedside Table",
    category: "Accessories",
    price: 18500,
    oldPrice: null,
    discount: 0,
    images: [
      "/images/decor2.png",
      "/images/decor4.png",
      "/images/decor3.png"
    ],
    description: "A compact bedside table with a clean finish and convenient drawer storage, keeping your nighttime essentials within easy reach."
  },
  {
    id: 8,
    name: "Executive Office Desk",
    category: "Accessories",
    price: 65000,
    oldPrice: 75000,
    discount: 13,
    images: [
      "/images/decor4.png",
      "/images/decor3.png",
      "/images/decor.png"
    ],
    description: "A premium executive desk with a spacious work surface and functional storage, designed to make your workspace productive and professional."
  },
  {
    id: 9,
    name: "Bookshelf",
    category: "Accessories",
    price: 32000,
    oldPrice: null,
    discount: 0,
    images: [
      "/images/decor3.png",
      "/images/decor.png",
      "/images/decor4.png"
    ],
    description: "A versatile bookshelf with multiple spacious shelves, offering an attractive way to organize books, decorative pieces, and everyday essentials."
  },
  {
    id: 10,
    name: "Coffee Table",
    category: "Accessories",
    price: 28000,
    oldPrice: 35000,
    discount: 20,
    images: [
      "/images/decor.png",
      "/images/decor4.png",
      "/images/decor2.png"
    ],
    description: "A modern coffee table featuring a balanced design and quality construction, making it a functional centerpiece for your living room."
  },
  {
    id: 11,
    name: "King Size Bed",
    category: "Beds",
    price: 155000,
    oldPrice: null,
    discount: 0,
    images: [
      "/images/decor2.png",
      "/images/decor3.png",
      "/images/decor.png"
    ],
    description: "A spacious king-size bed with a strong frame and sophisticated detailing, created to provide lasting comfort and a luxurious bedroom appearance."
  },
  {
    id: 12,
    name: "TV Media Console",
    category: "Accessories",
    price: 54000,
    oldPrice: 60000,
    discount: 10,
    images: [
      "/images/decor4.png",
      "/images/decor2.png",
      "/images/decor3.png"
    ],
    description: "A sleek media console with generous storage space and a contemporary finish, designed to keep your entertainment area neat and stylish."
  },
  {
    id: 13,
    name: "Wooden Dining Chair",
    category: "Dining",
    price: 14500,
    oldPrice: null,
    discount: 0,
    images: [
      "/images/decor.png",
      "/images/decor3.png",
      "/images/decor4.png"
    ],
    description: "A beautifully finished wooden dining chair with a comfortable seat and sturdy construction, suitable for everyday dining."
  },
  {
    id: 14,
    name: "Three Door Cabinet",
    category: "Accessories",
    price: 68000,
    oldPrice: 78000,
    discount: 13,
    images: [
      "/images/decor3.png",
      "/images/decor4.png",
      "/images/decor2.png"
    ],
    description: "A spacious three-door cabinet offering practical storage and an elegant exterior that complements both modern and traditional interiors."
  },
  {
    id: 15,
    name: "Minimalist Study Table",
    category: "Accessories",
    price: 38500,
    oldPrice: null,
    discount: 0,
    images: [
      "/images/decor4.png",
      "/images/decor.png",
      "/images/decor3.png"
    ],
    description: "A minimalist study table with a spacious top and durable frame, providing a comfortable and organized environment for work and study."
  },
  {
    id: 16,
    name: "Luxury Recliner",
    category: "Sofas",
    price: 89000,
    oldPrice: 105000,
    discount: 15,
    images: [
      "/images/decor2.png",
      "/images/decor.png",
      "/images/decor4.png"
    ],
    description: "A luxurious recliner featuring generously padded seating and supportive cushioning, perfect for unwinding after a long day."
  },
  {
    id: 17,
    name: "Wooden Dressing Table",
    category: "Accessories",
    price: 48000,
    oldPrice: null,
    discount: 0,
    images: [
      "/images/decor4.png",
      "/images/decor3.png",
      "/images/decor.png"
    ],
    description: "An elegant dressing table with a spacious mirror and practical drawers, combining everyday convenience with sophisticated bedroom styling."
  },
  {
    id: 18,
    name: "Outdoor Garden Bench",
    category: "Accessories",
    price: 36000,
    oldPrice: 42000,
    discount: 14,
    images: [
      "/images/decor2.png",
      "/images/decor4.png",
      "/images/decor.png"
    ],
    description: "A durable outdoor bench with a comfortable seating design, ideal for patios, gardens, and peaceful outdoor relaxation."
  },
  {
    id: 19,
    name: "Luxury Ottoman",
    category: "Sofas",
    price: 22500,
    oldPrice: null,
    discount: 0,
    images: [
      "/images/decor3.png",
      "/images/decor2.png",
      "/images/decor4.png"
    ],
    description: "A versatile upholstered ottoman that works beautifully as extra seating, a footrest, or a stylish accent piece in your living space."
  },
  {
    id: 20,
    name: "Modern Shoe Rack",
    category: "Accessories",
    price: 19500,
    oldPrice: 24000,
    discount: 19,
    images: [
      "/images/decor.png",
      "/images/decor4.png",
      "/images/decor2.png"
    ],
    description: "A compact and practical shoe rack with multiple storage sections, designed to keep footwear organized while maintaining a tidy entrance."
  }
];

export default products;
