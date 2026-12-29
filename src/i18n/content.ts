import type { SupportedLanguage } from './ui';

export interface LocalizedFAQ {
  question: string;
  answer: string;
}

export interface LocalizedFeature {
  title: string;
  description: string;
}

export interface LocalizedTool {
  name: string;
  description: string;
  path: string;
  badge?: string;
}

export interface LocalizedPageContent {
  title: string;
  description: string;
  keywords: string;
  heroHeading: string;
  heroRotatingWords: string[];
  heroSubtitle: string;
  ctaLaunch: string;
  ctaGenerator: string;
  ctaChartMakers: string;
  badgeText: string;
  quickStats: { label: string; value: string }[];
  featuresTitle: string;
  featuresSubtitle: string;
  features: LocalizedFeature[];
  toolsTitle: string;
  toolsSubtitle: string;
  tools: LocalizedTool[];
  faqTitle: string;
  faqSubtitle: string;
  faqs: LocalizedFAQ[];
}

export const localizedContent: Record<SupportedLanguage, LocalizedPageContent> = {
  en: {
    title: "Graph Maker Online – Free Online Graph Paper, Plotter & Chart Maker",
    description: "Free online graph maker and coordinate plotter. Plot coordinates on laboratory green paper, Cartesian grids & polar plots. Create bar, line, pie & scatter charts instantly — 100% free, no signup.",
    keywords: "graph maker online, free online graph maker, online graph plotter, coordinate graph plotter, green graph paper online, line graph maker, bar graph maker, pie chart maker, scatter plot maker, histogram maker, area chart maker, printable graph paper, engineering graph paper",
    heroHeading: "Free Online Graph Maker &",
    heroRotatingWords: [
      "Coordinate Plotter",
      "Green Graph Paper",
      "Function Sketcher",
      "Interactive Chart Maker",
      "Cartesian Grid",
      "Engineering Paper"
    ],
    heroSubtitle: "Plot mathematical coordinates, draw function curves, generate lab-ready green graph paper, and create publication-quality charts. Fast, private, client-side, and completely free.",
    ctaLaunch: "Launch Interactive Plotter",
    ctaGenerator: "Print Graph Paper",
    ctaChartMakers: "Explore Chart Makers",
    badgeText: "100% Free • No Sign-up • Instant In-Browser Export",
    quickStats: [
      { label: "Graph Types", value: "9+" },
      { label: "Cost & Limits", value: "$0 Free" },
      { label: "Registration", value: "No Signup" },
      { label: "Data Privacy", value: "100% Local" }
    ],
    featuresTitle: "Why Students, Researchers & Engineers Choose Graph Maker Online",
    featuresSubtitle: "Everything you need to sketch functions, analyze coordinate datasets, and format academic lab reports in one place.",
    features: [
      {
        title: "Millimeter-Accurate Coordinate Plotting",
        description: "Plot single points, continuous curves, and tabular CSV datasets with physical 1 cm grid divisions and 1 mm precision subdivisions."
      },
      {
        title: "Scientific Function Parser",
        description: "Evaluate polynomial, trigonometric, exponential, and logarithmic functions in real-time with an on-screen math virtual keyboard."
      },
      {
        title: "Dedicated Chart Generators",
        description: "Build clean bar graphs, pie charts, line plots, histograms, and scatter plots with linear regression trends in seconds."
      },
      {
        title: "Printable PDF & Vector SVG Export",
        description: "Export high-resolution PNGs, vector SVG graphics, or print directly to A4 and Letter paper templates ready for laboratory binders."
      },
      {
        title: "100% Client-Side Privacy",
        description: "No data ever leaves your device. All calculations, coordinate transformations, and chart renderings run locally in your web browser."
      },
      {
        title: "Linear Regression & Area Integration",
        description: "Calculate line-of-best-fit equations (y = mx + b), Pearson correlation coefficients (r), and definite integrals using numerical integration."
      }
    ],
    toolsTitle: "Explore Our Complete Graphing & Chart Tool Suite",
    toolsSubtitle: "Tailored plotting environments built for classrooms, laboratories, engineering desks, and data analysis.",
    tools: [
      {
        name: "Interactive Coordinate Plotter",
        description: "Plot coordinates on realistic green laboratory paper with measurement tools, function plotting, and custom axes.",
        path: "/plotter/",
        badge: "Most Popular"
      },
      {
        name: "Bar Graph & Column Chart Maker",
        description: "Create horizontal and vertical column charts with custom color palettes, grouping, and instant image download.",
        path: "/bar-graph-maker/"
      },
      {
        name: "Pie Chart & Donut Graph Maker",
        description: "Design colorful proportion charts and donut diagrams with percentage callouts and slice explosion styling.",
        path: "/pie-chart-maker/"
      },
      {
        name: "Line Graph & Trend Plotter",
        description: "Track time-series data, experimental trends, and multi-variable lines with smooth splines and data point markers.",
        path: "/line-graph-maker/"
      },
      {
        name: "Scatter Plot & Regression Maker",
        description: "Visualize bivariate datasets, compute linear regression slopes, and identify correlation patterns effortlessly.",
        path: "/scatter-plot-maker/"
      },
      {
        name: "Histogram & Frequency Tool",
        description: "Group continuous data into frequency bins and analyze distribution shapes with automated bin calculations.",
        path: "/histogram-maker/"
      },
      {
        name: "Area Chart & Integral Calculator",
        description: "Plot quantitative continuous volumes and calculate definite integrals under curves using the trapezoidal rule.",
        path: "/area-chart-maker/"
      },
      {
        name: "Printable Graph Paper PDF Generator",
        description: "Generate and download custom blank graph paper in Cartesian, isometric, dot grid, and millimeter formats.",
        path: "/print-graph-paper/"
      },
      {
        name: "Engineering Graph Paper",
        description: "Specialized logarithmic and semi-logarithmic grid paper designed for acoustic, electrical, and frequency response plots.",
        path: "/engineering-graph-paper/"
      }
    ],
    faqTitle: "Frequently Asked Questions",
    faqSubtitle: "Got questions? Find answers on capabilities, privacy, mathematical parsing, and printing.",
    faqs: [
      {
        question: "Is Graph Maker Online completely free to use?",
        answer: "Yes, Graph Maker Online is 100% free for students, teachers, researchers, engineers, and data professionals. There are no paywalls, hidden fees, watermarks, or account registration requirements. You can create unlimited graphs, plot mathematical functions, and export high-resolution PNG or vector SVG files without restrictions."
      },
      {
        question: "How does Graph Maker Online protect my data privacy?",
        answer: "Graph Maker Online operates entirely client-side inside your web browser. When you enter coordinates, paste CSV datasets, or draw functions, no data is ever transmitted to or stored on remote servers. All coordinate transformations, linear regression calculations, and vector rendering happen locally within your browser engine."
      },
      {
        question: "Can I plot points from an Excel or CSV file?",
        answer: "Yes! In the Interactive Coordinate Plotter, you can click the 'Import CSV' button to upload a comma-separated coordinate list (X, Y). The plotter will instantly parse the points, plot them with millimeter accuracy on your chosen paper, and compute real-time statistics including minimums, maximums, mean averages, and best-fit regression slope."
      },
      {
        question: "What mathematical functions can the equation plotter parse?",
        answer: "Our recursive-descent math parser supports standard polynomials (e.g., y = x^2 - 4x + 3), trigonometric functions (sin, cos, tan, asin, acos, atan), hyperbolic functions, square roots (sqrt), exponentials (e^x, exp(x)), common logarithms (log10), natural logarithms (ln), absolute values (abs), and powers (x^n)."
      },
      {
        question: "Can I print blank graph paper or export lab report graphs?",
        answer: "Yes. You can export any completed graph as a high-DPI PNG or lossless vector SVG file for lab reports, academic papers, and digital presentations. You can also click 'Print' for a printer-optimized laboratory sheet with blank header fields, or visit our Graph Paper Generator to generate downloadable blank PDF sheets in A4 or Letter sizes."
      }
    ]
  },
  es: {
    title: "Creador de Gráficos Online Gratis – Papel Milimetrado, Trazador de Coordenadas y Funciones",
    description: "Crea y dibuja gráficos online gratis. Papel milimetrado verde, plano cartesiano, coordenadas (x,y) y gráficos de barras, líneas y sectores. Sin registro ni marcas de agua.",
    keywords: "creador de graficos online, graficos online gratis, papel milimetrado online, graficador de funciones, plano cartesiano online, grafico de barras online, grafico de lineas online, hacer graficos gratis, trazador de coordenadas",
    heroHeading: "Creador de Gráficos Online Gratis y",
    heroRotatingWords: [
      "Trazador de Coordenadas",
      "Papel Milimetrado",
      "Graficador de Funciones",
      "Generador de Gráficos",
      "Plano Cartesiano",
      "Papel de Ingeniería"
    ],
    heroSubtitle: "Dibuja coordenadas matemáticas, grafica funciones, genera papel milimetrado de laboratorio e imprime gráficos con calidad profesional. Rápido, privado, en tu navegador y 100% gratuito.",
    ctaLaunch: "Iniciar Trazador Interactivo",
    ctaGenerator: "Imprimir Papel Milimetrado",
    ctaChartMakers: "Explorar Gráficos",
    badgeText: "100% Gratis • Sin Registro • Exportación Instantánea",
    quickStats: [
      { label: "Tipos de Gráfico", value: "9+" },
      { label: "Costo y Límites", value: "$0 Gratis" },
      { label: "Registro", value: "Sin Cuenta" },
      { label: "Privacidad", value: "100% Local" }
    ],
    featuresTitle: "¿Por qué Estudiantes, Profesores e Ingenieros Eligen Graph Maker Online?",
    featuresSubtitle: "Todo lo que necesitas para trazar funciones, analizar datos de coordenadas y preparar informes de laboratorio en un solo lugar.",
    features: [
      {
        title: "Trazado de Coordenadas con Precisión Milimétrica",
        description: "Dibuja puntos individuales, curvas continuas y tablas de datos CSV con divisiones de cuadrícula de 1 cm y subdivisiones de 1 mm."
      },
      {
        title: "Graficador de Funciones Científicas",
        description: "Evalúa polinomios, funciones trigonométricas, exponenciales y logarítmicas en tiempo real con teclado matemático en pantalla."
      },
      {
        title: "Creadores de Gráficos Especializados",
        description: "Crea gráficos de barras, circulares, de líneas, histogramas y diagramas de dispersión con líneas de tendencia de regresión lineal en segundos."
      },
      {
        title: "Exportación a PDF Imprimible y SVG Vectorial",
        description: "Descarga imágenes PNG en alta resolución, gráficos vectoriales SVG o imprime directamente en hojas A4 y Carta listas para informes."
      },
      {
        title: "100% Privacidad en el Navegador",
        description: "Tus datos nunca salen de tu ordenador. Todos los cálculos, transformaciones de coordenadas y renderizado se ejecutan de forma local."
      },
      {
        title: "Regresión Lineal y Cálculo de Área Bajo la Curva",
        description: "Calcula ecuaciones de recta de mejor ajuste (y = mx + b), coeficiente de correlación de Pearson (r) e integrales definidas de forma automática."
      }
    ],
    toolsTitle: "Explora Nuestra Suite Completa de Herramientas de Gráficos",
    toolsSubtitle: "Entornos de dibujo diseñados para aulas, laboratorios universitarios, proyectos de ingeniería y análisis estadístico.",
    tools: [
      {
        name: "Trazador de Coordenadas Interactivo",
        description: "Dibuja coordenadas en papel milimetrado verde con regla de medición, funciones y escalas personalizadas.",
        path: "/plotter/",
        badge: "Más Popular"
      },
      {
        name: "Creador de Gráficos de Barras",
        description: "Genera gráficos de columnas verticales y horizontales con paletas de colores personalizadas y descarga inmediata.",
        path: "/bar-graph-maker/"
      },
      {
        name: "Creador de Gráficos de Sectores (Pastel)",
        description: "Diseña gráficos de pastel y circulares con porcentajes y sectores destacados.",
        path: "/pie-chart-maker/"
      },
      {
        name: "Creador de Gráficos de Líneas",
        description: "Representa series temporales, datos experimentales y curvas suaves con puntos marcadores.",
        path: "/line-graph-maker/"
      },
      {
        name: "Diagrama de Dispersión y Regresión",
        description: "Visualiza conjuntos de datos bivariados, calcula la pendiente de regresión lineal y halla correlaciones.",
        path: "/scatter-plot-maker/"
      },
      {
        name: "Creador de Histogramas",
        description: "Agrupa datos continuos en intervalos de frecuencia y analiza la distribución estadística fácilmente.",
        path: "/histogram-maker/"
      },
      {
        name: "Gráficos de Área y Cálculo Integral",
        description: "Calcula áreas bajo curvas continuas mediante integración numérica con la regla del trapecio.",
        path: "/area-chart-maker/"
      },
      {
        name: "Generador de Papel Milimetrado para Imprimir",
        description: "Descarga e imprime papel cuadriculado milimetrado, cartesiano, isométrico y punteado en PDF.",
        path: "/print-graph-paper/"
      },
      {
        name: "Papel de Gráficos para Ingeniería (Logarítmico)",
        description: "Papel semi-logarítmico y doblemente logarítmico para respuesta en frecuencia, acústica y electrónica.",
        path: "/engineering-graph-paper/"
      }
    ],
    faqTitle: "Preguntas Frecuentes",
    faqSubtitle: "¿Tienes dudas sobre el trazador? Encuentra respuestas sobre funciones, privacidad y opciones de impresión.",
    faqs: [
      {
        question: "¿Es Graph Maker Online totalmente gratis?",
        answer: "Sí, es 100% gratis para estudiantes, docentes, científicos e ingenieros. No hay tarifas ocultas, registros obligatorios ni marcas de agua. Puedes crear gráficos ilimitados y exportar en alta resolución sin coste."
      },
      {
        question: "¿Cómo se protege la privacidad de mis datos?",
        answer: "Graph Maker Online funciona íntegramente del lado del cliente en tu navegador. Cuando introduces coordenadas o cargas archivos CSV, ningún dato se envía a servidores externos. Todo se procesa de forma segura en tu propio equipo."
      },
      {
        question: "¿Puedo graficar puntos desde un archivo Excel o CSV?",
        answer: "¡Sí! En el Trazador Interactivo haz clic en 'Importar CSV' para cargar listas de puntos (X, Y). El sistema trazará los puntos en el papel milimetrado y calculará estadísticas, valores máximos, mínimos y la recta de mejor ajuste."
      },
      {
        question: "¿Qué funciones matemáticas se pueden graficar?",
        answer: "Puedes graficar funciones algebraicas (como y = x^2 - 4x + 3), trigonométricas (sen, cos, tan), exponenciales (e^x), logaritmos (log10, ln), raíces cuadradas (sqrt) y potencias con soporte para teclado matemático virtual."
      },
      {
        question: "¿Puedo imprimir hojas de papel milimetrado en blanco?",
        answer: "Sí. Puedes exportar cualquier gráfico a PNG o SVG de alta calidad, o utilizar nuestro Generador de Papel Milimetrado para descargar hojas en PDF listas para imprimir en formato A4 o Carta."
      }
    ]
  },
  pt: {
    title: "Criador de Gráficos Online Grátis – Papel Milimetrado, Traçador de Coordenadas e Funções",
    description: "Criador de gráficos online gratuito e traçador de coordenadas xy. Plote funções em papel milimetrado verde, plano cartesiano e crie gráficos de barras, linhas e pizza sem cadastro.",
    keywords: "criador de graficos online, fazer graficos online gratis, papel milimetrado online, grafico de barras online, grafico de linhas online, plano cartesiano online, tracador de funcoes online, gerar graficos gratis",
    heroHeading: "Criador de Gráficos Online Grátis e",
    heroRotatingWords: [
      "Traçador de Coordenadas",
      "Papel Milimetrado",
      "Plotter de Funções",
      "Criador de Gráficos",
      "Plano Cartesiano",
      "Papel de Engenharia"
    ],
    heroSubtitle: "Plote coordenadas matemáticas, trace funções, gere papel milimetrado verde de laboratório e crie gráficos prontos para relatórios acadêmicos. Rápido, seguro e 100% gratuito.",
    ctaLaunch: "Abrir Traçador Interativo",
    ctaGenerator: "Imprimir Papel Milimetrado",
    ctaChartMakers: "Explorar Gráficos",
    badgeText: "100% Grátis • Sem Cadastro • Exportação Imediata",
    quickStats: [
      { label: "Tipos de Gráfico", value: "9+" },
      { label: "Custo", value: "R$ 0 Grátis" },
      { label: "Cadastro", value: "Não Precisa" },
      { label: "Privacidade", value: "100% Local" }
    ],
    featuresTitle: "Por que Estudantes e Engenheiros Escolhem o Graph Maker Online?",
    featuresSubtitle: "Tudo o que você precisa para traçar funções, analisar coordenadas e gerar relatórios de laboratório no navegador.",
    features: [
      {
        title: "Traçado de Coordenadas de Precisão Milimétrica",
        description: "Desenhe pontos individuais, curvas contínuas e tabelas CSV com divisões de 1 cm e subdivisões de 1 mm."
      },
      {
        title: "Plotter de Funções Matemáticas",
        description: "Plote funções polinomiais, trigonométricas, exponenciais e logarítmicas em tempo real com teclado virtual."
      },
      {
        title: "Criadores de Gráficos Estatísticos",
        description: "Construa gráficos de barras, pizza, linhas, histogramas e dispersão com regressão linear em segundos."
      },
      {
        title: "Exportação em PDF para Impressão e Vetorial SVG",
        description: "Baixe imagens PNG em alta resolução, arquivos SVG vetoriais ou imprima em folhas A4 e Carta."
      },
      {
        title: "100% Privacidade no Navegador",
        description: "Nenhum dado sai do seu computador. Todos os cálculos e desenhos acontecem localmente no navegador."
      },
      {
        title: "Regressão Linear e Área Sob a Curva",
        description: "Calcule a reta de regressão (y = mx + b), coeficiente de Pearson e a área sob a curva com integração numérica."
      }
    ],
    toolsTitle: "Explore Nossas Ferramentas de Gráficos e Papel Milimetrado",
    toolsSubtitle: "Soluções completas para sala de aula, laboratórios acadêmicos e projetos de engenharia.",
    tools: [
      {
        name: "Traçador de Coordenadas Interativo",
        description: "Trace pontos e funções em papel milimetrado verde realista com réguas de medição e escalas personalizadas.",
        path: "/plotter/",
        badge: "Mais Popular"
      },
      {
        name: "Criador de Gráficos de Barras",
        description: "Crie gráficos de colunas verticais e horizontais personalizáveis para apresentações e relatórios.",
        path: "/bar-graph-maker/"
      },
      {
        name: "Criador de Gráficos de Pizza",
        description: "Gere diagramas circulares e gráficos de rosca com rótulos percentuais nítidos.",
        path: "/pie-chart-maker/"
      },
      {
        name: "Criador de Gráficos de Linhas",
        description: "Acompanhe séries temporais e dados experimentais com linhas suaves e marcadores de dados.",
        path: "/line-graph-maker/"
      },
      {
        name: "Gráfico de Dispersão e Correlação",
        description: "Analise pares de dados, linha de tendência de regressão e coeficientes de correlação.",
        path: "/scatter-plot-maker/"
      },
      {
        name: "Criador de Histogramas",
        description: "Agrupe dados contínuos em classes de frequência e analise distribuições estatísticas.",
        path: "/histogram-maker/"
      },
      {
        name: "Gráfico de Área e Cálculo Integral",
        description: "Plote dados quantitativos e calcule a integral definida sob a curva com a regra dos trapézios.",
        path: "/area-chart-maker/"
      },
      {
        name: "Gerador de Papel Milimetrado para Imprimir",
        description: "Gere e baixe folhas em branco de papel milimetrado verde, cartesiano, isométrico e pontilhado em PDF.",
        path: "/print-graph-paper/"
      },
      {
        name: "Papel de Engenharia (Logarítmico)",
        description: "Papel semi-log e log-log projetado para acústica, eletrônica e resposta em frequência.",
        path: "/engineering-graph-paper/"
      }
    ],
    faqTitle: "Perguntas Frequentes",
    faqSubtitle: "Tire suas dúvidas sobre o uso do traçador, exportação e privacidade dos dados.",
    faqs: [
      {
        question: "O Graph Maker Online é realmente gratuito?",
        answer: "Sim, é 100% gratuito para estudantes, pesquisadores e professores. Não há cobranças, marcas d'água nem necessidade de criar conta."
      },
      {
        question: "Como meus dados são protegidos?",
        answer: "Tudo funciona no lado do cliente dentro do seu navegador. Suas coordenadas e tabelas nunca são enviadas para servidores externos."
      },
      {
        question: "Posso importar dados do Excel ou arquivo CSV?",
        answer: "Sim! Clique em 'Importar CSV' no traçador interativo para plotar pontos automaticamente e calcular a linha de regressão."
      },
      {
        question: "Posso imprimir folhas de papel milimetrado em branco?",
        answer: "Com certeza. Utilize o nosso Gerador de Papel Milimetrado para criar e baixar folhas em PDF em tamanho A4 ou Carta para impressão."
      }
    ]
  },
  fr: {
    title: "Créateur de Graphique en Ligne Gratuit – Papier Millimétré, Traceur de Courbe & Fonctions",
    description: "Créez et tracez des graphiques en ligne gratuitement. Papier millimétré vert, repère cartésien, coordonnées xy et diagrammes en barres, lignes et secteurs. 100% gratuit, sans inscription.",
    keywords: "créateur de graphique en ligne, graphique en ligne gratuit, papier millimétré en ligne, tracer une courbe en ligne, repère cartésien en ligne, diagramme en bâtons en ligne, tracer des fonctions mathématiques",
    heroHeading: "Créateur de Graphique en Ligne Gratuit &",
    heroRotatingWords: [
      "Traceur de Coordonnées",
      "Papier Millimétré",
      "Traceur de Fonctions",
      "Créateur de Graphiques",
      "Repère Cartésien",
      "Papier d'Ingénierie"
    ],
    heroSubtitle: "Tracez des coordonnées mathématiques, dessinez des courbes de fonctions, générez du papier millimétré de laboratoire et créez des graphiques professionnels. Rapide, privé et 100% gratuit.",
    ctaLaunch: "Lancer le Traceur Interactif",
    ctaGenerator: "Imprimer du Papier Millimétré",
    ctaChartMakers: "Découvrir les Graphiques",
    badgeText: "100% Gratuit • Sans Inscription • Export Immédiat",
    quickStats: [
      { label: "Types de Graphiques", value: "9+" },
      { label: "Tarif", value: "0€ Gratuit" },
      { label: "Compte", value: "Sans Inscription" },
      { label: "Confidentialité", value: "100% Locale" }
    ],
    featuresTitle: "Pourquoi les Étudiants et Enseignants Choisissent Graph Maker Online ?",
    featuresSubtitle: "Tout le nécessaire pour tracer des courbes, analyser des données et préparer vos comptes-rendus de travaux pratiques.",
    features: [
      {
        title: "Tracé de Coordonnées Précis au Millimètre",
        description: "Tracez des points, des courbes continues et des jeux de données CSV sur un quadrillage millimétré réaliste."
      },
      {
        title: "Traceur de Fonctions Mathématiques",
        description: "Calculez et affichez des fonctions polynômes, trigonométriques, exponentielles et logarithmiques en direct."
      },
      {
        title: "Générateurs de Diagrammes Spécialisés",
        description: "Concevez des diagrammes en bâtons, circulaires, courbes linéaires, histogrammes et nuages de points en quelques clics."
      },
      {
        title: "Export PDF pour Impression et Vectoriel SVG",
        description: "Téléchargez des images PNG haute définition, des graphiques vectoriels SVG ou imprimez en formats A4 et Lettre."
      },
      {
        title: "100% Respect de la Vie Privée",
        description: "Vos données restent sur votre ordinateur. Tous les calculs s'exécutent localement dans votre navigateur web."
      },
      {
        title: "Régression Linéaire et Calcul d'Aire Sous la Courbe",
        description: "Obtenez la droite de régression (y = mx + b), le coefficient de Pearson et l'intégrale définie par la méthode des trapèzes."
      }
    ],
    toolsTitle: "Explorez Notre Suite Complète d'Outils Graphiques",
    toolsSubtitle: "Des outils conçus pour les cours de mathématiques, laboratoires de physique-chimie et bureaux d'études.",
    tools: [
      {
        name: "Traceur de Coordonnées Interactif",
        description: "Tracez vos points sur du véritable papier millimétré vert avec graduation personnalisable et outils de mesure.",
        path: "/plotter/",
        badge: "Le Plus Populaire"
      },
      {
        name: "Diagramme en Bâtons (Barres)",
        description: "Générez des diagrammes en colonnes verticales et horizontales avec palettes de couleurs soignées.",
        path: "/bar-graph-maker/"
      },
      {
        name: "Diagramme Circulaire (Camembert)",
        description: "Créez des graphiques de répartition et anneaux avec affichage des pourcentages.",
        path: "/pie-chart-maker/"
      },
      {
        name: "Graphique Linéaire",
        description: "Visualisez l'évolution temporelle de vos mesures avec des courbes lissées et repères visuels.",
        path: "/line-graph-maker/"
      },
      {
        name: "Nuage de Points et Régression",
        description: "Analysez la corrélation entre deux variables avec tracé automatique de la droite de tendance.",
        path: "/scatter-plot-maker/"
      },
      {
        name: "Créateur d'Histogrammes",
        description: "Regroupez vos données continues en classes de fréquence pour étudier les distributions statistiques.",
        path: "/histogram-maker/"
      },
      {
        name: "Graphique en Aires et Calcul d'Intégrale",
        description: "Mesurez l'aire sous une courbe par intégration numérique directe.",
        path: "/area-chart-maker/"
      },
      {
        name: "Générateur de Papier Millimétré à Imprimer",
        description: "Téléchargez et imprimez du papier millimétré vierge en PDF (repère cartésien, isométrique, pointillé).",
        path: "/print-graph-paper/"
      },
      {
        name: "Papier d'Ingénierie Logarithmique",
        description: "Papier semi-log et log-log pour l'étude des réponses en fréquence, acoustique et électronique.",
        path: "/engineering-graph-paper/"
      }
    ],
    faqTitle: "Questions Fréquentes",
    faqSubtitle: "Tout savoir sur l'utilisation du traceur, l'exportation et la confidentialité.",
    faqs: [
      {
        question: "Le site Graph Maker Online est-il gratuit ?",
        answer: "Oui, il est 100% gratuit pour les étudiants, chercheurs et professeurs. Pas d'abonnement, pas de filigrane ni de création de compte."
      },
      {
        question: "Mes données personnelles sont-elles protégées ?",
        answer: "Toutes les opérations s'effectuent localement dans votre navigateur. Aucune donnée n'est stockée ni envoyée à des serveurs distants."
      },
      {
        question: "Peut-on imprimer du papier millimétré vierge ?",
        answer: "Oui, notre générateur de papier millimétré permet de créer et d'imprimer des feuilles PDF au format A4 en quelques secondes."
      }
    ]
  },
  tr: {
    title: "Online Grafik Çizme ve Oluşturucu – Ücretsiz Milimetrik Kağıt ve Fonksiyon Çizici",
    description: "Ücretsiz online grafik çizme aracı ve koordinat çizici. Yeşil milimetrik kağıt, kartezyen koordinat sistemi, sütun, çizgi ve pasta grafikleri oluşturun. Kayıt gerekmez.",
    keywords: "online grafik çizme, ücretsiz grafik oluşturucu, milimetrik kağıt online, fonksiyon grafiği çizme, kartezyen koordinat sistemi, sütun grafiği çizme, çizgi grafiği oluşturma, online grafik yapma",
    heroHeading: "Ücretsiz Online Grafik Çizme &",
    heroRotatingWords: [
      "Koordinat Çizici",
      "Milimetrik Kağıt",
      "Fonksiyon Çizici",
      "Grafik Oluşturucu",
      "Kartezyen Düzlem",
      "Mühendislik Kağıdı"
    ],
    heroSubtitle: "Matematiksel koordinatları çizin, fonksiyon eğrilerini görselleştirin, laboratuvar tipi yeşil milimetrik kağıt oluşturun ve yüksek çözünürlüklü grafikler indirin. Hızlı, güvenli ve tamamen ücretsiz.",
    ctaLaunch: "İnteraktif Çiziciyi Başlat",
    ctaGenerator: "Milimetrik Kağıt Yazdır",
    ctaChartMakers: "Grafik Türlerini İncele",
    badgeText: "%100 Ücretsiz • Kayıt Yok • Tarayıcıda Anında İndir",
    quickStats: [
      { label: "Grafik Türleri", value: "9+" },
      { label: "Fiyat", value: "0 TL Ücretsiz" },
      { label: "Üyelik", value: "Gerekmez" },
      { label: "Gizlilik", value: "%100 Yerel" }
    ],
    featuresTitle: "Öğrenciler ve Mühendisler Neden Graph Maker Online'ı Seçiyor?",
    featuresSubtitle: "Fonksiyon çizimi, koordinat analizi ve ödev raporları hazırlamak için ihtiyacınız olan tüm araçlar tek yerde.",
    features: [
      {
        title: "Milimetre Hassasiyetinde Koordinat Çizimi",
        description: "1 cm ana kareler ve 1 mm alt bölmelerle gerçek milimetrik kağıt üzerinde noktalar ve CSV verileri çizin."
      },
      {
        title: "Bilimsel Fonksiyon Grafiği Çizici",
        description: "Polinom, trigonometrik, üstel ve logaritmik fonksiyonları ekrandaki matematik klavyesiyle anında çizin."
      },
      {
        title: "Özel Grafik Oluşturucular",
        description: "Sütun, pasta, çizgi, histogram ve dağılım grafiklerini regresyon çizgisiyle saniyeler içinde hazırlayın."
      },
      {
        title: "Yazdırılabilir PDF ve Vektörel SVG Çıktısı",
        description: "Yüksek çözünürlüklü PNG veya vektörel SVG olarak indirin ya da A4 formatında çıktısını alın."
      },
      {
        title: "%100 Tarayıcı İçi Gizlilik",
        description: "Verileriniz bilgisayarınızdan asla ayrılmaz. Tüm hesaplamalar yerel olarak tarayıcınızda gerçekleştirilir."
      },
      {
        title: "Doğrusal Regresyon ve Eğri Altı Alan Hesabı",
        description: "En küçük kareler doğrusunu (y = mx + b) ve yamuk kuralıyla belirli integrali otomatik hesaplayın."
      }
    ],
    toolsTitle: "Grafik ve Çizim Araçları Koleksiyonumuz",
    toolsSubtitle: "Sınıflar, üniversite laboratuvarları ve teknik analizler için özel olarak tasarlandı.",
    tools: [
      {
        name: "İnteraktif Koordinat Çizici",
        description: "Yeşil milimetrik kağıt üzerinde noktalar, ölçümler ve fonksiyonlar çizin.",
        path: "/plotter/",
        badge: "En Çok Kullanılan"
      },
      {
        name: "Sütun Grafiği Çizici",
        description: "Dikey ve yatay sütun grafikleri oluşturun ve renklerini özelleştirin.",
        path: "/bar-graph-maker/"
      },
      {
        name: "Pasta Grafik Çizici",
        description: "Yüzdelik oranları gösteren pasta ve halka grafikleri tasarlayın.",
        path: "/pie-chart-maker/"
      },
      {
        name: "Çizgi Grafiği Çizici",
        description: "Zaman serilerini ve deney ölçümlerini net çizgilerle takip edin.",
        path: "/line-graph-maker/"
      },
      {
        name: "Dağılım Grafiği ve Regresyon",
        description: "İki değişkenli verilerde korelasyonu ve eğilim çizgisini analiz edin.",
        path: "/scatter-plot-maker/"
      },
      {
        name: "Histogram Oluşturucu",
        description: "Sürekli verileri frekans aralıklarına ayırarak dağılımı inceleyin.",
        path: "/histogram-maker/"
      },
      {
        name: "Alan Grafiği ve İntegral Aracı",
        description: "Eğrinin altında kalan alanı sayısal integralle hesaplayın.",
        path: "/area-chart-maker/"
      },
      {
        name: "Yazdırılabilir Milimetrik Kağıt PDF",
        description: "Boş milimetrik kağıt, izometrik ve noktalı kağıtları PDF olarak indirip yazdırın.",
        path: "/print-graph-paper/"
      },
      {
        name: "Mühendislik Logaritmik Kağıdı",
        description: "Frekans tepkisi ve akustik ölçümler için yarı logaritmik ve log-log ızgaralar.",
        path: "/engineering-graph-paper/"
      }
    ],
    faqTitle: "Sıkça Sorulan Sorular",
    faqSubtitle: "Online grafik çizici hakkında merak ettiğiniz tüm soruların yanıtları.",
    faqs: [
      {
        question: "Graph Maker Online tamamen ücretsiz mi?",
        answer: "Evet! Öğrenciler, öğretmenler ve mühendisler için %100 ücretsizdir. Hiçbir abonelik, filigran veya kayıt zorunluluğu yoktur."
      },
      {
        question: "Veri gizliliğim nasıl korunuyor?",
        answer: "Tüm işlemler yerel olarak tarayıcınızda yapılır. Girdiğiniz koordinatlar veya yüklediğiniz CSV dosyaları sunuculara gönderilmez."
      },
      {
        question: "Boş milimetrik kağıt yazdırabilir miyim?",
        answer: "Evet, Milimetrik Kağıt Oluşturucu sayfamızdan A4 boyutunda boş milimetrik kağıt PDF'i oluşturup anında yazdırabilirsiniz."
      }
    ]
  },
  de: {
    title: "Online Diagramm Erstellen Kostenlos – Millimeterpapier, Funktionsplotter & Koordinatensystem",
    description: "Kostenlos online Diagramme erstellen und Funktionen plotten. Grünes Millimeterpapier, kartesisches Koordinatensystem, Balken-, Linien- und Kreisdiagramme ohne Registrierung.",
    keywords: "online diagramm erstellen, diagramm online kostenlos, millimeterpapier online, funktionsplotter online, koordinatensystem online, balkendiagramm erstellen, liniendiagramm online, graphen zeichnen online",
    heroHeading: "Kostenlos Online Diagramm Erstellen &",
    heroRotatingWords: [
      "Koordinaten-Plotter",
      "Millimeterpapier",
      "Funktionsplotter",
      "Diagramm-Generator",
      "Kartesisches Gitter",
      "Ingenieurpapier"
    ],
    heroSubtitle: "Zeichnen Sie mathematische Koordinaten, plotten Sie Funktionen, erzeugen Sie Labor-Millimeterpapier und erstellen Sie druckreife wissenschaftliche Diagramme. Schnell, sicher und 100% kostenlos.",
    ctaLaunch: "Interaktiven Plotter Starten",
    ctaGenerator: "Millimeterpapier Drucken",
    ctaChartMakers: "Diagramme Entdecken",
    badgeText: "100% Kostenlos • Keine Anmeldung • Direkter Export",
    quickStats: [
      { label: "Diagrammtypen", value: "9+" },
      { label: "Kosten", value: "0€ Gratis" },
      { label: "Anmeldung", value: "Nicht nötig" },
      { label: "Datenschutz", value: "100% Lokal" }
    ],
    featuresTitle: "Warum Schüler, Forscher und Ingenieure Graph Maker Online wählen",
    featuresSubtitle: "Alle Werkzeuge für mathematische Funktionsanalyse, Messdaten und Protokolle an einem Ort.",
    features: [
      {
        title: "Millimetergenaue Koordinaten-Eingabe",
        description: "Punkte, Kurven und CSV-Daten auf realistischem grünem Millimeterpapier mit 1 cm und 1 mm Einteilungen darstellen."
      },
      {
        title: "Wissenschaftlicher Funktionsplotter",
        description: "Polynome, trigonometrische Kurven, Exponential- und Logarithmusfunktionen mit Bildschirm-Tastatur berechnen."
      },
      {
        title: "Spezialisierte Diagramm-Werkzeuge",
        description: "Balken-, Kreis-, Linien-, Histogramm- und Streudiagramme inklusive linearer Regression in Sekunden erstellen."
      },
      {
        title: "PDF-Druck & Vektor-SVG-Export",
        description: "Hochauflösende PNG-Bilder, verlustfreie SVG-Vektorgrafiken oder fertige A4-Druckbögen exportieren."
      },
      {
        title: "100% Datenschutz im Browser",
        description: "Ihre Daten bleiben privat auf Ihrem Gerät. Sämtliche Berechnungen laufen lokal im Browser ab."
      },
      {
        title: "Lineare Regression & Flächenintegration",
        description: "Ausgleichsgeraden (y = mx + b), Pearson-Korrelation und Flächen unter Kurven numerisch berechnen."
      }
    ],
    toolsTitle: "Entdecken Sie Unsere Diagramm- und Raster-Werkzeuge",
    toolsSubtitle: "Optimiert für Schulen, Universitäten, Forschungslabore und technische Büros.",
    tools: [
      {
        name: "Interaktiver Koordinaten-Plotter",
        description: "Plotten auf grünem Millimeterpapier mit Messwerkzeugen, Funktionen und benutzerdefinierten Skalen.",
        path: "/plotter/",
        badge: "Sehr Beliebt"
      },
      {
        name: "Balkendiagramm-Ersteller",
        description: "Horizontale und vertikale Säulendiagramme mit individuellen Farbpaletten gestalten.",
        path: "/bar-graph-maker/"
      },
      {
        name: "Kreisdiagramm-Ersteller",
        description: "Tortendiagramme und Donut-Grafiken mit prozentualer Aufteilung visualisieren.",
        path: "/pie-chart-maker/"
      },
      {
        name: "Liniendiagramm-Ersteller",
        description: "Zeitreihen und Versuchsreihen mit geglätteten Kurven und Datenpunkten darstellen.",
        path: "/line-graph-maker/"
      },
      {
        name: "Streudiagramm & Regressionsgerade",
        description: "Zweidimensionale Datensätze analysieren und Korrelationen erkennen.",
        path: "/scatter-plot-maker/"
      },
      {
        name: "Histogramm-Ersteller",
        description: "Kontinuierliche Daten in Häufigkeitsklassen einteilen und Verteilungen auswerten.",
        path: "/histogram-maker/"
      },
      {
        name: "Flächendiagramm & Integralrechner",
        description: "Bestimmte Integrale unter Funktionskurven mit der Trapezregel numerisch ermitteln.",
        path: "/area-chart-maker/"
      },
      {
        name: "Druckbares Millimeterpapier PDF",
        description: "Blanko-Millimeterpapier, kartesische Gitter und Punktraster als A4-PDF herunterladen.",
        path: "/print-graph-paper/"
      },
      {
        name: "Logarithmisches Ingenieurpapier",
        description: "Halblogarithmische und doppelt-logarithmische Raster für Frequenzgänge und Akustik.",
        path: "/engineering-graph-paper/"
      }
    ],
    faqTitle: "Häufig Gestellte Fragen",
    faqSubtitle: "Antworten auf die wichtigsten Fragen zu Funktionen, Datenexport und Datenschutz.",
    faqs: [
      {
        question: "Ist Graph Maker Online wirklich kostenlos?",
        answer: "Ja, zu 100% kostenlos für Bildung, Forschung und Beruf. Es gibt keine versteckten Kosten, Wasserzeichen oder Registrierungen."
      },
      {
        question: "Wie wird meine Privatsphäre geschützt?",
        answer: "Das Programm arbeitet ausschließlich clientseitig im Webbrowser. Es werden keine Daten an externe Server übertragen."
      },
      {
        question: "Kann ich leeres Millimeterpapier ausdrucken?",
        answer: "Ja, mit unserem Millimeterpapier-Generator können Sie maßstabsgetreue A4-Druckbögen als PDF generieren und ausdrucken."
      }
    ]
  },
  ru: {
    title: "Построить График Онлайн Бесплатно – Миллиметровка, Графики Функций и Координат",
    description: "Бесплатный онлайн построитель графиков и диаграмм. Миллиметровая бумага, декартова система координат, графики функций, столбчатые и круговые диаграммы без регистрации.",
    keywords: "построить график онлайн, график функции онлайн, миллиметровка онлайн, построение графиков онлайн, построитель графиков, декартова система координат, диаграмма онлайн, график по точкам онлайн",
    heroHeading: "Построить График Онлайн Бесплатно и",
    heroRotatingWords: [
      "Построитель Координат",
      "Миллиметровка Онлайн",
      "График Функций",
      "Генератор Диаграмм",
      "Декартова Сетка",
      "Инженерная Бумага"
    ],
    heroSubtitle: "Стройте графики функций, наносите координаты по точкам на реалистичную зеленую миллиметровку и создавайте круговые и столбчатые диаграммы для отчетов. Быстро, конфиденциально и бесплатно.",
    ctaLaunch: "Открыть Интерактивный Построитель",
    ctaGenerator: "Печать Миллиметровки",
    ctaChartMakers: "Все Виды Диаграмм",
    badgeText: "100% Бесплатно • Без Регистрации • Мгновенный Экспорт",
    quickStats: [
      { label: "Типов Графиков", value: "9+" },
      { label: "Стоимость", value: "0 ₽ Бесплатно" },
      { label: "Регистрация", value: "Не Требуется" },
      { label: "Конфиденциальность", value: "100% Локально" }
    ],
    featuresTitle: "Почему Студенты, Преподаватели и Инженеры Выбирают Graph Maker Online?",
    featuresSubtitle: "Все инструменты для построения графиков функций, статистического анализа и оформления лабораторных работ.",
    features: [
      {
        title: "Построение Графика по Точкам с Точностью до Миллиметра",
        description: "Наносите отдельные точки, стройте сглаженные кривые и загружайте файлы CSV с делениями сетки 1 см и 1 мм."
      },
      {
        title: "Построитель Математических Функций",
        description: "Стройте графики тригонометрических, степенных, логарифмических и экспоненциальных функций в реальном времени."
      },
      {
        title: "Конструктор Популярных Диаграмм",
        description: "Создавайте столбчатые, круговые, линейные диаграммы, гистограммы и точечные графики с линией тренда за секунды."
      },
      {
        title: "Экспорт в PDF для Печати и Векторный SVG",
        description: "Сохраняйте графики в высоком разрешении PNG, векторном формате SVG или отправляйте на печать в формате листа А4."
      },
      {
        title: "100% Конфиденциальность в Браузере",
        description: "Ваши данные обрабатываются исключительно локально в браузере и не передаются на внешние серверы."
      },
      {
        title: "Линейная Регрессия и Вычисление Площади Под Кривой",
        description: "Автоматический расчет уравнения прямой наилучшего соответствия (y = mx + b) и определенного интеграла методом трапеций."
      }
    ],
    toolsTitle: "Коллекция Инструментов Построения Графиков",
    toolsSubtitle: "Специализированные инструменты для учебных занятий, лабораторных исследований и инженерных расчетов.",
    tools: [
      {
        name: "Интерактивный Построитель Координат",
        description: "Построение графиков на зеленой миллиметровке с измерительной линейкой и пользовательскими осями.",
        path: "/plotter/",
        badge: "Популярно"
      },
      {
        name: "Столбчатая Диаграмма Онлайн",
        description: "Создание вертикальных и горизонтальных столбчатых диаграмм с настройкой цветов.",
        path: "/bar-graph-maker/"
      },
      {
        name: "Круговая Диаграмма Онлайн",
        description: "Построение круговых и кольцевых диаграмм с процентами и выделением секторов.",
        path: "/pie-chart-maker/"
      },
      {
        name: "Линейный График Онлайн",
        description: "Отображение временных рядов и экспериментальных зависимостей гладкими линиями.",
        path: "/line-graph-maker/"
      },
      {
        name: "Точечная Диаграмма и Регрессия",
        description: "Анализ корреляции двух переменных с автоматическим расчетом линии регрессии.",
        path: "/scatter-plot-maker/"
      },
      {
        name: "Гистограмма Частот",
        description: "Группировка непрерывных данных по интервалам и анализ статистического распределения.",
        path: "/histogram-maker/"
      },
      {
        name: "Диаграмма с Областями и Интеграл",
        description: "Расчет определенного интеграла и площади под кривой методом трапеций.",
        path: "/area-chart-maker/"
      },
      {
        name: "Генератор Миллиметровки для Печати",
        description: "Создание и печать чистых листов миллиметровки, изометрической и точечной бумаги в PDF А4.",
        path: "/print-graph-paper/"
      },
      {
        name: "Логарифмическая Бумага для Инженеров",
        description: "Полулогарифмическая и логарифмическая сетка для частотных характеристик и акустики.",
        path: "/engineering-graph-paper/"
      }
    ],
    faqTitle: "Часто Задаваемые Вопросы",
    faqSubtitle: "Ответы на популярные вопросы о возможностях сервиса, печати и безопасности данных.",
    faqs: [
      {
        question: "Сервис Graph Maker Online действительно бесплатный?",
        answer: "Да, сервис абсолютно бесплатен для школьников, студентов, преподавателей и инженеров. Без ограничений, подписок и водяных знаков."
      },
      {
        question: "Безопасны ли мои данные?",
        answer: "Все вычисления производятся исключительно в вашем браузере. Данные и координаты никогда не загружаются на серверы."
      },
      {
        question: "Можно ли распечатать чистую миллиметровку?",
        answer: "Да, используйте наш Генератор миллиметровки, чтобы настроить и распечатать лист миллиметровой бумаги А4."
      }
    ]
  },
  it: {
    title: "Crea Grafici Online Gratis – Carta Millimetrata, Grafico Cartesiano e Funzioni",
    description: "Crea e disegna grafici online gratis. Carta millimetrata verde, coordinate cartesiane, grafici a barre, a linee e a torta. Nessuna registrazione richiesta.",
    keywords: "creare grafici online, grafici online gratis, carta millimetrata online, grafico cartesiano online, tracciare funzioni online, grafico a barre online, diagramma cartesiano online, generatore grafici",
    heroHeading: "Crea Grafici Online Gratis &",
    heroRotatingWords: [
      "Tracciatore Coordinate",
      "Carta Millimetrata",
      "Grafico di Funzioni",
      "Creatore di Grafici",
      "Piano Cartesiano",
      "Carta Ingegneristica"
    ],
    heroSubtitle: "Traccia coordinate matematiche, disegna grafici di funzioni, genera carta millimetrata verde ed esporta grafici di qualità per relazioni scolastiche e universitarie. Veloce, sicuro e gratuito.",
    ctaLaunch: "Avvia Plotter Interattivo",
    ctaGenerator: "Stampa Carta Millimetrata",
    ctaChartMakers: "Esplora i Grafici",
    badgeText: "100% Gratis • Senza Registrazione • Esportazione Immediata",
    quickStats: [
      { label: "Tipi di Grafico", value: "9+" },
      { label: "Costo", value: "0€ Gratis" },
      { label: "Account", value: "Non Richiesto" },
      { label: "Privacy", value: "100% Locale" }
    ],
    featuresTitle: "Perché Studenti e Ingegneri Scelgono Graph Maker Online?",
    featuresSubtitle: "Tutti gli strumenti per tracciare funzioni, analizzare serie di dati ed elaborare grafici di laboratorio in un unico posto.",
    features: [
      {
        title: "Tracciamento Coordinate con Precisione Millimetrica",
        description: "Disegna singoli punti, curve continue e tabelle CSV su griglia verde con riquadri di 1 cm e sottomultipli di 1 mm."
      },
      {
        title: "Plotter di Funzioni Matematiche",
        description: "Visualizza funzioni algebriche, trigonometriche, esponenziali e logaritmiche con tastierino matematico a schermo."
      },
      {
        title: "Generatori di Grafici Statistici",
        description: "Crea grafici a barre, a torta, a linee, istogrammi e diagrammi a dispersione con retta di regressione in pochi secondi."
      },
      {
        title: "Esportazione PDF Stampabile e Vettoriale SVG",
        description: "Scarica immagini PNG ad alta risoluzione, vettoriali SVG o stampa direttamente su fogli A4 e Letter."
      },
      {
        title: "100% Privacy nel Browser",
        description: "Nessun dato viene inviato a server esterni. Tutti i calcoli e i rendering avvengono sul tuo dispositivo."
      },
      {
        title: "Regressione Lineare e Calcolo dell'Area",
        description: "Calcola automaticamente la retta di regressione lineare (y = mx + b) e l'integrale definito con il metodo dei trapezi."
      }
    ],
    toolsTitle: "Esplora la Nostra Suite di Strumenti Grafici",
    toolsSubtitle: "Soluzioni studiate per la didattica, i laboratori universitari e l'analisi tecnica.",
    tools: [
      {
        name: "Plotter di Coordinate Interattivo",
        description: "Traccia coordinate su autentica carta millimetrata verde con strumenti di misurazione e scale personalizzate.",
        path: "/plotter/",
        badge: "Più Usato"
      },
      {
        name: "Grafico a Barre Online",
        description: "Crea istogrammi a barre verticali e orizzontali personalizzabili nei colori e nelle etichette.",
        path: "/bar-graph-maker/"
      },
      {
        name: "Grafico a Torta Online",
        description: "Disegna diagrammi circolari e grafici a ciambella con calcolo automatico delle percentuali.",
        path: "/pie-chart-maker/"
      },
      {
        name: "Grafico a Linee Online",
        description: "Monitora serie storiche ed andamenti sperimentali con linee continue e punti marcati.",
        path: "/line-graph-maker/"
      },
      {
        name: "Grafico a Dispersione e Regressione",
        description: "Studia la correlazione tra due grandezze con retta dei minimi quadrati automatica.",
        path: "/scatter-plot-maker/"
      },
      {
        name: "Creatore di Istogrammi",
        description: "Raggruppa dati continui in classi di frequenza ed analizza la distribuzione statistica.",
        path: "/histogram-maker/"
      },
      {
        name: "Grafico ad Area e Calcolo Integrale",
        description: "Calcola l'area sottesa a una curva mediante integrazione numerica con il metodo dei trapezi.",
        path: "/area-chart-maker/"
      },
      {
        name: "Generatore di Carta Millimetrata Stampabile",
        description: "Crea e stampa fogli bianchi di carta millimetrata verde, cartesiana, isometrica e a punti in PDF A4.",
        path: "/print-graph-paper/"
      },
      {
        name: "Carta Ingegneristica Logaritmica",
        description: "Fogli semilogaritmici e doppio logaritmici per risposte in frequenza ed acustica.",
        path: "/engineering-graph-paper/"
      }
    ],
    faqTitle: "Domande Frequenti",
    faqSubtitle: "Tutto quello che c'è da sapere sulle funzionalità, la privacy e le opzioni di esportazione.",
    faqs: [
      {
        question: "Graph Maker Online è davvero gratuito?",
        answer: "Sì, è gratuito al 100% per studenti, docenti e professionisti. Non ci sono costi nascosti, filigrane o registrazioni."
      },
      {
        question: "Come viene tutelata la privacy dei miei dati?",
        answer: "Il programma funziona unicamente all'interno del tuo browser. Nessun dato o file CSV viene trasmesso a server remoti."
      },
      {
        question: "Posso stampare carta millimetrata bianca?",
        answer: "Certamente. Puoi utilizzare il nostro generatore di carta millimetrata per scaricare e stampare fogli in formato A4 in PDF."
      }
    ]
  },
  pl: {
    title: "Tworzenie Wykresów Online Za Darmo – Papier Milimetrowy, Rysowanie Wykresów Funkcji",
    description: "Darmowy program do tworzenia wykresów online. Papier milimetrowy, układ współrzędnych kartezjańskich, wykresy słupkowe, liniowe i kołowe bez rejestracji.",
    keywords: "tworzenie wykresów online, wykresy online za darmo, papier milimetrowy online, rysowanie wykresów funkcji, układ współrzędnych online, wykres słupkowy online, kalkulator wykresów",
    heroHeading: "Tworzenie Wykresów Online Za Darmo &",
    heroRotatingWords: [
      "Rysownik Współrzędnych",
      "Papier Milimetrowy",
      "Wykresy Funkcji",
      "Twórca Wykresów",
      "Układ Kartezjański",
      "Papier Inżynierski"
    ],
    heroSubtitle: "Rysuj punkty w układzie współrzędnych, twórz wykresy funkcji matematycznych, generuj zielony papier milimetrowy i przygotowuj wykresy do sprawozdań. Szybko, prywatnie i za darmo.",
    ctaLaunch: "Uruchom Interaktywny Wykres",
    ctaGenerator: "Drukuj Papier Milimetrowy",
    ctaChartMakers: "Przeglądaj Wykresy",
    badgeText: "100% Za Darmo • Bez Rejestracji • Natychmiastowy Eksport",
    quickStats: [
      { label: "Typy Wykresów", value: "9+" },
      { label: "Koszt", value: "0 zł Za Darmo" },
      { label: "Konto", value: "Bez Logowania" },
      { label: "Prywatność", value: "100% Lokalnie" }
    ],
    featuresTitle: "Dlaczego Uczniowie, Studenci i Inżynierowie Wybierają Graph Maker Online?",
    featuresSubtitle: "Wszystkie narzędzia do rysowania funkcji, analizy pomiarów i sprawozdań laboratoryjnych w jednym miejscu.",
    features: [
      {
        title: "Dokładność Milimetrowa w Układzie Współrzędnych",
        description: "Nanosi pojedyncze punkty, krzywe i zbiory CSV na realistyczny papier milimetrowy z podziałką 1 cm i 1 mm."
      },
      {
        title: "Rysowanie Funkcji Matematycznych",
        description: "Obliczaj i wyświetlaj wielomiany, funkcje trygonometryczne, wykładnicze i logarytmiczne za pomocą wirtualnej klawiatury."
      },
      {
        title: "Kreatory Popularnych Wykresów",
        description: "Twórz wykresy słupkowe, kołowe, liniowe, histogramy oraz wykresy punktowe z linią trendu w kilka sekund."
      },
      {
        title: "Eksport do Druku PDF i Wektorowego SVG",
        description: "Pobieraj grafiki PNG w wysokiej rozdzielczości, pliki wektorowe SVG lub drukuj bezpośrednio na arkuszach A4."
      },
      {
        title: "100% Prywatności w Przeglądarce",
        description: "Żadne dane nie opuszczają Twojego urządzenia. Wszystkie obliczenia i renderowanie odbywają się lokalnie."
      },
      {
        title: "Regresja Liniowa i Obliczanie Pola pod Krzywą",
        description: "Automatyczne wyznaczanie prostej regresji (y = mx + b) oraz całki oznaczonej metodą trapezów."
      }
    ],
    toolsTitle: "Poznaj Nasze Narzędzia do Wykresów i Siatek",
    toolsSubtitle: "Zaprojektowane z myślą o lekcjach matematyki, laboratoriach uczelnianych i projektach technicznych.",
    tools: [
      {
        name: "Interaktywny Wykres Współrzędnych",
        description: "Rysuj punkty i funkcje na zielonym papierze milimetrowym z podziałką i linijką pomiarową.",
        path: "/plotter/",
        badge: "Najpopularniejszy"
      },
      {
        name: "Wykres Słupkowy Online",
        description: "Twórz pionowe i poziome wykresy kolumnowe z dopasowaną paletą kolorów.",
        path: "/bar-graph-maker/"
      },
      {
        name: "Wykres Kołowy Online",
        description: "Projektuj wykresy kołowe i pierścieniowe z procentowym udziałem wartości.",
        path: "/pie-chart-maker/"
      },
      {
        name: "Wykres Liniowy Online",
        description: "Śledź serie czasowe i wyniki doświadczeń za pomocą płynnych linii i znaczników.",
        path: "/line-graph-maker/"
      },
      {
        name: "Wykres Punktowy i Regresja",
        description: "Badaj korelacje danych dwuwymiarowych z automatyczną prostą dopasowania.",
        path: "/scatter-plot-maker/"
      },
      {
        name: "Kreator Histogramów",
        description: "Grupuj dane ciągłe w przedziały klasowe i badaj rozkład statystyczny.",
        path: "/histogram-maker/"
      },
      {
        name: "Wykres Warstwowy i Całka",
        description: "Obliczaj pole pod wykresem funkcji poprzez całkowanie numeryczne metodą trapezów.",
        path: "/area-chart-maker/"
      },
      {
        name: "Generator Papieru Milimetrowego PDF",
        description: "Generuj i pobieraj czyste arkusze papieru milimetrowego, izometrycznego i kropkowanego do druku.",
        path: "/print-graph-paper/"
      },
      {
        name: "Papier Inżynierski Logarytmiczny",
        description: "Papier półlogarytmiczny i podwójnie logarytmiczny do charakterystyk częstotliwościowych.",
        path: "/engineering-graph-paper/"
      }
    ],
    faqTitle: "Często Zadawane Pytania",
    faqSubtitle: "Odpowiedzi na najważniejsze pytania dotyczące funkcji, prywatności i drukowania.",
    faqs: [
      {
        question: "Czy korzystanie z Graph Maker Online jest bezpłatne?",
        answer: "Tak, narzędzie jest w 100% darmowe dla uczniów, studentów i nauczycieli. Bez opłat, znaków wodnych i konieczności zakładania konta."
      },
      {
        question: "W jaki sposób chroniona jest moja prywatność?",
        answer: "Wszystko działa bezpośrednio w przeglądarce. Wprowadzane współrzędne i pliki CSV nie są przesyłane na żaden serwer zewnętrzny."
      },
      {
        question: "Czy mogę wydrukować pusty papier milimetrowy?",
        answer: "Tak, nasz generator papieru milimetrowego pozwala na pobranie gotowego do druku arkusza w formacie A4 w pliku PDF."
      }
    ]
  },
  ja: {
    title: "オンライン グラフ作成 無料 – 方眼紙、関数グラフ描画、座標プロッター",
    description: "登録不要の無料オンライングラフ作成ツール。緑の方眼紙、直交座標系、極座標、棒グラフ、折れ線グラフ、円グラフをブラウザ上で瞬時に作成・画像保存。",
    keywords: "グラフ作成 オンライン, オンライン グラフ作成 無料, 方眼紙 オンライン, 関数グラフ 作成, 座標プロッター, 折れ線グラフ 作成, 棒グラフ 作成 オンライン, 円グラフ 作成 無料",
    heroHeading: "無料オンライングラフ作成＆",
    heroRotatingWords: [
      "座標プロッター",
      "オンライン方眼紙",
      "関数グラフ描画",
      "グラフ作成ツール",
      "直交座標平面",
      "エンジニアリング方眼紙"
    ],
    heroSubtitle: "座標プロット、数学関数のグラフ描画、実験用緑色方眼紙の生成、レポート用図表の作成がこれ一つで完了。高速・安心のクライアント処理、完全無料。",
    ctaLaunch: "対話型プロッターを起動",
    ctaGenerator: "方眼紙を印刷・保存",
    ctaChartMakers: "グラフツール一覧",
    badgeText: "完全無料 • 登録不要 • ブラウザで即座に高画質出力",
    quickStats: [
      { label: "グラフ種類", value: "9種類以上" },
      { label: "利用料金", value: "0円 完全無料" },
      { label: "会員登録", value: "不要" },
      { label: "プライバシー", value: "100% ローカル処理" }
    ],
    featuresTitle: "生徒・研究者・エンジニアに選ばれる理由",
    featuresSubtitle: "関数の視覚化、測定データ解析、実験レポートの図表作成に必要なすべてを網羅。",
    features: [
      {
        title: "ミリ単位の高精度な座標プロット",
        description: "1cmの大目盛りと1mmの小目盛りを持つリアルな方眼紙上に、点・曲線・CSVデータを正確に配置できます。"
      },
      {
        title: "数式関数グラフ描画",
        description: "多項式、三角関数、指数、対数関数を画面上の数学キーボードから直感的に入力し瞬時に可視化。"
      },
      {
        title: "各種統計グラフ作成機能",
        description: "棒グラフ、円グラフ、折れ線グラフ、ヒストグラム、散布図（線形回帰直線付き）をわずか数秒で作成。"
      },
      {
        title: "印刷用PDF＆ベクターSVG保存",
        description: "高解像度PNG画像、拡大しても劣化しないSVGベクター出力、A4サイズの印刷用PDFに対応。"
      },
      {
        title: "100% ブラウザ内ローカル処理",
        description: "入力したデータやCSVファイルが外部サーバーに送信されることは一切ありません。安心のプライバシー保護。"
      },
      {
        title: "線形回帰分析と曲線下面積の計算",
        description: "最小二乗法による回帰直線 (y = mx + b) や相関係数、台形公式による定積分の数値を即時計算。"
      }
    ],
    toolsTitle: "充実のグラフ＆方眼紙ツール群",
    toolsSubtitle: "学校の授業、大学の研究実験室、技術設計の現場に最適なツールをご用意しています。",
    tools: [
      {
        name: "対話型座標プロッター",
        description: "緑の方眼紙上で座標打ち、関数の描画、測定ツールの活用が自在に行えます。",
        path: "/plotter/",
        badge: "一番人気"
      },
      {
        name: "棒グラフ作成ツール",
        description: "縦棒・横棒グラフを自由にカラーカスタマイズして画像として出力。",
        path: "/bar-graph-maker/"
      },
      {
        name: "円グラフ作成ツール",
        description: "パーセンテージ付きの円グラフやドーナツグラフを簡単に作成。",
        path: "/pie-chart-maker/"
      },
      {
        name: "折れ線グラフ作成ツール",
        description: "時系列データや実験値の推移を滑らかな曲線とマーカーで表現。",
        path: "/line-graph-maker/"
      },
      {
        name: "散布図＆回帰分析ツール",
        description: "2変数の相関関係を可視化し、近似直線と相関係数を自動算出。",
        path: "/scatter-plot-maker/"
      },
      {
        name: "ヒストグラム作成ツール",
        description: "連続データを階級ごとに自動でまとめ、度数分布の形状を把握。",
        path: "/histogram-maker/"
      },
      {
        name: "面グラフ＆積分計算ツール",
        description: "曲線下面積を台形公式による数値積分でリアルタイムに計算。",
        path: "/area-chart-maker/"
      },
      {
        name: "印刷用方眼紙PDFジェネレーター",
        description: "A4用紙にぴったりな緑の方眼紙、ドット方眼、等角投影グリッドをPDF生成。",
        path: "/print-graph-paper/"
      },
      {
        name: "対数方眼紙（エンジニアリング）",
        description: "周波数応答や音響解析に適した片対数・両対数グラフ用紙。",
        path: "/engineering-graph-paper/"
      }
    ],
    faqTitle: "よくあるご質問",
    faqSubtitle: "機能、セキュリティ、印刷出力について寄せられる質問への回答です。",
    faqs: [
      {
        question: "本当に無料で使えますか？",
        answer: "はい、Graph Maker Onlineは登録不要・完全無料です。利用制限や透かし（ウォーターマーク）も一切ありません。"
      },
      {
        question: "入力したデータのプライバシーは守られますか？",
        answer: "すべての処理がお使いのブラウザ内部でのみ完結します。データが外部サーバーにアップロードされることはありません。"
      },
      {
        question: "白紙の方眼紙を印刷できますか？",
        answer: "はい、「方眼紙ジェネレーター」をご利用いただくことで、A4サイズの綺麗な方眼紙PDFを簡単に作成・印刷可能です。"
      }
    ]
  },
  zh: {
    title: "在线图表制作与绘制工具 – 免费坐标纸、函数图像生成器、坐标绘制",
    description: "免费在线图表制作与函数图像绘制工具。提供毫米方格坐标纸、笛卡尔直角坐标系、柱状图、折线图、饼图生成，无需注册即开即用。",
    keywords: "在线图表制作, 免费在线画图表, 在线坐标纸, 函数图像绘制, 笛卡尔坐标系, 柱状图在线制作, 折线图在线制作, 在线画函数图像, 坐标画图软件",
    heroHeading: "免费在线图表制作与",
    heroRotatingWords: [
      "坐标点绘制器",
      "毫米方格坐标纸",
      "函数图像绘制",
      "图表生成器",
      "笛卡尔坐标平面",
      "工程对数坐标纸"
    ],
    heroSubtitle: "在浏览器中绘制数学坐标、生成函数图像、模拟真实绿色实验室坐标纸并制作符合学术报告标准的高清图表。快速、安全、免安装、完全免费。",
    ctaLaunch: "启动交互式绘制器",
    ctaGenerator: "打印空白坐标纸",
    ctaChartMakers: "浏览各类图表制作器",
    badgeText: "100% 免费 • 无需注册 • 浏览器内一键导出",
    quickStats: [
      { label: "图表类型", value: "9+ 种" },
      { label: "使用费用", value: "￥0 完全免费" },
      { label: "账号注册", value: "免登录" },
      { label: "数据安全", value: "100% 本地运算" }
    ],
    featuresTitle: "为什么师生、科研人员和工程师都青睐 Graph Maker Online",
    featuresSubtitle: "一站式解决函数图像绘制、坐标数据拟合以及实验报告配图需求。",
    features: [
      {
        title: "毫米级精度的坐标绘制",
        description: "在真实呈现 1cm 大方格与 1mm 小分格的绿色方格纸上精准标注坐标点和导入 CSV 数据集。"
      },
      {
        title: "科学函数图像绘制引擎",
        description: "支持多项式、三角函数、指数与对数函数，搭配屏幕数学软键盘，输入即时渲染曲线。"
      },
      {
        title: "专用统计图表生成器",
        description: "柱状图、饼图、折线图、直方图以及带线性回归拟合线的散点图，几秒内即可生成完毕。"
      },
      {
        title: "高清 PDF 打印与矢量 SVG 导出",
        description: "支持一键导出高清 PNG 图片、无损矢量 SVG 格式，或直接打印标准 A4 规格实验用纸。"
      },
      {
        title: "100% 浏览器本地运算，保护隐私",
        description: "所有数据转换和图像渲染均在您的设备本地完成，坐标数据绝不上传云端，保障个人与科研数据隐私。"
      },
      {
        title: "线性回归分析与曲线下面积积分",
        description: "自动计算最佳拟合直线方程 (y = mx + b)、皮尔逊相关系数，并用梯形法求曲线下的定积分面积。"
      }
    ],
    toolsTitle: "全套在线作图与网格坐标纸工具",
    toolsSubtitle: "为课堂教学、高校实验课程和工程图纸绘制量身打造的专业工具集。",
    tools: [
      {
        name: "交互式坐标绘制器",
        description: "在绿色实验室坐标纸上打点连线、标定刻度、绘制函数以及测量距离。",
        path: "/plotter/",
        badge: "最受欢迎"
      },
      {
        name: "柱状图生成器",
        description: "快速生成横向及竖向条形统计图，支持自定义色彩搭配与即时下载。",
        path: "/bar-graph-maker/"
      },
      {
        name: "饼图生成器",
        description: "制作带百分比标注的饼图和环形图，直观展现数据比例构成。",
        path: "/pie-chart-maker/"
      },
      {
        name: "折线图生成器",
        description: "绘制时间序列走势图与实验对比曲线，具备平滑折线与数据标记点。",
        path: "/line-graph-maker/"
      },
      {
        name: "散点图与线性拟合",
        description: "展示双变量分布趋势，自动计算拟合斜率与相关系数指标。",
        path: "/scatter-plot-maker/"
      },
      {
        name: "直方图频率分布工具",
        description: "对连续型实验数据进行频数区间划分，清晰展示数据分布形态。",
        path: "/histogram-maker/"
      },
      {
        name: "面积图与数值积分",
        description: "基于梯形数值积分算法即时计算函数曲线与坐标轴围成的定积分面积。",
        path: "/area-chart-maker/"
      },
      {
        name: "可打印坐标纸 PDF 生成器",
        description: "自定义并下载毫米方格纸、直角坐标纸、等轴测图及点阵纸的 A4 打印版 PDF。",
        path: "/print-graph-paper/"
      },
      {
        name: "工程对数坐标纸",
        description: "适用于声学、电气工程和频响分析的单对数与双对数坐标图纸。",
        path: "/engineering-graph-paper/"
      }
    ],
    faqTitle: "常见问题解答",
    faqSubtitle: "关于功能使用、数据隐私和图表导出的常见解答。",
    faqs: [
      {
        question: "这个工具是完全免费的吗？",
        answer: "是的，Graph Maker Online 对广大师生、研究者和工程师完全免费。没有任何隐藏收费、功能限制或强制水印，也无需注册账号。"
      },
      {
        question: "我的数据安全和隐私如何保证？",
        answer: "工具完全在您的浏览器端离线运行。您输入的坐标、公式和导入的 CSV 文件均不会上传到任何服务器。"
      },
      {
        question: "可以直接打印空白的坐标纸吗？",
        answer: "可以！通过我们的“坐标纸生成器”，您可以一键生成标准 A4 规格的绿色毫米方格纸并下载打印。"
      }
    ]
  },
  ko: {
    title: "무료 온라인 그래프 만들기 – 모눈종이, 함수 그래프 그리기, 좌표 플로터",
    description: "회원가입 없이 브라우저에서 바로 사용하는 무료 온라인 그래프 만들기. 녹색 모눈종이, 직교좌표계, 막대그래프, 꺾은선그래프, 원그래프를 손쉽게 그리고 고화질로 저장하세요.",
    keywords: "온라인 그래프 만들기, 무료 그래프 그리기, 모눈종이 온라인, 함수 그래프 그리기, 좌표 플로터, 막대그래프 만들기, 꺾은선그래프 만들기, 직교좌표계",
    heroHeading: "무료 온라인 그래프 만들기 &",
    heroRotatingWords: [
      "좌표 플로터",
      "온라인 모눈종이",
      "함수 그래프 그리기",
      "그래프 메이커",
      "직교 좌표계",
      "공학용 모눈종이"
    ],
    heroSubtitle: "수학적 좌표 찍기, 함수 그래프 그리기, 실험용 녹색 모눈종이 생성 및 학술 보고서용 차트 제작을 브라우저에서 바로 시작하세요. 빠르고 안전한 100% 무료 서비스.",
    ctaLaunch: "인터랙티브 플로터 실행",
    ctaGenerator: "모눈종이 인쇄하기",
    ctaChartMakers: "차트 만들기 도구 둘러보기",
    badgeText: "100% 무료 • 가입 불필요 • 브라우저 즉시 저장",
    quickStats: [
      { label: "그래프 종류", value: "9종류 이상" },
      { label: "이용 요금", value: "0원 무료" },
      { label: "회원가입", value: "불필요" },
      { label: "개인정보", value: "100% 로컬 처리" }
    ],
    featuresTitle: "학생, 연구원, 엔지니어가 Graph Maker Online을 선택하는 이유",
    featuresSubtitle: "수학 함수 분석, 좌표 데이터 정리, 실험 리포트 작성에 필요한 모든 도구를 한곳에서 제공합니다.",
    features: [
      {
        title: "밀리미터 단위 정밀 좌표 플로팅",
        description: "1cm 격자와 1mm 소분할이 표시된 사실적인 녹색 모눈종이 위에 점, 곡선 및 CSV 데이터를 정밀하게 그립니다."
      },
      {
        title: "수학 함수 그래프 플로터",
        description: "다항함수, 삼각함수, 지수 및 로그함수를 가상 수식 키보드를 통해 직관적으로 입력하고 실시간으로 시각화합니다."
      },
      {
        title: "맞춤형 통계 차트 생성기",
        description: "막대그래프, 원그래프, 꺾은선그래프, 히스토그램, 회귀선이 포함된 산점도를 단 몇 초 만에 완성할 수 있습니다."
      },
      {
        title: "인쇄용 PDF 및 벡터 SVG 다운로드",
        description: "고화질 PNG 이미지, 확대해도 선명한 SVG 벡터 파일 또는 A4 용지 규격의 인쇄용 PDF로 내보낼 수 있습니다."
      },
      {
        title: "100% 브라우저 로컬 데이터 보안",
        description: "입력한 좌표와 데이터는 외부 서버로 전송되지 않으며, 사용자 기기 브라우저 내부에서만 안전하게 처리됩니다."
      },
      {
        title: "선형 회귀분석 및 곡선 아래 면적 계산",
        description: "최소제곱법에 의한 최적 적합선(y = mx + b), 피어슨 상관계수, 사다리꼴 공식 기반 정적분 면적을 자동 산출합니다."
      }
    ],
    toolsTitle: "다양한 그래프 및 모눈종이 도구 모음",
    toolsSubtitle: "학교 수업, 대학 연구실 실험, 엔지니어링 설계를 위한 맞춤형 플로팅 환경을 제공합니다.",
    tools: [
      {
        name: "인터랙티브 좌표 플로터",
        description: "실제 실험용 모눈종이 위에서 좌표 찍기, 눈금자 측정, 함수 그래프 그리기를 지원합니다.",
        path: "/plotter/",
        badge: "가장 인기"
      },
      {
        name: "막대그래프 만들기",
        description: "가로 및 세로 막대형 차트를 색상 커스터마이징과 함께 즉시 제작할 수 있습니다.",
        path: "/bar-graph-maker/"
      },
      {
        name: "원그래프 만들기",
        description: "비율 데이터와 백분율을 한눈에 보여주는 파이 차트 및 도넛 차트를 생성합니다.",
        path: "/pie-chart-maker/"
      },
      {
        name: "꺾은선그래프 만들기",
        description: "시계열 데이터와 실험 결과의 변화 추세를 매끄러운 곡선과 마커로 표현합니다.",
        path: "/line-graph-maker/"
      },
      {
        name: "산점도 및 회귀분석",
        description: "두 변수 간 상관관계를 시각화하고 추세선과 상관계수를 자동으로 계산합니다.",
        path: "/scatter-plot-maker/"
      },
      {
        name: "히스토그램 만들기",
        description: "연속형 데이터를 계급 구간으로 묶어 빈도 분포를 명확하게 분석합니다.",
        path: "/histogram-maker/"
      },
      {
        name: "영역 차트 및 적분 계산",
        description: "사다리꼴 공식을 활용해 함수 곡선 아래의 정적분 면적을 실시간으로 산출합니다.",
        path: "/area-chart-maker/"
      },
      {
        name: "인쇄용 모눈종이 PDF 생성기",
        description: "A4 용지 규격의 녹색 모눈종이, 직교좌표계, 도트 격자 용지를 PDF로 인쇄합니다.",
        path: "/print-graph-paper/"
      },
      {
        name: "공학용 로그 모눈종이",
        description: "주파수 응답 및 음향 특성 분석을 위한 편대수 및 양대수 공학 모눈종이.",
        path: "/engineering-graph-paper/"
      }
    ],
    faqTitle: "자주 묻는 질문 (FAQ)",
    faqSubtitle: "서비스 이용 방법, 데이터 보안, 인쇄 기능에 관한 궁금증을 확인해 보세요.",
    faqs: [
      {
        question: "Graph Maker Online은 정말 무료인가요?",
        answer: "네! 학생, 교사, 연구원 및 엔지니어 누구나 100% 무료로 사용할 수 있습니다. 워터마크나 가입 절차 없이 무제한으로 그래프를 작성할 수 있습니다."
      },
      {
        question: "입력한 데이터의 개인정보는 안전한가요?",
        answer: "모든 연산과 렌더링은 브라우저 내부에서만 이루어집니다. 입력한 좌표나 CSV 파일이 외부 서버로 전송되지 않으므로 안심하고 사용하실 수 있습니다."
      },
      {
        question: "빈 모눈종이를 인쇄할 수 있나요?",
        answer: "네, '모눈종이 생성기' 페이지에서 A4 규격에 맞춘 깔끔한 모눈종이를 손쉽게 PDF로 다운로드하여 인쇄할 수 있습니다."
      }
    ]
  },
  vi: {
    title: "Tạo Biểu Đồ & Vẽ Đồ Thị Online Miễn Phí – Giấy Kẻ Ô Li, Vẽ Hàm Số, Tọa Độ XY",
    description: "Công cụ tạo biểu đồ và vẽ đồ thị online miễn phí 100%. Giấy kẻ ô li xanh, hệ trục tọa độ Descartes, biểu đồ cột, đường, tròn và vẽ đồ thị hàm số không cần đăng ký.",
    keywords: "tạo biểu đồ online, vẽ đồ thị online miễn phí, giấy kẻ ô li online, vẽ đồ thị hàm số, hệ trục tọa độ decartes, vẽ biểu đồ cột online, công cụ vẽ đồ thị trực tuyến",
    heroHeading: "Tạo Biểu Đồ & Vẽ Đồ Thị Online Miễn Phí",
    heroRotatingWords: [
      "Bộ Vẽ Tọa Độ",
      "Giấy Kẻ Ô Li",
      "Vẽ Đồ Thị Hàm Số",
      "Tạo Biểu Đồ Online",
      "Mặt Phẳng Tọa Độ",
      "Giấy Kỹ Thuật"
    ],
    heroSubtitle: "Chấm điểm tọa độ, vẽ đồ thị hàm số toán học, tạo giấy kẻ ô li thí nghiệm và xuất biểu đồ phục vụ báo cáo học tập. Nhanh chóng, bảo mật và hoàn toàn miễn phí.",
    ctaLaunch: "Khởi Chạy Bộ Vẽ Tọa Độ",
    ctaGenerator: "In Giấy Kẻ Ô Li",
    ctaChartMakers: "Xem Các Loại Biểu Đồ",
    badgeText: "100% Miễn Phí • Không Cần Đăng Ký • Xuất File Ngay Trên Trình Duyệt",
    quickStats: [
      { label: "Loại Biểu Đồ", value: "9+" },
      { label: "Chi Phí", value: "0đ Miễn Phí" },
      { label: "Tài Khoản", value: "Không Cần" },
      { label: "Bảo Mật", value: "100% Nội Bộ" }
    ],
    featuresTitle: "Tại Sao Học Sinh & Kỹ Sư Chọn Graph Maker Online?",
    featuresSubtitle: "Tất cả công cụ vẽ hàm số, phân tích dữ liệu tọa độ và chuẩn bị báo cáo thí nghiệm trong một nền tảng.",
    features: [
      {
        title: "Vẽ Điểm Tọa Độ Chuẩn Từng Milimét",
        description: "Chấm điểm, nối đường cong và tải tệp CSV lên trang giấy kẻ ô vuông 1cm chia nhỏ 1mm chuẩn xác."
      },
      {
        title: "Bộ Vẽ Đồ Thị Hàm Số Khoa Học",
        description: "Vẽ hàm đa thức, lượng giác, số mũ và logarit trực quan với bàn phím toán học trên màn hình."
      },
      {
        title: "Các Bộ Tạo Biểu Đồ Thống Kê Chuyên Nghiệp",
        description: "Tạo biểu đồ cột, biểu đồ tròn, đường, biểu đồ tần suất và biểu đồ phân tán kèm đường hồi quy chỉ trong vài giây."
      },
      {
        title: "Xuất File In PDF & Đồ Họa Vector SVG",
        description: "Tải ảnh PNG chất lượng cao, đồ họa vector SVG hoặc in trực tiếp ra giấy A4 phục vụ nộp bài."
      },
      {
        title: "Bảo Mật Tuyệt Đối 100% Trên Trình Duyệt",
        description: "Dữ liệu tọa độ của bạn được xử lý trực tiếp trên máy tính cá nhân, tuyệt đối không gửi lên máy chủ bên ngoài."
      },
      {
        title: "Hồi Quy Tuyến Tính & Tính Diện Tích Tích Phân",
        description: "Tự động tính phương trình đường xu hướng (y = mx + b) và tính tích phân xác định theo quy tắc hình thang."
      }
    ],
    toolsTitle: "Hệ Thống Công Cụ Vẽ Đồ Thị & Tạo Giấy Kẻ",
    toolsSubtitle: "Được thiết kế tối ưu cho lớp học, phòng thí nghiệm vật lý - hóa học và các dự án kỹ thuật.",
    tools: [
      {
        name: "Bộ Vẽ Tọa Độ Trực Quan",
        description: "Vẽ tọa độ trên giấy ô li xanh chuẩn phòng thí nghiệm với thước đo và trục số tùy chỉnh.",
        path: "/plotter/",
        badge: "Phổ Biến Nhất"
      },
      {
        name: "Tạo Biểu Đồ Cột",
        description: "Tạo biểu đồ cột ngang và dọc với bảng màu bắt mắt, tải ảnh dễ dàng.",
        path: "/bar-graph-maker/"
      },
      {
        name: "Tạo Biểu Đồ Tròn",
        description: "Biểu đồ hình quạt và biểu đồ vành khuyên thể hiện tỷ lệ phần trăm rõ nét.",
        path: "/pie-chart-maker/"
      },
      {
        name: "Tạo Biểu Đồ Đường",
        description: "Theo dõi xu hướng chuỗi thời gian với đường nối mềm mại và các điểm đánh dấu.",
        path: "/line-graph-maker/"
      },
      {
        name: "Biểu Đồ Phân Tán & Hồi Quy",
        description: "Phân tích mối tương quan giữa hai đại lượng và tính hệ số tương quan Pearson.",
        path: "/scatter-plot-maker/"
      },
      {
        name: "Biểu Đồ Tần Suất (Histogram)",
        description: "Nhóm dữ liệu liên tục vào các khoảng tần số để quan sát dạng phân phối thống kê.",
        path: "/histogram-maker/"
      },
      {
        name: "Biểu Đồ Miền & Tính Tích Phân",
        description: "Tính diện tích miền giới hạn dưới đường cong bằng phương pháp tích phân số hình thang.",
        path: "/area-chart-maker/"
      },
      {
        name: "Tạo Giấy Kẻ Ô Li In Ấn PDF",
        description: "Tạo và tải giấy kẻ ô li xanh, giấy tọa độ Descartes và giấy chấm điểm khổ A4 dạng PDF.",
        path: "/print-graph-paper/"
      },
      {
        name: "Giấy Kỹ Thuật Logarit",
        description: "Giấy bán logarit và song logarit cho biểu đồ đáp ứng tần số và âm học.",
        path: "/engineering-graph-paper/"
      }
    ],
    faqTitle: "Câu Hỏi Thường Gặp",
    faqSubtitle: "Giải đáp thắc mắc về tính năng, quyền riêng tư dữ liệu và cách in ấn.",
    faqs: [
      {
        question: "Graph Maker Online có thực sự miễn phí không?",
        answer: "Có! Công cụ hoàn toàn miễn phí 100% cho học sinh, sinh viên, giáo viên và kỹ sư. Không có phí ẩn, không có hình mờ và không yêu cầu đăng ký."
      },
      {
        question: "Dữ liệu của tôi có được bảo mật không?",
        answer: "Toàn bộ dữ liệu tọa độ và tệp CSV được xử lý trực tiếp bên trong trình duyệt của bạn, hoàn toàn không được gửi tới máy chủ từ xa."
      },
      {
        question: "Tôi có thể in giấy kẻ ô li trắng không?",
        answer: "Có, bạn hãy sử dụng trang 'Tạo Giấy Kẻ Ô Li' để tải tệp PDF chuẩn khổ A4 và in ra sử dụng."
      }
    ]
  },
  ar: {
    title: "صانع الرسوم البيانية أونلاين مجاناً – ورق رسم بياني، رسم الدوال والإحداثيات",
    description: "أداة مجانية لإنشاء الرسوم البيانية ورسم الدوال الرياضية والإحداثيات أونلاين. ورق رسم بياني ميليمتري، محاور ديكارتية، مخططات بيانية عمودية ودائرية دون تسجيل.",
    keywords: "صانع الرسوم البيانية أونلاين, رسم بياني اون لاين مجانا, ورق رسم بياني, رسم الدوال الرياضية أونلاين, المحاور الديكارتية, رسم مخطط بياني, برنامج رسم بياني",
    heroHeading: "صانع الرسوم البيانية أونلاين مجاناً و",
    heroRotatingWords: [
      "راسم الإحداثيات",
      "ورق رسم بياني",
      "راسم الدوال الرياضية",
      "صانع المخططات",
      "المستوى الديكارتي",
      "ورق هندسي"
    ],
    heroSubtitle: "ارسم النقاط والإحداثيات، مثّل الدوال الرياضية بيانياً، وأنشئ ورق رسم بياني أخضر ومخططات إحصائية جاهزة للطباعة والتقارير. سريع، آمن، ومجاني تماماً.",
    ctaLaunch: "تشغيل الراسم التفاعلي",
    ctaGenerator: "طباعة ورق رسم بياني",
    ctaChartMakers: "استعراض أنواع المخططات",
    badgeText: "مجاني 100% • بدون تسجيل حساب • تصدير مباشر داخل المتصفح",
    quickStats: [
      { label: "أنواع المخططات", value: "9+" },
      { label: "التكلفة", value: "0$ مجاني" },
      { label: "تسجيل الدخول", value: "غير مطلوب" },
      { label: "الخصوصية", value: "100% محلي" }
    ],
    featuresTitle: "لماذا يختار الطلاب والمهندسون Graph Maker Online؟",
    featuresSubtitle: "كل ما تحتاجه لرسم الدوال وتحليل البيانات وإعداد تقارير المختبر في مكان واحد.",
    features: [
      {
        title: "رسم دقيق للإحداثيات بالمليمتر",
        description: "عيّن النقاط الفردية والمنحنيات وجداول بيانات CSV على ورق ميليمتري واقعي بتقسيمات 1 سم و 1 ملم."
      },
      {
        title: "راسم الدوال والمعادلات الرياضية",
        description: "مثّل دوال كثيرات الحدود، الدوال المثلثية، الأسية واللوغاريتمية عبر لوحة مفاتيح رياضية تفاعلية."
      },
      {
        title: "صانع المخططات الإحصائية",
        description: "أنشئ رسوماً بيانية شريطية (أعمدة)، دائرية، خطية، ومخططات تشتت مع خط الانحدار في ثوانٍ."
      },
      {
        title: "تصدير بصيغ PDF للطباعة و SVG متجهة",
        description: "حمّل صوراً عالية الدقة بصيغة PNG أو ملفات متجهة SVG أو اطبع مباشرة على ورق بحجم A4."
      },
      {
        title: "خصوصية محلية 100% داخل المتصفح",
        description: "لا تغادر بياناتك جهازك أبداً. تتم جميع الحسابات والرسم محلياً داخل متصفحك دون إرسالها إلى أي خوادم."
      },
      {
        title: "الانحدار الخطي وحساب المساحة تحت المنحنى",
        description: "احسب معادلة خط الاتجاه الأفضل (y = mx + b) والتكامل المحدد لحساب المساحات بدقة عددية."
      }
    ],
    toolsTitle: "مجموعة أدوات الرسوم البيانية والشبكات الرياضية",
    toolsSubtitle: "حلول متكاملة مصممة للفصول الدراسية والمختبرات الجامعية والمشاريع الهندسية.",
    tools: [
      {
        name: "راسم الإحداثيات التفاعلي",
        description: "ارسم الإحداثيات على ورق ميليمتري أخضر واقعي مع أدوات القياس والتحكم في المحاور.",
        path: "/plotter/",
        badge: "الأكثر استخداماً"
      },
      {
        name: "رسم بياني عمودي (أعمدة)",
        description: "أنشئ مخططات بيانية عمودية وأفقية مع تخصيص الألوان وتنزيل فوري للصور.",
        path: "/bar-graph-maker/"
      },
      {
        name: "رسم بياني دائري (قطاعات)",
        description: "صمم مخططات دائرية ومخططات حلقية تعرض النسب المئوية بوضوح تام.",
        path: "/pie-chart-maker/"
      },
      {
        name: "رسم بياني خطي",
        description: "تتبع البيانات الزمنية ونتائج التجارب العملية بخطوط منحنية سلسة ونقاط واضحة.",
        path: "/line-graph-maker/"
      },
      {
        name: "مخطط التشتت والانحدار",
        description: "حلل العلاقة بين متغيرين مع حساب خط الانحدار ومعامل الارتباط تلقائياً.",
        path: "/scatter-plot-maker/"
      },
      {
        name: "مخطط التكرار (المدرج التكراري)",
        description: "قسّم البيانات المستمرة إلى فئات تكرارية لدراسة التوزيع الإحصائي.",
        path: "/histogram-maker/"
      },
      {
        name: "مخطط المساحة وحساب التكامل",
        description: "احسب المساحة المحصورة تحت المنحنى بالتكامل العددي باستخدام قاعدة شبه المنحرف.",
        path: "/area-chart-maker/"
      },
      {
        name: "مولد ورق الرسم البياني للطباعة PDF",
        description: "أنشئ واطبع ورق رسم بياني فارغ، محاور ديكارتية وشبكات نقطية بحجم A4.",
        path: "/print-graph-paper/"
      },
      {
        name: "ورق الرسم البياني اللوغاريتمي",
        description: "ورق نصف لوغاريتمي ولوغاريتمي مزدوج لتحليل الاستجابة الترددية والهندسة الصوتية.",
        path: "/engineering-graph-paper/"
      }
    ],
    faqTitle: "الأسئلة الشائعة",
    faqSubtitle: "إجابات على أكثر الأسئلة شيوعاً حول الاستخدام، الخصوصية، والطباعة.",
    faqs: [
      {
        question: "هل موقع Graph Maker Online مجاني بالكامل؟",
        answer: "نعم، الأداة مجانية 100% للطلاب والمعلمين والباحثين والمهندسين دون أي رسوم خفية أو علامات مائية أو تسجيل مسبق."
      },
      {
        question: "كيف يتم حماية خصوصية بياناتي؟",
        answer: "يعمل الموقع كلياً داخل متصفحك. لا يتم تخزين أو نقل أي إحداثيات أو ملفات CSV إلى خوادم خارجية إطلاقاً."
      },
      {
        question: "هل يمكنني طباعة ورق رسم بياني فارغ؟",
        answer: "نعم، يمكنك عبر صفحة 'مولد ورق الرسم البياني' تحميل ملف PDF جاهز للطباعة بحجم A4 في ثوانٍ."
      }
    ]
  },
  id: {
    title: "Pembuat Grafik Online Gratis – Kertas Milimeter Blok, Plot Koordinat & Fungsi Matematika",
    description: "Aplikasi pembuat grafik online gratis dan plot koordinat xy. Gambar grafik pada kertas milimeter blok hijau, koordinat kartesius, diagram batang, garis, dan lingkaran tanpa daftar.",
    keywords: "pembuat grafik online, buat grafik online gratis, kertas milimeter blok online, plot fungsi matematika, koordinat kartesius online, diagram batang online, gambar grafik online",
    heroHeading: "Pembuat Grafik Online Gratis &",
    heroRotatingWords: [
      "Plotter Koordinat",
      "Kertas Milimeter Blok",
      "Plot Fungsi Matematika",
      "Pembuat Grafik",
      "Bidang Kartesius",
      "Kertas Grafika Teknik"
    ],
    heroSubtitle: "Plot titik koordinat matematika, gambar fungsi kurva, cetak kertas milimeter blok laboratorium, dan buat diagram ilmiah untuk laporan praktikum. Cepat, aman, dan 100% gratis.",
    ctaLaunch: "Buka Plotter Interaktif",
    ctaGenerator: "Cetak Kertas Milimeter",
    ctaChartMakers: "Lihat Jenis Grafik",
    badgeText: "100% Gratis • Tanpa Daftar Akun • Ekspor Langsung di Browser",
    quickStats: [
      { label: "Jenis Grafik", value: "9+" },
      { label: "Biaya", value: "Rp 0 Gratis" },
      { label: "Registrasi", value: "Tidak Perlu" },
      { label: "Privasi", value: "100% Lokal" }
    ],
    featuresTitle: "Mengapa Siswa, Peneliti, dan Insinyur Memilih Graph Maker Online?",
    featuresSubtitle: "Semua alat untuk visualisasi fungsi, pengolahan titik koordinat, dan laporan laboratorium dalam satu tempat.",
    features: [
      {
        title: "Plot Koordinat Akurat Hingga Milimeter",
        description: "Gambar titik koordinat, kurva bersambung, dan data CSV pada kertas milimeter blok hijau dengan skala 1 cm dan 1 mm."
      },
      {
        title: "Pembuat Plot Fungsi Matematika",
        description: "Plot fungsi polinomial, trigonometri, eksponen, dan logaritma secara instan dengan keyboard matematika virtual."
      },
      {
        title: "Pembuat Berbagai Jenis Diagram",
        description: "Buat diagram batang, diagram lingkaran, diagram garis, histogram, dan scatter plot dengan garis regresi dalam hitungan detik."
      },
      {
        title: "Ekspor PDF Siap Cetak dan Vektor SVG",
        description: "Unduh gambar PNG beresolusi tinggi, file vektor SVG tanpa pecah, atau langsung cetak lembaran A4 untuk laporan."
      },
      {
        title: "100% Privasi Terjaga di Peramban",
        description: "Data Anda tidak pernah dikirim ke server luar. Semua komputasi dan penggambaran berjalan secara lokal di browser Anda."
      },
      {
        title: "Regresi Linier dan Luas Area di Bawah Kurva",
        description: "Hitung otomatis garis tren terbaik (y = mx + b), koefisien Pearson, serta integral tentu dengan metode trapesium."
      }
    ],
    toolsTitle: "Koleksi Alat Pembuat Grafik dan Kertas Grid",
    toolsSubtitle: "Dirancang untuk ruang kelas, laboratorium universitas, dan perhitungan teknik.",
    tools: [
      {
        name: "Plotter Koordinat Interaktif",
        description: "Plot koordinat pada kertas milimeter blok hijau dengan penggaris pengukur dan skala sumbu kustom.",
        path: "/plotter/",
        badge: "Paling Populer"
      },
      {
        name: "Diagram Batang Online",
        description: "Buat diagram kolom vertikal dan horizontal dengan palet warna menarik dan ekspor instan.",
        path: "/bar-graph-maker/"
      },
      {
        name: "Diagram Lingkaran Online",
        description: "Rancang diagram pie dan grafik donat dengan persentase proporsi yang jelas.",
        path: "/pie-chart-maker/"
      },
      {
        name: "Diagram Garis Online",
        description: "Pantau data deret waktu dan tren eksperimen dengan garis mulus dan titik data.",
        path: "/line-graph-maker/"
      },
      {
        name: "Diagram Tebar dan Regresi",
        description: "Analisis korelasi dua variabel dengan garis tren kecocokan terbaik otomatis.",
        path: "/scatter-plot-maker/"
      },
      {
        name: "Pembuat Histogram Frekuensi",
        description: "Kelompokkan data kontinu ke dalam interval kelas untuk mempelajari sebaran distribusi.",
        path: "/histogram-maker/"
      },
      {
        name: "Diagram Area dan Hitung Integral",
        description: "Hitung luas area di bawah kurva fungsi menggunakan integrasi numerik metode trapesium.",
        path: "/area-chart-maker/"
      },
      {
        name: "Generator Kertas Milimeter PDF Cetak",
        description: "Buat dan unduh kertas milimeter blok kosong, kertas koordinat kartesius, dan grid isometrik format A4.",
        path: "/print-graph-paper/"
      },
      {
        name: "Kertas Grafika Logaritma Teknik",
        description: "Kertas semi-log dan log-log untuk analisis respons frekuensi dan teknik akustik.",
        path: "/engineering-graph-paper/"
      }
    ],
    faqTitle: "Pertanyaan yang Sering Diajukan",
    faqSubtitle: "Jawaban atas pertanyaan seputar fitur, privasi, dan cara mencetak grafik.",
    faqs: [
      {
        question: "Apakah Graph Maker Online benar-benar gratis?",
        answer: "Ya, 100% gratis tanpa biaya tersembunyi, tanpa watermark, dan tidak memerlukan pendaftaran akun."
      },
      {
        question: "Bagaimana keamanan data saya?",
        answer: "Aplikasi ini berjalan murni di sisi browser Anda. Titik koordinat dan file CSV yang Anda masukkan tidak pernah diunggah ke server luar."
      },
      {
        question: "Bisakah saya mencetak kertas milimeter blok kosong?",
        answer: "Bisa, Anda dapat menggunakan 'Generator Kertas Milimeter' untuk mengunduh file PDF ukuran A4 siap cetak."
      }
    ]
  }
};
