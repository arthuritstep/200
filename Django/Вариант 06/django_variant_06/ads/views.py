from django.shortcuts import get_object_or_404, redirect, render

from .forms import AdForm
from .models import Ad


def ad_list(request):
    sort = request.GET.get('sort')
    ads = Ad.objects.all()
    if sort in ('price', '-price'):
        ads = ads.order_by(sort)
    return render(request, 'ads/ad_list.html', {'ads': ads})


def ad_detail(request, pk):
    ad = get_object_or_404(Ad, pk=pk)
    return render(request, 'ads/ad_detail.html', {'ad': ad})


def ad_create(request):
    if request.method == 'POST':
        form = AdForm(request.POST)
        if form.is_valid():
            ad = form.save()
            return redirect('ad_detail', pk=ad.pk)
    else:
        form = AdForm()
    return render(request, 'ads/ad_form.html', {'form': form})
