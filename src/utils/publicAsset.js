function publicAsset(path) {
    if (typeof path !== 'string' || !path) return '';

    return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}

export default publicAsset;