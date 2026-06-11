from rest_framework.routers import DefaultRouter
from .views import CotizacionViewSet, DetalleCotizacionViewSet

router = DefaultRouter()
router.register('cotizaciones', CotizacionViewSet)
router.register('detalles', DetalleCotizacionViewSet)

urlpatterns = router.urls
