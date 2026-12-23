from django.http import JsonResponse
from django.shortcuts import render

from .models import Movie


def movie_list(request):
    genre = request.GET.get('genre', '')
    movies = Movie.objects.order_by('-rating')
    if genre:
        movies = movies.filter(genre=genre)
    genres = (
        Movie.objects.order_by('genre')
        .values_list('genre', flat=True)
        .distinct()
    )
    context = {'movies': movies, 'genres': genres, 'selected': genre}
    return render(request, 'movies/movie_list.html', context)


def movie_api(request):
    movies = [
        {
            'id': movie.pk,
            'title': movie.title,
            'genre': movie.genre,
            'year': movie.year,
            'rating': float(movie.rating),
        }
        for movie in Movie.objects.order_by('-rating')
    ]
    return JsonResponse(
        movies,
        safe=False,
        json_dumps_params={'ensure_ascii': False, 'indent': 2},
    )
