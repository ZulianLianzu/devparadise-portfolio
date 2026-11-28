# DevParadise — Portafolio web

Sitio web de una sola página para DevParadise: desarrollo Android con Flutter, aplicaciones de escritorio para Windows y automatización de procesos.

## Ejecutar en local

```bash
npm install
npm run dev
```

Abrir `http://localhost:5173`.

## Compilar

```bash
npm run build
npm run preview
```

El resultado queda en `dist/`.

## Publicar

- **Vercel:** importar el repositorio, framework Vite, comandos `npm run build` y salida `dist`.
- **GitHub Pages:** el `vite.config.ts` usa `base: './'`. Copiar `dist/index.html` como `dist/404.html` si se usa un proyecto (no usuario) y habilitar Pages desde `gh-pages` o Actions.

## Contactos configurados

- Email: devparadise0211@gmail.com
- WhatsApp Cuba: +53 52946005 → https://wa.me/5352946005
- WhatsApp alterno (Cuba): +53 55819421 → https://wa.me/5355819421
- Akdushop: https://akdushop.vercel.app
- Ubicación: La Habana, Cuba

## Detalles de la interfaz

- Todos los iconos son SVG propios en `src/components/Icons.tsx` (sin dependencias externas).
- Animaciones ligeras: `reveal` al hacer scroll, deriva suave en el Hero y contador de cifras con `requestAnimationFrame`. Respetan `prefers-reduced-motion`.
- Componentes adaptados al estilo de Flutter Component Library (https://fluttercomponentlibrary.com/): botón flotante expandible con los dos WhatsApp (`FloatingActions.tsx`), control segmentado Color/B&N (`Header.tsx`), campos redondeados (`Contact.tsx`) y conmutador cuadrícula/lista (`Projects.tsx`).
- El botón Color/B&N guarda la preferencia en `localStorage` (`src/hooks/useMono.ts`).
- El botón flotante está fuera del contenedor con filtro para conservar `position: fixed`.

## Notas de contenido

- Las tarjetas de proyectos distintas de Akdushop son muestras editables en `src/data.ts`.
- Los testimonios están marcados como “Caso ilustrativo” en `src/components/Testimonials.tsx`; reemplazarlos por reseñas reales antes de publicar.
- El formulario abre `mailto:`. Para un formulario real, conectar Formspree en `src/components/Contact.tsx`.
