import express, { Request, Response } from "express";
import { randomBytes } from "node:crypto";
import path from "node:path";

interface Link {
  code: string;
  originalUrl: string;
  clicks: number;
  createdAt: string;
}

const app = express();
const links = new Map<string, Link>();
const port = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

app.get("/api/health", (_req: Request, res: Response) => {
  res.json({ status: "ok" });
});

app.post("/api/links", (req: Request, res: Response) => {
  const suppliedUrl: unknown = req.body?.url;
  if (typeof suppliedUrl !== "string" || suppliedUrl.trim().length === 0) {
    return res.status(400).json({ error: "Please provide a URL." });
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(suppliedUrl.trim());
  } catch {
    return res.status(400).json({ error: "Enter a valid URL including https:// or http://." });
  }
  if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
    return res.status(400).json({ error: "Only http and https URLs are supported." });
  }

  let code = randomBytes(4).toString("base64url");
  while (links.has(code)) code = randomBytes(4).toString("base64url");
  const link: Link = {
    code,
    originalUrl: parsedUrl.toString(),
    clicks: 0,
    createdAt: new Date().toISOString()
  };
  links.set(code, link);
  return res.status(201).json({ ...link, shortUrl: `${req.protocol}://${req.get("host")}/${code}` });
});

app.get("/api/links/:code", (req: Request, res: Response) => {
  const link = links.get(req.params.code);
  if (!link) return res.status(404).json({ error: "Short link not found." });
  return res.json({ ...link, shortUrl: `${req.protocol}://${req.get("host")}/${link.code}` });
});

app.get("/:code", (req: Request, res: Response, next) => {
  if (req.params.code === "api" || req.params.code.includes(".")) return next();
  const link = links.get(req.params.code);
  if (!link) return res.status(404).send("This short link was not found.");
  link.clicks += 1;
  return res.redirect(link.originalUrl);
});

app.listen(port, () => {
  console.log(`Linkly is running at http://localhost:${port}`);
});
