export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  category: string;
  author: {
    name: string;
    role: string;
  };
  publishDate: string;
  formattedDate: string;
  readTime: string;
  tags: string[];
  featured?: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'what-are-the-various-types-of-graphs',
    title: 'What Are the Various Types of Graphs? The Complete Visual Guide',
    description: 'Explore the various types of graphs and charts used in statistics, mathematics, and data science. Learn when to use bar graphs, line graphs, scatter plots, pie charts, histograms, and coordinate grids.',
    excerpt: 'From statistical comparisons and time-series trends to coordinate geometry and frequency distributions, discover the various types of graphs, what they represent, and how to choose the right one for your data.',
    category: 'Data Visualization',
    author: {
      name: 'Graph Maker Online Editorial Team',
      role: 'Data Visualization & Statistics Team'
    },
    publishDate: '2026-10-22',
    formattedDate: 'October 22, 2026',
    readTime: '10 min read',
    tags: ['Types of Graphs', 'Data Visualization', 'Chart Types', 'Statistics', 'Coordinate Plotting'],
    featured: true
  },
  {
    slug: 'can-ai-make-graphs',
    title: 'Can AI Make Graphs? Capabilities, Limits & The Best Tools in 2026',
    description: 'Can AI make graphs? Discover how artificial intelligence generates charts from prompts, what AI does well, critical risks like data hallucinations, and how to use AI with online plotters.',
    excerpt: 'Artificial intelligence can turn plain text into charts and write plotting scripts in seconds. But can AI truly replace dedicated graphing tools? Explore what AI does best, its biggest pitfalls, and the ideal workflow for accurate graphs.',
    category: 'AI & Data Technology',
    author: {
      name: 'Graph Maker Online Editorial Team',
      role: 'AI & Data Visualization Research Team'
    },
    publishDate: '2026-10-18',
    formattedDate: 'October 18, 2026',
    readTime: '8 min read',
    tags: ['AI Graph Maker', 'Artificial Intelligence', 'Data Visualization', 'Chart Generation', 'Math AI'],
    featured: false
  },
  {
    slug: 'where-can-i-find-a-good-graph-maker',
    title: 'Where Can I Find a Good Graph Maker? The Best Free Online Tools in 2026',
    description: 'Wondering where to find a good graph maker? Discover the best free online tools for plotting XY coordinates, bar charts, line graphs, functions, and printable engineering paper with zero signup.',
    excerpt: 'Searching for a reliable, free, and easy-to-use graph maker online? From interactive coordinate plotting to quick statistical charts and printable engineering grids, here is where to find the best graphing tools for students, teachers, and professionals.',
    category: 'Tools & Reviews',
    author: {
      name: 'Graph Maker Online Editorial Team',
      role: 'Educational Tools & Software Team'
    },
    publishDate: '2026-10-15',
    formattedDate: 'October 15, 2026',
    readTime: '8 min read',
    tags: ['Graph Maker', 'Online Graphing Tools', 'Coordinate Plotter', 'Chart Generators', 'Free Math Tools'],
    featured: false
  },
  {
    slug: 'how-to-find-domain-and-range-of-a-graph',
    title: 'How to Find Domain and Range of a Graph: The Complete Step-by-Step Guide',
    description: 'Learn how to find the domain and range of any graph using the left-to-right and bottom-to-top scanning methods, interval notation, solid/open circles, and infinity.',
    excerpt: 'Master how to identify the domain (x-values) and range (y-values) of a graph with ease. Learn visual scanning techniques, open vs closed circles, arrows, and interval notation with worked examples.',
    category: 'Algebra & Functions',
    author: {
      name: 'Graph Maker Online Editorial Team',
      role: 'Mathematics & Educational Content Team'
    },
    publishDate: '2026-10-06',
    formattedDate: 'October 6, 2026',
    readTime: '9 min read',
    tags: ['Domain and Range', 'Algebra', 'Functions', 'Interval Notation', 'Graph Analysis'],
    featured: false
  },
  {
    slug: 'domain-and-range-discrete-vs-continuous-graphs',
    title: 'Domain and Range of Discrete vs Continuous Graphs: Key Differences & Examples',
    description: 'Understand how to write the domain and range for discrete points using set notation versus continuous intervals using brackets and parentheses.',
    excerpt: 'Discrete graphs and continuous curves require completely different domain and range notations. Explore roster sets vs interval notation with practical visual examples.',
    category: 'Algebra & Functions',
    author: {
      name: 'Graph Maker Online Editorial Team',
      role: 'Mathematics & Educational Content Team'
    },
    publishDate: '2026-10-06',
    formattedDate: 'October 6, 2026',
    readTime: '8 min read',
    tags: ['Discrete Graphs', 'Continuous Graphs', 'Set Notation', 'Intervals', 'Algebra'],
    featured: false
  },
  {
    slug: 'how-to-find-domain-and-range-of-functions',
    title: 'How to Find Domain and Range of Function Graphs: Fractions, Radicals & Asymptotes',
    description: 'Learn how to determine the domain and range of rational functions, square roots, quadratics, and curves with vertical and horizontal asymptotes.',
    excerpt: 'Find domain and range on graphs with holes, vertical asymptotes, and algebraic restrictions. Master reciprocal functions, radicals, and parent curves visually.',
    category: 'Advanced Mathematics',
    author: {
      name: 'Graph Maker Online Editorial Team',
      role: 'Mathematics & Educational Content Team'
    },
    publishDate: '2026-10-06',
    formattedDate: 'October 6, 2026',
    readTime: '9 min read',
    tags: ['Asymptotes', 'Rational Functions', 'Radicals', 'Parent Functions', 'Calculus Prep'],
    featured: false
  },
  {
    slug: 'how-to-find-slope-on-a-graph',
    title: 'How to Find Slope on a Graph: The Step-by-Step Guide with Formulas & Examples',
    description: 'Learn how to find slope on a graph using rise over run, the two-point slope formula m = (y₂ - y₁)/(x₂ - x₁), slope-intercept form, and online graphing tools.',
    excerpt: 'Finding the slope of a line on a graph is one of the most foundational skills in algebra, geometry, physics, and data science. Master the rise-over-run method, two-point formula, and real-world graphing examples with visual diagrams.',
    category: 'Mathematics & Algebra',
    author: {
      name: 'Graph Maker Online Editorial Team',
      role: 'Mathematics & Educational Content Team'
    },
    publishDate: '2026-10-05',
    formattedDate: 'October 5, 2026',
    readTime: '9 min read',
    tags: ['Slope Formula', 'Rise Over Run', 'Linear Graphs', 'Algebra', 'Coordinate Geometry'],
    featured: false
  },
  {
    slug: 'how-to-find-slope-of-a-curve-on-a-graph',
    title: 'How to Find the Slope of a Curve on a Graph: Tangent Lines & Rates of Change',
    description: 'Discover how to find the slope of a curved line on a graph using secant lines, tangent lines, instantaneous rates of change, and calculus differentiation principles.',
    excerpt: 'Unlike straight lines with constant slope, curved graphs have a changing slope at every point. Discover how to estimate and calculate slopes on curves using secant lines, tangent lines, and calculus fundamentals.',
    category: 'Advanced Mathematics',
    author: {
      name: 'Graph Maker Online Editorial Team',
      role: 'Mathematics & Educational Content Team'
    },
    publishDate: '2026-10-05',
    formattedDate: 'October 5, 2026',
    readTime: '8 min read',
    tags: ['Slope of a Curve', 'Tangent Line', 'Calculus', 'Rate of Change', 'Secant Line'],
    featured: false
  },
  {
    slug: 'how-to-plot-graph-online',
    title: 'How to Plot Graph Online: The Complete Step-by-Step Guide',
    description: 'Learn how to plot graphs online with Cartesian grids, XY data points, function plotting, and curve analysis. A complete walkthrough with practical examples and free tools.',
    excerpt: 'Plotting graphs online has transformed from a clunky chore into an instantaneous, browser-based workflow. Discover how to plot XY coordinates, mathematical functions, and custom datasets with zero software installation.',
    category: 'Tutorial & Guides',
    author: {
      name: 'Graph Maker Online Editorial Team',
      role: 'Mathematics & Data Visualization Team'
    },
    publishDate: '2026-10-04',
    formattedDate: 'October 4, 2026',
    readTime: '8 min read',
    tags: ['Graph Plotter', 'XY Coordinates', 'Online Graphing', 'Data Visualization', 'Tutorial'],
    featured: false
  }
];
