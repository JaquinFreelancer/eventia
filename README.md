# 📅 Eventia Sistema de Gestión de Eventos

Aplicación web moderna para la organización y gestión de eventos, conferencias, talleres o reuniones. Diseñada para facilitar la planificación, inscripción y seguimiento de asistentes en diferentes tipos de actividades profesionales o académicas.

---

## 🚀 Funcionalidades

* Creación y administración de eventos
* Gestión de inscripciones y listas de asistentes
* Envío de invitaciones por correo
* Confirmación y control de asistencia con **códigos QR**
* Autenticación segura con **JWT**
* Envío de emails automáticos (confirmaciones, recordatorios)

Ideal para:

* Empresas
* Universidades
* Organizadores de meetups
* Ferias y seminarios

---

## 🛠️ Tecnologías

### 🔷 Frontend

* **[Next.js](https://nextjs.org/):** Framework basado en React, rápido, escalable y optimizado para SEO.
* **[Shadcn UI](https://ui.shadcn.com/):** Sistema de componentes modernos y accesibles.
* **[Tailwind CSS](https://tailwindcss.com/):** Utilidades para construir interfaces responsivas y personalizables.

### 🔶 Backend

* **[NestJS](https://nestjs.com/):** Framework backend modular y escalable sobre Node.js.
* **[Prisma ORM](https://www.prisma.io/):** Abstracción de base de datos moderna para consultas eficientes.
* **[JWT (AuthJS)](https://authjs.dev/):** Sistema de autenticación y autorización basado en tokens.

### 🗄️ Base de datos

* **SQLite3:** Motor de base de datos ligero, ideal para entornos de desarrollo y producción pequeños.

### ✉️ Extras

* **[Nodemailer / Resend](https://resend.com/):** Envío automatizado de emails (invitaciones, recordatorios, confirmaciones).
* **[qrcode / qrcode.react](https://github.com/zpao/qrcode.react):** Generación de códigos QR para control de acceso y asistencia.
* **Despliegue:** Soporte para **Vercel**, **Render** y **Railway**.

---

## 📦 Estructura general

```
/frontend       # Next.js + Tailwind + Shadcn
/backend        # NestJS + Prisma ORM
/docs           # Documentacion y diagramas
/emails         # Plantillas de correo
/qr             # Lógica para generación de códigos QR
```

---

## 🔐 Seguridad

* Autenticación basada en JWT (AuthJS)
* Rutas protegidas por rol (organizador/asistente)
* Control de asistencia mediante escaneo de QR

---

## 🧪 Próximos pasos

* Panel de estadísticas y reportes
* Integración con calendarios externos (Google Calendar, Outlook)
* Soporte para pagos e inscripción premium