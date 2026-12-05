---
title: Лицензии открытого ПО
description: Сторонние компоненты Mirage Browser и где найти тексты их лицензий.
---

Mirage Browser построен на открытом ПО. У каждого компонента своя лицензия.

- **JavaScript-пакеты** в составе приложения, например React, Zod и i18next, перечислены с полными текстами лицензий в файле `THIRD_PARTY_NOTICES.txt` внутри приложения. Список формируется при сборке, и сборка останавливается, если лицензии пакета нет в нашем списке разрешённых.
- **Electron и Chromium**: тексты лицензий лежат рядом с приложением в файлах `LICENSE.electron.txt` и `LICENSES.chromium.html`.
- **Браузерное ядро** основано на [Camoufox](https://github.com/daijro/camoufox) и [Mozilla Firefox](https://hg.mozilla.org/mozilla-unified) и распространяется по Mozilla Public License 2.0. Полные тексты открываются по адресу `about:license` в окне профиля Firefox. Для каждой версии ядра архив исходников с нашими изменениями публикуется рядом с загрузкой ядра; ссылка на него в **Настройки › О программе**.
- **Ядро Chrome**, когда оно будет предложено, основано на [Camouwolf](https://github.com/CamouBrowser/camouwolf) и [Chromium](https://www.chromium.org/) и распространяется по лицензии BSD 3-Clause и лицензиям компонентов Chromium. Тексты открываются по адресу `chrome://credits` в окне профиля Chrome.

Мы не используем компоненты под лицензиями, которые потребовали бы открыть код всего приложения, например GPL или AGPL.
