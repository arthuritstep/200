import re

from django.db.models import Q
from django.shortcuts import get_object_or_404, redirect, render

from .forms import ContactForm
from .models import Contact


def contact_list(request):
    query = request.GET.get('q', '').strip()
    contacts = Contact.objects.order_by('name')
    if query:
        contacts = contacts.filter(
            Q(name__icontains=query)
            | Q(name__iregex=re.escape(query))
            | Q(phone__icontains=query)
        )
    context = {'contacts': contacts, 'query': query}
    return render(request, 'contacts/contact_list.html', context)


def contact_edit(request, pk=None):
    contact = get_object_or_404(Contact, pk=pk) if pk else None
    if request.method == 'POST':
        form = ContactForm(request.POST, instance=contact)
        if form.is_valid():
            form.save()
            return redirect('contact_list')
    else:
        form = ContactForm(instance=contact)
    context = {'form': form, 'contact': contact}
    return render(request, 'contacts/contact_form.html', context)


def contact_delete(request, pk):
    contact = get_object_or_404(Contact, pk=pk)
    if request.method == 'POST':
        contact.delete()
        return redirect('contact_list')
    context = {'contact': contact}
    return render(request, 'contacts/contact_confirm_delete.html', context)
