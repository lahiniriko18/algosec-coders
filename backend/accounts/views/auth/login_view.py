from rest_framework_simplejwt.views import TokenObtainPairView

from accounts.serializers.auth.login_serializer import LoginSerializer


class LoginView(TokenObtainPairView):
    serializer_class = LoginSerializer
