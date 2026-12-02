# ADSAYA — Anuncios Luminosos

Sitio web oficial de **ADSAYA**, especialistas en letras 3D luminosas, cajas de luz, neón LED y señalización corporativa en Reynosa, Tamaulipas.

Construido con [Next.js 16](https://nextjs.org), React 19, Tailwind CSS v4 y Framer Motion.

## Desarrollo

```bash
pnpm install
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) para ver el sitio.

## Panel de administración

- URL: [http://localhost:3000/admin](http://localhost:3000/admin)
- Usuario: `admin`
- Contraseña inicial: `adsaya2026` (cámbiala en **Ajustes → Seguridad**)

Desde el panel puedes editar:

- Marca, logo y textos de la portada
- Servicios, portafolio, precios y testimonios
- Datos de contacto, horarios y mapa
- Bandeja de mensajes recibidos desde el formulario
- Apariencia (color de acento y efectos)
- Respaldo: exportar/importar el contenido en JSON y exportar mensajes en CSV

> **Importante:** el panel guarda los cambios en el almacenamiento del navegador (`localStorage`), por lo que las ediciones se ven solo en ese dispositivo. Para publicarlas a todos los visitantes, exporta el JSON y actualiza el contenido del proyecto, o sube las imágenes a `public/proyectos`.

## Estructura

- `lib/site-data.ts` — contenido editable y datos por defecto (fuente única de verdad)
- `components/providers/site-data-provider.tsx` — estado global, mensajes y contraseña
- `app/admin/page.tsx` — panel de administración
- `components/sections/` — secciones de la página
- `public/proyectos/` — fotografías reales de proyectos
- `public/adsaya-logo.png` — logotipo oficial

## Producción

```bash
pnpm build
pnpm start
```
