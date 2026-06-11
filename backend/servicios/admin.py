from django.contrib import admin
from .models import Servicio

@admin.register(Servicio)
class ServicioAdmin(admin.ModelAdmin):
    list_display = ['nombre', 'precio_referencial', 'duracion_estimada', 'disponible']
    list_filter = ['disponible']
    search_fields = ['nombre']
