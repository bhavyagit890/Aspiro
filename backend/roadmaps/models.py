
from django.db import models
from django.contrib.auth.models import User
from django.core.exceptions import ValidationError



class CareerPath(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=100, unique=True)
    description = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name
      
class TechStack(models.Model):
    career_path = models.ForeignKey(
        CareerPath,
        on_delete=models.CASCADE,
        related_name="tech_stacks"
    )
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.name


class Roadmap(models.Model):
    tech_stack = models.ForeignKey(
        TechStack,
        on_delete=models.CASCADE,
        related_name="roadmaps"
    )
    title = models.CharField(max_length=150)
    description = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title


class Topic(models.Model):
    title = models.CharField(max_length=150, unique=True)
    description = models.TextField(blank=True)
    difficulty = models.CharField(max_length=20)
    estimated_hours = models.PositiveIntegerField(default=1)

    def __str__(self):
        return self.title


class RoadmapTopic(models.Model):
    roadmap = models.ForeignKey(
        Roadmap,
        on_delete=models.CASCADE,
        related_name="roadmap_topics"
    )
    topic = models.ForeignKey(
        Topic,
        on_delete=models.CASCADE,
        related_name="roadmap_topics"
    )
    sequence = models.PositiveIntegerField()
    is_mandatory = models.BooleanField(default=True)

    class Meta:
        ordering = ["sequence"]
        unique_together = [
            ("roadmap", "topic"),
            ("roadmap", "sequence"),
        ]

    def __str__(self):
        return f"{self.roadmap.title} - {self.topic.title}"


class RoadmapEnrollment(models.Model):
    STATUS_CHOICES = [
        ("active", "Active"),
        ("paused", "Paused"),
        ("completed", "Completed"),
    ]

    LEVEL_CHOICES = [
        ("beginner", "Beginner"),
        ("intermediate", "Intermediate"),
        ("advanced", "Advanced"),
    ]

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="roadmap_enrollments"
    )
    roadmap = models.ForeignKey(
        Roadmap,
        on_delete=models.CASCADE,
        related_name="enrollments"
    )
    preparation_level = models.CharField(
        max_length=20,
        choices=LEVEL_CHOICES
    )
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="active"
    )
    enrolled_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["user", "roadmap"],
                name="unique_user_roadmap_enrollment"
            )
        ]

    def __str__(self):
        return f"{self.user.username} - {self.roadmap.title}"

class TopicProgress(models.Model):
    STATUS_CHOICES = [
        ("not_started", "Not Started"),
        ("in_progress", "In Progress"),
        ("completed", "Completed"),
    ]

    enrollment = models.ForeignKey(
        RoadmapEnrollment,
        on_delete=models.CASCADE,
        related_name="topic_progress"
    )
    roadmap_topic = models.ForeignKey(
        RoadmapTopic,
        on_delete=models.CASCADE,
        related_name="user_progress"
    )
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="not_started"
    )
    completed_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["enrollment", "roadmap_topic"],
                name="unique_enrollment_topic_progress"
            )
        ]
    def clean(self):
        super().clean()

        if self.enrollment_id and self.roadmap_topic_id:
            if self.enrollment.roadmap_id != self.roadmap_topic.roadmap_id:
               raise ValidationError({
                "roadmap_topic": "This topic does not belong to the enrolled roadmap."
            })

    def __str__(self):
        return f"{self.enrollment.user.username} - {self.roadmap_topic.topic.title}"

