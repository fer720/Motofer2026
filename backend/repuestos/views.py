from rest_framework import viewsets
from .models import CategoriaRepuesto, Repuesto
from .serializers import CategoriaRepuestoSerializer, RepuestoSerializer

class CategoriaRepuestoViewSet(viewsets.ModelViewSet):
    queryset = CategoriaRepuesto.objects.all()
    serializer_class = CategoriaRepuestoSerializer

class RepuestoViewSet(viewsets.ModelViewSet):
    queryset = Repuesto.objects.all()
    serializer_class = RepuestoSerializer

    def get_queryset(self):
        queryset = super().get_queryset()
        categoria = self.request.query_params.get('categoria')
        if categoria:
            queryset = queryset.filter(categoria__id=categoria)
        return queryset
