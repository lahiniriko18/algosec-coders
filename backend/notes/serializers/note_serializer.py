from rest_framework import serializers
from .emotion_serializer import EmotionSerializer
from .note_relation_serializer import NoteRelationSerializer
from .place_serializer import PlaceSerializer
from .tag_serializer import TagSerializer

from ..models import Note, Tag


class NoteSerializer(serializers.ModelSerializer):
    emotionDetail = EmotionSerializer(source="emotion", read_only=True)
    placeDetail = PlaceSerializer(source="place", read_only=True)
    tagsDetail = TagSerializer(source="tags", many=True, read_only=True)
    outgoingRelations = NoteRelationSerializer(many=True, read_only=True)
    incomingRelations = NoteRelationSerializer(many=True, read_only=True)

    class Meta:
        model = Note
        fields = [
            "id",
            "user",
            "title",
            "content",
            "emotion",
            "emotionDetail",
            "place",
            "placeDetail",
            "tags",
            "tagsDetail",
            "status",
            "createdAt",
            "updatedAt",
            "outgoingRelations",
            "incomingRelations",
        ]
        read_only_fields = ["user", "createdAt", "updatedAt"]


class NotePayloadSerializer(serializers.ModelSerializer):
    tags = serializers.PrimaryKeyRelatedField(
        many=True, queryset=Tag.objects.all(), required=False
    )

    class Meta:
        model = Note
        fields = [
            "title",
            "content",
            "emotion",
            "place",
            "tags",
            "status",
        ]
