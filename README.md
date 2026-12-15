# TONTIRNAK — estimacion_plan V01

Visor experimental de PDF vectorial para estimación de construcción.

## Publicación
Descomprime el ZIP y sube index.html, style.css, app.js, vector-reader.js y README.md a la raíz de tu repositorio. En Settings > Pages selecciona Deploy from a branch, main, / (root), Save. Abre el enlace publicado. Requiere internet para descargar PDF.js 4.10.38 desde jsDelivr. Los PDF se procesan localmente en el navegador.

## Prueba
Abre un plano digital. Cambia de página, usa +/− y desactiva PDF original para ver los trazados. El contador incluye segmentos rectos y curvas de cada página, no paredes identificadas. Un escaneo puede no tener vectores.

## Límites
No interpreta recortes, máscaras, capas ocultas, patrones ni contornos de texto de forma completa. Puede incluir geometría superpuesta o no visible. No tiene calibración, medición ni selección. No es aún una herramienta de cantidades verificadas. PDF.js está fijado a una versión compatible con el formato del extractor; se debe revisar antes de actualizar. Prueba en planos reales pendiente.
