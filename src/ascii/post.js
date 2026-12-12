// Post-processing pipeline: 4x/2x MSAA scene target -> ASCII strokes or graded Flow.
import * as THREE from 'three';
import { QUAD_VS } from './field.js';
import { AsciiStrokes } from './ascii.js';

const FINAL_FS = /* glsl */`
  uniform sampler2D tScene;
  uniform float uFrame, uPalette, uTheme;
  varying vec2 vUv;
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  void main() {
    vec3 c = pow(max(texture(tScene, vUv).rgb, 0.0), vec3(1.0 / 2.2));
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = mix(vec3(l), c, 1.2) * 1.06;
    vec2 v = (vUv - 0.5) * vec2(1.15, 0.85);
    float vig = 1.0 - 0.22 * pow(clamp(dot(v, v) * 2.4, 0.0, 1.0), 1.6);
    c *= vig;
    c += (hash(gl_FragCoord.xy + uFrame * 17.31) - 0.5) * 0.02;

    // Nord Night (uTheme=0) <-> Frost Storm (uTheme=1) Moonlit grade for Flow mode
    float th = clamp(uTheme, 0.0, 1.0);
    vec3 voidNight = mix(vec3(0.059, 0.059, 0.078), vec3(0.035, 0.043, 0.071), th);
    vec3 nordGreen = mix(vec3(0.639, 0.745, 0.549), vec3(0.612, 0.753, 0.580), th);
    vec3 nordFrost = mix(vec3(0.533, 0.753, 0.816), vec3(0.494, 0.722, 0.800), th);
    vec3 nordSnow  = mix(vec3(0.847, 0.871, 0.914), vec3(0.863, 0.886, 0.925), th);
    vec3 nordFlow = mix(voidNight, mix(nordGreen * 0.7, nordFrost, smoothstep(0.25, 0.75, l)), clamp(l * 1.15, 0.0, 1.0));
    nordFlow = mix(nordFlow, nordSnow, smoothstep(0.75, 1.0, l) * 0.65);
    nordFlow = mix(voidNight, nordFlow, vig);

    gl_FragColor = vec4(clamp(mix(c, nordFlow, uPalette), 0.0, 1.0), 1.0);
  }`;

export function makePost(renderer, W, H, field, { samples = 4, palette = 1.0, theme = 0.0 } = {}) {
  const rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples });
  const dirRT = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType });
  const ascii = new AsciiStrokes(renderer, W, H, { palette, theme });
  const finalMat = new THREE.ShaderMaterial({
    uniforms: { tScene: { value: rt.texture }, uFrame: { value: 0 }, uPalette: { value: palette }, uTheme: { value: theme } },
    vertexShader: QUAD_VS,
    fragmentShader: FINAL_FS,
    depthTest: false,
    depthWrite: false,
  });
  const quadScene = new THREE.Scene();
  const quadGeo = new THREE.PlaneGeometry(2, 2);
  const quad = new THREE.Mesh(quadGeo, finalMat);
  quad.frustumCulled = false;
  quadScene.add(quad);
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  return {
    rt,
    setPalette(v) {
      finalMat.uniforms.uPalette.value = v;
      ascii.setPalette(v);
    },
    setTheme(v) {
      finalMat.uniforms.uTheme.value = v;
      ascii.setTheme(v);
    },
    renderScene(frame) {
      finalMat.uniforms.uFrame.value = frame % 997;
      renderer.setRenderTarget(rt);
      renderer.setClearColor(0x000000, 1);
      renderer.clear();
      renderer.render(field.scene, field.camera);
    },
    output(mode) {
      if (mode === 'ascii') {
        field.renderDirection(dirRT);
        ascii.render(rt.texture, dirRT.texture);
        return;
      }
      renderer.setRenderTarget(null);
      renderer.render(quadScene, cam);
    },
    dispose() {
      rt.dispose();
      dirRT.dispose();
      ascii.dispose();
      finalMat.dispose();
      quadGeo.dispose();
    },
  };
}
