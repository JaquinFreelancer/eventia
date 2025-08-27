## 3. Mapa de rutas Backend

Ahora continuemos con el tercer documento: **Mapa de rutas Backend**

Este documento define todas las rutas de la API RESTful, organizadas por módulos funcionales, incluyendo métodos HTTP, parámetros, autenticación requerida y códigos de respuesta.

### API Base URL
```
https://api.eventmanager.com/v1
```

### Estructura de Respuesta Estándar
```json
{
  "success": boolean,
  "data": any,
  "message": string,
  "errors": string[],
  "meta": {
    "timestamp": "ISO 8601",
    "requestId": "UUID",
    "version": "1.0.0"
  }
}
```

---

## 🔐 **AUTHENTICATION & AUTHORIZATION**

### Auth Routes (`/auth`)

| Método | Ruta | Descripción | Auth | Body/Params |
|--------|------|-------------|------|-------------|
| `POST` | `/auth/register` | Registro de nuevo usuario | ❌ | `{email, password, firstName, lastName, phone?}` |
| `POST` | `/auth/login` | Inicio de sesión | ❌ | `{email, password, rememberMe?}` |
| `POST` | `/auth/logout` | Cerrar sesión | ✅ | `{refreshToken}` |
| `POST` | `/auth/refresh` | Renovar token de acceso | ❌ | `{refreshToken}` |
| `POST` | `/auth/forgot-password` | Solicitar reset de contraseña | ❌ | `{email}` |
| `POST` | `/auth/reset-password` | Restablecer contraseña | ❌ | `{token, newPassword}` |
| `POST` | `/auth/verify-email` | Verificar email | ❌ | `{token}` |
| `POST` | `/auth/resend-verification` | Reenviar verificación | ✅ | `{}` |
| `GET` | `/auth/me` | Obtener perfil actual | ✅ | - |

**Respuestas de Autenticación:**
- `200`: Operación exitosa
- `400`: Datos inválidos
- `401`: Credenciales incorrectas
- `403`: Cuenta no verificada
- `429`: Demasiados intentos

---

## 👤 **USER MANAGEMENT**

### User Routes (`/users`)

| Método | Ruta | Descripción | Auth | Body/Params |
|--------|------|-------------|------|-------------|
| `GET` | `/users/profile` | Obtener perfil del usuario | ✅ | - |
| `PUT` | `/users/profile` | Actualizar perfil | ✅ | `{firstName?, lastName?, phone?, avatarUrl?}` |
| `POST` | `/users/change-password` | Cambiar contraseña | ✅ | `{currentPassword, newPassword}` |
| `DELETE` | `/users/account` | Eliminar cuenta (soft delete) | ✅ | `{password}` |
| `GET` | `/users/{userId}` | Obtener usuario por ID | ✅ | - |
| `GET` | `/users/search` | Buscar usuarios | ✅ | `?q={query}&limit={limit}&offset={offset}` |

### User Roles Routes (`/users/roles`)

| Método | Ruta | Descripción | Auth | Body/Params |
|--------|------|-------------|------|-------------|
| `GET` | `/users/roles` | Obtener roles del usuario | ✅ | - |
| `POST` | `/users/roles` | Asignar rol (Admin only) | ✅ | `{userId, roleId}` |
| `DELETE` | `/users/roles/{roleId}` | Remover rol (Admin only) | ✅ | - |

---

## 🏢 **ORGANIZATIONS**

### Organization Routes (`/organizations`)

| Método | Ruta | Descripción | Auth | Body/Params |
|--------|------|-------------|------|-------------|
| `POST` | `/organizations` | Crear organización | ✅ | `{name, description?, website?, phone?, email?, address?}` |
| `GET` | `/organizations` | Listar organizaciones del usuario | ✅ | `?page={page}&limit={limit}` |
| `GET` | `/organizations/{orgId}` | Obtener organización por ID | ✅ | - |
| `PUT` | `/organizations/{orgId}` | Actualizar organización | ✅ | `{name?, description?, website?, phone?, email?, address?}` |
| `DELETE` | `/organizations/{orgId}` | Eliminar organización | ✅ | - |

### Organization Members Routes (`/organizations/{orgId}/members`)

| Método | Ruta | Descripción | Auth | Body/Params |
|--------|------|-------------|------|-------------|
| `GET` | `/organizations/{orgId}/members` | Listar miembros | ✅ | `?role={role}&page={page}&limit={limit}` |
| `POST` | `/organizations/{orgId}/members` | Agregar miembro | ✅ | `{email, roleId}` |
| `PUT` | `/organizations/{orgId}/members/{userId}` | Actualizar rol de miembro | ✅ | `{roleId}` |
| `DELETE` | `/organizations/{orgId}/members/{userId}` | Remover miembro | ✅ | - |

---

## 🎯 **EVENTS**

### Event Routes (`/events`)

| Método | Ruta | Descripción | Auth | Body/Params |
|--------|------|-------------|------|-------------|
| `POST` | `/events` | Crear evento | ✅ | `{title, description, categoryId, venueId, startDate, endDate, maxAttendees, ticketPrice?, isPublic?, requiresApproval?}` |
| `GET` | `/events` | Listar eventos públicos | ❌ | `?category={categoryId}&location={city}&date={date}&page={page}&limit={limit}&search={query}` |
| `GET` | `/events/my-events` | Eventos del usuario (creados/registrado) | ✅ | `?type={created|registered|attending}&status={status}&page={page}&limit={limit}` |
| `GET` | `/events/{eventId}` | Obtener evento por ID | ❌ | - |
| `PUT` | `/events/{eventId}` | Actualizar evento | ✅ | `{title?, description?, startDate?, endDate?, maxAttendees?, ticketPrice?}` |
| `DELETE` | `/events/{eventId}` | Eliminar evento | ✅ | - |
| `POST` | `/events/{eventId}/publish` | Publicar evento | ✅ | `{}` |
| `POST` | `/events/{eventId}/cancel` | Cancelar evento | ✅ | `{reason}` |
| `POST` | `/events/{eventId}/duplicate` | Duplicar evento | ✅ | `{title, startDate, endDate}` |

### Event Staff Routes (`/events/{eventId}/staff`)

| Método | Ruta | Descripción | Auth | Body/Params |
|--------|------|-------------|------|-------------|
| `GET` | `/events/{eventId}/staff` | Listar staff del evento | ✅ | - |
| `POST` | `/events/{eventId}/staff` | Agregar staff | ✅ | `{userId, role, permissions?}` |
| `PUT` | `/events/{eventId}/staff/{staffId}` | Actualizar rol de staff | ✅ | `{role, permissions?}` |
| `DELETE` | `/events/{eventId}/staff/{staffId}` | Remover staff | ✅ | - |

### Event Categories Routes (`/events/categories`)

| Método | Ruta | Descripción | Auth | Body/Params |
|--------|------|-------------|------|-------------|
| `GET` | `/events/categories` | Listar categorías | ❌ | - |
| `POST` | `/events/categories` | Crear categoría (Admin only) | ✅ | `{name, description?, colorCode?, icon?}` |
| `PUT` | `/events/categories/{categoryId}` | Actualizar categoría | ✅ | `{name?, description?, colorCode?, icon?}` |
| `DELETE` | `/events/categories/{categoryId}` | Eliminar categoría | ✅ | - |

---

## 📝 **REGISTRATIONS**

### Registration Routes (`/registrations`)

| Método | Ruta | Descripción | Auth | Body/Params |
|--------|------|-------------|------|-------------|
| `POST` | `/events/{eventId}/register` | Registrarse a evento | ✅ | `{specialRequirements?, customData?}` |
| `GET` | `/registrations/my-registrations` | Mis registraciones | ✅ | `?status={status}&page={page}&limit={limit}` |
| `GET` | `/events/{eventId}/registrations` | Registraciones del evento | ✅ | `?status={status}&search={query}&page={page}&limit={limit}` |
| `PUT` | `/registrations/{registrationId}` | Actualizar registro | ✅ | `{specialRequirements?, customData?}` |
| `DELETE` | `/registrations/{registrationId}` | Cancelar registro | ✅ | `{reason?}` |
| `POST` | `/registrations/{registrationId}/approve` | Aprobar registro | ✅ | `{}` |
| `POST` | `/registrations/{registrationId}/reject` | Rechazar registro | ✅ | `{reason}` |

### Ticket Routes (`/tickets`)

| Método | Ruta | Descripción | Auth | Body/Params |
|--------|------|-------------|------|-------------|
| `GET` | `/registrations/{registrationId}/ticket` | Obtener ticket | ✅ | - |
| `GET` | `/tickets/{ticketId}` | Obtener ticket por ID | ✅ | - |
| `POST` | `/tickets/{ticketId}/validate` | Validar ticket (QR scan) | ✅ | `{eventId}` |
| `GET` | `/tickets/{ticketId}/qr` | Obtener QR code | ✅ | `?format={png|svg}` |

---

## 🏛️ **VENUES**

### Venue Routes (`/venues`)

| Método | Ruta | Descripción | Auth | Body/Params |
|--------|------|-------------|------|-------------|
| `POST` | `/venues` | Crear venue | ✅ | `{name, address, city, country, capacity, facilities?, contactInfo?}` |
| `GET` | `/venues` | Listar venues | ❌ | `?city={city}&capacity={min}-{max}&facilities={facility}&page={page}&limit={limit}` |
| `GET` | `/venues/{venueId}` | Obtener venue por ID | ❌ | - |
| `PUT` | `/venues/{venueId}` | Actualizar venue | ✅ | `{name?, address?, capacity?, facilities?, contactInfo?}` |
| `DELETE` | `/venues/{venueId}` | Eliminar venue | ✅ | - |
| `GET` | `/venues/{venueId}/availability` | Verificar disponibilidad | ❌ | `?startDate={date}&endDate={date}` |

---

## 📧 **INVITATIONS**

### Invitation Routes (`/invitations`)

| Método | Ruta | Descripción | Auth | Body/Params |
|--------|------|-------------|------|-------------|
| `POST` | `/events/{eventId}/invitations` | Enviar invitaciones | ✅ | `{emails: string[], personalMessage?}` |
| `GET` | `/events/{eventId}/invitations` | Listar invitaciones del evento | ✅ | `?status={status}&page={page}&limit={limit}` |
| `GET` | `/invitations/{token}` | Obtener invitación por token | ❌ | - |
| `POST` | `/invitations/{token}/respond` | Responder invitación | ❌ | `{response: 'accepted'|'declined'|'maybe'}` |
| `DELETE` | `/invitations/{invitationId}` | Cancelar invitación | ✅ | - |

---

## 📊 **ATTENDANCE**

### Attendance Routes (`/attendance`)

| Método | Ruta | Descripción | Auth | Body/Params |
|--------|------|-------------|------|-------------|
| `POST` | `/events/{eventId}/check-in` | Check-in de asistente | ✅ | `{ticketCode|ticketId, notes?}` |
| `POST` | `/events/{eventId}/check-out` | Check-out de asistente | ✅ | `{attendanceId}` |
| `GET` | `/events/{eventId}/attendance` | Lista de asistencia | ✅ | `?status={checked-in|checked-out}&page={page}&limit={limit}` |
| `GET` | `/events/{eventId}/attendance/stats` | Estadísticas de asistencia | ✅ | - |

---

## 🔔 **NOTIFICATIONS**

### Notification Routes (`/notifications`)

| Método | Ruta | Descripción | Auth | Body/Params |
|--------|------|-------------|------|-------------|
| `GET` | `/notifications` | Listar notificaciones | ✅ | `?type={type}&read={true|false}&page={page}&limit={limit}` |
| `PUT` | `/notifications/{notificationId}/read` | Marcar como leída | ✅ | `{}` |
| `PUT` | `/notifications/mark-all-read` | Marcar todas como leídas | ✅ | `{}` |
| `DELETE` | `/notifications/{notificationId}` | Eliminar notificación | ✅ | - |
| `GET` | `/notifications/unread-count` | Contar no leídas | ✅ | - |

---

## 📈 **ANALYTICS & REPORTS**

### Analytics Routes (`/analytics`)

| Método | Ruta | Descripción | Auth | Body/Params |
|--------|------|-------------|------|-------------|
| `GET` | `/analytics/dashboard` | Dashboard principal | ✅ | `?period={7d|30d|90d|1y}` |
| `GET` | `/analytics/events/{eventId}` | Analíticas del evento | ✅ | - |
| `GET` | `/analytics/events/{eventId}/registrations` | Reporte de registraciones | ✅ | `?format={json|csv|pdf}` |
| `GET` | `/analytics/events/{eventId}/attendance` | Reporte de asistencia | ✅ | `?format={json|csv|pdf}` |
| `GET` | `/analytics/organization/{orgId}` | Analíticas de organización | ✅ | `?period={period}` |

---

## 🔍 **SEARCH & FILTERS**

### Search Routes (`/search`)

| Método | Ruta | Descripción | Auth | Body/Params |
|--------|------|-------------|------|-------------|
| `GET` | `/search/events` | Búsqueda avanzada de eventos | ❌ | `?q={query}&category={cat}&location={loc}&dateFrom={date}&dateTo={date}&price={min}-{max}&page={page}` |
| `GET` | `/search/venues` | Búsqueda de venues | ❌ | `?q={query}&city={city}&capacity={min}-{max}&facilities={facilities}` |
| `GET` | `/search/organizations` | Búsqueda de organizaciones | ✅ | `?q={query}&location={location}` |

---

## 🛠️ **ADMIN ROUTES**

### Admin Routes (`/admin`) - Solo Admin

| Método | Ruta | Descripción | Auth | Body/Params |
|--------|------|-------------|------|-------------|
| `GET` | `/admin/users` | Listar todos los usuarios | ✅ | `?status={active|inactive}&role={role}&page={page}` |
| `PUT` | `/admin/users/{userId}/status` | Cambiar estado de usuario | ✅ | `{status: 'active'|'inactive'|'banned'}` |
| `GET` | `/admin/events` | Listar todos los eventos | ✅ | `?status={status}&page={page}` |
| `GET` | `/admin/analytics` | Analíticas del sistema | ✅ | `?period={period}` |
| `GET` | `/admin/audit-logs` | Logs de auditoría | ✅ | `?action={action}&entityType={type}&page={page}` |

---

## 📄 **FILE MANAGEMENT**

### File Routes (`/files`)

| Método | Ruta | Descripción | Auth | Body/Params |
|--------|------|-------------|------|-------------|
| `POST` | `/files/upload` | Subir archivo | ✅ | `multipart/form-data: {file, type: 'avatar'|'banner'|'document'}` |
| `GET` | `/files/{fileId}` | Obtener archivo | ❌ | - |
| `DELETE` | `/files/{fileId}` | Eliminar archivo | ✅ | - |

---

## 🔒 **MIDDLEWARE & SECURITY**

### Middleware Stack
1. **CORS** - Cross-Origin Resource Sharing
2. **Rate Limiting** - 100 req/min por IP, 1000 req/min autenticado
3. **Authentication** - JWT Bearer Token
4. **Authorization** - Role-based access control
5. **Validation** - Joi/Yup schema validation
6. **Audit Logging** - Todas las operaciones CRUD
7. **Error Handling** - Manejo centralizado de errores

### Headers Requeridos
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
X-API-Version: 1.0.0
```

### Códigos de Respuesta HTTP

| Código | Descripción |
|---------|-------------|
| `200` | Operación exitosa |
| `201` | Recurso creado exitosamente |
| `204` | Operación exitosa sin contenido |
| `400` | Solicitud inválida |
| `401` | No autenticado |
| `403` | Sin permisos |
| `404` | Recurso no encontrado |
| `409` | Conflicto (duplicado) |
| `422` | Error de validación |
| `429` | Límite de rate excedido |
| `500` | Error interno del servidor |