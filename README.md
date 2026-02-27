# 🛍️ MiTienda — App de Comercio Electrónico

## 🚀 Instrucciones para Ejecutar

### Prerrequisitos

- **Node.js** ≥ 18
- **Expo Go** en tu dispositivo móvil (App Store / Play Store)

### Instalación y ejecución

```bash
# 1. Ir al directorio del proyecto
cd MiApp

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npx expo start
```

Para abrir directamente en un emulador:

```bash
# Android
npx expo start --android

# iOS
npx expo start --ios

# Web
npx expo start --web
```

---

## 🔗 Cómo probar Deep Links

El esquema configurado es `myapp://`. Las rutas disponibles son:

| URL | Destino |
|---|---|
| `myapp://home` | Pantalla Home (lista de productos) |
| `myapp://product/3` | Detalle del producto con id 3 |
| `myapp://cart` | Carrito de compras |
| `myapp://profile` | Perfil del usuario |
| `myapp://checkout` | Pantalla de checkout |

### Probar en Android

```bash
# Usando npx
npx uri-scheme open "myapp://product/42" --android

# Usando adb directamente
adb shell am start -a android.intent.action.VIEW -d "myapp://cart"
```

### Probar en iOS

```bash
npx uri-scheme open "myapp://product/42" --ios

# O con xcrun en simulador
xcrun simctl openurl booted "myapp://product/3"
```

### Probar con Expo Go

```bash
npx uri-scheme open "exp://127.0.0.1:8081/--/product/5" --android
```
