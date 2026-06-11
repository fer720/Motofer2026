from django.contrib import admin
from .models import Marca, Motocicleta

@admin.register(Marca)
class MarcaAdmin(admin.ModelAdmin):
    list_display = ['nombre']

@admin.register(Motocicleta)
class MotocicletaAdmin(admin.ModelAdmin):
    list_display = ['nombre', 'marca', 'tipo', 'cilindraje', 'precio', 'destacada', 'disponible']
    list_filter = ['tipo', 'marca', 'disponible']
    search_fields = ['nombre']
