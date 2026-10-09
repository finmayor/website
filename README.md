# FINMAYOR

**Sitio web estático para servicios financieros** — Financiamiento y productos para usufructuar y conservar el patrimonio.

![FINMAYOR](https://finmayor.cl)

## Descripción

FINMAYOR es un sitio web institucional para una empresa de servicios financieros. El sitio ofrece información sobre productos de renta heredable, APV, renta vitalicia y atención a la tercera edad. Está construido con **Astro 7** y **TailwindCSS 4**, y se despliega como sitio estático (`output: 'static'`).

## Características principales

- **Diseño responsivo** con mobile-first y breakpoints md/lg
- **Animaciones on-scroll** con IntersectionObserver
- **Barra de progreso de scroll** visual
- **Menú móvil** con animación hamburguesa → X
- **Reproductor de video** en Hero con fallback sin JS (`<noscript>`)
- **Schema.org FinancialService** integrado en metadatos
- **Metadatos Open Graph y Twitter Cards** para cada página
- **Accesibilidad**: enlaces saltar al contenido, aria-current, labels descriptivos
- **TailwindCSS 4** con tema custom (`--color-payflo-purple`, `--color-payflo-blue`)
- **Sitemap** automático via `@astrojs/sitemap`

## Estructura del proyecto

```
src/
├── layouts/       # Layout.astro (wrapper base con header/footer)
├── pages/         # Páginas: index, productos, nosotros, mision, contacto
├── components/    # Header, Footer, Hero, About, Mission, Contact, Products
└── styles/        # global.css (tema, animaciones, utilidades)
```

### Páginas

| Ruta | Título |
|------|--------|
| `/` | Inicio |
| `/productos` | Productos |
| `/nosotros` | Nosotros / About |
| `/mision` | Misión |
| `/contacto` | Contacto |

### Componentes destacados

- **Header.astro** — navegación principal + menú mobile con toggle
- **Footer.astro** — copyright, email y enlace WhatsApp
- **Hero.astro** — video ilustrativo + botón "Leer Descripción Productos"
- **BrandTitle.astro** — título principal con animación de ajuste

## Comandos disponibles

Todos los comandos se ejecutan desde la raíz del proyecto:

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia servidor de desarrollo local (`http://localhost:4321`) |
| `npm run build` | Genera la build de producción en `dist/` |
| `npm run preview` | Preview local de la build de producción |

## Desarrollo

El proyecto usa:

- **Astro 7.3.3** — framework web estático
- **TailwindCSS 4.3.3** — styling utility-first
- **@fontsource-variable/inter** — fuente variable Inter
- **@astrojs/sitemap** — generación automática de sitemap
- **@tailwindcss/vite** — plugin Tailwind para Vite

## Despliegue

El sitio se configura para salida estática (`output: 'static'`) en `astro.config.mjs`, lo que lo hace compatible con cualquier proveedor de hosting estático (Netlify, Vercel, Cloudflare Pages, etc.).

El sitio también está configurado para prefetch de navegación y sitemap automático.

## Configuración de colores

Los colores principales definidos en `src/styles/global.css`:

- `--color-payflo-purple: #002060` (principal, oscuro)
- `--color-payflo-blue: #115bd8` (secundario)
- `--color-payflo-pink: #ff4d4d` (error/alertas)
- `--color-payflo-gray: #f4f7fa` (fondos claros)
- `--color-payflo-dark: #08102b` (fondos oscuros)

## Notas de desarrollo

- El video del Hero (`/archivos/reelSOL.mp4`) se carga bajo demanda y tiene fallback `<noscript>`
- Las animaciones staggered usan clases `delay-0` through `delay-5`
- El footer muestra el año actual dinámicamente: `{new Date().getFullYear()}`
- El header tiene efecto "scrolled" al hacer scroll (shadow + blur)
- Enlaces de WhatsApp: `https://wa.me/56962807621`
- Email: `contacto@finmayor.cl`
- Locale: `es_CL`