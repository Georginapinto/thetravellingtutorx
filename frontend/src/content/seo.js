// Google titles and descriptions for every page. Read by the <Seo> component
// in the browser and by scripts/prerender.mjs, which writes them into each
// page's HTML at build time so Google sees them without running JavaScript.
// No imports here: the build script loads this file with plain Node.

export const SITE_URL = "https://thetravellingtutorx.co.uk";
export const SITE_NAME = "The Travelling Tutor X";
export const DEFAULT_IMAGE = "/images/georgina-hero.jpg";

export const PAGE_SEO = {
  "/": {
    title: "A-Level AQA Sociology Revision, Tuition & Courses | The Travelling Tutor X",
    description:
      "AQA A-Level Sociology revision, tuition and examiner-led courses from a 9-year AQA examiner and Director of Sixth Form. Get your free Sociology revision pack.",
    h1: "A-Level AQA Sociology Revision, Tuition & Examiner-Led Courses",
  },
  "/tuition": {
    title: "AQA Sociology Tutor | A-Level & GCSE Tuition Online",
    description:
      "A-Level and GCSE AQA Sociology tuition from an examiner of 9 years: 1:1 lessons, small-group bootcamps and recorded sessions that build essays and exam technique.",
    h1: "AQA Sociology Tuition",
  },
  "/resources": {
    title: "AQA Sociology Revision Resources & A* Model Answers",
    description:
      "Examiner-written AQA Sociology revision: Grade Booster Packs with A* model answers, learning tables, unseen practice papers and the Grade Transformation Course.",
    h1: "AQA Sociology Revision Resources",
  },
  "/free-resources": {
    title: "Free AQA Sociology Revision Pack & Essay Guide",
    description:
      "Download a free AQA Sociology essay structure with an annotated model answer, written by an AQA examiner. Free revision help for students and parents.",
    h1: "Free Sociology Revision Resources",
  },
  "/blog": {
    title: "AQA Sociology Revision Tips & Exam Technique Blog",
    description:
      "Examiner-written guides to AQA A-Level Sociology: how to get an A*, answer 20 and 30-mark questions, evaluate theories, and revise each paper.",
    h1: "AQA Sociology Revision Tips & Exam Technique",
  },
  "/about": {
    title: "About Georgina | AQA Sociology Examiner & Tutor",
    description:
      "Meet Georgina: AQA Sociology examiner of 9 years, former Head of Sociology and Director of Sixth Form, helping students turn knowledge into higher grades.",
    h1: "About Georgina",
  },
  "/teachers": {
    title: "Sociology Teacher Training & Mentoring | Examiner-Led CPD",
    description:
      "Training, mentoring and free resources for Sociology teachers and tutors, led by an experienced AQA examiner, former Head of Sociology and Director of Sixth Form.",
    h1: "Support for Sociology Teachers",
  },
  "/tutor-partner": {
    title: "Tutor Training Programme for Sociology Tutors",
    description:
      "A 6-week examiner-led training programme for Sociology tutors: mark schemes, exam technique and how to help students reach the top grades.",
    h1: "Tutor Training Programme",
  },
  "/schools": {
    title: "AQA Sociology Resources for Schools | Discounted Rates",
    description:
      "Examiner-written AQA Sociology resources for schools and sixth forms at exclusive discounted rates. Request a tailored quote for your department.",
    h1: "Sociology Support for Schools",
  },
  "/parents": {
    title: "Helping Your Child with A-Level Sociology | Parent Guide",
    description:
      "How parents can support A-Level Sociology revision, plus examiner-led tuition and resources that build your child's confidence and grades.",
    h1: "For Parents",
  },
  "/contact": {
    title: "Contact | AQA Sociology Tutor Enquiries",
    description:
      "Get in touch about AQA Sociology tuition, resources, school workshops or teacher training. Replies within 24 hours.",
    h1: "Contact",
  },
};
