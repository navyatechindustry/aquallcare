#!/usr/bin/env node

const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const SITEMAP_URL =
  process.env.INDEXNOW_SITEMAP_URL || "https://aquaallcare.in/sitemap.xml";
const INDEXNOW_KEY =
  process.env.INDEXNOW_KEY || "fe4b31bcbdcaab8f44b0f1099b27540f";
const MAX_URLS_PER_BATCH = 10000;

function decodeXmlEntities(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

function extractLocs(xml) {
  const locs = [];
  const regex = /<loc>\s*([\s\S]*?)\s*<\/loc>/gi;
  let match;
  while ((match = regex.exec(xml)) !== null) {
    const cleaned = decodeXmlEntities(match[1].trim());
    if (cleaned) {
      locs.push(cleaned);
    }
  }
  return locs;
}

async function fetchSitemapUrls(sitemapUrl, targetHost, visited = new Set()) {
  if (visited.has(sitemapUrl)) return [];
  visited.add(sitemapUrl);

  const res = await fetch(sitemapUrl, {
    headers: { Accept: "application/xml,text/xml;q=0.9,*/*;q=0.8" },
  });
  if (!res.ok) {
    throw new Error(
      `Failed to fetch sitemap ${sitemapUrl}: HTTP ${res.status} ${res.statusText}`
    );
  }

  const xml = await res.text();
  const locs = extractLocs(xml);

  if (/<sitemapindex\b/i.test(xml)) {
    const nested = await Promise.all(
      locs.map((childUrl) => fetchSitemapUrls(childUrl, targetHost, visited))
    );
    return nested.flat();
  }

  return locs.filter((rawUrl) => {
    try {
      return new URL(rawUrl).host === targetHost;
    } catch {
      return false;
    }
  });
}

async function verifyKeyFile(keyLocation) {
  const res = await fetch(keyLocation, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(
      `Live key verification check failed at ${keyLocation}: HTTP ${res.status} ${res.statusText}`
    );
  }

  const body = (await res.text()).trim();
  if (body !== INDEXNOW_KEY) {
    throw new Error(
      `Key file mismatch at ${keyLocation}: expected "${INDEXNOW_KEY}", received "${body.slice(0, 64)}"`
    );
  }
}

async function main() {
  const { origin, host } = new URL(SITEMAP_URL);
  const keyLocation = `${origin}/${INDEXNOW_KEY}.txt`;
  const isDryRun = process.argv.includes("--dry-run");

  console.log(`Fetching sitemap URLs from ${SITEMAP_URL}...`);
  const urls = [...new Set(await fetchSitemapUrls(SITEMAP_URL, host))];
  if (urls.length === 0) {
    throw new Error(`No matching URLs found in ${SITEMAP_URL} for host ${host}`);
  }
  console.log(`Found ${urls.length} unique URLs for ${host}.`);

  if (isDryRun) {
    console.log(`Dry run mode. Key location: ${keyLocation}`);
    console.log(urls.join("\n"));
    return;
  }

  console.log(`Verifying live key file at ${keyLocation}...`);
  await verifyKeyFile(keyLocation);
  console.log("Live IndexNow key file verified.");

  for (let i = 0; i < urls.length; i += MAX_URLS_PER_BATCH) {
    const batch = urls.slice(i, i + MAX_URLS_PER_BATCH);
    const payload = {
      host,
      key: INDEXNOW_KEY,
      keyLocation,
      urlList: batch,
    };

    const res = await fetch(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

    const responseText = await res.text();
    if (!res.ok) {
      throw new Error(
        `IndexNow submission failed (HTTP ${res.status} ${res.statusText}): ${responseText}`
      );
    }

    console.log(
      `Submitted batch (${batch.length} URLs) -> HTTP ${res.status} ${res.statusText}${
        responseText ? ` | ${responseText}` : ""
      }`
    );
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
