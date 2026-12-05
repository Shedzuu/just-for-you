# Just for You

Интерактивное приглашение на первое свидание для Саяры: конверт с восковой печатью, письмо, фотоальбом LAVLA Almaty, билет с планом вечера, шуточное подтверждение и финал с сакурой.

Чистые HTML, CSS и JS, без сборки. Хостинг: GitHub Pages. Ответ приходит на почту через Formspree.

**Ссылка:** https://shedzuu.github.io/just-for-you/

> ⚠️ Пока не заполнены `formspreeId` и `date` в `config.js`, ответы **не отправляются**. Сайт честно покажет «Форма ответа ещё не подключена», без фейкового успеха. Вместо даты будет текст «дату скажу совсем скоро».

## Структура

```
index.html      сцены и разметка
styles.css      оформление и анимации
app.js          логика сцен, мини-игра, отправка в Formspree
config.js       имена, дата, время, FORM_ID и тексты
assets/
  images/       5 фото LAVLA (lavla-*.webp); сейчас там заглушки «фото скоро»
  fonts/        Cormorant Garamond, Manrope, Marck Script (кириллица)
  illustrations/  лепесток, ветвь, бумага, подкладка конверта
  favicon.svg, og-image.png
tools/process-photos.py   обрезка скриншотов 2GIS и перевод в WebP
```

## 1. Как создать форму в Formspree

1. Зарегистрируйся на https://formspree.io (бесплатного плана хватит).
2. Нажми **+ New Form**, назови её, например, «Just for You», и укажи почту, на которую должны приходить ответы.
3. Подтверди почту по письму от Formspree.

## 2. Где получить FORM_ID

В настройках формы есть endpoint вида `https://formspree.io/f/abcdwxyz`. FORM_ID это последняя часть: `abcdwxyz`.

## 3. Куда вставить FORM_ID

Открой `config.js` и впиши:

```js
formspreeId: "abcdwxyz"
```

Секретных ключей во фронтенде нет: FORM_ID публичный по своей природе. В настройках формы Formspree можно ограничить разрешённый домен до `shedzuu.github.io`.

Сайт отправляет поля `invitation`, `name`, `answer` (`accepted` / `reschedule` / `declined`), `venue`, `date`, `time`, `preferred_date`, `preferred_time`, `message`, `submitted_at`. Отправка происходит **только** при нажатии «Конечно, пойду ♡» или в серьёзной форме «А если серьёзно — планы изменились». Открытие сайта, шуточные кнопки и фото ничего не отправляют, никакого отслеживания нет.

## 4. Как указать дату встречи

В `config.js`:

```js
date: "2026-12-12"
```

Формат `ГГГГ-ММ-ДД`: сайт сам покажет «12 декабря, суббота», и шуточный календарь будет «возвращаться» к этой дате. Можно написать и просто текстом: `date: "в эту субботу"`.

Остальные тексты (письмо, подписи к фото, «ты и я», заглушка даты) лежат в `TEXTS` в том же файле.

## 5. Как запустить проект локально

```bash
cd just-for-you
python3 -m http.server 8000
# открыть http://localhost:8000
```

С телефона в той же Wi-Fi сети: `http://<IP компьютера>:8000`.

Чтобы снова пройти историю после ответа, нажми в финале «открыть письмо ещё раз» или очисти `localStorage` (ключ `just-for-you:answer`).

## Как заменить заглушки на настоящие фото

Сложи 5 скриншотов из 2GIS в папку `raw/` (она в `.gitignore`) и запусти:

```bash
pip install pillow
python3 tools/process-photos.py \
  raw/1.png=lavla-counter raw/2.png=lavla-interior raw/3.png=lavla-lounge \
  raw/4.png=lavla-sakura raw/5.png=lavla-blossom
```

Скрипт отрежет чёрные поля, статус-бар и кнопки 2GIS, оставит реальное фото с водяным знаком и сохранит WebP в `assets/images/`. Если остался кусок интерфейса, добавь `--trim 3,0,0,0` (проценты сверху, снизу, слева, справа). Проверь результат глазами.

## 6. Как создать GitHub-репозиторий

```bash
gh repo create Shedzuu/just-for-you --public --source . --push
```

Или вручную: New repository → `just-for-you` → Public, затем `git remote add origin … && git push -u origin main`.

## 7. Как активировать GitHub Pages

Settings → Pages → Source: **Deploy from a branch** → Branch: `main`, папка `/ (root)` → Save. Через 1–2 минуты сайт будет на `https://shedzuu.github.io/just-for-you/`. Файл `.nojekyll` уже лежит в корне.

Через CLI:

```bash
gh api -X POST repos/Shedzuu/just-for-you/pages -f 'source[branch]=main' -f 'source[path]=/'
```

## 8. Как проверить доставку подтверждения на почту

1. Вставь FORM_ID, запушь изменения и подожди обновления Pages.
2. Открой сайт в режиме инкогнито (чтобы не было сохранённого ответа) и дойди до «Конечно, пойду ♡».
3. Должен запуститься финал, а на почту прийти письмо от Formspree с `answer: accepted`. Первое письмо может попасть в «Спам».
4. Проверь серьёзную форму так же: «А если серьёзно — планы изменились» → «Отправить».
5. После тестов очисти `localStorage` на своём телефоне и удали тестовые записи в Formspree, чтобы не путаться.

## 9. Как снять сайт с публикации после свидания

- Settings → Pages → **Unpublish site**, или `gh api -X DELETE repos/Shedzuu/just-for-you/pages`;
- либо сделать репозиторий приватным / удалить его (Settings → Danger Zone).

## Приватность

GitHub Pages это публичный хостинг. `noindex, nofollow` в `index.html` лишь просит поисковики не индексировать страницу, но **не делает её приватной**: любой, у кого есть ссылка, может её открыть, а код виден в публичном репозитории. Превью ссылки («У меня есть кое-что для тебя ♡», конверт) не раскрывает ни место, ни содержание приглашения.

`og:image` указан абсолютной ссылкой на `https://shedzuu.github.io/just-for-you/assets/og-image.png`: так требуют мессенджеры. Если адрес сайта изменится, поправь его в `index.html`.
