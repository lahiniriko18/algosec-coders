from rest_framework import serializers
from ..models import NoteRelation


class NoteRelationSerializer(serializers.ModelSerializer):
    fromNoteTitle = serializers.CharField(source="fromNote.title", read_only=True)
    toNoteTitle = serializers.CharField(source="toNote.title", read_only=True)

    class Meta:
        model = NoteRelation
        fields = [
            "id",
            "fromNote",
            "toNote",
            "fromNoteTitle",
            "toNoteTitle",
            "relationType",
            "createdAt",
            "updatedAt",
        ]
        read_only_fields = [
            "id",
            "createdAt",
            "updatedAt",
            "fromNoteTitle",
            "toNoteTitle",
        ]
