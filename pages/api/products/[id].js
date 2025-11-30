import fs from "fs";
import path from "path";

export default function handler(req, res) {
  const { id } = req.query;

  const filePath = path.join(process.cwd(), "data", "products.json");
  let products = JSON.parse(fs.readFileSync(filePath, "utf8"));

  if (req.method === "DELETE") {
    const updated = products.filter((p) => p.id != id);
    fs.writeFileSync(filePath, JSON.stringify(updated, null, 2));
    return res.status(200).json({ success: true });
  }

  res.status(405).json({ error: "Method not allowed" });
}
