from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import EmployeeViewSet, DraftViewSet, CredentialViewSet

router = DefaultRouter()
router.register("employees", EmployeeViewSet, basename="employees")
router.register("drafts", DraftViewSet, basename="drafts")
router.register("credentials", CredentialViewSet, basename="credentials")

urlpatterns = [
    path("", include(router.urls)),
]