from django.contrib import admin
from django.urls import path
from django.http import FileResponse
from django.conf import settings


def home(request):
    return FileResponse(
        open(settings.BASE_DIR / "index.html", "rb"),
        content_type="text/html"
    )


def stylesheet(request):
    return FileResponse(
        open(settings.BASE_DIR / "style.css", "rb"),
        content_type="text/css"
    )


def javascript(request):
    return FileResponse(
        open(settings.BASE_DIR / "script.js", "rb"),
        content_type="application/javascript"
    )


urlpatterns = [
    path("admin/", admin.site.urls),
    path("", home),
    path("style.css", stylesheet),
    path("script.js", javascript),
]