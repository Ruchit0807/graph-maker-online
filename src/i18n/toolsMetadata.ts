import type { SupportedLanguage } from './ui';

export interface ToolMeta {
  title: string;
  description: string;
  keywords: string;
}

export const supportedTools = [
  'plotter',
  'bar-graph-maker',
  'bar-chart-maker',
  'pie-chart-maker',
  'circle-graph-maker',
  'line-graph-maker',
  'scatter-plot-maker',
  'histogram-maker',
  'area-chart-maker',
  'print-graph-paper',
  'engineering-graph-paper'
] as const;

export type SupportedTool = typeof supportedTools[number];

export const toolsMetadata: Record<SupportedTool, Record<SupportedLanguage, ToolMeta>> = {
  'plotter': {
    en: {
      title: "Interactive Coordinate Plotter & Online Graph Paper – Free, No Signup",
      description: "Plot coordinates, sketch equations, and calculate slope or area under curve on interactive green graph paper, Cartesian planes, and polar grids. Free, zero signup.",
      keywords: "online graph plotter, coordinate graph plotter, interactive graph maker, green graph paper online, xy graph plotter, function graph plotter, plot line graph online, cartesian graph maker"
    },
    es: {
      title: "Trazador de Coordenadas Interactivo y Papel Milimetrado Online – Gratis",
      description: "Dibuja coordenadas, grafica ecuaciones y calcula pendientes o área bajo la curva en papel milimetrado verde interactivo y planos cartesianos.",
      keywords: "trazador de coordenadas online, graficador de funciones online, papel milimetrado interactivo, plano cartesiano online, graficar funciones matematicas"
    },
    pt: {
      title: "Traçador de Coordenadas Interativo e Papel Milimetrado Online – Grátis",
      description: "Plote coordenadas, desenhe funções matemáticas e calcule a inclinação ou a área sob a curva em papel milimetrado verde e planos cartesianos.",
      keywords: "tracador de coordenadas online, plotter de funcoes online, papel milimetrado interativo, plano cartesiano online, graficos matematicos online"
    },
    fr: {
      title: "Traceur de Coordonnées Interactif & Papier Millimétré en Ligne – Gratuit",
      description: "Tracez des coordonnées, visualisez des équations mathématiques et calculez la pente ou l'aire sous la courbe sur papier millimétré vert.",
      keywords: "traceur de coordonnees en ligne, traceur de courbes mathematiques, papier millimetre interactif, repere cartesien en ligne"
    },
    tr: {
      title: "İnteraktif Koordinat Çizici ve Online Milimetrik Kağıt – Ücretsiz",
      description: "İnteraktif yeşil milimetrik kağıt ve kartezyen düzlemde koordinatları çizin, fonksiyon eğrilerini görselleştirin. Kayıtsız ve ücretsiz.",
      keywords: "online koordinat cizici, fonksiyon grafigi cizme, milimetrik kagit online, kartezyen koordinat sistemi cizim"
    },
    de: {
      title: "Interaktiver Koordinaten-Plotter & Online-Millimeterpapier – Kostenlos",
      description: "Koordinaten plotten, Gleichungen zeichnen und Steigungen sowie Flächen unter Kurven auf interaktivem grünem Millimeterpapier berechnen.",
      keywords: "interaktiver koordinaten plotter, funktionsplotter online, millimeterpapier online, kartesisches gitter plotter"
    },
    ru: {
      title: "Интерактивный Построитель Координат и Миллиметровка Онлайн – Бесплатно",
      description: "Наносите координаты по точкам, стройте графики функций и вычисляйте площадь под кривой на интерактивной зеленой миллиметровке.",
      keywords: "построитель координат онлайн, график функций онлайн, миллиметровка интерактивная, декартова сетка онлайн"
    },
    it: {
      title: "Plotter di Coordinate Interattivo e Carta Millimetrata Online – Gratis",
      description: "Traccia coordinate, visualizza equazioni e calcola pendenze o aree sottese a curve su carta millimetrata verde interattiva.",
      keywords: "plotter coordinate online, tracciatore funzioni matematiche, carta millimetrata interattiva, piano cartesiano online"
    },
    pl: {
      title: "Interaktywny Wykres Współrzędnych i Papier Milimetrowy Online – Za Darmo",
      description: "Rysuj punkty w układzie współrzędnych, twórz wykresy funkcji i obliczaj pole pod krzywą na interaktywnym papierze milimetrowym.",
      keywords: "rysownik wspolrzednych online, wykresy funkcji online, papier milimetrowy interaktywny, uklad kartezjanski online"
    },
    ja: {
      title: "対話型座標プロッター＆オンライン方眼紙 – 無料・登録不要",
      description: "インタラクティブな緑の方眼紙や直交座標系上で座標をプロットし、関数の描画や面積計算を直感的に行える無料ツール。",
      keywords: "座標プロッター オンライン, 関数グラフ描画 オンライン, 方眼紙 プロッター, 直交座標 グラフ作成"
    },
    zh: {
      title: "交互式坐标绘制器与在线毫米坐标纸 – 免费免注册",
      description: "在真实呈现的绿色实验室坐标纸和笛卡尔平面上打点描线、绘制数学函数曲线以及计算定积分面积。",
      keywords: "在线坐标绘制器, 在线坐标纸打点, 函数图像绘制器, 笛卡尔坐标画图, 免费在线作图工具"
    },
    ko: {
      title: "인터랙티브 좌표 플로터 및 온라인 모눈종이 – 무료, 가입 불필요",
      description: "인터랙티브 녹색 모눈종이와 직교좌표계 위에서 좌표를 찍고 함수 그래프를 그리며 곡선 아래 면적을 계산하세요.",
      keywords: "온라인 좌표 플로터, 함수 그래프 그리기, 온라인 모눈종이, 직교좌표계 플로터"
    },
    vi: {
      title: "Bộ Vẽ Tọa Độ Trực Quan & Giấy Kẻ Ô Li Online – Miễn Phí",
      description: "Chấm điểm tọa độ, vẽ đồ thị hàm số và tính diện tích dưới đường cong trên giấy kẻ ô li xanh tương tác.",
      keywords: "bo ve toa do online, ve do thi ham so online, giay ke o li truc tuyen, mat phang toa do descartes"
    },
    ar: {
      title: "راسم الإحداثيات التفاعلي وورق الرسم البياني أونلاين – مجاناً",
      description: "ارسم النقاط والإحداثيات، مثّل المعادلات الرياضية واحسب المساحة تحت المنحنى على ورق رسم بياني أخضر تفاعلي.",
      keywords: "راسم الاحداثيات اونلاين, رسم الدوال الرياضية, ورق رسم بياني تفاعلي, المستوى الديكارتي"
    },
    id: {
      title: "Plotter Koordinat Interaktif & Kertas Milimeter Blok Online – Gratis",
      description: "Plot koordinat, gambar fungsi matematika, dan hitung luas area di bawah kurva pada kertas milimeter blok hijau interaktif.",
      keywords: "plotter koordinat online, gambar grafik fungsi online, kertas milimeter blok interaktif, bidang kartesius"
    }
  },
  'bar-graph-maker': {
    en: {
      title: "Free Online Bar Graph Maker – Create Column & Bar Charts Online",
      description: "Make custom bar graphs and column charts online for free. Customize vertical and horizontal layouts, colors, categories, and labels. Export high-resolution PNG or SVG.",
      keywords: "bar graph maker, free bar graph maker, bar chart maker, create bar graph online, horizontal bar chart generator, column chart maker"
    },
    es: {
      title: "Creador de Gráficos de Barras Online Gratis – Columnas y Barras",
      description: "Crea gráficos de barras y columnas online gratis. Personaliza colores, categorías, orientación vertical u horizontal y exporta en PNG o SVG.",
      keywords: "creador de graficos de barras online, grafico de barras gratis, grafico de columnas online, hacer grafico de barras"
    },
    pt: {
      title: "Criador de Gráficos de Barras Online Grátis – Colunas e Barras",
      description: "Crie gráficos de barras e colunas personalizados online gratuitamente. Altere cores, categorias, orientação e exporte em alta resolução.",
      keywords: "criador de graficos de barras online, grafico de colunas gratis, fazer grafico de barras online"
    },
    fr: {
      title: "Créateur de Diagramme en Bâtons en Ligne Gratuit – Graphique en Barres",
      description: "Créez des diagrammes en bâtons et graphiques à barres en ligne gratuitement. Personnalisez couleurs, catégories et exportez en PNG ou SVG.",
      keywords: "createur de diagramme en batons, graphique en barres en ligne gratuit, diagramme a colonnes"
    },
    tr: {
      title: "Ücretsiz Online Sütun Grafiği Çizici – Çubuk Grafik Oluşturucu",
      description: "Ücretsiz sütun ve çubuk grafikleri oluşturun. Dikey ve yatay düzenleri, renkleri ve etiketleri özelleştirin, yüksek çözünürlükte indirin.",
      keywords: "sutun grafigi cizici, cubuk grafik olusturucu online, ucretsiz grafik yapma"
    },
    de: {
      title: "Kostenloser Online-Balkendiagramm-Ersteller – Säulendiagramme",
      description: "Erstellen Sie online kostenlose Balken- und Säulendiagramme. Passen Sie Farben, Kategorien und Beschriftungen an und exportieren Sie PNG oder SVG.",
      keywords: "balkendiagramm online erstellen, saulendiagramm erstellen kostenlos, balkengrafik generator"
    },
    ru: {
      title: "Построить Столбчатую Диаграмму Онлайн Бесплатно – Конструктор",
      description: "Создавайте столбчатые диаграммы и гистограммы онлайн бесплатно. Настраивайте цвета, категории и ориентацию, скачивайте в PNG и SVG.",
      keywords: "столбчатая диаграмма онлайн, построить столбчатую диаграмму бесплатно, конструктор диаграмм"
    },
    it: {
      title: "Crea Grafici a Barre Online Gratis – Istogrammi e Colonne",
      description: "Crea grafici a barre verticali e orizzontali online gratuitamente. Personalizza colori, categorie e scarica immagini PNG o SVG.",
      keywords: "creare grafici a barre online, grafico a colonne gratis, generatore grafici a barre"
    },
    pl: {
      title: "Tworzenie Wykresów Słupkowych Online Za Darmo – Kreator",
      description: "Twórz wykresy słupkowe i kolumnowe online za darmo. Dostosuj orientację pionową i poziomą, kolory oraz etykiety.",
      keywords: "tworzenie wykresow slupkowych online, wykres kolumnowy za darmo, program do wykresow slupkowych"
    },
    ja: {
      title: "棒グラフ作成ツール 無料オンライン – 縦棒・横棒グラフジェネレーター",
      description: "無料のオンライン棒グラフ作成ツール。縦棒・横棒の切り替え、カラーパレット調整、高解像度PNG/SVG保存に対応。",
      keywords: "棒グラフ 作成 オンライン, 棒グラフ 作成 無料, 縦棒グラフ 作成, 柱状グラフ"
    },
    zh: {
      title: "免费在线柱状图生成器 – 制作条形统计图与柱形图",
      description: "免费在线制作个性化柱状图与条形图。支持横向及竖向排版、自定义配色方案与标签，一键导出高清图片。",
      keywords: "在线柱状图制作, 免费制作条形图, 柱状统计图生成器, 在线画柱状图"
    },
    ko: {
      title: "무료 온라인 막대그래프 만들기 – 세로 막대 및 가로 막대 차트",
      description: "브라우저에서 바로 만드는 무료 막대그래프 생성기. 가로/세로 레이아웃, 색상, 카테고리를 편집하고 고화질 이미지로 저장하세요.",
      keywords: "막대그래프 만들기, 무료 막대그래프 생성기, 온라인 바 차트 만들기"
    },
    vi: {
      title: "Tạo Biểu Đồ Cột Online Miễn Phí – Biểu Đồ Cột Ngang & Dọc",
      description: "Tạo biểu đồ cột online hoàn toàn miễn phí. Tùy chỉnh màu sắc, danh mục, dạng cột đứng hoặc ngang và xuất ảnh chất lượng cao.",
      keywords: "tao bieu do cot online, ve bieu do cot truc tuyen, bieu do hinh cot mien phi"
    },
    ar: {
      title: "صانع الرسوم البيانية العمودية أونلاين مجاناً – مخطط الأعمدة",
      description: "أنشئ رسوماً بيانية عمودية وشريطية أونلاين مجاناً. خصص الألوان، الفئات، والتخطيط الأفقي أو الرأسي وصدّر الصور بدقة عالية.",
      keywords: "رسم بياني عمودي اون لاين, صانع مخطط الاعمدة, رسم بياني شريطي مجاني"
    },
    id: {
      title: "Pembuat Diagram Batang Online Gratis – Grafik Kolom & Batang",
      description: "Buat diagram batang dan grafik kolom kustom secara gratis. Atur orientasi vertikal atau horizontal, warna, dan unduh gambar beresolusi tinggi.",
      keywords: "pembuat diagram batang online, buat grafik batang gratis, diagram kolom online"
    }
  },
  'bar-chart-maker': {
    en: {
      title: "Free Online Bar Chart Maker – Column & Bar Charts",
      description: "Make custom bar charts online for free. Customize layouts, colors, and labels.",
      keywords: "bar chart maker, create bar chart online, column chart maker"
    },
    es: {
      title: "Creador de Gráficos de Columnas Online Gratis",
      description: "Crea gráficos de columnas y barras online gratis con descarga inmediata.",
      keywords: "grafico de columnas online, creador de graficos de barras"
    },
    pt: {
      title: "Criador de Gráficos de Colunas Online Grátis",
      description: "Faça gráficos de colunas online gratuitamente para relatórios e apresentações.",
      keywords: "grafico de colunas online, criador de graficos"
    },
    fr: {
      title: "Générateur de Graphique en Colonnes en Ligne",
      description: "Concevez vos graphiques en colonnes facilement et gratuitement en ligne.",
      keywords: "graphique en colonnes en ligne, diagramme en batons"
    },
    tr: {
      title: "Online Sütun Grafik Oluşturucu",
      description: "Online sütun grafikleri tasarlayın ve yüksek çözünürlükte kaydedin.",
      keywords: "sutun grafik olusturucu, online grafik cizme"
    },
    de: {
      title: "Online-Säulendiagramm-Ersteller Kostenlos",
      description: "Erstellen und gestalten Sie Säulendiagramme online ohne Anmeldung.",
      keywords: "saulendiagramm online erstellen, balkendiagramm"
    },
    ru: {
      title: "Конструктор Столбчатых Графиков Онлайн",
      description: "Удобный онлайн конструктор столбчатых графиков и диаграмм.",
      keywords: "столбчатый график онлайн, построить диаграмму"
    },
    it: {
      title: "Creatore di Grafici a Colonne Online",
      description: "Crea diagrammi a colonne online in modo rapido e gratuito.",
      keywords: "grafico a colonne online, crea istogrammi"
    },
    pl: {
      title: "Kreator Wykresów Kolumnowych Online",
      description: "Projektuj wykresy kolumnowe online za darmo bez rejestracji.",
      keywords: "wykres kolumnowy online, kreator wykresow"
    },
    ja: {
      title: "柱状グラフ作成ツール オンライン無料",
      description: "簡単に使える無料のオンライン柱状・棒グラフ作成ジェネレーター。",
      keywords: "柱状グラフ 作成, 棒グラフ 作成 オンライン"
    },
    zh: {
      title: "在线柱形图制作工具 – 免费生成图表",
      description: "快速制作专业立式柱形图，支持自定义数据和色彩。",
      keywords: "在线柱形图制作, 柱状图生成器"
    },
    ko: {
      title: "온라인 기둥 차트 만들기 – 무료",
      description: "온라인에서 빠르고 간편하게 만드는 기둥형 막대그래프.",
      keywords: "기둥 차트 만들기, 막대그래프 온라인"
    },
    vi: {
      title: "Công Cụ Tạo Biểu Đồ Cột Đứng Trực Tuyến",
      description: "Thiết kế biểu đồ cột đứng đẹp mắt và xuất ảnh sắc nét.",
      keywords: "bieu do cot dung online, tao bieu do"
    },
    ar: {
      title: "أداة إنشاء مخططات الأعمدة أونلاين",
      description: "صمم مخططات أعمدة بيانية احترافية مجاناً عبر الإنترنت.",
      keywords: "مخطط اعمدة اونلاين, رسم بياني عمودي"
    },
    id: {
      title: "Alat Pembuat Grafik Kolom Online",
      description: "Rancang grafik kolom online gratis dengan mudah dan cepat.",
      keywords: "grafik kolom online, pembuat diagram batang"
    }
  },
  'pie-chart-maker': {
    en: {
      title: "Free Online Pie Chart Maker – Create Donut & Pie Graphs Online",
      description: "Create custom pie charts and donut charts online for free. Customize slice colors, labels, percentages, and explode effects. Export high-res PNG or SVG.",
      keywords: "pie chart maker, free pie chart maker, create pie chart online, donut chart generator, percentage circle graph, online pie chart tool"
    },
    es: {
      title: "Creador de Gráficos de Sectores y Pastel Online Gratis",
      description: "Diseña gráficos de pastel y circulares online gratis. Personaliza colores, porcentajes y porciones destacadas con descarga en PNG o SVG.",
      keywords: "creador de graficos de pastel online, grafico circular gratis, grafico de sectores online, hacer grafico de tarta"
    },
    pt: {
      title: "Criador de Gráficos de Pizza Online Grátis – Gráfico Circular",
      description: "Crie gráficos de pizza e rosca personalizados online gratuitamente. Altere cores de fatias, percentuais e baixe em alta resolução.",
      keywords: "criador de grafico de pizza online, grafico circular gratis, fazer grafico de pizza online"
    },
    fr: {
      title: "Créateur de Diagramme Circulaire en Ligne Gratuit – Camembert",
      description: "Créez des diagrammes circulaires (camembert) et anneaux gratuitement en ligne. Affichez les pourcentages et exportez vos visuels.",
      keywords: "createur de diagramme circulaire, graphique camembert en ligne, diagramme en anneau gratuit"
    },
    tr: {
      title: "Ücretsiz Online Pasta Grafik Çizici – Daire Grafik Oluşturucu",
      description: "Ücretsiz pasta ve halka grafikleri oluşturun. Dilim renklerini, yüzdeleri ve etiketleri özelleştirin, PNG/SVG formatında kaydedin.",
      keywords: "pasta grafik cizici online, daire grafik olusturucu, ucretsiz pasta grafik yapma"
    },
    de: {
      title: "Kostenloser Online-Kreisdiagramm-Ersteller – Tortendiagramme",
      description: "Erstellen Sie online kostenlose Kreis- und Donutdiagramme. Passen Sie Farben, Segmente und Prozentwerte an.",
      keywords: "kreisdiagramm online erstellen, tortendiagramm kostenlos, donut diagramm generator"
    },
    ru: {
      title: "Построить Круговую Диаграмму Онлайн Бесплатно – Конструктор",
      description: "Создавайте круговые диаграммы и диаграммы-пончики онлайн бесплатно. Настраивайте проценты, цвета секторов и сохраняйте в PNG/SVG.",
      keywords: "круговая диаграмма онлайн, построить круговую диаграмму, круговой график с процентами"
    },
    it: {
      title: "Crea Grafici a Torta Online Gratis – Diagrammi Circolari",
      description: "Crea grafici a torta e a ciambella online gratis. Calcolo automatico delle percentuali e download immediato.",
      keywords: "creare grafici a torta online, diagramma circolare gratis, grafico a ciambella online"
    },
    pl: {
      title: "Tworzenie Wykresów Kołowych Online Za Darmo – Kreator",
      description: "Twórz wykresy kołowe i pierścieniowe z procentami online za darmo. Dostosuj wycinki i pobieraj w wysokiej jakości.",
      keywords: "tworzenie wykresow kolowych online, wykres kolowy za darmo, program do wykresow kolowych"
    },
    ja: {
      title: "円グラフ作成ツール 無料オンライン – ドーナツグラフジェネレーター",
      description: "パーセンテージ付きの円グラフやドーナツグラフを簡単に作成できる無料オンラインツール。高画質画像出力に対応。",
      keywords: "円グラフ 作成 オンライン, 円グラフ 作成 無料, ドーナツグラフ 作成, 割合グラフ"
    },
    zh: {
      title: "免费在线饼图生成器 – 制作扇形统计图与环形图",
      description: "免费在线制作带百分比标注的饼图和环形图。自定义扇区颜色与数据，直观展现比例分布。",
      keywords: "在线饼图制作, 免费制作扇形图, 环形统计图生成器, 在线画饼图"
    },
    ko: {
      title: "무료 온라인 원그래프 만들기 – 파이 차트 및 도넛 차트",
      description: "백분율이 자동으로 계산되는 무료 온라인 원그래프 생성기. 조각 색상과 레이블을 편집하여 즉시 저장하세요.",
      keywords: "원그래프 만들기, 파이 차트 만들기, 무료 원형 그래프 생성기"
    },
    vi: {
      title: "Tạo Biểu Đồ Tròn Online Miễn Phí – Biểu Đồ Hình Quạt",
      description: "Thiết kế biểu đồ tròn và biểu đồ vành khuyên online miễn phí với tỷ lệ phần trăm trực quan, xuất ảnh chất lượng cao.",
      keywords: "tao bieu do tron online, ve bieu do hinh quat, bieu do phan tram tron"
    },
    ar: {
      title: "صانع الرسوم البيانية الدائرية أونلاين مجاناً – مخطط الدائرة",
      description: "أنشئ مخططات بيانية دائرية وحلقية بنسب مئوية واضحة مجاناً عبر المتصفح دون الحاجة لأي برامج إضافية.",
      keywords: "رسم بياني دائري اون لاين, صانع مخطط الدائرة, رسم بياني للنسب المئوية"
    },
    id: {
      title: "Pembuat Diagram Lingkaran Online Gratis – Pie Chart & Donat",
      description: "Buat diagram lingkaran dan diagram donat dengan persentase otomatis secara gratis. Unduh gambar resolusi tinggi dengan cepat.",
      keywords: "pembuat diagram lingkaran online, buat pie chart gratis, diagram lingkaran persentase"
    }
  },
  'circle-graph-maker': {
    en: {
      title: "Circle Graph Maker – Free Online Circle Charts with Angles & Percents",
      description: "Create circle graphs online for homework, math class, and projects. Calculate central angles (360°), percentages, and slice fractions.",
      keywords: "circle graph maker, online circle graph, circle chart generator, central angles calculator, circle graph with degrees"
    },
    es: {
      title: "Creador de Gráficos Circulares con Ángulos y Porcentajes Gratis",
      description: "Crea gráficos circulares calculando grados (360°) y porcentajes de forma interactiva y gratuita.",
      keywords: "grafico circular online, creador de grafico de circulo, angulos en grafico circular"
    },
    pt: {
      title: "Criador de Gráficos Circulares com Ângulos e Percentuais Grátis",
      description: "Calcule ângulos centrais (360°) e porcentagens para trabalhos escolares em gráficos circulares.",
      keywords: "grafico circular online, criador de graficos circulares, angulos grafico pizza"
    },
    fr: {
      title: "Générateur de Graphique Circulaire avec Angles et Pourcentages",
      description: "Tracez des diagrammes circulaires avec calcul automatique des angles au centre (360°).",
      keywords: "graphique circulaire en ligne, diagramme circulaire angles"
    },
    tr: {
      title: "Online Daire Grafik Çizici – Açı ve Yüzde Hesaplama",
      description: "Merkez açıları (360°) ve yüzdeleri hesaplayarak daire grafikleri oluşturun.",
      keywords: "daire grafik cizici online, merkez aci hesaplama grafik"
    },
    de: {
      title: "Online-Kreisdiagramm mit Winkeln & Prozenten Erstellen",
      description: "Kreisdiagramme für Mathematik und Unterricht mit 360°-Winkelberechnung erstellen.",
      keywords: "kreisdiagramm online winkel, kreisdiagramm berechnen"
    },
    ru: {
      title: "Круговой График Онлайн с Углами и Процентами",
      description: "Построение круговых графиков с расчетом градусов секторов (360°) и долей.",
      keywords: "круговой график онлайн, расчет углов диаграммы, круговая диаграмма"
    },
    it: {
      title: "Crea Grafici Circolari con Angoli e Percentuali Gratis",
      description: "Genera grafici circolari per compiti di matematica con calcolo di gradi e percentuali.",
      keywords: "grafico circolare gradi, crea grafici circolari online"
    },
    pl: {
      title: "Wykres Kołowy z Kątami i Procentami Online Za Darmo",
      description: "Rysuj wykresy kołowe z przeliczaniem kątów środkowych (360°) i wartości procentowych.",
      keywords: "wykres kolowy katy, tworzenie wykresu kolowego"
    },
    ja: {
      title: "中心角・割合計算付き 円グラフ作成ツール オンライン無料",
      description: "360度の中心角と割合を自動計算して正確な円グラフを作成できる学習向けツール。",
      keywords: "円グラフ 中心角 計算, 割合 円グラフ 作成, 算数 円グラフ"
    },
    zh: {
      title: "带圆心角与百分比计算的圆形统计图生成器",
      description: "自动换算 360° 圆心角度数与所占百分比，专为数学教学与课后作业设计。",
      keywords: "圆形统计图制作, 扇形圆心角计算, 在线画圆统计图"
    },
    ko: {
      title: "중심각 및 백분율 계산 원그래프 만들기 – 무료",
      description: "360도 중심각과 백분율을 자동으로 계산해 주는 수학 학습용 원그래프 생성기.",
      keywords: "원그래프 중심각 계산, 원그래프 만들기 온라인, 백분율 원그래프"
    },
    vi: {
      title: "Vẽ Biểu Đồ Hình Quạt Tròn Tính Góc & Phần Trăm Miễn Phí",
      description: "Tự động tính góc ở tâm (360 độ) và tỷ lệ phần trăm cho bài tập toán học.",
      keywords: "ve bieu do hinh tron, tinh goc o tam bieu do, bieu do hinh quat"
    },
    ar: {
      title: "صانع المخططات الدائرية مع حساب الزوايا والنسب المئوية",
      description: "احسب الزوايا المركزية (360 درجة) والنسب المئوية للقطاعات الدائرية بدقة وسهولة.",
      keywords: "مخطط دائري زوايا, حساب الزوايا المركزية, رسم بياني دائري"
    },
    id: {
      title: "Pembuat Diagram Lingkaran dengan Sudut & Persentase Gratis",
      description: "Hitung sudut pusat (360°) dan persentase untuk tugas sekolah dan matematika secara instan.",
      keywords: "diagram lingkaran derajat, hitung sudut diagram lingkaran"
    }
  },
  'line-graph-maker': {
    en: {
      title: "Free Online Line Graph Maker – Create Line Charts Online",
      description: "Make beautiful line graphs and trend plots online for free. Plot single or multiple series, customize spline curves, markers, and axes. Export PNG or SVG.",
      keywords: "line graph maker, free line graph maker, line chart maker, create line graph online, trend plot maker, multi line graph generator"
    },
    es: {
      title: "Creador de Gráficos de Líneas Online Gratis – Curvas y Tendencias",
      description: "Dibuja gráficos de líneas online gratis. Compara series de datos, personaliza curvas suaves y marcadores con descarga en alta calidad.",
      keywords: "creador de graficos de lineas online, grafico de lineas gratis, trazar lineas online, grafico de tendencias"
    },
    pt: {
      title: "Criador de Gráficos de Linhas Online Grátis – Linhas e Tendências",
      description: "Crie gráficos de linhas e séries temporais online gratuitamente. Personalize curvas, cores e marcadores para relatórios científicos.",
      keywords: "criador de graficos de linhas online, grafico de linhas gratis, fazer grafico de linhas online"
    },
    fr: {
      title: "Créateur de Graphique Linéaire en Ligne Gratuit – Courbes de Tendance",
      description: "Tracez des graphiques linéaires et des courbes d'évolution temporelle facilement. Personnalisez lissages, axes et exportez en PNG ou SVG.",
      keywords: "createur de graphique lineaire, courbe devolution en ligne, graphique temporel gratuit"
    },
    tr: {
      title: "Ücretsiz Online Çizgi Grafiği Çizici – Zaman Serisi Grafiği",
      description: "Ücretsiz çizgi grafikleri ve eğilim eğrileri çizin. Çoklu serileri, noktaları ve eksenleri özelleştirip yüksek çözünürlükte kaydedin.",
      keywords: "cizgi grafigi cizici online, cizgi grafik olusturucu, zaman serisi grafigi yapma"
    },
    de: {
      title: "Kostenloser Online-Liniendiagramm-Ersteller – Kurven & Trends",
      description: "Erstellen Sie online professionelle Liniendiagramme für Versuchsreihen und Trends. Exportieren Sie als hochauflösendes PNG oder Vektor-SVG.",
      keywords: "liniendiagramm online erstellen, kurvendiagramm generator, trendlinie zeichnen online"
    },
    ru: {
      title: "Построить Линейный График Онлайн Бесплатно – Конструктор",
      description: "Создавайте линейные графики и графики зависимостей онлайн бесплатно. Сглаживание линий, маркеры точек и экспорт в PNG и векторный SVG.",
      keywords: "линейный график онлайн, построить график по точкам, график зависимости онлайн"
    },
    it: {
      title: "Crea Grafici a Linee Online Gratis – Curve ed Andamenti",
      description: "Crea grafici a linee e monitora serie storiche online gratis. Personalizza linee continue o curve morbide e scarica immagini vettoriali.",
      keywords: "creare grafici a linee online, grafico a linee gratis, diagramma cartesiano a linee"
    },
    pl: {
      title: "Tworzenie Wykresów Liniowych Online Za Darmo – Kreator",
      description: "Rysuj wykresy liniowe i serie czasowe online za darmo. Porównuj wiele serii danych, dostosuj wygładzanie i pobieraj w PNG/SVG.",
      keywords: "tworzenie wykresow liniowych online, wykres liniowy za darmo, program do wykresow liniowych"
    },
    ja: {
      title: "折れ線グラフ作成ツール 無料オンライン – 推移グラフジェネレーター",
      description: "時系列データや実験値の推移を表す折れ線グラフを直感的に作成できる無料オンラインツール。高解像度画像保存に対応。",
      keywords: "折れ線グラフ 作成 オンライン, 折れ線グラフ 作成 無料, 推移グラフ 作成, 折れ線図"
    },
    zh: {
      title: "免费在线折线图生成器 – 制作趋势图与曲线图",
      description: "免费在线绘制多系列折线统计图与平滑曲线走势图。支持添加数据标记点、自定义坐标轴，一键下载高清图片。",
      keywords: "在线折线图制作, 免费制作趋势图, 折线统计图生成器, 曲线图在线绘制"
    },
    ko: {
      title: "무료 온라인 꺾은선그래프 만들기 – 시계열 추세선 차트",
      description: "데이터의 시간에 따른 변화와 추세를 시각화하는 무료 꺾은선그래프 생성기. 부드러운 곡선과 마커 스타일을 손쉽게 설정하세요.",
      keywords: "꺾은선그래프 만들기, 라인 차트 만들기, 무료 추세선 그래프"
    },
    vi: {
      title: "Tạo Biểu Đồ Đường Online Miễn Phí – Biểu Đồ Xu Hướng",
      description: "Vẽ biểu đồ đường thẳng và đường cong biểu diễn tiến trình thời gian trực quan, hỗ trợ so sánh nhiều chuỗi dữ liệu cùng lúc.",
      keywords: "tao bieu do duong online, ve bieu do duong mien phi, bieu do xu huong"
    },
    ar: {
      title: "صانع الرسوم البيانية الخطية أونلاين مجاناً – مخطط الخطوط والاتجاه",
      description: "أنشئ رسوماً بيانية خطية لمتابعة الاتجاهات الزمنية والبيانات التجريبية بخطوط منحنية انسيابية ونقاط مميزة مجاناً.",
      keywords: "رسم بياني خطي اون لاين, صانع مخطط الخطوط, رسم بياني للاتجاه الزمني"
    },
    id: {
      title: "Pembuat Grafik Garis Online Gratis – Tren dan Deret Waktu",
      description: "Buat grafik garis dan plot tren data eksperimen secara gratis. Bandingkan banyak seri data dan unduh gambar beresolusi tinggi.",
      keywords: "pembuat grafik garis online, buat grafik garis gratis, grafik tren data online"
    }
  },
  'scatter-plot-maker': {
    en: {
      title: "Scatter Plot Maker – Online Linear Regression & Trendline Tool",
      description: "Plot XY bivariate data points online for free. Automatically compute line-of-best-fit (y = mx + b), Pearson correlation (r), and R-squared.",
      keywords: "scatter plot maker, online scatter plot, linear regression calculator, best fit line maker, correlation scatter plot, xy scatter graph"
    },
    es: {
      title: "Diagrama de Dispersión y Regresión Lineal Online Gratis",
      description: "Grafica puntos (X, Y) y calcula la recta de mejor ajuste (y = mx + b), coeficiente de correlación de Pearson (r) y R² automáticamente.",
      keywords: "diagrama de dispersion online, regresion lineal online, recta de mejor ajuste, correlacion de pearson"
    },
    pt: {
      title: "Gráfico de Dispersão e Regressão Linear Online Grátis",
      description: "Plote pares de coordenadas (X, Y) e obtenha a reta de tendência (y = mx + b) e coeficiente de correlação R² instantaneamente.",
      keywords: "grafico de dispersao online, regressao linear online, reta de tendencia, correlacao de pearson"
    },
    fr: {
      title: "Nuage de Points & Régression Linéaire en Ligne Gratuit",
      description: "Représentez vos données bivariées en nuage de points et calculez la droite d'ajustement (y = mx + b) et le coefficient de corrélation.",
      keywords: "nuage de points en ligne, regression lineaire calculatrice, droite de tendance, coefficient de pearson"
    },
    tr: {
      title: "Ücretsiz Dağılım Grafiği ve Doğrusal Regresyon Çizici",
      description: "İki değişkenli (X, Y) koordinat noktalarını çizin, en küçük kareler regresyon doğrusunu ve korelasyon katsayısını hesaplayın.",
      keywords: "dagilim grafigi cizici, dogrusal regresyon hesaplayici, egilim cizgisi online"
    },
    de: {
      title: "Kostenloser Streudiagramm & Regressionsgeraden Ersteller",
      description: "XY-Punkte plotten, Ausgleichsgerade (y = mx + b) berechnen und Korrelationskoeffizient nach Pearson sofort ermitteln.",
      keywords: "streudiagramm online erstellen, regressionsgerade rechner, korrelationsdiagramm"
    },
    ru: {
      title: "Точечная Диаграмма и Линейная Регрессия Онлайн – Конструктор",
      description: "Построение точечных графиков по координатам (X, Y) с автоматическим вычислением линии тренда и коэффициента корреляции Пирсона.",
      keywords: "точечная диаграмма онлайн, график рассеяния, линейная регрессия онлайн, линия тренда"
    },
    it: {
      title: "Grafico a Dispersione e Regressione Lineare Online – Gratis",
      description: "Traccia coppie di coordinate (X, Y), calcola la retta di regressione (y = mx + b) e il coefficiente di correlazione di Pearson.",
      keywords: "grafico a dispersione online, regressione lineare online, retta di tendenza, correlazione pearson"
    },
    pl: {
      title: "Wykres Punktowy i Regresja Liniowa Online Za Darmo",
      description: "Rysuj zbiory punktów (X, Y), wyznaczaj prostą dopasowania (y = mx + b) oraz współczynnik korelacji r-Pearsona automatycznie.",
      keywords: "wykres punktowy online, regresja liniowa online, prosta dopasowania, korelacja pearsona"
    },
    ja: {
      title: "散布図＆線形回帰分析ツール 無料オンライン – 近似曲線計算",
      description: "2変数のXY座標データをプロットし、最小二乗法による回帰直線 (y = mx + b) やピアソンの相関係数を即座に算出する無料ツール。",
      keywords: "散布図 作成 オンライン, 相関図 作成, 線形回帰 分析 オンライン, 近似曲線 計算"
    },
    zh: {
      title: "免费在线散点图与线性拟合生成器 – 计算回归方程",
      description: "在线绘制二维双变量散点图，自动计算最小二乘法最佳拟合直线方程 (y = mx + b)、皮尔逊相关系数与 R² 指标。",
      keywords: "在线散点图制作, 线性回归在线计算, 拟合趋势线生成器, 皮尔逊相关系数"
    },
    ko: {
      title: "무료 온라인 산점도 및 선형 회귀분석 차트 만들기",
      description: "두 변수 간의 XY 좌표 데이터를 점으로 표시하고, 최적 적합선(추세선) 방정식과 피어슨 상관계수를 자동으로 산출합니다.",
      keywords: "산점도 만들기, 선형 회귀분석 온라인, 추세선 계산기, 상관계수 산점도"
    },
    vi: {
      title: "Vẽ Biểu Đồ Phân Tán & Hồi Quy Tuyến Tính Online Miễn Phí",
      description: "Chấm các cặp tọa độ (X, Y) và tự động tính toán phương trình đường xu hướng tối ưu (y = mx + b) cùng hệ số tương quan Pearson.",
      keywords: "bieu do phan tan online, hoi quy tuyen tinh online, ve bieu do diem toa do"
    },
    ar: {
      title: "مخطط التشتت والانحدار الخطي أونلاين مجاناً – خط الاتجاه",
      description: "مثّل نقاط البيانات الثنائية (X, Y) بيانياً واحسب معادلة خط الانحدار الأفضل ومعامل ارتباط بيرسون بدقة متناهية.",
      keywords: "مخطط التشتت اون لاين, الانحدار الخطي اونلاين, خط الاتجاه الافضل, معامل الارتباط"
    },
    id: {
      title: "Pembuat Diagram Tebar dan Regresi Linier Online Gratis",
      description: "Plot titik data bivariat (X, Y) dan dapatkan persamaan garis regresi linier terbaik (y = mx + b) serta koefisien korelasi seketika.",
      keywords: "diagram tebar online, scatter plot regresi linier, garis tren kecocokan terbaik"
    }
  },
  'histogram-maker': {
    en: {
      title: "Free Online Histogram Maker – Frequency Distribution Generator",
      description: "Create histograms online for free. Group continuous datasets into customizable bins, compute frequencies, and analyze statistical distribution shapes.",
      keywords: "histogram maker, free histogram maker, frequency distribution generator, online histogram tool, histogram bins calculator"
    },
    es: {
      title: "Creador de Histogramas Online Gratis – Distribución de Frecuencias",
      description: "Crea histogramas estadísticos online gratis. Agrupa datos continuos en intervalos de frecuencia y analiza la distribución de tus muestras.",
      keywords: "creador de histogramas online, histograma gratis, distribucion de frecuencias, tabla de frecuencias"
    },
    pt: {
      title: "Criador de Histogramas Online Grátis – Distribuição de Frequências",
      description: "Gere histogramas online gratuitamente. Agrupe dados em classes de frequência e visualize a distribuição estatística de amostras.",
      keywords: "criador de histograma online, histograma gratis, distribuicao de frequencias"
    },
    fr: {
      title: "Créateur d'Histogrammes en Ligne Gratuit – Distribution de Fréquences",
      description: "Concevez des histogrammes statistiques gratuitement en ligne. Définissez vos classes et observez la répartition de vos données.",
      keywords: "createur d histogramme en ligne, distribution de frequences, graphique de frequence gratuit"
    },
    tr: {
      title: "Ücretsiz Online Histogram Çizici – Frekans Dağılımı Oluşturucu",
      description: "Sürekli verilerinizi sınıf aralıklarına ayırarak ücretsiz histogram grafikleri oluşturun ve istatistiksel dağılımı inceleyin.",
      keywords: "histogram cizici online, frekans dagilimi grafigi, ucretsiz histogram yapma"
    },
    de: {
      title: "Kostenloser Online-Histogramm-Ersteller – Häufigkeitsverteilung",
      description: "Erstellen Sie online statistische Histogramme. Teilen Sie Messwerte in Klassen ein und analysieren Sie Häufigkeitsverteilungen.",
      keywords: "histogramm online erstellen, haufigkeitsverteilung generator, statistisches histogramm"
    },
    ru: {
      title: "Построить Гистограмму Частот Онлайн Бесплатно – Конструктор",
      description: "Создавайте статистические гистограммы распределения частот онлайн бесплатно. Автоматическая группировка данных по интервалам.",
      keywords: "гистограмма онлайн, построить гистограмму частот, распределение частот онлайн"
    },
    it: {
      title: "Crea Istogrammi Online Gratis – Distribuzione di Frequenza",
      description: "Crea istogrammi di frequenza online gratis. Raggruppa serie di dati continui in classi ed analizza la forma della distribuzione.",
      keywords: "creare istogrammi online, distribuzione di frequenza, grafico istogramma gratis"
    },
    pl: {
      title: "Tworzenie Histogramów Online Za Darmo – Rozkład Liczebności",
      description: "Twórz histogramy rozkładu częstości online za darmo. Dziel dane na przedziały klasowe i badaj rozkłady statystyczne.",
      keywords: "tworzenie histogramow online, histogram czestosci za darmo, rozklad liczebnosci"
    },
    ja: {
      title: "ヒストグラム作成ツール 無料オンライン – 度数分布図ジェネレーター",
      description: "連続データを階級に分類して度数分布ヒストグラムを自動生成する無料ツール。データのばらつきや偏りを即座に可視化。",
      keywords: "ヒストグラム 作成 オンライン, 度数分布図 作成 無料, 統計 ヒストグラム"
    },
    zh: {
      title: "免费在线直方图生成器 – 制作频数分布直方图",
      description: "免费在线绘制统计学频数分布直方图。智能划分数据组距与组数，直观呈现实验测量数据的分布形态与对称性。",
      keywords: "在线直方图制作, 频数分布直方图生成器, 统计直方图在线绘制"
    },
    ko: {
      title: "무료 온라인 히스토그램 만들기 – 도수분포도 생성기",
      description: "연속형 데이터를 계급 구간별로 자동 분류하여 도수분포 히스토그램을 생성합니다. 데이터의 분포와 치우침을 분석하세요.",
      keywords: "히스토그램 만들기, 도수분포표 생성기, 온라인 통계 히스토그램"
    },
    vi: {
      title: "Tạo Biểu Đồ Tần Suất (Histogram) Online Miễn Phí",
      description: "Phân chia tập dữ liệu thành các khoảng khoảng lớp (bins) để quan sát hình dạng phân phối chuẩn và phân bố thống kê.",
      keywords: "tao bieu do tan suat online, bieu do histogram mien phi, phan phoi tan so"
    },
    ar: {
      title: "صانع المدرج التكراري أونلاين مجاناً – التوزيع التكراري",
      description: "أنشئ مدرجات تكرارية إحصائية أونلاين مجاناً. قسّم البيانات إلى فئات منتظمة وحلل منحنيات التوزيع التكراري بسهولة.",
      keywords: "مدرج تكراري اون لاين, صانع التوزيع التكراري, رسم بياني تكراري"
    },
    id: {
      title: "Pembuat Histogram Online Gratis – Distribusi Frekuensi Statistik",
      description: "Kelompokkan data kontinu ke dalam interval kelas frekuensi dan analisis bentuk sebaran data secara gratis di peramban.",
      keywords: "pembuat histogram online, grafik distribusi frekuensi, histogram statistik gratis"
    }
  },
  'area-chart-maker': {
    en: {
      title: "Free Online Area Chart Maker – Area Under Curve & Integration Tool",
      description: "Create shaded area charts online for free. Calculate definite integrals and area under mathematical curves using numerical trapezoidal integration.",
      keywords: "area chart maker, area under curve calculator, definite integral calculator graph, numerical integration tool, shaded curve plotter"
    },
    es: {
      title: "Creador de Gráficos de Área y Cálculo Integral Online – Gratis",
      description: "Crea gráficos de área sombreada y calcula la integral definida bajo la curva con el método del trapecio online gratis.",
      keywords: "grafico de area online, calcular area bajo la curva, integral definida online, metodo del trapecio"
    },
    pt: {
      title: "Criador de Gráficos de Área e Cálculo de Integral Online – Grátis",
      description: "Gere gráficos de área e calcule a integral definida sob a curva por integração numérica trapezoidal gratuitamente.",
      keywords: "grafico de area online, area sob a curva calculadora, integral definida online"
    },
    fr: {
      title: "Graphique en Aires & Calcul d'Intégrale en Ligne Gratuit",
      description: "Tracez des graphiques en aires et calculez l'intégrale définie sous une courbe par la méthode des trapèzes.",
      keywords: "graphique en aires en ligne, aire sous la courbe calculatrice, integrale definie numerique"
    },
    tr: {
      title: "Online Alan Grafiği ve Sayısal İntegral Hesaplayıcı – Ücretsiz",
      description: "Eğri altında kalan alanı yamuk kuralıyla hesaplayan ve alan grafikleri çizen ücretsiz online araç.",
      keywords: "alan grafigi cizici, egri alti alan hesaplama, sayisal integral online"
    },
    de: {
      title: "Online-Flächendiagramm-Ersteller & Integralrechner – Kostenlos",
      description: "Flächendiagramme online zeichnen und bestimmte Integrale unter Kurven mit der Trapezregel numerisch berechnen.",
      keywords: "flachendiagramm online, flache unter kurve berechnen, bestimmtes integral zeichnen"
    },
    ru: {
      title: "Диаграмма с Областями и Вычисление Интеграла Онлайн",
      description: "Построение графиков с закрашенной областью и вычисление определенного интеграла (площади под кривой) методом трапеций.",
      keywords: "диаграмма с областями онлайн, площадь под кривой онлайн, определенный интеграл график"
    },
    it: {
      title: "Grafico ad Area e Calcolo Integrale Online – Gratis",
      description: "Disegna grafici ad area e calcola l'integrale definito sotto una curva mediante integrazione numerica trapezoidale.",
      keywords: "grafico ad area online, area sottesa a una curva, calcolo integrale definito online"
    },
    pl: {
      title: "Wykres Warstwowy i Całkowanie Numeryczne Online – Za Darmo",
      description: "Twórz wykresy warstwowe i obliczaj całki oznaczone (pole pod wykresem funkcji) metodą trapezów online.",
      keywords: "wykres warstwowy online, pole pod krzywa kalkulator, calkowanie numeryczne wykres"
    },
    ja: {
      title: "面グラフ作成＆積分計算ツール 無料オンライン – 曲線下面積",
      description: "曲線下の塗りつぶし領域を描画し、台形公式による数値積分で定積分の面積値をリアルタイム算出する無料ツール。",
      keywords: "面グラフ 作成 オンライン, 曲線下面積 計算, 定積分 グラフ描画, 数値積分 ツール"
    },
    zh: {
      title: "面积图生成器与定积分数值计算 – 免费在线计算曲线下面积",
      description: "免费在线绘制阴影面积图，利用梯形数值积分法实时计算函数曲线与坐标轴围成的定积分面积数值。",
      keywords: "在线面积图制作, 曲线下面积计算器, 定积分画图计算, 梯形数值积分"
    },
    ko: {
      title: "영역 차트 만들기 및 곡선 아래 정적분 계산 – 무료",
      description: "함수 곡선 아래 영역을 색칠하고 사다리꼴 공식 기반 수치적분을 통해 정적분 면적을 실시간으로 계산합니다.",
      keywords: "영역 차트 만들기, 곡선 아래 면적 계산기, 정적분 그래프 계산기"
    },
    vi: {
      title: "Tạo Biểu Đồ Miền & Tính Tích Phân Số Dưới Đường Cong Miễn Phí",
      description: "Vẽ biểu đồ miền giới hạn và tính diện tích tích phân xác định theo quy tắc hình thang trực tiếp trên web.",
      keywords: "bieu do mien online, tinh tich phan duoi duong cong, bieu do dien tich mien phi"
    },
    ar: {
      title: "مخطط المساحة وحساب التكامل المحدد أونلاين – مجاناً",
      description: "ارسم مخططات المساحة المظللة واحسب قيمة التكامل المحدد والمساحة المحصورة تحت المنحنى باستخدام قاعدة شبه المنحرف.",
      keywords: "مخطط المساحة اون لاين, حساب المساحة تحت المنحنى, حساب التكامل المحدد بالرسم"
    },
    id: {
      title: "Pembuat Diagram Area dan Hitung Integral Online – Gratis",
      description: "Buat diagram area terarsir dan hitung nilai integral tentu serta luas di bawah kurva fungsi menggunakan metode trapesium.",
      keywords: "diagram area online, kalkulator luas di bawah kurva, integral tentu grafik online"
    }
  },
  'print-graph-paper': {
    en: {
      title: "Print Graph Paper Online – Free Customizable Graph Paper Generator",
      description: "Print graph paper free with our online generator. Create customizable graph paper in A4, Letter, 1/4 inch, 1cm grids. Download graph paper PDF, SVG, or PNG.",
      keywords: "print graph paper, free online graph paper generator, customizable grid paper, print graph paper pdf, download graph paper a4"
    },
    es: {
      title: "Generador de Papel Milimetrado para Imprimir Gratis en PDF – A4",
      description: "Imprime papel milimetrado gratis con nuestro generador online. Crea cuadrículas de 1cm, 1mm, plano cartesiano e isométrico en PDF A4.",
      keywords: "papel milimetrado para imprimir, generador de papel milimetrado pdf, descargar papel cuadriculado a4"
    },
    pt: {
      title: "Gerador de Papel Milimetrado para Imprimir Grátis em PDF – A4",
      description: "Imprima papel milimetrado grátis. Gere folhas personalizadas em A4 e Carta com divisões de 1cm e 1mm em PDF para download.",
      keywords: "papel milimetrado para imprimir pdf, gerador de papel milimetrado gratis, baixar papel quadriculado a4"
    },
    fr: {
      title: "Générateur de Papier Millimétré à Imprimer Gratuit en PDF – A4",
      description: "Imprimez du papier millimétré vierge gratuitement. Créez des grilles personnalisées de 1 cm et 1 mm, repères cartésiens et téléchargez en PDF.",
      keywords: "papier millimetre a imprimer, generateur de papier millimetre pdf, telecharger quadrillage a4"
    },
    tr: {
      title: "Ücretsiz Yazdırılabilir Milimetrik Kağıt PDF Oluşturucu – A4",
      description: "Ücretsiz milimetrik kağıt oluşturun ve yazdırın. A4 boyutunda 1cm ve 1mm ızgaralı boş milimetrik kağıt PDF'ini anında indirin.",
      keywords: "milimetrik kagit yazdir, ucretsiz milimetrik kagit pdf, cizgili kareli kagit indir a4"
    },
    de: {
      title: "Kostenloser Millimeterpapier-Generator zum Drucken (PDF) – A4",
      description: "Drucken Sie Millimeterpapier kostenlos aus. Erstellen Sie Gitter mit 1 cm und 1 mm Einteilung, Punktraster und laden Sie druckfertige A4-PDFs herunter.",
      keywords: "millimeterpapier drucken kostenlos, millimeterpapier generator pdf, kariertes papier a4 drucken"
    },
    ru: {
      title: "Генератор Миллиметровки для Печати А4 Бесплатно в PDF",
      description: "Создавайте и распечатывайте чистые листы миллиметровой бумаги А4 бесплатно. Сетки 1 см и 1 мм, декартовы и изометрические шаблоны.",
      keywords: "миллиметровка распечатать а4, генератор миллиметровки pdf, скачать миллиметровую бумагу"
    },
    it: {
      title: "Generatore di Carta Millimetrata Stampabile Gratis in PDF – A4",
      description: "Stampa carta millimetrata gratis con il nostro generatore online. Griglie da 1cm e 1mm, formato A4 scaricabile in PDF vettoriale.",
      keywords: "carta millimetrata da stampare gratis, generatore carta millimetrata pdf, foglio millimetrato a4"
    },
    pl: {
      title: "Generator Papieru Milimetrowego do Druku PDF Za Darmo – A4",
      description: "Drukuj papier milimetrowy za darmo. Twórz czyste arkusze z podziałką 1 cm i 1 mm w formacie A4 i pobieraj w plikach PDF.",
      keywords: "papier milimetrowy do druku pdf, generator papieru milimetrowego, pobierz papier milimetrowy a4"
    },
    ja: {
      title: "印刷用方眼紙PDFジェネレーター 無料 – A4サイズ緑色方眼紙",
      description: "A4用紙にぴったり印刷できる無料の方眼紙ジェネレーター。1cm大目盛り・1mm小目盛りの緑色方眼紙やドット方眼をPDF作成。",
      keywords: "方眼紙 印刷 無料, 方眼紙 pdf ダウンロード, a4 方眼紙 作成, 緑の方眼紙 印刷"
    },
    zh: {
      title: "免费可打印毫米方格坐标纸 PDF 生成器 – A4 尺寸",
      description: "免费生成并打印标准 A4 绿色毫米方格纸、直角坐标网格及点阵纸。高清矢量 PDF 即时下载。",
      keywords: "打印坐标纸, 毫米方格纸打印 pdf, 免费下载 a4 坐标纸, 坐标纸在线生成"
    },
    ko: {
      title: "무료 인쇄용 모눈종이 PDF 생성기 – A4 규격 녹색 모눈종이",
      description: "A4 크기에 맞춘 깔끔한 모눈종이를 무료로 생성하고 인쇄하세요. 1cm 및 1mm 격자, 직교좌표계 용지를 PDF로 즉시 다운로드.",
      keywords: "모눈종이 인쇄, 무료 모눈종이 pdf 다운로드, a4 모눈종이 양식, 방안지 인쇄"
    },
    vi: {
      title: "Tạo Giấy Kẻ Ô Li In Ấn Khổ A4 Miễn Phí Dạng PDF",
      description: "Tạo và in giấy kẻ ô li milimét màu xanh miễn phí. Hỗ trợ khổ A4 với vạch chia 1cm và 1mm chuẩn xác phục vụ học tập.",
      keywords: "in giay ke o li a4, giay ke o li pdf mien phi, tao giay mili met in an"
    },
    ar: {
      title: "مولد ورق الرسم البياني القابل للطباعة مجاناً PDF – قياس A4",
      description: "اطبع ورق رسم بياني ميليمتري مجاناً. أنشئ شبكات 1 سم و 1 ملم بحجم A4 وحمّل ملفات PDF عالية الجودة للطباعة الفورية.",
      keywords: "طباعة ورق رسم بياني, ورق مربعات للطباعة pdf, تحميل ورق رسم بياني a4"
    },
    id: {
      title: "Generator Kertas Milimeter Blok Siap Cetak PDF Gratis – Ukuran A4",
      description: "Cetak kertas milimeter blok hijau gratis. Buat lembaran grid 1 cm dan 1 mm ukuran A4 dalam format PDF siap cetak.",
      keywords: "cetak kertas milimeter blok pdf, download kertas milimeter blok a4, kertas grafik gratis"
    }
  },
  'engineering-graph-paper': {
    en: {
      title: "Free Printable Engineering Graph Paper – Logarithmic & Semi-Log Sheets",
      description: "Generate and print engineering graph paper online for free. Custom university-style green sheets, log-log grids, and semi-log templates in vector PDF.",
      keywords: "engineering graph paper, log log graph paper, semi log graph paper, printable engineering paper, logarithmic grid pdf"
    },
    es: {
      title: "Papel de Gráficos para Ingeniería (Semi-Log y Log-Log) Gratis en PDF",
      description: "Genera e imprime papel de ingeniería semi-logarítmico y doblemente logarítmico para cálculos de frecuencia y acústica.",
      keywords: "papel de ingenieria online, papel semilogaritmico imprimir, papel log log pdf gratis"
    },
    pt: {
      title: "Papel de Engenharia Logarítmico (Semi-Log e Log-Log) Grátis em PDF",
      description: "Crie e imprima papel para engenharia semi-log e log-log online gratuitamente para circuitos, resposta em frequência e física.",
      keywords: "papel engenharia milimetrado, papel semilog imprimir pdf, papel di-log gratis"
    },
    fr: {
      title: "Papier d'Ingénierie Logarithmique (Semi-Log et Log-Log) Gratuit en PDF",
      description: "Téléchargez et imprimez du papier semi-logarithmique et log-log pour l'électronique, l'acoustique et le traitement du signal.",
      keywords: "papier semi logarithmique a imprimer, papier log log pdf, papier d ingenierie gratuit"
    },
    tr: {
      title: "Mühendislik Logaritmik Grafik Kağıdı (Yarı Log ve Log-Log) PDF",
      description: "Frekans tepkisi, elektronik ve akustik analizler için yarı logaritmik ve çift logaritmik mühendislik kağıdı oluşturun.",
      keywords: "muhendislik grafigi kagidi, yari logaritmik kagit pdf, log log grafik kagidi indir"
    },
    de: {
      title: "Logarithmisches Ingenieurpapier (Halblog und Doppel-Log) Kostenlos",
      description: "Halblogarithmisches und doppelt-logarithmisches Millimeterpapier für Frequenzgang- und Akustikmessungen als PDF ausdrucken.",
      keywords: "ingenieurpapier drucken, halblogarithmisches papier pdf, doppellogarithmisches papier"
    },
    ru: {
      title: "Логарифмическая Бумага для Инженеров (Полулог и Двойной Лог) PDF",
      description: "Генератор полулогарифмической и логарифмической бумаги для частотных характеристик, акустики и электротехники в PDF.",
      keywords: "логарифмическая бумага распечатать, полулогарифмическая сетка а4 pdf, инженерная бумага"
    },
    it: {
      title: "Carta Ingegneristica Logaritmica (Semilog e Doppio Log) Gratis",
      description: "Stampa carta semilogaritmica e doppio logaritmica per risposte in frequenza, ingegneria elettronica e acustica.",
      keywords: "carta semilogaritmica da stampare, carta doppio logaritmica pdf, carta ingegneristica"
    },
    pl: {
      title: "Papier Inżynierski Logarytmiczny (Półlogarytmiczny) Za Darmo w PDF",
      description: "Drukuj papier półlogarytmiczny i dwulogarytmiczny do badania charakterystyk częstotliwościowych i akustyki.",
      keywords: "papier pollogarytmiczny do druku, papier logarytmiczny pdf, papier inzynierski"
    },
    ja: {
      title: "エンジニアリング対数方眼紙（片対数・両対数）無料PDF印刷",
      description: "周波数応答やボード線図、音響測定に必須の片対数グラフ用紙・両対数方眼紙を無料で作成・A4印刷。",
      keywords: "片対数方眼紙 印刷, 両対数グラフ用紙 pdf, 対数方眼紙 無料, ボード線図 用紙"
    },
    zh: {
      title: "工程用对数坐标纸（单对数与双对数）免费下载与打印 – A4",
      description: "专为电气工程、频响分析和声学实验设计的单对数与双对数工程坐标纸，高清矢量 PDF 免费下载。",
      keywords: "对数坐标纸打印, 单对数坐标纸 pdf, 双对数坐标纸下载, 工程坐标纸"
    },
    ko: {
      title: "공학용 로그 모눈종이 (편대수 및 양대수 모눈종이) 무료 인쇄",
      description: "주파수 응답 및 보드선도 작성을 위한 편대수 및 양대수 공학 모눈종이를 A4 규격 PDF로 무료 인쇄하세요.",
      keywords: "로그 모눈종이 인쇄, 편대수 모눈종이 pdf, 양대수 그래프 용지, 보드선도 용지"
    },
    vi: {
      title: "Giấy Kỹ Thuật Logarit (Bán Logarit và Song Logarit) Miễn Phí PDF",
      description: "Tạo và in giấy bán logarit, song logarit phục vụ phân tích đáp ứng tần số và biểu đồ Bode kỹ thuật điện.",
      keywords: "giay ban logarit in an, giay logarit pdf mien phi, giay ky thuat bieu do bode"
    },
    ar: {
      title: "ورق الرسم البياني اللوغاريتمي الهندسي مجاناً للطباعة PDF",
      description: "أنشئ واطبع ورق الرسم البياني نصف اللوغاريتمي واللوغاريتمي المزدوج لتحليل الاستجابة الترددية والهندسة الصوتية.",
      keywords: "ورق نصف لوغاريتمي للطباعة, ورق لوغاريتمي مزدوج pdf, ورق هندسي مجاني"
    },
    id: {
      title: "Kertas Grafika Logaritma Teknik (Semi-Log dan Log-Log) Gratis PDF",
      description: "Cetak kertas semi-logaritma dan log-logaritma untuk analisis respons frekuensi dan teknik elektro ukuran A4.",
      keywords: "kertas semi logaritma cetak pdf, kertas grafik log-log, kertas teknik elektro"
    }
  }
};
