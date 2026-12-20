from datetime import timedelta
from django.utils import timezone
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny, IsAdminUser
from .models import Roadmap, RoadmapEnrollment, TopicProgress
from .serializers import RoadmapSerializer, UserRegistrationSerializer


class RoadmapListCreateAPIView(APIView):

    def get_permissions(self):
        if self.request.method == "POST":
            return [IsAdminUser()]
        return [AllowAny()]

    def get(self, request):
        roadmaps = Roadmap.objects.all()
        serializer = RoadmapSerializer(roadmaps, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = RoadmapSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)

        return Response(serializer.errors, status=400)


class RegistrationAPIView(APIView):

    def post(self, request):
        serializer = UserRegistrationSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Registration successful."},
                status=201
            )

        return Response(serializer.errors, status=400)


class CurrentUserAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response({
            "id": request.user.id,
            "username": request.user.username,
            "email": request.user.email,
            "is_staff": request.user.is_staff,
        })


class DashboardSummaryAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        enrollment = (
            RoadmapEnrollment.objects.filter(user=request.user, status="active")
            .select_related("roadmap", "roadmap__tech_stack", "roadmap__tech_stack__career_path")
            .order_by("-enrolled_at")
            .first()
        )

        if not enrollment:
            return Response({
                "has_enrollment": False,
                "career_goal": None,
                "overall_progress": {
                    "completed_topics": 0,
                    "total_topics": 0,
                    "percentage": 0,
                },
                "streak_days": 0,
                "topics": [],
            })

        roadmap = enrollment.roadmap
        roadmap_topics = (
            roadmap.roadmap_topics.select_related("topic").order_by("sequence")
        )

        progress_map = {
            tp.roadmap_topic_id: tp
            for tp in TopicProgress.objects.filter(enrollment=enrollment)
        }

        topics_data = []
        completed_count = 0

        for rt in roadmap_topics:
            tp = progress_map.get(rt.id)
            status_val = tp.status if tp else "not_started"
            if status_val == "completed":
                completed_count += 1

            topics_data.append({
                "roadmap_topic_id": rt.id,
                "sequence": rt.sequence,
                "title": rt.topic.title,
                "description": rt.topic.description,
                "difficulty": rt.topic.difficulty,
                "estimated_hours": rt.topic.estimated_hours,
                "is_mandatory": rt.is_mandatory,
                "status": status_val,
                "completed_at": tp.completed_at if tp else None,
            })

        total_topics = len(topics_data)
        percentage = round((completed_count / total_topics) * 100) if total_topics > 0 else 0

        completed_dates = set(
            TopicProgress.objects.filter(
                enrollment__user=request.user,
                status="completed",
                completed_at__isnull=False,
            ).values_list("completed_at__date", flat=True)
        )

        today = timezone.localdate()
        streak_days = 0
        check_date = today if today in completed_dates else today - timedelta(days=1)
        while check_date in completed_dates:
            streak_days += 1
            check_date -= timedelta(days=1)

        return Response({
            "has_enrollment": True,
            "career_goal": {
                "enrollment_id": enrollment.id,
                "career_path": roadmap.tech_stack.career_path.name,
                "tech_stack": roadmap.tech_stack.name,
                "roadmap_id": roadmap.id,
                "roadmap_title": roadmap.title,
                "preparation_level": enrollment.preparation_level,
                "status": enrollment.status,
            },
            "overall_progress": {
                "completed_topics": completed_count,
                "total_topics": total_topics,
                "percentage": percentage,
            },
            "streak_days": streak_days,
            "topics": topics_data,
        })