/*
  КТ 2 «Полиморфизм и классы». Три задания в одном файле.

  Правила:
  - Код пишите ТОЛЬКО на месте «// ваш код здесь» и внутри пустых шаблонов `...`.
  - Проверка: node tasks.js — все строки должны стать ✅.
  - Служебный блок внизу файла НЕ ТРОГАТЬ.

  Формулировки строк не важны: проверки смотрят на суть (данные на месте,
  ошибка нужного типа), а не на запятые, пробелы и написание слов.
 */
'use strict';

// ===================== ЗАДАНИЕ 1 =====================
// СЕРВИС УВЕДОМЛЕНИЙ. Программа рассылает сообщения разными способами:
// письмом, смс, пушем. Текст уведомления собирает функция-шаблон,
// которая лежит в словаре builders под ключом — типом уведомления.
//
// ЧТО ЕСТЬ: словарь builders — «тип → функция-шаблон». Шаблон получает
// объект data с двумя полями: to (кому) и text (текст сообщения),
// и возвращает готовую строку. Пример вызова:
//   buildMessage('email', { to: 'Аня', text: 'Привет' });
//   // → 'Письмо для Аня: Привет' (формулировка может быть любой)
//
// ЧТО НАПИСАТЬ:
//   1. В словаре builders два шаблона: email уже дан как пример,
//      а шаблон sms напишите сами (внутри `...`) — в тексте используйте
//      data.to и data.text.
//   2. registerBuilder(type, fn) — добавляет НОВЫЙ тип: кладёт функцию fn
//      в словарь builders под ключом type.
//   3. buildMessage(type, data) — главная функция: по типу находит в словаре
//      шаблон, вызывает его с data и возвращает готовый текст.
//      Если такого типа в словаре нет — бросает Error (проверка ключа
//      через Object.hasOwn, не через `in`). Текст ошибки любой.
// if/switch по типам не писать — работаем только через словарь.

const builders = {
  email: (data) => `Письмо для ${data.to}: ${data.text}`,   // ← пример с data.to и data.text
  sms: (data) => ``,     // ← напишите любой текст SMS: data.to и data.text
};

function registerBuilder(type, fn) {
  // ваш код здесь
}

function buildMessage(type, data) {
  // ваш код здесь
}


// ===================== ЗАДАНИЕ 2 =====================
// ЧАСТЬ 1. КАССА: totalAmount(payments) — считает ОБЩУЮ СУММУ всех платежей.
//
//   payments — массив платежей. Платёж — это ЛЮБОЙ объект, у которого есть
//   метод amount(). Метод amount() ничего не принимает и возвращает сумму
//   этого платежа числом. Платежи бывают разные: картой, наличными,
//   переводом — классы у них разные, поэтому класс НЕ проверяем
//   (instanceof не используем). Важно только одно: у объекта есть метод amount().
//
//   Пример:
//     const card = { amount() { return 100; } };   // платёж картой на 100
//     const cash = { amount() { return 250; } };   // платёж наличными на 250
//     totalAmount([card, cash]);                  // → 350
//     totalAmount([]);                            // → 0
//
//   Как решать: переменная sum уже создана. Пройдите по массиву циклом,
//   вызовите у каждого платежа amount() и прибавьте результат к sum.
//   В конце верните sum.
//
// ЧАСТЬ 2. СЕРВИС ОТПРАВКИ: класс NotificationService — отправляет
// уведомления через «способ доставки», который ему дают снаружи.
//
//   Способ доставки (transport) — это объект с методом send(text):
//   send принимает текст и «отправляет» его, возвращая результат
//   (обычно строку-подтверждение). Примеры способов: отправка SMS,
//   отправка email. Сервис заранее не знает, какой способ ему дадут.
//
//   Пример:
//     const service = new NotificationService({ send: (t) => `отправлено: ${t}` });
//     service.notify('Привет');   // → 'отправлено: Привет'
//
//   Что написать:
//   - конструктор: способ доставки приходит параметром transport —
//     сохраните его в this.transport (this.transport = transport);
//   - метод notify(text) — «отправить уведомление»: вызовите
//     this.transport.send(text) и верните его результат.
//
//   Зачем способ доставки дают снаружи: его можно заменить на другой
//   (SMS на email), не переписывая класс сервиса.

function totalAmount(payments) {
  let sum = 0;
  // ваш код здесь
}

class NotificationService {
  constructor(transport) {
    // ваш код здесь
  }

  notify(text) {
    // ваш код здесь
  }
}


// ===================== ЗАДАНИЕ 3 =====================
// ЧАСТЬ 1. ЧАТ СО СТИКЕРАМИ (фабричный метод).
//
//   Дан класс Chat. Его метод send() «отправляет стикер»: создаёт его,
//   рисует и возвращает строку вида 'Стикер: 🐱'. Какой именно стикер
//   создать — Chat НЕ знает: он вызывает this.createSticker(), а этот
//   метод пишут наследники.
//
//   Даны два стикера: CatSticker (рисует 🐱) и DogSticker (рисует 🐶).
//   Напишите в каждом наследнике метод createSticker():
//   - CatChat → вернуть new CatSticker();
//   - DogChat → вернуть new DogSticker().
//   Метод send и классы стикеров не трогать.
//
// ЧАСТЬ 2. ЖУРНАЛ ЛОГОВ (одиночка). Logger — общий журнал программы:
// все части программы пишут в ОДИН список сообщений, поэтому Logger
// должен существовать в одном экземпляре на всю программу.
//
//   Напишите три метода (поля #instance и #logs уже объявлены):
//   - static getInstance() — выдаёт этот единственный журнал: если его
//     ещё нет, создаёт new Logger(), запоминает и возвращает; если есть —
//     возвращает тот же объект. Поэтому Logger.getInstance() === Logger.getInstance();
//   - log(message) — дописывает message в конец журнала (#logs);
//   - getLogs() — возвращает журнал: массив со всеми сообщениями.
//     Вернуть нужно КОПИЮ массива ([...this.#logs]), а не сам #logs,
//     чтобы снаружи нельзя было испортить журнал.
//
// ЧАСТЬ 3. СВОИ ОШИБКИ. Программа проверяет оценку от пользователя.
//
//   Напишите:
//   - class AppError extends Error — «базовая ошибка нашего приложения»:
//     конструктор получает message, вызывает super(message) (так Error
//     запоминает текст) и ставит this.name = 'AppError';
//   - class ValidationError extends AppError — «ошибка проверки данных»:
//     как AppError, но ещё принимает field и сохраняет его в this.field
//     (какое поле не прошло проверку); this.name = 'ValidationError';
//   - parseScore(value) — проверяет оценку: если value — число от 0 до 100,
//     возвращает его; если нет (не число, меньше 0 или больше 100) —
//     бросает new ValidationError('score', <любой понятный текст>);
//   - runSafely(fn) — «выполнить функцию и не упасть»: вызывает fn()
//     через try/catch и оборачивает исход:
//       всё хорошо                 → вернуть { ok: true, value: <что вернула fn> }
//       fn бросила ValidationError → вернуть { ok: false, field: <e.field>,
//                                        message: <e.message> }
//       любая другая ошибка        → НЕ ловим, пропускаем дальше (throw e).
//     Тип ошибки проверяйте через instanceof.

class CatSticker {
  // ДАНО. Не менять.
  draw() {
    return '🐱';
  }
}

class DogSticker {
  // ДАНО. Не менять.
  draw() {
    return '🐶';
  }
}

class Chat {
  // ДАНО. Не менять.
  send() {
    const sticker = this.createSticker();
    return `Стикер: ${sticker.draw()}`;
  }
}

class CatChat extends Chat {
  createSticker() {
    // ваш код здесь
  }
}

class DogChat extends Chat {
  createSticker() {
    // ваш код здесь
  }
}

class Logger {
  static #instance = null;
  #logs = [];

  static getInstance() {
    // ваш код здесь: создать new Logger() только в первый раз, дальше возвращать тот же
  }

  log(message) {
    // ваш код здесь
  }

  getLogs() {
    // ваш код здесь: вернуть копию массива #logs (не сам массив)
  }
}

class AppError extends Error {
  constructor(message) {
    // ваш код здесь: super(message) и this.name = 'AppError'
  }
}

class ValidationError extends AppError {
  constructor(field, message) {
    // ваш код здесь: как в AppError, плюс this.field = field
  }
}

function parseScore(value) {
  // ваш код здесь
}

function runSafely(fn) {
  // ваш код здесь
}


// ======================================================================
// ===== Служебный блок: нормализация, проверки и итог. НЕ МЕНЯТЬ. =====
// ======================================================================

const norm = (s) => String(s).toLowerCase().replace(/[.,!?;:«»"'()]/g, ' ').replace(/\s+/g, ' ').trim();
const has = (text, part) => norm(text).includes(norm(part));
const show = (v) => JSON.stringify(v, (k, x) => (x === undefined ? 'undefined' : x));

let failed = 0;

function check(title, fn, expected) {
  let actual;
  try {
    actual = fn();
  } catch (e) {
    actual = `ошибка: ${e.message}`;
  }
  if (show(actual) === show(expected)) {
    console.log(`✅ ${title}`);
  } else {
    failed += 1;
    console.log(`❌ ${title}`);
    console.log(`     ждали:    ${show(expected)}`);
    console.log(`     получили: ${show(actual)}`);
  }
}

// ---------- Проверки задания 1 ----------

check(
  '1. email: в ответе есть и адресат, и текст (формулировка любая)',
  () => {
    const text = buildMessage('email', { to: 'Аня', text: 'Привет' });
    return [typeof text === 'string', has(text, 'Аня'), has(text, 'Привет'), !has(text, 'undefined')];
  },
  [true, true, true, true],
);

check(
  '1. sms: в ответе есть и адресат, и текст',
  () => {
    const text = buildMessage('sms', { to: 'Борис', text: 'Ок' });
    return [typeof text === 'string', has(text, 'Борис'), has(text, 'Ок')];
  },
  [true, true, true],
);

check(
  '1. неизвестный тип бросает ошибку (текст ошибки любой)',
  () => {
    try {
      buildMessage('fax', { to: 'Аня', text: 'Привет' });
      return 'не бросила ошибку';
    } catch (e) {
      return e instanceof Error;
    }
  },
  true,
);

check(
  '1. новый тип добавляется через registerBuilder',
  () => {
    registerBuilder('push', (data) => `Push: ${data.text}`);
    return has(buildMessage('push', { text: 'Новость' }), 'Новость');
  },
  true,
);

check(
  '1. buildMessage возвращает именно то, что вернула функция словаря',
  () => {
    registerBuilder('marker-x', () => 'marker-42');
    return buildMessage('marker-x');
  },
  'marker-42',
);

// ---------- Проверки задания 2 ----------

check(
  '2. totalAmount складывает любые объекты с amount()',
  () => totalAmount([{ amount: () => 100 }, { amount: () => 250 }]),
  350,
);

check(
  '2. totalAmount принимает и классы, и объекты',
  () => {
    class Card {
      constructor(value) {
        this.value = value;
      }

      amount() {
        return this.value;
      }
    }

    return totalAmount([new Card(60), { amount: () => 40 }]);
  },
  100,
);

check(
  '2. totalAmount пустого списка — 0',
  () => totalAmount([]),
  0,
);

check(
  '2. notify возвращает то, что вернул send',
  () => {
    const service = new NotificationService({ send: (text) => `SMS: ${text}` });
    return service.notify('Код 1234');
  },
  'SMS: Код 1234',
);

check(
  '2. transport можно заменить, класс сервиса не меняется',
  () => {
    const service = new NotificationService({ send: (text) => `Email: ${text}` });
    return service.notify('Отчёт');
  },
  'Email: Отчёт',
);

check(
  '2. transport пришёл снаружи и сохранён',
  () => {
    const sender = { send: (text) => text };
    const service = new NotificationService(sender);
    return service.transport === sender;
  },
  true,
);

// ---------- Проверки задания 3 ----------

check(
  '3. CatChat отправляет кошачий стикер',
  () => new CatChat().send(),
  'Стикер: 🐱',
);

check(
  '3. DogChat отправляет собачий стикер',
  () => new DogChat().send(),
  'Стикер: 🐶',
);

check(
  '3. send написан только в Chat, наследники его не трогают',
  () => Object.hasOwn(DogChat.prototype, 'send'),
  false,
);

check(
  '3. Logger — один и тот же объект',
  () => {
    const a = Logger.getInstance();
    return a !== null && a !== undefined && a === Logger.getInstance();
  },
  true,
);

check(
  '3. getLogs возвращает копию, а не сам массив',
  () => {
    const live = Logger.getInstance();
    const copy = live.getLogs();
    copy.push('чужая запись');
    return live.getLogs().includes('чужая запись');
  },
  false,
);

check(
  '3. log дописывает в общий журнал',
  () => {
    const live = Logger.getInstance();
    const before = live.getLogs().length;
    live.log('Проверка-лога');
    return live.getLogs().slice(before);
  },
  ['Проверка-лога'],
);

check(
  '3. ValidationError — это и ValidationError, и AppError, и Error',
  () => {
    const e = new ValidationError('score', 'тест');
    return [e instanceof ValidationError, e instanceof AppError, e instanceof Error];
  },
  [true, true, true],
);

check(
  '3. у ValidationError заполнены field и name',
  () => {
    const e = new ValidationError('score', 'тест');
    return [e.field, e.name];
  },
  ['score', 'ValidationError'],
);

check(
  '3. parseScore возвращает число',
  () => [parseScore(75), parseScore(0), parseScore(100)],
  [75, 0, 100],
);

check(
  '3. parseScore(150) бросает ValidationError с полем score',
  () => {
    try {
      parseScore(150);
      return 'не бросила ошибку';
    } catch (e) {
      return [e instanceof ValidationError, e.field, typeof e.message === 'string' && e.message.length > 0];
    }
  },
  [true, 'score', true],
);

check(
  '3. parseScore не принимает строку',
  () => {
    try {
      parseScore('75');
      return 'не бросила ошибку';
    } catch (e) {
      return e instanceof ValidationError;
    }
  },
  true,
);

check(
  '3. runSafely: успех',
  () => runSafely(() => 42),
  { ok: true, value: 42 },
);

check(
  '3. runSafely: ValidationError → { ok: false, field, message }',
  () => {
    const r = runSafely(() => parseScore(200));
    return [r.ok, r.field, typeof r.message === 'string' && r.message.length > 0];
  },
  [false, 'score', true],
);

check(
  '3. runSafely не глотает чужие ошибки',
  () => {
    try {
      runSafely(() => {
        throw new TypeError('boom');
      });
      return 'не бросила дальше';
    } catch (e) {
      return e instanceof TypeError;
    }
  },
  true,
);

// ===== Итог — не меняйте =====
if (failed > 0) {
  console.log(`\nЕсть нерешённые проверки ❌ (${failed})`);
  process.exit(1);
}
console.log('\nВсе задания решены ✅');
