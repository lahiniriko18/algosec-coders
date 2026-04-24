from django.core.mail import send_mail
from django.conf import settings


def send_welcome_email():
    subject = "Welcome HIU 2026 "
    message = f"You're welcome at the team AlgoSec Coders"

    send_mail(
        subject,
        message,
        settings.DEFAULT_FROM_EMAIL,
        ["avotra886@gmail.com"],
        fail_silently=False,
    )
