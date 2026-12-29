# Mi Hub de Vida 2027

Agenda personal y de trabajo en una sola página web. Incluye calendario 2027, visión y metas, tablero de visión, objetivos por área, agenda diaria por horas, hábitos, rutinas, finanzas, gratitud, ideas, contactos, hojas de reuniones y fichas de clientes.

Tus datos se guardan en Netlify y se **sincronizan entre tu computadora y tu teléfono**. Lo que escribes en un equipo aparece en el otro. El acceso está protegido con una contraseña que eliges tú.

---

## Cómo funciona la sincronización

- Los datos se guardan en **Netlify Blobs**, el almacenamiento de tu propio sitio en Netlify. No pasan por ningún otro servicio.
- La primera vez que abres el enlace en un equipo, el hub te pide tu contraseña. Después la recuerda.
- Cada cambio se guarda en la nube en menos de un segundo. Cuando vuelves a la pestaña o abres el hub en otro equipo, se cargan los datos más recientes.
- Si te quedas sin internet, el hub guarda en el equipo y sube los cambios cuando vuelve la conexión.
- Si editas **la misma sección al mismo tiempo** en dos equipos, gana el último cambio guardado. Para evitarlo, usa un equipo a la vez.

---

## Paso 1. Subir el proyecto a GitHub

La sincronización necesita una función del servidor, y esa función solo se publica si Netlify está conectado a GitHub. Por eso este paso es obligatorio (arrastrar la carpeta a Netlify Drop no sirve para esta versión).

### Opción A: desde la web, sin instalar nada (recomendada)

1. Entra a [github.com](https://github.com) e inicia sesión, o crea una cuenta gratis.
2. Arriba a la derecha toca **+** y luego **New repository**.
3. En *Repository name* escribe `mi-hub-de-vida`.
4. Elige **Private**.
5. Toca **Create repository**.
6. En la página que aparece, toca el enlace **uploading an existing file**.
7. Descomprime el `.zip` y arrastra **todo el contenido** de la carpeta `mi-hub-de-vida`, incluida la carpeta `netlify`:
   - `index.html`, `app.js`, `package.json`, `netlify.toml`, `README.md`, `.gitignore`
   - la carpeta `netlify` (dentro está `functions/data.mjs`)
8. Revisa en la lista que aparezca `netlify/functions/data.mjs`. Sin ese archivo no hay sincronización.
9. Abajo escribe `Primera versión del hub` y toca **Commit changes**.

> El archivo `.gitignore` está oculto en Mac y Windows. Si no lo ves, puedes omitirlo.

### Opción B: con Git desde la terminal

```bash
cd mi-hub-de-vida
git init
git add .
git commit -m "Primera versión del hub"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/mi-hub-de-vida.git
git push -u origin main
```

Cambia `TU-USUARIO` por tu usuario de GitHub. Antes crea el repositorio vacío en github.com con los pasos 1 a 5 de la opción A.

---

## Paso 2. Crear el sitio en Netlify

1. Entra a [app.netlify.com](https://app.netlify.com) y toca **Sign up**, luego **GitHub**.
2. Toca **Add new project** (o *Add new site*) y luego **Import an existing project**.
3. Elige **GitHub**, autoriza a Netlify y dale acceso al repositorio `mi-hub-de-vida`.
4. Selecciona `mi-hub-de-vida`. Deja la configuración como aparece, porque `netlify.toml` ya la trae:
   - *Branch to deploy*: `main`
   - *Build command*: vacío
   - *Publish directory*: `.`
5. Toca **Deploy**.

## Paso 3. Elegir tu contraseña (obligatorio)

1. En tu sitio de Netlify ve a **Site configuration** (o *Project configuration*), luego **Environment variables**, y toca **Add a variable**.
2. Llena así:
   - **Key:** `HUB_PASSWORD`
   - **Value:** tu contraseña. Usa una larga, por ejemplo una frase de 4 o 5 palabras: `cafe-guayaquil-enfoque-2027-mar`.
3. Guarda.
4. Ve a **Deploys**, toca **Trigger deploy** y luego **Deploy site**. Es necesario para que la función lea la contraseña.

Cuando termine, abre tu enlace (`https://algo.netlify.app`). Te pedirá la contraseña y, abajo a la izquierda, verás **"Sincronizado en todos tus equipos"**.

### Cambiar el nombre del enlace

Ve a **Site configuration**, luego **Change site name**, y escribe por ejemplo `hub-fernanda`. Tu enlace quedará así: `https://hub-fernanda.netlify.app`.

---

## Paso 4. Abrirlo en el teléfono como app

- **iPhone (Safari):** abre tu enlace, escribe la contraseña, toca **Compartir** y luego **Agregar a pantalla de inicio**.
- **Android (Chrome):** abre tu enlace, escribe la contraseña, toca **⋮** y luego **Agregar a pantalla principal**.

---

## Pasar tus datos desde la versión de Claude

Si ya escribiste cosas en el hub dentro de Claude:

1. En el hub de Claude ve a **Personalizar → Respaldo y cambio de equipo** y toca **Copiar respaldo**.
2. En tu hub de Netlify ve a **Personalizar**, pega el texto en la caja y toca **Importar lo pegado**.
3. Las imágenes del tablero de visión no viajan en el respaldo. Vuelve a subirlas en Netlify.

---

## Respaldo

Aunque tus datos están en la nube, es buena idea tener una copia. En **Personalizar → Respaldo y cambio de equipo**:

- **Descargar archivo:** guarda un `.json` con todo tu hub.
- **Importar archivo:** restaura ese respaldo. Reemplaza lo que haya y se sincroniza con tus otros equipos.

## Cerrar sesión o cambiar la contraseña

- Para salir en un equipo: **Personalizar → Cerrar sesión en este equipo**.
- Para cambiar la contraseña: cambia el valor de `HUB_PASSWORD` en Netlify y vuelve a hacer *Trigger deploy*. Todos tus equipos te pedirán la nueva.

---

## Cómo actualizar el hub más adelante

1. En GitHub, abre el repositorio, toca **Add file** y luego **Upload files**. Sube los archivos nuevos (reemplazan a los anteriores) y toca **Commit changes**.
2. Netlify publica la nueva versión sola. Tus datos no se tocan, porque viven en Netlify Blobs y no en los archivos.

---

## Archivos del proyecto

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La página: estructura y estilos |
| `app.js` | Toda la lógica: secciones, guardado, sincronización y respaldo |
| `netlify/functions/data.mjs` | La función que guarda y lee tus datos, protegida con contraseña |
| `package.json` | Le dice a Netlify que instale `@netlify/blobs` |
| `netlify.toml` | Configuración de Netlify |
| `.gitignore` | Evita subir archivos del sistema y respaldos personales |

## Costos

El plan gratuito de Netlify alcanza de sobra para uso personal: el sitio, la función y el almacenamiento de tus datos.

## Problemas comunes

- **Abajo dice "Guardado solo en este navegador":** la función no se publicó. Revisa que `netlify/functions/data.mjs` esté en GitHub y que el sitio esté conectado a GitHub, no subido con Drop.
- **Dice "Falta configurar HUB_PASSWORD en Netlify":** sigue el Paso 3 y no olvides *Trigger deploy*.
- **No me acepta la contraseña:** debe ser exactamente igual a la de Netlify, con mayúsculas y espacios incluidos.
- **No veo en el teléfono lo que escribí en la computadora:** espera un segundo después de escribir y luego cambia de pestaña o recarga la página en el teléfono.
- **"Page not found":** `index.html` debe estar en la raíz del repositorio, no dentro de otra carpeta.
