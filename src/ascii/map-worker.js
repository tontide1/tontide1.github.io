import { deriveMaps } from './maps.js';

self.onmessage = ({ data: { px, w, h } }) => {
  const maps = deriveMaps(px, w, h);
  self.postMessage(maps, [maps.data.buffer]);
};
