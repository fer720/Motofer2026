from rest_framework import viewsets
from .models import CategoriaAccesorio, Accesorio
from .serializers import CategoriaAccesorioSerializer, AccesorioSerializer

class CategoriaAccesorioViewSet(viewsets.ModelViewSet):
    queryset = CategoriaAccesorio.objects.all()
    serializer_class = CategoriaAccesorioSerializer

class AccesorioViewSet(viewsets.ModelViewSet):
    queryset = Accesorio.objects.all()
    serializer_class = AccesorioSerializer
