// =====================================================================
//  ТУТ ЗАПОВНЮЄТЬСЯ ВЕСЬ ВМІСТ САЙТУ
//  Фото й відео кладіть у папку foto\ поруч і пишіть шлях: "foto/01.jpg"
//  Якщо "foto" порожнє — показується піксельна заглушка.
//  Відео: "foto/video1.mp4" (можна додати poster: "foto/video1.jpg" — картинка-обкладинка).
//  Кілька фото на один спогад — списком: foto: ["foto/01.jpg", "foto/02.jpg", "foto/03.mp4"] (гортаються стрілками і крапками).
//  Щоб фото спогаду показувались повністю, без обрізання (зручно для горизонтальних), додайте povne: true.
//  Голосове повідомлення місяця: golosove: "foto/sichen.mp3" (порожньо — блок не показується).
//  Фонова музика: muzyka: "foto/music.mp3" (порожньо — кнопки музики не буде).
// =====================================================================

window.DANI = {
  imya1: "Женя",
  imya2: "Еліза",
  rik: 2026,
  vidMisyatsya: 1,   // з якого місяця починається мапа (1 = січень)
  doMisyatsya: 12,   // яким місяцем закінчується (12 = грудень)
  okremoDo: 5,       // до якого місяця Женя й Еліза йдуть окремими стежками (5 = травень); у червні вони зустрічаються
  muzyka: "",

  // Улюбленці на карті: typ — "malyi" (кошеня), "doroslyi" (дорослий кіт), "papugy" (папуги на стовпі), "akvarium" (акваріум з рибками)
  ulyubleni: {
    spysok: [
      { typ: "malyi", imya: "Маруся", foto: "foto/kit_malyi.jpg", tekst: "Найменший і найпухнастіший член сім'ї" },
      { typ: "doroslyi", imya: "Стьопа", foto: "foto/kit_doroslyi.jpg", tekst: "Головний по дивану і по обіймах" },
      { typ: "papugy", imya: "Папужки", foto: "foto/papugy.jpg", tekst: "Двоє нерозлучників — зовсім як ми" },
      { typ: "akvarium", imya: "Рибки", foto: "foto/akvarium.jpg", tekst: "Наш маленький підводний світ" }
    ],
    // що відкривається, коли зібрано всіх (фото або відео; порожньо — піксельна картинка)
    nagoroda: {
      foto: "",
      zagolovok: "УСЯ СІМ'Я В ЗБОРІ!",
      tekst: "Тепер ми всі разом ♥"
    }
  },

  fynal: {
    zagolovok: "З НОВИМ РОКОМ!",
    tekst: "Дякую тобі за цей рік. Наступний — теж разом ♥"
  },

  misyatsi: [
    // Січень–травень (до okremoDo) — окремо: vin — спогади Жені, vona — спогади Елізи.
    { // СІЧЕНЬ
      vin: {
        pidpys: "Січень Жені", golosove: "", spogady: [
          { den: 16, foto: "foto/vin16.01.jpg", tekst: "З пивом в туалеті тіпа крутиє", povne: true },
          { den: 17, foto: "foto/vin17.01.jpg", tekst: "якась очередна ночовка у (хай бог простить) Артьома" }]
      },
      vona: {
        pidpys: "Січень Елізи", golosove: "", spogady: [
          { den: 12, foto: "foto/12.01.mp4", tekst: "Красівінькая дєловая вумен" },
          { den: 16, foto: ["foto/16.01.mp4", "foto/16.01.1.mp4"], tekst: "перші шажочки в доту" },
          { den: 25, foto: ["foto/25.01.mp4", "foto/25.01.2.mp4"], tekst: "Хвастання маніком Асі" }]
      }
    },
    { // ЛЮТИЙ
      vin: {
        pidpys: "Лютий Жені", golosove: "", spogady: [
          { den: 17, foto: "foto/vin17.02.mp4", tekst: "Ми з рижим найшли 5 гривень на вулиці , які він забрав , а я потім знайшов 20 " }]
      },
      vona: {
        pidpys: "Лютий Елізи", golosove: "", spogady: [
          { den: 2, foto: "foto/02.02.mp4", tekst: "хорор з Настьой" },
          { den: 9, foto: "foto/09.02.mp4", tekst: "умнічка учиться" },
          { den: 26, foto: ["foto/26.02.jpg", "foto/26.02.1.jpg", "foto/26.02.2.jpg"], tekst: "Крімінальні куліни (Фємка)" },
          { den: 28, foto: "foto/28.02.mp4", tekst: "мокрая дєвочка" }]
      }
    },
    { // БЕРЕЗЕНЬ
      vin: {
        pidpys: "Березень Жені", golosove: "", spogady: [
          { den: 16, foto: "foto/vin16.03.jpg", tekst: "діловий лук", povne: true },
          { den: 17, foto: "foto/vin17.03.jpg", tekst: "тіпа умнік" },
          { den: 18, foto: ["foto/vin18.03.mp4", "foto/vin18.03.1.jpg"], tekst: "Славік під враженням від Крику + Шмалі", povne: true }]
      },
      vona: {
        pidpys: "Березень Елізи", golosove: "", spogady: [
          { den: 18, foto: ["foto/18.03.jpg", "foto/18.03.1.jpg"], tekst: "Украла у мене мобілу какашка блін(Фємка)" },
          { den: 11, foto: ["foto/photo_11.03.jpg", "foto/photo_11.03.2.jpg", "foto/photo_11.03.1.jpg"], tekst: "Фотошкі на телефон Асі" },
          { den: 16, foto: "foto/16.03.mp4", tekst: "пошук халабуди в завалах" }]
      }
    },
    { // КВІТЕНЬ
      vin: {
        pidpys: "Квітень Жені", golosove: "", spogady: [
          { den: 6, foto: "foto/vin06.04.jpg", tekst: "учимся з сином читать по складам", povne: true },
          { den: 13, foto: "foto/vin13.04.jpg", tekst: "попробуй угадай чому Даня більше радий", povne: true },
          { den: 14, foto: "foto/vin14.04.jpg", tekst: "одна з моїх улюблених фоточок" }]
      },
      vona: {
        pidpys: "Квітень Елізи", golosove: "", spogady: [
          { den: 20, foto: "foto/22.04.jpg", tekst: "На жаль , єдина фотошка за квітень , зато яка гарнюня" }]
      }
    },
    { // ТРАВЕНЬ
      vin: {
        pidpys: "Травень Жені", golosove: "", spogady: [
          { den: 11, foto: "foto/vin11.05.jpg", tekst: "фоткав Даню і Асю , Даня уже у відчаї" },
          { den: 21, foto: "foto/vin21.05.jpg", tekst: "В Барбершопі у Тунніка хвастаюсь рамой" },
          { den: 28, foto: ["foto/vin28.05.jpg", "foto/vin28.05.1.jpg"], tekst: "перші фотки на новий телефон" },
          { den: 29, foto: "foto/vin29.05.jpg", tekst: "ходили на випускний до друга , потім сфоткались в роздягальні", povne: true },
          { den: 31, foto: "foto/vin31.05.jpg", tekst: "ховались від доща , перестріли Андрєя", povne: true }]
      },
      vona: {
        pidpys: "Травень Елізи", golosove: "", spogady: [
          { den: 18, foto: "foto/18.05.jpg", tekst: "Панорама з рафчиком люксіс (Фємка)" },
          { den: 16, foto: ["foto/16.05.jpg", "foto/16.05.1.jpg", "foto/16.05.2.jpg", "foto/16.05.3.jpg"], tekst: "Ходили в більярд в імпєрії (Ася)" },
          { den: 21, foto: "foto/21.05.mp4", tekst: "Моє ж ти сонечко" },
          { den: 24, foto: "foto/24.05.mp4", tekst: "Правильна відповідь на пропозицію скинути порізану трансуху" }]
      }
    }, { // ЧЕРВЕНЬ
      pidpys: "Місяць зустрічі",
      golosove: "",
      spogady: [
        { den: 2, foto: "foto/02.06.jpg", tekst: "Хвастаюсь сіськами із сином", povne: true },
        { den: 5, foto: ["foto/05.06.mp4", "foto/05.06.1.mp4"], tekst: "учиться молодчинка" },
        { den: 8, foto: "foto/08.06.mp4", tekst: "пошук місця для нової халабуди" },
        { den: 10, foto: "foto/10.06.mp4", tekst: "хоть хтось миється" },
        { den: 16, foto: "foto/16.06.mp4", tekst: "намічається гуляночка" },
        { den: 18, foto: "foto/18.06.mp4", tekst: "Засіксевинилась на троні (Ілюха)" },
        { den: 22, foto: "foto/22.06.jpg", tekst: "поіздівались гади" },
        { den: 24, foto: ["foto/24.06.jpg", "foto/24.06.1.jpg"], tekst: "можна сказати перша зустріч, з якої все почалось", povne: true },
        { den: 26, foto: "foto/26.06.mp4", tekst: "Синок в ЗНР , гуляночка" },
        { den: 28, foto: ["foto/28.06.jpg", "foto/28.06.1.jpg", "foto/28.06.2.jpg", "foto/28.06.3.jpg", "foto/28.06.4.jpg", "foto/28.06.5.jpg", "foto/28.06.6.jpg", "foto/28.06.mp4"], tekst: "Більш глобальна гуляночка , перші кружочки мені" }
      ]
    },
    { // ЛИПЕНЬ
      pidpys: "Місяць Майнкрафтіка і гулянок",
      golosove: "",
      spogady: [
        { den: 7, foto: ["foto/07.07.jpg", "foto/07.07.mp4"], tekst: "Смотрели сначала циганскую свадьбу, потом выпускной нашей школы до войны (Ася)" },
        { den: 16, foto: "foto/16.07.jpg", tekst: "перший дзвінок на кучу годин" },
        { den: 23, foto: "foto/23.07.jpg", tekst: "скрінчики з майна", povne: true },
        { den: 25, foto: "foto/25.07.mp4", tekst: "потужний стриптиз тільки для тебе" },
        { den: 29, foto: "foto/29.07.mp4", tekst: "отганяння нової сусідки" },
        { den: 31, foto: ["foto/31.07.jpg", "foto/31.07.1.mp4", "foto/31.07.2.mp4"], tekst: "Легендарне святкування мого ДН" }
      ]
    },
    { // СЕРПЕНЬ
      pidpys: "Все ще місяць майнкрафта і вже прогулянки разом",
      golosove: "",
      spogady: [
        { den: 2, foto: "foto/02.08.mp4", tekst: "грусне харашо" },
        { den: 4, foto: "foto/04.08.mp4", tekst: "опенінг прікольчиков" },
        { den: 12, foto: "foto/12.08.mp4", tekst: "люта дискотека" },
        { den: 16, foto: "foto/16.08.mp4", tekst: "ля какая красівая" },
        { den: 27, foto: "foto/27.08.1.jpg", tekst: "Гуляночка" }
      ]
    },
    { // ВЕРЕСЕНЬ
      pidpys: "Очінь хароший місяць",
      golosove: "",
      spogady: [
        { den: 3, foto: ["foto/03.09.JPG", "foto/03.09.1.JPG", "foto/03.09.2.JPG"], tekst: "походік в більярд", povne: true },
        { den: 9, foto: "foto/09.09.mp4", tekst: "легендарний кружок з максом" },
        { den: 11, foto: "foto/11.09.jpg", tekst: "фоточка ,яка досі на обоях" },
        { den: 21, foto: ["foto/21.09.jpg", "foto/21.09.1.jpg", "foto/21.09.2.jpg", "foto/21.09.3.jpg"], tekst: "фотошки на телефон Асі у Андрєя дома" },
        { den: 22, foto: ["foto/22.09.jpg", "foto/22.09.1.jpg", "foto/22.09.2.jpg", "foto/22.09.3.jpg", "foto/22.09.4.jpg"], tekst: "опять фотошки на телефон Асі з гуляночки" },
        { den: 29, foto: ["foto/29.09.jpg", "foto/29.09.1.jpg"], tekst: "Ми уже зустрічааааємся , фоточки в тікі ток" }
      ]
    },
    { // ЖОВТЕНЬ
      pidpys: "Перший місяць разом",
      golosove: "",
      spogady: [
        { den: 4, foto: ["foto/04.10.jpg", "foto/04.10.1.jpg"], tekst: "перші созвончики по відео" }, // 04.10.2.jpg — та сама фотка, що й 04.10.jpg
        { den: 7, foto: ["foto/07.10.jpg", "foto/07.10.1.jpg", "foto/07.10.2.jpg"], tekst: "ля яка гарнаа" },
        { den: 15, foto: ["foto/15.10.jpg", "foto/15.10.1.jpg", "foto/15.10.2.jpg"], tekst: "фоточки в траліку" },
        { den: 17, foto: ["foto/17.10.jpg", "foto/17.10.1.jpg"], tekst: "потужна шапка Насті" },
        { den: 19, foto: ["foto/19.10.jpg", "foto/19.10.1.jpg", "foto/19.10.2.jpg"], tekst: "Приїхав Ілюха , ми на кроваткі Насті" },
        { den: 20, foto: ["foto/20.10.jpg", "foto/20.10.1.jpg", "foto/20.10.2.jpg", "foto/20.10.3.jpg", "foto/20.10.4.jpg", "foto/20.10.5.jpg"], tekst: "Мене накрасили , ми красівінькі" },
        { den: 22, foto: ["foto/22.10.jpg", "foto/22.10.1.jpg"], tekst: "трошки іздіваюсь" },
        { den: 23, foto: ["foto/23.10.jpg", "foto/23.10.1.jpg"], tekst: "потужна кружка" },
        { den: 27, foto: ["foto/27.10.jpg", "foto/27.10.1.jpg"], tekst: "перший созвон з марусічкой" }
      ]
    },
    { // ЛИСТОПАД
      pidpys: "Другий місяць разом",
      golosove: "",
      spogady: [
        { den: 7, foto: ["foto/07.11.jpg", "foto/07.11.1.jpg", "foto/07.11.2.jpg"], tekst: "фоточкі в моїй шапці" },
        { den: 13, foto: ["foto/13.11.jpg", "foto/13.11.1.jpg", "foto/13.11.2.jpg", "foto/13.11.3.jpg", "foto/13.11.4.jpg"], tekst: "був тумман , получились гарнюні фотки" },
        { den: 19, foto: ["foto/19.11.jpg", "foto/19.11.1.jpg"], tekst: "після хакатончика" },
        { den: 22, foto: ["foto/22.11.jpg", "foto/22.11.1.jpg", "foto/22.11.2.jpg", "foto/22.11.4.mp4"], tekst: "прогулочка в кофейню , потужний лоточок" },
        { den: 23, foto: ["foto/23.11.jpg", "foto/23.11.1.jpg"], tekst: "рандом фотошкі" },
        { den: 28, foto: ["foto/28.11.jpg", "foto/28.11.1.jpg", "foto/28.11.2.jpg"], tekst: "созвончік" }
      ]
    },
    { // ГРУДЕНЬ
      pidpys: "Третій місяць разом",
      golosove: "",
      spogady: [
        { den: 12, foto: ["foto/12.12.jpg", "foto/12.12.1.jpg", "foto/12.12.2.jpg", "foto/12.12.3.jpg"], tekst: "посідєлкі у діда(ой, парубка)" },
        { den: 16, foto: ["foto/16.12.jpg", "foto/16.12.1.jpg", "foto/16.12.2.jpg", "foto/16.12.3.jpg"], tekst: "красівінька яка" },
        { den: 17, foto: ["foto/17.12.jpg", "foto/17.12.1.jpg", "foto/17.12.2.jpg", "foto/17.12.3.jpg"], tekst: "поход в Бетч" },
        { den: 22, foto: "foto/22.12.jpg", tekst: "опять лінимось", povne: true },
        { den: 24, foto: "foto/24.12.jpg", tekst: "яке ж довольне " },
      ]
    }
  ]
};
