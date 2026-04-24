from django.contrib.auth.models import AbstractUser
from django.db import models

from core.models import BaseModel


class User(AbstractUser, BaseModel):
    photo = models.ImageField(upload_to="avatars/", null=True, blank=True)

    class Meta:
        db_table = "users"
