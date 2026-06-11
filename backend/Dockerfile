FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /app

# Instalar herramientas esenciales del sistema para compilar dependencias como psycopg2
RUN apt-get update && apt-get install -y --no-install-recommends \
    gcc \
    libpq-dev \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Copiar el archivo de dependencias local al contenedor
COPY ./requirements.txt /app/

# Actualizar pip e instalar todas las dependencias listadas (Django, JWT, DRF, etc.)
RUN pip install --upgrade pip
RUN pip install -r requirements.txt
