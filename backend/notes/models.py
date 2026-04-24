from django.db import models
from core.models import BaseModel


class Emotion(BaseModel):
    name = models.CharField(max_length=100, unique=True)
    color = models.CharField(max_length=20, blank=True, null=True)
    description = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.name


class Place(BaseModel):
    name = models.CharField(max_length=255)
    address = models.CharField(max_length=255, blank=True, null=True)
    latitude = models.DecimalField(
        max_digits=10, decimal_places=7, blank=True, null=True
    )
    longitude = models.DecimalField(
        max_digits=10, decimal_places=7, blank=True, null=True
    )

    def __str__(self):
        return self.name


class Tag(BaseModel):
    name = models.CharField(max_length=100, unique=True)
    color = models.CharField(max_length=20, blank=True, null=True)

    def __str__(self):
        return self.name


class Note(BaseModel):
    STATUS_CHOICES = [
        ("draft", "Draft"),
        ("active", "Active"),
        ("archived", "Archived"),
    ]

    user = models.ForeignKey(
        "accounts.User", on_delete=models.CASCADE, related_name="notes"
    )
    title = models.CharField(max_length=255)
    content = models.TextField()
    emotion = models.ForeignKey(
        Emotion, on_delete=models.SET_NULL, null=True, blank=True, related_name="notes"
    )
    place = models.ForeignKey(
        Place, on_delete=models.SET_NULL, null=True, blank=True, related_name="notes"
    )
    tags = models.ManyToManyField(Tag, blank=True, related_name="notes")
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="draft")

    def __str__(self):
        return self.title


class NoteRelation(BaseModel):
    RELATION_TYPES = [
        ("idea", "Idea"),
        ("memory", "Memory"),
        ("follow_up", "Follow Up"),
        ("contrast", "Contrast"),
        ("inspiration", "Inspiration"),
        ("duplicate", "Duplicate"),
    ]

    fromNote = models.ForeignKey(
        Note, on_delete=models.CASCADE, related_name="outgoingRelations"
    )
    toNote = models.ForeignKey(
        Note, on_delete=models.CASCADE, related_name="incomingRelations"
    )
    relationType = models.CharField(
        max_length=30, choices=RELATION_TYPES, default="idea"
    )

    class Meta:
        unique_together = ("fromNote", "toNote", "relationType")

    def __str__(self):
        return f"{self.fromNote.title} -> {self.toNote.title} ({self.relationType})"
