from rest_framework import serializers
from .models import CategoriaRepuesto, Repuesto

class CategoriaRepuestoSerializer(serializers.ModelSerializer):
    class Meta:
        model = CategoriaRepuesto
        fields = '__all__'

class RepuestoSerializer(serializers.ModelSerializer):
    categoria_nombre = serializers.CharField(source='categoria.nombre', read_only=True)
    imagen_url = serializers.SerializerMethodField()

    class Meta:
        model = Repuesto
        fields = '__all__'

    def get_imagen_url(self, obj):
        if obj.imagen:
            return f'http://localhost:8000{obj.imagen.url}'
        return None
