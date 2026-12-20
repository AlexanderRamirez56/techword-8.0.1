# TechWorld 8.0

Plataforma educativa de programación y ciberseguridad construida con HTML, CSS y JavaScript vanilla.

## Estructura

```text
techworld-8.0/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── data.js
│   └── app.js
└── README.md
```

## Ejecutar localmente

- Abre `index.html` en el navegador. Para usar Web Crypto y evitar restricciones del navegador, es preferible servir la carpeta con un servidor local (por ejemplo, la extensión Live Server de VS Code).
- No requiere npm, frameworks ni backend.

## Publicar en GitHub Pages

Sube el contenido de esta carpeta a la raíz de la rama configurada en GitHub Pages. `index.html` debe quedar en la raíz del sitio y las carpetas `css` y `js` deben conservar sus nombres.

## Funciones

- Developer Studio con editor HTML/CSS/JS y vista previa aislada.
- JSON formatter/minifier, Base64 y UUID.
- Cyber Lab: SHA-256, inspector JWT y evaluación local de contraseñas.
- Tech Academy con cursos, lecciones, examen y XP.
- CTF Arena con retos educativos locales.
- Perfil, rangos, insignias y proyectos personales.
- Biblioteca de documentación y snippets.

## Persistencia y límites

El perfil, el progreso y los proyectos se guardan en `localStorage` del navegador. No hay cuentas, sincronización entre dispositivos ni backend. El inspector JWT solo decodifica header/payload: no verifica firmas. Los retos CTF son simulaciones locales y no prueban sistemas externos. El editor ejecuta la vista previa dentro de un iframe con sandbox.
