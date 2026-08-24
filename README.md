Tripleten — web_project_around_react
Around the U.S. — Proyecto 14 (React + API REST)

Autor: Marcos Santiz
Enlace: https://mbsantiz.github.io/web_project_around_react/

Proyecto 14 del Bootcamp Software Developer

📝 Descripción del Proyecto

En este proyecto se transfirió el sitio web "Alrededor de los EE.UU." de JavaScript vanilla a React, utilizando Vite como herramienta de construcción. Se componentizó toda la aplicación siguiendo las mejores prácticas de React, incluyendo el manejo de estado con hooks, uso de contexto para datos globales, y conexión completa con una API REST.

La aplicación permite:

Ver tarjetas de destinos turísticos reales desde el servidor
Abrir imágenes en pantalla completa
Editar información del perfil y guardarla en el servidor
Cambiar la foto de perfil
Agregar nuevas tarjetas conectadas a la API
Dar like y quitar like a tarjetas
Eliminar tarjetas del servidor
✨ Características principales
👤 Perfil de usuario
Datos reales del usuario cargados desde la API al iniciar
Popup para editar el perfil — guarda en el servidor
Popup para cambiar la foto de perfil con efecto hover
Contexto global para compartir datos del usuario en toda la app
➕ Agregar nuevos lugares
Formulario en popup para agregar nuevas tarjetas
Tarjeta guardada en el servidor y renderizada inmediatamente
❤️ Likes
Toggle de like conectado a la API
Cambia visualmente entre corazón vacío y relleno
🗑️ Eliminar tarjetas
Eliminación conectada al servidor
La tarjeta desaparece del DOM solo si el servidor confirma
🖼️ Vista ampliada de imágenes
Al hacer clic en una imagen se abre en pantalla completa
Se cierra con botón X, tecla ESC o clic en el overlay
⚛️ Arquitectura de Componentes
App
├── Header
├── Main
│ ├── Card (x n)
│ ├── Popup
│ │ ├── NewCard
│ │ ├── EditProfile
│ │ ├── EditAvatar
│ │ └── RemoveCard
│ └── ImagePopup
└── Footer
Componentes principales:
App — componente raíz, maneja toda la lógica de la API y el estado global
Header — logo y línea de separación
Main — contenido principal con perfil y tarjetas
Footer — pie de página con copyright
Card — tarjeta individual con imagen, título, like y eliminar
Popup — componente genérico y reutilizable para ventanas emergentes
NewCard — formulario para agregar nueva tarjeta
EditProfile — formulario para editar perfil
EditAvatar — formulario para cambiar foto de perfil
RemoveCard — confirmación de eliminación
ImagePopup — vista ampliada de imagen
🌐 Conexión con la API

La aplicación se conecta al servidor mediante la clase Api en src/utils/api.js:

Base URL: https://around-api.es.tripleten-services.com/v1
Autenticación: Token personal en el header authorization
Carga inicial: Promise.all() para cargar usuario y tarjetas en paralelo
Endpoints utilizados
Método Endpoint Descripción
GET /users/me Obtener información del usuario
PATCH /users/me Actualizar perfil
PATCH /users/me/avatar Actualizar foto de perfil
GET /cards Obtener tarjetas iniciales
POST /cards Agregar nueva tarjeta
DELETE /cards/:id Eliminar tarjeta
PUT /cards/:id/likes Dar like
DELETE /cards/:id/likes Quitar like
🧠 Conceptos de React utilizados
Componentes funcionales — toda la aplicación usa funciones
Props — comunicación entre componentes padre e hijo
Children — el componente Popup es genérico gracias a children
useState — manejo del estado de popups, tarjetas y usuario
useEffect — carga inicial de datos y listeners de teclado
useContext — contexto global para datos del usuario
Renderizado condicional — popups con {condition && <Component />}
map() y filter() — renderizado y actualización de listas
Importación de imágenes — imágenes importadas como módulos
📁 Estructura del Proyecto
/web_project_around_react/
├── public/
├── src/
│ ├── blocks/
│ │ ├── cover.css
│ │ ├── elements.css
│ │ ├── footer.css
│ │ ├── form.css
│ │ ├── header.css
│ │ ├── media.css
│ │ ├── page.css
│ │ └── popupimage.css
│ ├── components/
│ │ ├── App.jsx
│ │ ├── Footer/
│ │ │ └── Footer.jsx
│ │ ├── Header/
│ │ │ └── Header.jsx
│ │ └── Main/
│ │ ├── Main.jsx
│ │ └── components/
│ │ ├── Card/
│ │ │ └── Card.jsx
│ │ ├── EditAvatar/
│ │ │ └── EditAvatar.jsx
│ │ ├── EditProfile/
│ │ │ └── EditProfile.jsx
│ │ ├── ImagePopup/
│ │ │ └── ImagePopup.jsx
│ │ ├── NewCard/
│ │ │ └── NewCard.jsx
│ │ ├── RemoveCard/
│ │ │ └── RemoveCard.jsx
│ │ └── Popup/
│ │ └── Popup.jsx
│ ├── contexts/
│ │ └── CurrentUserContext.js
│ ├── images/
│ ├── utils/
│ │ └── api.js
│ ├── vendor/
│ │ ├── fonts.css
│ │ ├── normalize.css
│ │ └── fonts/
│ ├── index.css
│ └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
🚀 Instalación y uso
bash

# Clonar el repositorio

git clone https://github.com/mbsantiz/web_project_around_react.git

# Instalar dependencias

npm install

# Iniciar servidor de desarrollo

npm run dev

# Construir para producción

npm run build
