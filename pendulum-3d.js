/**
 * Pendulum3DRenderer
 * Zero-dependency WebGL glossy beveled 3D logo tile + eyelet torus + studio clearcoat shader,
 * synchronized subpixel-exact with a 2D cord & soft cast-shadow canvas (plus automatic 2D fallback).
 */
(function (global) {
  'use strict';

  // ---- Minimal 4x4 Column-Major Matrix Math ----
  function mat4Identity() {
    return new Float32Array([
      1, 0, 0, 0,
      0, 1, 0, 0,
      0, 0, 1, 0,
      0, 0, 0, 1
    ]);
  }

  function mat4Multiply(a, b) {
    const out = new Float32Array(16);
    for (let col = 0; col < 4; col++) {
      const b0 = b[col * 4];
      const b1 = b[col * 4 + 1];
      const b2 = b[col * 4 + 2];
      const b3 = b[col * 4 + 3];
      out[col * 4]     = a[0] * b0 + a[4] * b1 + a[8]  * b2 + a[12] * b3;
      out[col * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9]  * b2 + a[13] * b3;
      out[col * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
      out[col * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
    }
    return out;
  }

  function mat4Perspective(fovRad, aspect, near, far) {
    const f = 1.0 / Math.tan(fovRad * 0.5);
    const nf = 1.0 / (near - far);
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (far + near) * nf, -1,
      0, 0, (2 * far * near) * nf, 0
    ]);
  }

  function mat4Translate(x, y, z) {
    return new Float32Array([
      1, 0, 0, 0,
      0, 1, 0, 0,
      0, 0, 1, 0,
      x, y, z, 1
    ]);
  }

  function mat4Scale(s) {
    return new Float32Array([
      s, 0, 0, 0,
      0, s, 0, 0,
      0, 0, s, 0,
      0, 0, 0, 1
    ]);
  }

  function mat4RotateX(rad) {
    const c = Math.cos(rad);
    const s = Math.sin(rad);
    return new Float32Array([
      1, 0, 0, 0,
      0, c, s, 0,
      0, -s, c, 0,
      0, 0, 0, 1
    ]);
  }

  function mat4RotateY(rad) {
    const c = Math.cos(rad);
    const s = Math.sin(rad);
    return new Float32Array([
      c, 0, -s, 0,
      0, 1, 0, 0,
      s, 0, c, 0,
      0, 0, 0, 1
    ]);
  }

  function mat4RotateZ(rad) {
    const c = Math.cos(rad);
    const s = Math.sin(rad);
    return new Float32Array([
      c, s, 0, 0,
      -s, c, 0, 0,
      0, 0, 1, 0,
      0, 0, 0, 1
    ]);
  }

  function mat4TransformPoint(m, x, y, z) {
    const rx = m[0] * x + m[4] * y + m[8]  * z + m[12];
    const ry = m[1] * x + m[5] * y + m[9]  * z + m[13];
    const rz = m[2] * x + m[6] * y + m[10] * z + m[14];
    const rw = m[3] * x + m[7] * y + m[11] * z + m[15];
    return [rx / rw, ry / rw, rz / rw];
  }

  function hexToRgb01(hex) {
    const clean = (hex || '#222222').replace('#', '').trim();
    const full = clean.length === 3
      ? clean.split('').map((c) => c + c).join('')
      : clean.padEnd(6, '0').slice(0, 6);
    const num = parseInt(full, 16);
    return [
      ((num >> 16) & 255) / 255,
      ((num >> 8) & 255) / 255,
      (num & 255) / 255
    ];
  }

  function colorLuminance(hex) {
    const [r, g, b] = hexToRgb01(hex);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  // ---- Procedural Rounded-Bevel Tile + Eyelet Torus Mesh ----
  function buildTileGeometry() {
    const positions = [];
    const normals = [];
    const uvs = [];
    const parts = []; // 0 = bevel/side, 1 = front/back logo face, 2 = eyelet loop
    const indices = [];

    const S = 1.0;        // Half width/height
    const Rc = 0.27;      // Corner radius in XY
    const D = 0.21;       // Half thickness in Z
    const Rb = 0.08;      // Bevel radius
    const cornerSegs = 14;
    const bevelSegs = 6;

    // 1. Sample 2D rounded-square perimeter CCW
    const perim = [];
    const inner = S - Rc;
    const corners = [
      { cx: inner, cy: inner, a0: 0, a1: Math.PI * 0.5 },
      { cx: -inner, cy: inner, a0: Math.PI * 0.5, a1: Math.PI },
      { cx: -inner, cy: -inner, a0: Math.PI, a1: Math.PI * 1.5 },
      { cx: inner, cy: -inner, a0: Math.PI * 1.5, a1: Math.PI * 2.0 }
    ];

    for (let c = 0; c < 4; c++) {
      const { cx, cy, a0, a1 } = corners[c];
      for (let i = 0; i <= cornerSegs; i++) {
        const a = a0 + ((a1 - a0) * i) / cornerSegs;
        const nx = Math.cos(a);
        const ny = Math.sin(a);
        perim.push({
          x: cx + Rc * nx,
          y: cy + Rc * ny,
          nx,
          ny
        });
      }
    }
    const P = perim.length;

    // 2. Build Z-profile rings from back cap to front cap
    const rings = [];
    // Back bevel: phi 0 -> pi/2
    for (let k = 0; k <= bevelSegs; k++) {
      const phi = (Math.PI * 0.5 * k) / bevelSegs;
      rings.push({
        inset: Rb * (1 - Math.sin(phi)),
        z: -(D - Rb) - Rb * Math.cos(phi),
        nXY: Math.sin(phi),
        nZ: -Math.cos(phi)
      });
    }
    // Front bevel: phi 0 -> pi/2
    for (let k = 0; k <= bevelSegs; k++) {
      const phi = (Math.PI * 0.5 * k) / bevelSegs;
      rings.push({
        inset: Rb * (1 - Math.cos(phi)),
        z: (D - Rb) + Rb * Math.sin(phi),
        nXY: Math.cos(phi),
        nZ: Math.sin(phi)
      });
    }

    function pushVert(x, y, z, nx, ny, nz, u, v, part) {
      const idx = positions.length / 3;
      positions.push(x, y, z);
      normals.push(nx, ny, nz);
      uvs.push(u, v);
      parts.push(part);
      return idx;
    }

    const ringStartIndices = [];
    for (let r = 0; r < rings.length; r++) {
      const { inset, z, nXY, nZ } = rings[r];
      ringStartIndices.push(positions.length / 3);
      for (let i = 0; i < P; i++) {
        const pt = perim[i];
        const x = pt.x - pt.nx * inset;
        const y = pt.y - pt.ny * inset;
        pushVert(
          x, y, z,
          pt.nx * nXY, pt.ny * nXY, nZ,
          x / (2 * S) + 0.5,
          0.5 - y / (2 * S),
          0.0
        );
      }
    }

    // Connect rings into quads (CCW outward)
    for (let r = 0; r < rings.length - 1; r++) {
      const r0 = ringStartIndices[r];
      const r1 = ringStartIndices[r + 1];
      for (let i = 0; i < P; i++) {
        const next = (i + 1) % P;
        const a = r0 + i;
        const b = r0 + next;
        const c = r1 + next;
        const d = r1 + i;
        indices.push(a, b, c, a, c, d);
      }
    }

    // 3. Front Flat Cap (clean planar UVs, part = 1.0)
    const frontCenter = pushVert(0, 0, D, 0, 0, 1, 0.5, 0.5, 1.0);
    const frontEdgeStart = positions.length / 3;
    for (let i = 0; i < P; i++) {
      const pt = perim[i];
      const x = pt.x - pt.nx * Rb;
      const y = pt.y - pt.ny * Rb;
      pushVert(
        x, y, D,
        0, 0, 1,
        x / (2 * S) + 0.5,
        0.5 - y / (2 * S),
        1.0
      );
    }
    for (let i = 0; i < P; i++) {
      const next = (i + 1) % P;
      indices.push(frontCenter, frontEdgeStart + i, frontEdgeStart + next);
    }

    // 4. Back Flat Cap (mirrored U so back also reads upright if spun 180deg)
    const backCenter = pushVert(0, 0, -D, 0, 0, -1, 0.5, 0.5, 1.0);
    const backEdgeStart = positions.length / 3;
    for (let i = 0; i < P; i++) {
      const pt = perim[i];
      const x = pt.x - pt.nx * Rb;
      const y = pt.y - pt.ny * Rb;
      pushVert(
        x, y, -D,
        0, 0, -1,
        0.5 - x / (2 * S),
        0.5 - y / (2 * S),
        1.0
      );
    }
    for (let i = 0; i < P; i++) {
      const next = (i + 1) % P;
      indices.push(backCenter, backEdgeStart + next, backEdgeStart + i);
    }

    // 5. Top Eyelet Ring (3D Torus sitting cleanly at top edge of tile)
    const torusMajor = 0.145;
    const torusMinor = 0.044;
    const torusCenterY = S + 0.055;
    const uSegs = 28;
    const vSegs = 14;
    const torusStart = positions.length / 3;

    for (let iu = 0; iu <= uSegs; iu++) {
      const u = (Math.PI * 2 * iu) / uSegs;
      const cu = Math.cos(u);
      const su = Math.sin(u);
      for (let iv = 0; iv <= vSegs; iv++) {
        const v = (Math.PI * 2 * iv) / vSegs;
        const cv = Math.cos(v);
        const sv = Math.sin(v);
        const rad = torusMajor + torusMinor * cv;
        const x = rad * cu;
        const y = torusCenterY + rad * su;
        const z = torusMinor * sv;
        pushVert(x, y, z, cv * cu, cv * su, sv, 0.5, 0.5, 2.0);
      }
    }

    const stride = vSegs + 1;
    for (let iu = 0; iu < uSegs; iu++) {
      for (let iv = 0; iv < vSegs; iv++) {
        const a = torusStart + iu * stride + iv;
        const b = torusStart + (iu + 1) * stride + iv;
        const c = torusStart + (iu + 1) * stride + (iv + 1);
        const d = torusStart + iu * stride + (iv + 1);
        indices.push(a, b, c, a, c, d);
      }
    }

    return {
      positions: new Float32Array(positions),
      normals: new Float32Array(normals),
      uvs: new Float32Array(uvs),
      parts: new Float32Array(parts),
      indices: new Uint16Array(indices),
      eyeletAnchorY: torusCenterY + torusMajor * 0.92
    };
  }

  // ---- Studio Clearcoat Shaders ----
  const VERT_SRC = `
    attribute vec3 aPosition;
    attribute vec3 aNormal;
    attribute vec2 aUv;
    attribute float aPart;

    uniform mat4 uModel;
    uniform mat4 uViewProj;

    varying vec3 vWorldPos;
    varying vec3 vWorldNormal;
    varying vec2 vUv;
    varying float vPart;

    void main() {
      vec4 worldPos = uModel * vec4(aPosition, 1.0);
      vWorldPos = worldPos.xyz;
      vWorldNormal = normalize(mat3(uModel) * aNormal);
      vUv = aUv;
      vPart = aPart;
      gl_Position = uViewProj * worldPos;
    }
  `;

  const FRAG_SRC = `
    precision highp float;

    varying vec3 vWorldPos;
    varying vec3 vWorldNormal;
    varying vec2 vUv;
    varying float vPart;

    uniform vec3 uCameraPos;
    uniform vec3 uTileColor;
    uniform vec3 uBounceColor;
    uniform sampler2D uLogoTex;

    void main() {
      vec3 N = normalize(vWorldNormal);
      vec3 V = normalize(uCameraPos - vWorldPos);

      // Base material color
      vec3 albedo = uTileColor;
      float isEyelet = step(1.5, vPart);
      float isFace = step(0.5, vPart) * (1.0 - isEyelet);

      if (isFace > 0.5) {
        vec4 tex = texture2D(uLogoTex, vUv);
        albedo = mix(albedo, tex.rgb, tex.a);
      } else if (isEyelet > 0.5) {
        // Slightly satin metallic eyelet derived from tile color
        albedo = mix(uTileColor, vec3(0.28, 0.28, 0.30), 0.28);
      }

      // Studio light directions
      vec3 Lkey = normalize(vec3(-0.46, 0.78, 0.92));
      vec3 Lfill = normalize(vec3(0.68, -0.34, 0.62));
      vec3 Lrim = normalize(vec3(0.18, 0.95, -0.35));

      // Wrap diffuse for silky ceramic/lacquer falloff
      float diffKey = clamp((dot(N, Lkey) + 0.22) / 1.22, 0.0, 1.0);
      float diffFill = max(dot(N, Lfill), 0.0);
      float hemi = 0.5 + 0.5 * N.y;

      // Ambient hemisphere + subtle room color bounce (preserves deep rich darks)
      vec3 ambient = albedo * mix(vec3(0.18), vec3(0.36), hemi)
                   + albedo * uBounceColor * (0.05 + 0.14 * diffFill);

      // Main key diffuse
      vec3 diffuse = albedo * vec3(1.02, 1.0, 0.98) * diffKey * 0.72;

      // Dual-lobe specular: subtle satin sheen + crisp glossy clearcoat reflection
      vec3 Hkey = normalize(Lkey + V);
      float specSoft = pow(max(dot(N, Hkey), 0.0), 28.0) * 0.12;
      float specCoat = pow(max(dot(N, Hkey), 0.0), 120.0) * (isEyelet > 0.5 ? 0.72 : 0.48);

      vec3 Hrim = normalize(Lrim + V);
      float specRim = pow(max(dot(N, Hrim), 0.0), 48.0) * 0.30;

      // Procedural overhead studio softbox reflection across curved bevels
      vec3 R = reflect(-V, N);
      float softbox = smoothstep(0.30, 0.76, R.y) * smoothstep(-0.30, 0.58, R.z);
      float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.6);

      float bevelMask = 1.0 - isFace;
      vec3 envSpec = mix(vec3(0.96, 0.98, 1.0), uBounceColor * 0.45 + 0.55, 0.25)
                   * (softbox * (0.08 + 0.30 * fresnel + 0.14 * bevelMask) + fresnel * 0.14);

      // Subtle crisp edge glint separating dark bevels from dark backgrounds
      vec3 bevelBoost = vec3(1.0) * fresnel * bevelMask * 0.22;

      vec3 color = ambient + diffuse + vec3(specSoft + specCoat + specRim) + envSpec + bevelBoost;

      // True ACES-inspired filmic curve: preserves deep rich blacks, rolls off bright highlights smoothly
      color = (color * (2.51 * color + 0.03)) / (color * (2.43 * color + 0.59) + 0.14);
      color = clamp(color, 0.0, 1.0);

      gl_FragColor = vec4(color, 1.0);
    }
  `;

  function compileShader(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error('Shader compile error:', gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  class Pendulum3DRenderer {
    constructor(tileCanvas, cordCanvas) {
      this.tileCanvas = tileCanvas;
      this.cordCanvas = cordCanvas;
      this.cordCtx = cordCanvas.getContext('2d');

      this.width = 1;
      this.height = 1;
      this.dpr = 1;
      this.camZ = 10.5;
      this.fovRad = (34 * Math.PI) / 180;

      // Offscreen 512x512 logo texture canvas
      this.logoCanvas = document.createElement('canvas');
      this.logoCanvas.width = 512;
      this.logoCanvas.height = 512;
      this.logoCtx = this.logoCanvas.getContext('2d');

      this.tileColor = '#241008';
      this.bounceColor = '#ff5c28';
      this.uploadedImage = null;

      this.geometry = buildTileGeometry();
      this.useWebGL = this._initWebGL();
      if (!this.useWebGL) {
        this.fallbackCtx = tileCanvas.getContext('2d');
      }
    }

    _initWebGL() {
      let gl = null;
      try {
        gl = this.tileCanvas.getContext('webgl', {
          alpha: true,
          antialias: true,
          depth: true,
          premultipliedAlpha: true,
          powerPreference: 'high-performance'
        });
      } catch (_) {
        gl = null;
      }
      if (!gl) return false;

      const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
      if (!vs || !fs) return false;

      const prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        return false;
      }

      this.gl = gl;
      this.program = prog;

      const g = this.geometry;
      this.buffers = {
        pos: this._createBuffer(gl.ARRAY_BUFFER, g.positions),
        norm: this._createBuffer(gl.ARRAY_BUFFER, g.normals),
        uv: this._createBuffer(gl.ARRAY_BUFFER, g.uvs),
        part: this._createBuffer(gl.ARRAY_BUFFER, g.parts),
        idx: this._createBuffer(gl.ELEMENT_ARRAY_BUFFER, g.indices)
      };
      this.indexCount = g.indices.length;

      this.attribs = {
        pos: gl.getAttribLocation(prog, 'aPosition'),
        norm: gl.getAttribLocation(prog, 'aNormal'),
        uv: gl.getAttribLocation(prog, 'aUv'),
        part: gl.getAttribLocation(prog, 'aPart')
      };

      this.uniforms = {
        model: gl.getUniformLocation(prog, 'uModel'),
        viewProj: gl.getUniformLocation(prog, 'uViewProj'),
        cameraPos: gl.getUniformLocation(prog, 'uCameraPos'),
        tileColor: gl.getUniformLocation(prog, 'uTileColor'),
        bounceColor: gl.getUniformLocation(prog, 'uBounceColor'),
        logoTex: gl.getUniformLocation(prog, 'uLogoTex')
      };

      this.texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, this.texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

      gl.enable(gl.DEPTH_TEST);
      gl.enable(gl.CULL_FACE);
      gl.cullFace(gl.BACK);

      return true;
    }

    _createBuffer(target, data) {
      const gl = this.gl;
      const buf = gl.createBuffer();
      gl.bindBuffer(target, buf);
      gl.bufferData(target, data, gl.STATIC_DRAW);
      return buf;
    }

    resize(width, height) {
      this.width = Math.max(1, width);
      this.height = Math.max(1, height);
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);

      const pw = Math.round(this.width * this.dpr);
      const ph = Math.round(this.height * this.dpr);

      this.tileCanvas.width = pw;
      this.tileCanvas.height = ph;
      this.cordCanvas.width = pw;
      this.cordCanvas.height = ph;

      if (this.useWebGL) {
        this.gl.viewport(0, 0, pw, ph);
      }
      this.cordCtx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      if (!this.useWebGL && this.fallbackCtx) {
        this.fallbackCtx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      }
    }

    /**
     * Updates the 512x512 artwork rendered on the glossy tile face.
     * mode: 'mark' | 'letters' | 'image'
     */
    updateTileArtwork({ mode, letters, tileColor, accentColor, imageEl }) {
      this.tileColor = tileColor || '#241008';
      const ctx = this.logoCtx;
      const size = 512;
      ctx.clearRect(0, 0, size, size);

      const isLightTile = colorLuminance(this.tileColor) > 0.48;
      const fg = isLightTile ? '#141416' : '#f8f6f2';
      const accent = accentColor || (isLightTile ? '#ff5c28' : '#ff6b35');

      if (mode === 'image' && imageEl) {
        // Clip softly inside tile face padding
        const pad = 64;
        const box = size - pad * 2;
        const r = 48;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(pad + r, pad);
        ctx.arcTo(pad + box, pad, pad + box, pad + box, r);
        ctx.arcTo(pad + box, pad + box, pad, pad + box, r);
        ctx.arcTo(pad, pad + box, pad, pad, r);
        ctx.arcTo(pad, pad, pad + box, pad, r);
        ctx.closePath();
        ctx.clip();

        const imgAspect = imageEl.naturalWidth / Math.max(1, imageEl.naturalHeight);
        let dw = box;
        let dh = box;
        let dx = pad;
        let dy = pad;
        if (imgAspect > 1) {
          dw = box * imgAspect;
          dx = pad - (dw - box) * 0.5;
        } else {
          dh = box / imgAspect;
          dy = pad - (dh - box) * 0.5;
        }
        ctx.drawImage(imageEl, dx, dy, dw, dh);
        ctx.restore();
      } else if (mode === 'mark') {
        // Signature Orbit Eye geometric emblem (sharp vector on glossy dark tile)
        ctx.save();
        ctx.translate(size * 0.5, size * 0.5);

        // Outer lens almond
        ctx.beginPath();
        ctx.moveTo(-152, 0);
        ctx.bezierCurveTo(-92, -108, 92, -108, 152, 0);
        ctx.bezierCurveTo(92, 108, -92, 108, -152, 0);
        ctx.closePath();
        ctx.fillStyle = fg;
        ctx.fill();

        // Inner iris circle
        ctx.beginPath();
        ctx.arc(0, 0, 56, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();

        // Pupil dot
        ctx.beginPath();
        ctx.arc(0, 0, 24, 0, Math.PI * 2);
        ctx.fillStyle = this.tileColor;
        ctx.fill();

        // Crisp highlight speck
        ctx.beginPath();
        ctx.arc(-16, -16, 8, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.restore();
      } else {
        // Bold geometric monogram letters
        const text = (letters || 'O').trim().slice(0, 4).toUpperCase();
        const len = text.length;
        const fontSize = len <= 1 ? 248 : len === 2 ? 190 : len === 3 ? 136 : 108;

        ctx.save();
        ctx.fillStyle = accentColor && !isLightTile && accentColor !== this.tileColor && colorLuminance(accentColor) > 0.45
          ? accentColor
          : fg;
        ctx.font = `900 ${fontSize}px "Archivo Black", "Arial Black", "Inter", system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, size * 0.5, size * 0.53);
        ctx.restore();
      }

      if (this.useWebGL) {
        const gl = this.gl;
        gl.bindTexture(gl.TEXTURE_2D, this.texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.logoCanvas);
        gl.generateMipmap(gl.TEXTURE_2D);
      }
    }

    /**
     * Renders both the 3D tile (WebGL) and synchronized 2D cord + soft drop shadow.
     */
    render(state) {
      const {
        pivotX,
        pivotY,
        tileX,
        tileY,
        tileRadiusPx,
        tileColor,
        bounceColor,
        cordColor,
        rotZ,
        rotY,
        rotX,
        hoverScale,
        dragLift
      } = state;

      this.tileColor = tileColor;
      this.bounceColor = bounceColor;

      // Visible world height at z = 0
      const visH = 2 * this.camZ * Math.tan(this.fovRad * 0.5);
      const aspect = this.width / this.height;
      const visW = visH * aspect;

      // Convert pixel center & radius into world coordinates at z = 0
      const worldX = (tileX / this.width - 0.5) * visW;
      const worldY = (0.5 - tileY / this.height) * visH;
      const worldZ = dragLift * 0.65;
      const scaleWorld = (tileRadiusPx / this.height) * visH * hoverScale;

      // Compose model matrix: Translate * RotZ * RotY * RotX * Scale
      let model = mat4Translate(worldX, worldY, worldZ);
      model = mat4Multiply(model, mat4RotateZ(rotZ));
      model = mat4Multiply(model, mat4RotateY(rotY));
      model = mat4Multiply(model, mat4RotateX(rotX));
      model = mat4Multiply(model, mat4Scale(scaleWorld));

      const view = mat4Translate(0, 0, -this.camZ);
      const proj = mat4Perspective(this.fovRad, aspect, 0.5, 40.0);
      const viewProj = mat4Multiply(proj, view);
      const mvp = mat4Multiply(viewProj, model);

      // Project exact 3D top eyelet point into screen space for pixel-locked cord attachment
      const ndcEye = mat4TransformPoint(mvp, 0, this.geometry.eyeletAnchorY, 0);
      const eyeletScreenX = (ndcEye[0] * 0.5 + 0.5) * this.width;
      const eyeletScreenY = (0.5 - ndcEye[1] * 0.5) * this.height;

      // 1. Draw 2D Soft Cast Shadow + Taut Cord
      this._drawCordAndShadow({
        pivotX,
        pivotY,
        eyeletX: eyeletScreenX,
        eyeletY: eyeletScreenY,
        tileX,
        tileY,
        tileRadiusPx: tileRadiusPx * hoverScale,
        rotZ,
        dragLift,
        cordColor
      });

      // 2. Render 3D Tile (WebGL or 2D fallback)
      if (this.useWebGL) {
        this._renderWebGL(model, viewProj);
      } else {
        this._renderFallback2D(tileX, tileY, tileRadiusPx * hoverScale, rotZ, rotY);
      }
    }

    _drawCordAndShadow({
      pivotX,
      pivotY,
      eyeletX,
      eyeletY,
      tileX,
      tileY,
      tileRadiusPx,
      rotZ,
      dragLift,
      cordColor
    }) {
      const ctx = this.cordCtx;
      ctx.clearRect(0, 0, this.width, this.height);

      // Soft cast shadow on the backdrop plane (shifts subtly down-right from studio key light)
      const shadowShiftX = 16 + dragLift * 14;
      const shadowShiftY = 26 + dragLift * 22;
      const shadowSize = tileRadiusPx * 1.92;
      const shadowR = shadowSize * 0.27;

      ctx.save();
      ctx.translate(tileX + shadowShiftX, tileY + shadowShiftY);
      ctx.rotate(-rotZ);
      ctx.shadowColor = 'rgba(0, 0, 0, 0.28)';
      ctx.shadowBlur = 34 + dragLift * 18;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
      this._roundRectPath(ctx, -shadowSize * 0.5, -shadowSize * 0.5, shadowSize, shadowSize, shadowR);
      ctx.fill();
      ctx.restore();

      // Subtle cord cast shadow
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pivotX + 8, pivotY + 12);
      ctx.lineTo(eyeletX + 8, eyeletY + 12);
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.14)';
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Main crisp taut cord locked directly into the 3D eyelet
      ctx.beginPath();
      ctx.moveTo(pivotX, pivotY);
      ctx.lineTo(eyeletX, eyeletY);
      ctx.strokeStyle = cordColor;
      ctx.lineWidth = 2.1;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Tiny knot cap where cord meets eyelet ring
      ctx.beginPath();
      ctx.arc(eyeletX, eyeletY, 2.8, 0, Math.PI * 2);
      ctx.fillStyle = cordColor;
      ctx.fill();
      ctx.restore();
    }

    _renderWebGL(model, viewProj) {
      const gl = this.gl;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      gl.useProgram(this.program);

      gl.bindBuffer(gl.ARRAY_BUFFER, this.buffers.pos);
      gl.enableVertexAttribArray(this.attribs.pos);
      gl.vertexAttribPointer(this.attribs.pos, 3, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, this.buffers.norm);
      gl.enableVertexAttribArray(this.attribs.norm);
      gl.vertexAttribPointer(this.attribs.norm, 3, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, this.buffers.uv);
      gl.enableVertexAttribArray(this.attribs.uv);
      gl.vertexAttribPointer(this.attribs.uv, 2, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, this.buffers.part);
      gl.enableVertexAttribArray(this.attribs.part);
      gl.vertexAttribPointer(this.attribs.part, 1, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.buffers.idx);

      gl.uniformMatrix4fv(this.uniforms.model, false, model);
      gl.uniformMatrix4fv(this.uniforms.viewProj, false, viewProj);
      gl.uniform3f(this.uniforms.cameraPos, 0, 0, this.camZ);

      const tc = hexToRgb01(this.tileColor);
      const bc = hexToRgb01(this.bounceColor);
      gl.uniform3f(this.uniforms.tileColor, tc[0], tc[1], tc[2]);
      gl.uniform3f(this.uniforms.bounceColor, bc[0], bc[1], bc[2]);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, this.texture);
      gl.uniform1i(this.uniforms.logoTex, 0);

      gl.drawElements(gl.TRIANGLES, this.indexCount, gl.UNSIGNED_SHORT, 0);
    }

    _renderFallback2D(tileX, tileY, r, rotZ, rotY) {
      const ctx = this.fallbackCtx;
      if (!ctx) return;
      ctx.clearRect(0, 0, this.width, this.height);

      const size = r * 2;
      const radius = size * 0.27;
      const scaleX = Math.max(0.2, Math.abs(Math.cos(rotY)));

      ctx.save();
      ctx.translate(tileX, tileY);
      ctx.rotate(-rotZ);
      ctx.scale(scaleX, 1);

      // Eyelet ring
      ctx.beginPath();
      ctx.arc(0, -r - r * 0.08, r * 0.14, 0, Math.PI * 2);
      ctx.strokeStyle = this.tileColor;
      ctx.lineWidth = r * 0.08;
      ctx.stroke();

      // Glossy beveled body
      this._roundRectPath(ctx, -r, -r, size, size, radius);
      ctx.fillStyle = this.tileColor;
      ctx.fill();

      // Subtle glossy gradient sheen
      const sheen = ctx.createLinearGradient(-r, -r, r, r);
      sheen.addColorStop(0, 'rgba(255,255,255,0.26)');
      sheen.addColorStop(0.38, 'rgba(255,255,255,0.04)');
      sheen.addColorStop(0.7, 'rgba(0,0,0,0.08)');
      sheen.addColorStop(1, 'rgba(255,255,255,0.12)');
      ctx.fillStyle = sheen;
      ctx.fill();

      // Logo texture
      ctx.drawImage(this.logoCanvas, -r, -r, size, size);

      // Specular rim
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    _roundRectPath(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }
  }

  global.Pendulum3DRenderer = Pendulum3DRenderer;
})(window);
