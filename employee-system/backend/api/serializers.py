from rest_framework import serializers
from .models import Employee, Draft, Credential


def validate_common(data, partial=False):
    name = data.get("name", "")
    mobile = data.get("mobile", "")
    salary = data.get("salary", None)
    email = data.get("email", "")
    department = data.get("department", "")

    if name and len(name) > 25:
        raise serializers.ValidationError("Name must be within 25 characters.")

    if mobile and (not mobile.isdigit() or len(mobile) != 10):
        raise serializers.ValidationError("Mobile number must be exactly 10 digits.")

    if salary is not None and salary >= 10000000:
        raise serializers.ValidationError("Salary must be less than 8 digits.")

    if email:
        if len(email) > 32:
            raise serializers.ValidationError("Email must be within 32 characters.")
        if not email.endswith("@gmail.com"):
            raise serializers.ValidationError("Email must end with @gmail.com.")

    if department and len(department) > 14:
        raise serializers.ValidationError("Department must be within 14 characters.")


class EmployeeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Employee
        fields = "__all__"

    def validate(self, data):
        required = ["name", "mobile", "salary", "email", "department"]
        for field in required:
            if not data.get(field):
                raise serializers.ValidationError(f"{field} is required.")
        validate_common(data)
        return data


class DraftSerializer(serializers.ModelSerializer):
    class Meta:
        model = Draft
        fields = "__all__"

    def validate(self, data):
        validate_common(data, partial=True)
        return data


class CredentialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Credential
        fields = "__all__"

    def validate(self, data):
        employee_id = data.get("employee_id")
        name = data.get("name")

        if not employee_id:
            raise serializers.ValidationError("Employee ID is required.")

        if not name:
            raise serializers.ValidationError("Name is required.")

        existing = Credential.objects.filter(employee_id=employee_id)

        if self.instance:
            existing = existing.exclude(id=self.instance.id)

        if existing.exists():
            raise serializers.ValidationError(
                "Credentials already exists for this employee."
            )

        return data