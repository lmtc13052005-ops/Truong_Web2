export const getImageSrc = (base64, defaultImg = "https://placehold.co/300x300/ffffff/333333?text=Product") => {
    if (!base64) return defaultImg;
    if (base64.startsWith('data:image') || base64.startsWith('http')) return base64;
    return `data:image/jpeg;base64,${base64}`;
};
