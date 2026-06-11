from rest_framework import serializers
from .models import CategoriaAccesorio, Accesorio

class CategoriaAccesorioSerializer(serializers.ModelSerializer):
    class Meta:
        model = CategoriaAccesorio
        fields = '__all__'

class AccesorioSerializer(serializers.ModelSerializer):
    categoria_nombre = serializers.CharField(source='categoria.nombre', read_only=True)
    imagen_url = serializers.SerializerMethodField()

    class Meta:
        model = Accesorio
        fields = '__all__'

    def get_imagen_url(self, obj):
        if obj.imagen:
            return f'http://localhost:8000{obj.imagen.url}'
        return None
