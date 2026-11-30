// ===== CONFIGURACIÓN =====
// Pega aquí la URL de tu modelo de Teachable Machine (debe terminar en "/")
const MODEL_URL = 'https://teachablemachine.withgoogle.com/models/edrcOOmUX/';

let classifier;
let video;
let resultados = [];          // [{label, confidence}, ...]
let etiqueta = 'Cargando modelo...';
let confianza = 0;

function preload() {
  classifier = ml5.imageClassifier(MODEL_URL + 'model.json');
}

function setup() {
  const lienzo = createCanvas(640, 560);
  lienzo.parent('contenedor');

  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();

  clasificar();
}

function clasificar() {
  classifier.classify(video, mostrarResultados);
}

function mostrarResultados(error, res) {
  if (error) {
    console.error(error);
    etiqueta = 'Error al clasificar';
    return;
  }
  resultados = res;
  etiqueta = res[0].label;
  confianza = res[0].confidence;
  clasificar(); // bucle continuo
}

function draw() {
  background(20, 22, 26);
  image(video, 0, 0, 640, 480);

  // Barras de probabilidad por clase (4 clases)
  const altoBarra = 18;
  resultados.forEach((r, i) => {
    const y = 488 + i * 17;
    fill(60);
    rect(10, y, 300, 12, 6);
    fill(i === 0 ? color(80, 200, 120) : color(110, 140, 220));
    rect(10, y, 300 * r.confidence, 12, 6);
    fill(255);
    textSize(12);
    textAlign(LEFT, CENTER);
    text(`${r.label}  ${(r.confidence * 100).toFixed(0)}%`, 320, y + 6);
  });

  // Etiqueta principal sobre el video
  fill(0, 160);
  noStroke();
  rect(0, 0, width, 44);
  fill(255);
  textSize(22);
  textAlign(CENTER, CENTER);
  text(`${etiqueta}  (${(confianza * 100).toFixed(0)}%)`, width / 2, 22);
}