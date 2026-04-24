from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework.exceptions import AuthenticationFailed
from accounts.models import User
from accounts.serializers.user.user_serializer import UserSerializer


class LoginSerializer(TokenObtainPairSerializer):

    def validate(self, attrs):
        login = attrs.get("username")
        password = attrs.get("password")

        user = (
            User.objects.filter(email=login).first()
            or User.objects.filter(username=login).first()
        )

        if user is None or not user.check_password(password):
            raise AuthenticationFailed("Identifiants invalides")

        if not user.is_active:
            raise AuthenticationFailed("Compte désactivé")

        refresh = self.get_token(user)
        access = refresh.access_token

        data = {
            "refresh": str(refresh),
            "access": str(access),
        }

        data["user"] = UserSerializer(user).data

        return data
