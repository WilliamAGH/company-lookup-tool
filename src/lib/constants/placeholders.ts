/**
 * PLACEHOLDER IMAGE DEFINITIONS
 *
 * This module provides centralized placeholder image definitions used throughout the application.
 * These placeholders are used when actual images fail to load or are not available.
 *
 * All placeholder paths are relative to the /static directory and are used by both
 * client and server-side image utilities.
 *
 * Related modules:
 * @link src/lib/utils/imagesS3.server.ts - Server-side S3 utilities that use these placeholders
 * @link src/lib/utils/imagesS3.client.ts - Client-side utilities that use these placeholders
 */

/**
 * Placeholder image paths for use throughout the application
 * These are relative to the /static directory
 */
export const placeholders = {
	// Company-related placeholders
	companyLogo: '/images/placeholders/no-company.svg',
	companyFavicon: '/images/placeholders/no-company.svg',

	// Person and user placeholders
	person: '/images/placeholders/no-avatar.svg',
	user: '/images/placeholders/no-avatar.svg',

	// Generic placeholders
	default: '/images/placeholders/no-company.svg'
};

/**
 * Helper function to get a placeholder with fallback to default
 *
 * @param key - The placeholder type to retrieve
 * @returns The placeholder path or the default placeholder if key not found
 */
export const getPlaceholder = (key: keyof typeof placeholders): string =>
	placeholders[key] || placeholders.default;

/**
 * Default width and height for placeholder images
 * Used for sizing placeholder images appropriately in the UI
 */
export const placeholderSizes = {
	companyLogo: { width: 150, height: 150 },
	companyFavicon: { width: 32, height: 32 },
	person: { width: 100, height: 100 },
	user: { width: 100, height: 100 }
};
