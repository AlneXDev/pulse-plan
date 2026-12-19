const defaultExamDate = '2027-05-02';
const syllabusVersion = 'chapters-v2';
const chapters = [
  { id: 'phy-01', subject: 'Physics', class: 'Class 11', title: 'Units and Measurements', topics: ['Units, dimensions and dimensional analysis', 'Significant figures and errors', 'Measurements and instruments'] },
  { id: 'phy-02', subject: 'Physics', class: 'Class 11', title: 'Motion in a Straight Line', topics: ['Position, path length and displacement', 'Velocity, acceleration and graphs', 'Equations of uniformly accelerated motion'] },
  { id: 'phy-03', subject: 'Physics', class: 'Class 11', title: 'Motion in a Plane', topics: ['Scalars, vectors and resolution', 'Projectile motion', 'Relative velocity and uniform circular motion'] },
  { id: 'phy-04', subject: 'Physics', class: 'Class 11', title: 'Laws of Motion', topics: ['Newton’s laws and momentum', 'Friction and equilibrium', 'Circular motion and centripetal force'] },
  { id: 'phy-05', subject: 'Physics', class: 'Class 11', title: 'Work, Energy and Power', topics: ['Work-energy theorem', 'Potential energy and conservation', 'Power and collisions'] },
  { id: 'phy-06', subject: 'Physics', class: 'Class 11', title: 'System of Particles and Rotational Motion', topics: ['Centre of mass', 'Torque and angular momentum', 'Moment of inertia and rolling motion'] },
  { id: 'phy-07', subject: 'Physics', class: 'Class 11', title: 'Gravitation', topics: ['Universal law and field', 'Potential, energy and escape velocity', 'Satellites and orbital motion'] },
  { id: 'phy-08', subject: 'Physics', class: 'Class 11', title: 'Mechanical Properties of Solids', topics: ['Stress and strain', 'Elastic moduli', 'Elastic energy'] },
  { id: 'phy-09', subject: 'Physics', class: 'Class 11', title: 'Mechanical Properties of Fluids', topics: ['Pressure and Pascal’s law', 'Viscosity and fluid flow', 'Surface tension and capillarity'] },
  { id: 'phy-10', subject: 'Physics', class: 'Class 11', title: 'Thermal Properties of Matter', topics: ['Thermal expansion', 'Calorimetry and change of state', 'Heat transfer'] },
  { id: 'phy-11', subject: 'Physics', class: 'Class 11', title: 'Thermodynamics', topics: ['Zeroth and first laws', 'Thermodynamic processes', 'Second law, engines and refrigerators'] },
  { id: 'phy-12', subject: 'Physics', class: 'Class 11', title: 'Kinetic Theory', topics: ['Equation of state', 'Degrees of freedom and equipartition', 'Mean free path and gas laws'] },
  { id: 'phy-13', subject: 'Physics', class: 'Class 11', title: 'Oscillations', topics: ['Simple harmonic motion', 'Energy in SHM', 'Spring and simple pendulum'] },
  { id: 'phy-14', subject: 'Physics', class: 'Class 11', title: 'Waves', topics: ['Wave motion and superposition', 'Standing waves and harmonics', 'Beats and sound'] },
  { id: 'phy-15', subject: 'Physics', class: 'Class 12', title: 'Electric Charges and Fields', topics: ['Coulomb’s law', 'Electric field and dipole', 'Gauss’s law and applications'] },
  { id: 'phy-16', subject: 'Physics', class: 'Class 12', title: 'Electrostatic Potential and Capacitance', topics: ['Potential and potential energy', 'Capacitors and combinations', 'Dielectrics and stored energy'] },
  { id: 'phy-17', subject: 'Physics', class: 'Class 12', title: 'Current Electricity', topics: ['Drift velocity and resistance', 'Series and parallel circuits', 'Kirchhoff’s laws and measuring instruments'] },
  { id: 'phy-18', subject: 'Physics', class: 'Class 12', title: 'Moving Charges and Magnetism', topics: ['Lorentz force', 'Biot-Savart and Ampere’s law', 'Cyclotron, galvanometer and magnetic force'] },
  { id: 'phy-19', subject: 'Physics', class: 'Class 12', title: 'Magnetism and Matter', topics: ['Magnetic dipole and field', 'Magnetic materials', 'Earth’s magnetism'] },
  { id: 'phy-20', subject: 'Physics', class: 'Class 12', title: 'Electromagnetic Induction', topics: ['Faraday’s and Lenz’s laws', 'Motional emf', 'Self and mutual inductance'] },
  { id: 'phy-21', subject: 'Physics', class: 'Class 12', title: 'Alternating Current', topics: ['RMS and average values', 'Reactance and impedance', 'Resonance and transformers'] },
  { id: 'phy-22', subject: 'Physics', class: 'Class 12', title: 'Electromagnetic Waves', topics: ['Displacement current', 'Electromagnetic spectrum', 'Properties and uses of EM waves'] },
  { id: 'phy-23', subject: 'Physics', class: 'Class 12', title: 'Ray Optics and Optical Instruments', topics: ['Reflection and refraction', 'Lenses, prisms and total internal reflection', 'Microscopes and telescopes'] },
  { id: 'phy-24', subject: 'Physics', class: 'Class 12', title: 'Wave Optics', topics: ['Huygens principle', 'Interference and Young’s experiment', 'Diffraction and polarisation'] },
  { id: 'phy-25', subject: 'Physics', class: 'Class 12', title: 'Dual Nature of Radiation and Matter', topics: ['Photoelectric effect', 'Einstein’s equation', 'de Broglie wavelength'] },
  { id: 'phy-26', subject: 'Physics', class: 'Class 12', title: 'Atoms', topics: ['Rutherford model', 'Bohr model and energy levels', 'Hydrogen spectrum'] },
  { id: 'phy-27', subject: 'Physics', class: 'Class 12', title: 'Nuclei', topics: ['Nuclear composition and size', 'Binding energy and mass defect', 'Radioactivity, fission and fusion'] },
  { id: 'phy-28', subject: 'Physics', class: 'Class 12', title: 'Semiconductor Electronics', topics: ['Intrinsic and extrinsic semiconductors', 'Diodes and rectifiers', 'Transistors and logic gates'] },

  { id: 'chem-01', subject: 'Chemistry', class: 'Class 11', title: 'Some Basic Concepts of Chemistry', topics: ['Mole concept and molar mass', 'Stoichiometry and chemical equations', 'Empirical and molecular formulae'] },
  { id: 'chem-02', subject: 'Chemistry', class: 'Class 11', title: 'Structure of Atom', topics: ['Bohr model and spectra', 'Quantum numbers and orbitals', 'Electronic configuration'] },
  { id: 'chem-03', subject: 'Chemistry', class: 'Class 11', title: 'Classification of Elements and Periodicity', topics: ['Modern periodic law', 'Periodic trends', 'Valence and chemical reactivity'] },
  { id: 'chem-04', subject: 'Chemistry', class: 'Class 11', title: 'Chemical Bonding and Molecular Structure', topics: ['Ionic and covalent bonding', 'VSEPR and hybridisation', 'Molecular orbital theory and hydrogen bonding'] },
  { id: 'chem-05', subject: 'Chemistry', class: 'Class 11', title: 'Thermodynamics', topics: ['System, surroundings and state functions', 'Enthalpy and Hess’s law', 'Entropy and Gibbs energy'] },
  { id: 'chem-06', subject: 'Chemistry', class: 'Class 11', title: 'Equilibrium', topics: ['Chemical equilibrium and Le Chatelier’s principle', 'Ionic equilibrium and pH', 'Buffers and solubility product'] },
  { id: 'chem-07', subject: 'Chemistry', class: 'Class 11', title: 'Redox Reactions', topics: ['Oxidation number and balancing', 'Redox reactions and stoichiometry', 'Electrochemical basics'] },
  { id: 'chem-08', subject: 'Chemistry', class: 'Class 12', title: 'Solutions', topics: ['Concentration terms', 'Raoult’s law and vapour pressure', 'Colligative properties and van’t Hoff factor'] },
  { id: 'chem-09', subject: 'Chemistry', class: 'Class 12', title: 'Electrochemistry', topics: ['Galvanic cells and electrode potential', 'Nernst equation', 'Conductance, electrolysis and batteries'] },
  { id: 'chem-10', subject: 'Chemistry', class: 'Class 12', title: 'Chemical Kinetics', topics: ['Rate law and order', 'Integrated rate equations', 'Arrhenius equation and activation energy'] },
  { id: 'chem-11', subject: 'Chemistry', class: 'Class 11/12', title: 'p-Block Elements', topics: ['Groups 13 to 18', 'General trends and anomalous behaviour', 'Important compounds and reactions'] },
  { id: 'chem-12', subject: 'Chemistry', class: 'Class 12', title: 'd- and f-Block Elements', topics: ['Transition element trends', 'Oxidation states and magnetic properties', 'Lanthanoids, actinoids and KMnO₄/K₂Cr₂O₇'] },
  { id: 'chem-13', subject: 'Chemistry', class: 'Class 12', title: 'Coordination Compounds', topics: ['Coordination terminology and nomenclature', 'Isomerism and bonding theories', 'Stability and applications'] },
  { id: 'chem-14', subject: 'Chemistry', class: 'Class 11', title: 'Organic Chemistry: Basic Principles and Techniques', topics: ['Nomenclature and isomerism', 'Electronic effects and reaction intermediates', 'Purification, analysis and mechanisms'] },
  { id: 'chem-15', subject: 'Chemistry', class: 'Class 11', title: 'Hydrocarbons', topics: ['Alkanes, alkenes and alkynes', 'Aromatic hydrocarbons', 'Important reactions and mechanisms'] },
  { id: 'chem-16', subject: 'Chemistry', class: 'Class 12', title: 'Haloalkanes and Haloarenes', topics: ['Preparation and reactions', 'Nucleophilic substitution', 'Uses and environmental effects'] },
  { id: 'chem-17', subject: 'Chemistry', class: 'Class 12', title: 'Alcohols, Phenols and Ethers', topics: ['Preparation and properties', 'Acidity and key reactions', 'Ethers and cleavage'] },
  { id: 'chem-18', subject: 'Chemistry', class: 'Class 12', title: 'Aldehydes, Ketones and Carboxylic Acids', topics: ['Nucleophilic addition', 'Aldol, Cannizzaro and haloform reactions', 'Acidity and derivatives of carboxylic acids'] },
  { id: 'chem-19', subject: 'Chemistry', class: 'Class 12', title: 'Amines', topics: ['Classification, preparation and properties', 'Basicity and identification tests', 'Diazonium salts and synthetic uses'] },
  { id: 'chem-20', subject: 'Chemistry', class: 'Class 12', title: 'Biomolecules', topics: ['Carbohydrates', 'Proteins and enzymes', 'Nucleic acids and hormones'] },

  { id: 'bio-01', subject: 'Biology', class: 'Class 11', title: 'The Living World', topics: ['What is living and biodiversity', 'Taxonomy and systematics', 'Species and binomial nomenclature'] },
  { id: 'bio-02', subject: 'Biology', class: 'Class 11', title: 'Biological Classification', topics: ['Five-kingdom classification', 'Monera, Protista and Fungi', 'Viruses, viroids and lichens'] },
  { id: 'bio-03', subject: 'Biology', class: 'Class 11', title: 'Plant Kingdom', topics: ['Algae and bryophytes', 'Pteridophytes and gymnosperms', 'Plant life cycles and examples'] },
  { id: 'bio-04', subject: 'Biology', class: 'Class 11', title: 'Animal Kingdom', topics: ['Non-chordate phyla', 'Chordate classes', 'Salient features and examples'] },
  { id: 'bio-05', subject: 'Biology', class: 'Class 11', title: 'Morphology of Flowering Plants', topics: ['Root, stem and leaf', 'Inflorescence, flower, fruit and seed', 'Important plant families'] },
  { id: 'bio-06', subject: 'Biology', class: 'Class 11', title: 'Anatomy of Flowering Plants', topics: ['Plant tissues', 'Root, stem and leaf anatomy', 'Secondary growth'] },
  { id: 'bio-07', subject: 'Biology', class: 'Class 11', title: 'Structural Organisation in Animals', topics: ['Animal tissues', 'Frog morphology and anatomy', 'Insect and frog organ systems'] },
  { id: 'bio-08', subject: 'Biology', class: 'Class 11', title: 'Cell: The Unit of Life', topics: ['Cell theory and cell types', 'Cell organelles and membranes', 'Prokaryotic and eukaryotic cells'] },
  { id: 'bio-09', subject: 'Biology', class: 'Class 11', title: 'Biomolecules', topics: ['Carbohydrates, proteins and lipids', 'Nucleic acids', 'Enzymes and their action'] },
  { id: 'bio-10', subject: 'Biology', class: 'Class 11', title: 'Cell Cycle and Cell Division', topics: ['Cell cycle', 'Mitosis', 'Meiosis and significance'] },
  { id: 'bio-11', subject: 'Biology', class: 'Class 11', title: 'Photosynthesis in Higher Plants', topics: ['Photosynthetic pigments and light reaction', 'Calvin cycle and chemiosmosis', 'C3, C4 and photorespiration'] },
  { id: 'bio-12', subject: 'Biology', class: 'Class 11', title: 'Respiration in Plants', topics: ['Glycolysis', 'Krebs cycle and electron transport', 'Fermentation and respiratory quotient'] },
  { id: 'bio-13', subject: 'Biology', class: 'Class 11', title: 'Plant Growth and Development', topics: ['Growth phases and conditions', 'Plant growth regulators', 'Photoperiodism and vernalisation'] },
  { id: 'bio-14', subject: 'Biology', class: 'Class 11', title: 'Breathing and Exchange of Gases', topics: ['Respiratory organs and mechanism', 'Gas exchange and transport', 'Respiratory volumes and disorders'] },
  { id: 'bio-15', subject: 'Biology', class: 'Class 11', title: 'Body Fluids and Circulation', topics: ['Blood and lymph', 'Cardiac cycle and ECG', 'Double circulation and disorders'] },
  { id: 'bio-16', subject: 'Biology', class: 'Class 11', title: 'Excretory Products and Their Elimination', topics: ['Human excretory system', 'Urine formation and regulation', 'Osmoregulation and disorders'] },
  { id: 'bio-17', subject: 'Biology', class: 'Class 11', title: 'Locomotion and Movement', topics: ['Types of movement', 'Skeletal muscle structure', 'Muscle contraction and disorders'] },
  { id: 'bio-18', subject: 'Biology', class: 'Class 11', title: 'Neural Control and Coordination', topics: ['Neuron and nerve impulse', 'Central and peripheral nervous systems', 'Reflex action and sensory reception'] },
  { id: 'bio-19', subject: 'Biology', class: 'Class 11', title: 'Chemical Coordination and Integration', topics: ['Endocrine glands and hormones', 'Mechanism of hormone action', 'Hormonal disorders'] },
  { id: 'bio-20', subject: 'Biology', class: 'Class 12', title: 'Sexual Reproduction in Flowering Plants', topics: ['Flower structure and gametophytes', 'Pollination and fertilisation', 'Seed and fruit formation'] },
  { id: 'bio-21', subject: 'Biology', class: 'Class 12', title: 'Human Reproduction', topics: ['Male and female reproductive systems', 'Gametogenesis and menstrual cycle', 'Fertilisation, pregnancy and parturition'] },
  { id: 'bio-22', subject: 'Biology', class: 'Class 12', title: 'Reproductive Health', topics: ['Reproductive health and contraception', 'STIs and infertility', 'Assisted reproductive technologies'] },
  { id: 'bio-23', subject: 'Biology', class: 'Class 12', title: 'Principles of Inheritance and Variation', topics: ['Mendelian inheritance', 'Chromosomal theory and linkage', 'Human genetic disorders'] },
  { id: 'bio-24', subject: 'Biology', class: 'Class 12', title: 'Molecular Basis of Inheritance', topics: ['DNA and RNA structure', 'Replication, transcription and translation', 'Gene regulation and DNA fingerprinting'] },
  { id: 'bio-25', subject: 'Biology', class: 'Class 12', title: 'Evolution', topics: ['Origin of life and evidence', 'Darwinism and natural selection', 'Hardy-Weinberg principle'] },
  { id: 'bio-26', subject: 'Biology', class: 'Class 12', title: 'Human Health and Disease', topics: ['Pathogens and common diseases', 'Immunity and vaccines', 'Cancer, HIV/AIDS and drug abuse'] },
  { id: 'bio-27', subject: 'Biology', class: 'Class 12', title: 'Microbes in Human Welfare', topics: ['Household and industrial products', 'Sewage treatment', 'Biofertilisers and biocontrol'] },
  { id: 'bio-28', subject: 'Biology', class: 'Class 12', title: 'Biotechnology: Principles and Processes', topics: ['Recombinant DNA technology', 'Tools and steps of genetic engineering', 'Bioreactors and downstream processing'] },
  { id: 'bio-29', subject: 'Biology', class: 'Class 12', title: 'Biotechnology and its Applications', topics: ['Insulin, vaccines and gene therapy', 'Bt crops and transgenic animals', 'Biosafety, biopiracy and patents'] },
  { id: 'bio-30', subject: 'Biology', class: 'Class 12', title: 'Organisms and Populations', topics: ['Organisms and environment', 'Population attributes and growth', 'Population interactions'] },
  { id: 'bio-31', subject: 'Biology', class: 'Class 12', title: 'Ecosystem', topics: ['Components and productivity', 'Decomposition and energy flow', 'Ecological pyramids'] },
  { id: 'bio-32', subject: 'Biology', class: 'Class 12', title: 'Biodiversity and Conservation', topics: ['Patterns and importance of biodiversity', 'Loss and conservation', 'Hotspots, parks and sanctuaries'] }
];

const roughHoursBySubject = {
  Physics: [3, 5, 5, 6, 6, 9, 6, 3, 6, 5, 7, 4, 5, 5, 6, 7, 6, 8, 4, 6, 6, 3, 8, 6, 4, 3, 5, 5],
  Chemistry: [4, 5, 4, 7, 6, 6, 4, 5, 6, 5, 7, 6, 5, 7, 6, 5, 5, 7, 5, 4],
  Biology: [3, 4, 5, 5, 5, 5, 4, 6, 5, 4, 6, 5, 5, 5, 6, 5, 4, 6, 5, 6, 6, 4, 7, 8, 5, 6, 4, 6, 5, 4, 5, 5]
};
['Physics', 'Chemistry', 'Biology'].forEach(subject => chapters.filter(chapter => chapter.subject === subject).forEach((chapter, index) => { chapter.hours = roughHoursBySubject[subject][index]; }));

let today = new Date();
let isoToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const storedTasks = JSON.parse(localStorage.getItem('pulseTasks') || 'null');
const oldDemoIds = new Set([1, 2, 3, 4, 5]);
const legacyTasks = Array.isArray(storedTasks) ? storedTasks.filter(task => !oldDemoIds.has(task.id)) : [];
const legacyChapterState = localStorage.getItem('pulseSyllabusVersion') === syllabusVersion ? JSON.parse(localStorage.getItem('pulseSyllabus') || '{}') : {};
const storedProfiles = JSON.parse(localStorage.getItem('pulseProfiles') || 'null');
let profiles = Array.isArray(storedProfiles) && storedProfiles.length ? storedProfiles : [{ id: 'aspirant-1', name: 'You', tasks: legacyTasks, chapterState: legacyChapterState, scheduleStartedAt: isoToday }];
let activeProfileId = localStorage.getItem('pulseActiveProfile') || profiles[0].id;
let tasks = [];
let chapterState = {};
let scheduleStartedAt = isoToday;
let examDate = localStorage.getItem('pulseExamDate') || defaultExamDate;
let hasCustomExamDate = Boolean(localStorage.getItem('pulseExamDate'));

// Firebase config: replace with your own project's values to enable shared accounts.
// Until then the app works locally in each browser exactly as before.
const firebaseConfig = {
  apiKey: 'AIzaSyA7d94ptdbBVZe_x1wN3t8UWGF6UQHu2XM',
  authDomain: 'pulse-plan0.firebaseapp.com',
  projectId: 'pulse-plan0',
  storageBucket: 'pulse-plan0.firebasestorage.app',
  messagingSenderId: '1039692750417',
  appId: '1:1039692750417:web:4373b90a7139cd71bc2270'
};
let db = null;
let cloudEnabled = false;
if (typeof firebase !== 'undefined' && firebaseConfig.apiKey !== 'YOUR_API_KEY') {
  try {
    firebase.initializeApp(firebaseConfig);
    db = firebase.firestore();
    cloudEnabled = true;
  } catch (error) {
    console.warn('Cloud sync unavailable; using local browser storage.', error);
  }
}

let timerSeconds = 25 * 60;
let timerRunning = false;
let timerInterval = null;
let selectedTimerMinutes = 25;
let currentFilter = 'all';
let currentSyllabusFilter = 'all';
let authMode = hasRegisteredProfile() ? 'login' : 'register';

function loadProfile() {
  const profile = profiles.find(item => item.id === activeProfileId) || profiles[0];
  activeProfileId = profile.id;
  tasks = Array.isArray(profile.tasks) ? profile.tasks : [];
  chapterState = profile.chapterState || {};
  scheduleStartedAt = profile.scheduleStartedAt || isoToday;
}
function persistProfiles() {
  const profile = profiles.find(item => item.id === activeProfileId);
  if (!profile) return;
  profile.tasks = tasks;
  profile.chapterState = chapterState;
  profile.scheduleStartedAt = scheduleStartedAt;
  persistCloudProfile(profile);
  localStorage.setItem('pulseProfiles', JSON.stringify(profiles));
  localStorage.setItem('pulseActiveProfile', activeProfileId);
  localStorage.setItem('pulseSyllabusVersion', syllabusVersion);
}
loadProfile();

function hasRegisteredProfile() { return profiles.some(profile => profile.secret || profile.secretHash); }
function secretHash(value) { const text = String(value); let hash = 2166136261; for (let index = 0; index < text.length; index++) { hash ^= text.charCodeAt(index); hash = Math.imul(hash, 16777619); } return (hash >>> 0).toString(36); }
function profileDocId(name, secret) { return `aspirant_${String(name).trim().toLowerCase().replace(/[^a-z0-9]+/g, '_')}_${secretHash(secret)}`; }
function toLocalProfile(doc) { return { id: doc.id, name: doc.name, secretHash: doc.secretHash, tasks: Array.isArray(doc.tasks) ? doc.tasks : [], chapterState: doc.chapterState || {}, scheduleStartedAt: doc.scheduleStartedAt || isoToday }; }
function upsertProfile(profile) { const index = profiles.findIndex(item => item.id === profile.id); if (index >= 0) profiles[index] = { ...profiles[index], ...profile }; else profiles.push(profile); }
function persistCloudProfile(profile) {
  if (!cloudEnabled || !profile.secretHash) return;
  db.collection('aspirants').doc(profile.id).set({
    name: profile.name,
    secretHash: profile.secretHash,
    tasks: profile.tasks || [],
    chapterState: profile.chapterState || {},
    scheduleStartedAt: profile.scheduleStartedAt || isoToday,
    updatedAt: Date.now()
  }).catch(error => console.warn('Could not save progress to the cloud.', error));
}
async function refreshCloudProfiles() {
  if (!cloudEnabled) return;
  try {
    const snapshot = await db.collection('aspirants').get();
    const active = profiles.find(item => item.id === activeProfileId);
    profiles = snapshot.docs.map(doc => toLocalProfile({ id: doc.id, ...doc.data() }));
    if (active) {
      const current = profiles.find(item => item.id === active.id);
      if (current) { current.tasks = tasks; current.chapterState = chapterState; }
      else profiles.push(active);
    }
    persistProfiles();
    renderLeaderboard();
    renderCurrentUser();
  } catch (error) { console.warn('Could not refresh shared progress.', error); }
}

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const save = () => persistProfiles();
const saveSyllabus = () => persistProfiles();
const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
const formatDuration = (minutes) => Number(minutes) > 0 ? (minutes >= 60 ? `${Math.floor(minutes / 60)}h${minutes % 60 ? ` ${minutes % 60}m` : ''}` : `${minutes}m`) : 'Study block';
const formatDate = (date) => new Date(`${date}T12:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
function currentStreak() { const doneDates = new Set(tasks.filter(task => task.done).map(task => task.date)); let streak = 0; const cursor = new Date(`${isoToday}T12:00:00`); while (doneDates.has(new Date(cursor.getTime() - cursor.getTimezoneOffset() * 60000).toISOString().slice(0, 10))) { streak++; cursor.setDate(cursor.getDate() - 1); } return streak; }
const stateFor = (id) => chapterState[id] || { complete: false, topics: {}, pyqs: false };
const completedChapters = () => chapters.filter(chapter => stateFor(chapter.id).complete);
const remainingChapters = () => chapters.filter(chapter => !stateFor(chapter.id).complete);
const subjectPercent = (subject) => { const list = chapters.filter(chapter => chapter.subject === subject); return list.length ? Math.round(list.filter(chapter => stateFor(chapter.id).complete).length / list.length * 100) : 0; };

function setAuthMode(mode) {
  authMode = mode;
  $('#authEyebrow').textContent = mode === 'login' ? 'ASPIRANT LOGIN' : 'NEW ASPIRANT';
  $('#authTitle').textContent = mode === 'login' ? 'Welcome back.' : 'Create your space.';
  $('#authCopy').textContent = mode === 'login' ? (cloudEnabled ? 'Enter your name and secret number. Your progress follows you on any device.' : 'Enter your name and secret number to continue.') : (cloudEnabled ? 'Choose a name and any secret number. Your progress will be shared across devices.' : 'Choose a name and any secret number you will remember.');
  $('#authSubmit').textContent = mode === 'login' ? 'Log in' : 'Register';
  $('#authSwitch').textContent = mode === 'login' ? 'New aspirant? Register here' : 'Already registered? Log in';
  $('#authError').textContent = '';
  $('#authForm').reset();
}
function showAuth(mode = authMode) { document.body.classList.add('auth-locked'); setAuthMode(mode); $('#authName').focus(); }
function unlockProfile(profile) { activeProfileId = profile.id; localStorage.setItem('pulseAuthId', profile.id); loadProfile(); document.body.classList.remove('auth-locked'); render(); }
async function handleAuth(event) {
  event.preventDefault();
  const name = $('#authName').value.trim();
  const secret = $('#authNumber').value;
  if (!name || !secret) { $('#authError').textContent = 'Enter both fields.'; return; }
  $('#authSubmit').disabled = true;
  $('#authError').textContent = cloudEnabled ? 'Checking your account…' : '';
  try {
    if (cloudEnabled) {
      const id = profileDocId(name, secret);
      const doc = await db.collection('aspirants').doc(id).get();
      if (authMode === 'login') {
        if (!doc.exists) { $('#authError').textContent = 'Name or secret number is incorrect.'; return; }
        const profile = toLocalProfile({ id: doc.id, ...doc.data() });
        upsertProfile(profile);
        unlockProfile(profile);
        return;
      }
      if (doc.exists) { $('#authError').textContent = 'That aspirant name and secret are already registered.'; return; }
      const profile = { id, name, secretHash: secretHash(secret), tasks: [], chapterState: {}, scheduleStartedAt: isoToday };
      await db.collection('aspirants').doc(id).set({ ...profile, updatedAt: Date.now() });
      upsertProfile(profile);
      unlockProfile(profile);
      return;
    }
    if (authMode === 'login') {
      const profile = profiles.find(item => item.name === name && String(item.secret) === secret);
      if (!profile) { $('#authError').textContent = 'Name or secret number is incorrect.'; return; }
      unlockProfile(profile);
      return;
    }
    if (profiles.some(item => item.name === name && item.secret)) { $('#authError').textContent = 'That aspirant name is already registered.'; return; }
    let profile = profiles.find(item => item.id === activeProfileId && !item.secret);
    if (!profile || hasRegisteredProfile()) { profile = { id: `aspirant-${Date.now()}`, name, tasks: [], chapterState: {}, scheduleStartedAt: isoToday }; profiles.push(profile); }
    profile.name = name;
    profile.secret = secret;
    activeProfileId = profile.id;
    persistProfiles();
    unlockProfile(profile);
  } catch (error) {
    console.warn('Authentication failed.', error);
    $('#authError').textContent = 'Could not reach the shared account service. Try again.';
  } finally {
    $('#authSubmit').disabled = false;
  }
}

function render() {
  ensureAutomaticSchedule();
  const completedTasks = tasks.filter(task => task.done).length;
  const completedMinutes = tasks.filter(task => task.done && Number(task.duration) > 0).reduce((sum, task) => sum + Number(task.duration), 0);
  $('#todayLabel').textContent = today.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
  $('#weeklyProgress').textContent = tasks.length ? `${Math.round(completedTasks / tasks.length * 100)}%` : '0%';
  $('#weeklyBar').style.width = tasks.length ? `${Math.round(completedTasks / tasks.length * 100)}%` : '0%';
  $('#studyTime').textContent = completedMinutes ? `${Math.floor(completedMinutes / 60)}h ${String(completedMinutes % 60).padStart(2, '0')}m` : '0h 00m';
  $('#completedCount').textContent = completedTasks;
  $('#taskCountText').textContent = `of ${tasks.length} this week`;
  const streak = currentStreak();
  $('#streakValue').textContent = `${streak} day streak`;
  $('#examDateText').textContent = `${hasCustomExamDate ? 'Exam' : 'Expected'} · ${formatDate(examDate)}`;
  $('#syllabusExamDate').textContent = formatDate(examDate).toUpperCase();
  renderTasks();
  renderSubjects();
  renderProgress();
  renderSyllabus();
  renderGoalAndPace();
  renderTodayTarget();
  renderThreeDayRoute();
  renderCurrentUser();
  renderLeaderboard();
  updateCountdown();
}

function taskMarkup(task) {
  const taskDate = task.date === isoToday ? 'Today' : formatDate(task.date);
  const carry = task.carried && !task.done ? ' · LACKING BEHIND' : '';
  const meta = `${taskDate} · ${formatDuration(task.duration)}${carry}`;
  const action = task.system ? '<span class="task-lock">LOCKED</span>' : `<button class="task-delete" data-delete="${task.id}" aria-label="Delete ${escapeHtml(task.title)}">×</button>`;
  return `<div class="task-item ${task.system ? 'system-task' : 'personal-task'} ${task.carried && !task.done ? 'carried-task' : ''}"><button class="task-check ${task.done ? 'done' : ''}" data-toggle="${task.id}" aria-label="Mark ${escapeHtml(task.title)} ${task.done ? 'pending' : 'complete'}">${task.done ? '✓' : ''}</button><div class="task-copy"><strong>${escapeHtml(task.title)}</strong><small>${escapeHtml(meta)}</small></div><span class="subject-tag">${escapeHtml(task.subject)}</span>${action}</div>`;
}
function renderTasks() {
  const todayTasks = tasks.filter(task => task.date === isoToday);
  $('#todayTasks').innerHTML = todayTasks.length ? todayTasks.map(taskMarkup).join('') : '<div class="empty-state">No study blocks logged for today.</div>';
  let filtered = tasks;
  if (currentFilter === 'today') filtered = tasks.filter(task => task.date === isoToday);
  if (currentFilter === 'pending') filtered = tasks.filter(task => !task.done);
  if (currentFilter === 'done') filtered = tasks.filter(task => task.done);
  $('#allTasks').innerHTML = filtered.length ? filtered.map(taskMarkup).join('') : '<div class="empty-state">No tasks here yet.</div>';
  $('#planTaskTotal').textContent = `${filtered.length} task${filtered.length === 1 ? '' : 's'}`;
  $$('[data-toggle]').forEach(button => button.addEventListener('click', () => { const task = tasks.find(item => String(item.id) === String(button.dataset.toggle)); if (!task) return; task.done = !task.done; if (task.system && task.chapterId) { const chapter = chapters.find(item => item.id === task.chapterId); const state = stateFor(task.chapterId); const next = { ...state }; if (task.taskKind === 'topic') next.topics = { ...state.topics, [task.topicIndex]: task.done }; if (task.taskKind === 'pyq') next.pyqs = task.done; next.complete = chapter ? chapter.topics.every((_, index) => next.topics[index]) && next.pyqs : false; next.completedAt = next.complete ? isoToday : null; chapterState[task.chapterId] = next; } save(); render(); }));
  $$('[data-delete]').forEach(button => button.addEventListener('click', () => { const task = tasks.find(item => String(item.id) === String(button.dataset.delete)); if (!task || task.system) return; tasks = tasks.filter(item => String(item.id) !== String(task.id)); save(); render(); }));
}
function renderSubjects() {
  $('#subjectGrid').innerHTML = ['Biology', 'Chemistry', 'Physics'].map(subject => { const percent = subjectPercent(subject); return `<div class="subject-card"><div class="subject-card-top"><span class="subject-name">${subject}</span><span class="subject-percent">${percent}%</span></div><div class="subject-bar"><i style="width:${percent}%"></i></div></div>`; }).join('');
}
function renderProgress() {
  const goal = Math.round(completedChapters().length / chapters.length * 100);
  $('#goalPercent').textContent = `${goal}%`;
  $('.goal-ring').style.background = `conic-gradient(#252624 ${goal}%, #deded9 ${goal}%)`;
  $('#progressSubjects').innerHTML = ['Biology', 'Chemistry', 'Physics'].map(subject => { const percent = subjectPercent(subject); return `<div class="progress-line"><span>${subject}</span><div class="subject-bar"><i style="width:${percent}%"></i></div><strong>${percent}%</strong></div>`; }).join('');
  const dates = Array.from({ length: 7 }, (_, index) => { const date = new Date(today); date.setDate(today.getDate() - (6 - index)); return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10); });
  const studyHours = dates.map(date => tasks.filter(task => task.done && task.date === date).reduce((sum, task) => sum + (Number(task.duration) || 0), 0) / 60);
  const maxHours = Math.max(...studyHours, 1);
  $('#barChart').innerHTML = studyHours.map((hours, index) => `<i class="chart-bar ${index === 6 ? 'today' : ''}" style="height:${hours ? Math.max(5, hours / maxHours * 100) : 0}%" title="${hours.toFixed(1)} hours"></i>`).join('');
  $('.chart-labels').innerHTML = dates.map(date => `<span>${new Date(`${date}T12:00:00`).toLocaleDateString('en-IN', { weekday: 'short' })}</span>`).join('');
}

function renderSyllabus() {
  const completed = completedChapters().length;
  $('#syllabusProgressText').textContent = `${completed} / ${chapters.length} complete`;
  const filtered = currentSyllabusFilter === 'all' ? chapters : chapters.filter(chapter => chapter.subject === currentSyllabusFilter);
  $('#syllabusChecklist').innerHTML = filtered.map((chapter, index) => {
    const state = stateFor(chapter.id);
    const topicCount = chapter.topics.filter((_, topicIndex) => state.topics[topicIndex]).length;
    return `<details class="chapter-card ${state.complete ? 'is-complete' : ''}" data-chapter-card="${chapter.id}"><summary><span class="chapter-number">${String(index + 1).padStart(2, '0')}</span><span class="chapter-heading"><strong>${escapeHtml(chapter.title)}</strong><small>${chapter.class} · ${chapter.subject}</small></span><span class="chapter-meta">~${chapter.hours}h first pass<br>${topicCount}/${chapter.topics.length} · ${state.pyqs ? 'PYQs ✓' : 'PYQs —'}</span><span class="summary-mark">${state.complete ? '✓' : '+'}</span></summary><div class="chapter-body"><p class="chapter-time">Rough average: <strong>~${chapter.hours} focused hours</strong> for a first pass with notes and examples.</p><label class="chapter-complete"><input type="checkbox" data-chapter-complete="${chapter.id}" ${state.complete ? 'checked' : ''} /> Mark chapter complete</label><p class="topic-label">TOPICS</p><div class="topic-list">${chapter.topics.map((topic, topicIndex) => `<label class="topic-row"><input type="checkbox" data-topic-chapter="${chapter.id}" data-topic-index="${topicIndex}" ${state.topics[topicIndex] ? 'checked' : ''} /><span>${escapeHtml(topic)}</span></label>`).join('')}</div><label class="pyq-row"><input type="checkbox" data-pyq="${chapter.id}" ${state.pyqs ? 'checked' : ''} /><span>PYQs completed for this chapter</span></label></div></details>`;
  }).join('');
  const openIds = new Set($$('[data-chapter-card][open]').map(card => card.dataset.chapterCard));
  $$('[data-chapter-card]').forEach(card => { if (openIds.has(card.dataset.chapterCard)) card.open = true; });
  $$('[data-chapter-complete]').forEach(input => input.addEventListener('change', () => { updateChapter(input.dataset.chapterComplete, { complete: input.checked }); }));
  $$('[data-pyq]').forEach(input => input.addEventListener('change', () => { updateChapter(input.dataset.pyq, { pyqs: input.checked }); }));
  $$('[data-topic-chapter]').forEach(input => input.addEventListener('change', () => { const state = stateFor(input.dataset.topicChapter); updateChapter(input.dataset.topicChapter, { topics: { ...state.topics, [input.dataset.topicIndex]: input.checked } }); }));
  renderEstimate();
}
function updateChapter(id, patch) { const next = { ...stateFor(id), ...patch }; if (Object.prototype.hasOwnProperty.call(patch, 'complete')) next.completedAt = patch.complete ? isoToday : null; chapterState[id] = next; saveSyllabus(); render(); const card = document.querySelector(`[data-chapter-card="${id}"]`); if (card) card.open = true; }
function renderEstimate() {
  const left = remainingChapters().length;
  const completed = completedChapters().length;
  const remainingHours = remainingChapters().reduce((sum, chapter) => sum + chapter.hours, 0);
  const days = daysToExam();
  $('#remainingChapters').textContent = left;
  $('#remainingHours').textContent = `${remainingHours}h`;
  $('#examDaysLeft').textContent = left ? days : '—';
  if (left === 0) { $('#estimateHeadline').textContent = 'Syllabus complete'; $('#estimateCopy').textContent = 'Every chapter is marked complete.'; }
  else { const finish = new Date(today.getTime() + days * 86400000); $('#estimateHeadline').textContent = `~${days} days`; $('#estimateCopy').textContent = `Automatic route reaches a first pass around ${finish.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}.`; }
  renderDailyPlan();
}
function chapterTopicIndexes(chapter) { const state = stateFor(chapter.id); return chapter.topics.map((_, index) => index).filter(index => !state.topics[index]); }
function buildDailyRoute(list = orderedRemainingChapters(), budget = dailyCapacityHours()) {
  const selected = list.slice(0, 2);
  const route = [];
  let budgetLeft = budget;
  selected.forEach((chapter, chapterIndex) => {
    const indexes = chapterTopicIndexes(chapter);
    if (!indexes.length) {
      if (!stateFor(chapter.id).pyqs) route.push({ chapter, kind: 'pyq', title: `PYQs — ${chapter.title}`, duration: 45 });
      return;
    }
    const topicHours = chapter.hours / chapter.topics.length;
    const allocation = chapterIndex === 0 ? budget * .62 : Math.max(topicHours, budgetLeft);
    const count = Math.min(indexes.length, Math.max(1, Math.floor(allocation / topicHours)));
    indexes.slice(0, count).forEach(topicIndex => route.push({ chapter, kind: 'topic', topicIndex, title: `${chapter.title} — ${chapter.topics[topicIndex]}`, duration: Math.max(30, Math.round(topicHours * 60 / 5) * 5) }));
    budgetLeft -= count * topicHours;
    if (!stateFor(chapter.id).pyqs) route.push({ chapter, kind: 'pyq', title: `PYQs — ${chapter.title}`, duration: 45 });
  });
  return route;
}
function renderDailyPlan() {
  const route = tasks.filter(task => task.date === isoToday && task.system);
  $('#dailyPlan').innerHTML = route.length ? route.map((task, index) => `<div class="daily-block ${task.carried && !task.done ? 'daily-block-behind' : ''} ${task.taskKind === 'pyq' ? 'daily-pyq' : ''}"><span class="daily-block-index">${String(index + 1).padStart(2, '0')}</span><div><strong>${escapeHtml(task.title.replace(/^Finish /, ''))}</strong><small>${task.subject} · ${task.carried && !task.done ? 'carried forward — lacking behind' : task.taskKind === 'pyq' ? 'PYQs block' : 'subtopic block'}</small></div><time>${task.done ? 'Done' : formatDuration(task.duration)}</time></div>`).join('') : (remainingChapters().length ? '<div class="empty-state">The automatic route is being calculated.</div>' : '<div class="empty-state">All chapters are checked.</div>');
}
function renderTodayTarget() {
  const route = tasks.filter(task => task.date === isoToday && task.system);
  const chaptersInRoute = new Set(route.map(task => task.chapterId)).size;
  const topicBlocks = route.filter(task => task.taskKind === 'topic').length;
  const pyqBlocks = route.filter(task => task.taskKind === 'pyq').length;
  const totalMinutes = route.reduce((sum, task) => sum + (Number(task.duration) || 0), 0);
  const remainingTasks = route.filter(task => !task.done).length;
  const doneTasks = route.length - remainingTasks;
  const remainingMinutes = route.filter(task => !task.done).reduce((sum, task) => sum + (Number(task.duration) || 0), 0);
  const timeLabel = totalMinutes ? formatDuration(totalMinutes) : '—';
  $('#todayTargetChapters').textContent = chaptersInRoute || '0';
  $('#todayTargetTopics').textContent = topicBlocks || '0';
  $('#todayTargetPyqs').textContent = pyqBlocks || '0';
  $('#todayTargetHours').textContent = timeLabel;
  if (!route.length && !remainingChapters().length) {
    $('#todayTargetHeadline').textContent = 'Today’s target is complete.';
    $('#todayTargetCopy').textContent = 'Your first pass is finished. Use this space for revision, mocks, and error review.';
  } else if (!route.length) {
    $('#todayTargetHeadline').textContent = 'Your route is being prepared.';
    $('#todayTargetCopy').textContent = 'The automatic study blocks will appear here in a moment.';
  } else if (!remainingTasks) {
    $('#todayTargetHeadline').textContent = 'Target complete. Protect the momentum.';
    $('#todayTargetCopy').textContent = `${doneTasks} locked blocks finished across ${chaptersInRoute} chapter touchpoint${chaptersInRoute === 1 ? '' : 's'}.`;
  } else {
    $('#todayTargetHeadline').textContent = `Finish ${remainingTasks} block${remainingTasks === 1 ? '' : 's'} across ${chaptersInRoute} chapter touchpoint${chaptersInRoute === 1 ? '' : 's'}.`;
    $('#todayTargetCopy').textContent = `${doneTasks ? `${doneTasks} complete · ` : ''}${formatDuration(remainingMinutes)} of locked work remains today.`;
  }
}
function renderThreeDayRoute() {
  const remaining = orderedRemainingChapters();
  if (!remaining.length) { $('#threeDayRoute').innerHTML = '<div class="empty-state">Three-day sprint complete. Use the time for revision and mocks.</div>'; return; }
  const rows = [0, 1, 2].map(dayIndex => {
    const start = Math.min(dayIndex * 2, Math.max(0, remaining.length - 2));
    const dayChapters = remaining.slice(start, start + 2);
    const dayLabel = dayIndex === 0 ? 'TODAY' : dayIndex === 1 ? 'TOMORROW' : 'DAY 03';
    const names = dayChapters.map(chapter => { const indexes = chapterTopicIndexes(chapter); const topic = indexes.length ? chapter.topics[indexes[0]] : 'PYQs'; return `${chapter.title} · ${topic}`; });
    return `<div class="sprint-day"><span class="sprint-day-label">${dayLabel}</span><div><strong>${names.length ? names.map(escapeHtml).join(' + ') : 'Revision block'}</strong><small>${dayChapters.length ? 'Two chapter touchpoints · subtopics first · PYQs after the block' : 'No remaining first-pass chapters'}</small></div><span class="sprint-status">${dayIndex === 0 ? 'NOW' : 'UP NEXT'}</span></div>`;
  }).join('');
  $('#threeDayRoute').innerHTML = rows;
}
function monthLabel(month) { return new Date(`${month}-01T12:00:00`).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }); }
function chaptersDoneInMonth(month) { return chapters.filter(chapter => stateFor(chapter.id).complete && stateFor(chapter.id).completedAt && stateFor(chapter.id).completedAt.startsWith(month)).length; }
function daysToExam() { return Math.max(1, Math.ceil((new Date(`${examDate}T14:00:00`).getTime() - Date.now()) / 86400000)); }
function routeHoursPerDay() { const hours = remainingChapters().reduce((sum, chapter) => sum + chapter.hours, 0); return hours ? hours / daysToExam() : 0; }
function dailyCapacityHours() { return remainingChapters().length ? Math.max(6, routeHoursPerDay()) : 0; }
function monthDaysRemaining() { const monthDate = new Date(`${isoToday.slice(0, 7)}-01T12:00:00`); const daysInMonth = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0).getDate(); return Math.max(1, daysInMonth - today.getDate() + 1); }
function chaptersForHours(list, budget, maxCount = 3) { if (!list.length) return []; const chosen = []; let total = 0; for (const chapter of list) { if (!chosen.length || (chosen.length < maxCount && total + chapter.hours <= budget * 1.15)) { chosen.push(chapter); total += chapter.hours; } if (total >= budget) break; } return chosen; }
function orderedRemainingChapters() { const order = ['Physics', 'Chemistry', 'Biology']; const offset = Math.floor((Date.now() - new Date(`${examDate}T14:00:00`).getTime()) / 86400000) % 3; return remainingChapters().slice().sort((a, b) => { const aOrder = (order.indexOf(a.subject) - offset + 3) % 3; const bOrder = (order.indexOf(b.subject) - offset + 3) % 3; return aOrder - bOrder; }); }
function automaticMonthlyTarget() { const list = orderedRemainingChapters(); const budget = dailyCapacityHours() * monthDaysRemaining(); return chaptersForHours(list, budget, list.length).length; }
function ensureAutomaticSchedule() {
  let changed = false;
  tasks.forEach(task => {
    if (task.system && !task.taskKind) { task.archived = true; changed = true; }
    if (task.system && task.chapterId && stateFor(task.chapterId).complete && !task.done) { task.done = true; changed = true; }
    if (!task.done && task.date < isoToday) { task.originalDate = task.originalDate || task.date; task.date = isoToday; task.carried = true; changed = true; }
  });
  tasks = tasks.filter(task => !task.archived);
  const hasSystemToday = tasks.some(task => task.system && task.date === isoToday);
  if (!hasSystemToday && remainingChapters().length) {
    const route = buildDailyRoute();
    route.forEach((item, index) => tasks.push({ id: `system-${Date.now()}-${index}`, title: item.title, subject: item.chapter.subject, duration: item.duration, date: isoToday, done: false, system: true, locked: true, chapterId: item.chapter.id, taskKind: item.kind, topicIndex: item.topicIndex ?? null, carried: false }));
    if (route.length) changed = true;
  }
  if (changed) persistProfiles();
}
function renderGoalAndPace() {
  const banner = $('#paceBanner');
  const month = isoToday.slice(0, 7);
  const target = automaticMonthlyTarget();
  const done = chaptersDoneInMonth(month);
  const planElapsedDays = Math.max(0, Math.floor((new Date(`${isoToday}T12:00:00`) - new Date(`${scheduleStartedAt}T12:00:00`)) / 86400000));
  const expected = target ? target * planElapsedDays / Math.max(1, monthDaysRemaining()) : 0;
  const behind = Math.max(0, Math.ceil(expected - done));
  const progress = target ? Math.min(100, Math.round(done / target * 100)) : 0;
  const dailyHours = dailyCapacityHours();
  const dailyRoute = buildDailyRoute();
  const dailyChapterCount = new Set(dailyRoute.map(item => item.chapter.id)).size;
  $('#autoGoalHeadline').textContent = target ? `${target} chapters is the month’s load.` : 'Syllabus complete.';
  $('#autoGoalCopy').textContent = target ? `Calculated from ${remainingChapters().length} unfinished chapters, their rough hours, and the exam countdown.` : 'There is no remaining first-pass syllabus.';
  $('#autoMonthTarget').textContent = target || '0';
  $('#autoDailyTarget').textContent = dailyChapterCount || '0';
  $('#autoDailyHours').textContent = dailyHours ? `${dailyHours.toFixed(1)}h` : '0h';
  $('#goalMonthLabel').textContent = monthLabel(month).toUpperCase();
  $('#goalProgressText').textContent = `${done} / ${target} chapters`;
  $('#goalProgressCopy').textContent = target ? `${Math.max(0, target - done)} left in the automatic route.` : 'No chapters left.';
  $('#goalProgressBar').style.width = `${progress}%`;
  banner.classList.remove('pace-neutral', 'pace-behind', 'pace-normal', 'pace-fast');
  if (!target) {
    $('#paceLabel').textContent = 'COMPLETE';
    $('#paceCopy').textContent = 'Every current chapter is complete.';
    $('#paceBannerText').textContent = 'SYLLABUS COMPLETE — KEEP REVISING';
    $('#paceBannerCopy').textContent = 'No first-pass chapters remain.';
    $('#paceBannerValue').textContent = '80/80';
    banner.classList.add('pace-fast');
  } else if (tasks.some(task => task.carried && !task.done) || behind > 0) {
    $('#paceLabel').textContent = 'FALLING BEHIND';
    const carried = tasks.filter(task => task.carried && !task.done).length;
    const count = Math.max(behind, carried);
    $('#paceCopy').textContent = `${count} item${count === 1 ? '' : 's'} need catching up.`;
    $('#paceBannerText').textContent = carried ? `YOU’RE FALLING BEHIND — ${count} ITEM${count === 1 ? '' : 'S'} CARRIED FORWARD` : `YOU’RE FALLING BEHIND — ${count} CHAPTER${count === 1 ? '' : 'S'} TO CATCH UP`;
    $('#paceBannerCopy').textContent = carried ? 'Finish the carried route before adding more personal tasks.' : 'Keep today’s locked route moving before the day closes.';
    $('#paceBannerValue').textContent = `${done}/${target}`;
    banner.classList.add('pace-behind');
  } else if (done >= target && target > 0) {
    $('#paceLabel').textContent = 'AHEAD';
    $('#paceCopy').textContent = 'Automatic monthly load complete. Keep the lead.';
    $('#paceBannerText').textContent = 'MONTHLY TARGET COMPLETE — KEEP THE LEAD';
    $('#paceBannerCopy').textContent = `${done} chapters completed in ${monthLabel(month)}.`;
    $('#paceBannerValue').textContent = `${done}/${target}`;
    banner.classList.add('pace-fast');
  } else if (done > expected * 1.15) {
    $('#paceLabel').textContent = 'FAST';
    $('#paceCopy').textContent = 'You are ahead of the pace needed for this month.';
    $('#paceBannerText').textContent = 'YOU’RE AHEAD — KEEP THE PRESSURE ON';
    $('#paceBannerCopy').textContent = `${done} chapters completed · ${target - done} left.`;
    $('#paceBannerValue').textContent = `${done}/${target}`;
    banner.classList.add('pace-fast');
  } else {
    $('#paceLabel').textContent = 'NORMAL';
    $('#paceCopy').textContent = `${target - done} chapters left in this month’s automatic load.`;
    $('#paceBannerText').textContent = 'PACE IS NORMAL — KEEP MOVING';
    $('#paceBannerCopy').textContent = `${done} completed · ${target - done} remaining this month.`;
    $('#paceBannerValue').textContent = `${done}/${target}`;
    banner.classList.add('pace-normal');
  }
  $('#paceMeter').style.width = `${progress}%`;
  $('#paceDot').className = `pace-dot ${banner.className.replace('pace-banner ', '')}`;
}
function renderCurrentUser() {
  const profile = profiles.find(item => item.id === activeProfileId);
  $('#currentUserName').textContent = profile ? profile.name : 'Aspirant';
}
function profileStats(profile) {
  const profileState = profile.chapterState || {};
  const complete = chapters.filter(chapter => profileState[chapter.id]?.complete).length;
  const minutes = (profile.tasks || []).filter(task => task.done).reduce((sum, task) => sum + (Number(task.duration) || 0), 0);
  return { complete, minutes, percent: Math.round(complete / chapters.length * 100) };
}
function renderLeaderboard() {
  const ranked = profiles.map(profile => ({ profile, stats: profileStats(profile) })).sort((a, b) => b.stats.complete - a.stats.complete || b.stats.minutes - a.stats.minutes);
  const activeStats = profileStats({ chapterState, tasks });
  $('#leaderboardMode').textContent = cloudEnabled ? 'Synced across devices' : 'This browser only';
  $('#leaderboardList').innerHTML = ranked.map(({ profile, stats }, index) => {
    const gap = stats.complete - activeStats.complete;
    const note = profile.id === activeProfileId ? 'Current aspirant' : gap > 0 ? `${gap} chapters ahead of you` : gap < 0 ? `${Math.abs(gap)} chapters behind you` : 'Same chapter count';
    const detail = ['Physics', 'Chemistry', 'Biology'].map(subject => {
      const list = chapters.filter(chapter => chapter.subject === subject);
      const done = list.filter(chapter => profile.chapterState?.[chapter.id]?.complete).length;
      const percent = list.length ? Math.round(done / list.length * 100) : 0;
      return `<div class="progress-line"><span>${subject}</span><div class="subject-bar"><i style="width:${percent}%"></i></div><strong>${percent}%</strong></div>`;
    }).join('');
    return `<details class="leader-row ${profile.id === activeProfileId ? 'is-active' : ''}"><summary><div class="rank-number">${String(index + 1).padStart(2, '0')}</div><div class="leader-main"><div class="leader-top"><strong>${escapeHtml(profile.name)}</strong><span>${stats.complete}/${chapters.length} chapters</span></div><div class="leader-bar"><i style="width:${stats.percent}%"></i></div><small>${note} · ${stats.minutes ? `${(stats.minutes / 60).toFixed(1)}h logged` : 'no logged study time'}</small></div><span class="leader-status">${profile.id === activeProfileId ? 'Current' : cloudEnabled ? 'View' : 'Locked'}</span></summary><div class="leader-detail"><span class="detail-hint">SUBJECT COVERAGE · TAP ROW TO CLOSE</span>${detail}</div></details>`;
  }).join('') + (ranked.length <= 1 ? `<div class="empty-state">${cloudEnabled ? 'Open this site on your friend’s device and register there — their progress will appear here automatically.' : 'Register another aspirant to compare real progress in this browser.'}</div>` : '');
}
function addProfile() { showAuth('register'); }

function openTaskDialog() { $('#taskDate').value = isoToday; $('#taskDialog').showModal(); $('#taskTitle').focus(); }
['#addTaskButton', '#addTaskButtonBottom', '#addTaskButtonPlan'].forEach(id => $(id).addEventListener('click', openTaskDialog));
$('#closeDialog').addEventListener('click', () => $('#taskDialog').close());
$('#taskForm').addEventListener('submit', (event) => { event.preventDefault(); tasks.push({ id: Date.now(), title: $('#taskTitle').value.trim(), subject: $('#taskSubject').value, duration: Number($('#taskDuration').value), date: $('#taskDate').value, done: false, system: false }); save(); $('#taskForm').reset(); $('#taskDialog').close(); render(); });
$$('[data-view]').forEach(button => button.addEventListener('click', () => { const view = button.dataset.view; $$('.nav-link').forEach(nav => nav.classList.toggle('active', nav.dataset.view === view)); $$('.view').forEach(item => item.classList.toggle('active', item.id === `${view}View`)); if (view === 'aspirants') refreshCloudProfiles(); window.scrollTo({ top: 0, behavior: 'smooth' }); }));
$$('[data-filter]').forEach(button => button.addEventListener('click', () => { currentFilter = button.dataset.filter; $$('[data-filter]').forEach(filter => filter.classList.toggle('active', filter === button)); renderTasks(); }));
$$('[data-syllabus-filter]').forEach(button => button.addEventListener('click', () => { currentSyllabusFilter = button.dataset.syllabusFilter; $$('[data-syllabus-filter]').forEach(filter => filter.classList.toggle('active', filter === button)); renderSyllabus(); }));
$('#addUserButtonPage').addEventListener('click', addProfile);
$('#authForm').addEventListener('submit', handleAuth);
$('#authSwitch').addEventListener('click', () => setAuthMode(authMode === 'login' ? 'register' : 'login'));
$('#logoutButton').addEventListener('click', () => { localStorage.removeItem('pulseAuthId'); showAuth(hasRegisteredProfile() ? 'login' : 'register'); });
$('#refreshLeaderboardButton').addEventListener('click', () => refreshCloudProfiles());

function updateTimer() { const minutes = Math.floor(timerSeconds / 60); const seconds = timerSeconds % 60; $('#timerDisplay').textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`; }
function resetTimer() { clearInterval(timerInterval); timerRunning = false; timerSeconds = selectedTimerMinutes * 60; $('#timerButton').textContent = 'Start focus'; $('#timerStatus').textContent = 'Ready when you are.'; updateTimer(); }
$('#timerButton').addEventListener('click', () => { timerRunning = !timerRunning; $('#timerButton').textContent = timerRunning ? 'Pause focus' : 'Resume focus'; $('#timerStatus').textContent = timerRunning ? 'Stay with it. You’re doing great.' : 'Paused for a moment.'; if (timerRunning) timerInterval = setInterval(() => { if (timerSeconds <= 0) { clearInterval(timerInterval); timerRunning = false; $('#timerButton').textContent = 'Start focus'; $('#timerStatus').textContent = 'Session complete. Take a short break!'; return; } timerSeconds--; updateTimer(); }, 1000); else clearInterval(timerInterval); });
$('#resetTimerButton').addEventListener('click', resetTimer);
$$('.preset').forEach(preset => preset.addEventListener('click', () => { $$('.preset').forEach(item => item.classList.remove('active')); preset.classList.add('active'); selectedTimerMinutes = Number(preset.dataset.minutes); $('#customTimerMinutes').value = ''; resetTimer(); }));
$('#applyTimerButton').addEventListener('click', () => { const minutes = Number($('#customTimerMinutes').value); if (!minutes || minutes < 1 || minutes > 180) return; selectedTimerMinutes = Math.round(minutes); $$('.preset').forEach(item => item.classList.remove('active')); resetTimer(); $('#timerStatus').textContent = `${selectedTimerMinutes}-minute focus ready.`; });

function updateCountdown() { const target = new Date(`${examDate}T14:00:00`).getTime(); const remaining = Math.max(0, target - Date.now()); const days = Math.floor(remaining / 86400000); const hours = Math.floor((remaining % 86400000) / 3600000); const minutes = Math.floor((remaining % 3600000) / 60000); const seconds = Math.floor((remaining % 60000) / 1000); $('#daysLeft').textContent = days; setCountdownUnit('#hoursLeft', String(hours).padStart(2, '0')); setCountdownUnit('#minutesLeft', String(minutes).padStart(2, '0')); setCountdownUnit('#secondsLeft', String(seconds).padStart(2, '0')); }
function setCountdownUnit(selector, value) { const element = $(selector); if (element.textContent === value) return; element.textContent = value; element.classList.remove('is-ticking'); void element.offsetWidth; element.classList.add('is-ticking'); }
function setExamDate() { const value = prompt('Enter your NEET exam date (YYYY-MM-DD):', examDate); if (value && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(new Date(`${value}T12:00:00`).getTime())) { examDate = value; hasCustomExamDate = true; localStorage.setItem('pulseExamDate', examDate); render(); } }
$('#setDateButton').addEventListener('click', setExamDate);
$('#daysLeft').addEventListener('click', setExamDate);
$('#addDailyPlanButton').addEventListener('click', () => { ensureAutomaticSchedule(); render(); $('#addDailyPlanButton').textContent = 'Automatic route refreshed ✓'; setTimeout(() => { $('#addDailyPlanButton').textContent = 'Refresh automatic route'; }, 1800); });
$('#resetButton').addEventListener('click', () => { if (confirm('Reset this aspirant’s tasks, chapter checklist, goals, and progress?')) { tasks = []; chapterState = {}; scheduleStartedAt = isoToday; persistProfiles(); render(); } });
$('#themeButton').addEventListener('click', () => { document.body.classList.toggle('soft-mode'); });
function checkForNewDay() { const liveToday = new Date(); const liveIso = new Date(liveToday.getTime() - liveToday.getTimezoneOffset() * 60000).toISOString().slice(0, 10); if (liveIso !== isoToday) { today = liveToday; isoToday = liveIso; ensureAutomaticSchedule(); render(); } }

async function initApp() {
  if (cloudEnabled) {
    try {
      const snapshot = await db.collection('aspirants').get();
      const shared = snapshot.docs.map(doc => toLocalProfile({ id: doc.id, ...doc.data() }));
      const sharedIds = new Set(shared.map(item => item.id));
      for (const profile of profiles) {
        if (!profile.secret && !profile.secretHash) continue;
        const id = profile.secret ? profileDocId(profile.name, profile.secret) : profile.id;
        if (sharedIds.has(id)) continue;
        const payload = {
          name: profile.name,
          secretHash: profile.secret ? secretHash(profile.secret) : profile.secretHash,
          tasks: Array.isArray(profile.tasks) ? profile.tasks : [],
          chapterState: profile.chapterState || {},
          scheduleStartedAt: profile.scheduleStartedAt || isoToday,
          updatedAt: Date.now()
        };
        await db.collection('aspirants').doc(id).set(payload);
        profile.id = id;
        profile.secretHash = payload.secretHash;
        shared.push(toLocalProfile({ id, ...payload }));
        sharedIds.add(id);
      }
      profiles = shared;
      localStorage.setItem('pulseProfiles', JSON.stringify(profiles));
    } catch (error) { console.warn('Using saved local profiles.', error); }
  }
  const savedAuthId = localStorage.getItem('pulseAuthId');
  const savedAuthProfile = profiles.find(profile => profile.id === savedAuthId && (profile.secret || profile.secretHash));
  if (savedAuthProfile) { activeProfileId = savedAuthProfile.id; loadProfile(); document.body.classList.remove('auth-locked'); }
  else { showAuth(hasRegisteredProfile() ? 'login' : 'register'); }
  render();
  updateTimer();
}
initApp();
setInterval(updateCountdown, 1000);
setInterval(checkForNewDay, 30000);
setInterval(refreshCloudProfiles, 20000);
