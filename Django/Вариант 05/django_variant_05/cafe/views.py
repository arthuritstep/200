from django.db.models import Prefetch
from django.shortcuts import render

from .models import Category, Dish


def menu(request):
    selected = request.GET.get('category', '')
    available = Dish.objects.filter(available=True)
    groups = Category.objects.prefetch_related(
        Prefetch('dishes', queryset=available, to_attr='visible_dishes')
    )
    if selected.isdecimal():
        groups = groups.filter(pk=selected)
    context = {
        'categories': Category.objects.all(),
        'groups': groups,
        'selected': selected,
    }
    return render(request, 'cafe/menu.html', context)
