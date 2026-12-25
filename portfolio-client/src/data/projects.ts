export type Project = {
  title: string;
  description: string;
  tech: string[];
  industry: string;
  /** Cloudinary public ID or absolute image URL. Leave out for a placeholder. */
  image?: string;
  liveUrl?: string;
}
