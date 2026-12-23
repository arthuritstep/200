from django.urls import path

from . import views

urlpatterns = [
    path('', views.ad_list, name='ad_list'),
    path('ad/<int:pk>/', views.ad_detail, name='ad_detail'),
    path('add/', views.ad_create, name='ad_create'),
]
