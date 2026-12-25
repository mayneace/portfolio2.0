const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME as string | undefined

// Accept either a Cloudinary public ID or an absolute image URL from the API.
export const cloudinaryUrl = (image: string, width: number): string | null => {
  if (/^https?:\/\//i.test(image)) {
    try {
      const url = new URL(image)
      if (url.protocol !== 'https:' && url.protocol !== 'http:') return null

      const uploadPath = '/image/upload/'
      if (url.hostname === 'res.cloudinary.com' && url.pathname.includes(uploadPath)) {
        url.pathname = url.pathname.replace(
          uploadPath,
          `${uploadPath}f_auto,q_auto,w_${width}/`,
        )
      }

      return url.href
    } catch {
      return null
    }
  }

  return CLOUD_NAME
    ? `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_auto,q_auto,w_${width}/${image}`
    : null
}
