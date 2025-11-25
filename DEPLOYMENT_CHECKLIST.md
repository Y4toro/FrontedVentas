# ✅ Checklist para desplegar en Railway

## 📦 Dependencias

- ✅ `react` y `react-dom` - Framework UI
- ✅ `bootstrap` - Estilos
- ✅ `serve` - Servidor de producción
- ✅ `vite` - Build tool
- ✅ `typescript` - Tipado
- ✅ Todas las dev dependencies necesarias

## 🔧 Scripts

```json
{
  "dev": "vite", // Para desarrollo local
  "build": "tsc -b && vite build", // Compila TypeScript y React
  "lint": "eslint .", // Validar código
  "preview": "vite preview", // Ver el build localmente
  "start": "serve -s dist -l $PORT" // Inicia el servidor (Railway usa esto)
}
```

## 📁 Archivos de configuración para Railway

### 1. **Dockerfile** ✅

- Build multietapa (optimizado)
- Node 20 Alpine (imagen pequeña)
- Usa `serve` para servir la app

### 2. **.dockerignore** ✅

- Excluye archivos innecesarios del build

### 3. **package.json** ✅

- `"serve"` en dependencies (necesario para producción)
- Scripts listos

## 🚀 Para desplegar:

### Opción 1: Desde Railway Dashboard (MÁS FÁCIL)

1. Ve a railway.app
2. "+ New Project" → "Deploy from GitHub repo"
3. Selecciona tu repo
4. Railway detecta el Dockerfile automáticamente
5. Click "Deploy"

### Opción 2: Desde CLI

```bash
npm install -g @railway/cli
railway login
railway init
railway up
```

## 🔑 Variables de entorno (Railway)

- `NODE_ENV`: production
- `PORT`: 3000 (Railway lo asigna automáticamente)

## ✨ Características del deploy:

- ✅ Build automático desde GitHub
- ✅ Base de datos: No necesita (todo es frontend)
- ✅ APIs: Conecta a https://ventas-production-06b1.up.railway.app
- ✅ Dominio: Railway proporciona automáticamente

## 📊 Tamaño final:

- ~150MB (imagen Docker con node_modules)
- Después de optimizar: ~50MB

## ⚠️ Cosas a verificar antes de subir:

1. ✅ Todas las URLs de API usan la URL correcta
2. ✅ No hay variables de entorno hardcodeadas
3. ✅ El build funciona localmente: `npm run build`
4. ✅ El preview funciona: `npm run preview`

## 🟢 Estado actual: LISTO PARA RAILWAY
