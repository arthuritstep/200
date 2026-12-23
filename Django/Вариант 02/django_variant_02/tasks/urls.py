from django.urls import path

from . import views

urlpatterns = [
    path('', views.task_list, name='task_list'),
    path('done/<int:pk>/', views.task_done, name='task_done'),
    path('delete/<int:pk>/', views.task_delete, name='task_delete'),
]
