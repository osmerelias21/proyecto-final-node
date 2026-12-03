# API REST - Proyecto Final Node.js



## Despliegue en producción

* **URL base:** https://proyecto-final-node-ochre.vercel.app
* **Ejemplo de consulta:** https://proyecto-final-node-ochre.vercel.app/api/products

## Instalación y ejecución local

1. Clonar el repositorio e instalar dependencias:
   ```bash
   npm install
   ```
2. Configurar las variables de entorno en un archivo `.env` en la raíz (`PORT`, `JWT_SECRET` y credenciales de Firebase).
3. Iniciar el servidor:
   ```bash
   npm run start
   ```

## Endpoints disponibles

### Autenticación
* `POST /auth/login` — Devuelve un token JWT válido por 1 hora (`email` y `password` en el body).

### Productos
* `GET /api/products` — Obtiene el listado completo de productos.
* `GET /api/products/:id` — Obtiene un producto específico por su ID.
* `POST /api/products/create` — Crea un nuevo producto (requiere header `Authorization: Bearer <token>`).
* `DELETE /api/products/:id` — Elimina un producto por su ID (requiere header `Authorization: Bearer <token>`).
