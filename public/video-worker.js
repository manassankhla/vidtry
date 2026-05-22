// public/video-worker.js
self.addEventListener("message", async (s) => {
  if (s.data.type === "frames") {
    const { frames } = s.data.payload;
    try {
      const t = await Promise.all(
        frames.map(async (url) => ({
          blob: await (await fetch(url)).blob(),
          frame: url,
        }))
      );
      self.postMessage({ type: "blobs", payload: { blobs: t } });
    } catch (error) {
      console.error("Worker fetch error:", error);
    }
  }
});