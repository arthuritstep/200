from django.db import models


class Category(models.Model):
    name = models.CharField('Название', max_length=100)

    class Meta:
        ordering = ['id']
        verbose_name = 'Категория'
        verbose_name_plural = 'Категории'

    def __str__(self):
        return self.name


class Dish(models.Model):
    name = models.CharField('Название', max_length=150)
    price = models.DecimalField('Цена', max_digits=8, decimal_places=2)
    category = models.ForeignKey(
        Category,
        on_delete=models.CASCADE,
        related_name='dishes',
        verbose_name='Категория',
    )
    available = models.BooleanField('Доступно', default=True)

    class Meta:
        ordering = ['name']
        verbose_name = 'Блюдо'
        verbose_name_plural = 'Блюда'

    def __str__(self):
        return self.name
