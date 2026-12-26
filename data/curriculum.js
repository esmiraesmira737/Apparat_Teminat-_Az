window.CURRICULUM_DATA = {
  abbreviations: {
    CPU: "Central Processing Unit — Mərkəzi Prosessor. Bütün hesablama və idarəetmə əməliyyatlarını icra edən əsas mikrosxem.",
    ALU: "Arithmetic Logic Unit — Hesab-məntiq qurğusu. Prosessor daxilində riyazi və məntiqi əməliyyatları yerinə yetirir.",
    CU: "Control Unit — İdarəetmə qurğusu. Proqram əmrlərini oxuyur, deşifrə edir və digər qurğuların işini sinxronlaşdırır.",
    RAM: "Random Access Memory — Əməli yaddaş. Aktiv proqram və verilənləri saxlayır, enerjidən asılıdır.",
    ROM: "Read-Only Memory — Daimi yaddaş. Enerjidən asılı deyil, BIOS/UEFI proqramını saxlayır.",
    BIOS: "Basic Input/Output System — Kompüter işə düşərkən qurğuları yoxlayan (POST) və əməliyyat sistemini yükləyən baza proqramı.",
    UEFI: "Unified Extensible Firmware Interface — BIOS-un müasir, qrafik interfeysli və daha sürətli əvəzləyicisi.",
    CMOS: "Complementary Metal-Oxide-Semiconductor — Tarix, saat və aparat konfiqurasiyasını saxlayan, batareya ilə qidalanan yaddaş.",
    VRAM: "Video RAM — Videokartın üzərində yerləşən və təsvir verilənlərini saxlayan xüsusi yaddaş.",
    SRAM: "Static RAM — Keş yaddaşda istifadə olunan çox sürətli, lakin baha statik yaddaş növü.",
    HDD: "Hard Disk Drive — Maqnit lövhələr üzərində verilənləri saxlayan ənənəvi sərt disk.",
    SSD: "Solid-State Drive — Hərəkətli hissəsi olmayan, yarımkeçirici fleş yaddaş əsaslı sürətli yığıcı.",
    GPU: "Graphics Processing Unit — Qrafik prosessor. Təsvirlərin və 3D qrafikanın emalına cavabdehdir.",
    PSU: "Power Supply Unit — Qida bloku. Şəbəkədən gələn dəyişən cərəyanı sabit cərəyana çevirir.",
    NIC: "Network Interface Card — Şəbəkə kartı. Kompüteri lokal şəbəkəyə və ya internetə qoşur.",
    DPI: "Dots Per Inch — 1 düymə düşən nöqtələrin sayı. Printer və skanerlərin ayırdetmə (keyfiyyət) ölçüsüdür.",
    MFP: "Multifunction Printer — Çoxfunksiyalı qurğu (Printer + Skaner + Kseroks/Faks).",
    PCIe: "PCI Express — Videokart və sürətli SSD-lər üçün ana plata üzərində yüksək sürətli genişləndirmə slotu."
  },

  vonNeumannNodes: {
    cu: {
      title: "İdarəetmə Qurğusu (CU — Control Unit)",
      desc: "Proqram əmrlərini əməli yaddaşdan növbə ilə oxuyur, deşifrə edir və kompüterin bütün qurğularına idarəedici siqnallar göndərərək onların işini əlaqələndirir."
    },
    alu: {
      title: "Hesab-Məntiq Qurğusu (ALU — Arithmetic Logic Unit)",
      desc: "CU-dan gələn əmrlər əsasında ədədlər üzərində bütün hesab (toplama, çıxma, vurma, bölmə) və məntiq (müqayisə, VƏ, VƏ YA, DEYİL) əməliyyatlarını yerinə yetirir."
    },
    internalMem: {
      title: "Daxili (Əsas) Yaddaş (RAM, ROM, Keş)",
      desc: "Hazırda icra olunan proqramları, emal edilən verilənləri və aralıq nəticələri saxlayır. Prosessorla birbaşa və yüksək sürətlə əlaqə saxlayır."
    },
    externalMem: {
      title: "Xarici Yaddaş (HDD, SSD, Optik disklər)",
      desc: "Böyük həcmli informasiyanı enerjidən asılı olmadan uzun müddət saxlayır. Verilənlər emal üçün əvvəlcə daxili yaddaşa (RAM) yüklənir."
    },
    input: {
      title: "Daxiletmə Qurğuları (Input)",
      desc: "İstifadəçinin başa düşdüyü informasiyanı (mətn, səs, qrafika) kompüterin başa düşdüyü ikilik koda (0 və 1) çevirib daxil edir (Klaviatura, Siçan, Skaner)."
    },
    output: {
      title: "Xaricetmə Qurğuları (Output)",
      desc: "Kompüterin emal etdiyi ikilik informasiyanı insanın qavraya biləcəyi formaya (təsvir, səs, çap) çevirib xaric edir (Monitor, Printer, Kolonka)."
    }
  },

  classification: {
    size: [
      {
        title: "Superkompüterlər",
        badge: "Ən yüksək məhsuldarlıq",
        badgeType: "danger",
        icon: "server",
        caption: "Foto yeri: Müasir paralel prosessorlu Superkompüter klasteri",
        desc: "Saniyədə trilyonlarla (FLOPS) əməliyyat yerinə yetirən, minlərlə prosessordan ibarət nəhəng hesablama sistemləridir.",
        bullets: [
          "Təyinatı: Hava proqnozu, nüvə fizikası, kosmik tədqiqatlar, genetik analiz.",
          "Xüsusiyyəti: Çoxprosessorlu paralel hesablama arxitekturası, xüsusi soyutma sistemi.",
          "Məhsuldarlıq vahidi: Petaflops / Eksaflops."
        ]
      },
      {
        title: "Meynfreymlər (Böyük kompüterlər)",
        badge: "Korporativ mərkəz",
        badgeType: "info",
        icon: "database",
        caption: "Foto yeri: Bank və dövlət sistemləri üçün Meynfeym serveri",
        desc: "Eyni zamanda minlərlə istifadəçinin sorğusunu emal edən, yüksək etibarlılığa malik böyük universal kompüterlərdir.",
        bullets: [
          "Təyinatı: Bank sistemləri, aviasiya bilet satışı, iri dövlət reyestrləri.",
          "Xüsusiyyəti: Fasiləsiz (24/7) iş rejimi, nəhəng giriş-çıxış buraxılış qabiliyyəti.",
          "Nümunə: IBM Z seriyası."
        ]
      },
      {
        title: "Mini-kompüterlər",
        badge: "Orta miqyaslı",
        badgeType: "accent",
        icon: "layers",
        caption: "Foto yeri: Müəssisə daxili mini-kompüter stansiyası",
        desc: "Meynfreymlərdən kiçik, lakin fərdi kompüterlərdən güclü olan, orta ölçülü müəssisə və laboratoriyalar üçün nəzərdə tutulan sistemlərdir.",
        bullets: [
          "Təyinatı: İstehsalat proseslərinin idarə edilməsi, elmi laboratoriyalar.",
          "Xüsusiyyəti: Eyni vaxtda onlarla terminal qoşula bilər.",
          "Qeyd: Müasir dövrdə yerini əsasən orta səviyyəli serverlərə vermişdir."
        ]
      },
      {
        title: "Mikrokompüterlər (Fərdi kompüterlər / PC)",
        badge: "Kütləvi istifadə",
        badgeType: "success",
        icon: "monitor",
        caption: "Foto yeri: Mikroprosessor əsaslı müasir fərdi kompüter",
        desc: "Əsasını bir və ya bir neçə mikroprosessor təşkil edən, bir istifadəçinin işləməsi üçün nəzərdə tutulmuş kompüterlərdir.",
        bullets: [
          "Təyinatı: Təhsil, ofis işləri, proqramlaşdırma, dizayn, ev istifadəsi.",
          "Xüsusiyyəti: Yığcam ölçü, münasib qiymət, geniş proqram təminatı.",
          "Alt növləri: Stolüstü, noutbuk, planşet, smartfon və s."
        ]
      }
    ],
    pc: [
      {
        title: "Stolüstü kompüterlər (Desktop)",
        badge: "Klassik PC",
        badgeType: "info",
        icon: "monitor",
        caption: "Foto yeri: Sistem bloku, monitor və periferiyalı Desktop",
        desc: "Sistem bloku, monitor, klaviatura və siçandan ibarət modul quruluşlu stasionar kompüterlərdir.",
        bullets: [
          "Üstünlüyü: Qurğuların asanlıqla yenilənməsi (upgrade), güclü soyutma.",
          "Çatışmazlığı: Daşınması rahat deyil, daimi elektrik enerjisi tələb edir."
        ]
      },
      {
        title: "Portativ kompüterlər (Noutbuk, Netbuk, Ultrabuk, Planşet, Smartfon)",
        badge: "Mobil qurğular",
        badgeType: "success",
        icon: "laptop",
        caption: "Foto yeri: Noutbuk, Ultrabuk və Planşet müqayisəsi",
        desc: "Akkumulyatorla işləyən, yığcam və daşına bilən fərdi kompüterlərdir.",
        bullets: [
          "Noutbuk (Laptop): Tam funksiyalı portativ kompüter.",
          "Netbuk: Kiçik ölçülü, əsasən internet və sadə ofis işləri üçün (optik sürücüsüz).",
          "Ultrabuk: Çox nazik, yüngül, SSD yaddaşlı və uzun batareya ömürlü noutbuk.",
          "Planşet və Smartfon: Sensorlu ekranlı, əsasən mobil əməliyyat sistemli (iOS, Android) kompüterlər."
        ]
      },
      {
        title: "İşçi stansiyalar (Workstation)",
        badge: "Peşəkar güc",
        badgeType: "warning",
        icon: "cpu",
        caption: "Foto yeri: 3D və CAD işləri üçün peşəkar işçi stansiyası",
        desc: "Yüksək hesablama və qrafik güc tələb edən peşəkar tapşırıqlar üçün hazırlanmış güclü fərdi kompüterlərdir.",
        bullets: [
          "Təyinatı: 3D modelləşdirmə (CAD), video montaj, elmi simulyasiya.",
          "Xüsusiyyəti: ECC RAM (xəta düzəldən yaddaş), peşəkar GPU, güclü prosessor."
        ]
      },
      {
        title: "Serverlər",
        badge: "Şəbəkə mərkəzi",
        badgeType: "accent",
        icon: "server",
        caption: "Foto yeri: Şəbəkə resurslarını paylaşan Server rəfi",
        desc: "Şəbəkəyə qoşulmuş digər kompüterlərə (kliyentlərə) resurs, fayl, verilənlər bazası və veb xidmət göstərən kompüterlərdir.",
        bullets: [
          "Təyinatı: Veb-saytların saxlanması, fayl paylaşımı, e-poçt və verilənlər bazası.",
          "Xüsusiyyəti: Yüksək etibarlılıq, RAID disk massivləri, çoxlu RAM."
        ]
      }
    ],
    principle: [
      {
        title: "Analoq kompüterlər",
        badge: "Fasiləsiz siqnal",
        badgeType: "warning",
        icon: "activity",
        caption: "Foto yeri: Fiziki kəmiyyətləri ölçən analoq hesablama qurğusu",
        desc: "İnformasiyanı fasiləsiz fiziki kəmiyyətlər (gərginlik, cərəyan şiddəti, təzyiq, temperatur) şəklində emal edir.",
        bullets: [
          "Təyinatı: Fiziki proseslərin modelləşdirilməsi, sənaye avtomatikası.",
          "Xüsusiyyəti: Yüksək sürət, lakin məhdud dəqiqlik; proqramlaşdırılması çətindir."
        ]
      },
      {
        title: "Rəqəmsal kompüterlər (Digital)",
        badge: "Diskret (0 və 1)",
        badgeType: "info",
        icon: "binary",
        caption: "Foto yeri: İkilik say sistemində işləyən müasir rəqəmsal kompüter",
        desc: "İnformasiyanı diskret (kəsilən) formada — ikilik kodlar (0 və 1) şəklində emal edir.",
        bullets: [
          "Təyinatı: Müasir fərdi kompüterlər, serverlər, smartfonlar bu qrupa aiddir.",
          "Xüsusiyyəti: Çox yüksək dəqiqlik, çevik proqramlaşdırma, böyük yaddaş."
        ]
      },
      {
        title: "Hibrid kompüterlər",
        badge: "Analoq + Rəqəmsal",
        badgeType: "accent",
        icon: "shuffle",
        caption: "Foto yeri: Tibbi və aviasiya sistemlərində hibrid kompüter",
        desc: "Həm analoq, həm də rəqəmsal kompüterlərin üstünlüklərini özündə birləşdirir (analoq-rəqəm çeviriciləri ilə işləyir).",
        bullets: [
          "Təyinatı: Tibbi diaqnostika aparatları (EKQ, MRT), kosmik və hərbi idarəetmə.",
          "Xüsusiyyəti: Sensorlardan fasiləsiz siqnal alır, onu rəqəmsal şəkildə dəqiq emal edir."
        ]
      }
    ],
    purpose: [
      {
        title: "Universal (Ümumi təyinatlı) kompüterlər",
        badge: "Çoxfunksiyalı",
        badgeType: "success",
        icon: "globe",
        caption: "Foto yeri: Müxtəlif proqramları icra edən universal kompüter",
        desc: "Müxtəlif sahələrə aid istənilən məsələni həll etmək üçün nəzərdə tutulmuşdur; sadəcə müvafiq proqram təminatı quraşdırmaq kifayətdir.",
        bullets: [
          "Nümunə: Fərdi kompüterlər (PC), noutbuklar, meynfreymlər.",
          "Xüsusiyyəti: Proqramları dəyişməklə mətn yığmaq, hesab aparmaq, qrafika çəkmək mümkündür."
        ]
      },
      {
        title: "İxtisaslaşdırılmış kompüterlər",
        badge: "Xüsusi məqsədli",
        badgeType: "warning",
        icon: "cpu",
        caption: "Foto yeri: Avtomobil bort kompüteri və ya bankomat idarəetmə bloku",
        desc: "Konkret bir və ya bir neçə dar ixtisaslı məsələnin həlli üçün layihələndirilmiş kompüterlərdir.",
        bullets: [
          "Nümunə: Avtomobilin bort kompüteri, təyyarə avtopilotu, bankomatlar (ATM), CNC dəzgahları.",
          "Xüsusiyyəti: Proqramı adətən daimi yaddaşda (ROM) yazılır və dəyişdirilmir."
        ]
      }
    ]
  },

  motherboardParts: {
    board: {
      title: "Ana Plata (Motherboard / Sistem lövhəsi)",
      desc: "Sistem blokunun əsas çap dövrə lövhəsidir. Prosessoru, yaddaşı, genişləndirmə kartlarını və xarici portları birləşdirərək onlar arasında informasiya mübadiləsini təmin edir.",
      facts: [
        "Form-faktorlar: ATX, Micro-ATX, Mini-ITX.",
        "Üzərində şinlər (Bus), slotlar, çipset və BIOS mikrosxemi yerləşir.",
        "Şinlər 3 yerə bölünür: Verilənlər şini, Ünvan şini, İdarəetmə şini."
      ]
    },
    cpu: {
      title: "Prosessor Soketi (CPU Socket)",
      desc: "Mərkəzi prosessorun (CPU) ana plataya quraşdırıldığı xüsusi yuvadır. Üzərinə mütləq soyutma sistemi (radiator + kuler) bərkidilir.",
      facts: [
        "Əsas xarakteristikaları: Takt tezliyi (GHz), mərtəbəlilik (32/64-bit), nüvə sayı, keş yaddaş (L1, L2, L3).",
        "Daxilində ALU (Hesab-məntiq) və CU (İdarəetmə) qurğuları yerləşir.",
        "İstehsalçılar: Intel (LGA soketləri), AMD (AM4/AM5 soketləri)."
      ]
    },
    ram: {
      title: "Əməli Yaddaş Slotları (DIMM / RAM)",
      desc: "Əməli yaddaş (RAM) modullarının qoşulduğu yuvalardır. Prosessorun aktiv işlədiyi proqramlar məhz burada saxlanır.",
      facts: [
        "Standartlar: DDR3, DDR4, DDR5.",
        "Enerjidən asılıdır: kompüter söndükdə məlumatlar silinir.",
        "İki kanallı (Dual-Channel) rejim sürəti artırır."
      ]
    },
    northbridge: {
      title: "Şimal Körpüsü (Northbridge) — Çipset",
      desc: "Ana platanın çipsetinin yüksək sürətli hissəsidir. Prosessoru (CPU) ən sürətli komponentlərlə — RAM və videokart (PCIe x16) ilə əlaqələndirir.",
      facts: [
        "Sürətli şinlərlə işləyir.",
        "Müasir prosessorlarda Şimal körpüsünün funksiyalarının çoxu birbaşa CPU-nun daxilinə inteqrasiya olunmuşdur."
      ]
    },
    southbridge: {
      title: "Cənub Körpüsü (Southbridge) — Çipset",
      desc: "Çipsetin nisbətən yavaş giriş-çıxış qurğularına cavabdeh hissəsidir.",
      facts: [
        "İdarə etdiyi qurğular: SATA (HDD/SSD), USB portlar, Audio, Şəbəkə, BIOS/UEFI, PCI slotları.",
        "Prosessorla Şimal körpüsü (və ya birbaşa DMI şini) vasitəsilə əlaqə saxlayır."
      ]
    },
    pcie: {
      title: "Genişləndirmə Slotları (PCI və PCIe)",
      desc: "Əlavə daxili qurğuların (videokart, səs kartı, şəbəkə kartı, NVMe adapter) ana plataya qoşulması üçün nəzərdə tutulan yuvalardır.",
      facts: [
        "PCIe x16: Əsasən güclü videokartlar (GPU) üçün istifadə olunur.",
        "PCIe x1 / x4: Səs kartı, Wi-Fi adapter, əlavə port kartları üçün.",
        "Köhnə PCI slotları artıq PCIe ilə əvəz olunmuşdur."
      ]
    },
    ports: {
      title: "Xarici Portlar və İnterfeyslər (Arxa Panel)",
      desc: "Periferiya qurğularının sistem blokuna qoşulmasını təmin edən bağlayıcılardır.",
      facts: [
        "USB (Type-A, Type-C): Universal ardıcıl şin — klaviatura, siçan, fleşkart, printer.",
        "HDMI / DisplayPort / VGA: Monitor və proyektor qoşulması.",
        "RJ-45 (Ethernet): Lokal şəbəkə və internet kabeli üçün.",
        "Audio Jack (3.5 mm): Mikrofon (çəhrayı), dinamik/qulaqlıq (yaşıl)."
      ]
    },
    bios: {
      title: "BIOS / UEFI Mikrosxemi və CMOS Batareyası",
      desc: "ROM yaddaşda yazılmış BIOS/UEFI proqramı kompüter açılarkən POST testini aparır. CMOS batareyası isə sistem saatını və sazlamaları qoruyur.",
      facts: [
        "POST (Power-On Self-Test): Avadanlıqların sazlığını yoxlayır.",
        "Batareya çıxarılarsa, BIOS ayarları və sistem saatı sıfırlanır."
      ]
    }
  },

  internalAccordions: [
    {
      id: "motherboard",
      title: "Ana Plata (Motherboard), Çipset, Şinlər və Portlar",
      tag: "Əsas Lövhə",
      summary: "Bütün daxili və xarici qurğuları vahid sistemdə birləşdirən əsas platforma.",
      photoCaption: "Foto yeri: Müasir ATX Ana Plata — soket, RAM slotları və çipset radiatoru",
      subparts: [
        { name: "Çipset (Şimal və Cənub körpüsü)", detail: "Sistemdə verilənlər axınını idarə edən mikrosxemlər dəsti. Şimal körpüsü CPU–RAM–GPU, Cənub körpüsü isə SATA, USB, BIOS və s. idarə edir." },
        { name: "Sistem Şinləri (Bus)", detail: "1) Verilənlər şini (Data Bus — ikitərəfli), 2) Ünvan şini (Address Bus — birtərəfli, yaddaş ünvanını göstərir), 3) İdarəetmə şini (Control Bus)." },
        { name: "Slotlar (Yuvalar)", detail: "RAM üçün DIMM slotları; genişləndirmə kartları üçün PCI, PCIe (x1, x4, x16); sürətli SSD-lər üçün M.2 slotu." },
        { name: "Portlar", detail: "USB, HDMI, DisplayPort, VGA, RJ-45 (LAN), Audio (3.5 mm), PS/2 (köhnə klaviatura/siçan)." }
      ]
    },
    {
      id: "cpu",
      title: "Mərkəzi Prosessor (CPU) — Parametrləri və İş Prinsipi",
      tag: "Sistemin Beyni",
      summary: "Proqram əmrlərini icra edən, hesab və məntiq əməliyyatlarını aparan əsas mikrosxem.",
      photoCaption: "Foto yeri: Mərkəzi Prosessor (CPU) — kontakt ayaqları və kristal örtüyü",
      subparts: [
        { name: "Takt tezliyi (MHz / GHz)", detail: "Prosessorun 1 saniyədə yerinə yetirdiyi elementar əməliyyatların (taktların) sayıdır. Məsələn, 3.6 GHz = saniyədə 3.6 milyard takt." },
        { name: "Mərtəbəlilik (Bitlik)", detail: "Prosessorun bir taktda emal edə bildiyi ikilik mərtəbələrin (bitlərin) sayıdır. Müasir CPU-lar 64-bitlikdir (əvvəllər 32-bit)." },
        { name: "Nüvə sayı (Cores)", detail: "Bir kristalda yerləşən müstəqil hesablama bloklarının sayı (2, 4, 8, 16 nüvə). Çoxnüvəlilik paralel işi sürətləndirir." },
        { name: "Keş yaddaş (L1, L2, L3)", detail: "Prosessor daxilində yerləşən çox sürətli SRAM yaddaş. L1 ən kiçik və ən sürətli, L3 isə daha böyük həcmli ümumi keşdir." },
        { name: "ALU və CU qarşılıqlı əlaqəsi", detail: "CU əmri RAM-dan alır və deşifrə edir; ALU isə həmin əmrə uyğun riyazi/məntiqi hesablamaları icra edir." }
      ]
    },
    {
      id: "other-internal",
      title: "Qida Bloku (PSU), Soyutma Sistemi və Genişləndirmə Kartları",
      tag: "Dəstək Qurğuları",
      summary: "Kompüterin sabit işləməsi, təsvir, səs və şəbəkə bağlantısı üçün zəruri daxili qurğular.",
      photoCaption: "Foto yeri: Qida Bloku (PSU), Videokart (GPU) və Kuler sistemi",
      subparts: [
        { name: "Qida bloku (PSU)", detail: "220V dəyişən cərəyanı sistem blokunun qurğuları üçün sabit gərginliyə (+12V, +5V, +3.3V) çevirir. Gücü Vatt (W) ilə ölçülür." },
        { name: "Soyutma sistemi", detail: "Prosessor və videokartın qızmasının qarşısını alır: radiator (alüminium/mis), ventilyator (kuler), termopasta və maye soyutma." },
        { name: "Videokart (GPU)", detail: "Qrafik informasiyanı emal edərək monitora ötürür. Özünün qrafik prosessoru (GPU) və video yaddaşı (VRAM) olur." },
        { name: "Səs kartı (Audio Card)", detail: "Səsi rəqəmsal formadan analoqa (çıxış) və analoqdan rəqəmsala (giriş) çevirir. Həm daxiletmə, həm xaricetmə funksiyası daşıyır." },
        { name: "Şəbəkə kartı (NIC)", detail: "Kompüteri lokal şəbəkəyə (LAN) və ya internetə qoşur. Unikal fiziki ünvana (MAC ünvanı) malikdir." }
      ]
    }
  ],

  memoryTable: [
    {
      name: "Registr yaddaş",
      category: "internal",
      typeLabel: "Daxili (CPU daxili)",
      volatile: true,
      volatileLabel: "Enerjidən asılı",
      speed: "Ən yüksək (nanosaniyədən az)",
      capacity: "Bir neçə bayt",
      purpose: "Prosessorun bilavasitə emal etdiyi ədəd və əmrləri saxlayır."
    },
    {
      name: "Keş yaddaş (L1, L2, L3 / SRAM)",
      category: "internal",
      typeLabel: "Daxili (Əsas)",
      volatile: true,
      volatileLabel: "Enerjidən asılı",
      speed: "Çox yüksək",
      capacity: "KB – bir neçə MB",
      purpose: "CPU ilə RAM arasında sürət fərqini tarazlayan bufer yaddaş."
    },
    {
      name: "RAM (Əməli yaddaş / DRAM)",
      category: "internal",
      typeLabel: "Daxili (Əsas)",
      volatile: true,
      volatileLabel: "Enerjidən asılı (Müvəqqəti)",
      speed: "Yüksək",
      capacity: "4 GB – 128+ GB",
      purpose: "Aktiv işləyən proqramları, ƏS-ni və verilənləri müvəqqəti saxlayır."
    },
    {
      name: "ROM (Daimi yaddaş)",
      category: "internal",
      typeLabel: "Daxili (Əsas)",
      volatile: false,
      volatileLabel: "Enerjidən asılı deyil",
      speed: "Orta",
      capacity: "Bir neçə MB",
      purpose: "BIOS/UEFI və ilkin test (POST) proqramlarını daimi saxlayır."
    },
    {
      name: "CMOS yaddaş",
      category: "internal",
      typeLabel: "Daxili (Batareyalı)",
      volatile: false,
      volatileLabel: "Enerjidən asılı deyil (Batareya)",
      speed: "Aşağı-orta",
      capacity: "Bir neçə yüz bayt",
      purpose: "Sistem saatını, tarixi və aparat konfiqurasiyasını saxlayır."
    },
    {
      name: "Video yaddaş (VRAM)",
      category: "internal",
      typeLabel: "Daxili (Videokart)",
      volatile: true,
      volatileLabel: "Enerjidən asılı",
      speed: "Çox yüksək",
      capacity: "2 GB – 24+ GB",
      purpose: "Ekrana çıxarılacaq kadrları və 3D teksturaları saxlayır."
    },
    {
      name: "SSD (Bərk cisimli disk)",
      category: "external",
      typeLabel: "Xarici (Yarımkeçirici)",
      volatile: false,
      volatileLabel: "Enerjidən asılı deyil",
      speed: "Yüksək (500–7000 MB/s)",
      capacity: "128 GB – 8+ TB",
      purpose: "ƏS və proqramların sürətli yüklənməsi, daimi saxlanması."
    },
    {
      name: "HDD (Sərt maqnit disk)",
      category: "external",
      typeLabel: "Xarici (Maqnit)",
      volatile: false,
      volatileLabel: "Enerjidən asılı deyil",
      speed: "Orta (100–160 MB/s)",
      capacity: "500 GB – 20+ TB",
      purpose: "Böyük həcmli arxiv, fayl və verilənlərin uzunmüddətli saxlanması."
    },
    {
      name: "Optik disklər (CD, DVD, Blu-ray)",
      category: "external",
      typeLabel: "Xarici (Optik)",
      volatile: false,
      volatileLabel: "Enerjidən asılı deyil",
      speed: "Aşağı",
      capacity: "CD: 700 MB, DVD: 4.7 GB, BD: 25–50 GB",
      purpose: "Lazer şüası ilə oxunan/yazılan arxiv və media daşıyıcıları."
    },
    {
      name: "Fleş yaddaş (USB Flash, SD kart)",
      category: "external",
      typeLabel: "Xarici (Yarımkeçirici)",
      volatile: false,
      volatileLabel: "Enerjidən asılı deyil",
      speed: "Orta-yüksək",
      capacity: "8 GB – 2 TB",
      purpose: "Məlumatların rahat daşınması və mobil qurğularda saxlanması."
    }
  ],

  peripherals: [
    // INPUT
    {
      name: "Klaviatura (Keyboard)",
      type: "input",
      typeLabel: "Daxiletmə (Input)",
      purpose: "Hərf, rəqəm, durğu işarələri və idarəetmə əmrlərini kompüterə daxil etmək.",
      specs: ["104–105 düymə", "Mexaniki / Membran", "USB / Simsiz"],
      principle: "Düymə basıldıqda altında yerləşən kontakt qapanır, xüsusi skan-kod formalaşır və prosessora ötürülür.",
      caption: "Foto yeri: Standart QWERTY klaviatura"
    },
    {
      name: "Siçan (Mouse)",
      type: "input",
      typeLabel: "Daxiletmə (Input)",
      purpose: "Qrafik interfeysdə kursoru idarə etmək və obyektləri seçmək (manipulyator).",
      specs: ["DPI (həssaslıq)", "Optik / Lazer sensor", "2-3+ düymə"],
      principle: "Optik sensor səthin şəklini saniyədə minlərlə dəfə çəkərək yerdəyişməni koordinatlara çevirir.",
      caption: "Foto yeri: Optik simli və ya simsiz siçan"
    },
    {
      name: "Skaner (Scanner)",
      type: "input",
      typeLabel: "Daxiletmə (Input)",
      purpose: "Kağız üzərindəki mətn və qrafik təsvirləri rəqəmsal formata çevirib kompüterə daxil etmək.",
      specs: ["Ayırdetmə: DPI (600–4800)", "Rəng dərinliyi: bit", "Planşet / Əl"],
      principle: "İşıq mənbəyi sənədi işıqlandırır, əks olunan işıq CCD/CIS sensoruna düşərək rəqəmsal piksellərə çevrilir.",
      caption: "Foto yeri: Planşet tipli rəqəmsal skaner"
    },
    {
      name: "Mikrofon",
      type: "input",
      typeLabel: "Daxiletmə (Input)",
      purpose: "Səs dalğalarını elektrik siqnalına çevirərək kompüterə daxil etmək.",
      specs: ["Tezlik: 20 Hz – 20 kHz", "Həssaslıq (dB)", "3.5 mm / USB"],
      principle: "Səs təzyiqi membranı titrədir, elektromaqnit və ya kondensator üsulu ilə siqnal səs kartına ötürülür.",
      caption: "Foto yeri: Masaüstü və ya studiya mikrofonu"
    },
    {
      name: "Veb-kamera (Web-camera)",
      type: "input",
      typeLabel: "Daxiletmə (Input)",
      purpose: "Real vaxt rejimində video təsviri çəkib kompüterə daxil etmək.",
      specs: ["720p / 1080p / 4K", "FPS (30–60 kadr/san)", "USB"],
      principle: "Obyektivdən keçən işıq CMOS matrisinə düşür və ardıcıl rəqəmsal video kadrlara çevrilir.",
      caption: "Foto yeri: Full HD veb-kamera"
    },
    {
      name: "Qrafik planşet (Digitizer)",
      type: "input",
      typeLabel: "Daxiletmə (Input)",
      purpose: "Xüsusi qələmlə (stilus) əl ilə çəkilən rəsmləri və imzaları birbaşa kompüterə daxil etmək.",
      specs: ["LPI (xətt/düym)", "Təzyiq səviyyəsi (2048–8192)", "Stilus qələm"],
      principle: "İşçi səthdəki elektromaqnit şəbəkə stilusun mövqeyini və basılma gücünü dəqiq oxuyur.",
      caption: "Foto yeri: Stilus qələmli qrafik planşet (Digitizer)"
    },
    {
      name: "Coystik (Joystick)",
      type: "input",
      typeLabel: "Daxiletmə (Input)",
      purpose: "Oyunlarda və uçuş simulyatorlarında obyektlərin hərəkətini idarə etmək.",
      specs: ["Oxlu tutacaq", "Əlavə düymələr", "USB / Bluetooth"],
      principle: "Tutacağın müxtəlif istiqamətlərə əyilmə bucağı elektrik siqnallarına çevrilərək istiqaməti bildirir.",
      caption: "Foto yeri: Oyun manipulyatoru — Coystik"
    },
    {
      name: "Trekbol (Trackball)",
      type: "input",
      typeLabel: "Daxiletmə (Input)",
      purpose: "Məhdud masa sahəsində kursoru barmaqla diyirlənən kürə vasitəsilə idarə etmək.",
      specs: ["Diyirlənən kürə", "Sabit korpus", "Optik sensor"],
      principle: "Korpus yerində qalır, istifadəçi yalnız üst hissədəki kürəni fırladır və sensor bunu kursor hərəkətinə çevirir.",
      caption: "Foto yeri: Kürəli manipulyator — Trekbol"
    },
    {
      name: "Taçpad (Touchpad)",
      type: "input",
      typeLabel: "Daxiletmə (Input)",
      purpose: "Noutbuklarda siçanı əvəz edən sensorlu idarəetmə paneli.",
      specs: ["Tutumlu (kapasitiv) səth", "Multi-touch jestlər", "İnteqrasiya olunmuş"],
      principle: "Barmağın toxunuşu səthdəki elektrik tutumunu dəyişir və koordinatlar qeydə alınır.",
      caption: "Foto yeri: Noutbuk üzərində sensorlu Taçpad"
    },
    {
      name: "İşıqlı qələm (Light Pen)",
      type: "input",
      typeLabel: "Daxiletmə (Input)",
      purpose: "Ekran səthinə toxunaraq obyektləri seçmək və ya qrafika çəkmək.",
      specs: ["Fotohəssas ucluq", "Köhnə CRT monitorlar", "Yüksək dəqiqlik"],
      principle: "Ucluğundakı fotodiod elektron şüasının ekranı işıqlandırdığı anı tutaraq koordinatı müəyyən edir.",
      caption: "Foto yeri: İşıqlı qələm (Light Pen)"
    },

    // OUTPUT
    {
      name: "Monitor (Displey)",
      type: "output",
      typeLabel: "Xaricetmə (Output)",
      purpose: "Qrafik və mətn informasiyasını vizual şəkildə ekranda əks etdirmək.",
      specs: ["LCD / LED / OLED", "Diaqonal (düym)", "İcazə (px)", "Cavab müddəti (ms)", "Tezlik (Hz)"],
      principle: "Videokartdan gələn siqnal əsasında ekrandakı milyonlarla pikselin (RGB) rəngi və parlaqlığı idarə olunur.",
      caption: "Foto yeri: Müasir IPS/OLED Monitor"
    },
    {
      name: "Printer (Matrisli, Şırnaqlı, Lazer, 3D)",
      type: "output",
      typeLabel: "Xaricetmə (Output)",
      purpose: "Mətn və qrafik məlumatları kağız (və ya 3D material) üzərinə çap etmək.",
      specs: ["Sürət: ppm (səh/dəq)", "Keyfiyyət: DPI", "Lazer / Şırnaqlı / Matrisli / 3D"],
      principle: "Matrisli iynələrlə zərbə vurur; şırnaqlı maye mürəkkəb püskürür; lazer toner tozunu fotobaraban və istiliklə kağıza bərkidir.",
      caption: "Foto yeri: Lazer və Şırnaqlı Printer növləri"
    },
    {
      name: "Plotter (Qrafikçəkən)",
      type: "output",
      typeLabel: "Xaricetmə (Output)",
      purpose: "Böyük formatlı (A1, A0) dəqiq çertyojlar, xəritələr, memarlıq sxemləri və afişalar çap etmək.",
      specs: ["A1 / A0 format", "Vektor və rastr dəqiqliyi", "DPI"],
      principle: "Kağız rulonu üzərində hərəkət edən çap başlığı və ya qələm mexanizmi ilə yüksək dəqiqlikli xətlər çəkir.",
      caption: "Foto yeri: Genişformatlı mühəndis Plotteri"
    },
    {
      name: "Səs ucaldan (Kolonka)",
      type: "output",
      typeLabel: "Xaricetmə (Output)",
      purpose: "Səs informasiyasını akustik dalğalar şəklində ətraf mühitə xaric etmək.",
      specs: ["Güc: Vatt (W)", "Tezlik diapazonu", "Stereo / 5.1"],
      principle: "Səs kartından gələn elektrik siqnalı elektromaqnit sarğac vasitəsilə membranı titrədərək səs yaradır.",
      caption: "Foto yeri: Akustik masaüstü kolonka sistemi"
    },
    {
      name: "Qulaqlıq (Headphones)",
      type: "output",
      typeLabel: "Xaricetmə (Output)",
      purpose: "Səs siqnalını fərdi qaydada birbaşa dinləyiciyə ötürmək.",
      specs: ["3.5 mm / USB / Bluetooth", "Müqavimət (Om)", "Səs izolyasiyası"],
      principle: "Kolonka ilə eyni elektromaqnit prinsip üzrə işləyir, lakin kiçik ölçülü dinamiklərdən ibarətdir.",
      caption: "Foto yeri: Qapalı tipli qulaqlıq"
    },
    {
      name: "Proyektor (Multimedia)",
      type: "output",
      typeLabel: "Xaricetmə (Output)",
      purpose: "Kompüterdəki təsviri böyüdərək divar və ya ağ ekran üzərinə proyeksiya etmək.",
      specs: ["Parlaqlıq: Lümen (ANSI)", "İcazə: Full HD / 4K", "LCD / DLP"],
      principle: "Güclü lampa və ya lazer işığı LCD/DLP matrisindən keçərək linzalar vasitəsilə böyüdülür.",
      caption: "Foto yeri: Tədris və təqdimat üçün Proyektor"
    },

    // I/O (Həm daxiletmə, həm xaricetmə)
    {
      name: "Sensorlu ekran (Touchscreen)",
      type: "io",
      typeLabel: "Həm daxiletmə, həm xaricetmə (I/O)",
      purpose: "Eyni zamanda həm təsviri göstərir (Output), həm də toxunuşla əmrləri qəbul edir (Input).",
      specs: ["Kapasitiv / Rezistiv", "Multi-touch", "Smartfon, Planşet, Kiosk"],
      principle: "Ekran təbəqəsi təsvir yaradır, üstündəki şəffaf sensor qat isə toxunuş koordinatlarını sistemə ötürür.",
      caption: "Foto yeri: İnteraktiv sensorlu ekran paneli"
    },
    {
      name: "Modem",
      type: "io",
      typeLabel: "Həm daxiletmə, həm xaricetmə (I/O)",
      purpose: "Telefon və ya rabitə xətti ilə verilənləri həm qəbul edir (Input), həm də göndərir (Output).",
      specs: ["Modulyasiya / Demodulyasiya", "Sürət: Mbit/s", "ADSL / Optik / 4G"],
      principle: "Rəqəmsal siqnalı analoqa (modulyasiya) və əksinə analoq siqnalı rəqəmsala (demodulyasiya) çevirir.",
      caption: "Foto yeri: Rabitə modemi və marşrutizator"
    },
    {
      name: "Faks (Faksimil aparatı)",
      type: "io",
      typeLabel: "Həm daxiletmə, həm xaricetmə (I/O)",
      purpose: "Kağız sənədləri skan edib telefon xətti ilə göndərir (Input) və qəbul etdiklərini çap edir (Output).",
      specs: ["Telefon xətti", "Skaner + Printer bloku", "DPI"],
      principle: "Sənədi optik oxuyub siqnal kimi ötürür, qarşı tərəfdən gələn siqnalı isə kağıza çap edir.",
      caption: "Foto yeri: Ofis faks aparatı"
    },
    {
      name: "Çoxfunksiyalı qurğu (MFP)",
      type: "io",
      typeLabel: "Həm daxiletmə, həm xaricetmə (I/O)",
      purpose: "Bir korpusda Printer (xaricetmə), Skaner (daxiletmə) və Kseroks funksiyalarını birləşdirir.",
      specs: ["3-ü 1-də / 4-ü 1-də", "Lazer və ya Şırnaqlı", "Wi-Fi / USB"],
      principle: "Skaner bloku sənədi kompüterə daxil edir, printer bloku isə rəqəmsal sənədi kağıza xaric edir.",
      caption: "Foto yeri: Çoxfunksiyalı ofis qurğusu (MFP)"
    },
    {
      name: "Səs kartı (Audio Adapter)",
      type: "io",
      typeLabel: "Həm daxiletmə, həm xaricetmə (I/O)",
      purpose: "Mikrofondan səsi qəbul edir (ADC — daxiletmə) və kolonkaya ötürür (DAC — xaricetmə).",
      specs: ["ADC / DAC çeviricilər", "Giriş (Line-in/Mic)", "Çıxış (Line-out)"],
      principle: "Analoq-rəqəm çeviricisi səsi rəqəmsallaşdırır, rəqəm-analoq çeviricisi isə səsi səsləndirməyə hazırlayır.",
      caption: "Foto yeri: Giriş və çıxış portlu səs kartı"
    }
  ],

  quizQuestions: [
    {
      id: 1,
      type: "mcq",
      topic: "Yaddaş iyerarxiyası",
      question: "Aşağıdakı yaddaş növlərindən hansı enerjidən ASILI DEYİL və kompüter işə düşərkən avadanlıqları yoxlayan (POST) proqramı saxlayır?",
      options: ["RAM (Əməli yaddaş)", "Keş yaddaş (L1/L2)", "ROM (Daimi yaddaş)", "Registr yaddaş"],
      correct: 2,
      explanation: "ROM (Read-Only Memory) enerjidən asılı olmayan daimi yaddaşdır və daxilində BIOS/UEFI (POST) proqramını saxlayır. RAM, Keş və Registr isə enerjidən asılıdır."
    },
    {
      id: 2,
      type: "mcq",
      topic: "Yaddaş sürəti",
      question: "Yaddaş qurğularını işləmə sürətinə görə AZALAN sırası ilə düzün (ən sürətlidən ən yavaşa):",
      options: [
        "RAM → Keş → Registr → SSD → HDD",
        "Registr → Keş → RAM → SSD → HDD",
        "Keş → Registr → RAM → HDD → SSD",
        "Registr → RAM → Keş → HDD → SSD"
      ],
      correct: 1,
      explanation: "Ən sürətli yaddaş prosessorun daxilindəki Registr yaddaşdır. Sonra Keş (SRAM), daha sonra RAM (DRAM), xarici yaddaşlardan isə yarımkeçirici SSD maqnit disk HDD-dən xeyli sürətlidir."
    },
    {
      id: 3,
      type: "mcq",
      topic: "Neyman arxitekturası",
      question: "Con fon Neyman arxitekturasına görə proqram əmrlərini oxuyub deşifrə edən və digər qurğuların işini əlaqələndirən blok hansıdır?",
      options: [
        "Hesab-məntiq qurğusu (ALU)",
        "İdarəetmə qurğusu (CU)",
        "Xarici yaddaş",
        "Çipsetin Cənub körpüsü"
      ],
      correct: 1,
      explanation: "İdarəetmə qurğusu (CU) əmrləri yaddaşdan alır, təhlil edir və idarəetmə siqnalları göndərir. ALU isə yalnız hesab və məntiq əməliyyatlarını icra edir."
    },
    {
      id: 4,
      type: "mcq",
      topic: "Periferiya qurğuları",
      question: "Aşağıdakı qurğuların hansı YALNIZ daxiletmə (Input) qurğusudur?",
      options: [
        "Sensorlu ekran (Touchscreen)",
        "Modem",
        "Qrafik planşet (Digitizer)",
        "Çoxfunksiyalı qurğu (MFP)"
      ],
      correct: 2,
      explanation: "Qrafik planşet (Digitizer) əl ilə çəkilən təsvirləri kompüterə daxil edən Input qurğusudur. Sensorlu ekran, Modem və MFP isə həm daxiletmə, həm xaricetmə (I/O) qurğularıdır."
    },
    {
      id: 5,
      type: "mcq",
      topic: "Çap qurğuları",
      question: "Mühəndis çertyojlarını, memarlıq sxemlərini və A0/A1 formatlı iri xəritələri yüksək dəqiqliklə kağıza çıxarmaq üçün hansı qurğudan istifadə olunur?",
      options: ["Skaner", "Plotter", "Digitizer", "Matrisli printer"],
      correct: 1,
      explanation: "Plotter (qrafikçəkən) böyük formatlı (A1, A0) çertyoj və qrafiklərin çapı üçün nəzərdə tutulmuş xaricetmə qurğusudur. Digitizer isə daxiletmə qurğusudur."
    },
    {
      id: 6,
      type: "mcq",
      topic: "Prosessor (CPU)",
      question: "Prosessorun 'takt tezliyi' nəyi göstərir və hansı vahidlə ölçülür?",
      options: [
        "Eyni anda emal olunan bitlərin sayını — bit",
        "1 saniyədə yerinə yetirilən elementar əməliyyatların sayını — MHz / GHz",
        "Keş yaddaşın həcmini — MB",
        "Monitorun yenilənmə sürətini — ms"
      ],
      correct: 1,
      explanation: "Takt tezliyi prosessorun 1 saniyədə yerinə yetirdiyi taktların (elementar əməliyyatların) sayıdır və Hers (MHz, GHz) ilə ölçülür. Eyni anda emal olunan bitlərin sayı isə mərtəbəlilikdir."
    },
    {
      id: 7,
      type: "mcq",
      topic: "Ana plata və Çipset",
      question: "Ana plata üzərindəki Şimal körpüsü (Northbridge) hansı qurğular arasında yüksək sürətli əlaqəni təmin edir?",
      options: [
        "USB portlar, Audio və BIOS arasında",
        "CPU, RAM və Videokart (PCIe x16) arasında",
        "Printer, Skaner və Modem arasında",
        "Yalnız HDD və optik disklər arasında"
      ],
      correct: 1,
      explanation: "Şimal körpüsü ən sürətli qovşaqları — Prosessor (CPU), Əməli yaddaş (RAM) və Videokartı əlaqələndirir. USB, SATA, Audio və BIOS isə Cənub körpüsünün nəzarətindədir."
    },
    {
      id: 8,
      type: "mcq",
      topic: "Kompüterlərin təsnifatı",
      question: "İş prinsipinə görə fasiləsiz fiziki kəmiyyətlərlə (gərginlik, təzyiq, temperatur) işləyən kompüterlər necə adlanır?",
      options: ["Rəqəmsal kompüterlər", "Analoq kompüterlər", "Meynfreymlər", "Ultrabuklar"],
      correct: 1,
      explanation: "Analoq kompüterlər informasiyanı fasiləsiz fiziki kəmiyyətlər şəklində emal edir. Rəqəmsal kompüterlər isə diskret (0 və 1) siqnallarla işləyir."
    },
    {
      id: 9,
      type: "mcq",
      topic: "Printer növləri",
      question: "Hansı printer növü çap zamanı toner tozundan, fotobarabandan və lazer şüasından istifadə edərək yüksək sürət və keyfiyyət verir?",
      options: ["Matrisli printer", "Şırnaqlı printer", "Lazer printer", "Termoprinter"],
      correct: 2,
      explanation: "Lazer printerlər elektroqrafik üsulla (lazer şüası + fotobaraban + quru toner tozu + qızdırıcı soba) işləyir."
    },
    {
      id: 10,
      type: "mcq",
      topic: "CMOS və BIOS",
      question: "Ana plata üzərindəki kiçik batareya çıxarılarsa, kompüterdə hansı məlumatlar sıfırlanar?",
      options: [
        "Sərt diskdəki (HDD) bütün fayllar silinər",
        "Sistem tarixi, saatı və CMOS yaddaşdakı konfiqurasiya ayarları",
        "Əməliyyat sistemi (Windows) silinər",
        "Prosessorun takt tezliyi yarıya düşər"
      ],
      correct: 1,
      explanation: "CMOS yaddaş ana platadakı batareya hesabına sistem saatını, tarixi və BIOS sazlamalarını saxlayır. Batareya çıxarıldıqda yalnız bu ayarlar zavod vəziyyətinə qayıdır."
    },
    {
      id: 11,
      type: "mcq",
      topic: "Xarici yaddaş",
      question: "Aşağıdakı xarici yaddaş qurğularından hansı iş prinsipinə görə YARIMKEÇİRİCİ (fleş) yaddaşa aiddir?",
      options: ["HDD (Sərt disk)", "DVD-RW", "SSD (Solid-State Drive)", "FDD (Disket)"],
      correct: 2,
      explanation: "SSD (və USB fleş kartlar) hərəkətli mexaniki hissəsi olmayan yarımkeçirici fleş yaddaş mikrosxemlərindən ibarətdir. HDD və FDD maqnit, DVD isə optik yaddaşdır."
    },
    {
      id: 12,
      type: "mcq",
      topic: "Monitor xarakteristikaları",
      question: "Monitorun ekranında təsvirin keyfiyyətini və kəskinliyini müəyyən edən əsas parametr — üfüqi və şaquli piksellərin sayı necə adlanır?",
      options: ["Diaqonal (düym)", "Cavab müddəti (ms)", "Ekran icazəsi (Resolution)", "Takt tezliyi (GHz)"],
      correct: 2,
      explanation: "Ekran icazəsi (Resolution, məsələn 1920×1080) ekrandakı üfüqi və şaquli piksellərin sayını göstərir. Diaqonal ekranın ölçüsünü, ms isə pikselin rəng dəyişmə sürətini bildirir."
    },
    {
      id: 13,
      type: "mcq",
      topic: "Sistem şinləri",
      question: "Ana plata üzərində yaddaş xanasının nömrəsini ötürən şin hansıdır?",
      options: ["Verilənlər şini (Data Bus)", "Ünvan şini (Address Bus)", "İdarəetmə şini (Control Bus)", "Qida şini"],
      correct: 1,
      explanation: "Ünvan şini (birtərəfli) prosessorun müraciət etdiyi yaddaş xanasının və ya qurğunun ünvanını ötürür."
    },
    {
      id: 14,
      type: "mcq",
      topic: "Kompüterlərin təsnifatı",
      question: "Həm daxiletmə, həm də xaricetmə funksiyasını yerinə yetirən qurğular sırasını seçin:",
      options: [
        "Klaviatura, Skaner, Plotter",
        "Monitor, Printer, Proyektor",
        "Modem, Sensorlu ekran, Səs kartı",
        "Mikrofon, Trekbol, Veb-kamera"
      ],
      correct: 2,
      explanation: "Modem (məlumat göndərir və alır), Sensorlu ekran (göstərir və toxunuşu qəbul edir) və Səs kartı (mikrofondan alır, kolonkaya verir) ikitərəfli (I/O) qurğulardır."
    },
    // MATCHING QUESTIONS (DİM 2-ci hissə tipli)
    {
      id: 15,
      type: "matching",
      topic: "DİM Uyğunluq • Qurğuların təsnifatı",
      question: "Qurğuları funksional qrupları ilə uyğunlaşdırın:",
      pairs: [
        { left: "1. Skaner və Qrafik planşet", right: "Daxiletmə (Input) qurğuları" },
        { left: "2. Plotter və Proyektor", right: "Xaricetmə (Output) qurğuları" },
        { left: "3. Modem və Sensorlu ekran", right: "Həm daxiletmə, həm xaricetmə (I/O)" }
      ],
      options: [
        "Daxiletmə (Input) qurğuları",
        "Xaricetmə (Output) qurğuları",
        "Həm daxiletmə, həm xaricetmə (I/O)"
      ],
      explanation: "Skaner və qrafik planşet məlumatı kompüterə daxil edir; Plotter və Proyektor xaric edir; Modem və Sensorlu ekran isə hər iki funksiyanı icra edir."
    },
    {
      id: 16,
      type: "matching",
      topic: "DİM Uyğunluq • Yaddaş növləri",
      question: "Yaddaş növlərini onların xarakteristikası ilə uyğunlaşdırın:",
      pairs: [
        { left: "1. Keş yaddaş (SRAM)", right: "CPU ilə RAM arasında bufer rolunu oynayır" },
        { left: "2. ROM (Daimi yaddaş)", right: "Enerjidən asılı deyil, BIOS-u saxlayır" },
        { left: "3. RAM (Əməli yaddaş)", right: "Aktiv proqramları saxlayır, enerjidən asılıdır" }
      ],
      options: [
        "CPU ilə RAM arasında bufer rolunu oynayır",
        "Enerjidən asılı deyil, BIOS-u saxlayır",
        "Aktiv proqramları saxlayır, enerjidən asılıdır"
      ],
      explanation: "Keş CPU-RAM arasındakı sürət fərqini azaldır; ROM BIOS-u daimi saxlayır; RAM isə müvəqqəti əməli yaddaşdır."
    },
    {
      id: 17,
      type: "matching",
      topic: "DİM Uyğunluq • Ölçü vahidləri",
      question: "Qurğu xarakteristikalarını ölçü vahidləri ilə uyğunlaşdırın:",
      pairs: [
        { left: "1. Prosessorun takt tezliyi", right: "GHz (Giqahers)" },
        { left: "2. Skaner və Printerin ayırdetməsi", right: "DPI (Nöqtə/düym)" },
        { left: "3. Monitorun diaqonal ölçüsü", right: "Düym (Inch)" }
      ],
      options: [
        "GHz (Giqahers)",
        "DPI (Nöqtə/düym)",
        "Düym (Inch)"
      ],
      explanation: "Takt tezliyi GHz, çap/skan sıxlığı DPI, ekranın diaqonalı isə düym (1 düym ≈ 2.54 sm) ilə ölçülür."
    },
    {
      id: 18,
      type: "matching",
      topic: "DİM Uyğunluq • Xarici yaddaş texnologiyaları",
      question: "Xarici yaddaş daşıyıcılarını iş prinsipinə görə uyğunlaşdırın:",
      pairs: [
        { left: "1. HDD və FDD", right: "Maqnit yazma prinsipi" },
        { left: "2. CD, DVD, Blu-ray", right: "Optik (lazer) yazma prinsipi" },
        { left: "3. SSD və USB Flash", right: "Yarımkeçirici (fleş) yaddaş" }
      ],
      options: [
        "Maqnit yazma prinsipi",
        "Optik (lazer) yazma prinsipi",
        "Yarımkeçirici (fleş) yaddaş"
      ],
      explanation: "HDD/FDD maqnitləşmə, CD/DVD/BD lazer şüası, SSD/USB Flash isə yarımkeçirici mikrosxemlər əsasında işləyir."
    }
  ],

  glossary: [
    { term: "Ana plata (Motherboard)", cat: "Sistem bloku", def: "Kompüterin bütün daxili qurğularını bir-biri ilə əlaqələndirən əsas çap dövrə lövhəsi." },
    { term: "ALU (Hesab-məntiq qurğusu)", cat: "Prosessor", def: "Prosessorun daxilində riyazi və məntiqi əməliyyatları icra edən hissə." },
    { term: "CU (İdarəetmə qurğusu)", cat: "Prosessor", def: "Əmrləri yaddaşdan oxuyub deşifrə edən və qurğuların işini idarə edən blok." },
    { term: "BIOS / UEFI", cat: "Yaddaş", def: "ROM yaddaşda yerləşən, avadanlıqları yoxlayan (POST) və ƏS-ni yükləyən baza proqramı." },
    { term: "CMOS", cat: "Yaddaş", def: "Batareya ilə qidalanan, sistem saatını və aparat konfiqurasiyasını saxlayan yaddaş." },
    { term: "Çipset (Chipset)", cat: "Ana plata", def: "Şimal və Cənub körpülərindən ibarət olub ana platada verilənlər axınını idarə edən mikrosxemlər dəsti." },
    { term: "Şimal körpüsü (Northbridge)", cat: "Ana plata", def: "CPU, RAM və videokart (PCIe) arasında yüksək sürətli əlaqəni təmin edən çipset hissəsi." },
    { term: "Cənub körpüsü (Southbridge)", cat: "Ana plata", def: "SATA, USB, Audio, BIOS və digər nisbətən yavaş qurğuları idarə edən çipset hissəsi." },
    { term: "RAM (Əməli yaddaş)", cat: "Yaddaş", def: "Aktiv proqramları və verilənləri saxlayan, enerjidən asılı müvəqqəti daxili yaddaş." },
    { term: "ROM (Daimi yaddaş)", cat: "Yaddaş", def: "Enerjidən asılı olmayan, yalnız oxunan və BIOS proqramını saxlayan daxili yaddaş." },
    { term: "Keş yaddaş (Cache / SRAM)", cat: "Yaddaş", def: "CPU ilə RAM arasında sürət fərqini tarazlayan çox sürətli statik bufer yaddaş (L1, L2, L3)." },
    { term: "Registr yaddaş", cat: "Yaddaş", def: "Prosessorun bilavasitə daxilində yerləşən ən sürətli və ən kiçik həcmli yaddaş xanaları." },
    { term: "VRAM (Video yaddaş)", cat: "Yaddaş", def: "Videokartın üzərində yerləşən və ekran kadrlarını saxlayan sürətli yaddaş." },
    { term: "HDD (Hard Disk Drive)", cat: "Xarici yaddaş", def: "Fırlanan maqnit disklər üzərində böyük həcmli məlumat saxlayan yığıcı." },
    { term: "SSD (Solid-State Drive)", cat: "Xarici yaddaş", def: "Hərəkətli hissəsi olmayan, yarımkeçirici fleş yaddaşlı çox sürətli disk." },
    { term: "Takt tezliyi", cat: "Prosessor", def: "Prosessorun 1 saniyədə yerinə yetirdiyi elementar əməliyyatların sayı (MHz, GHz)." },
    { term: "Mərtəbəlilik", cat: "Prosessor", def: "Prosessorun bir taktda emal edə bildiyi bitlərin sayı (32-bit, 64-bit)." },
    { term: "Şin (Bus)", cat: "Ana plata", def: "Qurğular arasında siqnal ötürən xətlər: Verilənlər, Ünvan və İdarəetmə şinləri." },
    { term: "Plotter", cat: "Periferiya (Output)", def: "Böyük formatlı (A1, A0) çertyoj və xəritələri çap edən xaricetmə qurğusu." },
    { term: "Digitizer (Qrafik planşet)", cat: "Periferiya (Input)", def: "Stilus qələmlə əl rəsmlərini kompüterə daxil edən input qurğusu." },
    { term: "Skaner", cat: "Periferiya (Input)", def: "Kağız sənədləri rəqəmsal təsvirə çevirib kompüterə daxil edən qurğu." },
    { term: "DPI (Dots Per Inch)", cat: "Ölçü vahidi", def: "1 düymə düşən nöqtələrin sayı; printer və skanerin keyfiyyət göstəricisi." },
    { term: "PPM (Pages Per Minute)", cat: "Ölçü vahidi", def: "Printerin 1 dəqiqədə çap etdiyi səhifələrin sayı." },
    { term: "MFP (Çoxfunksiyalı qurğu)", cat: "Periferiya (I/O)", def: "Printer, skaner və kseroksu birləşdirən ikitərəfli qurğu." },
    { term: "Modem", cat: "Periferiya (I/O)", def: "Siqnalı modulyasiya və demodulyasiya edərək rabitə xətti ilə məlumat mübadiləsi aparan qurğu." },
    { term: "Qida bloku (PSU)", cat: "Sistem bloku", def: "Dəyişən şəbəkə gərginliyini sistem blokuna uyğun sabit gərginliyə çevirən qurğu." },
    { term: "NIC (Şəbəkə kartı)", cat: "Sistem bloku", def: "Kompüteri lokal şəbəkəyə qoşan və MAC ünvanına malik genişləndirmə kartı." },
    { term: "Superkompüter", cat: "Təsnifat", def: "Paralel prosessorlarla saniyədə trilyonlarla əməliyyat aparan ən güclü hesablama sistemi." },
    { term: "Meynfreym", cat: "Təsnifat", def: "Minlərlə istifadəçiyə eyni anda xidmət edən böyük korporativ kompüter." },
    { term: "Ultrabuk", cat: "Təsnifat", def: "Çox nazik, yüngül, SSD-li və uzun batareya ömürlü portativ kompüter." }
  ],

  goldenRules: [
    {
      title: "1. Printer vs. Plotter fərqi",
      text: "Hər ikisi xaricetmə (Output) qurğusudur. Printer standart formatlı (A4, A3) sənədlər, Plotter isə böyük formatlı (A1, A0) mühəndis çertyojları və xəritələr üçündür."
    },
    {
      title: "2. Skaner vs. Qrafik planşet (Digitizer)",
      text: "Hər ikisi daxiletmə (Input) qurğusudur. Skaner hazır kağız sənədi rəqəmsallaşdırır; Digitizer isə qələmlə (stilus) real vaxtda çəkilən rəsmi daxil edir."
    },
    {
      title: "3. RAM vs. ROM tələsi",
      text: "RAM enerjidən ASILIDIR (kompüter söndükdə məlumat silinir, aktiv proqramları saxlayır). ROM enerjidən ASILI DEYİL (BIOS/UEFI proqramını daimi saxlayır)."
    },
    {
      title: "4. HDD vs. SSD fərqi",
      text: "Hər ikisi enerjidən asılı olmayan XARİCİ yaddaşdır. HDD maqnit disklə (mexaniki, nisbətən yavaş), SSD isə yarımkeçirici fleş yaddaşla (səssiz, çox sürətli) işləyir."
    },
    {
      title: "5. İkitərəfli (I/O) qurğuları əzbər bil!",
      text: "DİM testlərində ən çox düşən I/O qurğuları: Sensorlu ekran (Touchscreen), Modem, Faks, Çoxfunksiyalı qurğu (MFP) və Səs kartı."
    },
    {
      title: "6. Yaddaş sürəti piramidası",
      text: "Sürət azalan sıra ilə: Registr > Keş (L1>L2>L3) > RAM > SSD > HDD > Optik disk (CD/DVD). Yadda saxlayın: Keş daxili, SSD/HDD isə xarici yaddaşdır!"
    }
  ]
};
