import {
    SiReact, SiTailwindcss, SiLaravel, SiAndroid, SiKotlin, SiFlutter,
    SiPython, SiJavascript, SiThreedotjs, SiTensorflow,
} from 'react-icons/si';

export const profile = {
    name: 'Revaldy Sandy Aji',
    shortName: 'Sandy',
    role: 'Frontend & Mobile Developer',
    location: 'Yogyakarta, Indonesia',
    email: 'revaldyaji@gmail.com',
    linkedin: 'https://www.linkedin.com/in/revaldy-sandy-a4657b219/',
    github: 'https://github.com/MuchhammadRevaldy',
    bio: 'Frontend and mobile developer from Yogyakarta. I spent a year building Android tools for a tractor manufacturer’s production floor, and now I build web apps that bring in 3D, maps and machine learning. I care about interfaces that feel fast and obvious to use.',
};

// Timeline entries show `logo` (a file in public/logos) when set,
// otherwise a monogram badge built from `mark` and `hue`.
export const education = [
    {
        title: 'Information Systems',
        mark: 'UMB',
        hue: 210,
        logo: null,
        current: true,
        place: 'Universitas Mercu Buana Yogyakarta',
        period: 'Present',
        note: 'Currently an active undergraduate student.',
    },
    {
        title: 'Informatics / Software Engineering',
        mark: 'S2K',
        hue: 160,
        logo: null,
        place: 'SMK N 2 Klaten',
        period: '2020 – 2024',
        note: 'Vocational High School',
    },
];

export const experience = [
    {
        title: 'Junior Mobile Developer Intern',
        mark: 'QT',
        hue: 0,
        logo: null,
        place: 'CV. Karya Hidup Sentosa (Quick Tractor)',
        period: 'Jun 2023 – Jun 2024',
        note: 'Built Android apps for field data input and production QC, integrated with real-time APIs.',
    },
    {
        title: 'Chairperson',
        mark: 'ITSC',
        hue: 265,
        logo: null,
        place: 'Information Technology Study Community',
        period: 'Oct 2021 – Oct 2022',
        note: 'Led the community’s workshops and study programs.',
    },
    {
        title: 'IT & Media Team',
        mark: 'DA',
        hue: 35,
        logo: null,
        place: 'Dewan Ambalan SMK N 2 Klaten',
        period: 'Aug 2021 – Aug 2022',
    },
    {
        title: 'Vice Chairperson',
        mark: 'ITSC',
        hue: 265,
        logo: null,
        place: 'Information Technology Study Community',
        period: 'Oct 2020 – Oct 2021',
    },
];

// Projects mirror the repos on github.com/MuchhammadRevaldy, plus team work.
// Thumbnails live in public/projects. Leave out `live` and `code` when there is
// nothing public to open; `note` then explains why.
const repo = (name) => `https://github.com/MuchhammadRevaldy/${name}`;

export const projects = [
    {
        id: 'kedai-de-santos',
        title: 'Kedai De Santos',
        desc: 'Ordering, POS and stock system for a café. Guests scan a table QR to order and pay with QRIS, the cashier runs the order queue on a tablet, and ingredient stock is deducted automatically from recipes.',
        tags: ['Next.js', 'TypeScript', 'Supabase', 'Midtrans'],
        image: '/projects/kedai-de-santos.webp',
        note: 'Private repo',
    },
    {
        id: 'urbaninsight',
        title: 'UrbanInsight AI',
        desc: 'A WebGIS platform for urban planning, built as a team. It maps heat, flood risk, green equity and population on a city grid, then simulates where planting trees would help most.',
        tags: ['React', 'MapLibre GL', 'FastAPI', 'Team project'],
        image: '/projects/urbaninsight.webp',
        live: 'https://web-gis-proxo.vercel.app',
        code: 'https://github.com/litelmurpi/web-gis-proxo',
    },
    {
        id: 'tani-muda',
        title: 'Tani Muda',
        desc: 'A PWA that walks young farmers through one planting cycle: learning how to plant, costing it, care reminders, and selling the harvest to buyers before planting. Built for phones in the field, with offline support.',
        tags: ['PWA', 'TypeScript', 'Laravel', 'Offline-first'],
        image: '/projects/tani-muda.webp',
        live: 'https://tani-muda.vercel.app',
        code: repo('Tani-Muda'),
    },
    {
        id: 'psikonutrisense',
        title: 'Psikonutrisense',
        desc: 'An Android app for mothers of children under five, built to help reduce stunting: digital KIA growth charts with WHO z-scores, immunisation reminders, local-food recipes and maternal wellbeing check-ins.',
        tags: ['Kotlin', 'Android', 'PHP', 'Health'],
        image: '/projects/psikonutrisense.webp',
        code: repo('Psikonutrisense'),
    },
    {
        id: 'somalab',
        title: 'SomaLab',
        desc: 'An interactive 3D anatomy explorer. Click organs for detail panels, switch between male and female models, and read clinical insights. Built for a competition, with a second vanilla-JS build.',
        tags: ['React', 'Three.js', 'R3F', 'Framer Motion'],
        image: '/projects/somalab.webp',
        live: 'https://3d-human-web.vercel.app',
        code: repo('3d-human-web'),
        extra: { label: 'Vanilla JS build', href: 'https://3d-human-vanillajs.vercel.app' },
    },
    {
        id: 'nutriguard',
        title: 'NutriGuard',
        desc: 'AI family-nutrition platform: NutriScan food recognition, FitChef recipes, a meal planner and a family dashboard.',
        tags: ['Laravel', 'React', 'Inertia.js', 'PyTorch'],
        image: '/projects/nutriguard.webp',
        code: repo('nutri_guard'),
    },
    {
        id: 'worklab',
        title: 'WorkLab Insight',
        desc: 'A labour-market simulator and data hub for Indonesia: unemployment trends, the skills gap, AI’s economic impact and shifting job opportunities.',
        tags: ['JavaScript', 'Chart.js', 'Data Vis'],
        image: '/projects/worklab.webp',
        live: 'https://worklabinsight.vercel.app',
        code: repo('worklab_insight'),
    },
];

export const achievements = [
    { id: 1, title: '2nd Place, LKS Cloud Computing', detail: 'Regional competition', date: 'Apr 2022', image: '/sertifikat_lomba_lks.png' },
    { id: 2, title: 'Finalist, iCyption', detail: 'National cloud computing competition by Telkom', date: 'Aug 2022', image: '/sertifikat_lomba_icyption.png' },
    { id: 3, title: '2nd Place, Programming', detail: 'Dies Natalis 17th, Mercu Buana University Yogyakarta', date: 'Apr 2025', image: '/sertifikiat_dies_natalis.png' },
    { id: 4, title: 'Junior Network Administrator', detail: 'BNSP professional certification' },
    { id: 5, title: 'MikroTik Certified Network Associate', detail: 'MTCNA', date: '2024' },
];

export const techs = [
    { Icon: SiReact, color: '#149eca', name: 'React' },
    { Icon: SiJavascript, color: '#e8c400', name: 'JavaScript' },
    { Icon: SiTailwindcss, color: '#38bdf8', name: 'Tailwind' },
    { Icon: SiThreedotjs, color: '#111111', name: 'Three.js' },
    { Icon: SiLaravel, color: '#ff2d20', name: 'Laravel' },
    { Icon: SiKotlin, color: '#7f52ff', name: 'Kotlin' },
    { Icon: SiAndroid, color: '#3ddc84', name: 'Android' },
    { Icon: SiFlutter, color: '#02569b', name: 'Flutter' },
    { Icon: SiPython, color: '#3776ab', name: 'Python' },
    { Icon: SiTensorflow, color: '#ff6f00', name: 'TensorFlow' },
];
