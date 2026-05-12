import { Cloudinary } from "@cloudinary/url-gen";

const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;

export const cld = cloudName ? new Cloudinary({
  cloud: {
    cloudName: cloudName,
  },
}) : null;

/**
 * Optimizes an image URL via Cloudinary Fetch or direct Cloudinary URL
 * Falls back to original URL if Cloudinary is not configured or if transformation fails
 */
export function getOptimizedImageUrl(url: string, options: { width?: number; height?: number } = {}) {
  if (!url) return "/placeholder-image.jpg";

  // If it's already an optimized Cloudinary URL, we can refine it
  // But if it's an external URL (like Unsplash), we use Cloudinary Fetch if available
  if (cld && cloudName) {
    try {
      // Cloudinary Fetch allows optimizing any public URL
      // Format: https://res.cloudinary.com/<cloud_name>/image/fetch/<transformations>/<url>
      const transformations = [];
      if (options.width) transformations.push(`w_${options.width}`);
      if (options.height) transformations.push(`h_${options.height}`);
      transformations.push("c_fill", "f_auto", "q_auto");
      
      const transformString = transformations.join(",");
      return `https://res.cloudinary.com/${cloudName}/image/fetch/${transformString}/${encodeURIComponent(url)}`;
    } catch (e) {
      console.warn("Optimized URL generation failed", e);
      return url;
    }
  }

  return url;
}

export const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2064&auto=format&fit=crop";
