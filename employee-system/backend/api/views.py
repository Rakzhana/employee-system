from rest_framework import viewsets
from .models import Employee, Draft, Credential
from .serializers import EmployeeSerializer, DraftSerializer, CredentialSerializer

class EmployeeViewSet(viewsets.ModelViewSet):
    serializer_class = EmployeeSerializer

    def get_queryset(self):
        queryset = Employee.objects.all().order_by("-employee_id")
        search = self.request.query_params.get("search")
        date = self.request.query_params.get("date")

        if search:
            queryset = queryset.filter(name__icontains=search)

        if date:
            queryset = queryset.filter(created_date=date)

        return queryset
class DraftViewSet(viewsets.ModelViewSet):
    serializer_class = DraftSerializer

    def get_queryset(self):
        queryset = Draft.objects.all().order_by("-id")
        search = self.request.query_params.get("search")
        date = self.request.query_params.get("date")

        if search:
            queryset = queryset.filter(name__icontains=search)

        if date:
            queryset = queryset.filter(created_date=date)

        return queryset


class CredentialViewSet(viewsets.ModelViewSet):
    queryset = Credential.objects.all().order_by("-id")
    serializer_class = CredentialSerializer