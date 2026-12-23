from django.urls import path
from django.views.generic import RedirectView

from . import views

urlpatterns = [
    path('', RedirectView.as_view(pattern_name='menu')),
    path('menu/', views.menu, name='menu'),
]
