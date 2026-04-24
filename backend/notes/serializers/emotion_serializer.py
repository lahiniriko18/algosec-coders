from rest_framework import serializers
from ..models import Emotion


class EmotionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Emotion
        fields = ["id", "name", "color", "description", "createdAt", "updatedAt"]
        read_only_fields = ["id", "createdAt", "updatedAt"]
