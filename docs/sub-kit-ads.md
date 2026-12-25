# Emergency Sub Kit — запуск рекламы Meta

Рабочая инструкция к ТЗ «Посадочная страница и лид-форма под Emergency Sub Kit» (25.12). По ней Claude настраивает
рекламу в Ads Manager через Claude in Chrome. Тексты объявлений и формы — из ТЗ, дословно.

## 1. Что уже есть на сайте

| Что | Где | Состояние |
| --- | --- | --- |
| Посадочная | https://alexkey.tech/sub-kit | Собрана, за флагом `live.subKit` (выключен) |
| После заявки | https://alexkey.tech/sub-kit/thanks (с лид-формы: `?src=form`) | Собрана, noindex |
| После записи на звонок | https://alexkey.tech/sub-kit/booked — редирект из календаря | Собрана, noindex |
| Политика конфиденциальности | https://alexkey.tech/privacy | Опубликована; абзац про набор и лид-форму появится с флагом |
| Форма Netlify `sub-kit` | first_name, email, role, teacher, age + utm_*, fbclid, fbc, fbp, event_id, lead_source=landing | Появится в Netlify → Forms после первого деплоя с флагом |
| Функция `submission-created` | netlify/functions — после каждой заявки | Готова: Parent — пропуск; лид → `LEADS_WEBHOOK_URL`; Lead → Conversions API |
| Meta Pixel | `decisions.metaPixelId` в site.config.ts | Код готов, ждёт ID |

Страница — от GoCoding: в шапке только «GoCoding», меню и ссылок нет; в подвале юрлицо (ArgoPrep Center LLC, DBA
GoCoding), почтовый адрес, email и Privacy Policy. Лицо — Konstantin Zhuchkov, Managing Director, GoCoding.

### События

| Событие | Где | Как |
| --- | --- | --- |
| PageView | Все страницы | Pixel |
| ViewContent | Открыта /sub-kit | Pixel |
| Lead | /sub-kit/thanks после заявки со страницы (не по кнопке) | Pixel + Conversions API, один `event_id` → Meta считает один раз |
| KitDownload (custom) | Клик по файлу набора | Pixel |
| Schedule | /sub-kit/booked (редирект календаря) или /call/booked, если звонок заказан со страницы набора | Pixel |

Лид-форма Meta считает свои лиды сама; /sub-kit/thanks?src=form второй заявкой не считается.

## 2. Что нужно до запуска

**От Константина и GoCoding**

- [ ] Ответ адвоката: входит ли такая реклама в роль по петиции O-1.
- [ ] Набор: три урока (7–8, 9–10, 11+) и четыре части — Sub Sheet, Fix-It Page, два сообщения родителям, Risk Check
      (текст в ТЗ). Готовые PDF → `public/downloads/sub-kit/`, пути → `decisions.subKit.files`.
- [ ] Урок проверен на двух людях без опыта в программировании.
- [ ] Фото настоящей страницы урока для первого экрана и объявлений → `src/assets/sub-kit/`, имя →
      `decisions.subKit.lessonImage`. Для объявлений — та же страница 1080×1080 и 1080×1920.
- [ ] Почтовый адрес компании → `decisions.subKit.address` (подвал и письма, закон CAN-SPAM).
- [ ] Календарь для звонков (Calendly / Cal.com / Google): 15 минут, редирект после записи на
      https://alexkey.tech/sub-kit/booked → `decisions.subKit.calendarUrl`. Без него кнопка ведёт на форму /call.
- [ ] Рекламный кабинет, страница Facebook, аккаунт Instagram и Pixel — на GoCoding; доступ для настройки.
- [ ] Подтверждение фраз: «48 to 158 locations» (в ТЗ было «48 to 150+ cities» — на странице стоит подтверждённая
      цифра сайта) и «One question came up again and again».
- [ ] Почтовый сервис для набора и серии писем (п. 4) и доступ к нему.

**Включение сайта (Claude)** — когда пункты выше готовы:

1. Файлы, фото, адрес, календарь → `src/site.config.ts` → `subKit`; `live.subKit = true`. `npm run check:config` не
   пропустит флаг без файлов, фото и адреса.
2. Pixel ID → `decisions.metaPixelId`; meta-тег подтверждения домена → `decisions.metaDomainVerification`.
3. Netlify → Environment variables: `META_PIXEL_ID`, `META_CAPI_TOKEN` (Events Manager → Dataset → Settings →
   Conversions API → Generate access token), `LEADS_WEBHOOK_URL`; на время проверки — `META_TEST_EVENT_CODE`.
4. Коммит, деплой; форма `sub-kit` появилась в Netlify → Forms.

## 3. Meta: кабинет, Pixel, домен

1. Business Settings → Brand safety → Domains → добавить `alexkey.tech` → способ «Meta-tag» → значение в
   `decisions.metaDomainVerification`, задеплоить, нажать Verify.
2. Events Manager → Connect data → Web → Pixel (Dataset) на GoCoding → ID в конфиг и в Netlify.
3. Events Manager → Test events: открыть /sub-kit, отправить тестовую заявку → видны PageView, ViewContent, Lead
   (Browser и Server с пометкой Deduplicated), KitDownload.
4. Если Events Manager просит настроить приоритет событий для домена — Lead первым, затем Schedule, ViewContent.
5. Страница Facebook GoCoding заполнена: фото, описание, сайт, несколько постов. Новые и пустые страницы проверяют строже.

## 4. База заявок и письма

Требования ТЗ: заявка сначала сохраняется, потом письмо; один адрес — одна карточка; набор приходит за 2 минуты и по
возрасту; лиды лид-формы — туда же, с `lead_source=instant_form`; в каждом письме адрес компании и отписка; кто
ответил или записался — автоматических писем больше не получает.

Сайт уже сохраняет каждую заявку в Netlify Forms (сырой журнал) и отправляет её JSON на `LEADS_WEBHOOK_URL`:

```json
{"date":"…","source":"landing","first_name":"Ann","email":"ann@center.com","role":"Owner","teacher":"One teacher",
 "age":"9–10","group":"A","status":"New","utm_source":"meta","utm_medium":"paid","utm_campaign":"SubKit_Landing",
 "utm_content":"ad1","fbclid":"…","event_id":"…"}
```

Группы: A — владелец или директор, программирование ведёт один человек или он сам; B — владелец или директор, иначе;
C — преподаватель. Parent заявкой не становится ни на странице, ни в функции.

**Рекомендуемая схема** (выбор почтового сервиса — за Константином):

- База — таблица «Sub Kit leads» (Google Sheets): поля карточки из ТЗ — дата, источник, объявление, имя, почта, роль,
  кто преподаёт, возраст, группа, статус, дата разговора, дословные фразы. Статусы: New → Kit sent → Replied →
  Call booked → Talked → Tested in class → Subscriber; отдельно Not a fit, Unsubscribed.
- Автоматизация (Zapier или Make), два сценария:
  1. Webhook сайта → найти строку по email или создать → контакт в почтовом сервисе с тегами (sub-kit, возраст,
     группа, источник) → письмо 1 сразу со ссылкой на файл своего возраста.
  2. Facebook Lead Ads (форма SubKit_Form) → то же самое с `lead_source=instant_form`; группа — по ответам 1–2.
- Серия писем — в почтовом сервисе (тексты в ТЗ): письмо 1 сразу; письмо 2 на следующий день только группе A; письмо 3
  на 4-й день; письмо 4 на 10-й день. Выход из серии — ответ или запись на звонок. Адрес компании и отписка — в подвале.
- Группа A — личное письмо Константина в тот же рабочий день (уведомление из сценария).

## 5. Кампании

Две кампании с одинаковыми объявлениями и бюджетом — сравниваем путь, а не картинку.

| Кампания | Цель | Куда | Бюджет |
| --- | --- | --- | --- |
| SubKit_Landing | Leads → Website, событие Lead | https://alexkey.tech/sub-kit | $15 в день, 14 дней ($210) |
| SubKit_Form | Leads → Instant forms | Лид-форма SubKit_Form (Higher intent) | $15 в день, 14 дней ($210) |

- Бюджет на уровне группы объявлений (ABO): одна группа в каждой кампании, чтобы бюджеты были равны.
- Оптимизация: максимум конверсий; атрибуция по умолчанию (7 дней клик, 1 день просмотр).
- Параметры URL (поле URL parameters): `utm_source=meta&utm_medium=paid&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`.
- Названия: кампании `SubKit_Landing`, `SubKit_Form`; группы `SubKit_Landing_US`, `SubKit_Form_US`; объявления
  `ad1_teacher_calls_out`, `ad2_only_backup`.

### Аудитория (одинаковая в обеих группах)

Кто нужен: владелец или директор независимого детского центра в США (программирование, робототехника, enrichment,
afterschool, tutoring), где программирование ведёт один человек или сам владелец. Не нужны: родители, преподаватели
сетей, школьные учителя.

- Местоположение: United States, «People living in this location».
- Возраст 28–65+, все полы, язык — English (US) не ограничивать.
- Первые две недели — исходная аудитория (Advantage+ audience выключен), чтобы обе кампании получали одних людей.
- Детальный таргетинг — пересечение двух слоёв (Narrow audience). Названия проверить в Ads Manager: часть пунктов Meta
  удаляет; взять ближайшие доступные.
  - Слой 1, бизнес (OR): Small business owners; Facebook page admins (Business page admins); Job title: Owner,
    Founder, Director, Center Director, Program Director.
  - Слой 2, тема (OR): After-school activity; Tutoring; Learning center; Child care; Early childhood education;
    STEM education; Educational technology; Computer programming; Scratch (programming language); Code.org;
    Tynker; Lego Education; Minecraft Education; Code Ninjas; Kumon; Mathnasium.
- Ожидаемый размер — сотни тысяч человек; при $15 в день этого хватает. Меньше 100 тыс. — убрать слой 1, оставить слой 2.
- Исключения на старте не ставим. Через неделю — исключить тех, кто уже оставил заявку (аудитория по Lead).
- Плейсменты: ручные — Facebook и Instagram Feed, Stories, Reels; без Audience Network, Messenger, правой колонки и
  поиска (там дешёвые, но случайные заявки).

### Объявления (тексты из ТЗ)

**ad1_teacher_calls_out**

- Основной текст: «Your coding teacher calls out. Class starts in two hours.

  For owners of kids’ coding and enrichment centers: get one complete coding class, written for a staff member who has
  never taught coding. Free. Keep it for the day you need it.»
- Заголовок: Free Emergency Sub Kit · Кнопка: Download

**ad2_only_backup**

- Основной текст: «You own the school. You’re also the only backup teacher.

  For owners of kids’ coding schools: here’s one class another person can teach while you’re away. Free. Keep your
  own curriculum.»
- Заголовок: A free backup for your class · Кнопка: Download
- Если модерация отклонит из-за правила о личных характеристиках («You own…»), замена первой строки:
  «Own a kids’ coding school? You may be the only backup teacher.»

Картинка в обоих — настоящая страница урока крупно: 1080×1080 для лент, 1080×1920 для Stories и Reels.

### Лид-форма SubKit_Form

- Тип: Higher intent (экран проверки данных).
- Вступление: заголовок «Get the free Emergency Sub Kit»; пункты: «One complete coding class for your age group»,
  «Written for a staff member who has never taught coding», «Free. No calls unless you book one».
- Вопросы с выбором ответа (условная логика — загрузить CSV; необязательных вопросов при логике быть не может):

| № | Вопрос | Ответы | Логика |
| --- | --- | --- | --- |
| 1 | What best describes you? | Owner / Director or manager / Teacher / Parent | Parent → экран для родителя, без контактов |
| 2 | Who teaches coding at your center now? | One teacher / I teach it myself / Two or more teachers / We don’t teach coding yet | Дальше |
| 3 | Which age group do you need? | 7–8 / 9–10 / 11+ | Дальше |
| 4 | Want a free 15-minute setup call? | Yes, send me the link / Just the kit | Конец вопросов |

- Контакты: First name и Email. Телефон не добавлять.
- Политика конфиденциальности: https://alexkey.tech/privacy, текст ссылки «Privacy Policy».
- Экран для заявки: «Your kit is ready. Open it now. We also sent it to your email.» Кнопка «Open my kit» →
  https://alexkey.tech/sub-kit/thanks?src=form
- Экран для родителя: «This kit is for kids’ centers. Looking for a class for your child? Visit gocoding.tech.»
- Лиды — автоматически в базу (п. 4, сценарий 2). Вручную не скачивать: набор обещан сразу.

## 6. Чтобы Meta согласовала

- Страница работает, грузится быстро (LCP 1,5 с на мобильном), обещание в объявлении совпадает со страницей: бесплатный
  набор, без карты.
- Нет обещаний дохода, «teacher-proof», непроверенных цифр.
- На странице и в форме есть ссылка на политику конфиденциальности; в подвале — юрлицо, адрес, контакт.
- Особая категория объявлений не нужна (не кредит, не работа, не жильё, не политика).
- Домен alexkey.tech подтверждён, Pixel на GoCoding.
- Страница Facebook GoCoding заполнена; у кабинета есть способ оплаты; если Meta попросит — подтверждение компании
  (Business verification).
- Текст не утверждает чувствительных личных характеристик (раса, здоровье, финансы и т. п.). «You own the school» —
  о бизнесе; если отклонят — замена выше.

## 7. Проверка перед запуском

- [ ] Тестовая заявка со страницы с iPhone и Android внутри Instagram (ссылку прислать себе в Direct): форма,
      ошибки, Parent, /sub-kit/thanks с файлом своего возраста.
- [ ] Netlify → Forms → sub-kit: заявка есть; функция submission-created в логах: группа, webhook 200, capi 200.
- [ ] Events Manager → Test events: Lead один раз (Browser + Server, Deduplicated).
- [ ] Письмо 1 пришло за 2 минуты, ссылка — на свой возраст; отписка работает.
- [ ] Сбой почты: отключить почтовый шаг → заявка всё равно в Netlify Forms и в таблице.
- [ ] Повторная заявка с тем же адресом — одна строка в таблице.
- [ ] Лид-форма: Lead Ads Testing Tool → лид в таблице с `instant_form`, письмо пришло; Parent не создаёт лид.
- [ ] Публикация страницы и включение рекламы — только после подтверждения Константина.

## 8. Как читать результаты

Каждую неделю по двум путям: цена заявки, цена заявки группы A, цена разговора (TZ). Правила:

- Победил путь с более дешёвым разговором, а не заявкой.
- Объявление потратило $60 и не дало ни одной заявки A или B — меняем первую строку.
- Больше половины заявок не от владельцев и директоров — меняем вопросы формы или аудиторию.
- Заявки A есть, а из десяти никто не ответил — чиним письма и звонок.
- Восемь заявок на путь показывают направление, но не доказывают победителя.
