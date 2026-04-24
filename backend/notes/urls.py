from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views.emotion_view import EmotionView
from .views.place_view import PlaceView
from .views.tag_view import TagView
from .views.note_view import NoteView

router = DefaultRouter()
router.register(r"emotion", EmotionView, basename="emotion")
router.register(r"place", PlaceView, basename="place")
router.register(r"tag", TagView, basename="tag")

urlpatterns = [
    path("", include(router.urls)),
    path("note/", NoteView.as_view(), name="note"),
]
