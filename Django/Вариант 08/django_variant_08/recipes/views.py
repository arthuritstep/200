from django.shortcuts import get_object_or_404, render

from .models import Recipe


def recipe_list(request):
    quick = request.GET.get('quick') == '1'
    recipes = Recipe.objects.all()
    if quick:
        recipes = recipes.filter(cook_time_min__lt=30)
    context = {'recipes': recipes, 'quick': quick}
    return render(request, 'recipes/recipe_list.html', context)


def recipe_detail(request, pk):
    recipe = get_object_or_404(Recipe, pk=pk)
    return render(request, 'recipes/recipe_detail.html', {'recipe': recipe})
