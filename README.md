Tripleten — web_project_around_react
Around the U.S. — React

Autor: Marcos Santiz
Enlace: https://mbsantiz.github.io/web_project_around_react/

Proyecto 14 del Bootcamp Software Developer

📝 Descripción del Proyecto

En este proyecto se transfirió el sitio web "Alrededor de los EE.UU." de JavaScript vanilla a React, utilizando Vite como herramienta de construcción. Se componentizó toda la aplicación siguiendo las mejores prácticas de React, incluyendo el manejo de estado con hooks y el uso de props para comunicación entre componentes.

La aplicación permite:

Ver tarjetas de destinos turísticos
Abrir imágenes en pantalla completa
Editar información del perfil
Cambiar la foto de perfil
Agregar nuevas tarjetas
✨ Características principales
👤 Perfil de usuario
Visualización del nombre y descripción del usuario
Popup para editar el perfil
Popup para cambiar la foto de perfil con efecto hover
➕ Agregar nuevos lugares
Formulario en popup para agregar nuevas tarjetas
Campos de título y URL de imagen
🖼️ Vista ampliada de imágenes
Al hacer clic en una imagen se abre en pantalla completa
Muestra el nombre de la tarjeta como caption
Se puede cerrar con el botón X
🗂️ Tarjetas
Renderizado dinámico con datos ficticios
Botón de like por tarjeta
Botón de eliminar por tarjeta
⚛️ Arquitectura de Componentes
App
├── Header
├── Main
│ ├── Card (x n)
│ ├── Popup
│ │ ├── NewCard
│ │ ├── EditProfile
│ │ └── EditAvatar
│ └── ImagePopup
└── Footer
Componentes principales:
App — componente raíz que ensambla la aplicación
Header — logo y línea de separación
Main — contenido principal con perfil y tarjetas, maneja el estado de los popups
Footer — pie de página con copyright
Card — tarjeta individual con imagen, título, like y eliminar
Popup — componente genérico y reutilizable para ventanas emergentes
NewCard — formulario para agregar nueva tarjeta
EditProfile — formulario para editar perfil
EditAvatar — formulario para cambiar foto de perfil
ImagePopup — vista ampliada de imagen
🧠 Conceptos de React utilizados
Componentes funcionales — toda la aplicación usa funciones
Props — comunicación entre componentes padre e hijo
Children — el componente Popup es genérico gracias a children
useState — manejo del estado de popups y tarjeta seleccionada
Renderizado condicional — los popups se muestran con {condition && <Component />}
map() — renderizado de lista de tarjetas
Importación de imágenes — imágenes importadas como módulos
🛠️ Tecnologías utilizadas

React 19

Componentes funcionales
Hooks (useState)
JSX

Vite

Servidor de desarrollo en puerto 3000
Hot Module Replacement (HMR)
Bundling optimizado

CSS3

Metodología BEM
Grid y Flexbox
Diseño responsivo

JavaScript ES6+

Módulos (import/export)
Arrow functions
Desestructuración
Spread operator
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
│ │ └── Popup/
│ │ └── Popup.jsx
│ ├── images/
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
