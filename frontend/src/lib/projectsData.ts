export interface LocalizedProject {
  id: string;
  slug: string;
  category: "scraping" | "backend" | "data" | "fullstack";
  title: {
    tr: string;
    en: string;
  };
  shortDescription: {
    tr: string;
    en: string;
  };
  problemStatement: {
    tr: string;
    en: string;
  };
  solutionArchitecture: {
    tr: string;
    en: string;
  };
  techStack: string[];
  metrics: Record<string, string>;
  githubUrl: string;
  liveUrl: string;
  thumbnailUrl: string;
  images: string[];
  isFeatured: boolean;
  order: number;
}

export const localizedProjects: LocalizedProject[] = [
  {
    id: "3",
    slug: "bert-customer-feedback-classifier",
    category: "data",
    title: {
      tr: "FLO Group: İki Katmanlı Türkçe BERT Müşteri Geri Bildirim Sınıflandırıcısı",
      en: "FLO Group: Enterprise Dual-Layer Turkish BERT Classifier",
    },
    shortDescription: {
      tr: "Aylık 10.000+ müşteri yorumunu OpenVINO ile 4x optimize edilmiş 22 Türkçe BERT modeliyle kök nedenlerine göre sınıflandıran kurumsal NLP sistemi.",
      en: "Automated NLP system classifying 10,000+ monthly customer reviews across 22 Turkish BERT models accelerated 4x with Intel OpenVINO.",
    },
    problemStatement: {
      tr: "FLO Group bünyesinde ayda 10.000'den fazla müşteri şikayeti ve geri bildirimi ekipler tarafından manuel inceleniyor, bu durum aylık 300+ adam-saat iş kaybına yol açıyordu.",
      en: "Over 10,000 monthly customer complaints and reviews required manual triaging, causing 300+ man-hours of operational delay each month.",
    },
    solutionArchitecture: {
      tr: "11 ana sebep için 22 adet iki katmanlı Türkçe BERT modeli eğitildi. OpenVINO optimizasyonuyla CPU çıkarım süresi 4 kat hızlandırıldı. SHAP yorumlanabilirlik analizleriyle modelin F1 skoru 0.892'ye ulaştı ve operasyon ekipleri için Tkinter masaüstü GUI (.exe) olarak paketlendi.",
      en: "Trained 22 dual-layer Turkish BERT models for 11 root causes. Accelerated CPU inference 4x using OpenVINO. Boosted weighted F1 score to 0.892 with SHAP explainability and delivered as a standalone desktop GUI (.exe).",
    },
    techStack: [
      "Python 3.14",
      "BERT / HuggingFace",
      "PyTorch",
      "Intel OpenVINO",
      "Tkinter GUI",
      "SHAP",
      "Scikit-learn",
      "PyInstaller",
    ],
    metrics: {
      timeReduction: "%85 Zaman Tasarrufu",
      f1Score: "0.892 F1 Skoru",
      monthlyVolume: "10,000+ Yorum / Ay",
      engine: "OpenVINO 4x Hızlanma",
    },
    githubUrl: "https://github.com/safaksenel/NLP-BERT",
    liveUrl: "",
    thumbnailUrl: "/projects/flo-bert-altr-plot-1.png",
    images: [
      "/projects/flo-bert-altr-plot-1.png",
      "/projects/flo-bert-altr-plot-2.png",
      "/projects/flo-bert-notebook-plot-1.png",
    ],
    isFeatured: true,
    order: 1,
  },
  {
    id: "5",
    slug: "datathon-career-success-prediction",
    category: "data",
    title: {
      tr: "Google & BTK Akademi Datathon 2026: Kariyer Başarı Skoru Tahmini",
      en: "Google & BTK Akademi Datathon 2026: Career Success Prediction",
    },
    shortDescription: {
      tr: "Öğrenci profilleri ve mentor değerlendirme metinlerini işleyen çok modlu Stacking Regresyon ve Optuna optimizasyonlu makine öğrenimi çözümü.",
      en: "Multi-modal Stacking Regression pipeline processing student profiles and mentor text evaluation via Optuna Bayesian optimization.",
    },
    problemStatement: {
      tr: "Öğrencilerin akademik, teknik, staj ve serbest metin formatındaki mentor değerlendirmelerini birlikte analiz ederek sürekli kariyer başarı skorunun en düşük hata (MSE) ile tahmin edilmesi gerekiyordu.",
      en: "Predicting continuous career performance metrics with minimum MSE by extracting signals from disparate tabular and free-form mentor feedback text.",
    },
    solutionArchitecture: {
      tr: "TF-IDF ve SVD ile metin öznitelikleri çıkarıldı; OOF target encoding ve 5-Fold Cross Validation uygulandı. LightGBM ve CatBoost modelleri Optuna ile optimize edilerek Seviye-2 RidgeCV Stacking Ensemble ile birleştirildi.",
      en: "Extracted NLP features via TF-IDF and SVD, engineered cross-domain ratios, optimized LightGBM and CatBoost via Optuna, and blended predictions using RidgeCV Stacking Ensemble.",
    },
    techStack: [
      "Python 3.14",
      "LightGBM",
      "CatBoost",
      "Scikit-learn",
      "Optuna",
      "TF-IDF / NLP",
      "Pandas",
    ],
    metrics: {
      score: "0.1418 RMSE",
      validation: "5-Fold Stacking CV",
      dataset: "56.000 Satır",
      multiModal: "Tabular + Metin",
    },
    githubUrl: "https://github.com/safaksenel/datathon-career-success-prediction",
    liveUrl: "",
    thumbnailUrl: "/projects/datathon-feature-importance.png",
    images: [
      "/projects/datathon-feature-importance.png",
      "/projects/datathon-model-results.png",
      "/projects/datathon-correlation-heatmap.png",
      "/projects/datathon-target-distribution.png",
    ],
    isFeatured: true,
    order: 2,
  },
  {
    id: "blindhire",
    slug: "blindhire-ai-voice-interview-platform",
    category: "data",
    title: {
      tr: "BlindHire: Yapay Zeka Destekli Anonim Sesli Mülakat & Değerlendirme Platformu",
      en: "BlindHire: AI-Powered Anonymous Voice Interview & DEI Assessment Platform",
    },
    shortDescription: {
      tr: "Google YZTA Bootcamp bitirme projesi; Groq (Llama 3.3), RAG ve Web Audio API ile adayın teknik ve durumsal yetkinliklerini önyargısız (DEI uyumlu) ölçen sesli mülakat ajanı ve otonom İK karnesi mimarisi.",
      en: "Google YZTA Capstone project; a bias-free Conversational AI interview platform powered by Groq (Llama 3.3), RAG, and Web Audio API that conducts duplex voice interviews and auto-generates objective skill scorecards.",
    },
    problemStatement: {
      tr: "Mevcut ATS (Aday Takip Sistemleri) anahtar kelime filtreleriyle yetenekli adayları elemekte; mülakatlardaki bilinçdışı önyargılar (cinsiyet, yaş, etnik köken) liyakat odaklı işe alımı ve çeşitliliği engellemektedir.",
      en: "Traditional ATS keyword filters disqualify qualified talent arbitrarily, while unconscious interviewer bias hampers diversity, equity, and meritocratic hiring.",
    },
    solutionArchitecture: {
      tr: "Product Owner ve Sistem Mimarı olarak 5 kişilik ekiple kurgulandı. Groq Llama 3.3 ve LangChain RAG ile halüsinasyonsuz teknik soru setleri ve doğal söz kesme (interruptible) mimarisi kodlandı. Web Audio API ile adayın konuşma temposu ve duraksamaları analiz edildi; dudak senkronizasyonlu (Lip-Sync) yapay zeka avatarı, göz/odak takibi (Computer Vision) ve otomatik JSON yetkinlik karnesi (CV Scoring) FastAPI & Next.js üzerinde entegre edildi.",
      en: "Served as Product Owner & System Architect leading a 5-person agile team. Integrated Groq Llama 3.3 and LangChain RAG for hallucination-free technical inquiries with natural interruption handling. Combined Web Audio analytics, mathematical lip-sync avatar rendering, eye-tracking attention metrics, and automated scorecard generation on FastAPI & Next.js.",
    },
    techStack: [
      "Python (FastAPI)",
      "LangChain & RAG",
      "Groq (Llama 3.3)",
      "Web Audio API",
      "Computer Vision",
      "Next.js & TypeScript",
      "Prisma / PostgreSQL",
      "Docker / Render",
    ],
    metrics: {
      role: "Product Owner & Mimar",
      latency: "<400ms Sesli Yanıt",
      architecture: "LangChain RAG + Duplex Voice",
      biasFree: "%100 DEI Uyumlu / Bias-Free",
    },
    githubUrl: "https://github.com/safaksenel/BlindHire",
    liveUrl: "",
    thumbnailUrl: "/projects/blindhire-interface.png",
    images: [
      "/projects/blindhire-interface.png",
      "/projects/blindhire-avatar.png",
    ],
    isFeatured: true,
    order: 3,
  },
  {
    id: "copilot",
    slug: "agentic-datascience-copilot",
    category: "data",
    title: {
      tr: "Agentic Copilot: Çok Ajanlı Veri Bilimi & Güvenli Kod Yürütme Motoru",
      en: "Agentic Copilot: Multi-Agent Data Science & Sandboxed Code Interpreter",
    },
    shortDescription: {
      tr: "LangGraph durum grafiği, DuckDB bellek-içi OLAP motoru, AST-doğrulamalı güvenli Python çalıştırma ortamı ve kendi kendini onaran yansıma döngüleriyle çalışan otonom veri analisti.",
      en: "Autonomous data science copilot powered by LangGraph state graphs, DuckDB in-memory OLAP analytics, AST-verified sandboxed Python code execution, and self-healing reflection loops.",
    },
    problemStatement: {
      tr: "Büyük kurumsal veri kümelerinde iş zekası sorgularını doğal dilden SQL'e çevirmek, güvenli Python kodu koşturmak ve syntax/runtime hatalarını insan müdahalesi olmadan gidermek karmaşık bir mimari gerektiriyordu.",
      en: "Translating natural language queries into accurate OLAP SQL, running untrusted Python data analytics securely, and recovering from syntax/runtime errors without human intervention required a stateful, resilient multi-agent architecture.",
    },
    solutionArchitecture: {
      tr: "LangGraph ile Query Router, SQL Generator, DuckDB Executor, AST Kod Doğrulayıcı ve Explainer ajanları kurgulandı. DuckDB ile sıfır disk G/Ç süresi yakalandı; AST ziyaretçisiyle tehlikeli sistem çağrıları engellendi; hata durumunda yansıma (reflection) döngüsüyle kod otomatik düzeltildi. FastAPI REST API ve Swagger UI ile sunuldu.",
      en: "Engineered a stateful LangGraph multi-agent graph with Query Router, SQL Synthesizer, DuckDB OLAP engine, AST Node Visitor security sandbox, and Explainer Agent. Implemented self-healing reflection loops that autonomously debug Python/SQL errors, served via FastAPI REST endpoints and Swagger UI.",
    },
    techStack: [
      "Python 3.14",
      "LangGraph",
      "DuckDB OLAP",
      "FastAPI",
      "Python AST Sandbox",
      "Pydantic v2",
      "Streamlit",
      "Docker Compose",
      "Pytest",
    ],
    metrics: {
      latency: "3.42ms DuckDB OLAP",
      security: "AST Safe Sandbox",
      resilience: "Self-Healing Reflection",
      architecture: "LangGraph Multi-Agent",
    },
    githubUrl: "https://github.com/safaksenel/agentic-datascience-copilot",
    liveUrl: "",
    thumbnailUrl: "/projects/agentic-copilot-swagger.png",
    images: [
      "/projects/agentic-copilot-swagger.png",
      "/projects/agentic-copilot.svg",
    ],
    isFeatured: true,
    order: 4,
  },
  {
    id: "4",
    slug: "telco-churn-mlops-api",
    category: "data",
    title: {
      tr: "Telco Müşteri Terk Tahmini (Churn), MLOps & REST API",
      en: "Telco Customer Churn Prediction MLOps & REST API",
    },
    shortDescription: {
      tr: "10 makine öğrenimi modelinin Soft Voting Ensemble kombinasyonuyla 0.8422 ROC-AUC başarımı yakalayan ve Docker üzerinde koşan mikrosaniye gecikmeli API.",
      en: "Production MLOps pipeline serving an Optuna-tuned Soft Voting Ensemble (0.8422 ROC-AUC) with sub-millisecond FastAPI endpoints deployed on Docker.",
    },
    problemStatement: {
      tr: "Telekom operatörlerinde müşteri kaybı riskini erken aşamada tespit edememek büyük gelir kaybına yol açıyor, ML modellerinin gerçek zamanlı servis edilmesi zorluk yaratıyordu.",
      en: "Inability to predict customer churn early resulted in revenue loss, and deploying ML models for live real-time CRM ingestion was challenging.",
    },
    solutionArchitecture: {
      tr: "10 model kıyaslandı; SMOTE ile dengesiz veri çözüldü. LightGBM, CatBoost ve XGBoost modelleri Soft Voting Ensemble ile birleştirilerek 0.8422 ROC-AUC skoruna ulaşıldı. FastAPI üzerinde dakikada 50.000 kayıt işleyebilen API olarak Docker konteynerine alındı.",
      en: "Benchmarked 10 ML models, balanced data via SMOTE, reached 0.8422 ROC-AUC using Soft Voting Ensemble. Containerized on Docker with FastAPI handling 50k batch records/min.",
    },
    techStack: [
      "Python 3.14",
      "FastAPI",
      "Scikit-learn",
      "LightGBM",
      "CatBoost",
      "XGBoost",
      "Docker",
      "PostgreSQL",
    ],
    metrics: {
      rocAuc: "0.8422 ROC-AUC",
      latency: "<25ms Latency",
      throughput: "50,000/dk Batch",
      models: "10 Model Ensemble",
    },
    githubUrl: "https://github.com/safaksenel/Telco-Customer-Churn",
    liveUrl: "",
    thumbnailUrl: "/projects/telco-roc-curves.png",
    images: [
      "/projects/telco-roc-curves.png",
      "/projects/telco-confusion-matrix.png",
    ],
    isFeatured: true,
    order: 5,
  },
  {
    id: "vision-pipeline",
    slug: "edge-vision-analytics-pipeline",
    category: "data",
    title: {
      tr: "Edge Vision Analytics: Gerçek Zamanlı Computer Vision & Video Analitik Hattı",
      en: "Edge Vision Analytics: Real-Time Computer Vision & Video Analytics Pipeline",
    },
    shortDescription: {
      tr: "ByteTRACK 2-aşamalı IoU nesne takibi, poligon geofencing ihlal tespiti, EMA hız analitiği ve FastAPI WebSockets ile çalışan gerçek zamanlı uç video işleme hattı.",
      en: "Edge computer vision pipeline featuring 2-stage ByteTRACK IoU association, polygon geofencing violation detection, EMA speed analytics, and real-time WebSocket/MJPEG streaming.",
    },
    problemStatement: {
      tr: "Canlı kamera akışlarında düşük gecikmeyle nesneleri kimliklendirmek, çokgen koruma bölgeleri (geofence) ihlallerini milisaniye hassasiyetinde tespit etmek ve harici GPU bağımlılığı olmadan hafif uç cihazlarda istikrarlı telemetri yayını sağlamak gerekiyordu.",
      en: "Tracking moving objects with persistent IDs across video feeds, detecting arbitrary polygon geofence intrusions in real time, and maintaining 30 FPS telemetry streaming without massive cloud GPU overhead required an optimized edge analytics architecture.",
    },
    solutionArchitecture: {
      tr: "2-aşamalı ByteTRACK IoU eşleştirme algoritması, ışın döküm (ray-casting) poligon geofencing motoru, EMA (Üstel Hareketli Ortalama) hız tahmincisi ve OpenCV sentetik HD video üreteci kurgulandı. FastAPI ile 20 Hz WebSocket telemetrisi, çok parçalı MJPEG video akışı ve dark cyber-glassmorphic canlı dashboard inşa edildi.",
      en: "Engineered a 2-stage ByteTRACK IoU association tracker, vectorized ray-casting polygon geofencing engine, Exponential Moving Average speed estimator, and OpenCV synthetic video engine. Delivered through FastAPI with 20 Hz WebSocket telemetry, multipart MJPEG video stream, and a responsive dark cyber-glassmorphism dashboard.",
    },
    techStack: [
      "Python 3.14",
      "Computer Vision",
      "ByteTRACK Algorithm",
      "FastAPI",
      "WebSockets",
      "OpenCV",
      "Geofencing / Ray-Casting",
      "Pydantic v2",
      "Docker & Compose",
      "Pytest",
    ],
    metrics: {
      fps: "30+ FPS Edge Stream",
      latency: "<8ms Tracking Loop",
      tracking: "ByteTRACK 2-Stage IoU",
      telemetry: "20 Hz WebSockets",
    },
    githubUrl: "https://github.com/safaksenel/edge-vision-analytics-pipeline",
    liveUrl: "",
    thumbnailUrl: "/projects/vision-analytics-dashboard.png",
    images: [
      "/projects/vision-analytics-dashboard.png",
      "/projects/vision-analytics-swagger.png",
    ],
    isFeatured: true,
    order: 6,
  },
  {
    id: "1",
    slug: "yolunda-fleet-management-platform",
    category: "fullstack",
    title: {
      tr: "Yolunda: Akıllı Okul Servisi & Canlı Filo Takip Platformu",
      en: "Yolunda: Smart Fleet Tracking & School Bus Platform",
    },
    shortDescription: {
      tr: "Harita tabanlı canlı GPS telemetrisi, dinamik rota optimizasyonu, veli ve sürücü mobil modülleriyle uçtan uca çalışan kurumsal filo yönetim platformu.",
      en: "Enterprise fleet management platform featuring real-time map GPS telemetry, dynamic route optimization, guardian tracking, and driver mobile apps.",
    },
    problemStatement: {
      tr: "Okul servis operasyonlarında araç konumlarının anlık takip edilememesi, velilere güvenilir bildirim gitmemesi ve sürücü rota değişikliklerinin manuel yapılması ciddi zaman ve güvenlik kaybı oluşturuyordu.",
      en: "Lack of real-time vehicle GPS tracking, absence of transparent guardian alerts, and inefficient manual route planning caused severe operational friction in school bus fleets.",
    },
    solutionArchitecture: {
      tr: "Next.js, TypeScript ve Leaflet/Mapbox ile interaktif canlı harita paneli inşa edildi. WebSockets ile sub-second araç konumu akışı, veliler için anlık servis yaklaştı bildirimleri ve sürücüler için dinamik durak navigasyonu geliştirildi.",
      en: "Engineered an interactive live telemetry dashboard with Next.js, TypeScript, and Leaflet/Mapbox. Sub-second vehicle telemetry via WebSockets, automated guardian geofence proximity alerts, and turn-by-turn driver navigation.",
    },
    techStack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Leaflet / Mapbox",
      "WebSockets",
      "Tailwind CSS",
      "PostgreSQL",
      "Docker",
    ],
    metrics: {
      nda: "Kurumsal Çözüm / NDA",
      activeStudents: "500+ Öğrenci / Students",
      telemetry: "<500ms Canlı Konum",
      uptime: "%99.8 Güvenilirlik",
    },
    githubUrl: "",
    liveUrl: "",
    thumbnailUrl: "/projects/yolunda-dashboard.jpg",
    images: [
      "/projects/yolunda-dashboard.jpg",
      "/projects/yolunda-fleet.jpg",
      "/projects/yolunda-driver.jpg",
      "/projects/yolunda-guardian.jpg",
    ],
    isFeatured: true,
    order: 7,
  },
  {
    id: "2",
    slug: "mhrs-appointment-automation",
    category: "scraping",
    title: {
      tr: "MHRS Randevu Tespit & Gerçek Zamanlı Bildirim Otomasyonu",
      en: "MHRS Appointment Finder & Real-Time Alert Daemon",
    },
    shortDescription: {
      tr: "e-Devlet kapısı üzerinden güvenli oturum açıp istenen il, hastane ve hekim için boşalan kontenjanları anında yakalayarak HTML e-posta bildiren otonom bot.",
      en: "Autonomous daemon authenticating through e-Devlet to detect opened hospital appointment slots in real-time, delivering instant rich HTML email notifications.",
    },
    problemStatement: {
      tr: "Yoğun branşlarda (Göz, Cildiye, Diş vb.) randevu kontenjanları dakikalar içinde tükeniyor ve vatandaşların MHRS ekranını gün boyu manuel yenilemesi gerekiyordu.",
      en: "Hospital appointment slots in high-demand departments vanish within minutes, forcing patients into tedious, full-day manual page refreshes.",
    },
    solutionArchitecture: {
      tr: "Selenium 4 ve Python mimarisiyle geliştirildi. e-Devlet 2FA/login akışları, sanal DOM kaydırma mekanizmaları, modal yönetimi ve 7/24 çalışan kesintisiz daemon döngüsü eklendi. Kontenjan açıldığında SSL SMTP ile anlık HTML e-posta fırlatır.",
      en: "Built with Selenium 4 and Python. Features automated e-Devlet gateway login, dynamic virtual DOM scrolling, modal handling, and persistent background daemon scheduler with SSL SMTP HTML email alerting.",
    },
    techStack: [
      "Python 3.14",
      "Selenium 4",
      "e-Devlet Gateway",
      "SMTP / HTML Mail",
      "Docker",
      "Rich CLI",
      "python-dotenv",
    ],
    metrics: {
      status: "7/24 Kesintisiz / Daemon",
      latency: "<300ms Slot Tespiti",
      delivery: "Anlık E-Posta / Instant Alert",
      runtime: "Headless Chromium",
    },
    githubUrl: "https://github.com/safaksenel/mhrs-appointment-automation",
    liveUrl: "https://github.com/safaksenel/mhrs-appointment-automation",
    thumbnailUrl: "/projects/mhrs-portal-official.png",
    images: [
      "/projects/mhrs-portal-official.png",
      "/projects/mhrs-email-alert-real.png",
    ],
    isFeatured: true,
    order: 8,
  },
  {
    id: "6",
    slug: "smart-file-organizer-daemon",
    category: "scraping",
    title: {
      tr: "Akıllı Dosya Düzenleyici & Olay Güdümlü Daemon",
      en: "Smart File Organizer & Event-Driven Daemon",
    },
    shortDescription: {
      tr: "Watchdog dosya sistemi dinleyicisi ve Türkçe karakter temizleme filtresi ile plansız dosya yığılmalarını sıfıra indiren gerçek zamanlı masaüstü otomasyonu.",
      en: "Real-time desktop daemon with Watchdog filesystem monitoring and unicode character sanitization, eliminating file disorder autonomously.",
    },
    problemStatement: {
      tr: "Operasyonel iş akışlarında indirilen dosyaların düzensiz dağılması, Türkçe karakter uyumsuzlukları ve manuel arşivleme süreçleri ciddi zaman kaybına yol açmaktaydı.",
      en: "Unorganized directory clutter, encoding conflicts, and manual archiving created significant productivity bottlenecks in daily operations.",
    },
    solutionArchitecture: {
      tr: "Watchdog FileSystemEventHandler üzerine kurulu olay tabanlı gerçek zamanlı daemon geliştirildi. MIME tipi ve uzantıya göre sınıflandırma, Unicode normalizasyonu, dosya çakışma önleyici ve detaylı denetim raporlama eklendi.",
      en: "Engineered an event-driven filesystem daemon with Watchdog. Automatic classification by MIME extension, unicode sanitization, collision-free renaming, and structured audit logs.",
    },
    techStack: [
      "Python 3.14",
      "Watchdog",
      "Unicode Normalization",
      "JSON Config",
      "Logging",
      "Pytest",
    ],
    metrics: {
      latency: "<10ms Olay Tepkisi",
      zeroLoss: "Çakışma Önleyici",
      autoAudit: "JSON & Text Log",
    },
    githubUrl: "https://github.com/safaksenel/smart-file-organizer-daemon",
    liveUrl: "https://github.com/safaksenel/smart-file-organizer-daemon",
    thumbnailUrl: "/projects/organizer-real-terminal.png",
    images: [
      "/projects/organizer-real-terminal.png",
    ],
    isFeatured: true,
    order: 9,
  },
  {
    id: "7",
    slug: "portfolio-backend-api",
    category: "backend",
    title: {
      tr: "Django 6.1 & Django Ninja Serverless REST API",
      en: "Django 6.1 & Django Ninja Serverless REST API",
    },
    shortDescription: {
      tr: "Python 3.14, Django 6.1, Psycopg 3 ve Supabase Transaction Pooler (Port 6543) mimarisiyle çalışan yüksek performanslı OpenAPI/Swagger REST servisi.",
      en: "High-performance OpenAPI/Swagger REST API powered by Python 3.14, Django 6.1, Psycopg 3, and Supabase Supavisor connection pooling.",
    },
    problemStatement: {
      tr: "Modern serverless ortamlarda geleneksel Django'nun veritabanı bağlantı tüketimini minimize etmek ve Pydantic v2 ile mikrosaniye gecikmeli tip-güvenli uç noktalar sunmak gerekiyordu.",
      en: "Mitigating database connection exhaustion in serverless runtimes while serving type-safe, sub-millisecond API endpoints with Pydantic v2 and OpenAPI.",
    },
    solutionArchitecture: {
      tr: "Django 6.1 çekirdeği üzerine Django Ninja yönlendiricileri kuruldu. Supabase Port 6543 Transaction pooler için CONN_MAX_AGE=0 ve DISABLE_SERVER_SIDE_CURSORS ayarlandı. Otomatik Swagger /api/docs dokümantasyonu ve CORS koruması eklendi.",
      en: "Architected Django Ninja routers on Django 6.1 core. Configured Supabase Port 6543 pooler with zero connection pooling leaks, automated Swagger UI, and honeypot spam protection.",
    },
    techStack: [
      "Python 3.14",
      "Django 6.1",
      "Django Ninja",
      "Psycopg 3",
      "Supabase PostgreSQL 17",
      "WhiteNoise",
      "OpenAPI / Swagger",
    ],
    metrics: {
      latency: "<15ms API Yanıtı",
      dbPool: "Supabase Port 6543",
      runtime: "Python 3.14 Serverless",
    },
    githubUrl: "https://github.com/safaksenel/portfolio",
    liveUrl: "https://portfolio-two-blush-qly1y5rrlz.vercel.app/api/docs",
    thumbnailUrl: "/projects/django-ninja-swagger.png",
    images: [
      "/projects/django-ninja-swagger.png",
    ],
    isFeatured: true,
    order: 10,
  },
  {
    id: "8",
    slug: "flight-deals-tracker",
    category: "scraping",
    title: {
      tr: "Flight Deals & Twilio Anlık SMS Bildirim Botu",
      en: "Flight Deals Tracker & Real-Time Twilio SMS Alert Bot",
    },
    shortDescription: {
      tr: "Amadeus API ve web scraping ile uçak bilet fiyatlarını takip eden, hedef bütçe altına indiğinde anında SMS bildirimi fırlatan otomasyon motoru.",
      en: "Automated flight ticket price monitoring engine integrating Amadeus API and scraping, instantly triggering mobile SMS alerts via Twilio when bargains emerge.",
    },
    problemStatement: {
      tr: "Uçak bileti fiyatlarındaki ani dalgalanmaları manuel takip etmek imkansıza yakın olup kullanıcıların indirimli koltukları kaçırmasına neden oluyordu.",
      en: "High volatility in airline ticket fares made manual monitoring impractical, causing travelers to consistently miss flash sales and bargain prices.",
    },
    solutionArchitecture: {
      tr: "Python 3.14 ile IATA kod çözücü, Sheety Google Sheets entegrasyonu ve Amadeus Flight Search API üzerinde çalışan periyodik izleme servisi kuruldu. Eşik fiyatın altına inildiğinde Twilio SMS REST API üzerinden kullanıcı telefonuna anlık uyarı iletilir.",
      en: "Developed an event-driven monitoring daemon using Python 3.14, IATA city resolvers, Google Sheets Sheety sync, and Amadeus API with automated Twilio SMS triggers.",
    },
    techStack: [
      "Python 3.14",
      "Amadeus API",
      "Twilio SMS",
      "Google Sheets / Sheety",
      "Requests",
      "python-dotenv",
    ],
    metrics: {
      savings: "%40'a Varan Tasarruf",
      smsAlert: "<5 sn Bildirim Hızı",
      tracking: "Global Uçuş Ağı",
    },
    githubUrl: "https://github.com/safaksenel/flight-deals",
    liveUrl: "https://github.com/safaksenel/flight-deals",
    thumbnailUrl: "/projects/flight-deals.jpeg",
    images: [
      "/projects/flight-deals.jpeg",
    ],
    isFeatured: false,
    order: 11,
  },
  {
    id: "12",
    slug: "ecole-42-a-maze-ing",
    category: "backend",
    title: {
      tr: "Ecole 42: A-Maze-ing — Labirent Üretici, Çözücü & Python Paketi",
      en: "Ecole 42: A-Maze-ing — Maze Generator, Solver & Reusable Package",
    },
    shortDescription: {
      tr: "Ecole 42 İstanbul kapsamında 120/100 puanla tamamlanan; özel `mazegen` .whl paketi, en kısa yol çözücüsü ve interaktif ASCII terminal arayüzü içeren modüler labirent motoru.",
      en: "Completed at Ecole 42 Istanbul with a 120/100 score: modular maze generator & shortest-path solver packaged as a typed `mazegen` wheel with an interactive ASCII TUI.",
    },
    problemStatement: {
      tr: "Konfigürasyon dosyasından okunan boyut ve seed parametreleriyle döngüsel olmayan (perfect) veya özelleştirilmiş labirentler üretmek, en kısa yolu çözmek ve çekirdek motoru PEP 561 tip destekli yeniden kullanılabilir bir `.whl` paketi olarak ayırmak gerekiyordu.",
      en: "Generating reproducible mazes from external config files, solving optimal paths, and decoupling the core generator/solver into a reusable PEP 561 typed `.whl` Python package.",
    },
    solutionArchitecture: {
      tr: "`mazegen` çekirdek paketi (`generator.py`, `solver.py`, `pattern.py`, `py.typed`) ve `app/` katmanı (`config_parser`, `renderer_ascii`, `output_writer`) temiz arayüzlerle ayrıştırıldı; `pyproject.toml` ve `Makefile` ile `.whl` dağıtımı ve animasyonlu terminal render desteği sağlandı.",
      en: "Decoupled the `mazegen` library (`generator.py`, `solver.py`, `pattern.py`, `py.typed`) from the `app/` runner (`config_parser`, `renderer_ascii`, `output_writer`) with `pyproject.toml` wheel packaging and animated ASCII terminal rendering.",
    },
    techStack: [
      "Python 3.14",
      "Algorithms & BFS",
      "pyproject.toml / Wheel",
      "PEP 561 Typing",
      "ASCII TUI",
      "Makefile",
    ],
    metrics: {
      score: "120 / 100 (Bonus)",
      packaging: "mazegen-1.0.0.whl",
      typing: "Strict mypy + py.typed",
    },
    githubUrl: "https://github.com/safaksenel/a-maze-ing",
    liveUrl: "https://github.com/safaksenel/a-maze-ing",
    thumbnailUrl: "/projects/ecole42-a-maze-ing.svg",
    images: [
      "/projects/ecole42-a-maze-ing.svg",
    ],
    isFeatured: true,
    order: 12,
  },
  {
    id: "13",
    slug: "ecole-42-push-swap",
    category: "backend",
    title: {
      tr: "Ecole 42: push_swap — C ile Adaptif Yığın Sıralama Motoru",
      en: "Ecole 42: push_swap — Adaptive Stack Sorting Engine in C",
    },
    shortDescription: {
      tr: "Kısıtlı yığın komut seti (`sa`, `pb`, `ra`, `rra` vb.) kullanarak giriş düzensizliğine göre Selection, Chunk veya Radix algoritmalarını dinamik seçen C sıralama motoru (100/100).",
      en: "Memory-safe C sorting engine (100/100) that measures input disorder and adaptively selects Selection, Chunk, or Radix Sort under a restricted two-stack instruction set.",
    },
    problemStatement: {
      tr: "Tam sayıları yalnızca iki yığın (Stack A & B) ve 11 atomik işlem komutuyla minimum hamle sayısında sıralamak; bellek sızıntısı olmadan büyük veri girişlerinde (100 ve 500 eleman) performans eşiğini yakalamak gerekiyordu.",
      en: "Sorting arbitrary integer arrays using only two stacks and 11 atomic operations in minimum moves while guaranteeing zero memory leaks and tight complexity bounds at 100/500 elements.",
    },
    solutionArchitecture: {
      tr: "Çift yönlü bağlı liste yığın yapısı, indeks sıkıştırma (coordinate compression) ve giriş bozukluk katsayısı (`disorder.c`) üzerine kurulu adaptif strateji (`sort_small`, `chunk_sort`, `radix_sort`) yazıldı; `Libft`, `ft_printf` ve bonus çoklu-FD `get_next_line` (125/100) ile C sistem temeli tamamlandı.",
      en: "Built a doubly-linked stack engine with coordinate compression and an adaptive strategy selector driven by a custom disorder metric (`disorder.c`), complementing `Libft` (100), `ft_printf` (100), and multi-FD `get_next_line` (125).",
    },
    techStack: [
      "C (ISO / 42 Norm)",
      "Radix & Chunk Sort",
      "Doubly-Linked Lists",
      "POSIX / Makefile",
      "Memory Management",
    ],
    metrics: {
      score: "100 / 100",
      gnlBonus: "GNL 125/100",
      memoryLeaks: "0 Bytes Lost",
    },
    githubUrl: "https://github.com/safaksenel/push_swap",
    liveUrl: "https://github.com/safaksenel/push_swap",
    thumbnailUrl: "/projects/ecole42-push-swap.svg",
    images: [
      "/projects/ecole42-push-swap.svg",
    ],
    isFeatured: true,
    order: 13,
  },
  {
    id: "14",
    slug: "ecole-42-python-modules",
    category: "backend",
    title: {
      tr: "Ecole 42: Python Mühendislik Modülleri (00–09)",
      en: "Ecole 42: Python Software Architecture Track (Modules 00–09)",
    },
    shortDescription: {
      tr: "OOP, özel istisna hiyerarşileri, generator akışları, paketleme & döngüsel bağımlılıklar, ABC/Protocol tasarım desenleri ve Pydantic v2 doğrulamasını kapsayan 8 modüllü Python külliyatı.",
      en: "Comprehensive 8-module Ecole 42 Python track covering OOP, custom exceptions, lazy generators, packaging & circular imports, ABC/Protocol design patterns, and Pydantic v2 validation.",
    },
    problemStatement: {
      tr: "Standart kütüphane kısıtları altında katı tip güvenliği (`mypy`), PEP 8 (`flake8`) uyumu ve kurumsal yazılım tasarım desenlerini (`Abstract Factory`, `Capability`, `Strategy`, `Protocol`) sıfırdan inşa etmek hedeflendi.",
      en: "Mastering strict static typing (`mypy`), PEP 8 (`flake8`), clean package encapsulation, and enterprise design patterns (`Abstract Factory`, `Capability`, `Strategy`, `Protocol`) under strict import constraints.",
    },
    solutionArchitecture: {
      tr: "Modül 00–04 ile OOP, hata yönetimi, stream I/O ve jeneratörler; Modül 05 bis (The Codex) ile `venv`/`Poetry`/`.env` güvenliği ve import döngüleri; Modül 06 bis (Code Nexus) ile polimorfik pipeline'lar; Modül 09 (Cosmic Data) ile Pydantic v2 `@model_validator` modelleri geliştirildi.",
      en: "Built Modules 00–04 (OOP, streams, generators), 05 bis (packaging, `.env` security, circular imports), 06 bis (`ABC` pipelines, `Protocol` exporters, Factory & Strategy patterns), and 09 (Pydantic v2 nested models & validators).",
    },
    techStack: [
      "Python 3.14",
      "Pydantic v2",
      "ABC & Protocol",
      "Design Patterns",
      "mypy & flake8",
      "Poetry / dotenv",
    ],
    metrics: {
      modules: "8 Modül Tamamlandı",
      avgScore: "99 / 100 Ortalama",
      standards: "mypy + flake8",
    },
    githubUrl: "https://github.com/safaksenel/python-modules",
    liveUrl: "https://github.com/safaksenel/python-modules",
    thumbnailUrl: "/projects/ecole42-python-modules.svg",
    images: [
      "/projects/ecole42-python-modules.svg",
    ],
    isFeatured: false,
    order: 14,
  },
];
