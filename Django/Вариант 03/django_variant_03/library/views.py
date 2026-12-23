import re

from django.db.models import Q
from django.shortcuts import get_object_or_404, render

from .models import Author, Book


def book_list(request):
    query = request.GET.get('q', '').strip()
    books = Book.objects.select_related('author')
    if query:
        books = books.filter(
            Q(title__icontains=query) | Q(title__iregex=re.escape(query))
        )
    context = {'books': books, 'query': query}
    return render(request, 'library/book_list.html', context)


def author_detail(request, pk):
    author = get_object_or_404(Author, pk=pk)
    context = {'author': author, 'books': author.books.all()}
    return render(request, 'library/author_detail.html', context)
