from django.db import models


class Contact(models.Model):
    name = models.CharField('Имя', max_length=150)
    phone = models.CharField('Телефон', max_length=30)
    email = models.EmailField('Email', blank=True)
    note = models.TextField('Заметка', blank=True)

    class Meta:
        ordering = ['name']
        verbose_name = 'Контакт'
        verbose_name_plural = 'Контакты'

    def __str__(self):
        return self.name
