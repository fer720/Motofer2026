from django.db import models

class Marca(models.Model):
    nombre = models.CharField(max_length=100)
    logo = models.ImageField(upload_to='marcas/', blank=True, null=True)

    def __str__(self):
        return self.nombre

class Motocicleta(models.Model):
    TIPO_CHOICES = [
        ('nueva', 'Nueva'),
        ('usada', 'Usada'),
        ('deportiva', 'Deportiva'),
        ('trabajo', 'Trabajo'),
        ('urbana', 'Urbana'),
        ('alto_cilindraje', 'Alto Cilindraje'),
    ]
    marca = models.ForeignKey(Marca, on_delete=models.CASCADE)
    nombre = models.CharField(max_length=200)
    tipo = models.CharField(max_length=20, choices=TIPO_CHOICES)
    cilindraje = models.IntegerField()
    precio = models.DecimalField(max_digits=12, decimal_places=2)
    descripcion = models.TextField(blank=True)
    imagen = models.ImageField(upload_to='motocicletas/', blank=True, null=True)
    destacada = models.BooleanField(default=False)
    disponible = models.BooleanField(default=True)
    creado_en = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.marca} {self.nombre}"
