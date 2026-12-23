from django.db.models import Avg, Count
from django.shortcuts import redirect, render

from .forms import ReviewForm
from .models import Review


def review_list(request):
    if request.method == 'POST':
        form = ReviewForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('review_list')
    else:
        form = ReviewForm()
    stats = Review.objects.aggregate(average=Avg('rating'), total=Count('id'))
    context = {
        'form': form,
        'reviews': Review.objects.order_by('-created_at'),
        'stats': stats,
    }
    return render(request, 'reviews/review_list.html', context)
