import type { Locale } from "./locales";
import type { SeoTopicCopy } from "./seo-topic-types";

export const coverFlowTopicByLocale: Record<Locale, SeoTopicCopy> = {
  en: {
    slug: "cover-flow",
    navLabel: "Cover Flow",
    cardSummary: "Bring classic iPod Cover Flow album browsing back to iPhone for Apple Music, Spotify, and local files.",
    eyebrow: "Classic Cover Flow on iPhone",
    meta: {
      title: "Cover Flow Music Player for iPhone (iPod Classic Style) — MusicPod",
      description: "Bring classic Cover Flow back to iPhone. Swipe or turn the click wheel through album covers, flip to view tracks, and play Apple Music, Spotify, or offline local files.",
      social: "Browse your albums with classic Cover Flow and an iPod click wheel on iPhone.",
    },
    h1: "Bring classic iPod Cover Flow back to iPhone",
    intro: "Miss flipping through album artwork in Cover Flow? MusicPod brings Cover Flow back to iPhone on iOS 17 and later — browse albums by swiping covers or turning the click wheel, flip an album over to view its track list, and listen from Apple Music, Spotify, or local files.",
    comparison: {
      id: "cover-flow-highlights",
      title: "What you can do with Cover Flow in MusicPod",
      intro: "Cover Flow works alongside the classic click wheel, full-screen Now Playing waveform, and customizable player finishes.",
      headers: ["Feature", "How it works", "Availability"],
      rows: [
        ["Cover Flow browsing", "Swipe across album art or rotate the click wheel to step through covers smoothly.", "Works with Albums in MusicPod on iOS 17 or later."],
        ["Album flip & track list", "Open the centered album to inspect every track and start playback immediately.", "Available for Apple Music, Spotify, and imported local albums."],
        ["Custom player look", "Pair Cover Flow with white, green, or custom finishes, icons, and personal photo backgrounds.", "Preferences stay stored locally on your iPhone."],
      ],
    },
    sections: [
      {
        id: "enable-cover-flow",
        title: "How to turn on Cover Flow on iPhone",
        paragraphs: [
          "Enabling Cover Flow inside MusicPod takes just a few seconds from the Albums view.",
        ],
        steps: [
          "Open MusicPod and select Albums from the home menu.",
          "Hold the center OK button on the click wheel to open the display options, then choose Cover Flow.",
          "Swipe through the album covers or slide your finger around the click wheel to pick an album.",
          "Open the selected album to see its track list, then choose a song to play.",
        ],
        scene: "cover-flow",
      },
      {
        id: "customize-player",
        title: "Match Cover Flow with your own iPod style",
        paragraphs: [
          "Beyond Cover Flow, MusicPod lets you personalize the case color, click wheel finish, icons, and background — including using your own photo behind the player.",
          "When a song plays, switch into full-screen Now Playing artwork with an animated playback waveform.",
        ],
        scene: "theme",
      },
      {
        id: "works-with-your-library",
        title: "Works with Apple Music, Spotify, and offline albums",
        paragraphs: [
          "Whether your albums live in Apple Music, Spotify Premium, or offline FLAC and MP3 folders imported from the Files app, MusicPod gives them all the same tactile Cover Flow shelf.",
        ],
        items: [
          "No MusicPod account required and no ads.",
          "Runs natively on iPhone with iOS 17 or later.",
          "Free to download from the App Store, with optional in-app purchases.",
        ],
      },
    ],
    faqTitle: "Cover Flow FAQ",
    faqs: [
      {
        question: "How can I get Cover Flow on iPhone today?",
        answer: "Download MusicPod from the App Store on iOS 17 or later, open Albums, hold the center OK button to open display options, and choose Cover Flow.",
      },
      {
        question: "Does Cover Flow work with Apple Music and local files?",
        answer: "Yes. MusicPod supports Apple Music libraries, Spotify Premium saved albums, and offline local audio imported from the iPhone Files app.",
      },
      {
        question: "Can I control Cover Flow with the click wheel?",
        answer: "Yes. You can either swipe the album covers directly or turn the click wheel to move between albums, then open the album to pick a track.",
      },
    ],
    mentions: ["Cover Flow", "iPod Classic", "Click Wheel", "Apple Music", "Spotify", "iPhone"],
  },
  "zh-cn": {
    slug: "cover-flow",
    navLabel: "Cover Flow 封面浏览",
    cardSummary: "在 iPhone 上重现经典 iPod Cover Flow，滑动或转动转盘翻阅专辑封面并查看曲目。",
    eyebrow: "iPhone 经典 Cover Flow 专辑浏览",
    meta: {
      title: "iPhone 经典 Cover Flow 音乐播放器（复古 iPod 风格）— MusicPod",
      description: "在 iPhone 上找回经典的 iPod Cover Flow 专辑封面浏览体验。滑动或转动转盘挑选专辑、翻面查看曲目，支持 Apple Music、Spotify 与本地无损音乐。",
      social: "在 iPhone 上用经典 Cover Flow 与点按式转盘翻阅每一张专辑。",
    },
    h1: "在 iPhone 上重现经典 iPod Cover Flow",
    intro: "怀念像翻唱片一样滑动专辑封面的 Cover Flow 吗？MusicPod 将经典 Cover Flow 带回运行 iOS 17 及以上系统的 iPhone：滑动封面或转动转盘浏览专辑，翻面查看曲目列表，支持 Apple Music、Spotify 与本地音频。",
    comparison: {
      id: "cover-flow-highlights",
      title: "MusicPod 中的 Cover Flow 体验",
      intro: "Cover Flow 与点按式转盘、全屏波形播放及外观自定义自然衔接。",
      headers: ["功能", "体验方式", "支持范围"],
      rows: [
        ["Cover Flow 翻阅", "直接滑动专辑封面，或沿点按式转盘滑动逐张浏览。", "适用于运行 iOS 17 及以上系统的 iPhone。"],
        ["查看专辑曲目", "打开中间选中的专辑即可查看完整曲目列表并立即点播。", "支持 Apple Music、Spotify 与导入的本地音乐专辑。"],
        ["外观自定义", "自由搭配白色、绿色等机身与转盘配色、图标或个人照片背景。", "所有外观偏好均保存在本机。"],
      ],
    },
    sections: [
      {
        id: "enable-cover-flow",
        title: "如何在 iPhone 上开启 Cover Flow",
        paragraphs: [
          "在 MusicPod 的「专辑」页面中，只需长按转盘中央按钮即可随时切换为 Cover Flow 视图。",
        ],
        steps: [
          "打开 MusicPod，在主菜单中进入「专辑」。",
          "长按转盘中央的 OK 按钮打开显示选项，并选择 Cover Flow。",
          "左右滑动专辑封面，或转动点按式转盘挑选想听的专辑。",
          "打开所选专辑查看曲目列表，选择歌曲即可开始播放。",
        ],
        scene: "cover-flow",
      },
      {
        id: "customize-player",
        title: "搭配你喜欢的 iPod 机身配色与背景",
        paragraphs: [
          "除了 Cover Flow，你还可以自定义机身与转盘颜色、更换应用图标，或将自己的照片设为播放器背景。",
          "进入播放界面后，还能欣赏全屏专辑封面与实时动态播放波形。",
        ],
        scene: "theme",
      },
      {
        id: "works-with-your-library",
        title: "兼容 Apple Music、Spotify 与本地离线专辑",
        paragraphs: [
          "无论你的专辑来自 Apple Music、Spotify 收藏，还是从「文件」App 导入的本地 FLAC / MP3 文件夹，都能用同样的 Cover Flow 仪式感来浏览。",
        ],
        items: [
          "无需注册 MusicPod 账号，无广告、无第三方追踪。",
          "原生支持 iOS 17 及以上版本 iPhone。",
          "可从 App Store 免费下载，提供可选内购。",
        ],
      },
    ],
    faqTitle: "Cover Flow 常见问题",
    faqs: [
      {
        question: "现在还能在 iPhone 上用 Cover Flow 听歌吗？",
        answer: "可以。在 iOS 17 及以上的 iPhone 上下载 MusicPod，进入「专辑」后长按中央 OK 按钮，在显示选项中切换为 Cover Flow 即可。",
      },
      {
        question: "Cover Flow 支持 Apple Music 和本地音乐吗？",
        answer: "支持。MusicPod 可同时用于 Apple Music 资料库、Spotify Premium 收藏专辑以及从「文件」App 导入的本地音乐。",
      },
      {
        question: "可以用转盘控制 Cover Flow 切换专辑吗？",
        answer: "可以。你既可以直接手指滑动专辑封面，也可以沿点按式转盘滑动切换专辑。",
      },
    ],
    mentions: ["Cover Flow", "iPod Classic", "Apple Music", "Spotify", "iPhone"],
  },
  "zh-tw": {
    slug: "cover-flow",
    navLabel: "Cover Flow 瀏覽",
    cardSummary: "在 iPhone 重現經典 iPod Cover Flow，滑動或轉動轉盤翻閱專輯封面與曲目。",
    eyebrow: "iPhone 經典 Cover Flow 專輯瀏覽",
    meta: {
      title: "iPhone 經典 Cover Flow 音樂播放器（復古 iPod 風格）— MusicPod",
      description: "在 iPhone 上重拾經典的 iPod Cover Flow 專輯封面瀏覽體驗。滑動或轉動轉盤挑選專輯、查看曲目，支援 Apple Music、Spotify 與本機離線音樂。",
      social: "在 iPhone 用經典 Cover Flow 與點按式轉盤翻閱每一張專輯。",
    },
    h1: "在 iPhone 上重現經典 iPod Cover Flow",
    intro: "懷念像翻閱黑膠一樣滑動專輯封面的 Cover Flow 嗎？MusicPod 將經典 Cover Flow 帶回 iOS 17 以上版本的 iPhone，支援滑動封面或轉動轉盤瀏覽專輯，並相容 Apple Music、Spotify 與本機音訊。",
    comparison: {
      id: "cover-flow-highlights",
      title: "MusicPod 中的 Cover Flow 特色",
      intro: "Cover Flow 與點按式轉盤、全螢幕動態波形及個人化外觀完美融合。",
      headers: ["功能", "體驗方式", "支援範圍"],
      rows: [
        ["Cover Flow 瀏覽", "左右滑動專輯封面，或轉動點按式轉盤逐張挑選。", "適用於執行 iOS 17 以上版本的 iPhone。"],
        ["專輯曲目檢視", "打開選取的專輯即可瀏覽曲目並立即播放。", "支援 Apple Music、Spotify 與匯入的本機專輯。"],
        ["播放器外觀", "自訂機身與轉盤配色、圖示，也能套用個人照片作為背景。", "所有偏好設定皆保存在本機。"],
      ],
    },
    sections: [
      {
        id: "enable-cover-flow",
        title: "如何在 iPhone 上開啟 Cover Flow",
        paragraphs: [
          "在 MusicPod 的「專輯」頁面中，長按轉盤中央按鈕即可切換顯示方式。",
        ],
        steps: [
          "打開 MusicPod，於主選單進入「專輯」。",
          "長按轉盤中央 OK 按鈕開啟顯示選項，選擇 Cover Flow。",
          "滑動專輯封面或轉動轉盤挑選想要的專輯。",
          "打開所選專輯查看曲目清單，選擇歌曲即可播放。",
        ],
        scene: "cover-flow",
      },
      {
        id: "customize-player",
        title: "搭配你喜愛的 iPod 機身配色與背景",
        paragraphs: [
          "除了 Cover Flow，你也能自由更換機身和轉盤配色、圖示，甚至以自己的照片作為背景，並在播放時欣賞全螢幕封面與動態波形。",
        ],
        scene: "theme",
      },
      {
        id: "works-with-your-library",
        title: "相容 Apple Music、Spotify 與本機離線專輯",
        paragraphs: [
          "無論曲庫來自 Apple Music、Spotify Premium 或從「檔案」App 匯入的本機 FLAC / MP3 資料夾，都能在 Cover Flow 中一覽無遺。",
        ],
        items: [
          "免註冊 MusicPod 帳號，無廣告、無第三方追蹤。",
          "原生支援 iOS 17 及以上版本 iPhone。",
          "可於 App Store 免費下載，提供 App 內選購項目。",
        ],
      },
    ],
    faqTitle: "Cover Flow 常見問題",
    faqs: [
      {
        question: "如何在 iPhone 上重新使用 Cover Flow？",
        answer: "在 iOS 17 以上的 iPhone 下載 MusicPod，進入「專輯」後長按中央 OK 按鈕並於顯示選項選擇 Cover Flow。",
      },
      {
        question: "Cover Flow 支援 Apple Music 與本機音樂嗎？",
        answer: "支援，Apple Music 資料庫、Spotify Premium 收藏專輯與本機匯入音樂皆可使用。",
      },
      {
        question: "可以用轉盤操作 Cover Flow 嗎？",
        answer: "可以。直接滑動封面或轉動點按式轉盤都能順暢切換專輯。",
      },
    ],
    mentions: ["Cover Flow", "iPod Classic", "Apple Music", "Spotify", "iPhone"],
  },
  ja: {
    slug: "cover-flow",
    navLabel: "Cover Flow",
    cardSummary: "懐かしい iPod の Cover Flow を iPhone で再現。Apple Music・Spotify・ローカルアルバムに対応。",
    eyebrow: "iPhone で楽しむクラシック Cover Flow",
    meta: {
      title: "iPhone 向け Cover Flow 音楽プレーヤー（iPod 風）— MusicPod",
      description: "懐かしい iPod の Cover Flow を iPhone で。アルバムジャケットをスワイプまたはクリックホイールでめくり、Apple Music・Spotify・ローカル音楽を再生。",
      social: "iPhone で懐かしい Cover Flow とクリックホイールによるアルバム体験を。",
    },
    h1: "懐かしい iPod の Cover Flow を iPhone で",
    intro: "アルバムジャケットを並べてめくる Cover Flow をもう一度 iPhone で。MusicPod なら iOS 17 以降の iPhone で、スワイプやクリックホイール操作による Cover Flow を Apple Music・Spotify・ローカル音楽で使えます。",
    comparison: {
      id: "cover-flow-highlights",
      title: "MusicPod の Cover Flow でできること",
      intro: "クリックホイール、フルスクリーン波形表示、外観カスタマイズと組み合わせて楽しめます。",
      headers: ["機能", "操作・体験", "対応範囲"],
      rows: [
        ["Cover Flow 閲覧", "ジャケットをスワイプするか、クリックホイールを回してアルバムを切り替え。", "iOS 17 以降の iPhone で利用可能。"],
        ["曲一覧の表示", "選んだアルバムを開くと収録曲を確認してすぐ再生可能。", "Apple Music・Spotify・ローカル読み込みアルバムに対応。"],
        ["外観カスタマイズ", "ホワイトやグリーンなどの本体・ホイール色、アイコン、写真背景を設定可能。", "設定はすべて iPhone 内に保存。"],
      ],
    },
    sections: [
      {
        id: "enable-cover-flow",
        title: "iPhone で Cover Flow をオンにする手順",
        paragraphs: [
          "MusicPod の「アルバム」画面から数秒で Cover Flow 表示に切り替えられます。",
        ],
        steps: [
          "MusicPod を開き、メニューから「アルバム」を選びます。",
          "中央の OK ボタンを長押しして表示設定を開き、Cover Flow を選びます。",
          "ジャケットをスワイプするか、ホイールを回して聴きたいアルバムを選びます。",
          "アルバムを開いて曲一覧を表示し、曲を選んで再生します。",
        ],
        scene: "cover-flow",
      },
      {
        id: "customize-player",
        title: "好みの iPod デザインにカスタマイズ",
        paragraphs: [
          "本体とホイールのカラーやアイコン変更に加え、お気に入りの写真を背景に設定することも可能。再生中はフルスクリーンジャケットと動く波形を表示します。",
        ],
        scene: "theme",
      },
      {
        id: "works-with-your-library",
        title: "Apple Music・Spotify・オフライン音楽に対応",
        paragraphs: [
          "Apple Music ライブラリ、Spotify Premium の保存アルバム、ファイルアプリから読み込んだ FLAC / MP3 アルバムをすべて Cover Flow で眺められます。",
        ],
        items: [
          "MusicPod アカウント不要、広告なし、第三者トラッキングなし。",
          "iOS 17 以降の iPhone 向けにネイティブ設計。",
          "App Store から無料ダウンロード、一部アプリ内課金あり。",
        ],
      },
    ],
    faqTitle: "Cover Flow に関するよくある質問",
    faqs: [
      {
        question: "今の iPhone で Cover Flow を使うにはどうすればいいですか？",
        answer: "iOS 17 以降の iPhone に MusicPod をインストールし、「アルバム」画面で中央の OK ボタンを長押しして表示設定から Cover Flow を選びます。",
      },
      {
        question: "Apple Music やローカル音楽でも Cover Flow が使えますか？",
        answer: "はい。Apple Music、Spotify Premium、ローカル音楽のアルバムすべてで利用できます。",
      },
      {
        question: "クリックホイールでも Cover Flow を操作できますか？",
        answer: "はい。画面のスワイプとクリックホイール回転の両方でアルバムを切り替えられます。",
      },
    ],
    mentions: ["Cover Flow", "iPod Classic", "Apple Music", "Spotify", "iPhone"],
  },
  ko: {
    slug: "cover-flow",
    navLabel: "Cover Flow",
    cardSummary: "iPhone에서 클래식 iPod Cover Flow로 Apple Music, Spotify, 로컬 앨범 커버를 넘겨보세요.",
    eyebrow: "iPhone용 클래식 Cover Flow",
    meta: {
      title: "iPhone Cover Flow 음악 플레이어 (iPod 클래식 스타일) — MusicPod",
      description: "iPhone에 클래식 Cover Flow를 되살리세요. 앨범 커버를 스와이프하거나 클릭 휠로 돌리고 트랙을 확인하며 Apple Music, Spotify, 로컬 음악을 재생하세요.",
      social: "iPhone에서 클래식 Cover Flow와 클릭 휠로 앨범을 탐색하세요.",
    },
    h1: "클래식 iPod Cover Flow를 다시 iPhone으로",
    intro: "앨범 커버를 넘기던 Cover Flow가 그리우셨나요? MusicPod는 iOS 17 이상 iPhone에서 스와이프나 클릭 휠 회전으로 앨범을 넘기고 트랙 목록을 확인하는 Cover Flow를 Apple Music, Spotify, 로컬 음악 모두에서 제공합니다.",
    comparison: {
      id: "cover-flow-highlights",
      title: "MusicPod Cover Flow의 핵심 기능",
      intro: "클릭 휠, 전체 화면 재생 파형, 맞춤형 플레이어 디자인과 자연스럽게 어우러집니다.",
      headers: ["기능", "사용 방식", "지원 범위"],
      rows: [
        ["Cover Flow 탐색", "앨범 커버를 스와이프하거나 클릭 휠을 돌려 부드럽게 넘기기.", "iOS 17 이상 iPhone에서 지원."],
        ["트랙 목록 확인", "선택한 앨범을 열어 수록곡을 보고 바로 재생.", "Apple Music, Spotify, 로컬 앨범 모두 지원."],
        ["맞춤형 디자인", "화이트·그린 본체 및 휠 색상, 아이콘, 내 사진 배경 조합.", "모든 설정은 iPhone 기기에 로컬 저장."],
      ],
    },
    sections: [
      {
        id: "enable-cover-flow",
        title: "iPhone에서 Cover Flow 켜는 방법",
        paragraphs: [
          "MusicPod의 앨범 메뉴에서 가운데 버튼만 길게 누르면 바로 Cover Flow로 전환할 수 있습니다.",
        ],
        steps: [
          "MusicPod를 열고 홈 메뉴에서 앨범을 선택합니다.",
          "클릭 휠 가운데 OK 버튼을 길게 눌러 표시 옵션을 연 뒤 Cover Flow를 선택합니다.",
          "앨범 커버를 스와이프하거나 휠을 돌려 원하는 앨범을 고릅니다.",
          "선택한 앨범을 열어 트랙을 확인하고 곡을 눌러 재생합니다.",
        ],
        scene: "cover-flow",
      },
      {
        id: "customize-player",
        title: "나만의 iPod 스타일과 함께 즐기기",
        paragraphs: [
          "본체와 휠 색상, 아이콘을 바꾸거나 내 사진을 배경으로 설정할 수 있으며, 재생 중에는 전체 화면 앨범 아트와 움직이는 파형을 감상할 수 있습니다.",
        ],
        scene: "theme",
      },
      {
        id: "works-with-your-library",
        title: "Apple Music, Spotify, 오프라인 앨범 모두 지원",
        paragraphs: [
          "Apple Music 보관함, Spotify Premium 저장 앨범, 파일 앱에서 가져온 로컬 FLAC · MP3 앨범을 모두 Cover Flow로 탐색하세요.",
        ],
        items: [
          "MusicPod 계정 불필요, 광고 및 타사 추적 없음.",
          "iOS 17 이상 iPhone 네이티브 지원.",
          "App Store 무료 다운로드, 선택적 앱 내 구입 제공.",
        ],
      },
    ],
    faqTitle: "Cover Flow 자주 묻는 질문",
    faqs: [
      {
        question: "지금 iPhone에서 Cover Flow를 쓰려면 어떻게 해야 하나요?",
        answer: "iOS 17 이상 iPhone에서 MusicPod를 다운로드한 뒤 앨범 화면에서 가운데 OK 버튼을 길게 눌러 Cover Flow를 선택하면 됩니다.",
      },
      {
        question: "Apple Music과 로컬 음악에서도 Cover Flow가 작동하나요?",
        answer: "네. Apple Music, Spotify Premium, 그리고 가져온 오프라인 로컬 앨범 모두에서 Cover Flow를 사용할 수 있습니다.",
      },
      {
        question: "클릭 휠로 Cover Flow를 넘길 수 있나요?",
        answer: "네. 커버를 직접 스와이프하거나 클릭 휠을 돌려 앨범을 선택할 수 있습니다.",
      },
    ],
    mentions: ["Cover Flow", "iPod Classic", "Apple Music", "Spotify", "iPhone"],
  },
  es: {
    slug: "cover-flow",
    navLabel: "Cover Flow",
    cardSummary: "Recupera el clásico Cover Flow del iPod en tu iPhone para Apple Music, Spotify y álbumes locales.",
    eyebrow: "Cover Flow clásico en iPhone",
    meta: {
      title: "Reproductor con Cover Flow para iPhone (estilo iPod Classic) — MusicPod",
      description: "Recupera el clásico Cover Flow en tu iPhone. Desliza portadas o gira la rueda de clic, abre el álbum para ver sus pistas y escucha Apple Music, Spotify o archivos locales.",
      social: "Explora tus álbumes con el clásico Cover Flow y la rueda de clic en iPhone.",
    },
    h1: "Recupera el clásico Cover Flow del iPod en tu iPhone",
    intro: "¿Echas de menos recorrer tus discos con Cover Flow? MusicPod devuelve Cover Flow al iPhone con iOS 17 o posterior: desliza portadas o gira la rueda de clic, abre cualquier álbum para ver sus canciones y escucha desde Apple Music, Spotify o música local.",
    comparison: {
      id: "cover-flow-highlights",
      title: "Qué ofrece Cover Flow en MusicPod",
      intro: "Cover Flow se combina con la rueda de clic, la portada a pantalla completa con onda animada y acabados personalizables.",
      headers: ["Función", "Cómo funciona", "Disponibilidad"],
      rows: [
        ["Navegación Cover Flow", "Desliza las portadas o gira la rueda de clic para recorrer tus álbumes.", "Disponible en iPhone con iOS 17 o posterior."],
        ["Lista de pistas", "Abre el álbum seleccionado para ver todas sus canciones y reproducir al instante.", "Compatible con Apple Music, Spotify y álbumes locales."],
        ["Diseño personalizable", "Combina Cover Flow con colores de carcasa y rueda, iconos o tu propia foto de fondo.", "Tus preferencias se guardan localmente en el iPhone."],
      ],
    },
    sections: [
      {
        id: "enable-cover-flow",
        title: "Cómo activar Cover Flow en iPhone",
        paragraphs: [
          "Activar Cover Flow en MusicPod solo lleva unos segundos desde la vista de Álbumes.",
        ],
        steps: [
          "Abre MusicPod y entra en Álbumes desde el menú principal.",
          "Mantén pulsado el botón central OK de la rueda para abrir las opciones de visualización y elige Cover Flow.",
          "Desliza las portadas o gira la rueda de clic para elegir un álbum.",
          "Abre el álbum seleccionado para ver las pistas y toca una canción para reproducirla.",
        ],
        scene: "cover-flow",
      },
      {
        id: "customize-player",
        title: "Combina Cover Flow con tu propio estilo iPod",
        paragraphs: [
          "Personaliza los colores de la carcasa y la rueda, cambia los iconos o usa una foto como fondo, y disfruta de la portada a pantalla completa con onda animada al reproducir.",
        ],
        scene: "theme",
      },
      {
        id: "works-with-your-library",
        title: "Compatible con Apple Music, Spotify y álbumes sin conexión",
        paragraphs: [
          "Tanto si tus discos están en Apple Music, Spotify Premium o carpetas locales de FLAC y MP3, todos se muestran en el mismo estante visual de Cover Flow.",
        ],
        items: [
          "Sin cuenta de MusicPod, sin anuncios y sin seguimiento de terceros.",
          "Diseñado de forma nativa para iPhone con iOS 17 o posterior.",
          "Descarga gratuita en la App Store con compras opcionales.",
        ],
      },
    ],
    faqTitle: "Preguntas sobre Cover Flow",
    faqs: [
      {
        question: "¿Cómo puedo tener Cover Flow en mi iPhone hoy?",
        answer: "Descarga MusicPod en la App Store (iOS 17 o posterior), abre Álbumes, mantén pulsado el botón central OK y elige Cover Flow en las opciones de visualización.",
      },
      {
        question: "¿Cover Flow funciona con Apple Music y música local?",
        answer: "Sí. Funciona con tu biblioteca de Apple Music, álbumes guardados de Spotify Premium y archivos locales importados desde Archivos.",
      },
      {
        question: "¿Puedo controlar Cover Flow con la rueda de clic?",
        answer: "Sí. Puedes deslizar las portadas directamente o girar la rueda de clic para cambiar de álbum.",
      },
    ],
    mentions: ["Cover Flow", "iPod Classic", "Apple Music", "Spotify", "iPhone"],
  },
  fr: {
    slug: "cover-flow",
    navLabel: "Cover Flow",
    cardSummary: "Retrouvez le célèbre Cover Flow de l’iPod sur iPhone pour Apple Music, Spotify et vos albums locaux.",
    eyebrow: "Le Cover Flow classique sur iPhone",
    meta: {
      title: "Lecteur Cover Flow pour iPhone (façon iPod Classic) — MusicPod",
      description: "Retrouvez Cover Flow sur iPhone. Balayez les pochettes ou tournez la molette, affichez les pistes et écoutez Apple Music, Spotify ou vos fichiers locaux.",
      social: "Parcourez vos albums avec le célèbre Cover Flow et la molette de l’iPod sur iPhone.",
    },
    h1: "Retrouvez le célèbre Cover Flow de l’iPod sur iPhone",
    intro: "Vous regrettez de feuilleter vos pochettes d’albums dans Cover Flow ? MusicPod ramène Cover Flow sur iPhone sous iOS 17 ou version ultérieure : balayez les pochettes ou tournez la molette, ouvrez un album pour voir ses pistes et écoutez Apple Music, Spotify ou vos fichiers locaux.",
    comparison: {
      id: "cover-flow-highlights",
      title: "Ce que propose Cover Flow dans MusicPod",
      intro: "Cover Flow s’intègre avec la molette cliquable, la lecture plein écran avec forme d’onde et les thèmes personnalisés.",
      headers: ["Fonctionnalité", "Fonctionnement", "Compatibilité"],
      rows: [
        ["Navigation Cover Flow", "Balayez les pochettes ou faites tourner la molette pour passer d’un album à l’autre.", "Disponible sur iPhone sous iOS 17 ou version ultérieure."],
        ["Liste des pistes", "Ouvrez l’album sélectionné pour consulter les titres et lancer la lecture.", "Compatible Apple Music, Spotify et albums locaux importés."],
        ["Apparence sur mesure", "Personnalisez le boîtier, la molette, les icônes ou utilisez une photo en fond.", "Vos réglages restent enregistrés sur votre iPhone."],
      ],
    },
    sections: [
      {
        id: "enable-cover-flow",
        title: "Activer Cover Flow sur iPhone",
        paragraphs: [
          "Passez en mode Cover Flow en quelques secondes depuis l’onglet Albums de MusicPod.",
        ],
        steps: [
          "Ouvrez MusicPod et sélectionnez Albums dans le menu d’accueil.",
          "Maintenez le bouton central OK de la molette pour ouvrir les options d’affichage, puis choisissez Cover Flow.",
          "Balayez les pochettes ou tournez la molette pour sélectionner un album.",
          "Ouvrez l’album pour voir la liste des pistes et choisissez un morceau.",
        ],
        scene: "cover-flow",
      },
      {
        id: "customize-player",
        title: "Associez Cover Flow à votre style d’iPod",
        paragraphs: [
          "Choisissez la couleur du boîtier et de la molette, modifiez les icônes ou placez votre propre photo en arrière-plan, puis profitez de la pochette en plein écran avec forme d’onde animée.",
        ],
        scene: "theme",
      },
      {
        id: "works-with-your-library",
        title: "Compatible Apple Music, Spotify et albums hors ligne",
        paragraphs: [
          "Qu’ils viennent d’Apple Music, de Spotify Premium ou de dossiers FLAC et MP3 importés, tous vos albums profitent du même affichage Cover Flow.",
        ],
        items: [
          "Aucun compte MusicPod, aucune publicité et aucun suivi tiers.",
          "Conçu nativement pour iPhone sous iOS 17 ou version ultérieure.",
          "Téléchargement gratuit sur l’App Store avec achats intégrés facultatifs.",
        ],
      },
    ],
    faqTitle: "FAQ Cover Flow",
    faqs: [
      {
        question: "Comment retrouver Cover Flow sur iPhone aujourd’hui ?",
        answer: "Téléchargez MusicPod sur l’App Store (iOS 17+), ouvrez Albums, maintenez le bouton central OK et sélectionnez Cover Flow dans les options d’affichage.",
      },
      {
        question: "Cover Flow fonctionne-t-il avec Apple Music et mes fichiers locaux ?",
        answer: "Oui, il fonctionne avec Apple Music, les albums Spotify Premium et la musique locale importée depuis l’app Fichiers.",
      },
      {
        question: "Puis-je piloter Cover Flow avec la molette ?",
        answer: "Oui, vous pouvez balayer les pochettes au doigt ou tourner la molette pour choisir un album.",
      },
    ],
    mentions: ["Cover Flow", "iPod Classic", "Apple Music", "Spotify", "iPhone"],
  },
  de: {
    slug: "cover-flow",
    navLabel: "Cover Flow",
    cardSummary: "Hol dir das klassische iPod Cover Flow zurück aufs iPhone — für Apple Music, Spotify und lokale Alben.",
    eyebrow: "Klassisches Cover Flow auf dem iPhone",
    meta: {
      title: "Cover Flow Musikplayer fürs iPhone (iPod Classic Stil) — MusicPod",
      description: "Hol dir das klassische Cover Flow zurück aufs iPhone. Wische durch Albencover oder drehe das Click Wheel — kompatibel mit Apple Music, Spotify und lokalen Dateien.",
      social: "Stöbere wieder mit klassischem Cover Flow und Click Wheel durch deine Alben.",
    },
    h1: "Hol dir das klassische iPod Cover Flow zurück aufs iPhone",
    intro: "Vermisst du das Blättern durch Albencover mit Cover Flow? MusicPod bringt Cover Flow auf jedes iPhone ab iOS 17 zurück: Wische durch Cover oder drehe das Click Wheel, öffne das Album für die Titelliste und höre Apple Music, Spotify oder lokale Dateien.",
    comparison: {
      id: "cover-flow-highlights",
      title: "Was Cover Flow in MusicPod bietet",
      intro: "Cover Flow fügt sich nahtlos in das Click Wheel, die Vollbild-Wellenform und individuelle Gehäusefarben ein.",
      headers: ["Funktion", "So funktioniert es", "Verfügbarkeit"],
      rows: [
        ["Cover Flow Ansicht", "Wische über Albencover oder drehe das Click Wheel zum flüssigen Durchblättern.", "Für iPhones ab iOS 17."],
        ["Titelliste ansehen", "Öffne das gewählte Album, um alle Songs anzuzeigen und direkt zu starten.", "Für Apple Music, Spotify und lokale Alben."],
        ["Eigenes Design", "Kombiniere Cover Flow mit Gehäuse- und Radfarben, Symbolen oder einem eigenen Foto.", "Einstellungen bleiben lokal auf deinem iPhone."],
      ],
    },
    sections: [
      {
        id: "enable-cover-flow",
        title: "So aktivierst du Cover Flow auf dem iPhone",
        paragraphs: [
          "In der Alben-Ansicht von MusicPod wechselst du in wenigen Sekunden zu Cover Flow.",
        ],
        steps: [
          "Öffne MusicPod und wähle Alben im Hauptmenü.",
          "Halte die mittlere OK-Taste auf dem Click Wheel gedrückt und wähle Cover Flow in den Anzeigeoptionen.",
          "Wische durch die Cover oder drehe das Click Wheel, um ein Album auszuwählen.",
          "Öffne das Album für die Titelliste und tippe auf einen Song zum Abspielen.",
        ],
        scene: "cover-flow",
      },
      {
        id: "customize-player",
        title: "Passend zu deinem persönlichen iPod-Look",
        paragraphs: [
          "Wähle Farben für Gehäuse und Click Wheel, ändere die Symbole oder nutze ein eigenes Foto als Hintergrund — inklusive Vollbild-Cover mit animierter Wellenform bei der Wiedergabe.",
        ],
        scene: "theme",
      },
      {
        id: "works-with-your-library",
        title: "Funktioniert mit Apple Music, Spotify und Offline-Alben",
        paragraphs: [
          "Egal ob deine Alben aus Apple Music, Spotify Premium oder importierten FLAC- und MP3-Ordnern stammen — alle lassen sich im klassischen Cover Flow durchblättern.",
        ],
        items: [
          "Kein MusicPod-Konto, keine Werbung und kein Drittanbieter-Tracking.",
          "Nativ entwickelt für iPhone ab iOS 17.",
          "Kostenloser Download im App Store mit optionalen In-App-Käufen.",
        ],
      },
    ],
    faqTitle: "Häufige Fragen zu Cover Flow",
    faqs: [
      {
        question: "Wie bekomme ich Cover Flow wieder auf mein iPhone?",
        answer: "Lade MusicPod aus dem App Store (ab iOS 17), öffne Alben, halte die mittlere OK-Taste gedrückt und wähle Cover Flow in den Anzeigeoptionen.",
      },
      {
        question: "Funktioniert Cover Flow mit Apple Music und lokalen Dateien?",
        answer: "Ja. Cover Flow unterstützt Apple Music, gespeicherte Spotify Premium Alben sowie lokal importierte Musik aus der Dateien-App.",
      },
      {
        question: "Lässt sich Cover Flow mit dem Click Wheel steuern?",
        answer: "Ja. Du kannst Cover direkt wischen oder das Click Wheel drehen, um durch deine Alben zu navigieren.",
      },
    ],
    mentions: ["Cover Flow", "iPod Classic", "Apple Music", "Spotify", "iPhone"],
  },
  "pt-br": {
    slug: "cover-flow",
    navLabel: "Cover Flow",
    cardSummary: "Traga o clássico Cover Flow do iPod de volta ao iPhone para Apple Music, Spotify e álbuns locais.",
    eyebrow: "Cover Flow clássico no iPhone",
    meta: {
      title: "Player com Cover Flow para iPhone (estilo iPod Classic) — MusicPod",
      description: "Traga o clássico Cover Flow de volta ao iPhone. Deslize capas ou gire a click wheel, veja as faixas e ouça Apple Music, Spotify ou arquivos locais.",
      social: "Navegue pelos seus álbuns com o clássico Cover Flow e a click wheel no iPhone.",
    },
    h1: "Traga o clássico Cover Flow do iPod de volta ao iPhone",
    intro: "Sente falta de folhear capas de álbuns no Cover Flow? O MusicPod traz o Cover Flow de volta ao iPhone com iOS 17 ou posterior: deslize pelas capas ou gire a click wheel, abra o álbum para ver as faixas e ouça do Apple Music, Spotify ou arquivos locais.",
    comparison: {
      id: "cover-flow-highlights",
      title: "O que o Cover Flow oferece no MusicPod",
      intro: "O Cover Flow se integra à click wheel, à capa em tela cheia com forma de onda animada e às cores personalizáveis.",
      headers: ["Recurso", "Como funciona", "Disponibilidade"],
      rows: [
        ["Navegação Cover Flow", "Deslize pelas capas ou gire a click wheel para percorrer seus álbuns.", "Disponível no iPhone com iOS 17 ou posterior."],
        ["Lista de faixas", "Abra o álbum escolhido para ver todas as músicas e tocar na hora.", "Compatível com Apple Music, Spotify e álbuns locais."],
        ["Visual personalizado", "Combine cores do corpo e da roda, ícones e até uma foto sua de fundo.", "As preferências ficam salvas localmente no iPhone."],
      ],
    },
    sections: [
      {
        id: "enable-cover-flow",
        title: "Como ativar o Cover Flow no iPhone",
        paragraphs: [
          "Ativar o Cover Flow no MusicPod leva apenas alguns segundos a partir da tela Álbuns.",
        ],
        steps: [
          "Abra o MusicPod e selecione Álbuns no menu inicial.",
          "Segure o botão central OK na click wheel para abrir as opções de exibição e escolha Cover Flow.",
          "Deslize pelas capas ou gire a click wheel para escolher um álbum.",
          "Abra o álbum selecionado para ver as faixas e escolha uma música para tocar.",
        ],
        scene: "cover-flow",
      },
      {
        id: "customize-player",
        title: "Combine o Cover Flow com o seu estilo de iPod",
        paragraphs: [
          "Personalize as cores do corpo e da roda, troque os ícones ou use uma foto sua como fundo — além da tela Reproduzindo com capa cheia e forma de onda animada.",
        ],
        scene: "theme",
      },
      {
        id: "works-with-your-library",
        title: "Compatível com Apple Music, Spotify e álbuns offline",
        paragraphs: [
          "Estejam seus álbuns no Apple Music, no Spotify Premium ou em pastas locais de FLAC e MP3, todos ganham o mesmo visual clássico do Cover Flow.",
        ],
        items: [
          "Sem conta no MusicPod, sem anúncios e sem rastreamento de terceiros.",
          "Feito nativamente para iPhone com iOS 17 ou posterior.",
          "Download gratuito na App Store, com compras opcionais no app.",
        ],
      },
    ],
    faqTitle: "Perguntas sobre o Cover Flow",
    faqs: [
      {
        question: "Como ter o Cover Flow de volta no iPhone?",
        answer: "Baixe o MusicPod na App Store (iOS 17 ou posterior), abra Álbuns, segure o botão central OK e escolha Cover Flow nas opções de exibição.",
      },
      {
        question: "O Cover Flow funciona com Apple Music e músicas locais?",
        answer: "Sim. Ele funciona com a biblioteca do Apple Music, álbuns salvos do Spotify Premium e áudios locais importados do app Arquivos.",
      },
      {
        question: "Posso controlar o Cover Flow usando a click wheel?",
        answer: "Sim. Você pode tanto deslizar as capas na tela quanto girar a click wheel para mudar de álbum.",
      },
    ],
    mentions: ["Cover Flow", "iPod Classic", "Apple Music", "Spotify", "iPhone"],
  },
};
