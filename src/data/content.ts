export interface TimelineEntry {
  id: string;
  period: string;
  role: string;
  organization: string;
  note: string;
  description: string;
  logo?: {
    src: string;
    alt: string;
    surfaceClass: string;
    imgClass: string;
  };
}

export const CONTACT_EMAIL = 'joejanosinbox@gmail.com';

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_math_manifold_1797779355335.jpg',
  alt: 'Minimalist matte ceramic and frosted glass hyperbolic manifold sculpture with subtle cobalt refraction',
};

export const KEY_FACTS = [
  { label: 'Education', value: 'PhD in Mathematics' },
  { label: 'Upcoming Role', value: 'Junior Research Engineer, DeepMind' },
  { label: 'Start Date', value: 'February 2027' },
  { label: 'Correspondence', value: 'Direct Email Only' },
] as const;

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'deepmind',
    period: 'Feb 2027 — Incoming',
    role: 'Junior Research Engineer',
    organization: 'Google DeepMind',
    note: 'Upcoming',
    description:
      'Joining to implement, scale, and evaluate machine learning models and training methods in Python, JAX, and PyTorch. Day-to-day work will pair mathematical modeling with empirical experimentation, benchmarking, and maintainable research code.',
    logo: {
      src: '/assets/aistudio/image_e7d19d02.png',
      alt: 'Google DeepMind logo',
      surfaceClass: 'bg-white border border-[#dadce0] dark:border-[#3c4043] px-3 py-2',
      imgClass: 'max-h-7 w-auto object-contain',
    },
  },
  {
    id: 'phd-math',
    period: '2021 — 2026',
    role: 'PhD in Mathematics',
    organization: 'Doctoral Research',
    note: 'Completed',
    description:
      'Researched high-dimensional probability, variational methods, and spectral properties of structured operators. Combined theoretical proofs with numerical experiments in Python and C++ to test conjectures and verify asymptotic bounds.',
  },
  {
    id: 'amd',
    period: 'Internship',
    role: 'Applied Mathematics & ML Performance Intern',
    organization: 'AMD',
    note: 'ML & Compute',
    description:
      'Profiled and benchmarked mixed-precision GEMM and reduction kernels on GPU workloads using C++, HIP, and ROCm. Measured low-precision accumulation error against FP64 baselines in PyTorch to find scaling configurations that preserved model accuracy.',
    logo: {
      src: '/assets/aistudio/image_24c0395e.png',
      alt: 'AMD logo',
      surfaceClass: 'bg-white border border-[#dadce0] dark:border-[#3c4043] px-4 py-2',
      imgClass: 'max-h-7 w-auto object-contain',
    },
  },
  {
    id: 'morgan-stanley',
    period: 'Internship',
    role: 'Quantitative Analyst Intern',
    organization: 'Morgan Stanley',
    note: 'Quantitative Finance',
    description:
      'Implemented stochastic volatility calibration and finite-difference PDE pricing routines in C++ and Python. Added adjoint differentiation to speed up risk sensitivity (Greeks) calculations and checked accuracy against Monte Carlo benchmarks.',
    logo: {
      src: '/assets/aistudio/image_a59de95e.png',
      alt: 'Morgan Stanley logo',
      surfaceClass: 'bg-[#002B54] border border-[#002B54] dark:border-[#3c4043] p-1',
      imgClass: 'h-full w-auto object-contain',
    },
  },
  {
    id: 'deutsche-bank',
    period: 'Internship',
    role: 'Quantitative Research & Strats Intern',
    organization: 'Deutsche Bank',
    note: 'Quantitative Finance',
    description:
      'Built covariance denoising and factor-risk pipelines in Python (NumPy, SciPy) using eigenvalue shrinkage from random matrix theory. Backtested out-of-sample variance forecasts and turnover across historical equity and rates datasets.',
    logo: {
      src: '/assets/aistudio/image_b4b9f59e.png',
      alt: 'Deutsche Bank logo',
      surfaceClass: 'bg-white border border-[#dadce0] dark:border-[#3c4043] px-3 py-1.5',
      imgClass: 'max-h-11 w-auto object-contain',
    },
  },
  {
    id: 'undergrad-math',
    period: '2017 — 2021',
    role: 'Undergraduate Studies in Mathematics',
    organization: 'Pure & Applied Foundations',
    note: 'BSc / MMath',
    description:
      'Completed coursework in real and functional analysis, probability theory, differential geometry, linear algebra, and numerical analysis. Wrote numerical solvers and statistical simulations in Python and C++ for applied coursework and thesis work.',
  },
];
