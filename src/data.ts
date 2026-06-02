import { DayTask, MockQuestion, Phrase } from './types';

export const YOUTUBE_CHANNELS = [
  {
    name: "ஆசான் English (Asan English)",
    description: "Simplest Tamil-to-English grammar lessons and sentence builder rules.",
    url: "https://www.youtube.com/@asanenglish",
    tag: "Tamil Medium Special"
  },
  {
    name: "English Pesalaam (இங்கிலீஷ் பேசலாம்)",
    description: "Daily life conversational sentences explained clearly in Tamil.",
    url: "https://www.youtube.com/@englishpesalaam",
    tag: "Conversation Starter"
  },
  {
    name: "CareerVidz by Richard McMunn",
    description: "Gold standard training for IT, HR, and behavioral interview questions.",
    url: "https://www.youtube.com/@career-vidz",
    tag: "Interview Prep"
  },
  {
    name: "BBC Learning English",
    description: "Aesthetic 6-minute English topics, perfect for advanced shadowing drills.",
    url: "https://www.youtube.com/c/bbclearningenglish",
    tag: "Shadowing Material"
  },
  {
    name: "English with Lucy",
    description: "Elegant pronunciation training to speak with maximum phonetic clarity.",
    url: "https://www.youtube.com/c/EnglishwithLucy",
    tag: "Pronunciation"
  },
  {
    name: "Speak English With Vanessa",
    description: "Excellent conversational video sequences showing natural responses.",
    url: "https://www.youtube.com/@SpeakEnglishWithVanessa",
    tag: "Natural Flow"
  }
];

export const PHRASE_BOOK: Phrase[] = [
  {
    english: "Could we jump on a quick call to align on this?",
    tamilMeaning: "இதைப்பற்றி பேசி தெளிவுபெற ஒரு நிமிடம் பேசலாமா?",
    usageContext: "Perfect for messaging on Slack or MS Teams dynamically."
  },
  {
    english: "From a UI/UX standpoint, our goal is to minimize user friction.",
    tamilMeaning: "UI/UX பார்வையில், பயனரின் சிரமங்களைக் குறைப்பதே நமது நோக்கம்.",
    usageContext: "Use this during design critiques or product reviews."
  },
  {
    english: "I will dive into the cloud architecture deployment tomorrow morning.",
    tamilMeaning: "நாளை காலை நான் கிளவுட் கட்டமைப்புப் பணிகளைத் தொடங்குவேன்.",
    usageContext: "Daily standup meeting update."
  },
  {
    english: "That makes perfect sense. Let me implement that feedback.",
    tamilMeaning: "நீங்கள் சொல்வது முற்றிலும் சரி. நான் அந்த மாற்றங்களைச் செய்கிறேன்.",
    usageContext: "Taking design feedback calmly from a mentor or manager."
  },
  {
    english: "Could you please elaborate on the technical requirements?",
    tamilMeaning: "இதற்கான தொழில்நுட்பத் தேவைகளை இன்னும் கொஞ்சம் விவரிக்க முடியுமா?",
    usageContext: "Asking the Product Owner for clarification."
  },
  {
    english: "I am working on containerizing this application, and I'll keep you posted.",
    tamilMeaning: "நான் இந்த செயலியை கன்டெய்னரைஸ் செய்யும் பணியில் இருக்கிறேன், அப்டேட் செய்கிறேன்.",
    usageContext: "Updating progress during cloud migrations."
  }
];

export const MOCK_INTERVIEW_QUESTIONS: MockQuestion[] = [
  {
    id: "q1",
    question: "Tell me about yourself.",
    category: "HR Round",
    hint: "Keep it under 90 seconds. Structure: Past (MCA background), Present (UI/UX & cloud skills), and Future (contributing as a fresh specialist).",
    sampleAnswer: "I am Arun, a computer applications graduate from Madurai. While completing my MCA, I discovered my passion for human-centered design and cloud infrastructure. Over the past three months, I have built structured Figma wireframes and gained fundamental AWS knowledge. I want to launch my career as an associate specialist who bridges the gap between clean frontend experiences and stable deployments."
  },
  {
    id: "q2",
    question: "Why should we hire you as a fresher over others?",
    category: "HR Round",
    hint: "Highlight your combined skill set (MCA technical logic + active spoken practice + design specialization). Show high adaptability.",
    sampleAnswer: "You should hire me because I offer a unique combination of technical core knowledge from my MCA and specialized skills in user interface design. Having transitioned from Tamil-medium studies, I have spent significant effort practicing professional communication, which demonstrates my perseverance, self-motivation, and ability to handle steep learning curves."
  },
  {
    id: "q3",
    question: "Explain the difference between UX and UI in simple terms.",
    category: "UI/UX",
    hint: "Use an elegant analogy (like a house, car, or smartphone) to show deep architectural understanding.",
    sampleAnswer: "UX represents the overall cognitive experience and system flow. It is like the blueprints, safety standards, and engine efficiency of a car. UI is the active visual styling — the dashboard curves, typography, paint colors, and interactive buttons. UX makes an app logical and useful; UI makes it visually appealing and delightful."
  },
  {
    id: "q4",
    question: "What is cloud computing, and why is it beneficial?",
    category: "Cloud Basics",
    hint: "Avoid jargon. Explain using the utility company utility model (electricity, water).",
    sampleAnswer: "Cloud computing is the delivery of compute services over the internet on a pay-as-you-go pricing model. Instead of buying physical servers and hard drives, I rent secure resources from providers like Amazon or Microsoft. It enables startups to scale universally in seconds, just like tapping into an electric grid instead of building a power plant."
  },
  {
    id: "q5",
    question: "How do you handle negative feedback on your designs or code?",
    category: "Behavioral",
    hint: "Show emotional intelligence and respect for feedback. Focus on objective goals.",
    sampleAnswer: "I welcome critical design feedback because I separate my work from my self-worth. If someone critiques a layout I designed in Figma, I ask clarifying questions to understand their logic. Collaborative critiques are the fastest way to align the design with user goals."
  },
  {
    id: "q6",
    question: "Explain a technical project you completed during your course.",
    category: "Technical",
    hint: "Use the STAR method: Situation, Task, Action, Result. Outline tools like Figma or AWS.",
    sampleAnswer: "During my MCA, I identified that local grocery stores in Madurai lacked digital booking systems. I decided to design a responsive slot-management application. I carried out user interviews, designed mid-fidelity wireframes in Figma, and deployed the static prototype on AWS S3 behind an absolute CloudFront CDN. This reduced checkout queues by simulated testing estimates of forty percent."
  }
];

// Generates the 90 Days roadmap precisely distributed with correct concepts
export const getSpokenEnglishRoadmap = (): DayTask[] => {
  const roadmap: DayTask[] = [];

  // Month 1: Grammar Foundation & Overcoming Speaking Fear (Days 1–30)
  const month1Data = [
    { title: "Your Self-Introduction Draft", cat: "interview" as const, task: "Write 5 precise sentences detailing your name, MCA education, and IT interests. Read it aloud 10 times.", yt: "https://www.youtube.com/watch?v=w9Sg_y5s3I8", hint: "கவலை கொள்ளாமல் உங்களைப்பற்றி எளிய ஆங்கிலத்தில் எழுதுங்கள்." },
    { title: "Present Tense Habit Statements", cat: "grammar" as const, task: "List 5 daily routines using raw action words (e.g., 'I run', 'I design', 'I code'). Say them in front of a mirror.", yt: "https://www.youtube.com/watch?v=R9Z8Xh-1Llw", hint: "தினமும் செய்யும் செயல்களுக்கு 's' சேர்க்கத் தேவையில்லை (I wake up, I practice)." },
    { title: "Simple Past Tense Narrator", cat: "grammar" as const, task: "Speak for 2 minutes on 'What I did yesterday'. Use regular and irregular active past events (e.g., worked, saw, cooked).", yt: "https://www.youtube.com/watch?v=Xh0l07_q88M", hint: "முக்கியமான கடந்த கால வார்த்தைகளை முன்னிலைப்படுத்துங்கள் (I designed this, I read that)." },
    { title: "Future Tense Speculator", cat: "grammar" as const, task: "Say 5 sentences about your goals for tomorrow using 'I will' or 'I am going to' (e.g., 'I will map the user journey').", yt: "https://www.youtube.com/watch?v=uKbePNo9T2w", hint: "எதிர்காலச் செயல்களுக்கு 'will' பயன்படுத்த வேண்டும்." },
    { title: "Prepositions Master (In, On, At)", cat: "grammar" as const, task: "Learn precise spatial and temporal preposition rules. Frame sentences describing where your laptop/phone sits.", yt: "https://www.youtube.com/watch?v=clv4Qd65Ie0", hint: "நேரம் மற்றும் இடத்திற்கு 'At', நாட்களுக்கு 'On', மாதங்கள்/வருடங்களுக்கு 'In' பயன்படுத்துங்கள்." },
    { title: "Overcoming Speaking Friction", cat: "drill" as const, task: "Pick up any household object. Describe its visual features, tactile nature, and utility in english for 90 seconds continuous.", yt: "https://www.youtube.com/watch?v=AnZsSg4p0A4", hint: "தப்பு வந்தாலும் பரவாயில்லை, நிறுத்தாமல் பேசுவதே முக்கியம்!" },
    { title: "Present Continuous Action Game", cat: "grammar" as const, task: "Narrate current visual actions active as they happen (e.g., 'A bird is flying', 'My laptop fan is spinning'). Use -ing format.", yt: "https://www.youtube.com/watch?v=9LgM0Vbshz0", hint: "தற்போது நிகழும் செயல்களுக்கு 'is/am/are + verb + ing' சூத்திரம்." },
    { title: "Tech Domain Intro Vocabulary", cat: "vocabulary" as const, task: "Write down the exact meanings of basic software industry terms: Wireframes, Scalability, and Cloud Servers.", yt: "https://www.youtube.com/watch?v=yYvK2_qS2Gk", hint: "வார்த்தைகளின் தமிழ் அர்த்தத்தை உணர்ந்து ஆங்கிலத்தில் வாக்கியங்களை அமையுங்கள்." },
    { title: "Tamil to English Direct Association", cat: "drill" as const, task: "Identify 5 sentences you frequently think in Tamil. Write and speak the natural English equivalent. Do not translate word-for-word.", yt: "https://www.youtube.com/watch?v=nNqQn01P274", hint: "வார்த்தைக்கு வார்த்தை மொழிபெயர்க்காமல் கருத்தை மட்டும் மாற்றுங்கள்." },
    { title: "Active Listening & Pronunciation Fix", cat: "drill" as const, task: "Watch a 3-minute clip of a tech speaker. Focus on speech stress and mouth elongation. Try mimicking 1 key phrase.", yt: "https://www.youtube.com/watch?v=K-Yv-U9g9_c", hint: "அவர்கள் வார்த்தைகளை எப்படி உச்சரிக்கிறார்கள் என்பதை உன்னிப்பாகக் கவனியுங்கள்." }
  ];

  // Populate Month 1 (repeats template patterns to fill a perfect 30 day sequence logically)
  for (let i = 1; i <= 30; i++) {
    const template = month1Data[(i - 1) % month1Data.length];
    roadmap.push({
      dayNum: i,
      title: i <= 10 ? template.title : `Grammar & Sentence Mastery - Phase ${i - 10}`,
      category: i % 3 === 0 ? 'grammar' : i % 3 === 1 ? 'drill' : 'vocabulary',
      taskDescription: i <= 10 ? template.task : `Focus on active construction of complex sentences. Frame 5 paragraphs describing a digital product feature or standard cloud storage benefit to build high structural confidence. Repeat each 3 times aloud.`,
      youtubeUrl: template.yt,
      tamilHint: template.hint || "தவறுகளைத் திருத்தி மீண்டும் பயிற்சி செய்யுங்கள்."
    });
  }

  // Month 2: Professional Tech Speak & Contextual Vocabulary (Days 31–60)
  const month2Data = [
    { title: "Figma UI Workspace Speak", cat: "vocabulary" as const, task: "Practice describing Figma UI components in English: Sidebars, Canvas, Grid Systems, Layers, and components.", yt: "https://www.youtube.com/watch?v=g6O9HbyTPlA", hint: "வடிவமைப்பு சார்ந்த ஆங்கில வார்த்தைகளை உங்கள் அன்றாட பேச்சில் பழக்கப்படுத்துங்கள்." },
    { title: "Explaining Cloud Deployments", cat: "vocabulary" as const, task: "Say aloud: 'I will host my static files in an S3 bucket and distribute them global via Amazon CloudFront.' Repeat 5 times.", yt: "https://www.youtube.com/watch?v=a9__D53WsUs", hint: "AWS கிளவுட் தொழில்நுட்ப முறைகளை ஆங்கிலத்தில் விவரிக்கும் பயிற்சி." },
    { title: "Professional Email Compositions", cat: "vocabulary" as const, task: "Draft a simulated email to an HR manager asking for feedback on current interview outcomes. Read it with natural pauses.", yt: "https://www.youtube.com/watch?v=zTmsPq0-Sko", hint: "முறையான மற்றும் பணிவான ஆங்கில வார்த்தைகளை மின்னஞ்சலில் பயன்படுத்துங்கள்." },
    { title: "Daily Tech Standup Simulation", cat: "interview" as const, task: "Voice record: 'Today I worked on designing user personas, and tomorrow I will collaborate with dev teams.' Check for smooth pauses.", yt: "https://www.youtube.com/watch?v=qT_Vv31N_N8", hint: "தினசரி கார்ப்பரேட் மீட்டிங்குகளில் பேசும் பாணியை இப்போதே பழகுங்கள்." },
    { title: "Handling Critical Critiques Confidently", cat: "drill" as const, task: "Speak for 1 minute acknowledging an arbitrary mistake politely and stating how you intend to refine your prototype.", yt: "https://www.youtube.com/watch?v=G1S966fO7Hk", hint: "'Thank you for this constructive feedback' போன்ற நேர்மறை சொற்களைப் பயன்படுத்துங்கள்." }
  ];

  for (let i = 31; i <= 60; i++) {
    const template = month2Data[(i - 31) % month2Data.length];
    roadmap.push({
      dayNum: i,
      title: i <= 35 ? template.title : `Tech-Fluency Boot Camp - Day ${i}`,
      category: i % 2 === 0 ? 'vocabulary' : 'drill',
      taskDescription: i <= 35 ? template.task : `Acquire 3 new technical design guidelines from contemporary blogs. Summarize them as a presentation concept script aloud under 2 minutes. Focus on steady pacing and professional voice projection.`,
      youtubeUrl: template.yt,
      tamilHint: template.hint || "கார்ப்பரேட் உலகிற்குத் தேவையான உன்னத ஆங்கில வார்த்தைகளை உச்சரித்துப் பழகுங்கள்."
    });
  }

  // Month 3: Interview Mastery & Polish (Days 61–90)
  const month3Data = [
    { title: "The 90-Second Self-Introduction Hook", cat: "interview" as const, task: "Refine your personal introduction pitch. It must focus heavily on your MCA projects, Figma flows, and cloud basic learnings.", yt: "https://www.youtube.com/watch?v=8mG_V6yqZzM", hint: "உங்கள் பேச்சின் முதல் 30 வினாடிகளிலேயே நேர்காணல் செய்பவரைக் கவர வேண்டும்." },
    { title: "Mastering the STAR Response Method", cat: "interview" as const, task: "Structure a response for: 'Tell me about a difficult problem you resolved during your project development.'", yt: "https://www.youtube.com/watch?v=SPlv4O8tQpI", hint: "Situation, Task, Action, Result என்ற வடிவில் உங்கள் சாதனைகளை விளக்குங்கள்." },
    { title: "Addressing Strengths and Weaknesses", cat: "interview" as const, task: "Formulate a response to describe your communication progress as a major skill transformation rather than a flaw.", yt: "https://www.youtube.com/watch?v=wXis8m_7hRE", hint: "உங்கள் பலவீனங்களை எப்படி பலமாக மாற்றிக்கொண்டீர்கள் என்று கூறுங்கள்." },
    { title: "Handling Crucial Technical Gaps", cat: "interview" as const, task: "Practice speaking: 'Though I haven't worked with Docker extensively, my fundamental grasp of container logic is high...'", yt: "https://www.youtube.com/watch?v=vV7Yp0kU00w", hint: "தெரியாத கேள்விக்கும் நம்பிக்கையுடனும் நேர்மையுடனும் பதிலளியுங்கள்." },
    { title: "The 'Do you have questions for us?' Closing", cat: "interview" as const, task: "Draft 3 smart, engaging questions regarding technology stacks and onboarding mentorship to ask the interviewer.", yt: "https://www.youtube.com/watch?v=zJ8D9m86694", hint: "முடிவில் நீங்கள் கேட்கும் அலார்ட் கேள்விகள் உங்களது ஆர்வத்தைக் காட்டும்." }
  ];

  for (let i = 61; i <= 90; i++) {
    const template = month3Data[(i - 61) % month3Data.length];
    roadmap.push({
      dayNum: i,
      title: i <= 65 ? template.title : `Mock Interview Simulations - Day ${i}`,
      category: 'interview',
      taskDescription: i <= 65 ? template.task : `Stand, dress neatly as for a real virtual interview, open your laptop recording software, select a typical HR question aloud, record yourself, and listen back. Adjust eye contact, voice dynamics, and remove all filler noises.`,
      youtubeUrl: template.yt,
      tamilHint: template.hint || "திக்குமுக்காடாமல் கம்பீரமாக ஆங்கிலத்தில் பதிலளிக்க உங்களை தயார்படுத்துங்கள்."
    });
  }

  return roadmap;
};
