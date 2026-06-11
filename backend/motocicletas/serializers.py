from rest_framework import serializers
from .models import Marca, Motocicleta

class MarcaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Marca
        fields = '__all__'

class MotocicletaSerializer(serializers.ModelSerializer):
    marca_nombre = serializers.CharField(source='marca.nombre', read_only=True)
    imagen_url = serializers.SerializerMethodField()

    class Meta:
        model = Motocicleta
        fields = '__all__'

    def get_imagen_url(self, obj):
        if obj.imagen:
            return f'http://localhost:8000{obj.imagen.url}'
        return None
