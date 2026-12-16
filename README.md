# Ocean Pulse — El pulso del mar

<img width="515" height="1077" alt="total app" src="https://github.com/user-attachments/assets/3c9bf325-71c5-4959-bc40-47a8d5307491" />


Ocean Pulse es una aplicación móvil interactiva desarrollada para la primera práctica de la asignatura Desarrollo de Aplicaciones Interactivas del grado de la UOC.

La aplicación representa el movimiento del mar mediante una animación generativa que permite al usuario modificar las características del oleaje y experimentar con diferentes ambientes.

## Funcionalidades

- Cuatro ambientes: Calma, Agitado, Atardecer y Noche.
- Personalización de la altura y el periodo de las olas.
- Generación de ondas al tocar la superficie del agua.
- Vibración del dispositivo mediante Capacitor Haptics.
- Almacenamiento y recuperación de una configuración personalizada mediante LocalStorage.

## Tecnologías utilizadas

- JavaScript (VanillaJS).
- HTML5 y CSS3.
- p5.js.
- ViteJS.
- Capacitor.
- Android Studio.

## Requisitos previos

- Node.js y npm.
- Android Studio.
- Android SDK.
- Un emulador o dispositivo Android.

## Instalación y ejecución

Desde la carpeta raíz del proyecto, instalar las dependencias:

```bash
npm ci
```

Para ejecutar la aplicación en el navegador:

```bash
npm run dev
```

Para compilar la aplicación y sincronizarla con Android:

```bash
npm run build
npx cap sync android
npx cap open android
```

Una vez abierto Android Studio, seleccionar un emulador o dispositivo Android y ejecutar la aplicación mediante el botón Run.

La vibración está disponible en dispositivos nativos y no se ejecuta desde el navegador.

## Estructura del proyecto

```text
ocean-pulse/
├── android/
├── public/
├── src/
│   ├── almacenamiento.js
│   ├── escenarios.js
│   ├── main.js
│   ├── oceano.js
│   └── style.css
├── capacitor.config.json
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── LICENSE
```

## Entorno de pruebas

La aplicación se ha desarrollado y probado en Windows, utilizando el navegador web y Android Studio con un emulador Google Pixel 6 (API 37.2).

Se ha comprobado el funcionamiento de la animación, los controles y el almacenamiento local. La vibración física queda pendiente de comprobar en un dispositivo real.

## Futuras mejoras

De cara a la segunda práctica, se plantea incorporar una API pública de datos marítimos que permita consultar las condiciones reales del oleaje en diferentes ubicaciones y trasladar estos valores a la animación.

## Autor

Rafael Menéndez Nieto

Universitat Oberta de Catalunya (UOC).

Desarrollo de Aplicaciones Interactivas.

## Licencia

Este proyecto se distribuye bajo la licencia MIT.

## Referencias

- Capacitor: https://capacitorjs.com/
- Capacitor Haptics: https://capacitorjs.com/docs/apis/haptics
- ViteJS: https://vite.dev/
- p5.js: https://p5js.org/
- Android Studio: https://developer.android.com/studio
- Open-Meteo Marine API: https://open-meteo.com/en/docs/marine-weather-api
