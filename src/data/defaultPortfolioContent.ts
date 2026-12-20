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

// ─── Default Content (100% exact match with current portfolio) ──────────────

export const defaultPortfolioContent: PortfolioContent = {
  cvFile: null,
  general: {
    showAnnouncementBar: true,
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
        'J’aborde chaque projet dans sa globalité — stratégie de marque, brand content, digital et événementiel — pour transformer les ambitions en réalisations concrètes.',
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
          label: 'Langues maîtrisées au quotidien',
          barColor: '#7A2E3A',
        },
      ],
      title: 'La communication sous toutes ses formes.',
      leadParagraph:
        'J’aborde chaque projet dans sa globalité. Comprendre les enjeux, définir une stratégie, développer des opportunités, imaginer une expérience et coordonner sa mise en œuvre sont autant d’étapes que j’aime relier pour construire des projets cohérents et porteurs de sens.',
      expandedParagraph:
        'À la croisée de la communication, du marketing, du développement commercial, du digital et de l’événementiel, j’évolue avec une approche transversale qui allie vision stratégique et sens de l’opérationnel. Qu’il s’agisse de valoriser une marque, développer un portefeuille, organiser ou coordonner un événement, j’aime fédérer les idées, créer du lien et transformer les ambitions en réalisations concrètes.',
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
        title: 'SOAWA : Branding, packaging, spray, shooting & site web',
        subtitle: 'soawa.fr · France & Sénégal',
        category: 'Image de marque 360°',
        url: 'https://soawa.fr/',
        displayUrl: 'soawa.fr',
        description:
          'Gestion complète de l’image de marque de A à Z : branding, sachets de commandes, cartes de remerciement, wig tag, flacon spray 100 mL, organisation du shooting photo & vidéo, réseaux sociaux et création du site soawa.fr.',
        image: 'default:soawa-site',
        mobileImage: 'default:soawa-mobile',
        stageBg: 'linear-gradient(135deg, #F5E8E2 0%, #EBD7CE 55%, #DFC5BA 100%)',
        tags: ['Branding', 'Packaging & Spray', 'Cartes & Wig Tag', 'Shooting & Social', 'Site web'],
        challenge:
          'Construire une image de marque complète et cohérente pour SOAWA sur deux marchés (France et Sénégal), de l’identité visuelle et du packaging jusqu’à l’expérience e-commerce et sociale.',
        solution:
          'J’ai pris en charge l’ensemble des éléments graphiques et digitaux : sachets personnalisés « Made for the Beloved in you. », cartes de remerciement & conseils d’entretien, wig tag, étiquette du Wig Care Spray 100 mL, organisation du shooting photo/vidéo, feed Instagram (@__soawa__) et création du site e-commerce soawa.fr.',
        results: [
          'Univers de marque décliné avec cohérence sur les sachets, cartes de remerciement, wig tag et spray',
          'Shooting photo & vidéo éditorial organisé de A à Z',
          'Feed Instagram structuré et communauté engagée (@__soawa__)',
          'Site e-commerce complet mis en ligne sur soawa.fr',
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
            label: 'Carte Merci',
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
            label: 'Campagne',
            caption: 'Visuel éditorial de campagne repris sur la bannière d’accueil du site.',
            type: 'image',
            src: 'default:soawa-shooting-2',
            aspect: 'portrait',
          },
          {
            id: 'bts',
            label: 'Organisation shooting',
            caption: 'Coordination sur le plateau et stylisme lors du shooting.',
            type: 'image',
            src: 'default:soawa-bts',
            aspect: 'landscape',
          },
          {
            id: 'feed',
            label: 'Feed Instagram',
            caption: 'Ligne éditoriale et harmonie visuelle du compte @__soawa__.',
            type: 'image',
            src: 'default:soawa-feed',
            aspect: 'portrait',
          },
          {
            id: 'video',
            label: 'Vidéo BTS',
            caption: 'Coulisses et organisation du shooting SOAWA.',
            type: 'video',
            src: '/videos/soawa-shooting.mp4',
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
          'Création complète de la boutique en ligne « Le luxe d’être soi » : univers éditorial raffiné, collections capsules, parcours Pour Elle / Pour Lui et commande directe.',
        image: 'default:coucou-site',
        mobileImage: 'default:coucou-mobile',
        stageBg: 'linear-gradient(135deg, #F8EFEA 0%, #EFE2DC 60%, #E7D5CD 100%)',
        tags: ['Site Web A à Z', 'E-commerce Mode', 'UX/UI', 'Parcours mobile'],
        challenge:
          'Traduire l’univers élégant « Le luxe d’être soi » de la boutique dans une expérience digitale claire, fluide et adaptée au shopping mobile.',
        solution:
          'Conception et construction complète du site coucou.sn : mise en page éditoriale, page Collections (capsule Burgundy Era), navigation « Pour Elle » / « Pour Lui », panier et commande directe via WhatsApp.',
        results: [
          'Site e-commerce complet en ligne sur coucou.sn',
          'Parcours boutique pensé pour la rapidité sur mobile',
          'Mise en valeur fidèle des collections femme et homme',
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
          'Conception de A à Z du site vitrine BAM : présentation du savoir-faire bois, aluminium et métal, catalogue filtrable par pièce, FAQ et demande de devis.',
        image: 'default:bam-site',
        mobileImage: 'default:bam-mobile',
        stageBg: 'linear-gradient(135deg, #F3ECE1 0%, #E8DDD0 55%, #DDD0BE 100%)',
        tags: ['Site Web A à Z', 'Site Vitrine', 'Catalogue & Devis', 'SEO'],
        challenge:
          'Mettre en valeur le travail sur mesure de BAM auprès des particuliers et professionnels tout en facilitant la prise de contact et les demandes de devis.',
        solution:
          'Création intégrale du site bam.sn : héro immersif dédié au sur-mesure, catalogue filtrable (chambre, cuisine, dressing, portes), rubrique FAQ et appels à l’action directs vers le formulaire de devis et WhatsApp.',
        results: [
          'Site vitrine professionnel livré de A à Z sur bam.sn',
          'Catalogue structuré valorisant chaque métier sur mesure',
          'Parcours de conversion orienté demande de devis',
        ],
      },
      {
        id: 'm-mutuelle-engagement',
        group: 'web',
        isDualScreen: true,
        title: 'M comme Mutuelle — Site Engagement',
        subtitle: 'Maquette UX/UI construite de A à Z',
        category: 'Maquette Web A à Z',
        cardBadgeLabel: 'Maquette UX/UI A à Z',
        cardMetaLabel: '2 écrans',
        displayUrl: 'Site Engagement',
        description:
          'Conception de A à Z de la maquette du site engagement de M comme Mutuelle : 150 ans d’histoire mutualiste, Manifeste, nos engagements, nos agences et notre équipe.',
        image: 'default:m-mutuelle-eng-1',
        mobileImage: 'default:m-mutuelle-eng-2',
        stageBg: 'linear-gradient(135deg, #F2EAF4 0%, #E8DCEB 55%, #DFCFE4 100%)',
        tags: ['Maquette A à Z', 'UX/UI Design', 'Marque Employeur', 'Site Engagement'],
        challenge:
          'Créer une plateforme dédiée à la marque employeur et aux engagements mutualistes de M comme Mutuelle, capable d’incarner ses 150 ans d’histoire et ses valeurs humaines.',
        solution:
          'Architecture complète et conception graphique de la maquette de A à Z : page d’accueil humaine et chaleureuse, chiffres clés (12 agences, 200 000 personnes protégées, 200 collaborateurs), mise en scène visuelle du Manifeste et rubriques dédiées (Notre histoire, Nos engagements, Nos agences, Notre équipe).',
        results: [
          'Maquette complète du site engagement conçue de A à Z en autonomie',
          'Mise en valeur claire de l’identité mutualiste, du Manifeste et de la culture d’équipe',
          'Navigation intuitive vers les 4 piliers (Histoire, Engagements, Agences, Équipe)',
        ],
        mediaGallery: [
          {
            id: 'accueil',
            label: 'Accueil & Histoire',
            caption: 'Héro « Engagés ensemble pour votre santé », 150 ans d’histoire mutualiste et chiffres clés.',
            type: 'image',
            src: 'default:m-mutuelle-eng-1',
            aspect: 'portrait',
          },
          {
            id: 'manifeste',
            label: 'Manifeste & Rubriques',
            caption: 'Section « Notre Manifeste » et grille éditoriale : Notre histoire, Nos engagements, Nos agences et Notre équipe.',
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
          'Une spécialisation de haut niveau axée sur la capacité des marques à devenir leurs propres médias. Ce cursus explore les mécaniques narratives profondes, la psychologie du consommateur et la stratégie de déploiement de contenu multi-plateforme.',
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
          "Approfondissement des stratégies d'influence et de la gestion de communautés. L'accent a été mis sur la sélection stratégique des relais d'opinion et la création de campagnes de communication authentiques et performantes.",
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
