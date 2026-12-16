import { mkdirSync, writeFileSync } from "node:fs";
import products from "../src/data/products.js";

const siteUrl = process.env.SITE_URL?.replace(/\/+$/, "");

if (!siteUrl) {
    console.warn(
        "SITE_URL is not set. Skipping sitemap.xml and robots.txt generation."
    );

    process.exit(0);
}

function absoluteUrl(path) {
    return `${siteUrl}/${path.replace(/^\/+/, "")}`;
}

function escapeXml(value) {
    return value
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&apos;");
}

const pages = [
    {
        route: "ka",
        ka: "ka",
        en: "en"
    },
    {
        route: "en",
        ka: "ka",
        en: "en"
    }
];

for (const product of products) {
    const kaPath = `ka/products/${product.slug}`;
    const enPath = `en/products/${product.slug}`;

    pages.push(
        {
            route: kaPath,
            ka: kaPath,
            en: enPath
        },
        {
            route: enPath,
            ka: kaPath,
            en: enPath
        }
    );
}

const urlEntries = pages.map((page) => {
    const location = escapeXml(absoluteUrl(page.route));
    const kaUrl = escapeXml(absoluteUrl(page.ka));
    const enUrl = escapeXml(absoluteUrl(page.en));

    return `
    <url>
        <loc>${location}</loc>
        <xhtml:link
            rel="alternate"
            hreflang="ka"
            href="${kaUrl}"
        />
        <xhtml:link
            rel="alternate"
            hreflang="en"
            href="${enUrl}"
        />
    </url>`;
}).join("");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
    xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
    xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
${urlEntries}
</urlset>
`;

mkdirSync("public", { recursive: true });

writeFileSync(
    "public/sitemap.xml",
    sitemap,
    "utf8"
);

const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

writeFileSync(
    "public/robots.txt",
    robots,
    "utf8"
);

console.log(`Generated sitemap with ${pages.length} URLs.`);