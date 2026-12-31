/** Draws the five strokes of the Arri logo as windows onto five photos. One WebGL quad, no library. */

/** Half the thickness of a logo stroke, in logo units (the logo is 2277 by 760). */
export const R = 75;
export const LOGO = { w: 2277, h: 760, x: 1138, y: 380 };

type Point = [number, number];
const hook = (x: number, top: number): Point[] => {
  const points: Point[] = [[x, 682], [x, 400]], a = [x, 400], b = [x, 222], c = [x + 150, top], d = [x + 333, top];
  for (let i = 1; i <= 9; i++) {
    const t = i / 9, u = 1 - t, at = (k: 0 | 1) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k];
    points.push([at(0), at(1)]);
  }
  return points;
};
/** A (two strokes), r, r, i: each as a line of points, in writing order. */
export const strokes: Point[][] = [
  [[78, 682], [425, 77]], [[425, 77], [768, 682]], hook(1076, 78), hook(1601, 79), [[2199, 80], [2199, 682]],
];
export const boxes = strokes.map((s) => {
  const x = s.map((p) => p[0]), y = s.map((p) => p[1]);
  const l = Math.min(...x), r = Math.max(...x), t = Math.min(...y), b = Math.max(...y);
  return { x: (l + r) / 2, y: (t + b) / 2, w: r - l + 2 * R, h: b - t + 2 * R };
});
/** Distance from a point to the middle line of a stroke. */
export function distance(k: number, x: number, y: number): number {
  let best = Infinity;
  strokes[k].slice(1).forEach(([bx, by], i) => {
    const [ax, ay] = strokes[k][i], dx = bx - ax, dy = by - ay;
    const t = Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
    best = Math.min(best, Math.hypot(x - ax - dx * t, y - ay - dy * t));
  });
  return best;
}

export interface Frame {
  /** Logo point in the middle of the screen, and pixels for each logo unit. */
  x: number; y: number; scale: number;
  /** For each stroke: how much is drawn (0 to 1), its half thickness, photo mapping (0 its window, 1 the screen), flat colour. */
  drawn: number[]; radius: number[]; fit: number[]; solid: number[];
  /** Photo behind the strokes, or -1 for the flat ground. */
  base: number; ground: [number, number, number]; zoom: number[];
  /** Pointer, -1 to 1. */
  px: number; py: number; time: number;
}

const f = (n: number) => n.toFixed(5);
const shader = () => {
  const one = strokes.map((s, k) => {
    const lengths = s.slice(1).map((p, i) => Math.hypot(p[0] - s[i][0], p[1] - s[i][1])), all = lengths.reduce((a, b) => a + b);
    let done = 0;
    const lines = lengths.map((len, i) => {
      const from = done / all; done += len;
      return `d=min(d,line(p,vec2(${f(s[i][0])},${f(s[i][1])}),vec2(${f(s[i + 1][0])},${f(s[i + 1][1])}),${f(from)},${f(done / all)},t));`;
    });
    return `if(uDrawn[${k}]>0.){float t=uDrawn[${k}],d=1e5;${lines.join('')}d-=uRadius[${k}];if(d<best){best=d;who=${k};}}`;
  });
  const pick = (k: number) => `if(k==${k})return texture(uPhoto${k},uv).rgb;`;
  return `#version 300 es
precision highp float;
uniform vec2 uRes,uCam,uPointer;uniform float uScale,uTime;uniform int uBase;uniform vec3 uGround;
uniform float uDrawn[5],uRadius[5],uFit[5],uSolid[5],uZoom[5],uReady[5];uniform vec4 uBox[5];uniform vec3 uPic[5];
${strokes.map((_, k) => `uniform sampler2D uPhoto${k};`).join('')}
out vec4 colour;
const vec3 INK=vec3(.043,.043,.055),ORANGE=vec3(.941,.416,.184);
float line(vec2 p,vec2 a,vec2 b,float from,float to,float t){
  if(t<=from&&from>0.)return 1e5;
  vec2 q=(b-a)*clamp((t-from)/(to-from),0.,1.),v=p-a;
  return length(v-q*clamp(dot(v,q)/max(dot(q,q),1e-4),0.,1.));
}
vec3 texel(int k,vec2 uv){${[0, 1, 2, 3].map(pick).join('')}return texture(uPhoto4,uv).rgb;}
vec2 cover(vec2 q,vec2 box,vec3 pic){vec2 size=vec2(max(box.x,box.y*pic.x));size.y/=pic.x;vec2 c=(pic.yz-.5)*(1.-min(box/size,1.));return .5+c+q/size;}
vec3 photo(int k,vec2 p,vec2 s,float edge){
  float fit=uFit[k];
  vec2 inside=cover(p-uBox[k].xy,(uBox[k].zw+2.*max(uRadius[k]-75.,0.))*1.12,uPic[k])+uPointer*.018+vec2(sin(uTime*.4+float(k)),cos(uTime*.33+float(k)*2.))*.007;
  vec2 full=cover(s/uZoom[k],uRes,uPic[k])+uPointer*.006;
  vec2 uv=mix(inside,full,fit);
  uv=.5+(uv-.5)*(1.-.09*edge*(1.-fit));
  vec3 c=texel(k,uv);
  c*=mix(1.16,1.,fit);
  vec2 n=s/uRes+.5;
  float low=smoothstep(.3,1.,n.y),side=smoothstep(.75,0.,n.x)*step(uRes.y,uRes.x);
  c*=1.-fit*clamp(low*.72+side*.5,0.,.86);
  return mix(INK,c,uReady[k]);
}
void main(){
  vec2 s=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)-uRes*.5,p=s/uScale+uCam;
  float best=1e5;int who=0;
  ${one.join('\n  ')}
  vec3 c=uBase<0?uGround:photo(uBase,p,s,0.);
  float a=clamp(.5-best*uScale,0.,1.);
  if(a>0.){vec3 w=photo(who,p,s,smoothstep(34.,0.,-best));c=mix(c,mix(w,ORANGE,uSolid[who]),a);}
  colour=vec4(c,1.);
}`;
};

export interface Photo { src: string; /** What to keep when the photo is cropped, 0 to 1. */ x: number; y: number }

export function makeStrokes(canvas: HTMLCanvasElement, photos: Photo[], changed: () => void) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return;
  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, '#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'], [gl.FRAGMENT_SHADER, shader()]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, code);
    gl.compileShader(s);
    gl.attachShader(program, s);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(program)); return; }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.bindAttribLocation(program, 0, 'a');
  const a = gl.getAttribLocation(program, 'a');
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);

  const places = new Map<string, WebGLUniformLocation | null>();
  const at = (n: string) => { if (!places.has(n)) places.set(n, gl.getUniformLocation(program, n)); return places.get(n)!; };
  const loaded = photos.map(() => 0), pics = photos.map((p) => [2 / 3, p.x, p.y]);
  gl.uniform4fv(at('uBox'), boxes.flatMap((b) => [b.x, b.y, b.w, b.h]));
  gl.uniform3fv(at('uPic'), pics.flat());

  photos.forEach((photo, k) => {
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + k);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([11, 11, 14, 255]));
    gl.uniform1i(at(`uPhoto${k}`), k);
    const img = new Image();
    img.src = photo.src;
    img.decode().then(() => {
      if (gl.isContextLost()) return;
      gl.activeTexture(gl.TEXTURE0 + k);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const start = performance.now();
      const fade = () => { loaded[k] = Math.min(1, (performance.now() - start) / 500); changed(); if (loaded[k] < 1) requestAnimationFrame(fade); };
      fade();
    }).catch(() => { /* the stroke stays ink */ });
  });

  let quality = Math.min(devicePixelRatio || 1, 1.75);
  const size = () => {
    canvas.width = Math.round(canvas.clientWidth * quality);
    canvas.height = Math.round(canvas.clientHeight * quality);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  return {
    size,
    /** Fewer pixels, for a device that cannot keep up. */
    lower() { if (quality > 0.8) { quality *= 0.8; size(); changed(); } },
    draw(o: Frame) {
      gl.uniform2f(at('uRes'), canvas.width, canvas.height);
      gl.uniform2f(at('uCam'), o.x, o.y);
      gl.uniform2f(at('uPointer'), o.px, o.py);
      gl.uniform1f(at('uScale'), o.scale * quality);
      gl.uniform1f(at('uTime'), o.time);
      gl.uniform1i(at('uBase'), o.base);
      gl.uniform3fv(at('uGround'), o.ground);
      gl.uniform1fv(at('uDrawn'), o.drawn);
      gl.uniform1fv(at('uRadius'), o.radius);
      gl.uniform1fv(at('uFit'), o.fit);
      gl.uniform1fv(at('uSolid'), o.solid);
      gl.uniform1fv(at('uZoom'), o.zoom);
      gl.uniform1fv(at('uReady'), loaded);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
