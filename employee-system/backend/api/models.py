from django.db import models
from datetime import date


class Employee(models.Model):
    employee_id = models.CharField(
        max_length=20,
        primary_key=True,
        editable=False
    )

    name = models.CharField(max_length=25)
    mobile = models.CharField(max_length=10)
    salary = models.PositiveIntegerField()
    email = models.EmailField(max_length=32)
    department = models.CharField(max_length=14)
    created_date = models.DateField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.employee_id:
            today = date.today().strftime("%Y%m%d")

            last_employee = Employee.objects.filter(
                created_date=date.today()
            ).order_by("employee_id").last()

            if last_employee:
                last_count = int(last_employee.employee_id[-3:])
                new_count = last_count + 1
            else:
                new_count = 1

            self.employee_id = f"EMP{today}{new_count:03d}"

        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Draft(models.Model):
    name = models.CharField(max_length=25, blank=True)
    mobile = models.CharField(max_length=10, blank=True)
    salary = models.PositiveIntegerField(null=True, blank=True)
    email = models.EmailField(max_length=32, blank=True)
    department = models.CharField(max_length=14, blank=True)
    created_date = models.DateField(auto_now_add=True)

    def __str__(self):
        return self.name or "Draft"


class Credential(models.Model):
    employee_id = models.CharField(
        max_length=50,
        null=True,
        blank=True
    )

    name = models.CharField(max_length=25)
    password = models.CharField(max_length=50)

    ROLE_CHOICES = (
        ("admin", "Admin"),
        ("user", "User"),
    )

    role = models.CharField(
        max_length=10,
        choices=ROLE_CHOICES,
        default="user"
    )

    def __str__(self):
        return f"{self.name} - {self.employee_id}"