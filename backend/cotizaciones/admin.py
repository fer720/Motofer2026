from django.contrib import admin
from .models import Cotizacion, DetalleCotizacion

class DetalleCotizacionInline(admin.TabularInline):
    model = DetalleCotizacion
    extra = 1

@admin.register(Cotizacion)
class CotizacionAdmin(admin.ModelAdmin):
    list_display = ['id', 'cliente', 'estado', 'creado_en']
    list_filter = ['estado']
    inlines = [DetalleCotizacionInline]
