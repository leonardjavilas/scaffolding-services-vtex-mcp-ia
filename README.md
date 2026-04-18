# Services Inventory

Servicio Node.js para VTEX IO - Inventario

## Estructura del Proyecto

```
services-vtex-mcp-ia/
├── manifest.json          # Configuración de la app VTEX
├── node/
│   ├── index.ts          # Punto de entrada del servicio
│   ├── service.json      # Configuración del servicio Node.js
│   ├── package.json      # Dependencias del servicio
│   ├── tsconfig.json     # Configuración de TypeScript
│   └── clients/
│       └── index.ts      # Clientes personalizados
```

## Instalación

1. Instalar dependencias:
```bash
cd node
npm install
```

2. Linkar la app a tu cuenta VTEX:
```bash
vtex link
```

## Configuración

El archivo `node/service.json` contiene la configuración del servicio:
- **memory**: 256 MB
- **timeout**: 10 segundos
- **minReplicas**: 1
- **maxReplicas**: 2
- **workers**: 1

## Servicios Disponibles

### Consultar Inventario por SKU y Warehouse

**Endpoint:** `GET /inventory/:skuId/warehouse/:warehouseId`

**Descripción:** Consulta el inventario disponible para un SKU específico en un almacén específico utilizando la API de Logistics de VTEX.

**Parámetros:**
- `skuId` (path) - ID del SKU a consultar
- `warehouseId` (path) - ID del almacén

**Ejemplo de uso:**
```bash
curl https://{account}.vtexcommercestable.com.br/_v/inventory/12345/warehouse/1_1
```

**Respuesta exitosa (200):**
```json
{
  "skuId": "12345",
  "warehouseId": "1_1",
  "quantity": 100,
  "unlimitedQuantity": false
}
```

**Respuesta de error (400):**
```json
{
  "error": "SKU ID and Warehouse ID are required"
}
```

**Respuesta de error (500):**
```json
{
  "error": "Failed to fetch inventory",
  "details": "Error message"
}
```

## Agregar Nuevas Rutas

Para agregar rutas HTTP adicionales, edita `node/index.ts`:

```typescript
export default new Service<Clients>({
  clients: {
    implementation: Clients,
    options: {
      default: {
        retries: 2,
        timeout: 10000,
      },
    },
  },
  routes: {
    inventory: async (ctx: Context) => {
      // Tu ruta de inventario ya existe aquí
    },
    // Agrega nuevas rutas aquí
    'status': (ctx: Context) => {
      ctx.status = 200
      ctx.body = { status: 'ok' }
    }
  }
})
```

## Policies

Para acceder a APIs externas o APIs internas de VTEX, debes agregar las políticas necesarias en `manifest.json`:

```json
{
  "policies": [
    {
      "name": "outbound-access",
      "attrs": {
        "host": "api.example.com",
        "path": "/*"
      }
    },
    {
      "name": "ADMIN_DS"
    }
  ]
}
```

Políticas comunes:
- `outbound-access` — Acceder a endpoints HTTP externos
- `ADMIN_DS` — Acceder a APIs de Admin de VTEX
- `vbase-read-write` — Leer/escribir en VBase
- `AppSettings` — Leer configuración de la app

## Documentación

- [VTEX IO Documentation](https://developers.vtex.com/docs/guides/vtex-io-documentation-overview)
- [Node Builder](https://developers.vtex.com/docs/guides/vtex-io-documentation-node-builder)
- [Policies](https://developers.vtex.com/docs/guides/vtex-io-documentation-policies)
