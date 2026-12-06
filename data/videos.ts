/**
 * Hero videos are small (720p, no audio, ~2-5 MB) and served from `public/videos` next to a `-poster.jpg` still,
 * so they load from the same host as the page. Re-encode before replacing one, e.g.
 * `ffmpeg -i in.mp4 -an -vf "scale='min(1280,iw)':-2,fps=24" -c:v libx264 -crf 32 -maxrate 1200k -bufsize 2400k -pix_fmt yuv420p -movflags +faststart out.mp4`.
 * Gallery videos below are still hosted on Cloudinary (cloud `racs6pqd`); use the public ID without ".mp4".
 */
const cloudinaryVideo = (publicId: string) => `https://res.cloudinary.com/racs6pqd/video/upload/${publicId}.mp4`;

export const heroVideos = {
  home: "/videos/home-hero.mp4",
  about: "/videos/about-hero.mp4",
  packages: "/videos/packages-hero.mp4",
};

export const heroPosters = {
  home: "/videos/home-hero-poster.jpg",
  about: "/videos/about-hero-poster.jpg",
  packages: "/videos/packages-hero-poster.jpg",
};

/** Gallery videos, in the order they are listed. */
export const galleryVideos = [
  "gallery-video-16",
  "gallery-video-15",
  "gallery-video-11",
  "gallery-video-10",
  "gallery-video-13",
  "gallery-video-09",
  "gallery-video-04",
  "gallery-video-08",
  "gallery-video-06",
  "gallery-video-05",
  "gallery-video-03",
  "gallery-video-02",
  "gallery-video-01",
  "gallery-video-07",
].map(cloudinaryVideo);
