// Shader Animation Background — converted from React/Three.js component
(function () {
  var container = document.getElementById('hero-gallery');
  if (!container) return;

  // Check WebGL
  try {
    var testCanvas = document.createElement('canvas');
    if (!testCanvas.getContext('webgl') && !testCanvas.getContext('experimental-webgl')) return;
  } catch (e) { return; }

  var camera = new THREE.Camera();
  camera.position.z = 1;

  var scene = new THREE.Scene();

  var geometry = new THREE.PlaneBufferGeometry(2, 2);

  var uniforms = {
    time: { type: 'f', value: 1.0 },
    resolution: { type: 'v2', value: new THREE.Vector2() }
  };

  var vertexShader = [
    'void main() {',
    '  gl_Position = vec4( position, 1.0 );',
    '}'
  ].join('\n');

  var fragmentShader = [
    '#define TWO_PI 6.2831853072',
    '#define PI 3.14159265359',
    '',
    'precision highp float;',
    'uniform vec2 resolution;',
    'uniform float time;',
    '',
    'float random (in float x) {',
    '    return fract(sin(x)*1e4);',
    '}',
    'float random (vec2 st) {',
    '    return fract(sin(dot(st.xy,',
    '                         vec2(12.9898,78.233)))*',
    '        43758.5453123);',
    '}',
    '',
    'void main(void) {',
    '  vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);',
    '',
    '  vec2 fMosaicScal = vec2(4.0, 2.0);',
    '  vec2 vScreenSize = vec2(256,256);',
    '  uv.x = floor(uv.x * vScreenSize.x / fMosaicScal.x) / (vScreenSize.x / fMosaicScal.x);',
    '  uv.y = floor(uv.y * vScreenSize.y / fMosaicScal.y) / (vScreenSize.y / fMosaicScal.y);',
    '',
    '  float t = time*0.06+random(uv.x)*0.4;',
    '  float lineWidth = 0.0008;',
    '',
    '  vec3 color = vec3(0.0);',
    '  for(int j = 0; j < 3; j++){',
    '    for(int i=0; i < 5; i++){',
    '      color[j] += lineWidth*float(i*i) / abs(fract(t - 0.01*float(j)+float(i)*0.01)*1.0 - length(uv));',
    '    }',
    '  }',
    '',
    '  gl_FragColor = vec4(color[2],color[1],color[0],1.0);',
    '}'
  ].join('\n');

  var material = new THREE.ShaderMaterial({
    uniforms: uniforms,
    vertexShader: vertexShader,
    fragmentShader: fragmentShader
  });

  var mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  var renderer = new THREE.WebGLRenderer();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  function onResize() {
    var w = container.clientWidth;
    var h = container.clientHeight;
    renderer.setSize(w, h);
    uniforms.resolution.value.x = renderer.domElement.width;
    uniforms.resolution.value.y = renderer.domElement.height;
  }
  onResize();
  window.addEventListener('resize', onResize);

  function animate() {
    requestAnimationFrame(animate);
    uniforms.time.value += 0.05;
    renderer.render(scene, camera);
  }
  animate();
})();
