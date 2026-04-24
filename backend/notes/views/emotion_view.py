from rest_framework.viewsets import ModelViewSet
from ..models import Emotion
from ..serializers.emotion_serializer import EmotionSerializer


class EmotionView(ModelViewSet):
    queryset = Emotion.objects.all()
    serializer_class = EmotionSerializer
