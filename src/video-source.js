// ---- Which file of a project's video to play ---------------------------------------
// A project's video is in several sizes (projects.js: video, the files' path
// up to their size, and videoSizes, the heights there are: 1080 at the
// most), each an MP4 in H.264 — what every browser plays: <path>-<size>.mp4
// (<path>-<size><fileSuffix>.mp4 where the project has one: projects.js).
// The one played is the size the video is shown at asks for — in device
// pixels, its width × devicePixelRatio (VS_BANDS) — or the biggest there is
// under it.
//   VS_BANDS       [from px wide, the height asked for], biggest first
const VS_BANDS = [
  [900, 1080],
  [0, 720],
];

// The height asked for at `pixels` wide, and the size played for it.
function sizeFor(project, pixels) {
  const asked = VS_BANDS.find(([from]) => pixels >= from)[1];
  const sizes = [...project.videoSizes].sort((a, b) => b - a);
  return sizes.find((size) => size <= asked) || sizes[sizes.length - 1];
}
const fileOf = (project, size) => encodeURI(`${project.video}-${size}${project.fileSuffix || ""}.mp4`);

// Put the file for `pixels` on `video` (one of a single file: that file).
export function setSource(video, project, pixels) {
  if (!project.videoSizes) {
    video.src = encodeURI(project.video);
    return;
  }
  video.src = fileOf(project, sizeFor(project, pixels));
}
