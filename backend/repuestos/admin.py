from django.contrib import admin
from .models import CategoriaRepuesto, Repuesto

@admin.register(CategoriaRepuesto)
class CategoriaRepuestoAdmin(admin.ModelAdmin):
    list_display = ['nombre']

@admin.register(Repuesto)
class RepuestoAdmin(admin.ModelAdmin):
    list_display = ['nombre', 'categoria', 'precio', 'stock', 'disponible']
    list_filter = ['categoria', 'disponible']
    search_fields = ['nombre']

