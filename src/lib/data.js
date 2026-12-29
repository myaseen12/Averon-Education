/**
 * BZ Education Verified Content & Data
 * Strictly factual data. Placeholders are used for unconfirmed client facts.
 * Demo/sample items during development are explicitly labeled.
 */

export const verifiedServices = [
  {
    id: 'admission-assistance',
    index: '01',
    title: 'Admission Assistance',
    tag: 'Admissions Guidance',
    summary:
      'Help students with admission-related guidance, information and registration inquiries.',
    fullDescription:
      'Our admission assistance service guides prospective students through the complexities of course entry requirements, institutional criteria, and registration procedures. We provide clear, objective advice to help applicants submit complete, well-structured applications on time.',
    included: [
      'Course selection and qualification entry requirements guidance',
      'Application procedure walk-through and registration inquiries',
      'Required document and academic transcript checklist reviews',
      'Key deadlines, enrollment stages, and submission timeline planning',
      'Clarification on university admissions correspondence and inquiries',
    ],
    imageSrc:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Students reviewing academic course information together',
    complianceNote: null,
  },
  {
    id: 'assignment-support',
    index: '02',
    title: 'Assignment Support',
    tag: 'Academic Guidance',
    summary:
      'Academic guidance, tutoring, proofreading, feedback and concept explanation.',
    fullDescription:
      'We assist students in developing strong academic writing and analytical competencies. Our support emphasizes understanding core concepts, organizing cohesive arguments, and meeting institutional referencing criteria while upholding student authorship and academic integrity.',
    included: [
      'Academic guidance and individualized subject tutoring',
      'In-depth concept explanation and principle clarification',
      'Essay, report, and dissertation structural outline review',
      'Academic proofreading for grammar, syntax, flow, and clarity',
      'Referencing and citation framework guidance (standard author-date and numbered conventions)',
      'Constructive feedback to foster independent academic confidence',
    ],
    imageSrc:
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Open academic textbooks, notes, and research materials on study desk',
    complianceNote: null,
  },
  {
    id: 'examination-arrangements',
    index: '03',
    title: 'Examination Arrangements',
    tag: 'Assessment Coordination',
    summary:
      'Examination-related coordination, schedule information and inquiries.',
    fullDescription:
      'We assist learners in managing examination-related logistics, understanding assessment schedules, and coordinating special accommodations where necessary. We ensure candidates have the accurate information needed to approach assessments with composure and readiness.',
    included: [
      'Examination timetable, date confirmation, and schedule information',
      'Guidance on assessment registration formalities and candidate requirements',
      'Coordination and inquiry support for special examination accommodations',
      'Assessment venue rules, permitted materials, and protocol briefing',
      'Structured revision planning and assessment preparation timelines',
    ],
    imageSrc:
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Student preparing thoughtfully for an academic examination',
    complianceNote:
      'Important Notice: BZ Education acts strictly as an advisory, logistical coordination, and candidate guidance facilitator. BZ Education does not possess, represent, or imply official authority to conduct university examinations or award formal academic degrees.',
  },
  {
    id: 'workshops-events',
    index: '04',
    title: 'Workshops and Events',
    tag: 'Interactive Sessions',
    summary:
      'Workshop information, event arrangements and registrations.',
    fullDescription:
      'BZ Education organizes targeted academic workshops, educational briefing sessions, and skills seminars. These events provide interactive environments for students to acquire study skills, gain admissions clarity, and participate in practical academic forums.',
    included: [
      'Comprehensive workshop schedules, syllabus details, and session formats',
      'Online and in-person event registration and participant logistics',
      'University readiness and application essay seminars',
      'Academic research methodology and citation mastery sessions',
      'Interactive Q&A with experienced academic advisers',
    ],
    imageSrc:
      'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Educational workshop session with participants and presentation',
    complianceNote: null,
  },
  {
    id: 'student-support',
    index: '05',
    title: 'Student Support',
    tag: 'Continuous Assistance',
    summary:
      'Student guidance and assistance related to the listed services.',
    fullDescription:
      'Our dedicated student support desk provides consistent, dependable assistance for all educational inquiries. From onboarding to ongoing progress reviews, we offer responsive guidance to resolve challenges and ensure students remain on their chosen pathway.',
    included: [
      'One-on-one student consultation and educational guidance',
      'Cross-service inquiry coordination and progress status updates',
      'Assistance with navigating educational requests and institutional forms',
      'Clarification on study routines, time management, and milestone tracking',
      'Responsive communication via verified online channels and scheduled sessions',
    ],
    imageSrc:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Adviser discussing academic pathway with student in consultation',
    complianceNote: null,
  },
]

export const howItWorksSteps = [
  {
    step: '01',
    title: 'Explore Services',
    description:
      'Browse our educational support offerings to identify the exact academic guidance, admission assistance, or assessment arrangement you need.',
  },
  {
    step: '02',
    title: 'Submit a Request',
    description:
      'Reach out through our online consultation form detailing your academic background, current goals, and required assistance.',
  },
  {
    step: '03',
    title: 'Receive Guidance',
    description:
      'Connect directly with our advisory team to establish a clear, structured educational plan tailored to your specific timeline.',
  },
]

/**
 * Published Workshops
 * Only items with isPublished: true are shown on public pages.
 * Demo content is explicitly flagged during development.
 */
export const publishedWorkshops = [
  {
    id: 'ws-application-fundamentals',
    title: 'University Application & Personal Statement Fundamentals',
    tag: 'Admissions Seminar',
    category: 'Admissions',
    description:
      'A structured workshop covering personal statement structuring, academic tone, and application document organization.',
    fullDetails:
      'This interactive seminar equips students with actionable techniques to articulate their academic motivations clearly. Participants will analyze successful application structures, understand admissions criteria, and learn how to present extracurricular achievements without exaggeration.',
    date: 'Date to be announced',
    time: '2:00 PM – 4:00 PM (GMT)',
    format: 'Online Mode',
    location: 'Interactive Virtual Classroom (Zoom Link upon registration)',
    capacity: '30 Seats',
    status: 'Registration Closed',
    registrationOpen: false,
    agenda: [
      'Understanding University Admissions Criteria and Faculty Benchmarks',
      'Structuring the Personal Statement: Narrative vs. Academic Depth',
      'Common Application Pitfalls and Document Verification',
      'Interactive Q&A Session with Academic Advisers',
    ],
    isPublished: true,
    isDemoContent: true,
  },
  {
    id: 'ws-research-methodology',
    title: 'Academic Research & Citation Methodology',
    tag: 'Academic Skills',
    category: 'Academic Skills',
    description:
      'Practical guidance on secondary literature search, proper academic referencing styles, and essay outlining.',
    fullDetails:
      'Designed for secondary and undergraduate scholars embarking on major essays or extended projects. This session focuses on reliable literature review methodologies, primary source evaluation, and mastering referencing standards to ensure absolute academic integrity.',
    date: '19 December 2026',
    time: '10:00 AM – 12:30 PM (GMT)',
    format: 'Online Mode',
    location: 'Interactive Virtual Classroom (Zoom Link upon registration)',
    capacity: '25 Seats',
    status: 'Open for Registration',
    agenda: [
      'Navigating Peer-Reviewed Databases and Academic Repositories',
      'Referencing Frameworks in Practice: Author-Date and Numbered Standards',
      'Synthesizing Literature and Constructing Coherent Arguments',
      'Practical Proofreading and Revision Techniques',
    ],
    isPublished: true,
    isDemoContent: true,
  },
]

/**
 * Verified Past Workshops
 * Stored only when verified records exist from the client.
 */
export const verifiedPastWorkshops = []

/**
 * Published Announcements
 * Only items with isPublished: true are shown on public pages.
 * Demo content is explicitly flagged during development.
 */
export const publishedAnnouncements = [
  {
    id: 'ann-admissions-open',
    title: 'Advisory Registrations Open for Upcoming Term',
    category: 'Admissions',
    tag: 'Admissions Notice',
    date: '24 November 2026',
    summary:
      'Candidates planning university applications or requiring examination arrangement assistance for the upcoming term may now submit consultation requests.',
    content:
      'BZ Education is pleased to announce that registrations for candidate consultations for the upcoming academic term are now open.\n\nOur advisory desk is currently accepting exploratory requests across all five core service areas:\n• Admission Assistance\n• Assignment Support\n• Examination Arrangements\n• Workshops and Events\n• Student Support\n\nProspective candidates and parents are encouraged to submit inquiries through our online request portal. Early submission ensures sufficient lead time for comprehensive prerequisite mapping and document verification.',
    isPublished: true,
    isDemoContent: true,
  },
  {
    id: 'ann-support-desk-hours',
    title: 'Support Desk Schedule & Consultation Availability',
    category: 'Service Updates',
    tag: 'Service Update',
    date: '18 November 2026',
    summary:
      'Advisory sessions remain available Monday through Friday. Please submit inquiries via the online contact form to secure your consultation slot.',
    content:
      'The BZ Education academic advisory desk operates standard business hours from Monday to Friday (9:00 AM to 5:00 PM).\n\nRemote video consultations and document reviews are scheduled following the submission of an initial service request.\n\nFor deadline-sensitive assignments or examination queries, please include your target submission deadline on the request form so our team can prioritize review accordingly.',
    isPublished: true,
    isDemoContent: true,
  },
  {
    id: 'ann-exam-coordination-notice',
    title: 'Important Examination Arrangements Notice',
    category: 'Academic Notices',
    tag: 'Compliance & Advisory',
    date: '10 November 2026',
    summary:
      'Important guidance for candidates requesting external assessment schedule coordination and accommodation logistics for 2027 examination series.',
    content:
      'Candidates intending to register for upcoming 2027 external examination series are reminded that registration deadlines vary significantly across different qualification bodies.\n\nBZ Education provides independent coordination, timetable advisory, and special accommodations assistance for registered candidates.\n\nImportant Reminder: BZ Education acts as an advisory facilitator and is not an examination board. Official registrations must adhere to the rules established by your respective examination center or university.',
    isPublished: true,
    isDemoContent: true,
  },
]
