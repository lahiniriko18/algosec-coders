import requests
from django.conf import settings
from rest_framework.views import APIView
from rest_framework.response import Response


class ChatbotView(APIView):
    def post(self, request):
        user_message = request.data.get("message")

        headers = {"Authorization": f"Bearer {settings.OPENAI_API_KEY}"}

        response = requests.post(
            "https://openrouter.ai/api/v1/chat/completions",
            headers=headers,
            json={
                "model": "gpt-4o-mini",
                "messages": [{"role": "user", "content": user_message}],
            },
        )

        data = response.json()

        return Response({"reply": data["choices"][0]["message"]["content"]})
