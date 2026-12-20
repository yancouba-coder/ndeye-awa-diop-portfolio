// Bundled default assets (resolved via stable "default:*" keys so Vite hash changes never break Firestore data)
import profileImage from '../assets/images/profile-photo.jpeg';
import awaTrophyImage from '../assets/images/awa-trophy.jpg';
import livreBlancCover from '../assets/images/livre-blanc-photo.jpeg';

import mMutuelleImg from '../assets/images/projects/m_comme_mutuelle.jpg';
import oparebriseImg from '../assets/images/projects/oparebrise_33.jpg';
import zolaMediaImg from '../assets/images/projects/zola_media.jpg';
import fontdouceImg from '../assets/images/projects/fontdouce.jpg';

import soawaSiteImg from '../assets/images/projects/web/soawa-site.jpg';
import soawaMobileImg from '../assets/images/projects/web/soawa-mobile.jpg';
import coucouSiteImg from '../assets/images/projects/web/coucou-site.jpg';
import coucouMobileImg from '../assets/images/projects/web/coucou-mobile.jpg';
import bamSiteImg from '../assets/images/projects/web/bam-site.jpg';
import bamMobileImg from '../assets/images/projects/web/bam-mobile.jpg';
import mMutuelleEng1Img from '../assets/images/projects/web/m-mutuelle-engagement-1.jpg';
import mMutuelleEng2Img from '../assets/images/projects/web/m-mutuelle-engagement-2.jpg';

import soawaKitImg from '../assets/images/projects/soawa/soawa-kit.jpg';
import soawaCardImg from '../assets/images/projects/soawa/soawa-card.jpg';
import soawaSprayImg from '../assets/images/projects/soawa/soawa-spray.jpg';
import soawaPackagingImg from '../assets/images/projects/soawa/soawa-packaging.jpg';
import soawaFeedImg from '../assets/images/projects/soawa/soawa-feed.jpg';
import soawaBtsImg from '../assets/images/projects/soawa/soawa-bts.jpg';
import soawaShooting1Img from '../assets/images/projects/soawa/soawa-shooting-1.jpg';
import soawaShooting2Img from '../assets/images/projects/soawa/soawa-shooting-2.jpg';

export const DEFAULT_ASSETS: Record<string, string> = {
  'default:profile': profileImage,
  'default:awa-trophy': awaTrophyImage,
  'default:livre-blanc-cover': livreBlancCover,
  'default:m-comme-mutuelle': mMutuelleImg,
  'default:oparebrise-33': oparebriseImg,
  'default:zola-media': zolaMediaImg,
  'default:fontdouce': fontdouceImg,
  'default:soawa-site': soawaSiteImg,
  'default:soawa-mobile': soawaMobileImg,
  'default:coucou-site': coucouSiteImg,
  'default:coucou-mobile': coucouMobileImg,
  'default:bam-site': bamSiteImg,
  'default:bam-mobile': bamMobileImg,
  'default:m-mutuelle-eng-1': mMutuelleEng1Img,
  'default:m-mutuelle-eng-2': mMutuelleEng2Img,
  'default:soawa-kit': soawaKitImg,
  'default:soawa-card': soawaCardImg,
  'default:soawa-spray': soawaSprayImg,
  'default:soawa-packaging': soawaPackagingImg,
  'default:soawa-feed': soawaFeedImg,
  'default:soawa-bts': soawaBtsImg,
  'default:soawa-shooting-1': soawaShooting1Img,
  'default:soawa-shooting-2': soawaShooting2Img,
};

export function resolveAssetSrc(src?: string): string {
  if (!src) return '';
  if (src.startsWith('default:')) {
    return DEFAULT_ASSETS[src] || '';
  }
  return src;
}

export const EDITORIAL_ACCENT_COLORS = [
  { label: 'Terracotta', value: '#B85032' },
  { label: 'Ocre doré', value: '#C88A3B' },
  { label: 'Olive', value: '#5C6847' },
  { label: 'Bordeaux', value: '#7A2E3A' },
];

// ─── Content Types ──────────────────────────────────────────────────────────

export interface StatCardItem {
  value: string;
  label: string;
  barColor: string;
}

export interface GeneralContent {
  showAnnouncementBar: boolean;
  announcementText: string;
  cvUrl: string;
  cvLabel: string;
  brandWordmark: string;
  hero: {
    showBadge: boolean;
    badgeText: string;
    firstName: string;
    lastName: string;
    role: string;
    intro: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    profileImage: string;
  };
  profile: {
    stats: StatCardItem[];
    title: string;
    leadParagraph: string;
    expandedParagraph: string;
    awardImage: string;
    awardCaption: string;
  };
  livreBlanc: {
    kicker: string;
    titlePrefix: string;
    titleHighlight: string;
    intro: string;
    highlights: string[];
    coverImage: string;
    pdfUrl: string;
    cardKicker: string;
    cardMetric: string;
    cardDescription: string;
    ctaLabel: string;
    bannerTitle: string;
    bannerText: string;
    bannerCta: string;
    showBanner: boolean;
  };
  contact: {
    kicker: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    availabilityTitle: string;
    availabilitySubtitle: string;
    email: string;
    phone: string;
    phoneHref: string;
    linkedinUrl: string;
    linkedinLabel: string;
    footerCopyright: string;
  };
}

export type ProjectGroup = 'enterprise' | 'web';

export interface MediaGalleryItem {
  id: string;
  label: string;
  caption: string;
  type: 'image' | 'video';
  src: string;
  aspect?: 'landscape' | 'portrait';
}

export interface ProjectItem {
  id: string;
  group: ProjectGroup;
  featured?: boolean;
  isDualScreen?: boolean;
  hidden?: boolean;
  title: string;
  subtitle?: string;
  category: string;
  cardBadgeLabel?: string;
  cardMetaLabel?: string;
  url?: string;
  displayUrl?: string;
  description: string;
  image: string;
  mobileImage?: string;
  stageBg?: string;
  tags: string[];
  challenge: string;
  solution: string;
  results: string[];
  mediaGallery?: MediaGalleryItem[];
  featuredStripIds?: string[];
}

export interface ProjectsContent {
  enterpriseHeader: {
    kicker: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
  };
  webHeader: {
    kicker: string;
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
  };
  items: ProjectItem[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
  accentColor: string;
  story: string;
  achievements: string[];
}

export type SkillDomain = 'Digital' | 'Content' | 'Strategy' | 'Data' | 'Design';

export type SkillIconName =
  | 'Search'
  | 'Share2'
  | 'Lightbulb'
  | 'FileText'
  | 'PenTool'
  | 'Globe'
  | 'Figma'
  | 'BarChart3'
  | 'TrendingUp'
  | 'Megaphone'
  | 'Mail'
  | 'Palette'
  | 'Users'
  | 'Layout'
  | 'Columns'
  | 'Video'
  | 'Zap'
  | 'Image';

export interface SkillItem {
  id: string;
  name: string;
  icon: SkillIconName;
  category: SkillDomain;
  featured?: boolean;
}

export interface SkillsContent {
  subtitle: string;
  items: SkillItem[];
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  period: string;
  location: string;
  accentColor: string;
  story: string;
  modules: string[];
}

export interface FormationsContent {
  subtitle: string;
  items: EducationItem[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  content: string;
  accentColor: string;
}

export interface TestimonialsContent {
  subtitle: string;
  items: TestimonialItem[];
}

export interface CvFileContent {
  dataUrl: string;
  fileName: string;
  sizeKb: number;
}

export interface PortfolioContent {
  general: GeneralContent;
  cvFile: CvFileContent | null;
  projects: ProjectsContent;
  experiences: ExperienceItem[];
  skills: SkillsContent;
  formations: FormationsContent;
  testimonials: TestimonialsContent;
}

export type PortfolioSectionKey = keyof PortfolioContent;

// ─── Default Content (Synced with Awa's latest Admin edits) ─────────────────

export const defaultPortfolioContent: PortfolioContent = {
  cvFile: null,
  general: {
    showAnnouncementBar: false,
    announcementText: 'Disponible immédiatement — Recherche CDI / CDD',
    cvUrl: '/Cv Awa Diop.pdf',
    cvLabel: 'Télécharger mon CV',
    brandWordmark: 'Awa Diop',
    hero: {
      showBadge: true,
      badgeText: 'Disponible immédiatement · CDI / CDD',
      firstName: 'Ndeye Awa',
      lastName: 'Diop',
      role: 'Chargée de communication et marketing digital',
      intro:
        "Hello ! Moi c'est Awa. Je suis diplômée d’un master en marketing et communication. Ce qui me plaît dans ce métier, c’est de pouvoir passer d’une idée à sa réalisation : réfléchir à une stratégie, créer du contenu, imaginer des campagnes et voir les projets prendre vie.",
      primaryCtaLabel: 'Voir mes projets',
      secondaryCtaLabel: 'Télécharger mon CV',
      profileImage: 'default:profile',
    },
    profile: {
      stats: [
        {
          value: '3+',
          label: 'Années d’expérience en com & marketing digital',
          barColor: '#B85032',
        },
        {
          value: '12+',
          label: 'Outils maîtrisés en digital, création et SEO',
          barColor: '#C88A3B',
        },
        {
          value: '2',
          label: 'Diplômes en communication & marketing',
          barColor: '#5C6847',
        },
        {
          value: '3',
          label: 'Langues',
          barColor: '#7A2E3A',
        },
      ],
      title: 'La communication sous toutes ses formes.',
      leadParagraph:
        'J’aborde chaque projet dans sa globalité. Comprendre les enjeux, définir une stratégie, développer des opportunités, imaginer une expérience et coordonner sa mise en œuvre sont autant d’étapes que j’aime relier pour construire des projets cohérents et porteurs de sens.',
      expandedParagraph:
        'J’évolue avec une approche transversale qui allie vision stratégique et sens de l’opérationnel. Qu’il s’agisse de valoriser une marque, développer un portefeuille, organiser ou coordonner un événement, j’aime fédérer les idées, créer du lien et transformer les ambitions en réalisations concrètes.',
      awardImage: 'default:awa-trophy',
      awardCaption: "Lauréate · Concours national Com'For Change 2026 (ESP)",
    },
    livreBlanc: {
      kicker: 'Ressource gratuite',
      titlePrefix: 'Mon',
      titleHighlight: 'Livre Blanc',
      intro:
        'Un guide pratique pour transformer votre contenu en véritable levier d’acquisition client avec une méthode claire, des exemples concrets et des conseils directement applicables.',
      highlights: [
        'Comprendre comment le contenu influence les décisions d’achat en B2B',
        'Construire une stratégie de contenu qui attire les bons prospects',
        'Créer et diffuser des contenus réellement utiles et performants',
        'Transformer son contenu en opportunités commerciales',
      ],
      coverImage: 'default:livre-blanc-cover',
      pdfUrl: '/LIVRE BLANC - Ndeye Awa DIOP.pdf',
      cardKicker: 'Ressource gratuite',
      cardMetric: '5 étapes',
      cardDescription:
        'Une méthode concrète et structurée pour transformer votre stratégie de contenu en opportunités commerciales.',
      ctaLabel: 'Recevoir le livre blanc',
      bannerTitle: 'Livre Blanc gratuit',
      bannerText:
        'Les 5 étapes pour transformer votre contenu en véritable levier d’acquisition client.',
      bannerCta: 'Télécharger gratuitement',
      showBanner: true,
    },
    contact: {
      kicker: 'Contact',
      titlePrefix: 'Travaillons',
      titleHighlight: 'ensemble',
      subtitle:
        'Vous avez un projet de communication digitale ou de brand content ? Discutons de vos objectifs.',
      availabilityTitle: 'Disponible immédiatement · CDI / CDD',
      availabilitySubtitle:
        'Réponse sous 24h pour toute opportunité ou collaboration.',
      email: 'nad82467@gmail.com',
      phone: '06 05 82 32 77',
      phoneHref: '+33605823277',
      linkedinUrl: 'https://www.linkedin.com/in/ndeye-awa-diop-494046251/',
      linkedinLabel: 'Ndeye Awa Diop',
      footerCopyright: '© 2026 Awa Diop. Tous droits réservés.',
    },
  },

  projects: {
    enterpriseHeader: {
      kicker: 'Portfolio',
      titlePrefix: 'Projets',
      titleHighlight: 'Récents',
      subtitle:
        'Découvrez une sélection de mes réalisations en communication digitale et brand content menées en entreprise.',
    },
    webHeader: {
      kicker: 'Créations de A à Z',
      titlePrefix: 'Sites web &',
      titleHighlight: 'univers de marque',
      subtitle:
        'Des projets construits de A à Z : identité de marque, supports graphiques, maquettes UX/UI et sites web.',
    },
    items: [
      {
        id: 'm-comme-mutuelle',
        group: 'enterprise',
        title: 'M comme Mutuelle',
        category: 'Événementiel & Activation',
        description: 'Piloter une stratégie d’activation sur un événement à fort impact.',
        image: 'default:m-comme-mutuelle',
        tags: ['Événementiel', 'Activation terrain', 'Image de marque'],
        challenge:
          'Valoriser la présence de la mutuelle en tant que partenaire majeur d’un événement d’envergure, en créant une expérience visible, engageante et cohérente avec son image.',
        solution:
          'J’ai conçu et piloté l’ensemble du dispositif de communication autour de l’événement, en pensant à la fois l’expérience terrain et les activations de marque (goodies, interactions). L’objectif : créer une présence visible et cohérente capable de capter l’attention et générer du lien.',
        results: [
          'Forte visibilité de la marque sur l’événement',
          'Engagement direct avec le public via des activations terrain',
          'Retours positifs sur l’expérience proposée et la proximité créée',
          'Bilan post-événement validant la pertinence des actions',
        ],
      },
      {
        id: 'oparebrise-33',
        group: 'enterprise',
        title: 'Oparebrise 33',
        category: 'SEO & Digital Local',
        description: 'Positionner la marque en première position sur les recherches locales.',
        image: 'default:oparebrise-33',
        tags: ['SEO Local', 'Contenu web', 'Conversion'],
        challenge:
          'Améliorer la visibilité locale de l’entreprise dans un environnement concurrentiel et générer du trafic qualifié via les moteurs de recherche.',
        solution:
          'Refonte complète du contenu du site avec une approche orientée SEO : intégration de mots-clés stratégiques et optimisation technique globale. Alignement des contenus avec les attentes utilisateurs pour booster la conversion.',
        results: [
          'Positionnement en #1 sur les recherches locales (Cenon)',
          'Augmentation significative du trafic qualifié',
          'Amélioration de la visibilité et de la présence en ligne',
        ],
      },
      {
        id: 'zola-media',
        group: 'enterprise',
        title: 'Zola média',
        category: 'Communication 360°',
        description: 'Construire une stratégie de communication pour un événement local.',
        image: 'default:zola-media',
        tags: ['Communication 360°', 'Réseaux sociaux', 'Print & Emailing'],
        challenge:
          'Concevoir une stratégie de communication complète pour le lancement et la promotion d’un événement local de grande ampleur.',
        solution:
          'Structuration d’un dispositif 360° : identité visuelle, stratégie digitale (RS, emailing), supports print et plan d’activation. Focus sur la cohérence visuelle pour générer une fréquentation maximale.',
        results: [
          'Mise en place d’une communication 360° cohérente',
          'Déploiement de supports variés (digital + terrain)',
          'Visibilité renforcée autour de l’événement',
        ],
      },
      {
        id: 'fontdouce',
        group: 'enterprise',
        title: 'Parc aventure Fontdouce',
        category: 'UX/UI & Web Performance',
        description: 'Refondre un site pour améliorer navigation et performance.',
        image: 'default:fontdouce',
        tags: ['Maquette Figma', 'UX/UI Mobile', 'Refonte'],
        challenge:
          'Repenser entièrement l’expérience digitale du site pour améliorer la lisibilité, l’attractivité et la fluidité de la navigation.',
        solution:
          'Conception de la maquette mobile (UX/UI) en autonomie sur Figma. Structuration des parcours utilisateurs et mise à jour globale des contenus, visuels et catégories pour une refonte efficace.',
        results: [
          'Amélioration majeure de l’expérience utilisateur',
          'Site plus clair, structuré et engageant',
          'Refonte globale réussie et validée techniquement',
        ],
      },
      {
        id: 'soawa',
        group: 'web',
        featured: true,
        title: 'SOAWA : Branding, identité visuelle & stratégie digitale',
        subtitle: 'soawa.fr · France & Sénégal',
        category: 'Image de marque 360°',
        url: 'https://soawa.fr/',
        displayUrl: 'soawa.fr',
        description:
          'Création et développement de SOAWA : identité visuelle, branding, packaging, supports de communication, shooting photo et vidéo, réseaux sociaux et conception du site e-commerce.',
        image: 'default:soawa-site',
        mobileImage: 'default:soawa-mobile',
        stageBg: 'linear-gradient(135deg, #F5E8E2 0%, #EBD7CE 55%, #DFC5BA 100%)',
        tags: [
          'Branding',
          'Identité visuelle',
          'Packaging',
          'Direction artistique',
          'E-commerce',
          'Social Media',
          'Création de contenu',
          'WordPress',
        ],
        challenge:
          "Créer un univers de marque reconnaissable et cohérent pour SOAWA, avec l'objectif de proposer une expérience soignée à chaque étape, du premier contact avec la marque jusqu'à la réception de la commande. Le tout en tenant compte de deux marchés : la France et le Sénégal.",
        solution:
          "Définition de l'identité visuelle autour d'un univers chic et féminin, avec une palette beige ivoire et bordeaux. Conception des différents supports : packaging, sachets, cartes de remerciement, wig tags et étiquettes de spray. Travail sur la direction artistique, préparation du shooting photo et vidéo, création des contenus pour les réseaux sociaux et conception du site e-commerce sous WordPress.",
        results: [
          "Univers visuel décliné sur l'ensemble des supports de la marque.",
          'Packaging et supports de commande conçus dans le respect de la charte graphique.',
          'Shooting photo et vidéo organisé pour présenter les produits.',
          "Identité et présence Instagram développées autour d'une ligne éditoriale cohérente.",
          'Site e-commerce conçu et mis en ligne : soawa.fr.',
        ],
        featuredStripIds: ['kit', 'card', 'spray', 'packaging'],
        mediaGallery: [
          {
            id: 'site',
            label: 'Ordi & Mobile',
            caption: 'Accueil desktop et espace communauté mobile du site soawa.fr.',
            type: 'image',
            src: 'default:soawa-site',
            aspect: 'landscape',
          },
          {
            id: 'kit',
            label: 'Wig Tag & Kit',
            caption: 'Coffret complet SOAWA : perruque Blend Hair, wig tag personnalisé, spray, sachet et carte.',
            type: 'image',
            src: 'default:soawa-kit',
            aspect: 'portrait',
          },
          {
            id: 'card',
            label: 'Carte de remerciement',
            caption: 'Carte recto/verso « THANK YOU! » et conseils d’entretien conçue pour chaque commande.',
            type: 'image',
            src: 'default:soawa-card',
            aspect: 'landscape',
          },
          {
            id: 'spray',
            label: 'Spray 100 mL',
            caption: 'Design d’étiquette recto/verso du spray démêlant SOAWA 100 mL.',
            type: 'image',
            src: 'default:soawa-spray',
            aspect: 'landscape',
          },
          {
            id: 'packaging',
            label: 'Sachets',
            caption: 'Sachets personnalisés SOAWA « Made for the Beloved in you. » pour l’expédition.',
            type: 'image',
            src: 'default:soawa-packaging',
            aspect: 'portrait',
          },
          {
            id: 'shooting-1',
            label: 'Shooting studio',
            caption: 'Direction artistique et shooting studio mettant en valeur les textures Blend Hair.',
            type: 'image',
            src: 'default:soawa-shooting-1',
            aspect: 'portrait',
          },
          {
            id: 'shooting-2',
            label: 'Campagne social média',
            caption: 'Visuel éditorial de campagne repris sur la bannière d’accueil du site.',
            type: 'image',
            src: 'default:soawa-shooting-2',
            aspect: 'portrait',
          },
        ],
      },
      {
        id: 'coucou',
        group: 'web',
        title: 'Coucou ! La Boutique',
        subtitle: 'Mode Femme & Homme · Dakar, Sénégal',
        category: 'Site Web créé de A à Z',
        cardBadgeLabel: 'Site Web A à Z',
        cardMetaLabel: 'Accueil & Boutique',
        url: 'https://coucou.sn/',
        displayUrl: 'coucou.sn',
        description:
          "Créer un site e-commerce pour COUCOU, une marque de mode proposant des collections pour femme et homme. L'enjeu était de retranscrire son univers « Le luxe d'être soi » à travers un site élégant, facile à parcourir et adapté aux achats sur mobile.",
        image: 'default:coucou-site',
        mobileImage: 'default:coucou-mobile',
        stageBg: 'linear-gradient(135deg, #F8EFEA 0%, #EFE2DC 60%, #E7D5CD 100%)',
        tags: [
          'Création de site web',
          'E-commerce',
          'UX/UI Design',
          'WordPress',
          'Parcours client',
          'Mode',
        ],
        challenge:
          "Créer un site e-commerce pour COUCOU, une marque de mode proposant des collections pour femme et homme. L'enjeu était de retranscrire son univers « Le luxe d'être soi » à travers un site élégant, facile à parcourir et adapté aux achats sur mobile.",
        solution:
          "Conception du site de A à Z : organisation des pages, mise en page des collections, navigation entre les univers femme et homme, présentation des produits et création d'un parcours d'achat simple. Mise en place d'un système de commande directe via WhatsApp.",
        results: [
          'Site e-commerce conçu et mis en ligne sur coucou.sn.',
          'Univers de la marque retranscrit dans le design du site.',
          'Collections femme et homme organisées et mises en valeur.',
          'Navigation pensée pour une utilisation fluide sur mobile.',
          'Commande facilitée grâce au contact direct via WhatsApp.',
        ],
      },
      {
        id: 'bam',
        group: 'web',
        title: 'BAM — Boiserie Alu Métal',
        subtitle: 'Menuiserie sur mesure · Sénégal',
        category: 'Site Web créé de A à Z',
        cardBadgeLabel: 'Site Web A à Z',
        cardMetaLabel: 'Accueil & Catalogue',
        url: 'https://bam.sn/',
        displayUrl: 'bam.sn',
        description:
          'Présentation du savoir-faire bois, aluminium et métal, catalogue filtrable par pièce, FAQ et demande de devis.',
        image: 'default:bam-site',
        mobileImage: 'default:bam-mobile',
        stageBg: 'linear-gradient(135deg, #F3ECE1 0%, #E8DDD0 55%, #DDD0BE 100%)',
        tags: [
          'Refonte web',
          'WordPress',
          'UX/UI Design',
          'SEO',
          'Site vitrine',
          'Catalogue produits',
        ],
        challenge:
          "Moderniser le site web de BAM pour mieux présenter son savoir-faire en menuiserie aluminium, bois et aménagement intérieur au Sénégal. L'objectif était de rendre les informations plus accessibles, de mieux valoriser les prestations et de faciliter la prise de contact.",
        solution:
          "Refonte du site : réorganisation des pages, amélioration de la navigation et du design, retravail des contenus et de la présentation des services. Mise en place d'un catalogue structuré par catégories, de formulaires de demande de devis et de points de contact directs via WhatsApp. Travail également sur les bases du référencement naturel (SEO).",
        results: [
          'Site web modernisé et mis en ligne sur bam.sn.',
          'Navigation et organisation des contenus repensées.',
          "Prestations de l'entreprise mieux mises en valeur.",
          'Catalogue de services structuré par catégories.',
          'Parcours de contact et de demande de devis simplifié.',
        ],
      },
      {
        id: 'm-mutuelle-engagement',
        group: 'web',
        isDualScreen: true,
        title: 'M comme Mutuelle — Refonte site « Nos engagements »',
        subtitle: 'Maquette UX/UI construite de A à Z',
        category: 'Maquette Web A à Z',
        cardBadgeLabel: 'Maquette UX/UI A à Z',
        cardMetaLabel: '2 écrans',
        displayUrl: 'Site Engagement',
        description:
          "Conception d'une maquette web pour repenser la rubrique « Nos engagements » de M comme Mutuelle : valorisation de l'histoire, du manifeste, des engagements, des agences et des équipes.",
        image: 'default:m-mutuelle-eng-1',
        mobileImage: 'default:m-mutuelle-eng-2',
        stageBg: 'linear-gradient(135deg, #F2EAF4 0%, #E8DCEB 55%, #DFCFE4 100%)',
        tags: [
          'UX/UI Design',
          'Webdesign',
          'Figma',
          'Refonte web',
          'Architecture de contenu',
          'Storytelling',
        ],
        challenge:
          "Repenser la rubrique « Nos engagements » afin de rendre l'histoire, les valeurs et les actions de M comme Mutuelle plus accessibles et plus attractives. L'enjeu était de donner davantage de visibilité aux engagements de la mutuelle tout en facilitant la navigation.",
        solution:
          "Conception d'une maquette UX/UI sur Figma en travaillant sur l'organisation des contenus, la hiérarchie des informations et le parcours utilisateur. Création d'un univers graphique cohérent avec l'identité de M comme Mutuelle, en intégrant différentes rubriques : son histoire, son manifeste, ses engagements, ses agences et ses équipes.",
        results: [
          'Maquette de la rubrique « Nos engagements » conçue.',
          'Contenus réorganisés autour de plusieurs rubriques.',
          'Hiérarchie des informations et navigation repensées.',
          "Proposition d'une nouvelle expérience visuelle cohérente avec l'identité de la marque.",
        ],
        mediaGallery: [
          {
            id: 'accueil',
            label: 'Accueil & Histoire',
            caption: '',
            type: 'image',
            src: 'default:m-mutuelle-eng-1',
            aspect: 'portrait',
          },
          {
            id: 'manifeste',
            label: 'Manifeste & Rubriques',
            caption: '',
            type: 'image',
            src: 'default:m-mutuelle-eng-2',
            aspect: 'portrait',
          },
        ],
      },
    ],
  },

  experiences: [
    {
      id: 'm-comme-mutuelle',
      company: 'M\u00A0Comme\u00A0Mutuelle',
      role: 'Chargée de communication',
      period: 'Sept 2025 - Sept 2026',
      description: 'Alternance Stratégique',
      highlights: ['Brand Content', 'Stratégie digitale', 'Événementiel', 'Réseaux Sociaux', 'Gestion de projet'],
      accentColor: '#B85032',
      story:
        'Au sein de M comme Mutuelle, j’ai participé au développement de la communication digitale et événementielle de l’entreprise à travers des projets transverses mêlant création de contenu, coordination, communication institutionnelle, rédaction et valorisation de l’image de marque. Cette expérience m’a permis de contribuer à des actions de communication à forte dimension humaine, en accompagnant la mise en avant des initiatives de la mutuelle tout en participant à la gestion de projets, à l’organisation d’événements et au suivi des performances des actions menées.',
      achievements: [
        'Participation à la stratégie de communication et à la coordination des projets digitaux',
        'Contribution à la création et à la diffusion de contenus éditoriaux et visuels',
        'Participation à l’organisation et à la coordination d’événements internes et externes',
        'Animation des réseaux sociaux et accompagnement de la communauté en ligne',
        'Suivi des performances et analyse des résultats des actions de communication',
      ],
    },
    {
      id: 'oparebrise33',
      company: 'Oparebrise 33',
      role: 'Responsable communication et marketing',
      period: 'Jan 2025 - Août 2025',
      description: 'Alternance Performance',
      highlights: ['Prospection', 'SEO/SEA', 'Google Ads', 'Acquisition', 'Réseaux Sociaux', 'Analytique', 'Communication Digitale'],
      accentColor: '#C88A3B',
      story:
        'Participation au développement digital et à la stratégie de visibilité locale de l’entreprise à travers des actions mêlant communication, marketing digital et optimisation de la présence en ligne. J’ai contribué à la gestion globale de l’image numérique de la structure, avec une approche orientée acquisition, performance et expérience utilisateur.',
      achievements: [
        'Participation à la stratégie digitale et au pilotage des actions de communication',
        'Contribution à l’optimisation de la visibilité locale et du référencement',
        'Gestion et animation des réseaux sociaux ainsi que des campagnes publicitaires',
        'Participation à l’amélioration du site internet et du tunnel de conversion',
        'Analyse des performances digitales et suivi des résultats des campagnes',
        'Coordination avec différents partenaires et accompagnement de la relation client',
      ],
    },
    {
      id: 'zola-media',
      company: 'Zola média',
      role: 'Cheffe de projet digital',
      period: 'Sept 2024 - Déc 2024',
      description: 'Alternance Événementielle',
      highlights: ['Brand Content', 'Réseaux Sociaux', 'SEO', 'Événementiel', 'Communication', 'Influence'],
      accentColor: '#7A2E3A',
      story:
        'Expérience au sein d’une agence événementielle où j’ai participé au développement de la communication de marque, à la création de contenus et à la coordination de projets événementiels. Cette immersion m’a permis d’évoluer dans un environnement dynamique mêlant stratégie de contenu, communication digitale et organisation d’événements premium.',
      achievements: [
        'Participation à la stratégie de communication et de contenu de l’agence',
        'Création et gestion de contenus digitaux pour différents supports',
        'Contribution à l’animation des réseaux sociaux et à l’engagement des communautés',
        'Participation à la coordination et à l’organisation d’événements',
      ],
    },
    {
      id: 'fontdouce',
      company: 'Parc aventure de Fontdouce',
      role: 'Chargée de communication et événementielle',
      period: 'Nov 2023 - Août 2024',
      description: 'Alternance Créative',
      highlights: ['Refonte Web', 'Communication Digitale', 'SEO/CRO', 'Réseaux Sociaux', 'Influence', 'Gestion de projet'],
      accentColor: '#5C6847',
      story:
        'Chargée de communication et événementiel au sein d’un parc de loisirs, j’ai contribué au développement de la visibilité digitale et à l’amélioration de l’expérience client à travers des actions de communication, de marketing digital et de gestion de projet. Cette expérience m’a permis de participer à la stratégie de communication globale de la structure, en intervenant aussi bien sur la création de contenu, l’animation des réseaux sociaux, l’optimisation du site web que la coordination d’actions promotionnelles et événementielles.',
      achievements: [
        'Participation à la gestion et à l’évolution de l’écosystème digital du parc',
        'Contribution à la stratégie de contenu et à la communication sur les réseaux sociaux',
        'Accompagnement de la refonte et de l’optimisation du site internet',
        'Développement de la visibilité en ligne via le SEO, le CRO et les contenus éditoriaux',
        'Soutien aux actions événementielles et à l’expérience client',
      ],
    },
    {
      id: 'halte-33',
      company: 'Halte 33',
      role: 'Chargée de communication',
      period: '2022 - 2023',
      description: 'Stage',
      highlights: ['Stratégie', 'Social média', 'Rédaction'],
      accentColor: '#B85032',
      story:
        "Participation à la communication de l'association et à la valorisation de ses actions auprès de différents publics. Création de contenus, rédaction et contribution aux supports de communication. J'ai également poursuivi mon engagement auprès de l'association en tant que bénévole.",
      achievements: [
        'Création de contenus',
        'Rédaction et contribution aux supports de communication',
      ],
    },
    {
      id: 'bam-stage',
      company: 'BAM',
      role: 'Assistante gestion de projet',
      period: '2020 - 2021',
      description: 'Stage',
      highlights: ['Organisation', 'Suivi administratif', 'Gestion de projet'],
      accentColor: '#7A2E3A',
      story:
        "Découverte de la gestion de projet au sein d'une entreprise spécialisée dans la menuiserie aluminium et bois. Participation au suivi des projets, aux tâches administratives, à la communication et à l'organisation des activités de l'entreprise.",
      achievements: [
        "Suivi de l'avancement des projets",
        'Préparation et suivi des dossiers clients',
        'Coordination entre les différents intervenants',
        'Suivi des devis et factures',
        'Gestion et classement des documents administratifs',
        'Suivi des commandes et des besoins matériels',
        'Participation à la planification des activités',
      ],
    },
  ],

  skills: {
    subtitle:
      'Un ensemble de compétences variées pour créer des stratégies digitales complètes et efficaces.',
    items: [
      { id: 'seo', name: 'SEO', icon: 'Search', category: 'Digital', featured: true },
      { id: 'social-media', name: 'Social Media', icon: 'Share2', category: 'Digital', featured: true },
      { id: 'brand-strategy', name: 'Brand Strategy', icon: 'Lightbulb', category: 'Strategy', featured: true },
      { id: 'content-marketing', name: 'Content Marketing', icon: 'FileText', category: 'Content', featured: true },
      { id: 'copywriting', name: 'Copywriting', icon: 'PenTool', category: 'Content', featured: true },
      { id: 'wordpress', name: 'WordPress', icon: 'Globe', category: 'Digital', featured: true },
      { id: 'figma', name: 'Figma', icon: 'Figma', category: 'Design', featured: true },
      { id: 'google-analytics', name: 'Google Analytics', icon: 'BarChart3', category: 'Data', featured: true },
      { id: 'semrush', name: 'Semrush', icon: 'TrendingUp', category: 'Data', featured: true },
      { id: 'meta-ads', name: 'Meta Ads', icon: 'Megaphone', category: 'Data', featured: true },
      { id: 'brevo', name: 'Brevo', icon: 'Mail', category: 'Digital', featured: true },
      { id: 'canva', name: 'Canva', icon: 'Palette', category: 'Design', featured: true },
      { id: 'sea', name: 'SEA', icon: 'Search', category: 'Digital' },
      { id: 'community', name: 'Community', icon: 'Users', category: 'Digital' },
      { id: 'advertising', name: 'Advertising', icon: 'Megaphone', category: 'Digital' },
      { id: 'email-marketing', name: 'Email Marketing', icon: 'Mail', category: 'Digital' },
      { id: 'asana', name: 'Asana', icon: 'Layout', category: 'Digital' },
      { id: 'trello', name: 'Trello', icon: 'Columns', category: 'Digital' },
      { id: 'yooz', name: 'Yooz', icon: 'FileText', category: 'Digital' },
      { id: 'smartlive', name: 'Smartlive', icon: 'Video', category: 'Digital' },
      { id: 'redaction', name: 'Rédaction', icon: 'PenTool', category: 'Content' },
      { id: 'video', name: 'Video', icon: 'Video', category: 'Content' },
      { id: 'web-strategy', name: 'Web Strategy', icon: 'Globe', category: 'Strategy' },
      { id: 'analytics', name: 'Analytics', icon: 'BarChart3', category: 'Data' },
      { id: 'growth', name: 'Growth', icon: 'TrendingUp', category: 'Data' },
      { id: 'pagespeed', name: 'Page Speed Insight', icon: 'Zap', category: 'Data' },
      { id: 'gtmetrix', name: 'GTmetrix', icon: 'BarChart3', category: 'Data' },
      { id: 'photoshop', name: 'Photoshop', icon: 'Image', category: 'Design' },
      { id: 'visual-design', name: 'Visual Design', icon: 'Palette', category: 'Design' },
      { id: 'capcut', name: 'Capcut', icon: 'Video', category: 'Design' },
      { id: 'premiere-pro', name: 'Première Pro', icon: 'Video', category: 'Design' },
    ],
  },

  formations: {
    subtitle:
      'Un cursus Bac +5 spécialisé en marketing digital, influence, événementiel et brand content.',
    items: [
      {
        id: 'esp-lille',
        school: 'ESP Lille',
        degree: 'Mastère 2 Brand content et stratégie de marque',
        period: '2025 - 2026',
        location: 'Lille',
        accentColor: '#B85032',
        story:
          'Approfondissement de la stratégie de marque, du storytelling et de la création de contenus. Une formation axée sur la manière de construire un univers de marque cohérent et de développer sa visibilité sur différents canaux.',
        modules: [
          'Stratégie de Brand Content & Storytelling',
          'Direction de Création et Communication Visuelle',
          'Management de Marque et Identité Digitale',
          "Analyse de Données et Mesure de l'Engagement",
        ],
      },
      {
        id: 'esp-bordeaux',
        school: 'ESP Bordeaux',
        degree: 'Mastère 1 Marketing d’influence et événementiel',
        period: '2024 - 2025',
        location: 'Bordeaux',
        accentColor: '#C88A3B',
        story:
          'Apprentissage des stratégies d’influence, de la gestion des partenariats et de l’organisation d’événements. L’objectif : savoir concevoir des campagnes qui créent du lien entre les marques et leurs publics.',
        modules: [
          "Marketing d'Influence et Relations Publics",
          'Stratégie de Communication Digitale 360°',
          'Social Media Management Avancé',
          'Droit de la Communication et Éthique Digitale',
        ],
      },
      {
        id: 'efrei-bordeaux',
        school: 'Efrei Bordeaux',
        degree: 'Bachelor 3 Marketing digital et communication',
        period: '2023 - 2024',
        location: 'Bordeaux',
        accentColor: '#5C6847',
        story:
          "Diplôme certifiant de 'Chef de Projet Digital'. Une formation polyvalente couvrant les aspects techniques (SEO, Analytics) et stratégiques du webmarketing, permettant une vision globale de la performance e-business.",
        modules: [
          'Gestion de Projet Digital (Méthodes Agiles)',
          'Référencement Naturel (SEO) et Payant (SEA)',
          'Analyse de Trafic et Google Analytics',
          'Développement de Stratégies E-commerce',
        ],
      },
      {
        id: 'efap-bordeaux',
        school: 'EFAP',
        degree: 'Marketing et Communication',
        period: '2022 - 2023',
        location: 'Bordeaux',
        accentColor: '#7A2E3A',
        story:
          'Une formation qui m’a permis de renforcer mes bases en marketing et communication, notamment en stratégie de communication, création de contenus et gestion de projets.',
        modules: [
          'Stratégie marketing et communication',
          'Communication digitale',
          'Relations presse et publiques',
          'Création de contenus',
          'Gestion de projet',
        ],
      },
      {
        id: 'cesag-dakar',
        school: 'CESAG',
        degree: 'Licence professionnelle en science de gestion',
        period: '2020 - 2022',
        location: 'Dakar, Sénégal',
        accentColor: '#C88A3B',
        story:
          "Mes premières années d’études en gestion, avec une approche globale de l'entreprise et de son fonctionnement. J’y ai acquis des bases en management, comptabilité, finance et gestion commerciale.",
        modules: [
          'Comptabilité et finance',
          'Management des organisations',
          'Marketing',
          'Gestion commerciale',
          'Gestion des ressources humaines',
        ],
      },
    ],
  },

  testimonials: {
    subtitle:
      '« Tout au long de mon parcours professionnel, j’ai eu la chance de collaborer avec des employeurs et collègues qui ont reconnu mon savoir-faire. »',
    items: [
      {
        id: '1',
        name: 'Manon Lavault',
        role: 'Responsable événementiel et communication',
        content:
          "Awa est un vrai rayon de soleil, volontaire et bonne communicante, elle a de bonnes bases en communication digitale mais aussi un très bon rapport au public ! J'ai eu la chance de l'avoir au sein de mon équipe pendant 1 an et c'était un vrai plaisir ! Foncez !!",
        accentColor: '#B85032',
      },
      {
        id: '2',
        name: 'Stéphanie DELAROCHE',
        role: 'Responsable clientèle chez Oparebrise 33',
        content:
          "Awa ne laisse que de bons souvenirs partout où elle passe, autant humainement que professionnellement.\nAutonome, compétente et efficace, elle trouve ses marques rapidement.\nSon plus : elle amène de la joie, elle rayonne et apporte une très bonne dynamique.\nN’hésitez pas à lui accorder votre confiance, vous ne serez pas déçus !",
        accentColor: '#C88A3B',
      },
      {
        id: '3',
        name: 'Hachouma Chkhim',
        role: "Directrice d'établissement chez Halte33",
        content:
          "J’ai eu le plaisir d’accompagner AWA lors de son stage, puis de poursuivre notre collaboration à travers son engagement bénévole au sein de notre association.\n\nEn tant que chargée de communication, elle a su démontrer de solides compétences rédactionnelles, une grande créativité et une réelle capacité à valoriser les actions de notre structure auprès de différents publics. Son professionnalisme, sa rigueur et sa réactivité ont été particulièrement appréciés.\n\nAu-delà de ses compétences techniques, Awa se distingue par son enthousiasme, son sens de l’écoute et son engagement. Elle s’investit pleinement dans les projets qui lui sont confiés et contribue toujours de manière constructive à la dynamique collective.\n\nJe recommande sa candidature avec confiance et lui souhaite une belle réussite dans sa recherche de CDI. Toute organisation qui l’accueillera pourra compter sur une professionnelle impliquée, compétente et dotée de belles qualités humaines.",
        accentColor: '#5C6847',
      },
      {
        id: '4',
        name: 'Lindsay Bimwala May',
        role: 'Directrice de l’agence Zola Média',
        content:
          "Awa est une femme très solaire, pleine de pep's et surtout très professionnelle. Elle est arrivée à un moment où l'entreprise avait besoin de revenir à la source et où il fallait communiquer en étant en accord avec notre cible et nos valeurs. En très peu de temps, elle a très vite compris l'ADN de l'entreprise et les enjeux. Tout ce qu'elle a proposé et mis en application par la suite a été couronné de succès. Une vraie pépite !",
        accentColor: '#7A2E3A',
      },
      {
        id: '5',
        name: 'Mahmoud EL HAMRI',
        role: 'Directeur de Oparebrise33',
        content:
          "J’ai eu le plaisir d’accueillir Awa en alternance au sein de mon entreprise, Oparebrise 33. Tout au long de son parcours, elle a fait preuve de sérieux, de motivation et d’un excellent sens des responsabilités.\n\nElle s’est rapidement intégrée à l’équipe, a su apprendre efficacement et mener à bien les missions qui lui étaient confiées avec professionnalisme, notamment dans les domaines de la communication, du marketing et du développement commercial. Son implication, sa ponctualité et sa capacité d’adaptation ont été particulièrement appréciées.\n\nAwa est une personne agréable, investie et toujours désireuse de progresser. Je la recommande vivement.",
        accentColor: '#B85032',
      },
      {
        id: '6',
        name: 'Justine LEPORCQ',
        role: 'Responsable communication · M comme Mutuelle',
        content:
          "J'ai eu la chance d'accompagner Awa durant sa dernière année d'études supérieures, au sein de M comme Mutuelle, en tant que tutrice. Ce fut un réel plaisir de la voir évoluer professionnellement au fil des mois.\nAu-delà d'être un vrai rayon de soleil au quotidien, Awa a su être un vrai binôme dans les projets de communication : très à l'écoute, qui sait intégrer les retours avec beaucoup de professionnalisme. Toujours réactive, impliquée et volontaire, c'est une personne sur qui on peut compter, les yeux fermés.\n\nJe lui souhaite bien évidemment tout le meilleur pour la suite de son aventure pro.\nEt si vous me lisez, que vous recherchez une collaboratrice en marketing/communication, n'hésitez pas à échanger avec elle pour en savoir plus. Je suis convaincue qu'elle saura apporter un vrai plus dans votre équipe !",
        accentColor: '#C88A3B',
      },
      {
        id: '7',
        name: 'Anissa ELFITATI',
        role: 'Chargée de prévention',
        content:
          "Awa est une personne toujours partante, enthousiaste et pleinement investie dans son travail. Son attitude positive, sa bonne humeur et son énergie sont de véritables atouts pour l'équipe. C'est une collègue précieuse que chacun apprécie de côtoyer. Ce fut un véritable plaisir de travailler avec elle.",
        accentColor: '#5C6847',
      },
      {
        id: '8',
        name: 'Amélie PERON',
        role: 'Chargée de communication',
        content:
          "J'ai eu la chance de travailler avec Awa cette année et je n'ai qu'une seule chose à dire : c'est la perle rare.\nElle est toujours pleine d'idées, créative, investie et force de proposition. On sent qu'elle aime ce qu'elle fait et ça se ressent.\nAwa est un vrai rayon de soleil : bonne humeur, énergie et beaucoup d'humour sont à prévoir.\nJe suis persuadée qu'elle ira très loin et qu'elle sera un véritable atout pour sa prochaine équipe, comme elle l'a été pour la nôtre.",
        accentColor: '#7A2E3A',
      },
      {
        id: '9',
        name: 'Saïd MAMERI',
        role: 'Data Analyst',
        content:
          "J'ai eu le plaisir de travailler avec Awa et je la recommande sans hésitation. Sérieuse, impliquée et autonome, elle fait preuve d'un grand professionnalisme. Son excellent relationnel lui permet de collaborer efficacement avec les équipes et de relever de nouveaux défis avec enthousiasme.\nJe suis convaincu qu'elle sera un véritable atout pour toutes les personnes qui auront l'opportunité de travailler avec elle. Je lui souhaite beaucoup de réussite dans la suite de son parcours.",
        accentColor: '#B85032',
      },
    ],
  },
};
