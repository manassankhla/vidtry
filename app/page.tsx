import Intro from "./components/Intro";

import SmoothScroll from "./components/SmoothScroll";

import ScrollVideo from "./components/ScrollVideo";

import TextOverlay from "./components/TextOverlay";

export default function Home() {
  return (
    <main>
      <Intro />

      <SmoothScroll />

      <ScrollVideo />

      <TextOverlay />
    </main>
  );
}