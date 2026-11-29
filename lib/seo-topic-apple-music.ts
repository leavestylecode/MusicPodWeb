import type { Locale } from "./locales";
import type { SeoTopicCopy } from "./seo-topic-types";

export const appleMusicTopicByLocale: Record<Locale, SeoTopicCopy> = {
  en: {
    slug: "apple-music-ipod",
    navLabel: "Apple Music & Spotify",
    cardSummary: "Play Apple Music libraries and Spotify Premium playlists with a classic iPod click wheel.",
    eyebrow: "Apple Music & Spotify on iPhone",
    meta: {
      title: "Apple Music & Spotify iPod Player for iPhone — MusicPod",
      description: "Play your Apple Music library, synced iTunes tracks, and Spotify Premium playlists on iPhone with a classic iPod click wheel and Cover Flow. Free to download.",
      social: "Turn your iPhone into an iPod-style player for Apple Music and Spotify.",
    },
    h1: "Apple Music & Spotify with an iPod click wheel",
    intro: "MusicPod turns your iPhone into a focused iPod-style music player for your Apple Music library, synced or purchased songs, and Spotify Premium playlists — complete with a tactile click wheel and Cover Flow.",
    comparison: {
      id: "source-comparison",
      title: "Apple Music vs. Spotify vs. Local Music",
      intro: "Choose the source you already listen to, or switch between all three inside MusicPod without creating a MusicPod account.",
      headers: ["Music source", "What plays", "Requirements"],
      rows: [
        ["Apple Music", "Your iPhone Music library, saved albums, playlists, and purchased or synced songs.", "Streaming needs an Apple Music subscription; purchased and synced songs play without one."],
        ["Spotify", "Your saved songs, albums, and playlists controlled through the click wheel.", "Requires the Spotify app installed on iPhone and a Spotify Premium account."],
        ["Local Music", "Offline MP3, FLAC, M4A, AAC, WAV, AIFF, and CAF files with synced LRC lyrics.", "No account or streaming subscription required."],
      ],
    },
    sections: [
      {
        id: "apple-music",
        title: "How to use Apple Music in MusicPod",
        paragraphs: [
          "MusicPod connects directly to your iPhone’s Music library through Apple’s MusicKit framework. You never have to sign in to a separate MusicPod account, and your library stays on your device.",
          "If you have purchased songs or synced tracks in Apple’s Music app, MusicPod plays them even without an active Apple Music streaming subscription.",
        ],
        steps: [
          "Download MusicPod from the App Store on an iPhone running iOS 17 or later.",
          "Open Apple Music inside MusicPod and allow Media & Apple Music access when iOS prompts you.",
          "Turn the click wheel to browse Songs, Albums, Artists, or Playlists, and press the center button to play.",
        ],
        scene: "home",
      },
      {
        id: "spotify",
        title: "How to play Spotify with the click wheel",
        paragraphs: [
          "Want an iPod-style interface for Spotify on iPhone? MusicPod lets you browse and play your saved Spotify songs, albums, and playlists using the same classic wheel and full-screen artwork player.",
          "Spotify playback connects directly through the official Spotify app and requires a Spotify Premium account.",
        ],
        steps: [
          "Make sure the Spotify app is installed on your iPhone and signed in to a Spotify Premium account.",
          "Select Spotify as your music source inside MusicPod and complete the sign-in prompt.",
          "Scroll your saved tracks, albums, and playlists with the click wheel and control playback from the wheel buttons.",
        ],
        scene: "immersive",
      },
      {
        id: "why-musicpod",
        title: "Built for distraction-free listening",
        paragraphs: [
          "Modern streaming apps are crowded with podcasts, algorithmic banners, and feeds. MusicPod strips the screen back to your albums, your playlists, a responsive click wheel, Cover Flow, and full-screen Now Playing artwork.",
        ],
        items: [
          "No MusicPod account, no ads, and no third-party tracking SDKs.",
          "Customizable case and wheel colors, app icons, and optional personal photo backgrounds.",
          "Switch seamlessly between Apple Music, Spotify, and imported offline local files.",
        ],
      },
    ],
    faqTitle: "Apple Music & Spotify FAQ",
    faqs: [
      {
        question: "Can I use MusicPod with Apple Music on iPhone?",
        answer: "Yes. After granting iOS Media & Apple Music permission, MusicPod plays songs, albums, and playlists from your iPhone Music library using the classic click wheel and Cover Flow.",
      },
      {
        question: "Do I need an Apple Music subscription to play songs in my iPhone Music library?",
        answer: "Streaming Apple Music catalog tracks requires an active subscription, while purchased songs and playable tracks synced to your iPhone play without an Apple Music subscription.",
      },
      {
        question: "Does MusicPod work with Spotify on iPhone?",
        answer: "Yes. Select Spotify as your music source inside MusicPod to browse and play saved songs, albums, and playlists. Playback requires the Spotify app and Spotify Premium.",
      },
    ],
    mentions: ["Apple Music", "Spotify", "iPod", "Click Wheel", "Cover Flow", "MusicKit", "iPhone"],
  },
  "zh-cn": {
    slug: "apple-music-ipod",
    navLabel: "Apple Music 与 Spotify",
    cardSummary: "在 iPhone 上用经典 iPod 转盘和 Cover Flow 播放 Apple Music 资料库与 Spotify 歌单。",
    eyebrow: "Apple Music 与 Spotify 复古播放器",
    meta: {
      title: "iPhone 用 iPod 转盘听 Apple Music 与 Spotify — MusicPod",
      description: "在 iPhone 上用经典 iPod 点按式转盘和 Cover Flow 播放 Apple Music 资料库、已同步歌曲与 Spotify 收藏歌单。无需注册账号，免费下载体验。",
      social: "用经典的 iPod 转盘与 Cover Flow 聆听 Apple Music 和 Spotify。",
    },
    h1: "用 iPod 经典转盘听 Apple Music 与 Spotify",
    intro: "MusicPod 把 iPhone 变成一台纯粹的复古 iPod 音乐播放器，支持直接播放 iPhone 里的 Apple Music 资料库、已购与同步曲目，以及 Spotify Premium 收藏歌单，同时保留点按式转盘与 Cover Flow 体验。",
    comparison: {
      id: "source-comparison",
      title: "Apple Music、Spotify 与本地音乐对比",
      intro: "你可以只用自己习惯的音乐来源，也可以在 MusicPod 内随时切换，全程无需注册 MusicPod 账号。",
      headers: ["音乐来源", "可播放内容", "使用条件"],
      rows: [
        ["Apple Music", "iPhone「音乐」资料库中的歌曲、专辑、歌单，以及已购或同步曲目。", "在线串流需订阅 Apple Music；已购和同步的可播放歌曲无需订阅。"],
        ["Spotify", "使用转盘浏览并播放已收藏的歌曲、专辑与歌单。", "需在 iPhone 上安装 Spotify App，并登录 Spotify Premium 账号。"],
        ["本地音乐", "从「文件」App 导入的 MP3、FLAC、WAV、M4A 等离线音频与 LRC 歌词。", "无需任何账号或音乐订阅，完全离线播放。"],
      ],
    },
    sections: [
      {
        id: "apple-music",
        title: "如何在 MusicPod 中播放 Apple Music",
        paragraphs: [
          "MusicPod 通过苹果官方 MusicKit 读取你授权的「音乐」资料库，不需要单独注册 MusicPod 账号，播放偏好全部保存在本机。",
          "如果你在 iPhone「音乐」App 里有已购买或从电脑同步的歌曲，即使没有开通 Apple Music 订阅，也同样可以通过转盘播放。",
        ],
        steps: [
          "在运行 iOS 17 及以上系统的 iPhone 上，从 App Store 下载 MusicPod。",
          "在 MusicPod 中选择 Apple Music，并在系统提示时允许访问「媒体与 Apple Music」。",
          "转动点按式转盘浏览歌曲、专辑或歌单，按下中央确认键即可播放。",
        ],
        scene: "home",
      },
      {
        id: "spotify",
        title: "如何用转盘播放 Spotify 歌单",
        paragraphs: [
          "想在 iPhone 上用复古 iPod 界面听 Spotify？MusicPod 支持连接你的 Spotify 账号，用经典转盘和全屏封面波形界面播放你收藏的歌曲、专辑和歌单。",
          "播放时通过官方 Spotify App 协同完成，需使用 Spotify Premium 账号。",
        ],
        steps: [
          "先在 iPhone 上安装 Spotify App，并登录有效的 Spotify Premium 账号。",
          "在 MusicPod 中将音乐来源切换为 Spotify，并按提示完成账号授权登录。",
          "用转盘滑动选择收藏的歌曲、专辑或歌单，使用转盘按键控制切歌与暂停。",
        ],
        scene: "immersive",
      },
      {
        id: "why-musicpod",
        title: "没有信息流干扰的纯粹听歌体验",
        paragraphs: [
          "相比充斥推荐流与播客入口的现代音乐 App，MusicPod 将画面重新交还给专辑封面、歌单列表、点按式转盘与全屏播放波形。",
        ],
        items: [
          "无需注册 MusicPod 账号，无广告、无第三方追踪 SDK。",
          "支持自定义机身与转盘配色、App 图标，也可使用个人照片作为背景。",
          "一套界面无缝兼顾 Apple Music、Spotify 与本地无损离线音频。",
        ],
      },
    ],
    faqTitle: "Apple Music 与 Spotify 常见问题",
    faqs: [
      {
        question: "MusicPod 支持 Apple Music 吗？",
        answer: "支持。允许「媒体与 Apple Music」权限后，即可用经典 iPod 转盘和 Cover Flow 浏览并播放 iPhone 资料库中的 Apple Music 歌曲、专辑和歌单。",
      },
      {
        question: "没有订阅 Apple Music 可以用吗？",
        answer: "可以。在线串流 Apple Music 订阅曲库需要有效订阅；但已购买或已同步到 iPhone 的歌曲，以及导入的本地音乐都无需 Apple Music 订阅。",
      },
      {
        question: "用 MusicPod 听 Spotify 需要什么条件？",
        answer: "需要在同一台 iPhone 上安装 Spotify App，并登录 Spotify Premium 账号，即可在 MusicPod 中连接并播放收藏的歌曲、专辑和歌单。",
      },
    ],
    mentions: ["Apple Music", "Spotify", "iPod", "Cover Flow", "MusicKit", "iPhone"],
  },
  "zh-tw": {
    slug: "apple-music-ipod",
    navLabel: "Apple Music 與 Spotify",
    cardSummary: "在 iPhone 上用經典 iPod 轉盤與 Cover Flow 播放 Apple Music 資料庫和 Spotify 播放清單。",
    eyebrow: "Apple Music 與 Spotify 復古播放器",
    meta: {
      title: "iPhone 用 iPod 轉盤聽 Apple Music 與 Spotify — MusicPod",
      description: "在 iPhone 上以經典 iPod 點按式轉盤和 Cover Flow 播放 Apple Music 資料庫、已同步歌曲與 Spotify 播放清單。無需註冊帳號，免費下載。",
      social: "用經典的 iPod 轉盤與 Cover Flow 聆聽 Apple Music 和 Spotify。",
    },
    h1: "用 iPod 經典轉盤聽 Apple Music 與 Spotify",
    intro: "MusicPod 讓 iPhone 化身專注純粹的復古 iPod 音樂播放器，支援 Apple Music 資料庫、已購買或同步歌曲以及 Spotify Premium 播放清單，搭配點按式轉盤與 Cover Flow 瀏覽專輯。",
    comparison: {
      id: "source-comparison",
      title: "Apple Music、Spotify 與本機音樂比較",
      intro: "選擇你平常使用的音樂來源，或在 MusicPod 裡隨時切換，無需建立 MusicPod 帳號。",
      headers: ["音樂來源", "可播放內容", "使用需求"],
      rows: [
        ["Apple Music", "iPhone「音樂」資料庫中的歌曲、專輯、播放清單，以及已購與同步曲目。", "串流播放需訂閱 Apple Music；已購買與同步的可播放歌曲無須訂閱。"],
        ["Spotify", "透過轉盤瀏覽並播放你收藏的歌曲、專輯與播放清單。", "需安裝 Spotify App 並登入 Spotify Premium 帳號。"],
        ["本機音樂", "離線 MP3、FLAC、M4A、WAV 等音訊檔案與 LRC 同步歌詞。", "無需帳號或任何串流訂閱即可離線聆聽。"],
      ],
    },
    sections: [
      {
        id: "apple-music",
        title: "如何在 MusicPod 中播放 Apple Music",
        paragraphs: [
          "MusicPod 透過 Apple 官方 MusicKit 存取你授權的音樂資料庫，無需建立額外帳號。",
          "若你的 iPhone「音樂」App 中已有購買或同步的曲目，即使沒有 Apple Music 訂閱也能直接播放。",
        ],
        steps: [
          "在執行 iOS 17 以上版本的 iPhone 上，從 App Store 下載 MusicPod。",
          "在 MusicPod 選擇 Apple Music，並於系統提示時允許「媒體與 Apple Music」存取權限。",
          "轉動點按式轉盤瀏覽歌曲、專輯與播放清單，按下中央鍵即可播放。",
        ],
        scene: "home",
      },
      {
        id: "spotify",
        title: "如何用轉盤播放 Spotify 播放清單",
        paragraphs: [
          "想用復古 iPod 介面在 iPhone 上聽 Spotify，只需將來源切換為 Spotify 並登入帳號，即可用經典轉盤與全螢幕封面波形介面播放收藏音樂。",
          "播放時需安裝官方 Spotify App 並具備 Spotify Premium 資格。",
        ],
        steps: [
          "確認 iPhone 已安裝 Spotify App 並登入 Spotify Premium 帳號。",
          "在 MusicPod 選擇 Spotify 作為音樂來源並完成登入授權。",
          "轉動轉盤瀏覽收藏的歌曲、專輯與播放清單，並以轉盤按鍵控制播放。",
        ],
        scene: "immersive",
      },
      {
        id: "why-musicpod",
        title: "專注於專輯與音樂本身",
        paragraphs: [
          "告別雜亂的推薦版面與廣告干擾，MusicPod 讓 iPhone 回到單純的專輯封面、轉盤手感與沉浸播放畫面。",
        ],
        items: [
          "免註冊 MusicPod 帳號，無廣告、無第三方追蹤 SDK。",
          "支援自訂機身與轉盤配色、圖示及個人照片背景。",
          "同時支援 Apple Music、Spotify 與離線本機音樂。",
        ],
      },
    ],
    faqTitle: "Apple Music 與 Spotify 常見問題",
    faqs: [
      {
        question: "MusicPod 支援 Apple Music 嗎？",
        answer: "支援。允許「媒體與 Apple Music」權限後，就能用經典轉盤與 Cover Flow 瀏覽並播放 iPhone 音樂資料庫。",
      },
      {
        question: "沒有訂閱 Apple Music 也可以使用嗎？",
        answer: "可以。串流 Apple Music 訂閱內容需要有效訂閱；已購買或同步到裝置的歌曲，以及匯入的本機音訊皆無須訂閱。",
      },
      {
        question: "連接 Spotify 需要什麼條件？",
        answer: "需要於 iPhone 安裝 Spotify App 並登入 Spotify Premium 帳號，即可在 MusicPod 內播放收藏的歌曲、專輯與播放清單。",
      },
    ],
    mentions: ["Apple Music", "Spotify", "iPod", "Cover Flow", "MusicKit", "iPhone"],
  },
  ja: {
    slug: "apple-music-ipod",
    navLabel: "Apple Music・Spotify",
    cardSummary: "Apple Music ライブラリや Spotify Premium プレイリストを懐かしい iPod クリックホイールで再生。",
    eyebrow: "iPhone 向け Apple Music・Spotify レトロプレーヤー",
    meta: {
      title: "Apple Music・Spotify 対応 iPod 風プレーヤー（iPhone）— MusicPod",
      description: "iPhone の Apple Music ライブラリ、同期済みの曲、Spotify Premium プレイリストを懐かしのクリックホイールと Cover Flow で再生。アカウント不要・無料ダウンロード。",
      social: "Apple Music と Spotify を iPod のクリックホイールと Cover Flow で楽しむ。",
    },
    h1: "Apple Music と Spotify を iPod のクリックホイールで",
    intro: "MusicPod は、iPhone の Apple Music ライブラリ、購入・同期済みの楽曲、Spotify Premium のプレイリストを、クラシックな iPod スタイルのクリックホイールと Cover Flow で操作できる音楽プレーヤーです。",
    comparison: {
      id: "source-comparison",
      title: "Apple Music・Spotify・ローカル音楽の比較",
      intro: "普段使っている音楽ソースをそのまま選べ、MusicPod 専用のアカウント登録は不要です。",
      headers: ["音楽ソース", "再生できる内容", "必要な条件"],
      rows: [
        ["Apple Music", "iPhone の「ミュージック」ライブラリ、アルバム、プレイリスト、購入・同期済みの曲。", "ストリーミングには Apple Music の契約が必要。購入・同期済みの曲は契約不要。"],
        ["Spotify", "保存した曲、アルバム、プレイリストをクリックホイールで操作して再生。", "iPhone に Spotify アプリと Spotify Premium アカウントが必要。"],
        ["ローカル音楽", "MP3・FLAC・M4A・WAV などのオフライン音声ファイルと LRC 同期歌詞。", "アカウントもサブスクリプションも不要。"],
      ],
    },
    sections: [
      {
        id: "apple-music",
        title: "MusicPod で Apple Music を聴く手順",
        paragraphs: [
          "MusicPod は Apple の MusicKit を通じて iPhone 内のミュージックライブラリへ安全にアクセスします。MusicPod のアカウント作成は不要です。",
          "購入済みの曲や端末に同期済みの再生可能な楽曲は、Apple Music を契約していなくても再生できます。",
        ],
        steps: [
          "iOS 17 以降の iPhone で App Store から MusicPod をダウンロードします。",
          "MusicPod で Apple Music を開き、表示された案内で「メディアと Apple Music」へのアクセスを許可します。",
          "クリックホイールを回して曲・アルバム・プレイリストを選び、中央ボタンで再生します。",
        ],
        scene: "home",
      },
      {
        id: "spotify",
        title: "Spotify をクリックホイールで再生する手順",
        paragraphs: [
          "Spotify のお気に入り曲やアルバム、プレイリストも、クラシックなホイール操作とフルスクリーンジャケット表示で楽しめます。",
          "再生には Spotify 公式アプリと Spotify Premium が必要です。",
        ],
        steps: [
          "iPhone に Spotify アプリをインストールし、Spotify Premium アカウントでログインしておきます。",
          "MusicPod で音楽ソースに Spotify を選び、ログイン連携を完了します。",
          "ホイールで保存済みの曲やプレイリストを操作し、再生・曲送りをコントロールします。",
        ],
        scene: "immersive",
      },
      {
        id: "why-musicpod",
        title: "音楽だけに集中できるミニマル設計",
        paragraphs: [
          "おすすめフィードや広告に邪魔されず、アルバムアートとホイールの手触りだけで音楽を味わえます。",
        ],
        items: [
          "MusicPod アカウント不要、広告なし、第三者トラッキング SDK なし。",
          "本体・ホイールカラー、アイコン、自分の写真を使った背景カスタマイズに対応。",
          "Apple Music、Spotify、ローカル音楽を 1 つのアプリで切り替え可能。",
        ],
      },
    ],
    faqTitle: "Apple Music・Spotify に関するよくある質問",
    faqs: [
      {
        question: "Apple Music のライブラリをそのまま使えますか？",
        answer: "はい。iOS の「メディアと Apple Music」へのアクセスを許可すると、ライブラリ内の曲やアルバム、プレイリストをそのままクリックホイールと Cover Flow で再生できます。",
      },
      {
        question: "Apple Music に契約していなくても使えますか？",
        answer: "ストリーミング楽曲の再生には契約が必要ですが、購入・同期済みの曲やローカル音楽ファイルは契約なしで再生できます。",
      },
      {
        question: "Spotify を使う条件はありますか？",
        answer: "iPhone に Spotify アプリがインストールされており、Spotify Premium に加入している必要があります。",
      },
    ],
    mentions: ["Apple Music", "Spotify", "iPod", "Cover Flow", "MusicKit", "iPhone"],
  },
  ko: {
    slug: "apple-music-ipod",
    navLabel: "Apple Music · Spotify",
    cardSummary: "Apple Music 보관함과 Spotify Premium 플레이리스트를 iPod 클릭 휠과 Cover Flow로 재생하세요.",
    eyebrow: "iPhone용 Apple Music · Spotify 레트로 플레이어",
    meta: {
      title: "Apple Music · Spotify 지원 iPhone iPod 플레이어 — MusicPod",
      description: "iPhone에서 Apple Music 보관함, 동기화된 음악, Spotify Premium 플레이리스트를 클래식 iPod 클릭 휠과 Cover Flow로 재생하세요. 계정 없이 무료 다운로드.",
      social: "클래식 iPod 클릭 휠과 Cover Flow로 Apple Music과 Spotify를 감상하세요.",
    },
    h1: "Apple Music과 Spotify를 iPod 클릭 휠로",
    intro: "MusicPod는 iPhone의 Apple Music 보관함, 구입하거나 동기화한 곡, Spotify Premium 플레이리스트를 클래식 iPod 클릭 휠과 Cover Flow 인터페이스로 감상할 수 있는 음악 플레이어입니다.",
    comparison: {
      id: "source-comparison",
      title: "Apple Music · Spotify · 로컬 음악 비교",
      intro: "MusicPod 계정을 만들 필요 없이 평소 사용하는 음악 소스를 바로 선택하거나 전환할 수 있습니다.",
      headers: ["음악 소스", "재생 가능한 콘텐츠", "필수 조건"],
      rows: [
        ["Apple Music", "iPhone 음악 앱 보관함의 노래, 앨범, 플레이리스트 및 구입·동기화한 곡.", "스트리밍에는 Apple Music 구독 필요. 구입·동기화한 곡은 구독 없이 재생."],
        ["Spotify", "저장한 곡, 앨범, 플레이리스트를 클릭 휠로 탐색하고 재생.", "Spotify 앱 설치 및 Spotify Premium 계정 필요."],
        ["로컬 음악", "MP3, FLAC, M4A, WAV 등 오프라인 오디오 파일과 LRC 동기화 가사.", "계정이나 스트리밍 구독이 전혀 필요하지 않음."],
      ],
    },
    sections: [
      {
        id: "apple-music",
        title: "MusicPod에서 Apple Music 사용하는 방법",
        paragraphs: [
          "MusicPod는 Apple의 MusicKit을 통해 iPhone 음악 보관함에 연결됩니다. 별도의 MusicPod 회원가입이 필요 없습니다.",
          "구입했거나 기기에 동기화한 재생 가능한 노래는 Apple Music 구독 없이도 감상할 수 있습니다.",
        ],
        steps: [
          "iOS 17 이상이 설치된 iPhone에서 App Store를 통해 MusicPod를 다운로드합니다.",
          "MusicPod에서 Apple Music을 선택하고 시스템 안내에 따라 미디어 및 Apple Music 접근을 허용합니다.",
          "클릭 휠을 돌려 노래, 앨범, 플레이리스트를 탐색하고 가운데 버튼을 눌러 재생합니다.",
        ],
        scene: "home",
      },
      {
        id: "spotify",
        title: "클릭 휠로 Spotify 재생하기",
        paragraphs: [
          "Spotify의 저장된 곡과 앨범, 플레이리스트도 iPod 클릭 휠과 전체 화면 앨범 아트워크 화면으로 즐길 수 있습니다.",
          "재생에는 공식 Spotify 앱과 Spotify Premium 계정이 필요합니다.",
        ],
        steps: [
          "iPhone에 Spotify 앱을 설치하고 Spotify Premium 계정에 로그인합니다.",
          "MusicPod에서 음악 소스로 Spotify를 선택해 계정을 연결합니다.",
          "휠을 돌려 저장한 곡과 플레이리스트를 선택하고 휠 버튼으로 재생을 제어합니다.",
        ],
        scene: "immersive",
      },
      {
        id: "why-musicpod",
        title: "음악 감상에만 집중하는 디자인",
        paragraphs: [
          "복잡한 추천 피드 대신 앨범 커버, 클릭 휠, Cover Flow, 그리고 움직이는 파형이 담긴 전체 화면 재생에 집중할 수 있습니다.",
        ],
        items: [
          "MusicPod 계정 불필요, 광고 없음, 타사 추적 SDK 없음.",
          "본체와 휠 색상, 아이콘, 내 사진 배경 커스터마이징 지원.",
          "Apple Music, Spotify, 오프라인 로컬 파일을 한 앱에서 자유롭게 전환.",
        ],
      },
    ],
    faqTitle: "Apple Music · Spotify 자주 묻는 질문",
    faqs: [
      {
        question: "iPhone에서 Apple Music 보관함을 그대로 쓸 수 있나요?",
        answer: "네. 미디어 및 Apple Music 접근 권한을 허용하면 보관함의 곡, 앨범, 플레이리스트를 클릭 휠과 Cover Flow로 바로 재생할 수 있습니다.",
      },
      {
        question: "Apple Music 구독이 없어도 사용할 수 있나요?",
        answer: "구독 스트리밍 콘텐츠에는 구독이 필요하지만, 구입했거나 기기에 동기화된 곡과 가져온 로컬 음악 파일은 구독 없이 재생됩니다.",
      },
      {
        question: "Spotify 재생에는 무엇이 필요한가요?",
        answer: "iPhone에 Spotify 앱이 설치되어 있어야 하며 Spotify Premium 계정으로 로그인해야 합니다.",
      },
    ],
    mentions: ["Apple Music", "Spotify", "iPod", "Cover Flow", "MusicKit", "iPhone"],
  },
  es: {
    slug: "apple-music-ipod",
    navLabel: "Apple Music y Spotify",
    cardSummary: "Reproduce tu biblioteca de Apple Music y tus playlists de Spotify Premium con rueda de clic estilo iPod.",
    eyebrow: "Reproductor estilo iPod para Apple Music y Spotify",
    meta: {
      title: "Reproductor iPod para Apple Music y Spotify en iPhone — MusicPod",
      description: "Escucha tu biblioteca de Apple Music, canciones sincronizadas y playlists de Spotify Premium en iPhone con la rueda de clic del iPod y Cover Flow. Descarga gratuita.",
      social: "Usa la clásica rueda de clic y Cover Flow con Apple Music y Spotify en iPhone.",
    },
    h1: "Apple Music y Spotify con la rueda de clic del iPod",
    intro: "MusicPod convierte tu iPhone en un reproductor estilo iPod para tu biblioteca de Apple Music, canciones compradas o sincronizadas y playlists de Spotify Premium, con rueda de clic táctil y Cover Flow.",
    comparison: {
      id: "source-comparison",
      title: "Apple Music vs. Spotify vs. Música local",
      intro: "Escucha desde tu fuente habitual o cambia entre las tres dentro de MusicPod sin crear una cuenta de MusicPod.",
      headers: ["Fuente", "Qué puedes reproducir", "Requisitos"],
      rows: [
        ["Apple Music", "Biblioteca de la app Música en iPhone, álbumes, playlists y canciones compradas o sincronizadas.", "El streaming requiere Apple Music; las pistas compradas o sincronizadas suenan sin suscripción."],
        ["Spotify", "Canciones, álbumes y playlists guardados controlados con la rueda de clic.", "Requiere la app de Spotify instalada en el iPhone y Spotify Premium."],
        ["Música local", "Archivos sin conexión MP3, FLAC, M4A, WAV y letras sincronizadas LRC.", "Sin cuenta ni suscripción de streaming."],
      ],
    },
    sections: [
      {
        id: "apple-music",
        title: "Cómo usar Apple Music en MusicPod",
        paragraphs: [
          "MusicPod accede a tu biblioteca musical del iPhone mediante MusicKit de Apple. No necesitas crear una cuenta de MusicPod.",
          "Las canciones compradas o sincronizadas en tu dispositivo se reproducen incluso sin suscripción activa a Apple Music.",
        ],
        steps: [
          "Descarga MusicPod en la App Store en un iPhone con iOS 17 o posterior.",
          "Abre Apple Music en MusicPod y permite el acceso a contenido multimedia y Apple Music cuando iOS lo solicite.",
          "Gira la rueda de clic para recorrer canciones, álbumes o playlists y pulsa el centro para reproducir.",
        ],
        scene: "home",
      },
      {
        id: "spotify",
        title: "Cómo reproducir Spotify con la rueda de clic",
        paragraphs: [
          "También puedes explorar y escuchar tus canciones, álbumes y playlists guardados de Spotify con el clásico control circular y la portada a pantalla completa.",
          "La reproducción funciona junto con la app oficial de Spotify y requiere Spotify Premium.",
        ],
        steps: [
          "Asegúrate de tener la app de Spotify instalada con sesión iniciada en Spotify Premium.",
          "Elige Spotify como fuente de música en MusicPod e inicia sesión.",
          "Desliza el dedo en la rueda para elegir tus listas y controlar la reproducción.",
        ],
        scene: "immersive",
      },
      {
        id: "why-musicpod",
        title: "Escucha sin distracciones",
        paragraphs: [
          "Sin feeds saturados ni anuncios: solo tus álbumes, tus listas, la rueda de clic, Cover Flow y la carátula a pantalla completa.",
        ],
        items: [
          "Sin cuenta de MusicPod, sin anuncios y sin rastreadores de terceros.",
          "Colores personalizables para carcasa y rueda, iconos y fondo con tu propia foto.",
          "Cambia fácilmente entre Apple Music, Spotify y archivos locales sin conexión.",
        ],
      },
    ],
    faqTitle: "Preguntas sobre Apple Music y Spotify",
    faqs: [
      {
        question: "¿Puedo usar MusicPod con Apple Music en iPhone?",
        answer: "Sí. Al conceder permiso de contenido multimedia y Apple Music, puedes explorar y reproducir tu biblioteca con la rueda de clic y Cover Flow.",
      },
      {
        question: "¿Necesito suscripción a Apple Music para canciones compradas o sincronizadas?",
        answer: "No. La suscripción solo es necesaria para el catálogo en streaming; las canciones compradas o sincronizadas se reproducen sin suscripción.",
      },
      {
        question: "¿MusicPod funciona con Spotify?",
        answer: "Sí, seleccionando Spotify como fuente de música dentro de la app. Requiere la app de Spotify y una cuenta Spotify Premium.",
      },
    ],
    mentions: ["Apple Music", "Spotify", "iPod", "Cover Flow", "MusicKit", "iPhone"],
  },
  fr: {
    slug: "apple-music-ipod",
    navLabel: "Apple Music et Spotify",
    cardSummary: "Écoutez votre bibliothèque Apple Music et vos playlists Spotify Premium avec une molette façon iPod.",
    eyebrow: "Lecteur façon iPod pour Apple Music et Spotify",
    meta: {
      title: "Lecteur iPod pour Apple Music et Spotify sur iPhone — MusicPod",
      description: "Écoutez votre bibliothèque Apple Music, vos titres synchronisés et vos playlists Spotify Premium sur iPhone avec la molette de l’iPod et Cover Flow. Gratuit à télécharger.",
      social: "Retrouvez la molette cliquable et Cover Flow pour Apple Music et Spotify sur iPhone.",
    },
    h1: "Apple Music et Spotify avec la molette de l’iPod",
    intro: "MusicPod transforme votre iPhone en lecteur façon iPod pour votre bibliothèque Apple Music, vos morceaux achetés ou synchronisés et vos playlists Spotify Premium, avec molette cliquable et Cover Flow.",
    comparison: {
      id: "source-comparison",
      title: "Apple Music, Spotify et musique locale",
      intro: "Choisissez votre source habituelle ou passez de l’une à l’autre dans MusicPod, sans créer de compte MusicPod.",
      headers: ["Source", "Contenu lisible", "Conditions"],
      rows: [
        ["Apple Music", "Bibliothèque de l’app Musique de l’iPhone, albums, playlists et morceaux achetés ou synchronisés.", "Le streaming exige Apple Music ; les morceaux achetés ou synchronisés se lisent sans abonnement."],
        ["Spotify", "Titres, albums et playlists enregistrés pilotés à la molette.", "Nécessite l’app Spotify installée sur iPhone et Spotify Premium."],
        ["Musique locale", "Fichiers hors ligne MP3, FLAC, M4A, WAV avec paroles synchronisées LRC.", "Aucun compte ni abonnement de streaming requis."],
      ],
    },
    sections: [
      {
        id: "apple-music",
        title: "Utiliser Apple Music dans MusicPod",
        paragraphs: [
          "MusicPod accède à votre bibliothèque Musique sur iPhone via MusicKit d’Apple, sans compte MusicPod supplémentaire.",
          "Les morceaux achetés ou synchronisés sur votre appareil se lisent même sans abonnement Apple Music actif.",
        ],
        steps: [
          "Téléchargez MusicPod sur l’App Store sur un iPhone sous iOS 17 ou version ultérieure.",
          "Ouvrez Apple Music dans MusicPod et autorisez l’accès aux médias et à Apple Music lorsque iOS vous le demande.",
          "Tournez la molette pour parcourir vos titres, albums ou playlists, puis appuyez au centre pour lancer la lecture.",
        ],
        scene: "home",
      },
      {
        id: "spotify",
        title: "Écouter Spotify avec la molette",
        paragraphs: [
          "Profitez de la même molette rétro et de l’affichage plein écran pour parcourir vos titres, albums et playlists enregistrés sur Spotify.",
          "La lecture s’appuie sur l’app officielle Spotify et nécessite un abonnement Spotify Premium.",
        ],
        steps: [
          "Vérifiez que l’app Spotify est installée sur votre iPhone et connectée à un compte Spotify Premium.",
          "Sélectionnez Spotify comme source musicale dans MusicPod et connectez-vous.",
          "Faites glisser votre doigt sur la molette pour choisir vos playlists et contrôler la lecture.",
        ],
        scene: "immersive",
      },
      {
        id: "why-musicpod",
        title: "Conçu pour écouter sans distraction",
        paragraphs: [
          "Fini les flux surchargés : MusicPod remet au premier plan vos albums, la molette, Cover Flow et la pochette en plein écran.",
        ],
        items: [
          "Aucun compte MusicPod, aucune publicité et aucun SDK de suivi tiers.",
          "Couleurs du boîtier et de la molette, icônes et fond photo personnalisables.",
          "Passez librement d’Apple Music à Spotify et à votre musique locale hors ligne.",
        ],
      },
    ],
    faqTitle: "FAQ Apple Music et Spotify",
    faqs: [
      {
        question: "Puis-je utiliser MusicPod avec Apple Music sur iPhone ?",
        answer: "Oui. Après avoir autorisé l’accès aux médias et à Apple Music, vous parcourez et écoutez votre bibliothèque avec la molette et Cover Flow.",
      },
      {
        question: "Faut-il un abonnement Apple Music pour mes morceaux achetés ou synchronisés ?",
        answer: "Non. L’abonnement est uniquement requis pour le catalogue en streaming ; les titres achetés ou synchronisés fonctionnent sans abonnement.",
      },
      {
        question: "MusicPod est-il compatible avec Spotify ?",
        answer: "Oui. Sélectionnez Spotify comme source musicale dans l’app. L’app Spotify et un abonnement Spotify Premium sont requis.",
      },
    ],
    mentions: ["Apple Music", "Spotify", "iPod", "Cover Flow", "MusicKit", "iPhone"],
  },
  de: {
    slug: "apple-music-ipod",
    navLabel: "Apple Music & Spotify",
    cardSummary: "Spiele deine Apple Music Mediathek und Spotify Premium Playlists mit dem klassischen iPod Click Wheel ab.",
    eyebrow: "iPod-Player für Apple Music & Spotify",
    meta: {
      title: "Apple Music & Spotify iPod-Player fürs iPhone — MusicPod",
      description: "Spiele deine Apple Music Mediathek, synchronisierte Titel und Spotify Premium Playlists auf dem iPhone mit klassischem iPod Click Wheel und Cover Flow. Kostenlos laden.",
      social: "Das klassische iPod Click Wheel und Cover Flow für Apple Music und Spotify.",
    },
    h1: "Apple Music & Spotify mit dem iPod Click Wheel",
    intro: "MusicPod verwandelt dein iPhone in einen aufgeräumten Musikplayer im iPod-Stil für deine Apple Music Mediathek, gekaufte oder synchronisierte Songs und Spotify Premium Playlists — mit Click Wheel und Cover Flow.",
    comparison: {
      id: "source-comparison",
      title: "Apple Music, Spotify und lokale Musik im Vergleich",
      intro: "Nutze deine gewohnte Musikquelle oder wechsle direkt in MusicPod zwischen allen dreien — ohne eigenes MusicPod-Konto.",
      headers: ["Musikquelle", "Was abgespielt wird", "Voraussetzungen"],
      rows: [
        ["Apple Music", "Deine iPhone-Musikmediathek, Alben, Playlists sowie gekaufte oder synchronisierte Titel.", "Streaming erfordert ein Apple Music Abo; gekaufte und synchronisierte Titel laufen ohne Abo."],
        ["Spotify", "Gespeicherte Songs, Alben und Playlists bequem per Click Wheel steuern.", "Erfordert die installierte Spotify-App und ein Spotify Premium Konto."],
        ["Lokale Musik", "Offline-Dateien in MP3, FLAC, M4A, WAV und mehr inkl. LRC-Liedtexten.", "Kein Konto und kein Streaming-Abo erforderlich."],
      ],
    },
    sections: [
      {
        id: "apple-music",
        title: "So nutzt du Apple Music in MusicPod",
        paragraphs: [
          "MusicPod greift über Apples MusicKit direkt auf deine freigegebene Musikmediathek zu. Ein MusicPod-Konto wird nicht benötigt.",
          "Gekaufte Songs und synchronisierte, abspielbare Titel in deiner Musik-App lassen sich auch ohne aktives Apple Music Abo anhören.",
        ],
        steps: [
          "Lade MusicPod im App Store auf ein iPhone ab iOS 17.",
          "Wähle in MusicPod Apple Music aus und erlaube auf Anfrage den Zugriff auf Medien und Apple Music.",
          "Drehe das Click Wheel durch Songs, Alben oder Playlists und drücke die Mitte zur Wiedergabe.",
        ],
        scene: "home",
      },
      {
        id: "spotify",
        title: "So spielst du Spotify mit dem Click Wheel ab",
        paragraphs: [
          "Auch deine gespeicherten Spotify-Songs, Alben und Playlists lassen sich im klassischen iPod-Look mit Click Wheel und Vollbild-Cover steuern.",
          "Für die Wiedergabe werden die Spotify-App und Spotify Premium benötigt.",
        ],
        steps: [
          "Installiere die Spotify-App auf deinem iPhone und melde dich mit Spotify Premium an.",
          "Wähle Spotify als Musikquelle in MusicPod und melde dich mit deinem Spotify-Konto an.",
          "Stöbere per Click Wheel durch deine gespeicherte Musik und steuere die Wiedergabe direkt am Rad.",
        ],
        scene: "immersive",
      },
      {
        id: "why-musicpod",
        title: "Ablenkungsfrei Musik hören",
        paragraphs: [
          "Keine überladenen Feeds und keine Werbung — im Fokus stehen deine Alben, das Click Wheel, Cover Flow und das Vollbild-Cover.",
        ],
        items: [
          "Kein MusicPod-Konto, keine Werbung und keine Tracking-SDKs von Drittanbietern.",
          "Gehäuse- und Radfarben, Symbole und eigene Fotos als Hintergrund frei wählbar.",
          "Wechsle jederzeit zwischen Apple Music, Spotify und offline gespeicherten Dateien.",
        ],
      },
    ],
    faqTitle: "Häufige Fragen zu Apple Music & Spotify",
    faqs: [
      {
        question: "Funktioniert MusicPod mit Apple Music auf dem iPhone?",
        answer: "Ja. Nach Freigabe des Zugriffs auf Medien und Apple Music kannst du deine gesamte Mediathek per Click Wheel und Cover Flow abspielen.",
      },
      {
        question: "Brauche ich ein Apple Music Abo für gekaufte oder synchronisierte Titel?",
        answer: "Nein. Ein Abo ist nur für Apple Music Streaming-Inhalte nötig; gekaufte und synchronisierte Titel spielen ohne Abo.",
      },
      {
        question: "Unterstützt MusicPod Spotify?",
        answer: "Ja. Wähle Spotify als Musikquelle in MusicPod aus. Für die Wiedergabe sind die Spotify-App und Spotify Premium erforderlich.",
      },
    ],
    mentions: ["Apple Music", "Spotify", "iPod", "Cover Flow", "MusicKit", "iPhone"],
  },
  "pt-br": {
    slug: "apple-music-ipod",
    navLabel: "Apple Music e Spotify",
    cardSummary: "Toque sua biblioteca do Apple Music e playlists do Spotify Premium com a click wheel do iPod.",
    eyebrow: "Player estilo iPod para Apple Music e Spotify",
    meta: {
      title: "Player iPod para Apple Music e Spotify no iPhone — MusicPod",
      description: "Ouça sua biblioteca do Apple Music, faixas sincronizadas e playlists do Spotify Premium no iPhone com a click wheel clássica do iPod e Cover Flow. Download gratuito.",
      social: "Use a click wheel clássica e o Cover Flow com Apple Music e Spotify no iPhone.",
    },
    h1: "Apple Music e Spotify com a click wheel do iPod",
    intro: "O MusicPod transforma seu iPhone em um player estilo iPod focado na sua biblioteca do Apple Music, faixas compradas ou sincronizadas e playlists do Spotify Premium — com click wheel tátil e Cover Flow.",
    comparison: {
      id: "source-comparison",
      title: "Apple Music vs. Spotify vs. Música local",
      intro: "Use a fonte que você já escuta no dia a dia ou alterne entre as três dentro do MusicPod, sem criar conta no MusicPod.",
      headers: ["Fonte de música", "O que reproduz", "Requisitos"],
      rows: [
        ["Apple Music", "Biblioteca do app Música no iPhone, álbuns, playlists e faixas compradas ou sincronizadas.", "Streaming exige assinatura do Apple Music; faixas compradas ou sincronizadas tocam sem assinatura."],
        ["Spotify", "Músicas, álbuns e playlists salvos controlados pela click wheel.", "Exige o app do Spotify instalado no iPhone e assinatura Spotify Premium."],
        ["Música local", "Arquivos offline em MP3, FLAC, M4A, WAV e letras sincronizadas em LRC.", "Não exige conta nem assinatura de streaming."],
      ],
    },
    sections: [
      {
        id: "apple-music",
        title: "Como usar o Apple Music no MusicPod",
        paragraphs: [
          "O MusicPod conecta-se à sua biblioteca do app Música por meio do MusicKit da Apple, sem precisar criar uma conta no MusicPod.",
          "Músicas compradas ou faixas reproduzíveis sincronizadas no aparelho tocam mesmo sem assinatura ativa do Apple Music.",
        ],
        steps: [
          "Baixe o MusicPod na App Store em um iPhone com iOS 17 ou posterior.",
          "Abra o Apple Music no MusicPod e permita o acesso a Mídia e Apple Music quando o iOS solicitar.",
          "Gire a click wheel para navegar por músicas, álbuns ou playlists e pressione o centro para tocar.",
        ],
        scene: "home",
      },
      {
        id: "spotify",
        title: "Como tocar Spotify com a click wheel",
        paragraphs: [
          "Você também pode ouvir suas músicas, álbuns e playlists salvos do Spotify com a mesma interface retrô de click wheel e capa em tela cheia.",
          "A reprodução usa o app oficial do Spotify e requer uma conta Spotify Premium.",
        ],
        steps: [
          "Instale o app do Spotify no iPhone e entre com sua conta Spotify Premium.",
          "Selecione o Spotify como fonte de música no MusicPod e conclua o login.",
          "Use a roda para escolher playlists e os botões para controlar a reprodução.",
        ],
        scene: "immersive",
      },
      {
        id: "why-musicpod",
        title: "Feito para ouvir música sem distrações",
        paragraphs: [
          "Sem feeds lotados nem anúncios: apenas seus álbuns, playlists, click wheel, Cover Flow e a capa em tela cheia.",
        ],
        items: [
          "Sem conta no MusicPod, sem anúncios e sem SDKs de rastreamento de terceiros.",
          "Cores de corpo e roda, ícones e foto pessoal de fundo personalizáveis.",
          "Alterne com facilidade entre Apple Music, Spotify e músicas locais offline.",
        ],
      },
    ],
    faqTitle: "Perguntas sobre Apple Music e Spotify",
    faqs: [
      {
        question: "Posso usar o MusicPod com o Apple Music no iPhone?",
        answer: "Sim. Ao permitir o acesso a Mídia e Apple Music, você navega e reproduz sua biblioteca usando a click wheel e o Cover Flow.",
      },
      {
        question: "Preciso assinar o Apple Music para ouvir músicas compradas ou sincronizadas?",
        answer: "Não. A assinatura é necessária apenas para streaming do catálogo do Apple Music; faixas compradas ou sincronizadas tocam sem assinatura.",
      },
      {
        question: "O MusicPod funciona com Spotify?",
        answer: "Sim. Basta escolher o Spotify como fonte de música no app. É necessário ter o app do Spotify e uma assinatura Spotify Premium.",
      },
    ],
    mentions: ["Apple Music", "Spotify", "iPod", "Cover Flow", "MusicKit", "iPhone"],
  },
};
