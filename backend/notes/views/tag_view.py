from rest_framework.viewsets import ModelViewSet
from ..models import Tag
from ..serializers.tag_serializer import TagSerializer


class TagView(ModelViewSet):
    queryset = Tag.objects.all()
    serializer_class = TagSerializer
