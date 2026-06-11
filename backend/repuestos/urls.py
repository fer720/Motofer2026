from rest_framework.routers import DefaultRouter
from .views import CategoriaRepuestoViewSet, RepuestoViewSet

router = DefaultRouter()
router.register('categorias', CategoriaRepuestoViewSet)
router.register('repuestos', RepuestoViewSet)

urlpatterns = router.urls
