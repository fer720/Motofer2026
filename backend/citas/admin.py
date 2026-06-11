from django.contrib import admin
from .models import Cita

@admin.register(Cita)
class CitaAdmin(admin.ModelAdmin):
    list_display = ['cliente', 'servicio', 'fecha', 'estado']
    list_filter = ['estado']
    search_fields = ['cliente__nombre']

