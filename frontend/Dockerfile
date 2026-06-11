FROM node:22-alpine

WORKDIR /app

# Copiamos los archivos de configuración primero
COPY package*.json ./

# Instalamos todas las dependencias dentro de la imagen
RUN npm install

# Exponemos el puerto de Vite
EXPOSE 5173
