import { mkdir, writeFile } from "node:fs/promises";

const KEY = process.env.IMAGEKIT_PRIVATE_KEY;
if (!KEY) throw new Error("Set IMAGEKIT_PRIVATE_KEY");

const folders = {
  "Best Views": "/LopInn/Best Views",
  Rooms: "/LopInn/Rooms",
  Double: "/LopInn/Fam",
  Apartment: "/LopInn/Apt",
  Superior: "/LopInn/Sup",
  Standard: "/LopInn/Std",
  "General Interior": "/LopInn/General Interior",
};

const auth = "Basic " + Buffer.from(KEY + ":").toString("base64");

async function list(path) {
  const files = [];
  for (let skip = 0; ; skip += 100) {
    const url = new URL("https://api.imagekit.io/v1/files");
    url.search = new URLSearchParams({ path, type: "file", limit: 100, skip });
    const res = await fetch(url, { headers: { Authorization: auth } });
    if (!res.ok) throw new Error(`${path}: ${res.status} ${await res.text()}`);
    const page = await res.json();
    files.push(...page);
    if (page.length < 100) return files;
  }
}

const out = [];
for (const [title, path] of Object.entries(folders)) {
  const files = await list(path);
  out.push({
    title,
    images: files.map((f) => ({
      src: f.url,
      alt: title,
    })),
  });
}

await mkdir("src/data", { recursive: true });
await writeFile("src/data/gallery.json", JSON.stringify(out, null, 2));
console.log(out.map((c) => `${c.title}: ${c.images.length}`).join("\n"));
