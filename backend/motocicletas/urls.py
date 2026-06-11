from rest_framework.routers import DefaultRouter
from .views import MarcaViewSet, MotocicletaViewSet

router = DefaultRouter()
router.register('marcas', MarcaViewSet)
router.register('motocicletas', MotocicletaViewSet)

urlpatterns = router.urls
