# Archcloude: сайт ретінде іске қосу (Vercel, тегін)

Файлдар: index.html (сайт), api/generate.js (ЖИ-ге сұраныс жіберетін сервер функциясы), vercel.json.

1. github.com-да жаңа репозиторий ашып, осы үш файлды (api папкасымен) жүктеңіз. Бұл прототиптің "бастапқы код" сілтемесі болады.
2. vercel.com-ға GitHub аккаунтыңызбен кіріп, Add New > Project арқылы сол репозиторийді таңдап, Deploy басыңыз.
3. Тегін API кілтін алыңыз: aistudio.google.com > Get API key.
4. Vercel > жоба > Settings > Environment Variables: аты GEMINI_API_KEY, мәні сіздің кілт. Сақтап, Deployments > Redeploy жасаңыз.
5. Vercel берген сілтемені (xxx.vercel.app) басқа телефоннан ашып тексеріңіз. Бұл прототипке сілтеме.

Ескертулер: кілтті ешқашан index.html-ға жазбаңыз, тек Vercel айнымалысына. Модель аты ескіріп қалса, GEMINI_MODEL айнымалысымен ауыстырыңыз. Claude кілті болса, ANTHROPIC_API_KEY қойыңыз, функция соны қолданады.

## Сілтеме және Google-да шығу

1. Деплойдан кейін Vercel берген сілтемені (мысалы https://archcloude.vercel.app/) алыңыз. Осы сілтеме арқылы сайт кез келген құрылғыдан ашылады.
2. index.html, robots.txt және sitemap.xml ішіндегі YOUR-SITE.vercel.app мәтінін өз сілтемеңізбен ауыстырыңыз (барлығын бірден: VS Code-та Ctrl+Shift+H), GitHub-қа жүктеп, қайта деплой жасаңыз.
3. search.google.com/search-console ашыңыз, Add property > URL prefix арқылы сайтыңызды қосып, иелігін растаңыз (HTML-тег әдісі: Google берген meta тегін index.html-дің head бөліміне қойыңыз).
4. Search Console > Sitemaps бөліміне sitemap.xml деп жазып жіберіңіз, ал URL Inspection арқылы бас бетті тексеріп, Request Indexing басыңыз.
5. Google индекстеуі бірнеше күннен бірнеше аптаға дейін созылады, нақты мерзімге кепілдік жоқ. Сондықтан порталға Google іздеуін емес, тікелей сілтемені беріңіз.
