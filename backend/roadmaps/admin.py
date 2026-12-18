from django.contrib import admin

from .models import (
    CareerPath,
    TechStack,
    Roadmap,
    Topic,
    RoadmapTopic,
    RoadmapEnrollment,
    TopicProgress,
)

admin.site.register(CareerPath)
admin.site.register(TechStack)
admin.site.register(Roadmap)
admin.site.register(Topic)
admin.site.register(RoadmapTopic)
admin.site.register(RoadmapEnrollment)
admin.site.register(TopicProgress)