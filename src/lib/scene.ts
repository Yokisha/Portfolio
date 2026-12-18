import { ridge } from '../data/ridge'

const vertex = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'

const fragment = `
precision highp float;
uniform vec2 size;
uniform float ratio, shore, peakWidth, time, calm, stars;
uniform vec3 sky, low, snow, shade, glow;
uniform vec2 sun, moon;
uniform sampler2D peaks;
uniform vec3 drops[12];

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

vec3 view(vec2 p) {
  float up = clamp((shore - p.y) / shore, 0., 1.);
  vec3 color = mix(low, sky, pow(up, .8));

  float far = length(p - sun);
  color = 1. - (1. - color) * (1. - glow * (.5 * exp(-far / 46.) + .3 * exp(-far / 190.)));
  color = mix(color, mix(glow, vec3(1., .99, .95), .8), smoothstep(23., 21., far));

  vec2 cell = floor(p / 26.);
  vec2 spot = (cell + .2 + .6 * vec2(hash(cell), hash(cell + 7.))) * 26.;
  float bright = step(.62, hash(cell + 3.)) * (.45 + .55 * hash(cell + 5.));
  float twinkle = .75 + .25 * sin(time * 2. + 40. * hash(cell + 9.));
  color += stars * bright * twinkle * smoothstep(1.7, .3, length(p - spot)) * smoothstep(0., .3, up);
  float night = length(p - moon);
  color += stars * vec3(.95, .85, .75) * (.16 * exp(-night / 60.));
  color = mix(color, vec3(.98, .93, .86), stars * smoothstep(15., 13.5, night));

  float tall = peakWidth * .3515;
  vec2 at = vec2((p.x - .5 * size.x) / peakWidth + .5, (p.y - shore) / tall + .86);
  vec4 peak = texture2D(peaks, clamp(at, 0.002, .998));
  float light = clamp((dot(peak.rgb, vec3(.3, .59, .11)) * .7 - .5) * 3.6 + .5, 0., 1.);
  vec3 rock = mix(shade, snow, light);
  rock = mix(rock, mix(shade, low, .45), smoothstep(.62, .9, at.y) * .6);
  return mix(color, rock, at.y < 0. ? 0. : peak.a);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, size.y * ratio - gl_FragCoord.y) / ratio;
  if (p.y < shore) {
    gl_FragColor = vec4(view(p), 1.);
    return;
  }
  float depth = (p.y - shore) / (size.y - shore);
  vec2 push = vec2(0.);
  float lift = 0.;
  for (int i = 0; i < 12; i++) {
    float age = drops[i].z;
    if (age < 0.) continue;
    vec2 away = (p - drops[i].xy) * vec2(1., 2.6);
    float d = length(away);
    float edge = age * 95.;
    float wave = sin((d - edge) * .16) * exp(-age * 1.1) * exp(-pow((d - edge + 26.) / 34., 2.));
    push += wave * normalize(away + .001) * 9.;
    lift += wave;
  }
  float k = 1. / (.25 + depth);
  push.x += calm * (1. + 4. * depth) * sin(p.y * .33 * k + time * 1.5 + .6 * sin(p.x * .013));
  push.y += calm * (.6 + 2.5 * depth) * sin(p.y * .21 * k - time * 1.1 + p.x * .009);
  vec2 from = vec2(p.x + push.x, shore - (p.y - shore) * 1.12 + push.y);
  vec3 color = view(vec2(from.x, clamp(from.y, 0., shore - 1.)));
  color = mix(color, mix(sky, shade, .5), .16 + .3 * depth);
  color += lift * .2 * (low + .15);
  color = mix(low, color, smoothstep(0., .012, depth) * .35 + .65);
  gl_FragColor = vec4(color, 1.);
}`

type Color = [number, number, number]
type Moment = { hour: number; sky: Color; low: Color; snow: Color; shade: Color; glow: Color }

const hex = (value: string): Color => [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16) / 255) as Color
const moment = (hour: number, ...colors: string[]): Moment => {
  const [sky, low, snow, shade, glow] = colors.map(hex)
  return { hour, sky, low, snow, shade, glow }
}

const day = [
  moment(4.5, '#14070e', '#3a1423', '#8f6b76', '#1d0a12', '#000000'),
  moment(5.4, '#2c1222', '#8a3d4a', '#b98083', '#2c101b', '#7a3426'),
  moment(6.4, '#85536b', '#f3b98e', '#fbd3a9', '#5f2d3f', '#ffb266'),
  moment(8, '#c5abb6', '#f7e2d3', '#fff4e8', '#a1757f', '#ffe0b0'),
  moment(12, '#d3bec5', '#faf0ea', '#fffdfa', '#ac8690', '#fff0d2'),
  moment(15.5, '#c9a9ae', '#f8ddc7', '#fff0dc', '#986875', '#ffdca0'),
  moment(17.4, '#8b4058', '#f4a96c', '#ffc98f', '#5c2234', '#ff9d4a'),
  moment(18.3, '#42152a', '#bd5350', '#e09880', '#36111e', '#d8532c'),
  moment(19.5, '#1a0811', '#4b1829', '#9b7580', '#200b13', '#000000'),
  moment(22, '#12060c', '#34111f', '#8f6b76', '#1b0910', '#000000'),
]

function moodAt(hour: number): Omit<Moment, 'hour'> {
  const after = Math.max(1, day.findIndex((entry) => entry.hour >= hour))
  const [a, b] = [day[after - 1], day[after]]
  const share = (hour - a.hour) / (b.hour - a.hour)
  const blend = (from: Color, to: Color) => from.map((value, i) => value + (to[i] - value) * share) as Color
  return { sky: blend(a.sky, b.sky), low: blend(a.low, b.low), snow: blend(a.snow, b.snow), shade: blend(a.shade, b.shade), glow: blend(a.glow, b.glow) }
}

export const FIRST = 4.5
export const LAST = 22
export const SHORE = 0.66

export type Drop = { x: number; y: number; born: number }

export function createScene(canvas: HTMLCanvasElement, photo: HTMLImageElement) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false })
  if (!gl) return null

  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(gl.getAttribLocation(program, 'a'), 2, gl.FLOAT, false, 0, 0)

  const cut = document.createElement('canvas')
  cut.width = 2000
  cut.height = 703
  const context = cut.getContext('2d')!
  context.moveTo(0, cut.height)
  ridge.forEach((height, i) => context.lineTo((i / (ridge.length - 1)) * cut.width, height * cut.height + 2))
  context.lineTo(cut.width, cut.height)
  context.clip()
  context.drawImage(photo, 0, 0, cut.width, cut.height)
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cut)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)

  const place = (name: string) => gl.getUniformLocation(program, name)
  const spots = Object.fromEntries(
    ['size', 'ratio', 'shore', 'peakWidth', 'time', 'calm', 'stars', 'sky', 'low', 'snow', 'shade', 'glow', 'sun', 'moon', 'drops'].map((name) => [name, place(name)]),
  )

  return function draw(hour: number, time: number, calm: number, drops: Drop[]) {
    const { clientWidth: width, clientHeight: height } = canvas
    const ratio = Math.min(devicePixelRatio, 1.5)
    const [w, h] = [Math.round(width * ratio), Math.round(height * ratio)]
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
    }
    gl.viewport(0, 0, w, h)
    const shore = height * SHORE
    const peakWidth = Math.max(width, 736)
    const climb = Math.sin((Math.PI * (hour - 6)) / 12)
    const mood = moodAt(hour)
    gl.uniform2f(spots.size, width, height)
    gl.uniform1f(spots.ratio, ratio)
    gl.uniform1f(spots.shore, shore)
    gl.uniform1f(spots.peakWidth, peakWidth)
    gl.uniform1f(spots.time, time)
    gl.uniform1f(spots.calm, calm)
    gl.uniform1f(spots.stars, Math.min(1, Math.max(0, (-climb - 0.06) * 4)))
    gl.uniform2f(spots.sun, (width * (hour - FIRST)) / (LAST - FIRST), shore - peakWidth * 0.03 - climb * (shore - peakWidth * 0.03 - 44))
    gl.uniform2f(spots.moon, width * 0.68, Math.max(40, shore * 0.2))
    for (const name of ['sky', 'low', 'snow', 'shade', 'glow'] as const) gl.uniform3fv(spots[name], mood[name])
    const data = new Float32Array(36).fill(-1)
    drops.slice(-12).forEach(({ x, y, born }, i) => data.set([x, y, time - born], i * 3))
    gl.uniform3fv(spots.drops, data)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
}
