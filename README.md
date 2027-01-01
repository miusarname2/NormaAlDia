# NormaAlDia

Landing y demo de `https://www.normaaldia.com`. Astro + Tailwind CSS v4.

## Antes de publicar

En `src/config/site.ts` hay tres valores por cambiar (marcados con `TODO`):

1. `whatsappNumber` y `whatsappDisplay`: tu número real, formato internacional sin `+`.
2. `calUrl`: el enlace de tu agenda de 15 minutos.
3. `web3formsKey`: la `access_key` de [web3forms.com](https://web3forms.com). Si la dejas vacía, el formulario abre WhatsApp con el mensaje prellenado.

La empresa del hero y del demo (Metalmecánica Santander S.A.S.) y todos sus datos son de ejemplo, y la página lo dice. Cambia las fechas del hero, de `Deliverables.astro` y de `src/pages/demo.astro` juntas: están alineadas al corte del 19 de enero de 2027.

## Rutas

- `/` landing.
- `/demo` semáforo de ejemplo con filtros por estado y categoría, simulación de aviso por WhatsApp y exportación a PDF (imprimir).
- `/privacidad` y `/terminos`.

## Marca

`public/brand/` trae el isotipo, los logos (claro y oscuro), el logo horizontal y el avatar de WhatsApp. `public/og-image.png` es la imagen para compartir.

## Comandos

```bash
npm install
npm run dev
npm run build
```
