# PinkClick - Aurora Villalba | Portfolio Fotográfico

Portfolio fotográfico profesional construido con Next.js 14.

## Características

- Diseño minimalista y moderno
- Galería interactiva con filtros por categoría
- Navegación suave entre secciones
- Formulario de contacto
- Totalmente responsive
- Optimización de imágenes con Next.js Image

## Colores

- Primario: `#f8e2e9` (Rosa suave)
- Secundario: `#8c7e6d` (Beige/gris)

## Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Ejecuta el servidor de desarrollo:
```bash
npm run dev
```

3. Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Estructura del Proyecto

```
├── app/
│   ├── layout.tsx      # Layout principal
│   ├── page.tsx        # Página de inicio
│   └── globals.css     # Estilos globales
├── components/
│   ├── Navigation.tsx  # Navegación principal
│   ├── Hero.tsx        # Sección hero
│   ├── Gallery.tsx     # Galería de trabajos
│   ├── About.tsx       # Sección sobre mí
│   ├── Contact.tsx     # Formulario de contacto
│   └── Footer.tsx      # Pie de página
└── public/             # Archivos estáticos (imágenes)
```

## Personalización

### Agregar imágenes a la galería

Edita `components/Gallery.tsx` y agrega tus imágenes al array `galleryImages`:

```typescript
const galleryImages = [
  { id: 1, src: '/tu-imagen.jpg', alt: 'Descripción', category: 'retratos' },
  // ... más imágenes
]
```

### Modificar contenido

- **Hero**: `components/Hero.tsx`
- **Sobre Mí**: `components/About.tsx`
- **Contacto**: `components/Contact.tsx`

## Build para Producción

```bash
npm run build
npm start
```

## Despliegue

El proyecto está listo para desplegar en [Vercel](https://vercel.com), que ofrece integración directa con Next.js.

