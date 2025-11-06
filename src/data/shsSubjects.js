import { reactive } from 'vue';

// 1. Define the base data with specialized subjects.
const shsSubjectsData = {
  stem: {
    name: 'Science, Technology, Engineering, and Mathematics',
    subjects: {
      core: [
        { name: 'Oral Communication', code: 'SHS-ORALCOM' },
        { name: 'Reading and Writing', code: 'SHS-RW' },
        { name: 'Komunikasyon at Pananaliksik sa Wika at Kulturang Pilipino', code: 'SHS-KOMPAN' },
        { name: 'Pagbasa at Pagsusuri ng Iba’t Ibang Teksto Tungo sa Pananaliksik', code: 'SHS-PAGBASA' },
        { name: '21st Century Literature from the Philippines and the World', code: 'SHS-21STLIT' },
        { name: 'Contemporary Philippine Arts from the Regions', code: 'SHS-CPAR' },
        { name: 'Media and Information Literacy', code: 'SHS-MIL' },
        { name: 'General Mathematics', code: 'SHS-GENMATH' },
        { name: 'Statistics and Probability', code: 'SHS-STATPROB' },
        { name: 'Earth Science', code: 'SHS-ESCI' },
        { name: 'Personal Development', code: 'SHS-PERDEV' },
        { name: 'Understanding Culture, Society and Politics', code: 'SHS-UCSP' },
        { name: 'Introduction to the Philosophy of the Human Person', code: 'SHS-PHILO' },
        { name: 'Physical Education and Health', code: 'SHS-PEH' },
      ],
      applied: [
        { name: 'English for Academic and Professional Purposes', code: 'SHS-EAPP' },
        { name: 'Practical Research 1', code: 'SHS-PR1' },
        { name: 'Practical Research 2', code: 'SHS-PR2' },
        { name: 'Filipino sa Piling Larang (Akademik)', code: 'SHS-FPL' },
        { name: 'Empowerment Technologies', code: 'SHS-ET' },
        { name: 'Entrepreneurship', code: 'SHS-ENTREP' },
      ],
      specialized: [
        { name: 'Pre-Calculus', code: 'SHS-PRECAL' },
        { name: 'Basic Calculus', code: 'SHS-BASCAL' },
        { name: 'General Biology 1', code: 'SHS-GENBIO1' },
        { name: 'General Biology 2', code: 'SHS-GENBIO2' },
        { name: 'General Physics 1', code: 'SHS-GENPHYS1' },
        { name: 'General Physics 2', code: 'SHS-GENPHYS2' },
        { name: 'General Chemistry 1', code: 'SHS-GENCHEM1' },
        { name: 'General Chemistry 2', code: 'SHS-GENCHEM2' },
        { name: 'Work Immersion/Research/Career Advocacy/Culminating Activity', code: 'SHS-WI-STEM' },
      ]
    }
  },
  abm: {
    name: 'Accountancy, Business, and Management',
    subjects: {
        specialized: [
            { name: 'Applied Economics', code: 'SHS-APPECON' },
            { name: 'Business Ethics and Social Responsibility', code: 'SHS-BESR' },
            { name: 'Fundamentals of Accountancy, Business, and Management 1', code: 'SHS-FABM1' },
            { name: 'Fundamentals of Accountancy, Business, and Management 2', code: 'SHS-FABM2' },
            { name: 'Business Math', code: 'SHS-BUSMATH' },
            { name: 'Business Finance', code: 'SHS-BUSFIN' },
            { name: 'Organization and Management', code: 'SHS-ORGMAN' },
            { name: 'Principles of Marketing', code: 'SHS-POM' },
            { name: 'Work Immersion/Research/Career Advocacy/Culminating Activity', code: 'SHS-WI-ABM' },
        ]
    }
  },
  humss: {
      name: 'Humanities and Social Sciences',
      subjects: {
          specialized: [
            { name: 'Creative Writing', code: 'SHS-CW' },
            { name: 'Introduction to World Religions and Belief Systems', code: 'SHS-IWRBS' },
            { name: 'Creative Nonfiction', code: 'SHS-CNF' },
            { name: 'Trends, Networks, and Critical Thinking in the 21st Century', code: 'SHS-TNCT' },
            { name: 'Philippine Politics and Governance', code: 'SHS-PPG' },
            { name: 'Community Engagement, Solidarity, and Citizenship', code: 'SHS-CESC' },
            { name: 'Disciplines and Ideas in the Social Sciences', code: 'SHS-DISS' },
            { name: 'Disciplines and Ideas in the Applied Social Sciences', code: 'SHS-DIASS' },
            { name: 'Work Immersion/Research/Career Advocacy/Culminating Activity', code: 'SHS-WI-HUMSS' },
          ]
      }
  },
  gas: {
      name: 'General Academic Strand',
      subjects: {
          specialized: [
              { name: 'Humanities 1', code: 'SHS-HUM1' },
              { name: 'Humanities 2', code: 'SHS-HUM2' },
              { name: 'Social Science 1', code: 'SHS-SOCSCI1' },
              { name: 'Applied Economics', code: 'SHS-APPECON' },
              { name: 'Organization and Management', code: 'SHS-ORGMAN' },
              { name: 'Disaster Readiness and Risk Reduction', code: 'SHS-DRRR' },
          ]
      }
  },
  tvl_ict: {
      name: 'TVL - Information and Communications Technology',
      subjects: {
          specialized: [
              { name: 'Computer Systems Servicing NC II', code: 'SHS-CSS' },
              { name: 'Programming (.NET Technology) NC III', code: 'SHS-PROG-NET' },
              { name: 'Programming (Java) NC III', code: 'SHS-PROG-JAVA' },
              { name: 'Animation NC II', code: 'SHS-ANIMATION' },
              { name: 'Medical Transcription NC II', code: 'SHS-MEDTRANS' },
          ]
      }
  },
  tvl_he: {
      name: 'TVL - Home Economics',
      subjects: {
          specialized: [
              { name: 'Hairdressing NC II', code: 'SHS-HAIRDRESS' },
              { name: 'Beauty/Nail Care NC II', code: 'SHS-BEAUTY' },
              { name: 'Wellness Massage NC II', code: 'SHS-WELLNESS' },
              { name: 'Cookery NC II', code: 'SHS-COOKERY' },
              { name: 'Bread and Pastry Production NC II', code: 'SHS-BPP' },
              { name: 'Food and Beverage Services NC II', code: 'SHS-FBS' },
              { name: 'Food Processing NC II', code: 'SHS-FOODPROC' },
          ]
      }
  },
  tvl_afa: {
    name: 'TVL - Agri-Fishery Arts',
    subjects: {
      specialized: [
        { name: 'Agricultural Crops Production NC I', code: 'SHS-AGRI-CROP1' },
        { name: 'Agricultural Crops Production NC II', code: 'SHS-AGRI-CROP2' },
        { name: 'Animal Production (Poultry-Chicken) NC II', code: 'SHS-ANIMAL-POULTRY' },
        { name: 'Animal Production (Ruminants) NC II', code: 'SHS-ANIMAL-RUMINANTS' },
        { name: 'Fish Production NC II', code: 'SHS-FISH-PROD' },
      ]
    }
  },
  tvl_ia: {
    name: 'TVL - Industrial Arts',
    subjects: {
      specialized: [
        { name: 'Automotive Servicing NC I', code: 'SHS-AUTO-SERV1' },
        { name: 'Automotive Servicing NC II', code: 'SHS-AUTO-SERV2' },
        { name: 'Carpentry NC II', code: 'SHS-CARPENTRY' },
        { name: 'Consumer Electronics Servicing NC II', code: 'SHS-CES' },
        { name: 'Electrical Installation and Maintenance NC II', code: 'SHS-EIM' },
        { name: 'Masonry NC II', code: 'SHS-MASONRY' },
        { name: 'Plumbing NC II', code: 'SHS-PLUMBING' },
        { name: 'Refrigeration and Air-Conditioning Servicing NC II', code: 'SHS-RAC' },
        { name: 'Shielded Metal Arc Welding (SMAW) NC I', code: 'SHS-SMAW1' },
        { name: 'Shielded Metal Arc Welding (SMAW) NC II', code: 'SHS-SMAW2' },
      ]
    }
  },
};

// 2. Populate the core and applied subjects before making the data reactive.
const coreSubjects = shsSubjectsData.stem.subjects.core;
const appliedSubjects = shsSubjectsData.stem.subjects.applied;

for (const strand in shsSubjectsData) {
    if (strand !== 'stem') {
      if (!shsSubjectsData[strand].subjects) {
        shsSubjectsData[strand].subjects = {};
      }
      shsSubjectsData[strand].subjects.core = coreSubjects;
      shsSubjectsData[strand].subjects.applied = appliedSubjects;
      if (!shsSubjectsData[strand].subjects.specialized) {
        shsSubjectsData[strand].subjects.specialized = [];
      }
    }
}

// 3. Now, create the reactive object from the fully populated data.
export const shsSubjects = reactive(shsSubjectsData);

// 4. Define the function to add a custom subject.
export function addCustomSubject(strand, category, subjectName, subjectCode) {
  if (shsSubjects[strand] && shsSubjects[strand].subjects[category]) {
    // Check for duplicates before adding
    const codeExists = shsSubjects[strand].subjects[category].some(s => s.code === subjectCode);
    if (!codeExists) {
        shsSubjects[strand].subjects[category].push({ name: subjectName, code: subjectCode });
    } else {
        console.warn(`Subject with code ${subjectCode} already exists in ${strand} - ${category}.`);
    }
  }
}
