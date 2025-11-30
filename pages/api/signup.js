import fs from "fs";
import path from "path";

export default function handler(req, res) {
  if (req.method !== "POST")
    return res.status(405).json({ error: "Method not allowed" });

  const { name, email, password } = req.body;

  const filePath = path.join(process.cwd(), "data", "users.json");
  const users = JSON.parse(fs.readFileSync(filePath, "utf8"));

  if (users.find((u) => u.email === email)) {
    return res.status(400).json({ error: "Email already exists" });
  }

  users.push({
    id: Date.now(),
    name,
    email,
    password,
    role: "user",
  });

  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

  return res.status(200).json({ success: true });
}
