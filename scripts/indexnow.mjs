// Submit ayush404.in URLs to IndexNow (Bing, Yandex and partners).
// Usage:
//   node scripts/indexnow.mjs                 # submit every sitemap URL
//   node scripts/indexnow.mjs <url> [url...]  # submit only these URLs
// Run after a new blog/page is live. The key file must stay reachable at
// https://ayush404.in/f11c45f8e1f6d27e05f21d39c52f9b4e.txt (source: client/public/f11c45f8e1f6d27e05f21d39c52f9b4e.txt).
const KEY = "f11c45f8e1f6d27e05f21d39c52f9b4e";
const HOST = "ayush404.in";
async function sitemapUrls() {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
const urlList = process.argv.slice(2).length ? process.argv.slice(2) : await sitemapUrls();
const body = JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList });
for (const endpoint of ["https://api.indexnow.org/indexnow", "https://www.bing.com/indexnow"]) {
  const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" }, body });
  console.log(endpoint, res.status, `(${urlList.length} URLs)`);
}
