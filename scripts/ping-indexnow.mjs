#!/usr/bin/env node
/**
 * Submit all URLs from https://soocly.com/sitemap.xml to IndexNow (Bing / ChatGPT Search / Yandex).
 * Usage: node scripts/ping-indexnow.mjs
 */
const HOST = "soocly.com";
const KEY = "c4f8a2e91b6d4073a8f29e5c31b7d40a";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;

const keyRes = await fetch(KEY_LOCATION);
const keyText = (await keyRes.text()).trim();
if (keyRes.status !== 200 || keyText !== KEY) {
  console.error(`Key verification failed at ${KEY_LOCATION}: HTTP ${keyRes.status}`);
  process.exit(1);
}

const smRes = await fetch(SITEMAP_URL);
if (smRes.status !== 200) {
  console.error(`Failed to fetch ${SITEMAP_URL}: HTTP ${smRes.status}`);
  process.exit(1);
}
const xml = await smRes.text();
const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim()).filter(Boolean);

if (urlList.length === 0) {
  console.error("No URLs found in sitemap.xml");
  process.exit(1);
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
});
const body = await res.text();
console.log(`IndexNow submitted ${urlList.length} URLs -> HTTP ${res.status} ${body}`);
if (res.status !== 200 && res.status !== 202) {
  process.exit(1);
}
