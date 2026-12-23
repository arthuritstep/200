from django.core.validators import MinValueValidator
from django.db import models


class Ad(models.Model):
    title = models.CharField('Заголовок', max_length=200)
    description = models.TextField('Описание')
    price = models.DecimalField(
        'Цена',
        max_digits=12,
        decimal_places=2,
        validators=[MinValueValidator(0)],
    )
    phone = models.CharField('Телефон', max_length=30)
    created_at = models.DateTimeField('Создано', auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Объявление'
        verbose_name_plural = 'Объявления'

    def __str__(self):
        return self.title
