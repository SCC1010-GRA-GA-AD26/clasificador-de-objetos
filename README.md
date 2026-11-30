# clasificador-de-objetos
unprograma que podra reconocer y clasificar objetos

Pasos

En https://teachablemachine.withgoogle.com/ crea un "Proyecto de imágenes" con 4 clases (ej. Lápiz, Celular, Botella, Llaves) y ~50-100 fotos por clase. Incluye variedad de ángulos y fondos.
Entrena y pulsa "Exportar modelo" > "Subir mi modelo" > copia el enlace.
Pega el enlace en MODEL_URL de sketch.js.
En VS Code, abre la carpeta y ejecuta con la extensión "Live Server" (clic derecho en index.html > Open with Live Server).
Publica: arrastra la carpeta a https://app.netlify.com/drop (o sube a GitHub y conéctalo en Netlify).
