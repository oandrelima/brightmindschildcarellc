export type Lang = 'en' | 'pt'

export type ProgramKey = 'preschool' | 'afterschool' | 'summer'

export type AppRoute =
  | '/'
  | '/pre-school'
  | '/before-after-school'
  | '/summer-camp'
  | '/our-commitment'
  | '/parent-portal'

export type SummerThemeIcon = 'rocket' | 'palette' | 'flask' | 'leaf' | 'chef' | 'waves'

export interface FinderResult {
  programKey: ProgramKey
  title: string
  ages: string
  hours: string
  tuition: string
  included: string[]
}

export const SITE_CONTENT = {
  en: {
    nav: {
      programs: 'Programs',
      preschool: 'Pre-School Care',
      afterschool: 'Before & After School',
      summer: 'Summer Camps',
      commitment: 'Our Commitment',
      rhythm: 'Daily Rhythm',
      faq: 'FAQ',
      portal: 'Parent Portal',
      tourCta: 'Schedule a Tour',
    },
    hero: {
      tourLink: 'Schedule a Free Tour',
    },
    finder: {
      title: 'Check program availability, schedules & tuition',
      programLabel: 'Program',
      scheduleLabel: 'Schedule',
      checkBtn: 'View Details',
      programs: [
        { value: 'preschool', label: 'Pre-School Care (Ages 2.5 – 5)' },
        { value: 'afterschool', label: 'Before & After School Care (Grades K – 5)' },
        { value: 'summer', label: 'Summer Camps (Ages 4 – 12)' },
      ],
      schedules: {
        preschool: [
          { value: 'full', label: 'Full Day (7:30 AM – 5:30 PM)' },
          { value: 'morning', label: 'Morning (8:00 AM – 1:00 PM)' },
          { value: 'part', label: '3 Days / Week' },
        ],
        afterschool: [
          { value: 'before_after', label: 'Before & After School Care' },
          { value: 'five', label: 'After School Only — 5 Days / Week' },
          { value: 'three', label: 'Flexible 3 Days / Week' },
        ],
        summer: [
          { value: 'full_summer', label: 'Full Summer Camp Pass' },
          { value: 'weekly', label: 'Weekly Camp Sessions' },
          { value: 'half_day', label: 'Half-Day Summer Option' },
        ],
      },
      results: {
        preschool: {
          full: {
            programKey: 'preschool',
            title: 'Little Sparks Pre-School — Full Day',
            ages: 'Ages 2.5 – 5',
            hours: 'Mon–Fri • 7:30 AM – 5:30 PM',
            tuition: 'From $285 / week',
            included: [
              'Safe, structured early learning & play stations',
              'Morning & afternoon snacks included',
            ],
          },
          morning: {
            programKey: 'preschool',
            title: 'Little Sparks Pre-School — Morning',
            ages: 'Ages 2.5 – 5',
            hours: 'Mon–Fri • 8:00 AM – 1:00 PM',
            tuition: 'From $195 / week',
            included: [
              'Circle time, phonics, sensory art & outdoor play',
              'Attentive small-group supervision',
            ],
          },
          part: {
            programKey: 'preschool',
            title: 'Little Sparks Pre-School — 3 Days / Week',
            ages: 'Ages 2.5 – 5',
            hours: 'Mon / Wed / Fri • 7:30 AM – 5:30 PM',
            tuition: 'From $210 / week',
            included: [
              'Consistent routines & positive peer relationships',
              '10% sibling discount available',
            ],
          },
        },
        afterschool: {
          before_after: {
            programKey: 'afterschool',
            title: 'Before & After School Care — On Campus',
            ages: 'Grades K – 5',
            hours: 'Morning Bell & Dismissal – 6:00 PM',
            tuition: 'From $175 / week',
            included: [
              'Located directly on participating school campuses',
              'Caring supervision, structured routines & homework time',
            ],
          },
          five: {
            programKey: 'afterschool',
            title: 'After School Care — 5 Days / Week',
            ages: 'Grades K – 5',
            hours: 'School Dismissal – 6:00 PM',
            tuition: 'From $135 / week',
            included: [
              'Safe on-campus transition, snack & organized routines',
              'Homework support, friendships & active play',
            ],
          },
          three: {
            programKey: 'afterschool',
            title: 'Before & After School — 3 Days / Week',
            ages: 'Grades K – 5',
            hours: 'Flexible School Days',
            tuition: 'From $95 / week',
            included: [
              'Dependable schedule tailored to your family',
              'Safe, welcoming environment & open parent communication',
            ],
          },
        },
        summer: {
          full_summer: {
            programKey: 'summer',
            title: 'Bright Minds Summer Camp — Full Summer',
            ages: 'Ages 4 – 12',
            hours: 'Mon–Fri • 7:30 AM – 5:30 PM',
            tuition: '$225 / week (Full-Summer Rate)',
            included: [
              'Safe, structured & supervised full-day summer care',
              'Age-appropriate games, friends & themed activities',
            ],
          },
          weekly: {
            programKey: 'summer',
            title: 'Bright Minds Summer Camp — Weekly',
            ages: 'Ages 4 – 12',
            hours: 'Mon–Fri • 7:30 AM – 5:30 PM',
            tuition: '$265 / week',
            included: [
              'Dependable childcare during school breaks',
              'Choose the weeks your family needs',
            ],
          },
          half_day: {
            programKey: 'summer',
            title: 'Bright Minds Summer Camp — Half Day',
            ages: 'Ages 4 – 8',
            hours: 'Mon–Fri • 8:30 AM – 1:00 PM',
            tuition: '$165 / week',
            included: [
              'Supervised morning activities & social play',
              'Morning snack included daily',
            ],
          },
        },
      } as Record<ProgramKey, Record<string, FinderResult>>,
      reserveBtn: 'Reserve a Spot',
    },
    programsSection: {
      preschool: {
        headlinePre: 'Joyful Foundations in ',
        headlineMark: 'Pre-School Care',
        description:
          'A warm, safe, and structured early-learning environment where young children build confidence, curiosity, and readiness through guided play.',
        highlights: [
          'Attentive educators & safe, nurturing classrooms',
          'Consistent daily routines that help little learners thrive',
          'Early literacy, sensory discovery & wholesome snacks',
        ],
        cta: 'Explore Pre-School',
      },
      afterschool: {
        headlinePre: 'Before & ',
        headlineMark: 'After School',
        headlinePost: ' Care',
        description:
          'Our Before & After School Care Programs provide children with a safe, welcoming, and supervised environment conveniently located directly on participating school campuses.',
        highlights: [
          'Safe, consistent structure & clear daily expectations',
          'Attentive supervision & positive peer relationships',
          'Open communication that gives parents true peace of mind',
        ],
        cta: 'Explore Before & After School',
      },
      summer: {
        headlinePre: 'Dependable, Engaging ',
        headlineMark: 'Summer Camps',
        headlinePost: '',
        description:
          'Dependable childcare during school breaks — offering a safe, structured, and engaging setting where children spend time with friends and enjoy age-appropriate activities.',
        highlights: [
          'Supervised full-day care throughout summer breaks',
          'Age-appropriate activities, teamwork & lasting friendships',
          'Consistent safety standards & caring camp staff',
        ],
        cta: 'Explore Summer Camps',
        themes: [
          { icon: 'rocket' as SummerThemeIcon, label: 'Space Explorers' },
          { icon: 'palette' as SummerThemeIcon, label: 'Creative Makers' },
          { icon: 'flask' as SummerThemeIcon, label: 'Science Lab' },
          { icon: 'leaf' as SummerThemeIcon, label: 'Nature & Outdoors' },
          { icon: 'chef' as SummerThemeIcon, label: 'Junior Chefs' },
          { icon: 'waves' as SummerThemeIcon, label: 'Team Sports & Play' },
        ],
      },
    },
    commitmentPreview: {
      headlinePre: 'Our ',
      headlineMark: 'Commitment',
      lead: 'We believe parents should feel confident and comfortable knowing their children are in good hands.',
      body: 'Our commitment is to provide dependable childcare built on safety, structure, consistency, and meaningful relationships with the families and school communities we serve.',
      closing:
        'Because every child deserves a safe place to belong, and every parent deserves peace of mind.',
      cta: 'Read Our Full Commitment',
    },
    pages: {
      beforeAfter: {
        titlePre: 'Before & ',
        titleMark: 'After School',
        titlePost: ' Care',
        subtitle: 'A Safe, Structured, and Supportive Place for Every Child.',
        paragraphs: [
          'Our Before & After School Care Programs provide children with a safe, welcoming, and supervised environment conveniently located directly on participating school campuses.',
          'We understand that families need dependable childcare they can trust. Our goal is to provide a consistent, structured environment where children feel comfortable, respected, and supported throughout their time with us.',
          "We believe that quality childcare starts with strong supervision, clear expectations, positive relationships, and a genuine commitment to children's safety and well-being.",
        ],
        expectTitlePre: 'What Families ',
        expectTitleMark: 'Can Expect',
        expectations: [
          {
            title: 'A Safe Environment',
            desc: "Children's safety and well-being are always our highest priorities.",
          },
          {
            title: 'Consistent Structure',
            desc: 'Simple, organized daily routines that provide children with a sense of familiarity, stability, and clear expectations.',
          },
          {
            title: 'Caring Supervision',
            desc: 'Attentive and responsible staff who help maintain a positive and respectful environment.',
          },
          {
            title: 'Positive Relationships',
            desc: 'Encouraging kindness, respect, responsibility, and appropriate interactions among children.',
          },
          {
            title: 'A Welcoming Atmosphere',
            desc: 'A comfortable place where children can relax, interact with friends, and enjoy their time outside regular school hours.',
          },
          {
            title: 'Family Communication',
            desc: 'Building trust with parents through open communication, professionalism, and a commitment to addressing family concerns.',
          },
        ],
      },
      summer: {
        titlePre: 'Bright Minds ',
        titleMark: 'Summer Camps',
        subtitle: 'Dependable, Supervised & Engaging School-Break Care.',
        paragraphs: [
          'We also offer Summer Camp programs, providing families with a dependable childcare option during school breaks.',
          'Our summer programs offer a safe, structured, and engaging environment where children can spend time with friends, participate in age-appropriate activities, and enjoy their summer in a supervised setting.',
        ],
        pillars: [
          {
            title: 'Supervised All Day',
            desc: 'Attentive staff maintain clear safety protocols indoors and outdoors so parents work worry-free.',
          },
          {
            title: 'Structured Daily Flow',
            desc: 'Predictable morning, midday, and afternoon blocks keep campers engaged without overwhelm.',
          },
          {
            title: 'Age-Appropriate Fun',
            desc: 'Hands-on arts, STEM projects, team games, and friendships grouped thoughtfully by age.',
          },
        ],
      },
      preschool: {
        titlePre: 'Little Sparks ',
        titleMark: 'Pre-School',
        subtitle: 'Safe, Nurturing Early Learning for Ages 2.5 to 5.',
        paragraphs: [
          'Our Pre-School program gives young learners a warm, structured, and joyful start in sunlit classrooms designed around curiosity and care.',
          'With attentive supervision, gentle daily routines, and hands-on discovery stations, children build early literacy, social skills, and confidence at a comfortable pace.',
        ],
        pillars: [
          {
            title: 'Warm Supervision',
            desc: 'Small 1:8 ratios with caring, CPR-certified early childhood educators.',
          },
          {
            title: 'Gentle Structure',
            desc: 'Predictable circle time, play discovery, meals, cozy rest, and outdoor play.',
          },
          {
            title: 'Kindergarten Readiness',
            desc: 'Language, motor skills, kindness, and independence built naturally through play.',
          },
        ],
      },
      commitment: {
        titlePre: 'Our ',
        titleMark: 'Commitment',
        subtitle: 'Safety, Structure, Consistency & Meaningful Relationships.',
        paragraphs: [
          'We believe parents should feel confident and comfortable knowing their children are in good hands.',
          'Our commitment is to provide dependable childcare built on safety, structure, consistency, and meaningful relationships with the families and school communities we serve.',
        ],
        highlightQuote:
          'Because every child deserves a safe place to belong, and every parent deserves peace of mind.',
        values: [
          {
            title: 'Safety Above All',
            desc: 'Rigorous supervision, secure check-in/out procedures, and staff trained to put children’s well-being first.',
          },
          {
            title: 'Clear Structure & Stability',
            desc: 'Organized daily routines and clear expectations so every child feels secure and confident.',
          },
          {
            title: 'School Campus Partnerships',
            desc: 'Convenient on-campus Before & After School care working hand-in-hand with local school communities.',
          },
          {
            title: 'Open Family Communication',
            desc: 'Responsive, respectful communication with parents every single day.',
          },
        ],
      },
    },
    rhythm: {
      headlinePre: 'A Day at ',
      headlineMark: 'Bright Minds',
      subtitle: 'Simple, organized daily routines that give children familiarity and stability.',
      tabs: [
        { key: 'preschool' as ProgramKey, label: 'Pre-School' },
        { key: 'afterschool' as ProgramKey, label: 'Before & After' },
        { key: 'summer' as ProgramKey, label: 'Summer Camp' },
      ],
      schedules: {
        preschool: [
          { time: '7:30 – 9:00 AM', title: 'Warm Welcome & Stations', desc: 'Gentle arrival with blocks and cozy books.' },
          { time: '9:00 – 11:30 AM', title: 'Circle Time, Discovery & Outdoor Play', desc: 'Songs, early literacy, snack, and sunny playground time.' },
          { time: '12:00 – 2:30 PM', title: 'Lunch & Cozy Rest', desc: 'Shared lunch followed by quiet rest.' },
          { time: '2:30 – 5:30 PM', title: 'Creative Play & Pickup', desc: 'Afternoon snack, art activities, and family communication.' },
        ],
        afterschool: [
          { time: 'Morning Bell', title: 'Before-School Care', desc: 'Calm, supervised on-campus arrival and morning activities before class.' },
          { time: 'Dismissal – 3:30 PM', title: 'Safe Check-In & Snack', desc: 'Organized attendance directly on campus, snack, and group check-in.' },
          { time: '3:30 – 4:45 PM', title: 'Homework & Structured Activities', desc: 'Dedicated homework time alongside supervised active play.' },
          { time: '4:45 – 6:00 PM', title: 'Clubs, Friends & Smooth Pickup', desc: 'Positive peer games, creative stations, and verified parent pickup.' },
        ],
        summer: [
          { time: '7:30 – 9:00 AM', title: 'Supervised Arrival & Welcome', desc: 'Friendly check-in and calm morning group games.' },
          { time: '9:00 – 11:30 AM', title: 'Age-Appropriate Morning Activities', desc: 'Themed hands-on projects, crafts, and team challenges.' },
          { time: '11:30 – 1:00 PM', title: 'Lunch & Relaxed Social Time', desc: 'Supervised lunch, hydration, and quiet recharge.' },
          { time: '1:00 – 5:30 PM', title: 'Outdoor Play, Games & Pickup', desc: 'Group sports, creative workshops, afternoon snack, and pickup.' },
        ],
      },
      pillars: [
        { title: 'Safety First', desc: 'Attentive supervision at every moment.' },
        { title: 'Clear Structure', desc: 'Organized routines children can count on.' },
        { title: 'Kind Relationships', desc: 'Respectful, positive peer interactions.' },
        { title: 'Parent Trust', desc: 'Open, responsive family communication.' },
      ],
    },
    resources: {
      headlinePre: 'Family ',
      headlineMark: 'Resources',
      cards: [
        {
          title: 'On-Campus Care',
          desc: 'Before & After School care conveniently located at participating schools.',
          action: 'Learn More',
        },
        {
          title: 'Safety & Supervision',
          desc: 'Verified pickup procedures and attentive, responsible staff.',
          action: 'Our Commitment',
        },
        {
          title: 'Flexible Schedules',
          desc: 'Full-time, part-time, school-year, and Summer Camp options.',
          action: 'Check Schedules',
        },
        {
          title: 'Parent Portal',
          desc: 'Access daily updates, attendance, messaging & billing on brightwheel.',
          action: 'Open Portal',
        },
      ],
    },
    testimonials: {
      headlinePre: 'Trusted by ',
      headlineMark: 'Families',
      items: [
        {
          quote:
            'Knowing my son goes straight to Bright Minds right on his school campus gives me complete peace of mind every workday.',
          author: 'David & Sarah M.',
          role: 'Before & After School Parents',
        },
        {
          quote:
            'The staff is attentive, respectful, and truly consistent. My daughter feels safe, welcome, and excited to see her friends.',
          author: 'Camila R.',
          role: 'Pre-School Parent',
        },
        {
          quote:
            'Summer Camp solved our school-break childcare stress completely — structured, supervised, and full of joyful activities.',
          author: 'Juliana T.',
          role: 'Summer Camp Parent',
        },
      ],
    },
    faq: {
      headline: 'Frequently Asked Questions',
      items: [
        {
          q: 'Where do Before & After School programs take place?',
          a: 'Our Before & After School Care Programs are conveniently located directly on participating school campuses, giving children a safe, seamless transition before and after the school day.',
        },
        {
          q: 'What can families expect from Bright Minds each day?',
          a: 'Families can count on a safe environment, consistent daily structure, caring supervision, positive peer relationships, a welcoming atmosphere, and open communication with parents.',
        },
        {
          q: 'Do you offer care during summer and school breaks?',
          a: 'Yes! Our Summer Camp programs provide families with a dependable, structured, and supervised childcare option during school breaks filled with age-appropriate activities.',
        },
        {
          q: 'How do I enroll my child or contact Bright Minds?',
          a: 'Use the Parent Portal button to sign in through brightwheel, or click Schedule a Tour to speak directly with our team.',
        },
      ],
    },
    ctaBanner: {
      headline: 'Every child deserves a safe place to belong.',
      subtitle: 'And every parent deserves peace of mind.',
      primaryCta: 'Schedule a Tour',
      secondaryCta: 'Register Your Child',
    },
    footer: {
      tagline:
        'Dependable childcare built on safety, structure, consistency, and meaningful relationships with families and school communities.',
      programsTitle: 'Programs',
      companyTitle: 'About & Families',
      newsletterTitle: 'Stay Connected',
      newsletterDesc: 'Program updates & Summer Camp registration alerts.',
      newsletterPlaceholder: 'Your email address',
      newsletterBtn: 'Subscribe',
      newsletterSuccess: 'Thanks! You’re subscribed.',
      address: 'Mon–Fri • 7:00 AM – 6:00 PM',
      phone: '(555) 234-8910',
      email: 'hello@brightmindschildcare.com',
      rights: '© 2026 Bright Minds Childcare LLC. All rights reserved.',
      privacy: 'Privacy',
      terms: 'Parent Handbook',
      accessibility: 'Our Commitment',
    },
    modals: {
      tourTitle: 'Schedule a Visit or Inquiry',
      tourSubtitle: 'Tell us about your family and our team will reply within 1 business day.',
      parentName: 'Parent / Guardian Name',
      email: 'Email Address',
      phone: 'Phone Number',
      childAge: 'Child’s Age / Grade',
      program: 'Program of Interest',
      tourDate: 'Preferred Date',
      notes: 'School Campus or Questions (Optional)',
      submit: 'Send Request',
      successTitle: 'Thank You for Reaching Out!',
      successDesc: 'Your inquiry has been received. Our team will contact you shortly.',
      close: 'Done',
    },
  },
  pt: {
    nav: {
      programs: 'Programas',
      preschool: 'Pre-School Care',
      afterschool: 'Before & After School',
      summer: 'Summer Camps',
      commitment: 'Nosso Compromisso',
      rhythm: 'Rotina',
      faq: 'Dúvidas',
      portal: 'Parent Portal',
      tourCta: 'Agendar Visita',
    },
    hero: {
      tourLink: 'Agendar Visita Gratuita',
    },
    finder: {
      title: 'Consulte vagas, horários e valores',
      programLabel: 'Programa',
      scheduleLabel: 'Horário',
      checkBtn: 'Ver Detalhes',
      programs: [
        { value: 'preschool', label: 'Pre-School Care (2,5 a 5 anos)' },
        { value: 'afterschool', label: 'Before & After School (Grades K – 5)' },
        { value: 'summer', label: 'Summer Camps (4 a 12 anos)' },
      ],
      schedules: {
        preschool: [
          { value: 'full', label: 'Integral (7:30 AM – 5:30 PM)' },
          { value: 'morning', label: 'Manhã (8:00 AM – 1:00 PM)' },
          { value: 'part', label: '3 Dias / Semana' },
        ],
        afterschool: [
          { value: 'before_after', label: 'Before & After School Completo' },
          { value: 'five', label: 'After School — 5 Dias / Semana' },
          { value: 'three', label: 'Flexível — 3 Dias / Semana' },
        ],
        summer: [
          { value: 'full_summer', label: 'Passe Completo de Verão' },
          { value: 'weekly', label: 'Semanas Avulsas' },
          { value: 'half_day', label: 'Meio Período' },
        ],
      },
      results: {
        preschool: {
          full: {
            programKey: 'preschool',
            title: 'Little Sparks Pre-School — Integral',
            ages: '2,5 a 5 anos',
            hours: 'Seg–Sex • 7:30 AM – 5:30 PM',
            tuition: 'A partir de $285 / semana',
            included: [
              'Ambiente seguro, estruturado e acolhedor',
              'Lanches da manhã e tarde inclusos',
            ],
          },
          morning: {
            programKey: 'preschool',
            title: 'Little Sparks Pre-School — Manhã',
            ages: '2,5 a 5 anos',
            hours: 'Seg–Sex • 8:00 AM – 1:00 PM',
            tuition: 'A partir de $195 / semana',
            included: [
              'Rodinha, fonética, arte sensorial e parquinho',
              'Supervisão atenta em turmas reduzidas',
            ],
          },
          part: {
            programKey: 'preschool',
            title: 'Little Sparks Pre-School — 3 Dias',
            ages: '2,5 a 5 anos',
            hours: 'Seg / Qua / Sex • 7:30 AM – 5:30 PM',
            tuition: 'A partir de $210 / semana',
            included: [
              'Rotinas consistentes e socialização positiva',
              '10% de desconto para irmãos',
            ],
          },
        },
        afterschool: {
          before_after: {
            programKey: 'afterschool',
            title: 'Before & After School — Na Escola',
            ages: 'Grades K – 5',
            hours: 'Antes da Aula & Saída – 6:00 PM',
            tuition: 'A partir de $175 / semana',
            included: [
              'Localizado diretamente nas escolas participantes',
              'Supervisão dedicada, rotina organizada e apoio escolar',
            ],
          },
          five: {
            programKey: 'afterschool',
            title: 'After School Care — 5 Dias / Semana',
            ages: 'Grades K – 5',
            hours: 'Saída Escolar – 6:00 PM',
            tuition: 'A partir de $135 / semana',
            included: [
              'Transição segura no campus, lanche e rotina clara',
              'Apoio nas tarefas, amizades e recreação supervisionada',
            ],
          },
          three: {
            programKey: 'afterschool',
            title: 'Before & After School — 3 Dias',
            ages: 'Grades K – 5',
            hours: 'Dias Escolares Flexíveis',
            tuition: 'A partir de $95 / semana',
            included: [
              'Cuidado confiável adaptado à rotina da família',
              'Ambiente acolhedor e comunicação aberta com os pais',
            ],
          },
        },
        summer: {
          full_summer: {
            programKey: 'summer',
            title: 'Bright Minds Summer Camp — Verão Completo',
            ages: '4 a 12 anos',
            hours: 'Seg–Sex • 7:30 AM – 5:30 PM',
            tuition: '$225 / semana',
            included: [
              'Cuidado integral seguro, estruturado e supervisionado',
              'Atividades adequadas por idade e convivência com amigos',
            ],
          },
          weekly: {
            programKey: 'summer',
            title: 'Bright Minds Summer Camp — Semanal',
            ages: '4 a 12 anos',
            hours: 'Seg–Sex • 7:30 AM – 5:30 PM',
            tuition: '$265 / semana',
            included: [
              'Opção confiável durante as férias escolares',
              'Escolha as semanas necessárias para sua família',
            ],
          },
          half_day: {
            programKey: 'summer',
            title: 'Bright Minds Summer Camp — Meio Período',
            ages: '4 a 8 anos',
            hours: 'Seg–Sex • 8:30 AM – 1:00 PM',
            tuition: '$165 / semana',
            included: [
              'Manhãs supervisionadas com atividades e amizades',
              'Lanche saudável incluso',
            ],
          },
        },
      } as Record<ProgramKey, Record<string, FinderResult>>,
      reserveBtn: 'Reservar Vaga',
    },
    programsSection: {
      preschool: {
        headlinePre: 'Bases Seguras no ',
        headlineMark: 'Pre-School Care',
        description:
          'Um ambiente acolhedor, seguro e estruturado onde os pequenos desenvolvem confiança, curiosidade e autonomia por meio do aprendizado guiado.',
        highlights: [
          'Educadores atentos e salas seguras e acolhedoras',
          'Rotinas diárias consistentes que trazem estabilidade',
          'Linguagem inicial, descoberta sensorial e lanches inclusos',
        ],
        cta: 'Conhecer o Pre-School',
      },
      afterschool: {
        headlinePre: 'Before & ',
        headlineMark: 'After School',
        headlinePost: ' Care',
        description:
          'Nossos programas de Before & After School oferecem às crianças um ambiente seguro, acolhedor e supervisionado, localizado diretamente nos campi das escolas participantes.',
        highlights: [
          'Estrutura consistente, segurança e expectativas claras',
          'Supervisão responsável e relações positivas entre colegas',
          'Comunicação aberta que traz tranquilidade real aos pais',
        ],
        cta: 'Conhecer Before & After School',
      },
      summer: {
        headlinePre: 'Férias Seguras no ',
        headlineMark: 'Summer Camp',
        headlinePost: '',
        description:
          'Uma opção confiável de childcare durante as férias escolares — oferecendo um ambiente seguro, estruturado e envolvente com amigos e atividades adequadas à idade.',
        highlights: [
          'Cuidado supervisionado durante todo o recesso de verão',
          'Atividades por faixa etária, convivência e novas amizades',
          'Padrões rigorosos de segurança e equipe dedicada',
        ],
        cta: 'Conhecer o Summer Camp',
        themes: [
          { icon: 'rocket' as SummerThemeIcon, label: 'Espaço' },
          { icon: 'palette' as SummerThemeIcon, label: 'Artes & Criação' },
          { icon: 'flask' as SummerThemeIcon, label: 'Ciências' },
          { icon: 'leaf' as SummerThemeIcon, label: 'Natureza' },
          { icon: 'chef' as SummerThemeIcon, label: 'Mini Chefs' },
          { icon: 'waves' as SummerThemeIcon, label: 'Esportes & Jogos' },
        ],
      },
    },
    commitmentPreview: {
      headlinePre: 'Nosso ',
      headlineMark: 'Compromisso',
      lead: 'Acreditamos que os pais devem sentir confiança e tranquilidade sabendo que seus filhos estão em boas mãos.',
      body: 'Nosso compromisso é oferecer um cuidado infantil confiável, construído sobre segurança, estrutura, consistência e relacionamentos significativos com as famílias e comunidades escolares.',
      closing:
        'Porque toda criança merece um lugar seguro ao qual pertencer, e todo pai merece paz de espírito.',
      cta: 'Ler Nosso Compromisso Completo',
    },
    pages: {
      beforeAfter: {
        titlePre: 'Before & ',
        titleMark: 'After School',
        titlePost: ' Care',
        subtitle: 'Um Lugar Seguro, Estruturado e Acolhedor para Cada Criança.',
        paragraphs: [
          'Nossos programas de Before & After School Care oferecem às crianças um ambiente seguro, acolhedor e supervisionado, convenientemente localizado diretamente nos campi das escolas participantes.',
          'Entendemos que as famílias precisam de um cuidado infantil confiável. Nosso objetivo é proporcionar um ambiente consistente e estruturado onde as crianças se sintam confortáveis, respeitadas e apoiadas durante todo o tempo conosco.',
          'Acreditamos que um childcare de qualidade começa com supervisão forte, expectativas claras, relacionamentos positivos e um compromisso genuíno com a segurança e o bem-estar infantil.',
        ],
        expectTitlePre: 'O Que as Famílias ',
        expectTitleMark: 'Podem Esperar',
        expectations: [
          {
            title: 'Ambiente Seguro',
            desc: 'A segurança e o bem-estar das crianças são sempre nossas maiores prioridades.',
          },
          {
            title: 'Estrutura Consistente',
            desc: 'Rotinas diárias simples e organizadas que oferecem familiaridade, estabilidade e expectativas claras.',
          },
          {
            title: 'Supervisão Dedicada',
            desc: 'Equipe atenta e responsável que mantém um ambiente positivo e respeitoso.',
          },
          {
            title: 'Relacionamentos Positivos',
            desc: 'Incentivo à gentileza, respeito, responsabilidade e interações saudáveis entre as crianças.',
          },
          {
            title: 'Atmosfera Acolhedora',
            desc: 'Um espaço confortável para relaxar, conversar com amigos e aproveitar o tempo fora do horário de aula.',
          },
          {
            title: 'Comunicação com a Família',
            desc: 'Confiança construída com diálogo aberto, profissionalismo e atenção às necessidades dos pais.',
          },
        ],
      },
      summer: {
        titlePre: 'Bright Minds ',
        titleMark: 'Summer Camps',
        subtitle: 'Cuidado Confiável, Estruturado e Supervisionado nas Férias.',
        paragraphs: [
          'Também oferecemos programas de Summer Camp, proporcionando às famílias uma opção confiável de cuidado infantil durante os períodos de recesso escolar.',
          'Nossos programas de verão oferecem um ambiente seguro, estruturado e envolvente onde as crianças convivem com amigos, participam de atividades adequadas para sua idade e aproveitam o verão sob supervisão dedicada.',
        ],
        pillars: [
          {
            title: 'Supervisão Integral',
            desc: 'Equipe atenta e protocolos claros de segurança em todas as atividades internas e externas.',
          },
          {
            title: 'Rotina Estruturada',
            desc: 'Blocos organizados de manhã e tarde que trazem estabilidade e diversão equilibrada.',
          },
          {
            title: 'Atividades por Idade',
            desc: 'Artes, ciência, jogos em grupo e convivência planejados para cada faixa etária.',
          },
        ],
      },
      preschool: {
        titlePre: 'Little Sparks ',
        titleMark: 'Pre-School',
        subtitle: 'Aprendizado Infantil Seguro e Acolhedor (2,5 a 5 anos).',
        paragraphs: [
          'Nosso programa de Pre-School oferece às crianças pequenas um começo acolhedor, estruturado e alegre em salas iluminadas planejadas para estimular curiosidade e cuidado.',
          'Com supervisão próxima, rotinas gentis e estações práticas, cada criança desenvolve linguagem, convivência e autonomia no seu ritmo.',
        ],
        pillars: [
          {
            title: 'Supervisão Próxima',
            desc: 'Turmas reduzidas (1:8) com educadores infantis certificados.',
          },
          {
            title: 'Rotina Acolhedora',
            desc: 'Rodinha, descoberta guiada, refeições, descanso e brincadeiras ao ar livre.',
          },
          {
            title: 'Preparação Escolar',
            desc: 'Linguagem, coordenação, gentileza e autonomia desenvolvidas com naturalidade.',
          },
        ],
      },
      commitment: {
        titlePre: 'Nosso ',
        titleMark: 'Compromisso',
        subtitle: 'Segurança, Estrutura, Consistência e Relacionamentos Reais.',
        paragraphs: [
          'Acreditamos que os pais devem se sentir confiantes e tranquilos sabendo que seus filhos estão em boas mãos.',
          'Nosso compromisso é oferecer um cuidado infantil confiável, construído sobre segurança, estrutura, consistência e relacionamentos significativos com as famílias e comunidades escolares que atendemos.',
        ],
        highlightQuote:
          'Porque toda criança merece um lugar seguro ao qual pertencer, e todo pai merece paz de espírito.',
        values: [
          {
            title: 'Segurança Acima de Tudo',
            desc: 'Supervisão rigorosa, controle seguro de entrada/saída e foco absoluto no bem-estar infantil.',
          },
          {
            title: 'Estrutura & Estabilidade',
            desc: 'Rotinas organizadas e expectativas claras para que toda criança se sinta segura.',
          },
          {
            title: 'Parceria com Escolas',
            desc: 'Atendimento direto nos campi escolares participantes, facilitando a rotina das famílias.',
          },
          {
            title: 'Diálogo com os Pais',
            desc: 'Comunicação aberta, respeitosa e profissional todos os dias.',
          },
        ],
      },
    },
    rhythm: {
      headlinePre: 'Um Dia na ',
      headlineMark: 'Bright Minds',
      subtitle: 'Rotinas simples e organizadas que trazem familiaridade e estabilidade.',
      tabs: [
        { key: 'preschool' as ProgramKey, label: 'Pre-School' },
        { key: 'afterschool' as ProgramKey, label: 'Before & After' },
        { key: 'summer' as ProgramKey, label: 'Summer Camp' },
      ],
      schedules: {
        preschool: [
          { time: '7:30 – 9:00 AM', title: 'Boas-Vindas & Estações', desc: 'Chegada acolhedora com blocos e leitura.' },
          { time: '9:00 – 11:30 AM', title: 'Rodinha, Descoberta & Parquinho', desc: 'Música, linguagem, lanche e sol ao ar livre.' },
          { time: '12:00 – 2:30 PM', title: 'Almoço & Descanso', desc: 'Refeição em grupo seguida de repouso tranquilo.' },
          { time: '2:30 – 5:30 PM', title: 'Ateliê & Saída Segura', desc: 'Lanche da tarde, artes e diálogo com os pais.' },
        ],
        afterschool: [
          { time: 'Antes da Aula', title: 'Before-School no Campus', desc: 'Recepção supervisionada e manhã tranquila na própria escola.' },
          { time: 'Saída – 3:30 PM', title: 'Check-In Seguro & Lanche', desc: 'Chamada organizada no campus, lanche e acolhimento.' },
          { time: '3:30 – 4:45 PM', title: 'Tarefas & Rotina Estruturada', desc: 'Apoio nas lições escolares e recreação orientada.' },
          { time: '4:45 – 6:00 PM', title: 'Convivência & Saída', desc: 'Jogos cooperativos, oficinas e retirada segura pelos pais.' },
        ],
        summer: [
          { time: '7:30 – 9:00 AM', title: 'Chegada Supervisionada', desc: 'Recepção acolhedora e jogos matinais de integração.' },
          { time: '9:00 – 11:30 AM', title: 'Atividades por Idade', desc: 'Oficinas temáticas, artes e desafios em equipe.' },
          { time: '11:30 – 1:00 PM', title: 'Almoço & Convivência', desc: 'Almoço supervisionado, hidratação e descanso leve.' },
          { time: '1:00 – 5:30 PM', title: 'Recreação, Jogos & Saída', desc: 'Esportes em grupo, lanche da tarde e saída tranquila.' },
        ],
      },
      pillars: [
        { title: 'Segurança', desc: 'Supervisão atenta em todos os momentos.' },
        { title: 'Estrutura', desc: 'Rotinas organizadas e previsíveis.' },
        { title: 'Respeito', desc: 'Relações positivas e acolhedoras.' },
        { title: 'Confiança', desc: 'Comunicação aberta com a família.' },
      ],
    },
    resources: {
      headlinePre: 'Recursos para ',
      headlineMark: 'Famílias',
      cards: [
        {
          title: 'Direto na Escola',
          desc: 'Before & After School realizado nos campi das escolas participantes.',
          action: 'Saiba Mais',
        },
        {
          title: 'Supervisão & Segurança',
          desc: 'Retirada verificada e equipe responsável e dedicada.',
          action: 'Nosso Compromisso',
        },
        {
          title: 'Rotinas Flexíveis',
          desc: 'Opções no ano letivo, meio período e Summer Camps nas férias.',
          action: 'Ver Horários',
        },
        {
          title: 'Parent Portal',
          desc: 'Acompanhe atualizações diárias, presença, mensagens e cobranças no brightwheel.',
          action: 'Abrir Portal',
        },
      ],
    },
    testimonials: {
      headlinePre: 'Confiança das ',
      headlineMark: 'Famílias',
      items: [
        {
          quote:
            'Saber que meu filho vai direto para a Bright Minds dentro do próprio campus da escola me dá total paz de espírito.',
          author: 'David & Sarah M.',
          role: 'Pais do Before & After School',
        },
        {
          quote:
            'A equipe é atenta, respeitosa e muito consistente. Minha filha se sente segura, acolhida e feliz todos os dias.',
          author: 'Camila R.',
          role: 'Mãe do Pre-School',
        },
        {
          quote:
            'O Summer Camp resolveu nossas férias escolares com segurança, rotina estruturada e atividades que as crianças amam.',
          author: 'Juliana T.',
          role: 'Mãe do Summer Camp',
        },
      ],
    },
    faq: {
      headline: 'Perguntas Frequentes',
      items: [
        {
          q: 'Onde funcionam os programas de Before & After School?',
          a: 'Nossos programas de Before & After School funcionam diretamente nos campi das escolas participantes, oferecendo segurança e praticidade para as crianças e famílias.',
        },
        {
          q: 'O que as famílias podem esperar no dia a dia?',
          a: 'Ambiente seguro, estrutura consistente, supervisão dedicada, relacionamentos positivos entre as crianças, atmosfera acolhedora e comunicação aberta com os pais.',
        },
        {
          q: 'Vocês oferecem atendimento nas férias de verão?',
          a: 'Sim! Nossos programas de Summer Camp oferecem uma opção confiável, estruturada e supervisionada durante o recesso escolar, com atividades adequadas por idade.',
        },
        {
          q: 'Como faço a inscrição ou falo com a equipe?',
          a: 'Clique em Parent Portal para acessar pelo brightwheel, ou clique em Agendar Visita para conversar diretamente conosco.',
        },
      ],
    },
    ctaBanner: {
      headline: 'Toda criança merece um lugar seguro para pertencer.',
      subtitle: 'E todo pai merece paz de espírito.',
      primaryCta: 'Agendar Visita',
      secondaryCta: 'Register Your Child',
    },
    footer: {
      tagline:
        'Childcare confiável construído sobre segurança, estrutura, consistência e parceria verdadeira com famílias e escolas.',
      programsTitle: 'Programas',
      companyTitle: 'Institucional',
      newsletterTitle: 'Fique Conectado',
      newsletterDesc: 'Avisos de matrículas e abertura do Summer Camp.',
      newsletterPlaceholder: 'Seu e-mail',
      newsletterBtn: 'Inscrever',
      newsletterSuccess: 'Obrigado! Inscrição confirmada.',
      address: 'Seg–Sex • 7:00 AM – 6:00 PM',
      phone: '(555) 234-8910',
      email: 'hello@brightmindschildcare.com',
      rights: '© 2026 Bright Minds Childcare LLC. Todos os direitos reservados.',
      privacy: 'Privacidade',
      terms: 'Manual dos Pais',
      accessibility: 'Nosso Compromisso',
    },
    modals: {
      tourTitle: 'Agendar Visita ou Contato',
      tourSubtitle: 'Conte um pouco sobre sua família e responderemos em até 1 dia útil.',
      parentName: 'Nome do Responsável',
      email: 'E-mail',
      phone: 'Telefone',
      childAge: 'Idade / Série da Criança',
      program: 'Programa de Interesse',
      tourDate: 'Data Preferida',
      notes: 'Escola ou Dúvidas (Opcional)',
      submit: 'Enviar Solicitação',
      successTitle: 'Recebemos Seu Contato!',
      successDesc: 'Obrigado! Nossa equipe entrará em contato em breve.',
      close: 'Concluir',
    },
  },
}
