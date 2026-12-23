from django.urls import path

from . import views

urlpatterns = [
    path('', views.movie_list, name='movie_list'),
    path('api/movies/', views.movie_api, name='movie_api'),
]
