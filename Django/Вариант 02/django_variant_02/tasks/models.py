from django.db import models


class Task(models.Model):
    title = models.CharField('Задача', max_length=200)
    is_done = models.BooleanField('Выполнена', default=False)
    created_at = models.DateTimeField('Создана', auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Задача'
        verbose_name_plural = 'Задачи'

    def __str__(self):
        return self.title
