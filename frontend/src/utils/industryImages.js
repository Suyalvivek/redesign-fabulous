
// Map project slugs to images in public/images/portfolio
const PORTFOLIO_IMAGES = {
    // Exact matches (normalized slug -> file)
    "alevo-dental": "/images/portfolio/ALEVO-DENTAL.jpg",
    "appolo-hospitals": "/images/portfolio/APPOLO.jpg",
    "casio": "/images/portfolio/CASIO.jpg",
    "chimes": "/images/portfolio/CHIMES.jpg",
    "derma-miracle": "/images/portfolio/DERMAMIRACLE.jpg",
    "fnp": "/images/portfolio/FNP.png",
    "health-upwardly-mobile": "/images/portfolio/HUM.jpg",
    "ipltech-electric": "/images/portfolio/IPLTECH.jpg",
    "nb-constructions": "/images/portfolio/NBCONSTRUCTIONS.jpg",
    "riim": "/images/portfolio/RIIM.png",
    "artsy": "/images/portfolio/artsy.png",
    "doughlicious": "/images/portfolio/doughlicious.jpg",
    "gav": "/images/portfolio/gav.jpg",

    // Mappings for other projects to existing portfolio images (Category based fallbacks)
    "wellpro": "/images/wellpro.png",
    "kadji-care": "/images/kadji.webp",

    "ndim": "/images/NDIIM.webp",
    "mount-olympus-school": "/images/mount.webp",
    "gyan-vihar-university": "/images/gyan-vihar.webp",

    "sukoon-solutions": "/images/sukoon.webp",
    "hydra-electric": "/images/hydra.webp",
    "automobile": "/images/portfolio/IPLTECH.jpg",

    "jewelsify": "/images/portfolio/artsy.png",
    "jewellery": "/images/portfolio/artsy.png",

    "masan-group": "/images/portfolio/gav.jpg",
    "airlines-technology": "/images/airline.png",
    "business": "/images/portfolio/gav.jpg",

    "education": "/images/portfolio/RIIM.png",
    "health-wellness": "/images/portfolio/HUM.jpg",
    "dermatology": "/images/portfolio/DERMAMIRACLE.jpg",

    // Default fallback
    "default": "/images/portfolio/fab-logo.webp"
};

/**
 * Get the Cover Image path for a specific industry category.
 * @param {string} category - The category slug
 * @returns {string} - The resolved image URL
 */
export function getIndustryCoverImage(category) {
    if (!category) return PORTFOLIO_IMAGES.default;
    const normalizedCat = category.toLowerCase().replace(/_/g, '-');
    return PORTFOLIO_IMAGES[normalizedCat] || PORTFOLIO_IMAGES.default;
}

/**
 * Get the Project Image path.
 * @param {string} category - The category slug
 * @param {string} projectId - The project slug
 * @returns {string} - The resolved image URL
 */
export function getIndustryProjectImage(category, projectId) {
    if (!projectId) return PORTFOLIO_IMAGES.default;
    const normalizedProj = projectId.toLowerCase();
    return PORTFOLIO_IMAGES[normalizedProj] || PORTFOLIO_IMAGES[category?.toLowerCase().replace(/_/g, '-')] || PORTFOLIO_IMAGES.default;
}
