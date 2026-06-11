from django.db import models

class Servicio(models.Model):
    nombre = models.CharField(max_length=200)
    descripcion = models.TextField(blank=True)
    precio_referencial = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True)
    duracion_estimada = models.CharField(max_length=100, blank=True)
    disponible = models.BooleanField(default=True)

    def __str__(self):
        return self.nombre

