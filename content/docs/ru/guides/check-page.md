---
title: Проверить профиль на своей странице
description: Как повторить самопроверку Mirage на собственной странице, как читать её уровни и чего такая проверка не покажет.
---

Самопроверка показывает, что сайт видит в профиле. То же измерение можно повторить на своей странице, без кода Mirage, и сравнить. Здесь описано, как это сделать, как читать результат и где у такой проверки граница.

Такая проверка измеряет *то, что можно наблюдать*. Она не доказывает, что профиль незаметен. Сайт может опираться на то, чего не видит ни одна проверочная страница: поведение, историю аккаунта, репутацию IP, проверки вроде Turnstile или reCAPTCHA. Ни одна проверка, ни наша, ни чужая, не обещает, что сайт не свяжет или не заблокирует профиль.

## Как читать самопроверку

**Самопроверка** в меню профиля даёт балл от 0 до 100 и список замечаний по группам: **Сеть**, **Согласованность**, **Отпечаток**, **Зависит от ядра Mirage**, **Защита этого компьютера**.

- Проблема — противоречие, которое видит сайт, например WebRTC показывает IP этого компьютера. Каждая снимает 35 баллов.
- Предупреждение — риск, но не противоречие, например нет прокси или ОС профиля отличается от ОС компьютера. Каждое снимает 12 баллов.
- **Согласованность хорошая** — 80 и выше, **Согласованность средняя** — 50–79, **Согласованность низкая** — ниже 50.
- Некоторые строки баллов не снимают, потому что говорят не о профиле: проверочная страница не открылась (сбой измерения), прокси на этом компьютере, версия ядра Mirage и защита этого компьютера.

Пример: профиль без прокси, с ОС не как у компьютера и ручным размером экрана получает 100 − 3 × 12 = 64, **Согласованность средняя**. Если бы проверочная страница ещё увидела IP компьютера в WebRTC, балл был бы 64 − 35 = 29, **Согласованность низкая**.

## Повторить на своей странице

1. Сохраните страницу ниже как `check.html` на своём сайте, например `https://example.com/check.html`. Она работает только в странице и ничего никуда не отправляет.
2. Запустите профиль и откройте в нём этот адрес.
3. Откройте пункт **Самопроверка** в меню того же профиля и нажмите **Проверить**.
4. Сравните. Значения в разделе **Что видит сайт** и на вашей странице должны совпасть. Что значит «совпасть», сказано в таблице.

```html
<!doctype html>
<meta charset="utf-8" />
<title>Profile check</title>
<pre id="out">measuring…</pre>
<script>
  (async () => {
    const gl = document.createElement("canvas").getContext("webgl");
    const dbg = gl && gl.getExtension("WEBGL_debug_renderer_info");
    const worker = await new Promise((done) => {
      const src = "postMessage([navigator.userAgent, navigator.language, Intl.DateTimeFormat().resolvedOptions().timeZone])";
      const w = new Worker(URL.createObjectURL(new Blob([src], { type: "text/javascript" })));
      w.onmessage = (e) => done(e.data);
      setTimeout(() => done(null), 3000);
    });
    const webrtc = await new Promise((done) => {
      const found = [];
      const pc = new RTCPeerConnection({ iceServers: [] });
      pc.createDataChannel("x");
      pc.onicecandidate = (e) => (e.candidate && e.candidate.candidate ? found.push(e.candidate.candidate) : done(found));
      pc.createOffer().then((o) => pc.setLocalDescription(o));
      setTimeout(() => done(found), 3000);
    });
    const canvas = () => {
      const c = document.createElement("canvas");
      const x = c.getContext("2d");
      x.font = "16px serif";
      x.fillText("Mirage check 😀", 2, 20);
      return c.toDataURL();
    };
    document.getElementById("out").textContent = JSON.stringify(
      {
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        language: navigator.language,
        languages: navigator.languages,
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        timeZoneOffset: new Date().getTimezoneOffset(),
        screen: [screen.width, screen.height, devicePixelRatio],
        window: [outerWidth, outerHeight],
        threads: navigator.hardwareConcurrency,
        webgl: dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : null,
        worker,
        webrtc,
        canvasSameTwice: canvas() === canvas(),
        geolocation: (await navigator.permissions.query({ name: "geolocation" })).state,
      },
      null,
      2,
    );
  })();
</script>
```

| На вашей странице | Совпадает, если | Пояснение |
|---|---|---|
| `userAgent`, `platform` | равны строке **Платформа и экран** в самопроверке и тем же в `worker` | Воркер с другим браузером или ОС — противоречие. |
| `language`, `languages` | язык профиля идёт первым | `navigator.languages` уходит на сервер ещё и в `Accept-Language`. |
| `timeZone`, `timeZoneOffset` | часовой пояс профиля; смещение — смещение этого пояса сейчас | Летнее время меняет смещение, но не пояс. |
| `screen`, `window` | экран профиля; окно помещается в него | Окно меньше экрана на панель задач и рамку окна. |
| `threads` | число потоков устройства профиля | С включённой настройкой **Привязать к ядрам устройства** (Linux и Windows) страница, замеряющая воркерами, находит столько же. Шум даёт до одного лишнего потока на каждые восемь. |
| `webgl` | видеокарта профиля | В Firefox-профилях заканчивается на «or similar», как в настоящем Firefox. |
| `webrtc` | нет адресов этого компьютера: только имена `.local` или адрес прокси | Локальный или публичный адрес этого компьютера — утечка. |
| `canvasSameTwice` | `true` | Canvas может меняться между запусками, но не в пределах одной страницы. |
| `geolocation` | `prompt` в новом профиле | Новый профиль ещё не отвечал на вопрос сайта. |

Чтобы повторить контрольный пример, возьмите новый профиль без прокси, с ОС не как у компьютера и ручным размером экрана. Самопроверка даст 64, согласованность средняя. Ваша страница покажет user agent, платформу и экран профиля, а в `webrtc` будут только имена `.local`.

## Где проверка заканчивается

- Она измеряет одну страницу в одном браузере и ничего не говорит о том, как сайт взвешивает увиденное.
- Значения, одинаковые у многих настоящих устройств (распространённая видеокарта, популярный экран), — норма. Совпадение само по себе не утечка.
- Публичные проверки (CreepJS, BrowserScan, Pixelscan и другие) меняют свои тесты и оценки без предупреждения. Mirage использует их результаты как сигнал при сравнении сборок во времени, а не как проходной балл.
- Результат с одного компьютера относится к этому компьютеру. Видеокарта, звуковые устройства и шрифты у машин разные, поэтому профиль, проверенный на Mac, на Windows-ПК может показать другие значения.

См. также [Профили](/docs/ru/guides/profiles/) — самопроверка в приложении.
