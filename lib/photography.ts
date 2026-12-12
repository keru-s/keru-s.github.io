export function conferencePhoto(path: string, sizes: string) {
  const stem = path.replace(/\.webp$/, "");
  return {
    src: `${stem}-960.webp`,
    srcSet: `${stem}-640.webp 640w, ${stem}-960.webp 960w, ${path} 1600w`,
    sizes,
    width: 1600,
    height: 1067
  };
}
