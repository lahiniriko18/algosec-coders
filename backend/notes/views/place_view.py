from rest_framework.viewsets import ModelViewSet
from ..models import Place
from ..serializers.place_serializer import PlaceSerializer


class PlaceView(ModelViewSet):
    queryset = Place.objects.all()
    serializer_class = PlaceSerializer
