import {
  Calendar,
  CalendarRange,
  Crown,
  Flame,
  Heart,
  Star,
  Tag,
  Ticket,
  Users,
  Wind,
  Zap,
  type LucideIcon,
} from "lucide-react"

export type NavLink = {
  href: string
  label: string
}

export type Course = {
  title: string
  age: string
  description: string
  image: string
  Icon: LucideIcon
}

export type CourseCategory = {
  label: string
  courses: Course[]
}

export type ScheduleDay = {
  day: string
  classes: {
    time: string
    name: string
  }[]
}

export type TeamMember = {
  photo: string
  name: string
  role: string
  bio: string
}

export const brand = {
  name: "Nino & Andra Dance Academy",
  shortName: "Nino & Andra Dance Academy",
  tagline: "Dove la passione per la danza prende vita",
  logo: "",
  phone: "+39 339 468 2143",
  phoneHref: "tel:+393394682143",
  whatsappHref: "https://wa.me/393394682143",
  email: "placeholder",
  emailHref: "mailto:placeholder",
  instagramHref: "https://www.instagram.com/nino.andra_danceacademy/",
  facebookHref: "https://www.facebook.com/Danceacademyninoandra",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Nino%20%26%20Andra%20Dance%20Academy%2C%20Via%20dei%20Sepolcri%2C%2019%2C%2080054%20Gragnano%20NA%2C%20Italy",
  primaryLocation: "Via dei Sepolcri, 19",
  secondaryLocation: "80054 Gragnano NA",
  cityLine: "Italy",
  hours:
    "Monday: 15:00-22:00\n" +
    "Tuesday: 15:00-22:00\n" +
    "Wednesday: 15:00-22:00\n" +
    "Thursday: 15:00-22:00\n" +
    "Friday: 15:00-22:00\n" +
    "Saturday: 12:00-20:00\n" +
    "Sunday: 18:00-21:00",
  copyright: "© 2026 Nino & Andra Dance Academy",
}

export const navLinks: NavLink[] = [
  { href: "#chi-siamo", label: "Chi Siamo" },
  { href: "#corsi", label: "Corsi" },
  { href: "#orari", label: "Orari" },
  { href: "#prezzi", label: "Prezzi" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contatti", label: "Contatti" },
]

export const stats = [
  { number: "7", label: "PROGRAMMI" },
  { number: "DAI 3 ANNI", label: "BAMBINI, RAGAZZI E ADULTI" },
  { number: "PROVA", label: "LEZIONE GRATUITA" },
  { number: "COPPIA E SOLO", label: "PERCORSI DEDICATI" },
]

export const courseCategories: CourseCategory[] = [
  {
    label: "Nino & Andra Dance Academy",
    courses: [
      {
        title: "Pre Danza",
        age: "3-5 anni",
        description: "Un primo percorso nel movimento pensato per sviluppare coordinazione, musicalita e fiducia attraverso il gioco.",
        image: "/sunriseforever-bounce-5277075.jpg",
        Icon: Zap,
      },
      {
        title: "Baby Dance",
        age: "Bambini",
        description: "Lezioni dinamiche per avvicinare i piu piccoli alla danza con ritmo, espressivita e divertimento.",
        image: "/karenbond-ballet-1409894.jpg",
        Icon: Flame,
      },
      {
        title: "Danze Coreografiche",
        age: "Percorso artistico",
        description: "Coreografie curate per rafforzare tecnica, interpretazione e presenza scenica in gruppo.",
        image: "/hdemia/crossfitness.jpg",
        Icon: Wind,
      },
      {
        title: "Duo a Tema",
        age: "Lavoro in coppia",
        description: "Percorsi coreografici costruiti su temi e interpretazioni condivise, con attenzione a musicalita e sincronia.",
        image: "/sunriseforever-bounce-5277075.jpg",
        Icon: Heart,
      },
      {
        title: "Duo Synchro Latin",
        age: "Tecnica e sincronismo",
        description: "Allenamento dedicato alla precisione, all'energia e all'intesa necessarie nelle performance synchro latin.",
        image: "/karenbond-ballet-1409894.jpg",
        Icon: Star,
      },
      {
        title: "Balli di Coppia",
        age: "Per tutte le eta",
        description: "Lezioni pensate per chi vuole vivere la danza in coppia con tecnica, eleganza e coinvolgimento.",
        image: "/hdemia/crossfitness.jpg",
        Icon: Users,
      },
      {
        title: "Social Dance",
        age: "Socialita e movimento",
        description: "Un ambiente accogliente dove ballare, divertirsi e migliorare il proprio stile insieme agli altri.",
        image: "/sunriseforever-bounce-5277075.jpg",
        Icon: Calendar,
      },
    ],
  },
]

export const featuredGalleryPhotos: { src: string; alt: string }[] = [
  { src: "/Promise/nostirmomenti.jpg", alt: "Nino & Andra Dance Academy momento 1" },
  { src: "/Promise/nostirmomenti1.jpg", alt: "Nino & Andra Dance Academy momento 2" },
  { src: "/Promise/nostirmomenti2.jpg", alt: "Nino & Andra Dance Academy momento 3" },
  { src: "/Promise/nostirmomenti3.jpg", alt: "Nino & Andra Dance Academy momento 4" },
]

export const allGalleryPhotos = [
  "/group_outside_.jpg", "/inside_school_children_lesson.jpg", "/male_female_duo.jpg",
  "/outside_event_students.jpg", "/solo_female_air_dance.jpg", "/student_green_dress.jpg",
  "/air_dance_student.jpg", "/collage_children_group.jpg", "/group_male_female_stuends_stage.jpg",
  "/IMG_8356.JPG.webp", "/IMG_8357.JPG.webp", "/IMG_8359.JPG.webp", "/IMG_8360.JPG.webp",
  "/IMG_8363.JPG.webp", "/IMG_8364.JPG.webp", "/IMG_8367.JPG.webp", "/IMG_8368.JPG.webp",
  "/IMG_8369.JPG.webp", "/IMG_8370.JPG.webp", "/IMG_8371.JPG.webp", "/IMG_8373.JPG.webp",
  "/IMG_8377.JPG.webp", "/IMG_8378.JPG.webp", "/IMG_8379.JPG.webp", "/IMG_8380.JPG.webp",
  "/IMG_8382.JPG.webp", "/IMG_8383.JPG.webp", "/IMG_8385.JPG.webp", "/IMG_8387.JPG.webp",
  "/IMG_8390.JPG.webp", "/IMG_8396.JPG.webp", "/IMG_8402.JPG.webp", "/IMG_8413.webp",
  "/additional/saggio-ateneo-agropoli-1.webp", "/additional/saggio-ateneo-agropoli-2.webp",
  "/additional/performance-ateneo-agropoli.webp", "/additional/spettacolo-fine-anno-ateneo-1.webp",
  "/additional/spettacolo-fine-anno-ateneo-3.webp", "/additional/spettacolo-fine-anno-ateneo.webp",
  "/additional/danza-femminile-sedia-agropoli.webp", "/additional/female-perform-sitting-chair.webp",
  "/additional/female-solo.webp", "/additional/females-group-perform.webp",
  "/additional/females-perform-stage.webp", "/additional/females-performs3.webp",
  "/additional/group-performance-4.webp", "/additional/group-performance-all-black.webp",
  "/additional/groupd-perform-1.webp", "/additional/kid-perform-solo.webp",
  "/additional/kid-solo-performance.webp", "/additional/kids-group-performance.webp",
  "/additional/kids-performance.webp", "/additional/kids-performance1.webp",
  "/additional/m-f-performa1.webp", "/additional/male-dancer.webp",
  "/additional/male-fdemale-performance4.webp", "/additional/male-female-ballet-1.webp",
  "/additional/coppia-balletto-ateneo-agropoli.webp",
  "/additional/coppia-balletto-ateneo-agropoli-3.webp",
  "/additional/duo-danza-ateneo-agropoli.webp", "/additional/gruppo-misto-performance-ateneo.webp",
  "/additional/coppia-performance-ateneo-cilento.webp",
  "/additional/coppia-danza-moderna-agropoli.webp",
  "/additional/coppia-danza-moderna-agropoli-1.webp",
  "/additional/coppia-danza-moderna-agropoli-2.webp",
  "/additional/coppia-danza-moderna-agropoli-4.webp",
  "/additional/coppia-performance-palcoscenico-1.webp",
  "/additional/coppia-performance-palcoscenico-2.webp",
  "/additional/coppia-performance-palcoscenico-3.webp",
  "/additional/coppia-danza-ateneo.webp", "/additional/gruppo-misto-danza-ateneo-3.webp",
  "/additional/danzatore-performance-agropoli-2.webp",
  "/additional/danzatore-solo-ateneo-agropoli.webp",
  "/additional/danzatore-solo-palcoscenico-agropoli.webp",
  "/additional/danzatore-solo-palcoscenico-agropoli-1.webp",
  "/additional/duo-misto-performance-ateneo.webp",
  "/additional/uomo-danza-performance-agropoli.webp",
  "/additional/performance-danza-ateneo-agropoli.webp",
  "/additional/due-ragazze-palcoscenico-ateneo.webp",
  "/additional/donna-danza-performance-agropoli-3.webp",
  "/additional/donna-danza-rosso-ateneo-agropoli.webp",
  "/additional/donne-performance-ateneo-agropoli-2.webp",
]

export const salaArmoniaSchedule: ScheduleDay[] = [
  {
    day: "LUNEDI",
    classes: [
      { time: "15:00-16:00", name: "Pre Danza" },
      { time: "16:00-17:00", name: "Baby Dance" },
      { time: "17:00-18:30", name: "Danze Coreografiche" },
      { time: "18:30-20:00", name: "Social Dance" },
      { time: "20:00-22:00", name: "Balli di Coppia" },
    ],
  },
  {
    day: "MARTEDI",
    classes: [
      { time: "15:00-16:00", name: "Pre Danza" },
      { time: "16:00-17:00", name: "Baby Dance" },
      { time: "17:00-18:30", name: "Danze Coreografiche" },
      { time: "18:30-20:00", name: "Duo a Tema" },
      { time: "20:00-22:00", name: "Balli di Coppia" },
    ],
  },
  {
    day: "MERCOLEDI",
    classes: [
      { time: "15:00-16:00", name: "Pre Danza" },
      { time: "16:00-17:00", name: "Baby Dance" },
      { time: "17:00-18:30", name: "Danze Coreografiche" },
      { time: "18:30-20:00", name: "Duo Synchro Latin" },
      { time: "20:00-22:00", name: "Social Dance" },
    ],
  },
  {
    day: "GIOVEDI",
    classes: [
      { time: "15:00-16:00", name: "Pre Danza" },
      { time: "16:00-17:00", name: "Baby Dance" },
      { time: "17:00-18:30", name: "Danze Coreografiche" },
      { time: "18:30-20:00", name: "Duo a Tema" },
      { time: "20:00-22:00", name: "Balli di Coppia" },
    ],
  },
  {
    day: "VENERDI",
    classes: [
      { time: "15:00-16:00", name: "Pre Danza" },
      { time: "16:00-17:00", name: "Baby Dance" },
      { time: "17:00-18:30", name: "Danze Coreografiche" },
      { time: "18:30-20:00", name: "Duo Synchro Latin" },
      { time: "20:00-22:00", name: "Social Dance" },
    ],
  },
  {
    day: "SABATO",
    classes: [
      { time: "12:00-14:00", name: "Danze Coreografiche" },
      { time: "14:00-16:00", name: "Duo a Tema" },
      { time: "16:00-18:00", name: "Duo Synchro Latin" },
      { time: "18:00-20:00", name: "Balli di Coppia" },
    ],
  },
  {
    day: "DOMENICA",
    classes: [{ time: "18:00-21:00", name: "Social Dance" }],
  },
]

export const salaRitmoSchedule = salaArmoniaSchedule

export const scheduleBookingServices = [
  "Lezioni di prova",
  "Percorsi individuali e di coppia",
  "Approfondimenti coreografici",
]

export const scheduleContactInfo = {
  address: "Via dei Sepolcri, 19, 80054 Gragnano NA, Italy",
  phone: "+39 339 468 2143",
}

export const pricingCards = [
  { Icon: Ticket, title: "Lezione Singola", description: "Ideale per provare un corso prima di iscriverti. Nessun impegno, massima flessibilita." },
  { Icon: Calendar, title: "Abbonamento Mensile", description: "La soluzione piu flessibile per chi vuole ballare con regolarita ogni mese." },
  { Icon: CalendarRange, title: "Abbonamento Semestrale", description: "Sei mesi di lezioni con un risparmio rispetto all'abbonamento mensile." },
  { Icon: Crown, title: "Abbonamento Annuale", description: "La scelta di chi vuole dare continuita al proprio percorso artistico. Massimo risparmio." },
]

export const pricingHighlights = [
  { Icon: Tag, title: "Tariffe Differenziate", description: "I costi variano in base al corso scelto e all'eta dell'allievo. Contattaci per ricevere il preventivo personalizzato." },
  { Icon: Users, title: "Sconti Famiglia", description: "Sono previste riduzioni speciali per fratelli, sorelle e nuclei familiari che si iscrivono insieme." },
]
