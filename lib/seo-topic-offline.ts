import type { Locale } from "./locales";
import type { SeoTopicCopy } from "./seo-topic-types";

export const offlineTopicByLocale: Record<Locale, SeoTopicCopy> = {
  en: {
    slug: "offline-music-player",
    navLabel: "Offline FLAC & MP3",
    cardSummary: "Import MP3, FLAC, WAV, and folders from the iPhone Files app with LRC synced lyrics — no computer needed.",
    eyebrow: "Offline Local Audio & FLAC Player for iPhone",
    meta: {
      title: "Offline FLAC & MP3 Music Player for iPhone (No Computer) — MusicPod",
      description: "Play offline FLAC, MP3, M4A, WAV, AIFF, and CAF music on iPhone without a computer or streaming subscription. Import folders from the Files app with LRC synced lyrics.",
      social: "Import MP3 & FLAC folders right on iPhone for offline playback with LRC lyrics.",
    },
    h1: "Offline FLAC & MP3 music player for iPhone — no computer required",
    intro: "Import songs or entire album folders directly from the iPhone Files app into MusicPod. Listen offline in lossless FLAC, WAV, AIFF, or MP3 with synced LRC lyrics — no iTunes, no Finder sync, no account, and no streaming subscription required.",
    comparison: {
      id: "supported-formats",
      title: "Supported audio & lyrics formats",
      intro: "MusicPod copies imported audio into your local library on iPhone so your tracks stay playable offline anywhere.",
      headers: ["Category", "Formats", "Notes"],
      rows: [
        ["Lossless audio", "FLAC, WAV, AIFF, AIF, AIFC, CAF", "Full offline playback directly on iPhone without converting files first."],
        ["Standard audio", "MP3, M4A, AAC", "Import individual tracks or whole folders straight from the Files app."],
        ["Synced lyrics", "LRC files", "Displays time-synced lyrics alongside your local offline tracks."],
        ["Unsupported", "DRM / protected downloads, NCM, QMC, KGM", "Encrypted or DRM-protected files cannot be imported."],
      ],
    },
    sections: [
      {
        id: "import-without-computer",
        title: "How to import MP3 & FLAC to iPhone without a computer",
        paragraphs: [
          "You do not need iTunes or a desktop computer to build an offline music library on iPhone. Save your audio files or album folders in Apple’s Files app (iCloud Drive, On My iPhone, AirDrop, or USB storage) and import them straight into MusicPod.",
        ],
        steps: [
          "Save your MP3, FLAC, WAV, or M4A files (plus matching LRC lyrics) in the iPhone Files app.",
          "Open Local Music in MusicPod and tap the + button to open Import Music.",
          "Tap Choose Files for individual songs, or Choose a Folder to import an entire album folder at once.",
          "Wait for the import to finish, then browse and play offline with the click wheel or Cover Flow.",
        ],
        scene: "classic",
      },
      {
        id: "lrc-lyrics-offline",
        title: "Offline playback with LRC synced lyrics",
        paragraphs: [
          "Once imported, your songs live locally inside MusicPod on your iPhone. Flights, subways, and low-signal trips never interrupt playback because no internet connection is required.",
          "MusicPod also reads LRC lyrics files for local music, keeping lyrics synced as tracks play.",
        ],
        items: [
          "Works completely offline with zero account login or streaming subscription.",
          "Folder import preserves your collection workflow without desktop syncing.",
          "Your imported audio and LRC files stay on your iPhone and are never uploaded to developer servers.",
        ],
      },
      {
        id: "privacy-on-device",
        title: "Private by design",
        paragraphs: [
          "MusicPod is built as a dedicated local-first music player: no MusicPod account, no ads, and no third-party tracking SDKs. You own your files and control your listening.",
        ],
      },
    ],
    faqTitle: "Offline & FLAC Player FAQ",
    faqs: [
      {
        question: "Can I play FLAC files on iPhone without converting them?",
        answer: "Yes. MusicPod natively imports and plays FLAC files alongside MP3, M4A, AAC, WAV, AIFF, AIF, AIFC, and CAF directly on iPhone running iOS 17 or later.",
      },
      {
        question: "Can I add MP3 and FLAC music to my iPhone without a computer?",
        answer: "Yes. Place your audio files or folders in the iPhone Files app, open Local Music in MusicPod, tap +, and use Choose Files or Choose a Folder to import them directly on-device.",
      },
      {
        question: "Does MusicPod support LRC synced lyrics for local music?",
        answer: "Yes. MusicPod supports synced lyrics from LRC files for your imported local audio library, completely offline.",
      },
    ],
    mentions: ["FLAC", "MP3", "WAV", "AIFF", "M4A", "LRC", "iPhone", "Offline music player"],
  },
  "zh-cn": {
    slug: "offline-music-player",
    navLabel: "离线本地 FLAC",
    cardSummary: "无需电脑同步，直接从 iPhone「文件」导入 MP3、FLAC、WAV 与 LRC 同步歌词，离线听歌。",
    eyebrow: "iPhone 离线本地无损音乐播放器",
    meta: {
      title: "iPhone 离线本地音乐与 FLAC 无损播放器（无需电脑）— MusicPod",
      description: "无需电脑和订阅，直接从 iPhone「文件」App 导入 MP3、FLAC、WAV、AIFF、M4A、CAF 歌曲或整个文件夹，支持 LRC 同步歌词与经典 iPod 转盘离线播放。",
      social: "不用电脑同步，在 iPhone 上用 MusicPod 离线听 FLAC/MP3 与 LRC 歌词。",
    },
    h1: "iPhone 离线本地与 FLAC 无损播放器，无需电脑同步",
    intro: "直接从 iPhone 自带的「文件」App 导入单曲或整个专辑文件夹，在经典 iPod 转盘界面下离线播放 FLAC、WAV、AIFF、MP3 等音频，并支持 LRC 同步歌词——无需电脑同步、无需账号，也不需要任何音乐订阅。",
    comparison: {
      id: "supported-formats",
      title: "支持的音频与歌词格式",
      intro: "音频复制到 MusicPod 本地资料库后即可随时离线播放，所有文件仅保存在你的 iPhone 本机。",
      headers: ["类型", "支持格式", "说明"],
      rows: [
        ["无损音频", "FLAC、WAV、AIFF、AIF、AIFC、CAF", "无需预先转码，直接在 iPhone 上离线播放。"],
        ["常见音频", "MP3、M4A、AAC", "支持单个选取，也支持整目录文件夹批量导入。"],
        ["同步歌词", "LRC 歌词文件", "为本地音乐提供随播放进度滚动的同步歌词。"],
        ["不支持格式", "受保护下载、NCM、QMC、KGM", "加密或带 DRM 保护的平台专属缓存文件无法导入。"],
      ],
    },
    sections: [
      {
        id: "import-without-computer",
        title: "不用电脑，如何把 MP3 / FLAC 导入 iPhone",
        paragraphs: [
          "不再需要连接电脑打开 iTunes 或访达同步。只要把音频文件（通过隔空投送、iCloud 云盘、网盘下载或外接 U 盘）存进 iPhone「文件」App，就能直接在手机上导入 MusicPod。",
        ],
        steps: [
          "将需要导入的 MP3、FLAC、WAV 等音频文件（以及对应 LRC 歌词）保存在 iPhone 的「文件」App 中。",
          "打开 MusicPod，进入「本地音乐」，点击 + 按钮打开「导入音乐」。",
          "点击「选择文件」选取单曲，或点击「选择文件夹」一次性导入整个文件夹。",
          "等待导入完成后，回到「本地音乐」，即可用经典转盘或 Cover Flow 离线播放。",
        ],
        scene: "classic",
      },
      {
        id: "lrc-lyrics-offline",
        title: "真正离线播放与 LRC 同步歌词",
        paragraphs: [
          "导入完成后，所有音频文件均保存在本机。无论是坐飞机、乘地铁还是开启飞行模式，都可以稳定流畅地听歌。",
          "搭配 LRC 歌词文件，本地离线音乐也能呈现同步歌词体验。",
        ],
        items: [
          "无需登录任何账号，无需 Apple Music 或 Spotify 订阅。",
          "支持整个文件夹导入，管理整张无损专辑更轻松。",
          "本地音频与歌词文件不会上传到开发者服务器，完全归你所有。",
        ],
      },
      {
        id: "privacy-on-device",
        title: "本机优先，无广告无追踪",
        paragraphs: [
          "MusicPod 不含广告，也不集成第三方追踪 SDK。界面专注、轻量，让 iPhone 回归纯粹的离线随身听体验。",
        ],
      },
    ],
    faqTitle: "离线与 FLAC 播放常见问题",
    faqs: [
      {
        question: "iPhone 可以直接播放 FLAC 无损音乐吗？",
        answer: "可以。在运行 iOS 17 及以上版本的 iPhone 上，MusicPod 支持直接导入并离线播放 FLAC、WAV、AIFF、AIF、AIFC、CAF 以及 MP3、M4A、AAC。",
      },
      {
        question: "没有电脑可以把 MP3 / FLAC 放进 iPhone 听歌吗？",
        answer: "可以。先将音频保存到 iPhone「文件」App，再在 MusicPod 的「本地音乐」中点击 + 号，使用「选择文件」或「选择文件夹」即可在本机完成导入。",
      },
      {
        question: "为什么 NCM、QMC 或 KGM 文件无法导入？",
        answer: "NCM、QMC、KGM 属于受加密保护的平台专有格式，MusicPod 仅支持标准未加密音频格式（如 MP3、FLAC、M4A、WAV、AIFF 等）。",
      },
    ],
    mentions: ["FLAC", "MP3", "WAV", "AIFF", "M4A", "LRC", "iPhone"],
  },
  "zh-tw": {
    slug: "offline-music-player",
    navLabel: "離線本機 FLAC",
    cardSummary: "免電腦同步，直接從 iPhone「檔案」App 匯入 MP3、FLAC、WAV 與 LRC 同步歌詞離線播放。",
    eyebrow: "iPhone 離線本機無損音樂播放器",
    meta: {
      title: "iPhone 離線本機音樂與 FLAC 無損播放器（免電腦）— MusicPod",
      description: "無需電腦或訂閱，直接從 iPhone「檔案」App 匯入 MP3、FLAC、WAV、AIFF、M4A、CAF 歌曲或整個資料夾，支援 LRC 同步歌詞與經典 iPod 轉盤離線播放。",
      social: "免電腦同步，在 iPhone 上用 MusicPod 離線聆聽 FLAC/MP3 與 LRC 歌詞。",
    },
    h1: "iPhone 離線本機與 FLAC 無損播放器，免電腦同步",
    intro: "直接從 iPhone 內建的「檔案」App 匯入單曲或整個專輯資料夾，用經典 iPod 轉盤介面離線播放 FLAC、WAV、AIFF、MP3 音訊，並支援 LRC 同步歌詞，無需電腦同步或串流訂閱。",
    comparison: {
      id: "supported-formats",
      title: "支援的音訊與歌詞格式",
      intro: "音訊複製到 MusicPod 後即可隨時離線播放，檔案僅留存在你的 iPhone 本機。",
      headers: ["類型", "支援格式", "說明"],
      rows: [
        ["無損音訊", "FLAC、WAV、AIFF、AIF、AIFC、CAF", "無需轉檔即可直接在 iPhone 上離線播放。"],
        ["常見音訊", "MP3、M4A、AAC", "支援單曲選取與整個資料夾批次匯入。"],
        ["同步歌詞", "LRC 歌詞檔案", "本機離線曲目也能顯示動態同步歌詞。"],
        ["不支援格式", "受保護下載、NCM、QMC、KGM", "加密或具 DRM 保護的專屬檔案無法匯入。"],
      ],
    },
    sections: [
      {
        id: "import-without-computer",
        title: "免電腦將 MP3 與 FLAC 匯入 iPhone 的步驟",
        paragraphs: [
          "不必連接電腦同步。只要把音訊儲存在 iPhone「檔案」App，就能直接在手機上匯入 MusicPod。",
        ],
        steps: [
          "將 MP3、FLAC、WAV 或 M4A 檔案（及 LRC 歌詞）儲存在 iPhone「檔案」App 中。",
          "打開 MusicPod 的「本機音樂」，點選 + 按鈕進入「匯入音樂」。",
          "點選「選擇檔案」挑選單曲，或使用「選擇資料夾」一次匯入整個專輯資料夾。",
          "匯入完成後即可在「本機音樂」以轉盤或 Cover Flow 離線播放。",
        ],
        scene: "classic",
      },
      {
        id: "lrc-lyrics-offline",
        title: "離線聆聽與 LRC 同步歌詞",
        paragraphs: [
          "匯入後的曲目完全儲存在本機，搭機、通勤或無網路環境都能安心聆聽，並支援顯示 LRC 同步歌詞。",
        ],
        items: [
          "無需註冊帳號，也不需訂閱 Apple Music 或 Spotify。",
          "支援整個資料夾匯入，整理個人曲庫更直覺。",
          "本機音訊與歌詞絕不上傳至開發者伺服器。",
        ],
      },
      {
        id: "privacy-on-device",
        title: "重視隱私，無廣告無追蹤",
        paragraphs: [
          "MusicPod 不含廣告且無第三方追蹤 SDK，讓你的音樂完全留在你的 iPhone 上。",
        ],
      },
    ],
    faqTitle: "離線與 FLAC 播放常見問題",
    faqs: [
      {
        question: "iPhone 能否直接播放 FLAC 無損音樂？",
        answer: "可以。MusicPod 支援在 iOS 17 以上版本的 iPhone 直接匯入並離線播放 FLAC、WAV、AIFF、AIF、AIFC、CAF、MP3、M4A 與 AAC。",
      },
      {
        question: "沒有電腦可以把 MP3 或 FLAC 匯入 iPhone 嗎？",
        answer: "可以。只要先將檔案放入「檔案」App，再從 MusicPod 的「本機音樂」點選 + 並選擇檔案或資料夾即可匯入。",
      },
      {
        question: "本機離線音樂支援 LRC 歌詞嗎？",
        answer: "支援。匯入的本機音訊可搭配 LRC 檔案於離線狀態顯示同步歌詞。",
      },
    ],
    mentions: ["FLAC", "MP3", "WAV", "AIFF", "M4A", "LRC", "iPhone"],
  },
  ja: {
    slug: "offline-music-player",
    navLabel: "オフライン FLAC・MP3",
    cardSummary: "PC 不要で iPhone の「ファイル」から FLAC・MP3 フォルダを読み込み、LRC 同期歌詞つきでオフライン再生。",
    eyebrow: "iPhone 向けオフライン FLAC・ローカル音楽プレーヤー",
    meta: {
      title: "iPhone オフライン FLAC・MP3 音楽プレーヤー（PC不要）— MusicPod",
      description: "PC 同期やサブスク不要。iPhone の「ファイル」アプリから FLAC・MP3・WAV・AIFF・M4A・CAF やフォルダを読み込み、LRC 同期歌詞つきでオフライン再生。",
      social: "PC 不要で iPhone に FLAC・MP3 を取り込んでオフライン再生。",
    },
    h1: "PC 不要の iPhone オフライン FLAC・MP3 音楽プレーヤー",
    intro: "iPhone の「ファイル」アプリにある曲やアルバムフォルダを MusicPod へ直接読み込み、FLAC・WAV・AIFF・MP3 をオフラインで再生。LRC 同期歌詞にも対応し、アカウント登録やサブスク契約は一切不要です。",
    comparison: {
      id: "supported-formats",
      title: "対応する音声・歌詞フォーマット",
      intro: "読み込んだファイルは iPhone 内の MusicPod に保存され、オフライン環境でも再生できます。",
      headers: ["カテゴリ", "対応形式", "詳細"],
      rows: [
        ["ロスレス音声", "FLAC, WAV, AIFF, AIF, AIFC, CAF", "変換なしでそのまま iPhone でオフライン再生可能。"],
        ["標準音声", "MP3, M4A, AAC", "1 曲ずつでもフォルダ単位でもまとめて読み込み可能。"],
        ["同期歌詞", "LRC ファイル", "ローカル音楽の再生位置に合わせて歌詞を同期表示。"],
        ["非対応形式", "保護されたダウンロード、NCM・QMC・KGM", "DRM 保護・暗号化形式には対応していません。"],
      ],
    },
    sections: [
      {
        id: "import-without-computer",
        title: "PC なしで FLAC・MP3 を iPhone に読み込む手順",
        paragraphs: [
          "iTunes や Finder との同期は不要です。iPhone の「ファイル」アプリに保存した音声ファイルやフォルダを、MusicPod から直接取り込めます。",
        ],
        steps: [
          "MP3・FLAC・WAV・M4A ファイル（および LRC 歌詞）を iPhone の「ファイル」アプリに保存します。",
          "MusicPod で「ローカル音楽」を開き、+ ボタンから「音楽を読み込む」を開きます。",
          "「ファイルを選択」または「フォルダを選択」をタップして取り込みます。",
          "読み込みが終わったら、クリックホイールや Cover Flow でオフライン再生できます。",
        ],
        scene: "classic",
      },
      {
        id: "lrc-lyrics-offline",
        title: "完全オフライン再生と LRC 同期歌詞",
        paragraphs: [
          "取り込んだ音楽は端末内に保存されるため、機内モードや地下鉄でも途切れず再生でき、LRC 同期歌詞もオフラインで表示されます。",
        ],
        items: [
          "アカウント登録やストリーミング契約は不要。",
          "アルバムフォルダごとの一括取り込みに対応。",
          "音声ファイルや歌詞が開発者サーバーへアップロードされることはありません。",
        ],
      },
      {
        id: "privacy-on-device",
        title: "広告なし・端末内完結のプライバシー設計",
        paragraphs: [
          "MusicPod には広告や第三者トラッキング SDK が一切なく、ローカル音源を安心して管理・再生できます。",
        ],
      },
    ],
    faqTitle: "オフライン・FLAC 再生のよくある質問",
    faqs: [
      {
        question: "iPhone で FLAC を変換せずに再生できますか？",
        answer: "はい。iOS 17 以降の iPhone で FLAC・WAV・AIFF・AIF・AIFC・CAF・MP3・M4A・AAC をそのまま読み込み、オフライン再生できます。",
      },
      {
        question: "パソコンなしで MP3 や FLAC を入れられますか？",
        answer: "はい。iPhone の「ファイル」アプリに音声を保存し、MusicPod の「ローカル音楽」→ + ボタンからファイルまたはフォルダを選択するだけで取り込めます。",
      },
      {
        question: "ローカル音楽で LRC 同期歌詞は表示されますか？",
        answer: "はい。LRC 形式の同期歌詞ファイルに対応しており、オフラインのまま再生に合わせて表示されます。",
      },
    ],
    mentions: ["FLAC", "MP3", "WAV", "AIFF", "M4A", "LRC", "iPhone"],
  },
  ko: {
    slug: "offline-music-player",
    navLabel: "오프라인 FLAC · MP3",
    cardSummary: "PC 없이 iPhone 파일 앱에서 FLAC, MP3, WAV 폴더와 LRC 가사를 가져와 오프라인으로 감상하세요.",
    eyebrow: "iPhone 오프라인 FLAC · 로컬 음악 플레이어",
    meta: {
      title: "PC 없이 쓰는 iPhone 오프라인 FLAC · MP3 플레이어 — MusicPod",
      description: "컴퓨터 동기화나 구독 없이 iPhone 파일 앱에서 FLAC, MP3, WAV, AIFF, M4A, CAF 파일과 폴더를 가져와 LRC 동기화 가사와 함께 오프라인으로 재생하세요.",
      social: "PC 없이 iPhone에 FLAC · MP3 폴더를 가져와 오프라인으로 감상하세요.",
    },
    h1: "PC 없이 쓰는 iPhone 오프라인 FLAC · MP3 음악 플레이어",
    intro: "iPhone의 파일 앱에서 노래나 앨범 폴더를 MusicPod로 바로 가져오세요. 계정이나 구독 없이 FLAC, WAV, AIFF, MP3 무손실·로컬 음악과 LRC 동기화 가사를 오프라인으로 감상할 수 있습니다.",
    comparison: {
      id: "supported-formats",
      title: "지원 오디오 및 가사 형식",
      intro: "가져온 오디오는 iPhone의 MusicPod 내부에 저장되어 인터넷 없이도 언제든 재생됩니다.",
      headers: ["구분", "지원 형식", "설명"],
      rows: [
        ["무손실 오디오", "FLAC, WAV, AIFF, AIF, AIFC, CAF", "별도 변환 없이 iPhone에서 바로 오프라인 재생."],
        ["일반 오디오", "MP3, M4A, AAC", "개별 파일 또는 전체 폴더를 파일 앱에서 한 번에 가져오기."],
        ["동기화 가사", "LRC 파일", "로컬 오프라인 음악 재생에 맞춰 가사 표시."],
        ["미지원 형식", "보호된 다운로드, NCM, QMC, KGM", "암호화되거나 DRM으로 보호된 파일은 가져올 수 없음."],
      ],
    },
    sections: [
      {
        id: "import-without-computer",
        title: "컴퓨터 없이 iPhone에 MP3 · FLAC 넣는 방법",
        paragraphs: [
          "iTunes나 Finder 동기화가 필요하지 않습니다. iPhone 파일 앱에 저장한 오디오 파일이나 폴더를 MusicPod에서 바로 가져오세요.",
        ],
        steps: [
          "MP3, FLAC, WAV, M4A 파일(및 LRC 가사)을 iPhone의 파일 앱에 저장합니다.",
          "MusicPod에서 로컬 음악을 열고 + 버튼을 눌러 음악 가져오기를 엽니다.",
          "파일 선택으로 곡을 고르거나 폴더 선택으로 앨범 폴더 전체를 가져옵니다.",
          "가져오기가 완료되면 클릭 휠이나 Cover Flow로 오프라인 재생합니다.",
        ],
        scene: "classic",
      },
      {
        id: "lrc-lyrics-offline",
        title: "완전 오프라인 재생과 LRC 동기화 가사",
        paragraphs: [
          "가져온 음악은 기기에 저장되므로 비행기나 지하철에서도 끊김 없이 들을 수 있으며 LRC 동기화 가사도 오프라인에서 작동합니다.",
        ],
        items: [
          "계정 로그인이나 스트리밍 구독이 필요 없습니다.",
          "폴더 단위 가져오기로 앨범 정리가 간편합니다.",
          "가져온 오디오와 LRC 파일은 개발자 서버로 전송되지 않습니다.",
        ],
      },
      {
        id: "privacy-on-device",
        title: "기기 내 보관을 원칙으로 하는 프라이버시",
        paragraphs: [
          "광고와 타사 추적 SDK가 없어 개인 오프라인 음악 보관함을 안전하고 깔끔하게 감상할 수 있습니다.",
        ],
      },
    ],
    faqTitle: "오프라인 · FLAC 플레이어 FAQ",
    faqs: [
      {
        question: "iPhone에서 FLAC 파일을 변환 없이 재생할 수 있나요?",
        answer: "네. iOS 17 이상 iPhone에서 FLAC, WAV, AIFF, AIF, AIFC, CAF, MP3, M4A, AAC 파일을 그대로 가져와 오프라인 재생할 수 있습니다.",
      },
      {
        question: "컴퓨터 없이 iPhone에 MP3나 FLAC을 추가할 수 있나요?",
        answer: "네. iPhone 파일 앱에 오디오를 저장한 뒤 MusicPod의 로컬 음악에서 + 버튼을 눌러 파일 또는 폴더를 선택하면 바로 가져옵니다.",
      },
      {
        question: "로컬 음악에 LRC 동기화 가사를 지원하나요?",
        answer: "네. LRC 가사 파일을 지원해 오프라인 상태에서도 재생에 맞춰 가사를 볼 수 있습니다.",
      },
    ],
    mentions: ["FLAC", "MP3", "WAV", "AIFF", "M4A", "LRC", "iPhone"],
  },
  es: {
    slug: "offline-music-player",
    navLabel: "FLAC y MP3 sin conexión",
    cardSummary: "Importa MP3, FLAC, WAV y carpetas desde la app Archivos del iPhone con letras LRC, sin ordenador.",
    eyebrow: "Reproductor FLAC y música local sin conexión para iPhone",
    meta: {
      title: "Reproductor FLAC y MP3 sin conexión para iPhone (sin ordenador) — MusicPod",
      description: "Reproduce FLAC, MP3, M4A, WAV, AIFF y CAF sin conexión en iPhone sin ordenador ni suscripción. Importa carpetas desde la app Archivos con letras sincronizadas LRC.",
      social: "Importa carpetas MP3 y FLAC directamente en tu iPhone y escúchalas sin conexión.",
    },
    h1: "Reproductor de música FLAC y MP3 sin conexión para iPhone, sin ordenador",
    intro: "Importa canciones o carpetas enteras directamente desde la app Archivos del iPhone a MusicPod. Escucha audio sin pérdida FLAC, WAV, AIFF o MP3 sin conexión y con letras sincronizadas LRC — sin iTunes, sin cuenta y sin suscripción.",
    comparison: {
      id: "supported-formats",
      title: "Formatos de audio y letras compatibles",
      intro: "MusicPod guarda una copia local en tu iPhone para que puedas escuchar sin internet en cualquier lugar.",
      headers: ["Categoría", "Formatos", "Notas"],
      rows: [
        ["Audio sin pérdida", "FLAC, WAV, AIFF, AIF, AIFC, CAF", "Reproducción directa sin conexión en iPhone sin convertir archivos."],
        ["Audio estándar", "MP3, M4A, AAC", "Importa pistas sueltas o carpetas completas desde la app Archivos."],
        ["Letras sincronizadas", "Archivos LRC", "Muestra la letra en sincronía con tus pistas locales."],
        ["No compatibles", "Descargas protegidas, NCM, QMC, KGM", "Los archivos cifrados o con DRM no se pueden importar."],
      ],
    },
    sections: [
      {
        id: "import-without-computer",
        title: "Cómo importar MP3 y FLAC al iPhone sin ordenador",
        paragraphs: [
          "No necesitas ordenador ni sincronizar con iTunes. Guarda tu música en la app Archivos del iPhone e impórtala directamente dentro de MusicPod.",
        ],
        steps: [
          "Guarda tus archivos MP3, FLAC, WAV o M4A (y letras LRC) en la app Archivos del iPhone.",
          "Abre Música local en MusicPod y toca + para abrir Importar música.",
          "Elige archivos individuales o selecciona una carpeta entera para importarla de una vez.",
          "Al finalizar, navega y reproduce sin conexión con la rueda de clic o Cover Flow.",
        ],
        scene: "classic",
      },
      {
        id: "lrc-lyrics-offline",
        title: "Escucha offline con letras LRC sincronizadas",
        paragraphs: [
          "Una vez importados, tus archivos permanecen en el iPhone para escuchar en vuelos, metro o modo avión, con soporte para letras LRC sincronizadas.",
        ],
        items: [
          "Funciona totalmente sin conexión, sin cuenta ni suscripción.",
          "Importación por carpetas sin depender de un ordenador.",
          "Tus archivos locales y letras nunca se suben a servidores del desarrollador.",
        ],
      },
      {
        id: "privacy-on-device",
        title: "Privado y en tu dispositivo",
        paragraphs: [
          "Sin cuenta de MusicPod, sin anuncios y sin rastreadores de terceros: tu colección offline es completamente tuya.",
        ],
      },
    ],
    faqTitle: "Preguntas sobre música offline y FLAC",
    faqs: [
      {
        question: "¿Puedo reproducir archivos FLAC en iPhone sin convertirlos?",
        answer: "Sí. MusicPod importa y reproduce FLAC junto con MP3, M4A, AAC, WAV, AIFF, AIF, AIFC y CAF directamente en iPhone con iOS 17 o posterior.",
      },
      {
        question: "¿Puedo pasar música MP3 o FLAC al iPhone sin ordenador?",
        answer: "Sí. Guarda las pistas o carpetas en la app Archivos del iPhone, abre Música local en MusicPod, toca + e impórtalas directamente.",
      },
      {
        question: "¿Admite letras sincronizadas LRC para música local?",
        answer: "Sí. MusicPod muestra letras sincronizadas desde archivos LRC para tus canciones locales sin necesidad de conexión.",
      },
    ],
    mentions: ["FLAC", "MP3", "WAV", "AIFF", "M4A", "LRC", "iPhone"],
  },
  fr: {
    slug: "offline-music-player",
    navLabel: "FLAC et MP3 hors ligne",
    cardSummary: "Importez MP3, FLAC, WAV et dossiers depuis l’app Fichiers de l’iPhone avec paroles LRC, sans ordinateur.",
    eyebrow: "Lecteur FLAC et musique locale hors ligne pour iPhone",
    meta: {
      title: "Lecteur FLAC et MP3 hors ligne pour iPhone (sans ordinateur) — MusicPod",
      description: "Écoutez vos fichiers FLAC, MP3, M4A, WAV, AIFF et CAF hors ligne sur iPhone sans ordinateur ni abonnement. Importez des dossiers depuis Fichiers avec paroles LRC.",
      social: "Importez vos dossiers MP3 et FLAC directement sur iPhone pour écouter hors ligne.",
    },
    h1: "Lecteur de musique FLAC et MP3 hors ligne pour iPhone, sans ordinateur",
    intro: "Importez des morceaux ou des dossiers complets directement depuis l’app Fichiers de votre iPhone dans MusicPod. Écoutez vos fichiers FLAC, WAV, AIFF ou MP3 hors ligne avec paroles synchronisées LRC — sans ordinateur, sans compte et sans abonnement.",
    comparison: {
      id: "supported-formats",
      title: "Formats audio et paroles pris en charge",
      intro: "Les fichiers importés sont copiés localement sur votre iPhone pour une lecture hors ligne fiable.",
      headers: ["Catégorie", "Formats", "Détails"],
      rows: [
        ["Audio sans perte", "FLAC, WAV, AIFF, AIF, AIFC, CAF", "Lecture directe hors ligne sur iPhone sans conversion préalable."],
        ["Audio standard", "MP3, M4A, AAC", "Importez des titres individuels ou des dossiers complets depuis Fichiers."],
        ["Paroles synchronisées", "Fichiers LRC", "Affiche les paroles en rythme avec vos morceaux locaux."],
        ["Non pris en charge", "Téléchargements protégés, NCM, QMC, KGM", "Les formats chiffrés ou protégés par DRM ne sont pas importables."],
      ],
    },
    sections: [
      {
        id: "import-without-computer",
        title: "Importer des MP3 et FLAC sur iPhone sans ordinateur",
        paragraphs: [
          "Plus besoin d’iTunes ni de synchronisation sur ordinateur : placez vos fichiers dans l’app Fichiers de l’iPhone et importez-les directement dans MusicPod.",
        ],
        steps: [
          "Enregistrez vos fichiers MP3, FLAC, WAV ou M4A (et paroles LRC) dans l’app Fichiers de l’iPhone.",
          "Ouvrez Musique locale dans MusicPod et touchez + pour ouvrir Importer de la musique.",
          "Touchez Choisir des fichiers ou Choisir un dossier pour importer tout un album.",
          "Une fois l’importation terminée, écoutez hors ligne avec la molette ou Cover Flow.",
        ],
        scene: "classic",
      },
      {
        id: "lrc-lyrics-offline",
        title: "Écoute hors connexion et paroles LRC",
        paragraphs: [
          "Une fois importés, vos titres restent accessibles en avion, dans le métro ou sans réseau, accompagnés des paroles synchronisées LRC.",
        ],
        items: [
          "Fonctionne 100 % hors ligne, sans compte ni abonnement.",
          "Importation par dossier pratique pour des albums complets.",
          "Vos fichiers audio et LRC restent sur votre iPhone et ne sont jamais envoyés sur nos serveurs.",
        ],
      },
      {
        id: "privacy-on-device",
        title: "Respectueux de votre vie privée",
        paragraphs: [
          "Sans compte MusicPod, sans publicité et sans suivi tiers : votre bibliothèque hors ligne reste uniquement sur votre appareil.",
        ],
      },
    ],
    faqTitle: "FAQ musique hors ligne et FLAC",
    faqs: [
      {
        question: "Puis-je lire des fichiers FLAC sur iPhone sans les convertir ?",
        answer: "Oui. MusicPod importe et lit directement les formats FLAC, WAV, AIFF, AIF, AIFC, CAF, MP3, M4A et AAC sur iPhone sous iOS 17 ou version ultérieure.",
      },
      {
        question: "Comment ajouter des MP3 ou FLAC sur iPhone sans ordinateur ?",
        answer: "Placez vos fichiers ou dossiers dans l’app Fichiers de l’iPhone, ouvrez Musique locale dans MusicPod, touchez + et sélectionnez vos fichiers ou un dossier.",
      },
      {
        question: "MusicPod affiche-t-il les paroles LRC hors ligne ?",
        answer: "Oui. Les fichiers de paroles synchronisées LRC fonctionnent hors connexion avec votre musique locale importée.",
      },
    ],
    mentions: ["FLAC", "MP3", "WAV", "AIFF", "M4A", "LRC", "iPhone"],
  },
  de: {
    slug: "offline-music-player",
    navLabel: "Offline FLAC & MP3",
    cardSummary: "Importiere MP3, FLAC, WAV und ganze Ordner aus der iPhone Dateien-App mit LRC-Liedtexten — ohne Computer.",
    eyebrow: "Offline FLAC- & lokaler Musikplayer fürs iPhone",
    meta: {
      title: "Offline FLAC- & MP3-Player fürs iPhone (ohne Computer) — MusicPod",
      description: "Spiele FLAC, MP3, M4A, WAV, AIFF und CAF offline auf dem iPhone ohne Computer und ohne Abo ab. Ordner direkt aus der Dateien-App mit LRC-Liedtexten importieren.",
      social: "MP3- und FLAC-Ordner direkt auf dem iPhone importieren und offline hören.",
    },
    h1: "Offline FLAC- & MP3-Musikplayer fürs iPhone — ganz ohne Computer",
    intro: "Importiere Songs oder ganze Albenordner direkt aus der Dateien-App deines iPhones in MusicPod. Höre verlustfreies FLAC, WAV, AIFF oder MP3 komplett offline mit synchronisierten LRC-Liedtexten — ohne iTunes, ohne Konto und ohne Streaming-Abo.",
    comparison: {
      id: "supported-formats",
      title: "Unterstützte Audio- und Liedtextformate",
      intro: "Importierte Dateien werden lokal auf deinem iPhone gespeichert, sodass deine Musik jederzeit offline verfügbar bleibt.",
      headers: ["Kategorie", "Formate", "Hinweise"],
      rows: [
        ["Verlustfreies Audio", "FLAC, WAV, AIFF, AIF, AIFC, CAF", "Direkte Offline-Wiedergabe auf dem iPhone ohne vorheriges Konvertieren."],
        ["Standard-Audio", "MP3, M4A, AAC", "Einzelne Titel oder ganze Ordner direkt aus der Dateien-App importieren."],
        ["Liedtexte", "LRC-Dateien", "Zeigt zeitlich synchronisierte Liedtexte für lokale Songs an."],
        ["Nicht unterstützt", "Geschützte Downloads, NCM, QMC, KGM", "Verschlüsselte oder DRM-geschützte Dateien können nicht importiert werden."],
      ],
    },
    sections: [
      {
        id: "import-without-computer",
        title: "MP3 & FLAC ohne Computer aufs iPhone importieren",
        paragraphs: [
          "Kein PC, kein Mac, kein Finder-Sync nötig: Speichere deine Audiodateien in der Dateien-App auf dem iPhone und importiere sie direkt in MusicPod.",
        ],
        steps: [
          "Speichere deine MP3-, FLAC-, WAV- oder M4A-Dateien (sowie LRC-Texte) in der iPhone Dateien-App.",
          "Öffne Lokale Musik in MusicPod und tippe auf +, um Musik importieren zu öffnen.",
          "Wähle Dateien auswählen für einzelne Songs oder Ordner auswählen für ganze Alben.",
          "Nach dem Import spielst du deine Musik offline mit Click Wheel oder Cover Flow ab.",
        ],
        scene: "classic",
      },
      {
        id: "lrc-lyrics-offline",
        title: "Offline hören mit synchronisierten LRC-Texten",
        paragraphs: [
          "Einmal importiert, bleiben deine Titel lokal auf dem iPhone — ideal für Flüge, Zugfahrten und den Flugmodus, inklusive LRC-Liedtexten.",
        ],
        items: [
          "Komplett offline nutzbar — ohne Konto und ohne Streaming-Abo.",
          "Ordner-Import spart Zeit bei ganzen Alben.",
          "Deine Audiodateien und LRC-Texte verlassen dein iPhone nicht.",
        ],
      },
      {
        id: "privacy-on-device",
        title: "Privat und werbefrei",
        paragraphs: [
          "Ohne MusicPod-Konto, ohne Werbung und ohne Tracking-SDKs gehört deine Offline-Mediathek allein dir.",
        ],
      },
    ],
    faqTitle: "Häufige Fragen zu Offline & FLAC",
    faqs: [
      {
        question: "Kann ich FLAC-Dateien auf dem iPhone ohne Konvertierung abspielen?",
        answer: "Ja. MusicPod importiert und spielt FLAC sowie MP3, M4A, AAC, WAV, AIFF, AIF, AIFC und CAF direkt auf dem iPhone ab iOS 17 ab.",
      },
      {
        question: "Kann ich MP3 und FLAC ohne Computer aufs iPhone bringen?",
        answer: "Ja. Lege die Dateien oder Ordner in der iPhone Dateien-App ab, öffne Lokale Musik in MusicPod, tippe auf + und importiere sie direkt.",
      },
      {
        question: "Unterstützt MusicPod LRC-Liedtexte für lokale Musik?",
        answer: "Ja. Synchronisierte Liedtexte aus LRC-Dateien werden offline gemeinsam mit deinen lokalen Titeln angezeigt.",
      },
    ],
    mentions: ["FLAC", "MP3", "WAV", "AIFF", "M4A", "LRC", "iPhone"],
  },
  "pt-br": {
    slug: "offline-music-player",
    navLabel: "FLAC e MP3 offline",
    cardSummary: "Importe MP3, FLAC, WAV e pastas direto do app Arquivos do iPhone com letras LRC — sem computador.",
    eyebrow: "Player FLAC e música offline para iPhone",
    meta: {
      title: "Player FLAC e MP3 offline para iPhone (sem computador) — MusicPod",
      description: "Ouça FLAC, MP3, M4A, WAV, AIFF e CAF offline no iPhone sem computador nem assinatura. Importe pastas do app Arquivos com letras sincronizadas em LRC.",
      social: "Importe pastas MP3 e FLAC direto no iPhone para ouvir offline com letras LRC.",
    },
    h1: "Player de música FLAC e MP3 offline para iPhone, sem computador",
    intro: "Importe músicas ou pastas inteiras direto do app Arquivos do iPhone para o MusicPod. Ouça áudio sem perdas em FLAC, WAV, AIFF ou MP3 totalmente offline e com letras sincronizadas em LRC — sem iTunes, sem conta e sem assinatura.",
    comparison: {
      id: "supported-formats",
      title: "Formatos de áudio e letras compatíveis",
      intro: "Os arquivos importados ficam salvos localmente no seu iPhone para reprodução offline em qualquer lugar.",
      headers: ["Categoria", "Formatos", "Detalhes"],
      rows: [
        ["Áudio sem perdas", "FLAC, WAV, AIFF, AIF, AIFC, CAF", "Reprodução offline direta no iPhone sem precisar converter."],
        ["Áudio padrão", "MP3, M4A, AAC", "Importe faixas individuais ou pastas completas do app Arquivos."],
        ["Letras sincronizadas", "Arquivos LRC", "Exibe a letra em sincronia com suas músicas locais."],
        ["Não compatíveis", "Downloads protegidos, NCM, QMC, KGM", "Arquivos criptografados ou com DRM não podem ser importados."],
      ],
    },
    sections: [
      {
        id: "import-without-computer",
        title: "Como importar MP3 e FLAC para o iPhone sem computador",
        paragraphs: [
          "Você não precisa de computador nem sincronização via iTunes. Basta salvar as faixas no app Arquivos do iPhone e importar direto no MusicPod.",
        ],
        steps: [
          "Salve seus arquivos MP3, FLAC, WAV ou M4A (e letras LRC) no app Arquivos do iPhone.",
          "Abra Música local no MusicPod e toque em + para abrir Importar músicas.",
          "Toque em Escolher arquivos para faixas avulsas ou Escolher uma pasta para importar um álbum inteiro.",
          "Quando terminar, navegue e ouça offline usando a click wheel ou o Cover Flow.",
        ],
        scene: "classic",
      },
      {
        id: "lrc-lyrics-offline",
        title: "Reprodução offline com letras LRC sincronizadas",
        paragraphs: [
          "Depois de importadas, suas músicas ficam no iPhone para ouvir em voos, metrô ou modo avião, com letras LRC sincronizadas.",
        ],
        items: [
          "Funciona 100% offline, sem login e sem assinatura de streaming.",
          "Importação de pastas inteiras direto no aparelho.",
          "Seus áudios locais e letras nunca são enviados para servidores do desenvolvedor.",
        ],
      },
      {
        id: "privacy-on-device",
        title: "Privacidade no próprio aparelho",
        paragraphs: [
          "Sem conta no MusicPod, sem anúncios e sem rastreamento de terceiros: sua biblioteca local fica apenas no seu iPhone.",
        ],
      },
    ],
    faqTitle: "Dúvidas sobre música offline e FLAC",
    faqs: [
      {
        question: "Posso tocar arquivos FLAC no iPhone sem converter?",
        answer: "Sim. O MusicPod importa e reproduz FLAC, MP3, M4A, AAC, WAV, AIFF, AIF, AIFC e CAF diretamente no iPhone com iOS 17 ou posterior.",
      },
      {
        question: "Consigo adicionar MP3 e FLAC no iPhone sem computador?",
        answer: "Sim. Salve as faixas ou pastas no app Arquivos do iPhone, abra Música local no MusicPod, toque em + e importe direto no aparelho.",
      },
      {
        question: "O MusicPod suporta letras sincronizadas LRC offline?",
        answer: "Sim. Arquivos LRC funcionam totalmente offline para suas músicas locais importadas.",
      },
    ],
    mentions: ["FLAC", "MP3", "WAV", "AIFF", "M4A", "LRC", "iPhone"],
  },
};
