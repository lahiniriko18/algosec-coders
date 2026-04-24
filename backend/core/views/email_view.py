from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from core.services.email_service import send_welcome_email


class SendEmailView(APIView):
    def get(self, request):
        try:
            send_welcome_email()
            return Response(
                {"message": "Email envoyé avec succès"}, status=status.HTTP_200_OK
            )
        except Exception as e:
            return Response(
                {"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
