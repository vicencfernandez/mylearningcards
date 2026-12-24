# Tarjetas

App web de tarjetas de aprendizaje con repaso espaciado, pensada para la pantalla de inicio del iPhone.

## Añadir un deck

1. En Excel, escribe las preguntas en la primera columna y las respuestas en la segunda. La primera fila puede ser `pregunta` y `respuesta`.
2. Guarda como **CSV UTF-8 (delimitado por comas)**, para que los acentos se conserven.
3. En GitHub, abre la carpeta `decks`, pulsa **Add file > Upload files** y confirma con **Commit changes**.
4. Abre la app, o pulsa **Actualizar** si ya estaba abierta.

El nombre del archivo es el nombre del deck. Puedes crear subcarpetas dentro de `decks`.

Cambiar una respuesta conserva el progreso de la tarjeta. Cambiar la pregunta, o el nombre o la carpeta del archivo, la convierte en una tarjeta nueva.

## Publicar la app

En el repositorio (público): **Settings > Pages > Deploy from a branch**, rama `main`, carpeta `/ (root)`.

## Instalar en el iPhone

Abre la dirección en Safari y elige **Compartir > Añadir a pantalla de inicio**. Estudia siempre desde ese icono: Safari y el icono guardan el progreso por separado.

## Progreso

Se guarda solo en el dispositivo. En **Ajustes** puedes exportar una copia e importarla.
