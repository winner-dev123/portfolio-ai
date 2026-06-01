# Portafolio — Eduardo Damas Dos Santos Monteiro

Portafolio orientado a proyectos **AppSheet + Google Sheets**, automatización, PDFs e IA, con proyectos adicionales full-stack.

## Desarrollo local

```bash
npm install
npm run dev
```

Abrir la URL que muestre la terminal (p. ej. [http://localhost:5173](http://localhost:5173) o [http://127.0.0.1:5173](http://127.0.0.1:5173)).

**Importante:** ejecute `npm run dev` desde la carpeta raíz del proyecto (`portfolio_ai`), **no** desde `dist`.

### Si aparece "This site can't be reached"

1. Cierre otras ventanas de PowerShell donde haya ejecutado `npm run dev` (`Ctrl+C` en cada una).
2. Vuelva a la raíz: `cd "D:\Portfolio(Eduardo)\portfolio_ai"`
3. `npm run dev` y use **exactamente** la URL que imprime Vite (puerto 5173, 5174, etc.).
4. Pruebe también: `http://127.0.0.1:5173/` (misma URL, con la IP en lugar de localhost).
5. Para ver solo la build: `npm run build` y luego `npm run preview` → suele abrir en `http://localhost:4173/`.

## Producción

```bash
npm run build
npm run preview
```

## Personalización

- **Proyectos y URLs:** editar `src/data/portfolio.ts`
- **Enlaces sociales (solo iconos):** actualizar `socialLinks` en el mismo archivo
- **Imágenes:** URLs de Unsplash/Pexels en cada proyecto; sustituir por las suyas si lo desea

## Despliegue

Compatible con Vercel, Netlify o GitHub Pages (build: `npm run build`, carpeta `dist`).
