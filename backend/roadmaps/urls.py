from django.urls import path
from . import views
urlpatterns = [
path('', views.RoadmapListCreateAPIView.as_view(), name='roadmap-list'),
path(
    'auth/register/',
    views.RegistrationAPIView.as_view(),
    name='register'
),
]