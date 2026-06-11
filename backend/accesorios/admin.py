from django.contrib import admin
from .models import CategoriaAccesorio, Accesorio

@admin.register(CategoriaAccesorio)
class CategoriaAccesorioAdmin(admin.ModelAdmin):
    list_display = ['nombre']

@admin.register(Accesorio)
class AccesorioAdmin(admin.ModelAdmin):
    list_display = ['nombre', 'categoria', 'precio', 'stock', 'disponible']
    list_filter = ['categoria', 'disponible']
    search_fields = ['nombre']
