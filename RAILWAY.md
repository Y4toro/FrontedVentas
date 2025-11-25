# Railway Deployment for Ventas FE

Instrucciones para desplegar en Railway:

## 1. Requisitos previos:

- Cuenta en Railway (railway.app)
- Git configurado
- Este repositorio pusheado a GitHub

## 2. Pasos para desplegar:

### Opción A: Desplegar desde GitHub (Recomendado)

1. Ve a https://railway.app
2. Inicia sesión con tu cuenta
3. Click en "+ New Project" → "Deploy from GitHub repo"
4. Selecciona tu repositorio
5. Railway detectará el Dockerfile automáticamente
6. Configura las variables de entorno si es necesario:
   - PORT: 3000 (ya está por defecto)
7. Click en "Deploy"

### Opción B: Desplegar con CLI

```bash
npm install -g @railway/cli
railway login
railway init
railway up
```

## 3. Variables de entorno recomendadas:

```
NODE_ENV=production
PORT=3000
```

## 4. Configuración en Railway:

- **Build Command**: `npm run build`
- **Start Command**: `serve -s dist -l 3000`
- **Port**: 3000

## 5. URLs de la API que usa:

- https://ventas-production-06b1.up.railway.app/api/Clientes
- https://ventas-production-06b1.up.railway.app/api/Pedidos
- https://ventas-production-06b1.up.railway.app/api/Ventas
- https://ventas-production-06b1.up.railway.app/api/Promociones/Promocion
- (Todas definidas en src/services/apis/)

## 6. Verificar el deploy:

Una vez deployado, Railway te dará una URL como:
https://ventas-fe-production-xxxx.railway.app

## Troubleshooting:

- Si falla el build: Revisa los logs en Railway Dashboard
- Si no encuentra el puerto: Railway automáticamente asigna PORT
- Si hay CORS: Las APIs ya están configuradas para aceptar requests desde cualquier origen
