from django.urls import path
from core.views.email_view import SendEmailView

urlpatterns = [
    path("send-email/", SendEmailView.as_view(), name="test-email"),
]
