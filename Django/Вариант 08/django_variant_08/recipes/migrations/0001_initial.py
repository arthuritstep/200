from django.db import migrations, models


class Migration(migrations.Migration):

    initial = True

    dependencies = []

    operations = [
        migrations.CreateModel(
            name="Recipe",
            fields=[
                (
                    "id",
                    models.BigAutoField(
                        auto_created=True,
                        primary_key=True,
                        serialize=False,
                        verbose_name="ID",
                    ),
                ),
                (
                    "title",
                    models.CharField(max_length=200, verbose_name="Название"),
                ),
                ("ingredients", models.TextField(verbose_name="Ингредиенты")),
                ("steps", models.TextField(verbose_name="Шаги приготовления")),
                (
                    "cook_time_min",
                    models.PositiveIntegerField(verbose_name="Время, минут"),
                ),
                (
                    "image",
                    models.ImageField(
                        blank=True, upload_to="recipes/", verbose_name="Фото"
                    ),
                ),
            ],
            options={
                "verbose_name": "Рецепт",
                "verbose_name_plural": "Рецепты",
                "ordering": ["title"],
            },
        ),
    ]
