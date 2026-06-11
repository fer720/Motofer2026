from rest_framework.routers import DefaultRouter
from .views import CategoriaAccesorioViewSet, AccesorioViewSet

router = DefaultRouter()
router.register('categorias', CategoriaAccesorioViewSet)
router.register('accesorios', AccesorioViewSet)

urlpatterns = router.urls
