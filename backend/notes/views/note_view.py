from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from ..models import Note
from ..serializers.note_serializer import NoteSerializer, NotePayloadSerializer


class NoteView(APIView):
    def get(self, request):
        notes = Note.objects.all()
        serializer = NoteSerializer(notes, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = NotePayloadSerializer(data=request.data)
        if serializer.is_valid():
            note = serializer.save()
            response = NoteSerializer(note)
            return Response(response.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
