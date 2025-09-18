// Client-safe Cloudinary utilities
export interface CloudinaryConfig {
  cloudName: string
}

export class CloudinaryService {
  private cloudName: string = ''

  setCloudName(cloudName: string) {
    this.cloudName = cloudName
  }

  getOptimizedUrl(url: string, options: { width?: number; height?: number; quality?: string } = {}): string {
    if (!url.includes('cloudinary.com')) {
      return url
    }

    const { width = 800, height, quality = 'auto' } = options
    const transformations = [`q_${quality}`, `w_${width}`]
    
    if (height) {
      transformations.push(`h_${height}`)
    }

    return url.replace('/upload/', `/upload/${transformations.join(',')}/`)
  }

  // Generate upload widget URL for client-side uploads
  generateUploadWidget(cloudName: string, uploadPreset: string) {
    return `https://widget.cloudinary.com/v2.0/global/all.js`
  }
}

export const cloudinaryService = new CloudinaryService()