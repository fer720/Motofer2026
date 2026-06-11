from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework.routers import DefaultRouter

from motocicletas.views import MarcaViewSet, MotocicletaViewSet
from repuestos.views import CategoriaRepuestoViewSet, RepuestoViewSet
from accesorios.views import CategoriaAccesorioViewSet, AccesorioViewSet
from servicios.views import ServicioViewSet
from clientes.views import ClienteViewSet
from citas.views import CitaViewSet
from cotizaciones.views import CotizacionViewSet, DetalleCotizacionViewSet

router = DefaultRouter()
router.register('marcas', MarcaViewSet)
router.register('motocicletas', MotocicletaViewSet)
router.register('repuestos/categorias', CategoriaRepuestoViewSet)
router.register('repuestos', RepuestoViewSet)
router.register('accesorios/categorias', CategoriaAccesorioViewSet)
router.register('accesorios', AccesorioViewSet)
router.register('servicios', ServicioViewSet)
router.register('clientes', ClienteViewSet)
router.register('citas', CitaViewSet)
router.register('cotizaciones', CotizacionViewSet)
router.register('detalles-cotizacion', DetalleCotizacionViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
