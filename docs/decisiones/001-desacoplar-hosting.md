# 001. Desacoplar el sitio del proveedor de hosting

## Contexto

El sitio se compila como Astro estático, pero los formularios dependen de Netlify Forms y el asistente se ejecuta en una Netlify Function. La aplicación debe conservar ambos proveedores hoy sin hacer que sus componentes y reglas de negocio dependan de Netlify.

## Opciones consideradas

1. Mantener la integración directa en componentes y función. No añade capas ni costo de mantenimiento inicial, pero la migración toca UI, envío, servidor y configuración.
2. Introducir contratos y adaptadores para formularios y el asistente. Añade archivos pequeños, pero concentra los cambios futuros en implementaciones específicas del proveedor.
3. Migrar ahora a Cloudflare Pages. Evitaría una futura migración, pero no resuelve una necesidad actual y requiere reemplazar Netlify Forms.

## Decisión

Se adopta la opción 2. `FormShell` y los scripts del navegador consumen `FormSubmissionAdapter`. El manejador del asistente recibe el request y el runtime como dependencias; `netlify/functions/asistente.mts` queda como adaptador de Netlify.

Los archivos `netlify.toml` y futuras configuraciones equivalentes siguen representando la infraestructura específica de cada proveedor. `PUBLIC_FORM_PROVIDER` selecciona el adaptador de formularios y `PUBLIC_ASSISTANT_ENDPOINT` permite cambiar la ruta pública del asistente.

## Consecuencias

| Servicio | Implementación actual | Costo mensual agregado por esta abstracción | Primer cambio al migrar |
|---|---|---:|---|
| Formularios | Adaptador de Netlify Forms | US$0 | Implementar otro `FormSubmissionAdapter` |
| Asistente | Adaptador Netlify + manejador compartido | US$0 | Crear el entrypoint del nuevo runtime |
| Build y CDN | `netlify.toml` | US$0 | Añadir configuración equivalente del proveedor |

El proveedor no se selecciona dinámicamente en cada petición. La selección ocurre al construir el sitio para conservar un bundle simple. Un valor desconocido falla explícitamente durante el build o la ejecución local. Los campos específicos del proveedor se marcan como metadatos en el formulario, por lo que el fallback de WhatsApp no los expone aunque cambie el proveedor.

## Revisión

Revisar esta decisión antes de migrar de hosting, cambiar el proveedor de formularios o retirar el endpoint del asistente.
