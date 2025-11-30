// pages/api/products/index.js
export default function handler(req, res) {
  const products = [
    {
      id: 1,
      name: "Sample Product",
      description: "Premium design piece",
      price: 1999,
      image: "/images/sample.png",
      category: ["Women", "Clothing"],
      createdAt: new Date().toISOString(),
    },
  ];
  res.status(200).json(products);
}
