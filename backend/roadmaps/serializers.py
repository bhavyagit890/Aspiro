from rest_framework import serializers
from .models import Roadmap, TechStack
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password

class TechStackSerializer(serializers.ModelSerializer):
    class Meta:
        model = TechStack
        fields = ["id", "name", "description"]
class RoadmapSerializer(serializers.ModelSerializer):
    tech_stack = TechStackSerializer(read_only=True)


    tech_stack_id = serializers.PrimaryKeyRelatedField(
    queryset=TechStack.objects.all(),
    source="tech_stack",
    write_only=True
)
    class Meta:
        model = Roadmap
        fields = "__all__"

class UserRegistrationSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = ["username", "email", "password"]
        extra_kwargs = {
            "password": {"write_only": True}
        }
    def validate_password(self, value):
         validate_password(value)
         return value
    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
           raise serializers.ValidationError(
            "This email is already registered."
        )
        return value
    def create(self, validated_data):
        return User.objects.create_user(**validated_data)
   