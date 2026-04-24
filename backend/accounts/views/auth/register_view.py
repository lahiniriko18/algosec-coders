from rest_framework import generics

from accounts.models import User
from accounts.serializers.auth.register_serializer import RegisterSerializer


class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
