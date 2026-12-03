# ArteFacto

Landing estática en HTML, CSS y JavaScript. No requiere instalar dependencias ni compilar.

## Previsualización

Abrí `index.html` para ver el diseño. Desde un archivo local, el botón del reproductor lleva al video en YouTube porque el reproductor incrustado necesita una página servida por HTTP o HTTPS.

Para probar la incrustación, abrí PowerShell en esta carpeta y ejecutá, si tenés Python 3:

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Entrá a [la vista local](http://127.0.0.1:8000/) y pulsá **Reproducir Vendaval**. Se necesita conexión a internet para cargar la miniatura y el reproductor de YouTube. Para detener el servidor, presioná Ctrl+C en PowerShell.

## Publicación en GitHub Pages

1. Creá un repositorio en GitHub y subí `index.html`, `estilos.css`, `sitio.js`, `artefacto_logo.jpeg` y los archivos `maqueta-*.webp` y `estudio-*.webp` a la raíz de la rama `main`.
2. En **Settings → Pages**, elegí **Deploy from a branch**, seleccioná `main` y `/(root)`, y guardá.
3. Cuando termine el despliegue, abrí el enlace que muestra **Settings → Pages**. Probá la navegación y **Reproducir Vendaval**.

[Guía de publicación de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Recursos visuales

- **Maqueta y logo.** La portada, el cierre y la textura se prepararon a partir de la maqueta aprobada. El logo circular es el JPEG original, recortado visualmente en la página mediante CSS. `paisaje-provisional.webp` pertenece a la versión anterior y no se usa.
- **Primer EP.** Las tres imágenes del estudio son recortes ilustrativos de la maqueta. Cuando haya fotos reales, reemplazá las imágenes de `.gallery` y actualizá los textos alternativos, sus dimensiones y el pie.
- **YouTube.** Contacto enlaza al canal oficial de ArteFacto. El reproductor y la miniatura usan el ID del video actual de Vendaval. Cuando se publique en el canal de la banda, actualizá el ID en `index.html` y `sitio.js`.
