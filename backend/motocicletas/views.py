from rest_framework import viewsets
from .models import Marca, Motocicleta
from .serializers import MarcaSerializer, MotocicletaSerializer

class MarcaViewSet(viewsets.ModelViewSet):
    queryset = Marca.objects.all()
    serializer_class = MarcaSerializer

class MotocicletaViewSet(viewsets.ModelViewSet):
    queryset = Motocicleta.objects.all()
    serializer_class = MotocicletaSerializer

    def get_queryset(self):
        queryset = super().get_queryset()
        tipo = self.request.query_params.get('tipo')
        marca = self.request.query_params.get('marca')
        destacada = self.request.query_params.get('destacada')
        if tipo:
            queryset = queryset.filter(tipo=tipo)
        if marca:
            queryset = queryset.filter(marca__id=marca)
        if destacada:
            queryset = queryset.filter(destacada=True)
        return queryset
