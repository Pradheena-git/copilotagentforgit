import { db } from "../db/client";

export async function getUser(req, res) {
  const user = await db.query("SELECT * FROM users WHERE id = $1", [req.params.id]);
  if (!user) return res.status(404).json({ error: "not found" });
  res.json(user);
}
