## 4. Mapa de rutas Frontend

Ahora continuemos con el cuarto documento: **Mapa de rutas Frontend**

Este documento define la estructura de navegación, componentes, páginas y flujos de usuario de la aplicación web, diseñada con arquitectura SPA (Single Page Application) y responsive design.

### Tecnología Base
- **Framework**: React 18+ / Vue 3+ / Angular 15+
- **Router**: React Router v6 / Vue Router v4 / Angular Router
- **State Management**: Redux Toolkit / Vuex / NgRx
- **UI Framework**: Material-UI / Tailwind CSS / Bootstrap 5

### URL Base
```
https://eventmanager.com
```

---

## 🏠 **PUBLIC ROUTES** (No requieren autenticación)

### Landing & Marketing Pages

| Ruta | Componente | Descripción | Meta Tags |
|------|------------|-------------|-----------|
| `/` | `LandingPage` | Página principal con hero, features y CTA | SEO optimized |
| `/about` | `AboutPage` | Información sobre la plataforma | Static content |
| `/pricing` | `PricingPage` | Planes y precios | Dynamic pricing |
| `/contact` | `ContactPage` | Formulario de contacto | Contact form |
| `/privacy` | `PrivacyPage` | Política de privacidad | Legal content |
| `/terms` | `TermsPage` | Términos de servicio | Legal content |
| `/help` | `HelpCenter` | Centro de ayuda y FAQ | Search enabled |

### Authentication Pages

| Ruta | Componente | Descripción | Redirects |
|------|------------|-------------|-----------|
| `/login` | `LoginPage` | Formulario de inicio de sesión | → `/dashboard` (if authenticated) |
| `/register` | `RegisterPage` | Formulario de registro | → `/verify-email` |
| `/forgot-password` | `ForgotPasswordPage` | Solicitud de reset | → `/login` (after submit) |
| `/reset-password/:token` | `ResetPasswordPage` | Restablecer contraseña | → `/login` (after reset) |
| `/verify-email/:token?` | `EmailVerificationPage` | Verificación de email | → `/dashboard` (after verification) |

### Public Event Discovery

| Ruta | Componente | Descripción | Features |
|------|------------|-------------|----------|
| `/events` | `PublicEventsPage` | Listado público de eventos | Search, filters, pagination |
| `/events/:slug` | `EventDetailsPage` | Detalles del evento público | Social sharing, registration |
| `/events/category/:category` | `CategoryEventsPage` | Eventos por categoría | Category filtering |
| `/events/search` | `EventSearchPage` | Búsqueda avanzada | Advanced filters |
| `/venues/:venueId` | `VenueDetailsPage` | Información del venue | Map integration |

### Invitation & Registration

| Ruta | Componente | Descripción | Features |
|------|------------|-------------|----------|
| `/invite/:token` | `InvitationPage` | Página de invitación | Accept/decline options |
| `/register-event/:eventId` | `EventRegistrationPage` | Registro a evento | Form validation, payment |

---

## 🔒 **PROTECTED ROUTES** (Requieren autenticación)

### Main Navigation Structure
```
/dashboard (Layout: MainLayout)
├── /events
├── /organizations  
├── /profile
├── /notifications
└── /analytics
```

### Dashboard & Overview

| Ruta | Componente | Descripción | Data Required |
|------|------------|-------------|---------------|
| `/dashboard` | `DashboardPage` | Panel principal del usuario | User stats, upcoming events |
| `/dashboard/overview` | `OverviewWidget` | Resumen de actividad | Recent activity, notifications |

### Event Management

| Ruta | Componente | Descripción | Permissions |
|------|------------|-------------|-------------|
| `/events` | `MyEventsPage` | Mis eventos (creados/registrado) | User events |
| `/events/create` | `CreateEventPage` | Crear nuevo evento | Create permission |
| `/events/:eventId` | `EventDetailPage` | Detalles del evento | View permission |
| `/events/:eventId/edit` | `EditEventPage` | Editar evento | Edit permission |
| `/events/:eventId/manage` | `EventManagementPage` | Panel de gestión del evento | Manage permission |
| `/events/:eventId/registrations` | `EventRegistrationsPage` | Gestión de registraciones | Manage permission |
| `/events/:eventId/staff` | `EventStaffPage` | Gestión de staff | Admin permission |
| `/events/:eventId/analytics` | `EventAnalyticsPage` | Analíticas del evento | View analytics |
| `/events/:eventId/check-in` | `CheckInPage` | Control de asistencia | Check-in permission |
| `/events/:eventId/attendees` | `AttendeesPage` | Lista de asistentes | View attendees |

### Organization Management

| Ruta | Componente | Descripción | Permissions |
|------|------------|-------------|-------------|
| `/organizations` | `OrganizationsPage` | Mis organizaciones | User organizations |
| `/organizations/create` | `CreateOrganizationPage` | Crear organización | Create permission |
| `/organizations/:orgId` | `OrganizationDetailPage` | Detalles de organización | View permission |
| `/organizations/:orgId/edit` | `EditOrganizationPage` | Editar organización | Edit permission |
| `/organizations/:orgId/members` | `OrganizationMembersPage` | Gestión de miembros | Manage members |
| `/organizations/:orgId/events` | `OrganizationEventsPage` | Eventos de la organización | View events |
| `/organizations/:orgId/analytics` | `OrganizationAnalyticsPage` | Analíticas de organización | View analytics |

### User Profile & Settings

| Ruta | Componente | Descripción | Features |
|------|------------|-------------|----------|
| `/profile` | `ProfilePage` | Perfil del usuario | Edit profile, avatar upload |
| `/profile/edit` | `EditProfilePage` | Editar perfil | Form validation |
| `/profile/security` | `SecuritySettingsPage` | Configuración de seguridad | Change password, 2FA |
| `/profile/notifications` | `NotificationSettingsPage` | Preferencias de notificaciones | Email/push preferences |
| `/profile/billing` | `BillingPage` | Facturación y pagos | Payment methods, invoices |

### Registration & Ticket Management

| Ruta | Componente | Descripción | Features |
|------|------------|-------------|----------|
| `/registrations` | `MyRegistrationsPage` | Mis registraciones | Status filtering |
| `/registrations/:registrationId` | `RegistrationDetailPage` | Detalles de registro | Download ticket |
| `/tickets/:ticketId` | `TicketPage` | Ticket digital | QR code, event info |

### Venue Management

| Ruta | Componente | Descripción | Permissions |
|------|------------|-------------|-------------|
| `/venues` | `VenuesPage` | Gestión de venues | Venue owner |
| `/venues/create` | `CreateVenuePage` | Crear venue | Create permission |
| `/venues/:venueId/edit` | `EditVenuePage` | Editar venue | Edit permission |
| `/venues/:venueId/calendar` | `VenueCalendarPage` | Calendario del venue | View bookings |

### Notifications

| Ruta | Componente | Descripción | Features |
|------|------------|-------------|----------|
| `/notifications` | `NotificationsPage` | Centro de notificaciones | Mark as read, filtering |

### Analytics & Reports

| Ruta | Componente | Descripción | Permissions |
|------|------------|-------------|-------------|
| `/analytics` | `AnalyticsPage` | Dashboard de analíticas | View analytics |
| `/analytics/events` | `EventAnalyticsPage` | Analíticas de eventos | Event analytics |
| `/analytics/organizations` | `OrgAnalyticsPage` | Analíticas de organizaciones | Org analytics |

---

## 👑 **ADMIN ROUTES** (Solo administradores)

### Admin Panel

| Ruta | Componente | Descripción | Features |
|------|------------|-------------|----------|
| `/admin` | `AdminDashboardPage` | Panel de administración | System overview |
| `/admin/users` | `AdminUsersPage` | Gestión de usuarios | User management |
| `/admin/users/:userId` | `AdminUserDetailPage` | Detalles de usuario | User profile, actions |
| `/admin/events` | `AdminEventsPage` | Gestión de eventos | Event moderation |
| `/admin/organizations` | `AdminOrganizationsPage` | Gestión de organizaciones | Org management |
| `/admin/categories` | `AdminCategoriesPage` | Gestión de categorías | CRUD categories |
| `/admin/venues` | `AdminVenuesPage` | Gestión de venues | Venue approval |
| `/admin/analytics` | `AdminAnalyticsPage` | Analíticas del sistema | System metrics |
| `/admin/audit-logs` | `AdminAuditLogsPage` | Logs de auditoría | System logs |
| `/admin/settings` | `AdminSettingsPage` | Configuración del sistema | System config |

---

## 📱 **MOBILE-SPECIFIC ROUTES**

### Mobile App Navigation (React Native / PWA)

| Ruta | Componente | Descripción | Mobile Features |
|------|------------|-------------|-----------------|
| `/mobile/scanner` | `QRScannerPage` | Escáner QR para check-in | Camera integration |
| `/mobile/offline-sync` | `OfflineSyncPage` | Sincronización offline | Offline mode |
| `/mobile/location` | `LocationPage` | Eventos cercanos | GPS integration |

---

## 🎨 **LAYOUT COMPONENTS**

### Layout Hierarchy

```
App (Router Provider)
├── PublicLayout
│   ├── Header (Navigation, Auth buttons)
│   ├── Main Content
│   └── Footer
├── AuthLayout  
│   ├── Auth Forms
│   └── Background/Branding
├── MainLayout (Authenticated)
│   ├── TopBar (User menu, notifications)
│   ├── Sidebar (Navigation menu)
│   ├── Main Content Area
│   └── Bottom Bar (Mobile)
└── AdminLayout
    ├── Admin TopBar
    ├── Admin Sidebar
    └── Admin Content
```

### Shared Components

| Componente | Descripción | Props |
|------------|-------------|-------|
| `EventCard` | Tarjeta de evento | `event, showActions, size` |
| `UserAvatar` | Avatar de usuario | `user, size, showOnline` |
| `LoadingSpinner` | Indicador de carga | `size, color` |
| `SearchBar` | Barra de búsqueda | `onSearch, placeholder, filters` |
| `DataTable` | Tabla de datos | `data, columns, actions` |
| `Modal` | Modal genérico | `isOpen, title, children` |
| `Toast` | Notificaciones toast | `type, message, duration` |
| `Breadcrumbs` | Navegación breadcrumb | `items` |
| `Pagination` | Paginación | `currentPage, totalPages, onPageChange` |

---

## 🔄 **NAVIGATION FLOWS**

### User Registration Flow
```
/register → /verify-email → /dashboard → /profile/complete
```

### Event Creation Flow
```
/events → /events/create → /events/:id/manage → /events/:id/publish
```

### Event Registration Flow
```
/events → /events/:slug → /register-event/:id → /registrations/:id
```

### Check-in Flow
```
/events/:id/check-in → QR Scanner → Attendance Confirmation
```

---

## 📊 **STATE MANAGEMENT**

### Redux Store Structure (ejemplo con Redux Toolkit)

```javascript
store/
├── auth/
│   ├── authSlice.js (user, token, permissions)
│   └── authAPI.js
├── events/
│   ├── eventsSlice.js (events, filters, pagination)
│   └── eventsAPI.js
├── organizations/
│   ├── organizationsSlice.js
│   └── organizationsAPI.js
├── notifications/
│   ├── notificationsSlice.js
│   └── notificationsAPI.js
├── ui/
│   ├── uiSlice.js (modals, loading, errors)
│   └── themeSlice.js
└── index.js (store configuration)
```

### Context Providers
```javascript
<AuthProvider>
  <ThemeProvider>
    <NotificationProvider>
      <Router>
        <App />
      </Router>
    </NotificationProvider>
  </ThemeProvider>
</AuthProvider>
```

---

## 🛡️ **ROUTE PROTECTION & PERMISSIONS**

### Protected Route Component
```javascript
<ProtectedRoute 
  component={EventManagementPage} 
  requiredPermissions={['events.manage']}
  requiredRoles={['organizer', 'admin']}
  fallback={<UnauthorizedPage />}
/>
```

### Permission Levels
- **Public**: Acceso sin autenticación
- **User**: Usuario autenticado
- **Organizer**: Organizador de eventos
- **Admin**: Administrador del sistema
- **SuperAdmin**: Super administrador

---

## 📱 **RESPONSIVE DESIGN BREAKPOINTS**

| Breakpoint | Width | Navigation | Layout |
|------------|-------|------------|--------|
| Mobile | < 768px | Bottom tabs | Single column |
| Tablet | 768px - 1024px | Collapsible sidebar | Two columns |
| Desktop | > 1024px | Full sidebar | Multi-column |
| Large | > 1440px | Extended sidebar | Wide layout |

---

## 🔍 **SEO & META TAGS**

### Dynamic Meta Tags
```javascript
// Event detail page
<meta name="title" content="{Event Title} - EventManager" />
<meta name="description" content="{Event Description}" />
<meta property="og:title" content="{Event Title}" />
<meta property="og:image" content="{Event Banner}" />
<meta property="og:url" content="https://eventmanager.com/events/{slug}" />
```

### Sitemap Structure
```
/
/events
/events/category/*
/about
/pricing
/help
```

---

## ⚡ **PERFORMANCE OPTIMIZATIONS**

### Code Splitting
```javascript
// Lazy loading for routes
const EventManagementPage = lazy(() => import('./pages/EventManagementPage'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
```

### Caching Strategy
- **Static assets**: Long-term caching
- **API responses**: Short-term caching with SWR
- **Images**: Lazy loading with placeholders
- **Components**: React.memo for expensive renders

---

## 🎯 **ERROR HANDLING & FALLBACKS**

### Error Boundaries
| Ruta | Fallback Component | Recovery Action |
|------|-------------------|-----------------|
| `/events/*` | `EventErrorFallback` | Retry, go back |
| `/admin/*` | `AdminErrorFallback` | Report error |
| `/*` | `GlobalErrorFallback` | Reload app |
