import { useEffect, useRef } from 'react';

/**
 * WebGL GLSL Procedural Cloud & Shan-Shui Horizon Mist Shader.
 * Drifts smoothly and responds to vertical scroll camera progression & realm tint.
 */
export default function WebGLMistShader({ scrollProgress = 0, mistColor = [16, 185, 129], mistAmount = 0.48 }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({ scrollProgress, mistColor, mistAmount });
  stateRef.current = { scrollProgress, mistColor, mistAmount };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false });
    if (!gl) {
      canvas.style.display = 'none';
      return undefined;
    }

    const compile = (type, src) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        throw new Error('Shader compile failed');
      }
      return shader;
    };

    let program;
    try {
      program = gl.createProgram();
      gl.attachShader(
        program,
        compile(gl.VERTEX_SHADER, 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }')
      );
      gl.attachShader(
        program,
        compile(
          gl.FRAGMENT_SHADER,
          `precision mediump float;
          uniform sampler2D uNoise;
          uniform vec2 res;
          uniform float t;
          uniform float camY;
          uniform vec3 col;
          uniform float amt;
          void main() {
            vec2 q = gl_FragCoord.xy / res.y;
            float y = gl_FragCoord.y / res.y;
            vec2 p = q * vec2(0.18, 0.42) - vec2(0.0, camY * 0.22);
            vec2 w = texture2D(uNoise, p + vec2(t * 0.0024, 0.0)).rg;
            float f = texture2D(uNoise, p * 1.38 + (w - 0.5) * 0.28 + vec2(t * 0.0036, t * 0.0008)).b;
            float lowMist = smoothstep(0.02, 0.22, y) * smoothstep(0.58, 0.26, y);
            float highMist = smoothstep(0.68, 0.80, y) * smoothstep(0.98, 0.84, y) * 0.45;
            float a = smoothstep(0.32, 0.78, f) * (lowMist + highMist) * amt;
            gl_FragColor = vec4(col * a, a);
          }`
        )
      );
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        throw new Error('Program link failed');
      }
    } catch {
      canvas.style.display = 'none';
      return undefined;
    }

    gl.useProgram(program);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    // Procedural tileable 128x128 fractal noise texture
    const noiseBytes = new Uint8Array(128 * 128 * 4);
    const hash = (seed) => {
      const arr = new Float32Array(16384);
      let s = seed | 0;
      for (let i = 0; i < arr.length; i += 1) {
        s = (s + 0x6d2b79f5) | 0;
        let x = Math.imul(s ^ (s >>> 15), 1 | s);
        x ^= x + Math.imul(x ^ (x >>> 7), 61 | x);
        arr[i] = ((x ^ (x >>> 14)) >>> 0) / 0x100000000;
      }
      return arr;
    };
    const sample = (arr, u, v, period) => {
      const x = ((u * period) % period + period) % period;
      const y = ((v * period) % period + period) % period;
      const x0 = Math.floor(x);
      const y0 = Math.floor(y);
      const fx = x - x0;
      const fy = y - y0;
      const sx = fx * fx * (3 - 2 * fx);
      const sy = fy * fy * (3 - 2 * fy);
      const i00 = (y0 % 128) * 128 + (x0 % 128);
      const i10 = (y0 % 128) * 128 + ((x0 + 1) % period) % 128;
      const i01 = (((y0 + 1) % period) % 128) * 128 + (x0 % 128);
      const i11 = (((y0 + 1) % period) % 128) * 128 + ((x0 + 1) % period) % 128;
      const a = arr[i00] + (arr[i10] - arr[i00]) * sx;
      const b = arr[i01] + (arr[i11] - arr[i01]) * sx;
      return a + (b - a) * sy;
    };
    const a1 = hash(101);
    const a2 = hash(202);
    const a3 = hash(303);
    for (let y = 0; y < 128; y += 1) {
      for (let x = 0; x < 128; x += 1) {
        let r = 0;
        let g = 0;
        let b = 0;
        let amp = 0.5;
        let freq = 4;
        for (let oct = 0; oct < 4; oct += 1) {
          r += amp * sample(a1, x / 128, y / 128, freq);
          g += amp * sample(a2, x / 128, y / 128, freq);
          b += amp * sample(a3, x / 128, y / 128, freq);
          amp *= 0.5;
          freq *= 2;
        }
        const idx = (y * 128 + x) * 4;
        noiseBytes[idx] = Math.min(255, Math.max(0, Math.floor(r * 255)));
        noiseBytes[idx + 1] = Math.min(255, Math.max(0, Math.floor(g * 255)));
        noiseBytes[idx + 2] = Math.min(255, Math.max(0, Math.floor(b * 255)));
        noiseBytes[idx + 3] = 255;
      }
    }

    const tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 128, 128, 0, gl.RGBA, gl.UNSIGNED_BYTE, noiseBytes);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    const uRes = gl.getUniformLocation(program, 'res');
    const uT = gl.getUniformLocation(program, 't');
    const uCamY = gl.getUniformLocation(program, 'camY');
    const uCol = gl.getUniformLocation(program, 'col');
    const uAmt = gl.getUniformLocation(program, 'amt');
    const uNoise = gl.getUniformLocation(program, 'uNoise');
    gl.uniform1i(uNoise, 0);

    const resize = () => {
      canvas.width = Math.max(2, Math.floor(window.innerWidth * 0.22));
      canvas.height = Math.max(2, Math.floor(window.innerHeight * 0.22));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let lastDraw = -1000;
    const render = (now) => {
      if (now - lastDraw >= 66) {
        lastDraw = now;
        const { scrollProgress: sp, mistColor: mc, mistAmount: ma } = stateRef.current;
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform1f(uT, prefersReducedMotion ? 10 : now / 1000);
        gl.uniform1f(uCamY, sp * 2.4);
        gl.uniform3f(uCol, mc[0] / 255, mc[1] / 255, mc[2] / 255);
        gl.uniform1f(uAmt, ma);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      rafId = window.requestAnimationFrame(render);
    };
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 3,
      }}
    />
  );
}
