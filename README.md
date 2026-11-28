# Reto Frontend RIMAC – Seguro Salud Flexible

Cotizador de seguro de salud en 3 pasos (**Home → Planes → Resumen**) construido con
**Next.js + React + TypeScript**, la librería de componentes **RIDE System** de RIMAC
y **Tailwind CSS v4**.

- Demo: https://reto-rimac-front-lemon.vercel.app/
- Diseño: Figma "Reto – Front 2026"

### Lighthouse

Medido sobre el deploy (Home, Lighthouse 12):

| Dispositivo | Performance | Accesibilidad | Buenas prácticas | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| Mobile | 100 | 100 | 100 | 100 | 1.7 s | 0 |
| Desktop | 100 | 100 | 100 | 100 | 0.6 s | 0.001 |

## Requisitos

- Node.js `>= 22.16` (ver `.nvmrc`)
- pnpm `>= 9`
- Token de GitHub con permiso `read:packages` autorizado para la organización de RIMAC
  (necesario para instalar `@rimac-seguros/ride-system-*` desde GitHub Packages)

## Instalación y ejecución

```bash
# 1. Token para GitHub Packages (no se guarda en el repo, .npmrc lo lee del entorno)
export GITHUB_TOKEN=ghp_xxx

# 2. Dependencias
pnpm install

# 3. Variables de entorno
cp .env.example .env.local

# 4. Desarrollo → http://localhost:3000
pnpm dev
```

| Script            | Descripción                                   |
| ----------------- | --------------------------------------------- |
| `pnpm dev`        | Servidor de desarrollo                        |
| `pnpm build`      | Build de producción                           |
| `pnpm start`      | Sirve el build de producción                  |
| `pnpm test`       | Tests unitarios con cobertura                 |
| `pnpm lint`       | Biome (lint + formato) con autofix            |
| `pnpm type-check` | Verificación de tipos con TypeScript          |

> `dev` y `build` usan `--webpack` (igual que los proyectos de RIMAC): Turbopack no
> resuelve el paquete de RIDE porque su `package.json` declara el nombre con
> mayúsculas (`@Rimac-Seguros/...`).

## Funcionalidad

**Home**
- Formulario con tipo y número de documento, celular y aceptación de políticas.
- Todos los campos son obligatorios y se validan con **zod**:
  - DNI: 8 dígitos. CE: entre 9 y 12 caracteres alfanuméricos.
  - Celular: 9 dígitos y empieza con 9.
  - Los inputs filtran los caracteres no permitidos mientras se escribe.
- Al enviar se consume `/api/user.json` y se guardan los datos del formulario y del usuario.

**Planes**
- `/api/plans.json` se consulta **después** de tener el usuario.
- Al inicio no se muestran planes. Aparecen al elegir "Para mí" o "Para alguien más".
- Se muestran los planes donde `edad del usuario <= plan.age`.
- "Para alguien más" aplica **5% de descuento** y muestra el precio anterior tachado.
- Al elegir un plan se redirige automáticamente al resumen.
- En mobile los planes van en un slider con scroll-snap (swipe nativo) y paginación `1 / N`.

**Resumen**
- Muestra los datos del formulario, los datos del API y el plan con su precio final.

**Transversal**
- Estados de carga con `RideSkeleton`, y estado de error con reintento.
- Guards de ruta: si se entra a `/planes` o `/resumen` sin datos, redirige al paso correcto.
- El estado persiste en `sessionStorage`, así que recargar la página no pierde el flujo.

## Arquitectura

```
app/                        # Rutas (delgadas): solo renderizan la página del feature
src/
├── api/
│   ├── http.ts             # instancia de axios + normalización de errores (ApiError)
│   ├── endpoints.ts
│   ├── types.ts            # DTOs: forma exacta del API
│   ├── services/           # llamadas HTTP (getUser, getPlans)
│   └── adapters/           # DTO → modelo de dominio (edad, trim, ids)
├── features/
│   ├── home/               # page, components, hooks (useQuoteForm), schemas (zod)
│   ├── plans/              # page, components, hooks (usePlans), utils, constants
│   └── summary/            # page, components
├── components/             # compartidos: form (RHF ↔ RIDE), layout, navigation, feedback
├── store/useQuoteStore.ts  # Zustand + persist (sessionStorage) + devtools
├── hooks/                  # useRequireQuote (guard), useStoreHydrated
├── types/                  # modelos de dominio: User, Plan, PricedPlan, QuoteTarget…
├── utils/                  # funciones puras: fechas, moneda, texto
├── constants/              # rutas, reglas de validación, descuento
└── styles/globals.css      # Tailwind + tokens RIDE + tokens del Figma
__mocks__/                  # mock central de RIDE para Jest
```

### Decisiones técnicas

- **Feature-based + rutas delgadas.** Todo lo de un flujo vive junto. Los features no se
  importan entre sí: lo compartido está en `components/`, `hooks/`, `store/` y `utils/`.
- **Service + Adapter.** La UI nunca conoce el DTO. Si el API cambia, solo se toca el adapter.
  El adapter calcula la edad, normaliza espacios (el API trae `"Plan en Casa + Chequeo "`)
  y genera ids estables.
- **Zustand en lugar de Context.** Es estado global mínimo, sin providers ni re-renders
  innecesarios (selectores), y con `persist` para sobrevivir recargas.
  `useStoreHydrated` evita parpadeos y redirecciones falsas antes de rehidratar.
- **RIDE System + wrappers de formulario.** `FormTextField`, `FormCheckbox` y
  `FormDocumentField` conectan react-hook-form con los componentes de RIDE
  (`RideTextField`, `RideCheckbox`, `RideSelectTextField`, `RideSelect`). Son genéricos
  (`<T extends FieldValues>`) y reutilizables.
- **Estilos.** Tailwind v4 con los tokens de RIDE (`ride-sys-*`, fuente BR Sonoma). La pantalla
  Home del Figma está construida con RIDE (`RideBadge`, `RideButton`, inputs). Planes y
  Resumen usan la paleta web anterior (Lato, colores *Neutrals*): esos tokens se
  declararon en `@theme` (`n-700`, `cta`, `blueberry`, sombras) en lugar de valores sueltos.
- **Datos visuales que no vienen del API** (ícono, badge "Plan recomendado", frases en
  negrita) están centralizados en `features/plans/constants/planMeta.ts`.
- **Accesibilidad.** HTML semántico (`header`, `main`, `section`, `article`, `fieldset/legend`,
  `dl`), un solo `h1` por página, radios nativos para "Para mí / Para alguien más",
  `aria-current` y `progressbar` en el stepper, `aria-live` en la paginación y foco visible.
- **Performance.** `next/image` con `sizes`, `next/font` para Lato, páginas estáticas,
  imagen del hero optimizada (JPEG de 450 KB en lugar del PNG de 2.4 MB) y `useMemo` en
  el filtrado de planes.

## Tests

```bash
pnpm test
```

39 tests (Jest + Testing Library):

- **Lógica pura:** edad, formato de fechas y precios, filtro por edad, descuento, resaltado de texto.
- **Adapters y schema de validación.**
- **Store (Zustand) y guard de rutas.**
- **Flujos de UI:**
  - `QuoteForm`: validaciones, sanitizado de inputs, éxito y error del API.
  - `PlansPage`: planes ocultos al inicio, filtro, descuento, reintento y navegación.
  - `SummaryPage`: datos mostrados y redirecciones.

RIDE se mockea en un solo archivo (`__mocks__/ride-system-components.tsx`, mapeado en
`jest.config.ts`) con HTML nativo accesible, así los tests consultan por rol y label.

## Deploy (Vercel)

1. Importar el repositorio en Vercel (framework: Next.js).
2. En *Environment Variables* agregar:
   - `GITHUB_TOKEN` (para instalar RIDE)
   - `NEXT_PUBLIC_API_URL=https://rimac-front-end-challenge.netlify.app`

   Marcar ambas para *Production* y *Preview*.
3. Deploy.

## Mejoras futuras

- TanStack Query para caché y reintentos automáticos de las APIs.
- Tests e2e con Playwright para el flujo completo.
- Íconos por beneficio en las tarjetas mobile (el Figma los muestra solo para un plan).
- Internacionalización de textos.
