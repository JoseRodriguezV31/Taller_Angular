# 📺 Angular TV Series Manager

Una aplicación web desarrollada en Angular para gestionar y visualizar series de televisión, creada como parte del taller de Angular.

## ✨ Características

- **🎯 Gestión de Series**: Visualiza información completa de series de TV
- **📊 Bootstrap Table**: Tabla responsive con ID, nombre, canal y temporadas
- **🧮 Cálculo Automático**: Promedio de temporadas calculado dinámicamente
- **🛡️ Sistema Resiliente**: API externa con fallback a datos locales
- **⚡ Angular 20**: Arquitectura moderna con componentes standalone
- **🎨 Bootstrap 5**: Diseño responsive y profesional

## 🚀 Ejecución Rápida

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm start

# Acceder a la aplicación
http://localhost:4200
```

## 📋 Requisitos

- **Node.js**: >= 18.x
- **Angular CLI**: >= 20.x
- **NPM**: >= 8.x

## 🏗️ Instalación Detallada

1. **Clonar el repositorio**
   ```bash
   git clone <tu-repo-url>
   cd angular-series-taller-fixed
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar aplicación**
   ```bash
   npm start
   ```

4. **Build para producción**
   ```bash
   npm run build
   ```

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── series/
│   │   ├── serie.model.ts      # Modelo de datos Serie
│   │   ├── series.service.ts   # Servicio HTTP con fallback
│   │   └── series-list/        # Componente tabla
│   ├── app.ts                  # Componente principal
│   └── app.config.ts          # Configuración Angular
├── assets/
│   └── series.json            # Datos locales de respaldo
└── styles.css                 # Estilos globales + Bootstrap
```

## 🎯 Funcionalidades Implementadas

### 📺 Modelo Serie
```typescript
class Serie {
  id: number;
  name: string;
  channel: string;
  seasons: number;
  description?: string;
  webpage?: string;
  poster?: string;
}
```

### 🌐 Servicio HTTP Resiliente
- **API Externa**: Carga desde GitHub Gist
- **Fallback Local**: Datos desde `assets/series.json`
- **Manejo de Errores**: CORS y conectividad

### 📊 Tabla Bootstrap Responsive
- Visualización clara de series
- Columnas: ID, Nombre, Canal, Temporadas
- Cálculo automático del promedio

## 🛠️ Tecnologías

- **Angular 20** - Framework principal
- **TypeScript** - Lenguaje de programación
- **Bootstrap 5** - Framework CSS
- **RxJS** - Programación reactiva
- **HttpClient** - Comunicación HTTP

## 📝 Scripts Disponibles

```bash
npm start        # Servidor de desarrollo
npm run build    # Build de producción
npm test         # Ejecutar tests
npm run lint     # Linter de código
```

## 🔧 Configuración

### Variables de Entorno
- **API URL**: Configurable en `series.service.ts`
- **Puerto**: Por defecto 4200, configurable en `angular.json`

### Datos de Prueba
El proyecto incluye 6 series de ejemplo en `src/assets/series.json`:
- Breaking Bad (AMC, 5 temporadas)
- Orange Is the New Black (Netflix, 6 temporadas)
- Game of Thrones (HBO, 8 temporadas)
- Y más...

## 🤝 Contribuir

1. Fork el proyecto
2. Crear rama feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 👨‍💻 Autor

Desarrollado como parte del Taller de Angular

---

⭐ **¡Dale una estrella si te fue útil!** ⭐