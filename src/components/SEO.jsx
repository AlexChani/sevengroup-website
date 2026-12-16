import { Helmet } from "react-helmet-async";

const SITE_NAME = "Seven Group";

export function getAbsoluteUrl(path = "") {
    const siteBase = new URL(
        import.meta.env.BASE_URL,
        window.location.origin
    );

    const cleanPath = String(path).replace(/^\/+/, "");

    return new URL(cleanPath, siteBase).href;
}

function SEO({
    title,
    description,
    path,
    alternateKa,
    alternateEn,
    image = "images/heroImage.jpg",
    imageAlt = "Fire safety equipment supplied by Seven Group",
    locale = "ka_GE",
    structuredData,
    noIndex = false
}) {
    const canonicalUrl = getAbsoluteUrl(path);
    const imageUrl = getAbsoluteUrl(image);

    return (
        <Helmet>
            <title>{title}</title>

            <meta
                name="description"
                content={description}
            />

            {noIndex ? (
                <meta
                    name="robots"
                    content="noindex, nofollow"
                />
            ) : (
                <>
                    <link
                        rel="canonical"
                        href={canonicalUrl}
                    />

                    {alternateKa && (
                        <link
                            rel="alternate"
                            hrefLang="ka"
                            href={getAbsoluteUrl(alternateKa)}
                        />
                    )}

                    {alternateEn && (
                        <link
                            rel="alternate"
                            hrefLang="en"
                            href={getAbsoluteUrl(alternateEn)}
                        />
                    )}
                </>
            )}

            <meta
                property="og:type"
                content="website"
            />

            <meta
                property="og:site_name"
                content={SITE_NAME}
            />

            <meta
                property="og:title"
                content={title}
            />

            <meta
                property="og:description"
                content={description}
            />

            <meta
                property="og:url"
                content={canonicalUrl}
            />

            <meta
                property="og:image"
                content={imageUrl}
            />

            <meta
                property="og:image:alt"
                content={imageAlt}
            />

            <meta
                property="og:locale"
                content={locale}
            />

            <meta
                name="twitter:card"
                content="summary_large_image"
            />

            <meta
                name="twitter:title"
                content={title}
            />

            <meta
                name="twitter:description"
                content={description}
            />

            <meta
                name="twitter:image"
                content={imageUrl}
            />

            {structuredData && (
                <script type="application/ld+json">
                    {JSON.stringify(structuredData)}
                </script>
            )}
        </Helmet>
    );
}

export default SEO;