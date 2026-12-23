from django.db import models


class Recipe(models.Model):
    title = models.CharField('Название', max_length=200)
    ingredients = models.TextField('Ингредиенты')
    steps = models.TextField('Шаги приготовления')
    cook_time_min = models.PositiveIntegerField('Время, минут')
    image = models.ImageField('Фото', upload_to='recipes/', blank=True)

    class Meta:
        ordering = ['title']
        verbose_name = 'Рецепт'
        verbose_name_plural = 'Рецепты'

    def __str__(self):
        return self.title
