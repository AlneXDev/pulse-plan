const defaultExamDate = '2027-05-02';
const defaultSyllabusTargetDate = '2027-02-01';
const syllabusVersion = 'chapters-v2';
const scheduleVersion = 8;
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
function safeJsonParse(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.warn(`Ignoring corrupted localStorage key "${key}".`, error);
    return fallback;
  }
}
const storedTasks = safeJsonParse('pulseTasks', null);
const oldDemoIds = new Set([1, 2, 3, 4, 5]);
const legacyTasks = Array.isArray(storedTasks) ? storedTasks.filter(task => !oldDemoIds.has(task.id)) : [];
const legacyChapterState = localStorage.getItem('pulseSyllabusVersion') === syllabusVersion ? safeJsonParse('pulseSyllabus', {}) : {};
const storedProfiles = safeJsonParse('pulseProfiles', null);
let profiles = Array.isArray(storedProfiles) && storedProfiles.length ? storedProfiles : [{ id: 'aspirant-1', name: 'You', tasks: legacyTasks, chapterState: legacyChapterState, scheduleStartedAt: isoToday }];
let activeProfileId = localStorage.getItem('pulseActiveProfile') || profiles[0].id;
let tasks = [];
let chapterState = {};
let mockTests = [];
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
let auth = null;
let cloudEnabled = false;
if (typeof firebase !== 'undefined' && firebaseConfig.apiKey !== 'YOUR_API_KEY') {
  try {
    firebase.initializeApp(firebaseConfig);
    db = firebase.firestore();
    auth = typeof firebase.auth === 'function' ? firebase.auth() : null;
    cloudEnabled = Boolean(db && auth);
  } catch (error) {
    console.warn('Cloud sync unavailable; using local browser storage.', error);
  }
}

let selectedTimerMinutes = Number(localStorage.getItem('pulseTimerMinutes')) || 25;
let timerSeconds = selectedTimerMinutes * 60;
let timerRunning = false;
let timerInterval = null;
let currentFilter = 'all';
let currentSyllabusFilter = 'all';
let currentSyllabusStatus = 'all';
let currentSyllabusClass = 'all';
let currentSyllabusQuery = '';
let currentNotesQuery = '';
let authMode = hasRegisteredProfile() ? 'login' : 'register';
let planSettings = settingsFor(null);
const storedNotes = safeJsonParse('pulseNotes', null);
let notes = Array.isArray(storedNotes) ? storedNotes : [];
let activeNoteId = null;
let notesUnsub = null;
let themeMode = localStorage.getItem('pulseThemeMode') || 'auto';
let sidebarCollapsed = localStorage.getItem('pulseSidebarCollapsed') === '1';

function safeSetStorage(key, value) {
  try { localStorage.setItem(key, value); return true; }
  catch (error) { console.warn(`Could not save localStorage key "${key}".`, error); return false; }
}
function loadDirtyIds() {
  const arr = safeJsonParse('pulseDirtyProfiles', []);
  return new Set(Array.isArray(arr) ? arr.map(String) : []);
}
function markProfileDirty(id, dirty = true) {
  const set = loadDirtyIds();
  if (dirty) set.add(String(id)); else set.delete(String(id));
  safeSetStorage('pulseDirtyProfiles', JSON.stringify([...set]));
}
function loadProfile() {
  const profile = profiles.find(item => item.id === activeProfileId) || profiles[0];
  activeProfileId = profile.id;
  tasks = Array.isArray(profile.tasks) ? profile.tasks : [];
  chapterState = profile.chapterState || {};
  mockTests = Array.isArray(profile.mockTests) ? profile.mockTests : [];
  scheduleStartedAt = profile.scheduleStartedAt || isoToday;
  planSettings = settingsFor(profile);
}
function persistProfiles() {
  const profile = profiles.find(item => item.id === activeProfileId);
  if (!profile) return;
  profile.tasks = tasks;
  profile.chapterState = chapterState;
  profile.mockTests = mockTests;
  profile.scheduleStartedAt = scheduleStartedAt;
  profile.settings = planSettings;
  profile.settingsUpdatedAt = Number(profile.settingsUpdatedAt) || 0;
  profile.deletedTaskIds = profile.deletedTaskIds && typeof profile.deletedTaskIds === 'object' ? profile.deletedTaskIds : {};
  profile.deletedMockIds = profile.deletedMockIds && typeof profile.deletedMockIds === 'object' ? profile.deletedMockIds : {};
  safeSetStorage('pulseProfiles', JSON.stringify(profiles));
  safeSetStorage('pulseActiveProfile', activeProfileId);
  safeSetStorage('pulseSyllabusVersion', syllabusVersion);
  if (cloudEnabled && profile.secretHash) {
    pendingSave = true;
    markProfileDirty(profile.id, true);
    setSyncStatus(navigator.onLine ? 'saving' : 'offline');
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => flushCloudSave(profile.id), 700);
  } else {
    if (cloudEnabled && !profile.secretHash) markProfileDirty(profile.id, true);
    setSyncStatus('local');
  }
}
loadProfile();

function authEmail(name, secret) { return `${String(name).trim().toLowerCase().replace(/[^a-z0-9]+/g, '_')}.${secretHash(String(name).trim() + String(secret))}@pulseplan.app`; }
function authPassword(name, secret) { return `pp.${secretHash(String(name).trim() + String(secret))}${secretHash(String(secret) + String(name).trim())}.auth`; }
function waitForAuth() { return new Promise(resolve => { let done = false; const unsubscribe = auth.onAuthStateChanged(user => { if (done) return; done = true; unsubscribe(); resolve(user); }); }); }
function isValidIsoDate(value) { return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(new Date(`${value}T12:00:00`).getTime()); }
function settingsFor(profile) {
  const rawHours = Number(profile?.settings?.hours) || 0;
  const allowedDifficulty = new Set(['automatic', 'light', 'steady', 'intensive', 'custom']);
  const rawDifficulty = profile?.settings?.difficulty || (rawHours ? 'custom' : 'automatic');
  const difficulty = allowedDifficulty.has(rawDifficulty) ? rawDifficulty : 'automatic';
  const hours = difficulty === 'custom' && rawHours >= 1 && rawHours <= 16 ? rawHours : 0;
  const restDays = Array.isArray(profile?.settings?.restDays)
    ? [...new Set(profile.settings.restDays.map(Number).filter(day => Number.isInteger(day) && day >= 0 && day <= 6))]
    : [];
  const allowedFocus = new Set(['balanced', 'Physics', 'Chemistry', 'Biology']);
  const focus = allowedFocus.has(profile?.settings?.focus) ? profile.settings.focus : 'balanced';
  const syllabusTarget = isValidIsoDate(profile?.settings?.syllabusTargetDate) ? profile.settings.syllabusTargetDate : defaultSyllabusTargetDate;
  return { hours, difficulty, restDays, focus, syllabusTargetDate: syllabusTarget };
}
let syncStatus = 'local';
let saveTimer = null;
let pendingSave = false;
function setSyncStatus(status, label) {
  syncStatus = status;
  const element = document.querySelector('#syncStatus');
  if (!element) return;
  element.className = `sync-status ${status}`;
  element.textContent = label || ({ local: 'Local only', saving: 'Saving…', synced: 'Synced ✓', offline: 'Offline — queued', conflict: 'Sync conflict' }[status] || status);
}
function hasRegisteredProfile() { return profiles.some(profile => profile.secret || profile.secretHash); }
function secretHash(value) { const text = String(value); let hash = 2166136261; for (let index = 0; index < text.length; index++) { hash ^= text.charCodeAt(index); hash = Math.imul(hash, 16777619); } return (hash >>> 0).toString(36); }
function profileDocId(name, secret) { return `aspirant_${String(name).trim().toLowerCase().replace(/[^a-z0-9]+/g, '_')}_${secretHash(secret)}`; }
function toLocalProfile(doc) {
  return {
    id: doc.id,
    name: doc.name,
    secretHash: doc.secretHash,
    tasks: Array.isArray(doc.tasks) ? doc.tasks : [],
    chapterState: doc.chapterState || {},
    mockTests: Array.isArray(doc.mockTests) ? doc.mockTests : [],
    deletedTaskIds: doc.deletedTaskIds && typeof doc.deletedTaskIds === 'object' ? doc.deletedTaskIds : {},
    deletedMockIds: doc.deletedMockIds && typeof doc.deletedMockIds === 'object' ? doc.deletedMockIds : {},
    settingsUpdatedAt: Number(doc.settingsUpdatedAt) || 0,
    scheduleStartedAt: doc.scheduleStartedAt || isoToday,
    routeReplanAt: Number(doc.routeReplanAt) || 0
  };
}
function upsertProfile(profile) { const index = profiles.findIndex(item => item.id === profile.id); if (index >= 0) profiles[index] = { ...profiles[index], ...profile }; else profiles.push(profile); }
function systemTaskSignature(task) { return `${task.date}|${task.chapterId || ''}|${task.taskKind || ''}|${task.topicIndex ?? ''}`; }
function mergeTombstones(a, b) {
  const out = { ...(a && typeof a === 'object' ? a : {}) };
  Object.entries(b && typeof b === 'object' ? b : {}).forEach(([id, ts]) => {
    out[id] = Math.max(Number(out[id]) || 0, Number(ts) || 1);
  });
  return out;
}
function mergeProfiles(local, remote) {
  const deletedTaskIds = mergeTombstones(local.deletedTaskIds, remote.deletedTaskIds);
  const deletedMockIds = mergeTombstones(local.deletedMockIds, remote.deletedMockIds);
  const localReplan = Number(local.routeReplanAt) || 0;
  const remoteReplan = Number(remote.routeReplanAt) || 0;
  const localReplanned = localReplan > remoteReplan;
  const remoteReplanned = remoteReplan > localReplan;

  const taskMap = new Map();
  (local.tasks || []).forEach(task => {
    if (!task) return;
    const key = String(task.id);
    if (deletedTaskIds[key] && !task.system) return;
    if (remoteReplanned && task.system && task.date === isoToday && !task.done) return;
    taskMap.set(key, task);
  });
  const mergedTasks = [...taskMap.values()];
  const systemSignatures = new Set(mergedTasks.filter(task => task.system).map(systemTaskSignature));
  (remote.tasks || []).forEach(task => {
    if (!task) return;
    const key = String(task.id);
    if (deletedTaskIds[key] && !task.system) return;
    if (taskMap.has(key)) {
      const existing = taskMap.get(key);
      if (task.done && !existing.done) existing.done = true;
      return;
    }
    if (task.system && task.date === isoToday && !task.carried && !task.done && task.sv !== scheduleVersion) return;
    if (localReplanned && task.system && task.date === isoToday && !task.done) return;
    if (task.system) {
      const signature = systemTaskSignature(task);
      if (systemSignatures.has(signature)) return;
      systemSignatures.add(signature);
    }
    taskMap.set(key, task);
    mergedTasks.push(task);
  });

  const mergedState = {};
  const allChapterIds = new Set([...Object.keys(remote.chapterState || {}), ...Object.keys(local.chapterState || {})]);
  allChapterIds.forEach(id => {
    const previous = remote.chapterState?.[id] || {};
    const state = local.chapterState?.[id] || {};
    const topics = { ...(previous.topics || {}) };
    Object.entries(state.topics || {}).forEach(([index, done]) => { topics[index] = Boolean(topics[index] || done); });
    const lConfTs = Number(state.confidenceUpdatedAt) || 0;
    const rConfTs = Number(previous.confidenceUpdatedAt) || 0;
    const useLocalConf = lConfTs > rConfTs || (lConfTs === rConfTs && Object.prototype.hasOwnProperty.call(state, 'confidence'));
    const confidence = useLocalConf ? (state.confidence || '') : (previous.confidence || '');
    const confidenceUpdatedAt = Math.max(lConfTs, rConfTs);
    mergedState[id] = {
      complete: Boolean(state.complete || previous.complete),
      completedAt: state.completedAt || previous.completedAt || null,
      topics,
      pyqs: Boolean(state.pyqs || previous.pyqs),
      ...(confidence ? { confidence } : {}),
      ...(confidenceUpdatedAt ? { confidenceUpdatedAt } : {})
    };
  });

  const mergedMocks = [];
  const knownMocks = new Set();
  [...(local.mockTests || []), ...(remote.mockTests || [])].forEach(mock => {
    if (!mock) return;
    const key = String(mock.id);
    if (deletedMockIds[key] || knownMocks.has(key)) return;
    knownMocks.add(key);
    mergedMocks.push(mock);
  });

  const localSettingsTs = Number(local.settingsUpdatedAt) || 0;
  const remoteSettingsTs = Number(remote.settingsUpdatedAt) || 0;
  const settings = remoteSettingsTs > localSettingsTs ? settingsFor(remote) : settingsFor(local);
  const settingsUpdatedAt = Math.max(localSettingsTs, remoteSettingsTs);
  const routeReplanAt = Math.max(localReplan, remoteReplan);

  return {
    tasks: mergedTasks,
    chapterState: mergedState,
    mockTests: mergedMocks,
    deletedTaskIds,
    deletedMockIds,
    settings,
    settingsUpdatedAt,
    routeReplanAt
  };
}
async function flushCloudSave(id) {
  if (!cloudEnabled || !navigator.onLine) { setSyncStatus('offline'); return false; }
  const profile = profiles.find(item => item.id === id);
  if (!profile || !profile.secretHash) return false;
  let merged = false;
  try {
    await db.runTransaction(async transaction => {
      const ref = db.collection('aspirants').doc(id);
      const snapshot = await transaction.get(ref);
      const remote = snapshot.exists ? snapshot.data() : {};
      const remoteRev = Number(remote.rev) || 0;
      const localRev = Number(profile.rev) || 0;
      let payload = {
        name: profile.name,
        secretHash: profile.secretHash,
        tasks: profile.tasks || [],
        chapterState: profile.chapterState || {},
        mockTests: profile.mockTests || [],
        deletedTaskIds: profile.deletedTaskIds || {},
        deletedMockIds: profile.deletedMockIds || {},
        settings: profile.settings || planSettings,
        settingsUpdatedAt: Number(profile.settingsUpdatedAt) || 0,
        scheduleStartedAt: profile.scheduleStartedAt || isoToday,
        routeReplanAt: Number(profile.routeReplanAt) || 0,
        rev: remoteRev + 1,
        updatedAt: Date.now()
      };
      if (remoteRev > localRev && snapshot.exists) {
        const resolved = mergeProfiles(profile, remote);
        payload = { ...payload, ...resolved };
        profile.tasks = resolved.tasks;
        profile.chapterState = resolved.chapterState;
        profile.mockTests = resolved.mockTests;
        profile.deletedTaskIds = resolved.deletedTaskIds;
        profile.deletedMockIds = resolved.deletedMockIds;
        profile.settings = resolved.settings;
        profile.settingsUpdatedAt = resolved.settingsUpdatedAt;
        profile.routeReplanAt = resolved.routeReplanAt;
        if (id === activeProfileId) {
          tasks = resolved.tasks;
          chapterState = resolved.chapterState;
          mockTests = resolved.mockTests;
          planSettings = resolved.settings;
        }
        merged = true;
      }
      transaction.set(ref, payload, { merge: true });
      profile.rev = remoteRev + 1;
    });
    pendingSave = false;
    markProfileDirty(id, false);
    safeSetStorage('pulseProfiles', JSON.stringify(profiles));
    setSyncStatus('synced', merged ? 'Changes merged ✓' : 'Synced ✓');
    if (merged && id === activeProfileId) render();
    return true;
  } catch (error) {
    console.warn('Cloud save failed; will retry when online.', error);
    setSyncStatus('offline');
    return false;
  }
}
window.addEventListener('online', () => { if (pendingSave || loadDirtyIds().has(String(activeProfileId))) flushCloudSave(activeProfileId); });
async function refreshCloudProfiles() {
  if (!cloudEnabled || document.body.classList.contains('auth-locked') || document.hidden) return;
  if (pendingSave) await flushCloudSave(activeProfileId);
  try {
    const snapshot = await db.collection('aspirants').get();
    const active = profiles.find(item => item.id === activeProfileId);
    const remote = snapshot.docs.filter(doc => !doc.id.startsWith('aspirant_')).map(doc => ({ ...toLocalProfile({ id: doc.id, ...doc.data() }), settings: settingsFor(doc.data()), rev: Number(doc.data().rev) || 0 }));
    let pulledRemote = false;
    profiles = remote;
    if (active) {
      const current = profiles.find(item => item.id === active.id);
      if (current) {
        if (!pendingSave && current.rev > (Number(active.rev) || 0)) {
          const resolved = mergeProfiles(active, current);
          current.tasks = resolved.tasks;
          current.chapterState = resolved.chapterState;
          current.mockTests = resolved.mockTests;
          current.deletedTaskIds = resolved.deletedTaskIds;
          current.deletedMockIds = resolved.deletedMockIds;
          current.settings = resolved.settings;
          current.settingsUpdatedAt = resolved.settingsUpdatedAt;
          current.routeReplanAt = resolved.routeReplanAt;
          tasks = resolved.tasks;
          chapterState = resolved.chapterState;
          mockTests = resolved.mockTests;
          planSettings = resolved.settings;
          pulledRemote = true;
        } else {
          current.tasks = tasks;
          current.chapterState = chapterState;
          current.mockTests = mockTests;
          current.deletedTaskIds = active.deletedTaskIds || {};
          current.deletedMockIds = active.deletedMockIds || {};
          current.settings = planSettings;
          current.settingsUpdatedAt = Number(active.settingsUpdatedAt) || 0;
          current.routeReplanAt = Math.max(Number(current.routeReplanAt) || 0, Number(active.routeReplanAt) || 0);
          current.rev = active.rev;
        }
      } else profiles.push(active);
    }
    safeSetStorage('pulseProfiles', JSON.stringify(profiles));
    if (pulledRemote) render();
    else { renderLeaderboard(); renderCurrentUser(); }
    if (!pendingSave && !loadDirtyIds().has(String(activeProfileId))) setSyncStatus('synced');
    else setSyncStatus('offline');
  } catch (error) { console.warn('Could not refresh shared progress.', error); setSyncStatus('offline'); }
}

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const save = () => persistProfiles();
const saveSyllabus = () => persistProfiles();
const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
const formatDuration = (minutes) => Number(minutes) > 0 ? (minutes >= 60 ? `${Math.floor(minutes / 60)}h${minutes % 60 ? ` ${minutes % 60}m` : ''}` : `${minutes}m`) : 'Study block';
const formatDate = (date) => new Date(`${date}T12:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
function previousIsoDate(date) { const value = new Date(`${date}T12:00:00`); value.setDate(value.getDate() - 1); return new Date(value.getTime() - value.getTimezoneOffset() * 60000).toISOString().slice(0, 10); }
function updateGreeting() {
  const hour = new Date().getHours();
  const referenceDate = hour < 5 ? previousIsoDate(isoToday) : isoToday;
  const list = tasks.filter(task => task.date === referenceDate);
  const complete = list.length > 0 && list.every(task => task.done);
  let title;
  let copy;
  const name = escapeHtml(profiles.find(item => item.id === activeProfileId)?.name || 'aspirant');
  if (hour >= 5 && hour < 12) { title = `Good morning, <em>${name}.</em>`; copy = 'Small, focused sessions add up to a big score.'; }
  else if (hour >= 12 && hour < 17) { title = `Good afternoon, <em>${name}.</em>`; copy = 'A steady session now makes the evening lighter.'; }
  else if (hour >= 17 && hour < 21) { title = `Good evening, <em>${name}.</em>`; copy = 'Wrap up the day’s route while it is still fresh.'; }
  else if (complete) { title = `Still up, ${name}? <em>Take some rest.</em>`; copy = 'Your assigned list is done. Sleep is part of the plan.'; }
  else { title = `Still up, ${name}?`; copy = 'Your assigned list still has pending blocks. Keep it short.'; }
  $('#greetingTitle').innerHTML = title;
  $('#greetingCopy').textContent = copy;
}
function currentStreak() { const doneDates = new Set(tasks.filter(task => task.done).map(task => task.date)); let streak = 0; const cursor = new Date(`${isoToday}T12:00:00`); while (doneDates.has(new Date(cursor.getTime() - cursor.getTimezoneOffset() * 60000).toISOString().slice(0, 10))) { streak++; cursor.setDate(cursor.getDate() - 1); } return streak; }
const stateFor = (id) => {
  const raw = chapterState[id];
  if (!raw || typeof raw !== 'object') return { complete: false, topics: {}, pyqs: false };
  return { ...raw, topics: raw.topics && typeof raw.topics === 'object' ? raw.topics : {} };
};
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
function unlockProfile(profile) { activeProfileId = profile.id; localStorage.setItem('pulseAuthId', profile.id); loadProfile(); document.body.classList.remove('auth-locked'); applyActiveView(); render(); renderNotes(); if (cloudEnabled) { watchNotes(); refreshCloudProfiles(); } }
async function handleAuth(event) {
  event.preventDefault();
  const name = $('#authName').value.trim();
  const secret = $('#authNumber').value;
  if (!name || !secret) { $('#authError').textContent = 'Enter both fields.'; return; }
  $('#authSubmit').disabled = true;
  $('#authError').textContent = cloudEnabled ? 'Checking your account…' : '';
  try {
    if (cloudEnabled) {
      const email = authEmail(name, secret);
      const password = authPassword(name, secret);
      if (authMode === 'login') {
        const credential = await auth.signInWithEmailAndPassword(email, password);
        const doc = await db.collection('aspirants').doc(credential.user.uid).get();
        if (!doc.exists) { $('#authError').textContent = 'No planner data found for this account.'; await auth.signOut(); return; }
        const profile = { ...toLocalProfile({ id: credential.user.uid, ...doc.data() }), secretHash: secretHash(secret), settings: settingsFor(doc.data()), rev: Number(doc.data().rev) || 0, uidMigrated: true };
        upsertProfile(profile);
        unlockProfile(profile);
        return;
      }
      const credential = await auth.createUserWithEmailAndPassword(email, password);
      const legacy = await db.collection('aspirants').where('secretHash', '==', secretHash(secret)).get().catch(() => null);
      const match = legacy?.docs.find(doc => doc.id.startsWith('aspirant_') && String(doc.data().name).trim().toLowerCase() === name.toLowerCase());
      const source = match ? match.data() : {};
      const profile = { id: credential.user.uid, name, secretHash: secretHash(secret), tasks: Array.isArray(source.tasks) ? source.tasks : [], chapterState: source.chapterState || {}, settings: settingsFor(source), scheduleStartedAt: source.scheduleStartedAt || isoToday, rev: 0, uidMigrated: true };
      await db.collection('aspirants').doc(profile.id).set({ name, secretHash: profile.secretHash, tasks: profile.tasks, chapterState: profile.chapterState, settings: profile.settings, scheduleStartedAt: profile.scheduleStartedAt, rev: 0, updatedAt: Date.now() });
      if (match) await match.ref.delete().catch(() => {});
      upsertProfile(profile);
      unlockProfile(profile);
      return;
    }
    if (authMode === 'login') {
      const profile = profiles.find(item => item.name.toLowerCase() === name.toLowerCase() && String(item.secret) === secret);
      if (!profile) { $('#authError').textContent = 'Name or secret number is incorrect.'; return; }
      unlockProfile(profile);
      return;
    }
    if (profiles.some(item => item.name.toLowerCase() === name.toLowerCase() && item.secret)) { $('#authError').textContent = 'That aspirant name is already registered.'; return; }
    let profile = profiles.find(item => item.id === activeProfileId && !item.secret);
    if (!profile || hasRegisteredProfile()) { profile = { id: `aspirant-${Date.now()}`, name, tasks: [], chapterState: {}, scheduleStartedAt: isoToday }; profiles.push(profile); }
    profile.name = name;
    profile.secret = secret;
    activeProfileId = profile.id;
    persistProfiles();
    unlockProfile(profile);
  } catch (error) {
    console.warn('Authentication failed.', error);
    const messages = {
      'auth/wrong-password': 'Name or secret number is incorrect.',
      'auth/user-not-found': 'Name or secret number is incorrect.',
      'auth/invalid-credential': 'Name or secret number is incorrect.',
      'auth/email-already-in-use': 'That aspirant name and secret are already registered.',
      'auth/invalid-email': 'That name cannot be used for an account.',
      'auth/configuration-not-found': 'Email/password sign-in is not enabled in the Firebase console yet.',
      'auth/unauthorized-domain': 'This site’s domain is not authorized in the Firebase console yet.',
      'auth/operation-not-allowed': 'Email/password sign-in is not enabled in the Firebase console yet.'
    };
    $('#authError').textContent = messages[error.code] || (cloudEnabled ? 'Could not reach the account service. Try again.' : 'Could not sign in.');
  } finally {
    $('#authSubmit').disabled = false;
  }
}

function render() {
  if (!document.body.classList.contains('auth-locked')) ensureAutomaticSchedule();
  const weekDates = new Set(Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (6 - index));
    return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }));
  const weekTasks = tasks.filter(task => weekDates.has(task.date));
  const completedTasks = weekTasks.filter(task => task.done).length;
  const completedMinutes = weekTasks.filter(task => task.done && Number(task.duration) > 0).reduce((sum, task) => sum + Number(task.duration), 0);
  $('#todayLabel').textContent = today.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
  updateGreeting();
  $('#weeklyProgress').textContent = weekTasks.length ? `${Math.round(completedTasks / weekTasks.length * 100)}%` : '0%';
  $('#weeklyBar').style.width = weekTasks.length ? `${Math.round(completedTasks / weekTasks.length * 100)}%` : '0%';
  $('#studyTime').textContent = completedMinutes ? `${Math.floor(completedMinutes / 60)}h ${String(completedMinutes % 60).padStart(2, '0')}m` : '0h 00m';
  $('#completedCount').textContent = completedTasks;
  $('#taskCountText').textContent = `of ${weekTasks.length} this week`;
  const streak = currentStreak();
  $('#streakIcon').textContent = String(streak).padStart(2, '0');
  $('#streakValue').textContent = `${streak} day streak`;
  $('#examDateText').textContent = `${hasCustomExamDate ? 'Exam' : 'Expected'} · ${formatDate(examDate)}`;
  $('#syllabusExamDate').textContent = formatDate(examDate).toUpperCase();
  const targetStrip = $('#syllabusTargetStrip');
  if (targetStrip) {
    const revDays = revisionBufferDays();
    targetStrip.textContent = `Syllabus target · ${formatDate(syllabusTargetDate())}${revDays > 0 ? ` · ${revDays}d for revision & PYQs` : ''}`;
  }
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
  const safeId = escapeHtml(task.id);
  const taskDate = task.date === isoToday ? 'Today' : formatDate(task.date);
  const carry = task.carried && !task.done ? ' · LACKING BEHIND' : '';
  const meta = `${taskDate} · ${formatDuration(task.duration)}${carry}`;
  const action = task.system ? '<span class="task-lock">LOCKED</span>' : `<button class="task-delete" data-delete="${safeId}" aria-label="Delete ${escapeHtml(task.title)}">×</button>`;
  return `<div class="task-item ${task.system ? 'system-task' : 'personal-task'} ${task.carried && !task.done ? 'carried-task' : ''}"><button class="task-check ${task.done ? 'done' : ''}" data-toggle="${safeId}" aria-label="Mark ${escapeHtml(task.title)} ${task.done ? 'pending' : 'complete'}">${task.done ? '✓' : ''}</button><div class="task-copy"><strong>${escapeHtml(task.title)}</strong><small>${escapeHtml(meta)}</small></div><span class="subject-tag">${escapeHtml(task.subject)}</span>${action}</div>`;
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
  $$('[data-toggle]').forEach(button => button.addEventListener('click', () => { const task = tasks.find(item => String(item.id) === String(button.dataset.toggle)); if (!task) return; task.done = !task.done; if (task.system && task.chapterId) { const chapter = chapters.find(item => item.id === task.chapterId); const state = stateFor(task.chapterId); const next = { ...state, topics: { ...(state.topics || {}) } }; if (task.taskKind === 'topic') next.topics[task.topicIndex] = task.done; if (task.taskKind === 'pyq') next.pyqs = task.done; next.complete = chapter ? chapter.topics.every((_, index) => next.topics?.[index]) && Boolean(next.pyqs) : false; next.completedAt = next.complete ? isoToday : null; chapterState[task.chapterId] = next; } save(); render(); }));
  $$('[data-delete]').forEach(button => button.addEventListener('click', () => {
    const task = tasks.find(item => String(item.id) === String(button.dataset.delete));
    if (!task || task.system) return;
    const profile = profiles.find(item => item.id === activeProfileId);
    if (profile) {
      profile.deletedTaskIds = { ...(profile.deletedTaskIds || {}), [String(task.id)]: Date.now() };
    }
    tasks = tasks.filter(item => String(item.id) !== String(task.id));
    save(); render(); toast('Task removed.');
  }));
}
function renderSubjects() {
  $('#subjectGrid').innerHTML = ['Biology', 'Chemistry', 'Physics'].map(subject => { const percent = subjectPercent(subject); return `<div class="subject-card"><div class="subject-card-top"><span class="subject-name">${subject}</span><span class="subject-percent">${percent}%</span></div><div class="subject-bar"><i style="width:${percent}%"></i></div></div>`; }).join('');
}
function renderProgress() {
  const goal = Math.round(completedChapters().length / chapters.length * 100);
  $('#goalPercent').textContent = `${goal}%`;
  $('.goal-ring').style.background = `conic-gradient(var(--ring-fill) ${goal}%, var(--ring-track) ${goal}%)`;
  $('#progressSubjects').innerHTML = ['Biology', 'Chemistry', 'Physics'].map(subject => { const percent = subjectPercent(subject); return `<div class="progress-line"><span>${subject}</span><div class="subject-bar"><i style="width:${percent}%"></i></div><strong>${percent}%</strong></div>`; }).join('');
  const dates = Array.from({ length: 7 }, (_, index) => { const date = new Date(today); date.setDate(today.getDate() - (6 - index)); return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10); });
  const studyHours = dates.map(date => tasks.filter(task => task.done && task.date === date).reduce((sum, task) => sum + (Number(task.duration) || 0), 0) / 60);
  const maxHours = Math.max(...studyHours, 1);
  $('#barChart').innerHTML = studyHours.map((hours, index) => `<i class="chart-bar ${index === 6 ? 'today' : ''}" style="height:${hours ? Math.max(5, hours / maxHours * 100) : 0}%" title="${hours.toFixed(1)} hours"></i>`).join('');
  $('.chart-labels').innerHTML = dates.map(date => `<span>${new Date(`${date}T12:00:00`).toLocaleDateString('en-IN', { weekday: 'short' })}</span>`).join('');
  renderHeatmap();
  renderReadiness();
  renderMockTracker();
}
function renderHeatmap() {
  const grid = $('#studyHeatmap');
  if (!grid) return;
  const minutesByDate = {};
  const blocksByDate = {};
  tasks.filter(task => task.done).forEach(task => {
    minutesByDate[task.date] = (minutesByDate[task.date] || 0) + (Number(task.duration) || 0);
    blocksByDate[task.date] = (blocksByDate[task.date] || 0) + 1;
  });
  // Align grid so rows are always Mon (0) -> Sun (6) across 12 complete weeks
  const todayDate = new Date(`${isoToday}T12:00:00`);
  const mondayIdx = (todayDate.getDay() + 6) % 7;
  const startDate = new Date(todayDate);
  startDate.setDate(startDate.getDate() - (11 * 7 + mondayIdx));
  const totalCells = 12 * 7;
  const cells = [];
  let activeDays = 0;
  for (let i = 0; i < totalCells; i++) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);
    const iso = toIsoDate(date);
    if (iso > isoToday) {
      cells.push('<i class="hm-cell hm-0" style="opacity:.25;" aria-hidden="true"></i>');
      continue;
    }
    const mins = minutesByDate[iso] || 0;
    const blocks = blocksByDate[iso] || 0;
    if (blocks > 0) activeDays++;
    const level = mins >= 360 ? 4 : mins >= 180 ? 3 : mins >= 60 ? 2 : blocks > 0 ? 1 : 0;
    const label = `${formatDate(iso)} · ${mins ? formatDuration(mins) : '0m'} · ${blocks} block${blocks === 1 ? '' : 's'}`;
    cells.push(`<i class="hm-cell hm-${level}${iso === isoToday ? ' hm-today' : ''}" title="${escapeHtml(label)}"></i>`);
  }
  grid.innerHTML = cells.join('');
  grid.setAttribute('aria-label', `${activeDays} active study days over the last 12 weeks`);
  const summary = $('#heatmapSummary');
  if (summary) summary.textContent = `${activeDays} active day${activeDays === 1 ? '' : 's'}`;
}
function renderReadiness() {
  const container = $('#readinessStats');
  if (!container) return;
  let weak = 0, review = 0, solid = 0, unrated = 0;
  chapters.forEach(chapter => {
    const conf = stateFor(chapter.id).confidence || '';
    if (conf === 'weak') weak++;
    else if (conf === 'review') review++;
    else if (conf === 'solid') solid++;
    else unrated++;
  });
  container.innerHTML = [
    `<div class="readiness-card"><strong>${solid}</strong><span>Solid</span></div>`,
    `<div class="readiness-card"><strong>${review}</strong><span>Needs review</span></div>`,
    `<div class="readiness-card"><strong>${weak}</strong><span>Weak</span></div>`,
    `<div class="readiness-card"><strong>${unrated}</strong><span>Unrated</span></div>`
  ].join('');
  const badge = $('#readinessBadge');
  if (badge) badge.textContent = (weak + review) ? `${weak + review} queued for revision` : 'Rate chapters in Syllabus';
}
function mockTotal(mock) {
  return (Number(mock.physics) || 0) + (Number(mock.chemistry) || 0) + (Number(mock.biology) || 0);
}
function renderMockTracker() {
  const summaryEl = $('#mockSummary');
  const chartEl = $('#mockChartWrap');
  const listEl = $('#mockList');
  if (!summaryEl || !chartEl || !listEl) return;
  const sorted = mockTests.slice().sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')) || Number(a.createdAt || 0) - Number(b.createdAt || 0));
  if (!sorted.length) {
    summaryEl.innerHTML = '';
    chartEl.innerHTML = '<div class="empty-state" style="padding:26px 12px;">Log your first mock test to see your NEET 720 score trajectory.</div>';
    listEl.innerHTML = '';
    return;
  }
  const totals = sorted.map(mockTotal);
  const latest = totals[totals.length - 1];
  const prev = totals.length > 1 ? totals[totals.length - 2] : null;
  const delta = prev === null ? null : latest - prev;
  const best = Math.max(...totals);
  const avg = Math.round(totals.reduce((s, n) => s + n, 0) / totals.length);
  summaryEl.innerHTML = [
    `<div class="mock-stat"><strong>${latest}/720</strong><span>Latest${delta !== null ? ` (${delta >= 0 ? '+' : ''}${delta})` : ''}</span></div>`,
    `<div class="mock-stat"><strong>${best}/720</strong><span>Best score</span></div>`,
    `<div class="mock-stat"><strong>${avg}/720</strong><span>Average</span></div>`,
    `<div class="mock-stat"><strong>${sorted.length}</strong><span>Tests logged</span></div>`
  ].join('');
  // Minimal inline SVG line chart (supports negative scores & proportional date spacing)
  const w = 640, h = 150, padX = 36, padY = 20;
  const minTotal = Math.min(...totals);
  const minY = minTotal < 0 ? Math.max(-180, minTotal - 40) : Math.max(0, Math.min(minTotal, 180) - 40);
  const maxY = Math.min(720, Math.max(...totals, 600) + 40);
  const spanY = Math.max(60, maxY - minY);
  const timestamps = sorted.map(m => new Date(`${m.date}T12:00:00`).getTime());
  const minT = Math.min(...timestamps);
  const maxT = Math.max(...timestamps);
  const spanT = maxT - minT;
  const pts = sorted.map((m, i) => {
    const xRatio = sorted.length === 1 ? 0.5 : (spanT > 0 ? (timestamps[i] - minT) / spanT : i / (sorted.length - 1));
    const x = padX + xRatio * (w - padX * 2);
    const y = h - padY - ((totals[i] - minY) / spanY) * (h - padY * 2);
    return { x, y, total: totals[i], name: m.name, date: m.date };
  });
  const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const gridLines = [0, 0.5, 1].map(t => {
    const val = Math.round(minY + t * spanY);
    const y = (h - padY - t * (h - padY * 2)).toFixed(1);
    return `<line x1="${padX}" y1="${y}" x2="${w - padX}" y2="${y}" stroke="var(--line)" stroke-dasharray="3 3" /><text x="2" y="${Number(y) + 4}" fill="var(--muted)" font-size="11" font-family="Space Mono, monospace">${val}</text>`;
  }).join('');
  const dots = pts.map(p => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="var(--ink)"><title>${escapeHtml(p.name)} (${formatDate(p.date)}): ${p.total}/720</title></circle>`).join('');
  const dateFooter = `<div class="mock-chart-dates"><span>${formatDate(sorted[0].date)}</span>${sorted.length > 1 ? `<span>${formatDate(sorted[sorted.length - 1].date)}</span>` : ''}</div>`;
  chartEl.innerHTML = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Mock test score trend from ${minY} to ${maxY}">${gridLines}${pts.length > 1 ? `<path d="${pathD}" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>` : ''}${dots}</svg>${dateFooter}`;
  listEl.innerHTML = sorted.slice().reverse().map(mock => {
    const total = mockTotal(mock);
    return `<div class="mock-row"><div><strong>${escapeHtml(mock.name || 'Mock test')}</strong><small>${formatDate(mock.date || isoToday)}</small></div><span class="mock-breakdown">P ${mock.physics} · C ${mock.chemistry} · B ${mock.biology}</span><span class="mock-score-pill">${total}/720</span><button type="button" class="mock-delete" data-delete-mock="${escapeHtml(mock.id)}" aria-label="Delete ${escapeHtml(mock.name || 'mock test')}">×</button></div>`;
  }).join('');
  $$('[data-delete-mock]').forEach(btn => btn.addEventListener('click', () => {
    if (!confirm('Delete this mock test entry?')) return;
    const profile = profiles.find(item => item.id === activeProfileId);
    if (profile) {
      profile.deletedMockIds = { ...(profile.deletedMockIds || {}), [String(btn.dataset.deleteMock)]: Date.now() };
    }
    mockTests = mockTests.filter(item => String(item.id) !== String(btn.dataset.deleteMock));
    save(); renderMockTracker(); toast('Mock test deleted.');
  }));
}

function renderSyllabus() {
  const completed = completedChapters().length;
  $('#syllabusProgressText').textContent = `${completed} / ${chapters.length} complete`;
  const openIds = new Set($$('[data-chapter-card][open]').map(card => card.dataset.chapterCard));
  const query = currentSyllabusQuery.trim().toLowerCase();
  const filtered = chapters.filter(chapter => {
    if (currentSyllabusFilter !== 'all' && chapter.subject !== currentSyllabusFilter) return false;
    if (currentSyllabusClass !== 'all' && !String(chapter.class).includes(currentSyllabusClass)) return false;
    const state = stateFor(chapter.id);
    if (currentSyllabusStatus === 'remaining' && state.complete) return false;
    if (currentSyllabusStatus === 'complete' && !state.complete) return false;
    if (currentSyllabusStatus === 'started' && (state.complete || !chapterStarted(chapter))) return false;
    if (currentSyllabusStatus === 'weak' && !['weak', 'review'].includes(state.confidence)) return false;
    if (query) {
      const hay = `${chapter.title} ${chapter.subject} ${chapter.class} ${chapter.topics.join(' ')}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
  const confLabels = { weak: 'Weak', review: 'Review', solid: 'Solid' };
  $('#syllabusChecklist').innerHTML = filtered.length ? filtered.map((chapter, index) => {
    const state = stateFor(chapter.id);
    const topicCount = chapter.topics.filter((_, topicIndex) => state.topics?.[topicIndex]).length;
    const conf = state.confidence || '';
    const confBadge = conf && confLabels[conf] ? `<span class="confidence-badge conf-${conf}">${confLabels[conf]}</span>` : '';
    const confBtns = ['weak', 'review', 'solid'].map(level => `<button type="button" class="confidence-btn${conf === level ? ' is-active' : ''}" data-confidence-chapter="${chapter.id}" data-confidence-level="${level}">${confLabels[level]}</button>`).join('');
    return `<details class="chapter-card ${state.complete ? 'is-complete' : ''}" data-chapter-card="${chapter.id}"><summary><span class="chapter-number">${String(index + 1).padStart(2, '0')}</span><span class="chapter-heading"><span class="chapter-heading-row"><strong>${escapeHtml(chapter.title)}</strong>${confBadge}</span><small>${chapter.class} · ${chapter.subject}</small></span><span class="chapter-meta">~${chapter.hours}h first pass<br>${topicCount}/${chapter.topics.length} · ${state.pyqs ? 'PYQs ✓' : 'PYQs —'}</span><span class="summary-mark">${state.complete ? '✓' : '+'}</span></summary><div class="chapter-body"><p class="chapter-time">Rough average: <strong>~${chapter.hours} focused hours</strong> for a first pass with notes and examples.</p><label class="chapter-complete"><input type="checkbox" data-chapter-complete="${chapter.id}" ${state.complete ? 'checked' : ''} /> Mark chapter complete</label><p class="topic-label">TOPICS</p><div class="topic-list">${chapter.topics.map((topic, topicIndex) => `<label class="topic-row"><input type="checkbox" data-topic-chapter="${chapter.id}" data-topic-index="${topicIndex}" ${state.topics?.[topicIndex] ? 'checked' : ''} /><span>${escapeHtml(topic)}</span></label>`).join('')}</div><label class="pyq-row"><input type="checkbox" data-pyq="${chapter.id}" ${state.pyqs ? 'checked' : ''} /><span>PYQs completed for this chapter</span></label><div class="confidence-row"><span>REVISION CONFIDENCE</span><div class="confidence-group">${confBtns}</div></div></div></details>`;
  }).join('') : '<div class="empty-state" style="grid-column:1 / -1;">No chapters match your current search or filters.</div>';
  $$('[data-chapter-card]').forEach(card => { if (openIds.has(card.dataset.chapterCard)) card.open = true; });
  $$('[data-chapter-complete]').forEach(input => input.addEventListener('change', () => { updateChapter(input.dataset.chapterComplete, { complete: input.checked }); }));
  $$('[data-pyq]').forEach(input => input.addEventListener('change', () => { updateChapter(input.dataset.pyq, { pyqs: input.checked }); }));
  $$('[data-topic-chapter]').forEach(input => input.addEventListener('change', () => { const state = stateFor(input.dataset.topicChapter); updateChapter(input.dataset.topicChapter, { topics: { ...state.topics, [input.dataset.topicIndex]: input.checked } }); }));
  $$('[data-confidence-chapter]').forEach(btn => btn.addEventListener('click', () => {
    const id = btn.dataset.confidenceChapter;
    const level = btn.dataset.confidenceLevel;
    const prev = stateFor(id);
    const nextConf = prev.confidence === level ? '' : level;
    chapterState[id] = { ...prev, confidence: nextConf, confidenceUpdatedAt: Date.now() };
    saveSyllabus();
    renderSyllabus();
    renderReadiness();
    const card = document.querySelector(`[data-chapter-card="${id}"]`);
    if (card) card.open = true;
  }));
  renderEstimate();
}
function updateChapter(id, patch) {
  const prev = stateFor(id);
  const next = { ...prev, ...patch, topics: { ...(patch.topics || prev.topics) } };
  if (Object.prototype.hasOwnProperty.call(patch, 'complete')) {
    next.completedAt = patch.complete ? isoToday : null;
  } else {
    const chapter = chapters.find(item => item.id === id);
    if (chapter) {
      const allDone = chapter.topics.every((_, index) => next.topics?.[index]) && Boolean(next.pyqs);
      next.complete = allDone;
      next.completedAt = allDone ? (prev.completedAt || isoToday) : null;
    }
  }
  chapterState[id] = next;
  // Keep today's locked topic/PYQ tasks in sync with syllabus checklist toggles
  tasks.forEach(task => {
    if (!task.system || task.chapterId !== id) return;
    if (next.complete) { task.done = true; return; }
    if (task.date === isoToday && task.taskKind === 'topic' && task.topicIndex !== null && task.topicIndex !== undefined) {
      task.done = Boolean(next.topics?.[task.topicIndex]);
    }
    if (task.date === isoToday && task.taskKind === 'pyq') {
      task.done = Boolean(next.pyqs);
    }
  });
  saveSyllabus();
  render();
  const card = document.querySelector(`[data-chapter-card="${id}"]`);
  if (card) card.open = true;
}
function renderEstimate() {
  const left = remainingChapters().length;
  const info = projectedFinishInfo();
  const targetIso = syllabusTargetDate();
  const targetLabel = formatDate(targetIso);
  const revDays = revisionBufferDays();
  const daysLabel = $('#syllabusTargetDaysLabel');
  $('#remainingChapters').textContent = left;
  $('#remainingHours').textContent = `${Math.round(info.remHours * 10) / 10}h`;
  $('#examDaysLeft').textContent = left ? info.studyDays : '—';
  if (daysLabel) daysLabel.textContent = `study days to ${targetLabel}`;
  const noteEl = $('#estimateNote');
  if (left === 0) {
    $('#estimateHeadline').textContent = 'Syllabus complete';
    $('#estimateCopy').textContent = `Every chapter is marked complete. Use the ${daysToExam()} days left until ${formatDate(examDate)} for revision, PYQs, and mock tests.`;
    if (noteEl) noteEl.textContent = 'First pass complete — focus on full-syllabus revision and mocks.';
  } else if (targetIso <= isoToday) {
    $('#estimateHeadline').textContent = `${info.capacity.toFixed(1)}h / day`;
    $('#estimateCopy').textContent = `Target date (${targetLabel}) has ${targetIso === isoToday ? 'arrived' : 'passed'} with ${left} chapter${left === 1 ? '' : 's'} left. Update your target in Settings or finish the remaining route.`;
    if (noteEl) noteEl.textContent = `${daysToExam()} days remain before ${formatDate(examDate)} for finishing, revision, PYQs, and mocks.`;
  } else if (planSettings.difficulty === 'automatic') {
    const chPerDay = info.studyDays ? (left / info.studyDays) : left;
    const capWarn = info.requiredHours > 16
      ? ` Needed pace (${info.requiredHours.toFixed(1)}h/study day) exceeds 16h — capped at 16h/day.`
      : '';
    $('#estimateHeadline').textContent = `${info.capacity.toFixed(1)}h / day`;
    $('#estimateCopy').textContent = `Target finish: ${targetLabel} (${info.studyDays} study day${info.studyDays === 1 ? '' : 's'} · ~${chPerDay.toFixed(1)} ch/day with PYQs for your remaining syllabus).${capWarn}`;
    if (noteEl) noteEl.textContent = revDays > 0
      ? `Finishing by ${targetLabel} leaves ${revDays} days before ${formatDate(examDate)} for revision, PYQs, and mocks.`
      : 'Rough hours cover remaining unchecked subtopics and chapter PYQ blocks.';
  } else {
    const finishLabel = formatDate(info.finishIso);
    $('#estimateHeadline').textContent = `~${info.neededStudyDays} study days`;
    if (info.daysDiff > 0) {
      $('#estimateCopy').textContent = `At ${info.capacity}h/day, you finish around ${finishLabel} — ${info.daysDiff} day${info.daysDiff === 1 ? '' : 's'} past ${targetLabel}. Switch to Automatic (~${info.requiredHours.toFixed(1)}h/day) to finish on time.`;
    } else if (info.daysDiff < 0) {
      $('#estimateCopy').textContent = `At ${info.capacity}h/day, you finish around ${finishLabel} — ${Math.abs(info.daysDiff)} day${Math.abs(info.daysDiff) === 1 ? '' : 's'} ahead of ${targetLabel}.`;
    } else {
      $('#estimateCopy').textContent = `At ${info.capacity}h/day, you hit ${targetLabel} right on time.`;
    }
    if (noteEl) noteEl.textContent = revDays > 0
      ? `Goal is ${targetLabel} so ${revDays} days remain before ${formatDate(examDate)} for revision, PYQs, and mocks.`
      : 'Rough hours cover remaining unchecked subtopics and chapter PYQ blocks.';
  }
  renderDailyPlan();
}
function chapterTopicIndexes(chapter) { const state = stateFor(chapter.id); if (state.complete) return []; return chapter.topics.map((_, index) => index).filter(index => !state.topics?.[index]); }
function buildDailyRoute(list = orderedRemainingChapters(), budget = dailyCapacityHours(), seen = new Set(), carrying = false) {
  const route = [];
  let budgetLeft = budget;
  const remainingPool = list.filter(chapter => !seen.has(chapter.id));
  const handledIds = new Set();
  const order = ['Physics', 'Chemistry', 'Biology'];
  const focus = planSettings.focus && planSettings.focus !== 'balanced' ? planSettings.focus : null;
  let lastSubject = null;
  let lastNonFocusSubject = null;

  while (budgetLeft > 0.01) {
    const candidates = remainingPool.filter(chapter => !handledIds.has(chapter.id));
    if (!candidates.length) break;
    let chapter;
    if (!route.length) {
      chapter = candidates[0];
    } else {
      let pref;
      if (focus) {
        const others = order.filter(subject => subject !== focus);
        const firstOther = lastNonFocusSubject
          ? others[(others.indexOf(lastNonFocusSubject) + 1) % others.length]
          : others[0];
        const secondOther = others.find(subject => subject !== firstOther);
        pref = lastSubject === focus ? [firstOther, secondOther, focus] : [focus, firstOther, secondOther];
      } else {
        const nextIdx = (order.indexOf(lastSubject) + 1) % order.length;
        pref = [order[nextIdx], order[(nextIdx + 1) % 3], order[(nextIdx + 2) % 3]];
      }
      chapter = candidates.slice().sort((a, b) =>
        pref.indexOf(a.subject) - pref.indexOf(b.subject) ||
        (chapterStarted(b) ? 1 : 0) - (chapterStarted(a) ? 1 : 0) ||
        remainingPool.indexOf(a) - remainingPool.indexOf(b)
      )[0];
    }
    if (!chapter) break;
    handledIds.add(chapter.id);

    const state = stateFor(chapter.id);
    const indexes = chapterTopicIndexes(chapter);
    const topicHours = chapter.hours / Math.max(1, chapter.topics.length);

    if (indexes.length) {
      if (route.length && topicHours > budgetLeft + 0.5) break;
      const count = Math.min(indexes.length, Math.max(1, Math.floor((budgetLeft + 0.25) / topicHours)));
      indexes.slice(0, count).forEach(topicIndex => {
        route.push({
          chapter,
          kind: 'topic',
          topicIndex,
          title: `${chapter.title} — ${chapter.topics[topicIndex]}`,
          duration: Math.max(30, Math.round(topicHours * 60 / 5) * 5),
          carrying
        });
      });
      budgetLeft -= count * topicHours;
      lastSubject = chapter.subject;
      if (focus && chapter.subject !== focus) lastNonFocusSubject = chapter.subject;

      if (count === indexes.length && !state.pyqs) {
        if (budgetLeft >= -0.1) {
          route.push({
            chapter,
            kind: 'pyq',
            title: `PYQs — ${chapter.title}`,
            duration: 45,
            carrying
          });
          budgetLeft -= 0.75;
        } else {
          break;
        }
      } else if (count < indexes.length) {
        break;
      }
    } else if (!state.pyqs) {
      if (route.length && budgetLeft < 0.25) break;
      route.push({
        chapter,
        kind: 'pyq',
        title: `PYQs — ${chapter.title}`,
        duration: 45,
        carrying
      });
      budgetLeft -= 0.75;
      lastSubject = chapter.subject;
      if (focus && chapter.subject !== focus) lastNonFocusSubject = chapter.subject;
    }
    if (budgetLeft <= 0.25) break;
  }
  return route;
}
function renderDailyPlan() {
  const route = tasks.filter(task => task.date === isoToday && task.system);
  $('#dailyPlan').innerHTML = route.length ? route.map((task, index) => `<div class="daily-block ${task.carried && !task.done ? 'daily-block-behind' : ''} ${task.taskKind === 'pyq' ? 'daily-pyq' : ''}"><span class="daily-block-index">${String(index + 1).padStart(2, '0')}</span><div><strong>${escapeHtml(String(task.title || '').replace(/^Finish /, ''))}</strong><small>${escapeHtml(task.subject || '')} · ${task.carried && !task.done ? 'carried forward — lacking behind' : task.taskKind === 'pyq' ? 'PYQs block' : 'subtopic block'}</small></div><time>${task.done ? 'Done' : formatDuration(task.duration)}</time></div>`).join('') : (remainingChapters().length ? '<div class="empty-state">The automatic route is being calculated.</div>' : '<div class="empty-state">All chapters are checked.</div>');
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
  const completion = route.length ? Math.round(doneTasks / route.length * 100) : 0;
  $('#targetProgressText').textContent = `${doneTasks} of ${route.length} block${route.length === 1 ? '' : 's'} complete`;
  $('#targetProgressBar').style.width = `${completion}%`;
  $('.target-progress').setAttribute('aria-valuenow', String(completion));
  $('#todayTargetChapters').textContent = chaptersInRoute || '0';
  $('#todayTargetTopics').textContent = topicBlocks || '0';
  $('#todayTargetPyqs').textContent = pyqBlocks || '0';
  $('#todayTargetHours').textContent = timeLabel;
  if (!route.length && !remainingChapters().length) {
    $('#todayTargetHeadline').textContent = 'Today’s target is complete.';
    $('#todayTargetCopy').textContent = 'Your first pass is finished. Use this space for revision, mocks, and error review.';
  } else if (!route.length && isRestDay()) {
    $('#todayTargetHeadline').textContent = 'Rest day — no forced blocks.';
    $('#todayTargetCopy').textContent = 'Personal tasks are still available. Your automatic route resumes tomorrow.';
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
  const savedTasks = tasks;
  const savedChapterState = chapterState;
  tasks = savedTasks.slice();
  const projectedState = Object.fromEntries(Object.entries(savedChapterState).map(([id, state]) => [id, { ...state, topics: { ...(state.topics || {}) } }]));
  chapterState = projectedState;
  const dayTasks = [];
  const dayRestFlags = [];
  const capacityMinutes = dailyCapacityHours() * 60;
  const applyProjectedCompletion = item => {
    const state = stateFor(item.chapter.id);
    if (item.kind === 'topic') chapterState[item.chapter.id] = { ...state, topics: { ...(state.topics || {}), [item.topicIndex]: true } };
    if (item.kind === 'pyq') chapterState[item.chapter.id] = { ...state, pyqs: true, complete: item.chapter.topics.every((_, index) => state.topics?.[index]) };
  };
  try {
    const todayTasks = tasks.filter(task => task.system && task.date === isoToday);
    dayRestFlags[0] = !todayTasks.length && isRestDay(today);
    const nextRoute = todayTasks.map(task => ({ ...task, kind: task.taskKind || task.kind, chapter: chapters.find(item => item.id === task.chapterId) || task.chapter }));
    dayTasks[0] = nextRoute.slice();
    nextRoute.forEach(item => { if (item.chapter) applyProjectedCompletion(item); });
    for (let dayIndex = 1; dayIndex < 3; dayIndex++) {
      const futureDate = new Date(`${isoToday}T12:00:00`);
      futureDate.setDate(futureDate.getDate() + dayIndex);
      if (isRestDay(futureDate)) {
        dayRestFlags[dayIndex] = true;
        dayTasks.push([]);
        continue;
      }
      dayRestFlags[dayIndex] = false;
      tasks = savedTasks.filter(task => !(task.system && task.date === isoToday));
      let route = buildDailyRoute(orderedRemainingChapters(), dailyCapacityHours());
      const projectedDay = [];
      let usedMinutes = 0;
      let exhaustedDay = false;
      for (let safety = 0; safety < chapters.length * 3 + 3 && route.length && !exhaustedDay; safety++) {
        for (const item of route) {
          projectedDay.push(item);
          usedMinutes += Number(item.duration) || 0;
          applyProjectedCompletion(item);
          tasks.push({ system: true, date: isoToday, chapterId: item.chapter.id, taskKind: item.kind, topicIndex: item.topicIndex ?? null, done: true });
          if (usedMinutes >= capacityMinutes) { exhaustedDay = true; break; }
        }
        if (exhaustedDay || capacityMinutes - usedMinutes < 15) break;
        const remainingBudgetHours = (capacityMinutes - usedMinutes) / 60;
        route = buildDailyRoute(orderedRemainingChapters(), remainingBudgetHours);
      }
      dayTasks.push(projectedDay);
    }
  } finally {
    tasks = savedTasks;
    chapterState = savedChapterState;
  }
  if (dayTasks.every((route, idx) => !route.length && !dayRestFlags[idx])) { $('#threeDayRoute').innerHTML = '<div class="empty-state">Three-day sprint complete. Use the time for revision and mocks.</div>'; return; }
  const rows = dayTasks.map((route, dayIndex) => {
    const dayLabel = dayIndex === 0 ? 'TODAY' : dayIndex === 1 ? 'TOMORROW' : 'DAY 03';
    const statusLabel = dayIndex === 0 ? 'NOW' : dayIndex === 1 ? 'TOMORROW' : 'UP NEXT';
    if (dayRestFlags[dayIndex]) {
      return `<div class="sprint-day"><span class="sprint-day-label">${dayLabel}</span><div><strong>Rest day</strong><small>No automatic blocks scheduled</small></div><span class="sprint-status">${statusLabel}</span></div>`;
    }
    const titles = route.map(item => item.title);
    const totalMins = route.reduce((sum, item) => sum + (Number(item.duration) || 0), 0);
    const timeNote = totalMins ? ` · ${formatDuration(totalMins)}` : '';
    const detail = route.length ? `${route.length} planned block${route.length === 1 ? '' : 's'}${timeNote} · topics before chapter PYQs` : (dayIndex === 0 && !remainingChapters().length ? 'Syllabus complete' : 'No first-pass blocks projected');
    return `<div class="sprint-day"><span class="sprint-day-label">${dayLabel}</span><div><strong>${titles.length ? titles.map(escapeHtml).join(' · ') : 'Revision & PYQs'}</strong><small>${detail}</small></div><span class="sprint-status">${statusLabel}</span></div>`;
  }).join('');
  $('#threeDayRoute').innerHTML = rows;
}
function toIsoDate(date) { return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10); }
function syllabusTargetDate() { return isValidIsoDate(planSettings?.syllabusTargetDate) ? planSettings.syllabusTargetDate : defaultSyllabusTargetDate; }
function chapterRemainingHours(chapter) {
  const state = stateFor(chapter.id);
  if (state.complete) return 0;
  const totalTopics = Math.max(1, chapter.topics.length);
  const uncheckedTopics = chapterTopicIndexes(chapter).length;
  return chapter.hours * (uncheckedTopics / totalTopics) + (state.pyqs ? 0 : 0.75);
}
function remainingSyllabusHours() { return remainingChapters().reduce((sum, chapter) => sum + chapterRemainingHours(chapter), 0); }
function monthLabel(month) { return new Date(`${month}-01T12:00:00`).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }); }
function chaptersDoneInMonth(month) { return chapters.filter(chapter => stateFor(chapter.id).complete && stateFor(chapter.id).completedAt && stateFor(chapter.id).completedAt.startsWith(month)).length; }
function daysToExam() { return Math.max(1, Math.ceil((new Date(`${examDate}T14:00:00`).getTime() - Date.now()) / 86400000)); }
function revisionBufferDays() {
  const target = new Date(`${syllabusTargetDate()}T12:00:00`);
  const exam = new Date(`${examDate}T12:00:00`);
  return Math.max(0, Math.round((exam - target) / 86400000));
}
function studyDaysBetween(startIso, endIso, inclusiveEnd = true) {
  const rest = new Set(Array.isArray(planSettings?.restDays) ? planSettings.restDays : []);
  const cursor = new Date(`${startIso}T12:00:00`);
  const end = new Date(`${endIso}T12:00:00`);
  if ((inclusiveEnd && end < cursor) || (!inclusiveEnd && end <= cursor)) return 1;
  let count = 0;
  while (inclusiveEnd ? cursor <= end : cursor < end) {
    if (rest.size >= 7 || !rest.has(cursor.getDay())) count++;
    cursor.setDate(cursor.getDate() + 1);
  }
  return Math.max(1, count);
}
function calendarDaysToSyllabusTarget() {
  const start = new Date(`${isoToday}T12:00:00`);
  const end = new Date(`${syllabusTargetDate()}T12:00:00`);
  return Math.max(1, Math.round((end - start) / 86400000));
}
function studyDaysToSyllabusTarget() { return studyDaysBetween(isoToday, syllabusTargetDate(), false); }
function routeHoursPerDay() { const hours = remainingSyllabusHours(); return hours ? hours / studyDaysToSyllabusTarget() : 0; }
function isRestDay(date = today) { return Array.isArray(planSettings?.restDays) && planSettings.restDays.includes(date.getDay()); }
function dailyCapacityHours() {
  if (!remainingChapters().length) return 0;
  const presetHours = { light: 3, steady: 5, intensive: 7 };
  if (presetHours[planSettings.difficulty]) return presetHours[planSettings.difficulty];
  if (planSettings.difficulty === 'custom' && Number(planSettings.hours) > 0) return Number(planSettings.hours);
  return Math.min(16, Math.max(1, Math.ceil(routeHoursPerDay() * 2) / 2));
}
function projectedFinishInfo() {
  const remHours = remainingSyllabusHours();
  const calDays = calendarDaysToSyllabusTarget();
  const studyDays = studyDaysToSyllabusTarget();
  const capacity = dailyCapacityHours();
  if (!remHours || !remainingChapters().length) {
    return { complete: true, remHours: 0, calDays, studyDays, requiredHours: 0, capacity: 0, finishIso: isoToday, neededStudyDays: 0, daysDiff: 0 };
  }
  const requiredHours = remHours / studyDays;
  const neededStudyDays = Math.ceil(remHours / Math.max(0.5, capacity));
  const rest = new Set(Array.isArray(planSettings?.restDays) ? planSettings.restDays : []);
  const cursor = new Date(`${isoToday}T12:00:00`);
  let counted = 0;
  for (let safety = 0; safety < 1000 && counted < neededStudyDays; safety++) {
    if (rest.size >= 7 || !rest.has(cursor.getDay())) counted++;
    if (counted < neededStudyDays) cursor.setDate(cursor.getDate() + 1);
  }
  const finishIso = toIsoDate(cursor);
  const daysDiff = Math.round((new Date(`${finishIso}T12:00:00`) - new Date(`${syllabusTargetDate()}T12:00:00`)) / 86400000);
  return { complete: false, remHours, calDays, studyDays, requiredHours, capacity, finishIso, neededStudyDays, daysDiff };
}
function monthDaysRemaining() {
  const monthDate = new Date(`${isoToday.slice(0, 7)}-01T12:00:00`);
  const lastDay = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0);
  const targetMinusOne = new Date(`${syllabusTargetDate()}T12:00:00`);
  targetMinusOne.setDate(targetMinusOne.getDate() - 1);
  const capDate = targetMinusOne < lastDay ? targetMinusOne : lastDay;
  const todayMid = new Date(`${isoToday}T12:00:00`);
  const capIso = toIsoDate(capDate < todayMid ? todayMid : capDate);
  return studyDaysBetween(isoToday, capIso, true);
}
function chaptersForHours(list, budget, maxCount = 3) {
  if (!list.length) return [];
  const chosen = [];
  let total = 0;
  for (const chapter of list) {
    const hours = chapterRemainingHours(chapter);
    if (!chosen.length || (chosen.length < maxCount && total + hours <= budget * 1.15)) {
      chosen.push(chapter);
      total += hours;
    }
    if (total >= budget) break;
  }
  return chosen;
}
function chapterStarted(chapter) { const state = stateFor(chapter.id); return Boolean(state.pyqs || chapter.topics.some((_, index) => state.topics?.[index])); }
function orderedRemainingChapters() {
  const order = ['Physics', 'Chemistry', 'Biology'];
  const focus = planSettings.focus && planSettings.focus !== 'balanced' ? planSettings.focus : null;
  const rawOffset = Math.floor((Date.now() - new Date(`${syllabusTargetDate()}T12:00:00`).getTime()) / 86400000);
  const offset = ((rawOffset % 3) + 3) % 3;
  const todayRoute = tasks.filter(task => task.system && task.date === isoToday && task.chapterId);
  const activeChapterIds = new Set(todayRoute.map(task => task.chapterId));
  const lastTodayChapter = chapters.find(chapter => chapter.id === todayRoute.at(-1)?.chapterId);
  let subjectOrder;
  if (focus) {
    const others = order.filter(subject => subject !== focus);
    const lastNonFocus = [...todayRoute].reverse().map(task => chapters.find(item => item.id === task.chapterId)).find(item => item && item.subject !== focus);
    const firstOther = lastNonFocus ? others[(others.indexOf(lastNonFocus.subject) + 1) % others.length] : others[0];
    const secondOther = others.find(subject => subject !== firstOther);
    subjectOrder = lastTodayChapter?.subject === focus ? [firstOther, secondOther, focus] : [focus, firstOther, secondOther];
  } else if (lastTodayChapter) {
    const nextIdx = (order.indexOf(lastTodayChapter.subject) + 1) % order.length;
    subjectOrder = [order[nextIdx], order[(nextIdx + 1) % 3], order[(nextIdx + 2) % 3]];
  } else {
    subjectOrder = [order[offset], order[(offset + 1) % 3], order[(offset + 2) % 3]];
  }
  const subjectRank = subject => subjectOrder.indexOf(subject);
  return remainingChapters().slice().sort((a, b) => {
    const activeDiff = (activeChapterIds.has(b.id) ? 1 : 0) - (activeChapterIds.has(a.id) ? 1 : 0);
    if (activeDiff) return activeDiff;
    const startedDiff = (chapterStarted(b) ? 1 : 0) - (chapterStarted(a) ? 1 : 0);
    // When starting fresh (no chapter yet today), never skip an already-started unfinished chapter.
    if (!lastTodayChapter && startedDiff) return startedDiff;
    return subjectRank(a.subject) - subjectRank(b.subject) ||
      startedDiff ||
      chapters.indexOf(a) - chapters.indexOf(b);
  });
}
function automaticMonthlyTarget() {
  const list = orderedRemainingChapters();
  const doneThisMonth = chaptersDoneInMonth(isoToday.slice(0, 7));
  if (!list.length) return doneThisMonth;
  const budget = dailyCapacityHours() * monthDaysRemaining();
  return doneThisMonth + chaptersForHours(list, budget, list.length).length;
}
function ensureAutomaticSchedule(forceFreshRoute = false) {
  let changed = false;
  let replacedStaleFresh = false;
  tasks.forEach(task => {
    if (!task.done && task.date < isoToday) { task.originalDate = task.originalDate || task.date; task.date = isoToday; task.carried = true; changed = true; }
    if (task.system && !task.taskKind && !task.done) { task.archived = true; changed = true; }
    if (task.system && task.date === isoToday && !task.carried && task.sv !== scheduleVersion && !task.done) { task.archived = true; changed = true; replacedStaleFresh = true; }
    if (task.system && task.chapterId && stateFor(task.chapterId).complete && !task.done) { task.done = true; changed = true; }
  });
  tasks.forEach(task => {
    if (task.archived || task.done || !task.system || task.taskKind !== 'pyq' || !task.chapterId) return;
    const chapter = chapters.find(item => item.id === task.chapterId);
    if (!chapter || stateFor(chapter.id).complete) return;
    const remainingTopicIdxs = chapterTopicIndexes(chapter);
    if (!remainingTopicIdxs.length) return;
    const scheduledTopics = new Set(
      tasks
        .filter(item => !item.archived && item.system && item.date === task.date && item.chapterId === chapter.id && item.taskKind === 'topic')
        .map(item => Number(item.topicIndex))
    );
    const allRemainingScheduled = remainingTopicIdxs.every(idx => scheduledTopics.has(Number(idx)));
    if (!allRemainingScheduled) {
      task.archived = true;
      changed = true;
      const state = stateFor(chapter.id);
      if (state.pyqs) chapterState[chapter.id] = { ...state, pyqs: false, complete: false, completedAt: null };
    }
  });
  tasks = tasks.filter(task => !task.archived);
  const todaySystems = tasks.filter(task => task.system && task.date === isoToday);
  const hasFreshTodayRoute = todaySystems.some(task => !task.carried);
  const hasPendingCarryover = todaySystems.some(task => task.carried && !task.done);
  if (!isRestDay() && (forceFreshRoute || replacedStaleFresh || !hasFreshTodayRoute) && !hasPendingCarryover && remainingChapters().length) {
    const usedIds = new Set(tasks.map(task => String(task.id)));
    let nextId = Date.now();
    while (usedIds.has(`system-${nextId}`)) nextId++;
    const route = buildDailyRoute(orderedRemainingChapters(), dailyCapacityHours(), new Set(), false)
      .filter(item => !todaySystems.some(task => task.chapterId === item.chapter.id && task.taskKind === item.kind && String(task.topicIndex ?? '') === String(item.topicIndex ?? '')));
    route.forEach((item, index) => tasks.push({ id: `system-${nextId}-${index}`, title: item.title, subject: item.chapter.subject, duration: item.duration, date: isoToday, done: false, system: true, locked: true, chapterId: item.chapter.id, taskKind: item.kind, topicIndex: item.topicIndex ?? null, carried: false, sv: scheduleVersion }));
    if (route.length) changed = true;
  }
  if (changed) persistProfiles();
}
function refreshAutomaticRoute(includeCarryover = false) {
  const todaySystemsBefore = tasks.filter(task => task.system && task.date === isoToday);
  const allTodayDone = todaySystemsBefore.length > 0 && todaySystemsBefore.every(task => task.done);
  const hasPendingCarryover = todaySystemsBefore.some(task => task.carried && !task.done);
  if (allTodayDone) {
    persistProfiles();
    return { status: 'complete', clearedCarryover: false };
  }
  if (includeCarryover) {
    tasks = tasks.filter(task => !(task.system && task.date === isoToday && !task.done));
    const profile = profiles.find(item => item.id === activeProfileId);
    if (profile) profile.routeReplanAt = Date.now();
    ensureAutomaticSchedule(true);
    persistProfiles();
    return { status: isRestDay() ? 'rest' : 'replanned', clearedCarryover: hasPendingCarryover };
  }
  if (!hasPendingCarryover) tasks = tasks.filter(task => !(task.system && task.date === isoToday && !task.carried && !task.done));
  ensureAutomaticSchedule(!hasPendingCarryover);
  persistProfiles();
  return { status: hasPendingCarryover ? 'carryover' : 'replanned', clearedCarryover: false };
}
function renderGoalAndPace() {
  const banner = $('#paceBanner');
  const month = isoToday.slice(0, 7);
  const target = automaticMonthlyTarget();
  const done = chaptersDoneInMonth(month);
  const remLeft = remainingChapters().length;
  const targetLabel = formatDate(syllabusTargetDate());
  const planStartIso = scheduleStartedAt > `${month}-01` ? scheduleStartedAt : `${month}-01`;
  const monthLastDay = new Date(Number(month.slice(0, 4)), Number(month.slice(5, 7)), 0);
  const targetMinusOne = new Date(`${syllabusTargetDate()}T12:00:00`);
  targetMinusOne.setDate(targetMinusOne.getDate() - 1);
  const monthCapDate = targetMinusOne < monthLastDay ? targetMinusOne : monthLastDay;
  const monthCapIso = toIsoDate(monthCapDate < new Date(`${planStartIso}T12:00:00`) ? new Date(`${planStartIso}T12:00:00`) : monthCapDate);
  const totalStudyDaysInWindow = studyDaysBetween(planStartIso, monthCapIso, true);
  const elapsedStudyDays = isoToday > planStartIso ? studyDaysBetween(planStartIso, isoToday, false) : 0;
  const expected = target ? Math.min(target, target * elapsedStudyDays / Math.max(1, totalStudyDaysInWindow)) : 0;
  const behind = Math.max(0, Math.ceil(expected - done));
  const progress = target ? Math.min(100, Math.round(done / target * 100)) : 0;
  const dailyHours = dailyCapacityHours();
  const dailyRoute = tasks.filter(task => task.system && task.date === isoToday);
  const dailyChapterCount = new Set(dailyRoute.map(task => task.chapterId)).size || new Set(buildDailyRoute().map(item => item.chapter.id)).size;
  $('#autoGoalHeadline').textContent = remLeft ? `${target} chapters is the month’s load.` : 'Syllabus complete.';
  $('#autoGoalCopy').textContent = remLeft ? `Calculated from ${remLeft} unfinished chapter${remLeft === 1 ? '' : 's'}, remaining hours, rest days, and your ${targetLabel} target.` : 'There is no remaining first-pass syllabus.';
  $('#autoMonthTarget').textContent = target || '0';
  $('#autoDailyTarget').textContent = remLeft ? (dailyChapterCount || '0') : '0';
  $('#autoDailyHours').textContent = dailyHours ? `${dailyHours.toFixed(1)}h` : '0h';
  $('#goalMonthLabel').textContent = monthLabel(month).toUpperCase();
  $('#goalProgressText').textContent = `${done} / ${target} chapters`;
  $('#goalProgressCopy').textContent = remLeft ? `${Math.max(0, target - done)} left this month · target ${targetLabel}.` : 'No chapters left.';
  $('#goalProgressBar').style.width = `${progress}%`;
  banner.classList.remove('pace-neutral', 'pace-behind', 'pace-normal', 'pace-fast');
  if (!remLeft) {
    $('#paceLabel').textContent = 'COMPLETE';
    $('#paceCopy').textContent = 'Every current chapter is complete. Time for revision & PYQs.';
    $('#paceBannerText').textContent = 'SYLLABUS COMPLETE — KEEP REVISING';
    $('#paceBannerCopy').textContent = 'No first-pass chapters remain.';
    $('#paceBannerValue').textContent = '80/80';
    banner.classList.add('pace-fast');
  } else if (tasks.some(task => task.carried && !task.done) || behind > 0) {
    $('#paceLabel').textContent = 'FALLING BEHIND';
    const carried = tasks.filter(task => task.carried && !task.done).length;
    const count = Math.max(behind, carried);
    $('#paceCopy').textContent = `${count} item${count === 1 ? '' : 's'} need catching up to stay on track for ${targetLabel}.`;
    $('#paceBannerText').textContent = carried ? `YOU’RE FALLING BEHIND — ${count} ITEM${count === 1 ? '' : 'S'} CARRIED FORWARD` : `YOU’RE FALLING BEHIND — ${count} CHAPTER${count === 1 ? '' : 'S'} TO CATCH UP`;
    $('#paceBannerCopy').textContent = carried ? 'Finish the carried route before adding more personal tasks.' : `Keep today’s locked route moving to hit ${targetLabel}.`;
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
    $('#paceCopy').textContent = `You are ahead of the pace needed to finish by ${targetLabel}.`;
    $('#paceBannerText').textContent = 'YOU’RE AHEAD — KEEP THE PRESSURE ON';
    $('#paceBannerCopy').textContent = `${done} chapters completed · ${Math.max(0, target - done)} left.`;
    $('#paceBannerValue').textContent = `${done}/${target}`;
    banner.classList.add('pace-fast');
  } else {
    $('#paceLabel').textContent = 'NORMAL';
    $('#paceCopy').textContent = `${Math.max(0, target - done)} chapters left this month to stay on track for ${targetLabel}.`;
    $('#paceBannerText').textContent = 'PACE IS NORMAL — KEEP MOVING';
    $('#paceBannerCopy').textContent = `${done} completed · ${Math.max(0, target - done)} remaining this month.`;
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
  const topicTotal = chapters.reduce((sum, chapter) => sum + chapter.topics.length, 0) + chapters.length;
  const topicDone = chapters.reduce((sum, chapter) => {
    const state = profileState[chapter.id] || {};
    if (state.complete) return sum + chapter.topics.length + 1;
    return sum + chapter.topics.filter((_, index) => state.topics?.[index]).length + (state.pyqs ? 1 : 0);
  }, 0);
  const inProgress = chapters.filter(chapter => {
    const state = profileState[chapter.id] || {};
    return !state.complete && (chapter.topics.some((_, index) => state.topics?.[index]) || state.pyqs);
  }).length;
  const minutes = (profile.tasks || []).filter(task => task.done).reduce((sum, task) => sum + (Number(task.duration) || 0), 0);
  return { complete, inProgress, minutes, percent: Math.round(complete / chapters.length * 100), weighted: topicTotal ? Math.round(topicDone / topicTotal * 100) : 0 };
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
      const total = list.reduce((sum, chapter) => sum + chapter.topics.length + 1, 0);
      const done = list.reduce((sum, chapter) => { const state = profile.chapterState?.[chapter.id] || {}; if (state.complete) return sum + chapter.topics.length + 1; return sum + chapter.topics.filter((_, i) => state.topics?.[i]).length + (state.pyqs ? 1 : 0); }, 0);
      const percent = total ? Math.round(done / total * 100) : 0;
      return `<div class="progress-line"><span>${subject}</span><div class="subject-bar"><i style="width:${percent}%"></i></div><strong>${percent}%</strong></div>`;
    }).join('');
    return `<details class="leader-row ${profile.id === activeProfileId ? 'is-active' : ''}"><summary><div class="rank-number">${String(index + 1).padStart(2, '0')}</div><div class="leader-main"><div class="leader-top"><strong>${escapeHtml(profile.name)}</strong><span>${stats.weighted}% covered</span></div><div class="leader-bar"><i style="width:${stats.weighted}%"></i></div><small>${note} · ${stats.complete} done · ${stats.inProgress} in progress · ${stats.minutes ? `${(stats.minutes / 60).toFixed(1)}h logged` : 'no logged study time'}</small></div><span class="leader-status">${profile.id === activeProfileId ? 'Current' : cloudEnabled ? 'View' : 'Locked'}</span></summary><div class="leader-detail"><span class="detail-hint">SUBJECT COVERAGE · TAP ROW TO CLOSE</span>${detail}</div></details>`;
  }).join('') + (ranked.length <= 1 ? `<div class="empty-state">${cloudEnabled ? 'Open this site on your friend’s device and register there — their progress will appear here automatically.' : 'Register another aspirant to compare real progress in this browser.'}</div>` : '');
}
function addProfile() { showAuth('register'); }

function openTaskDialog() { $('#taskDate').value = isoToday; $('#taskDialog').showModal(); $('#taskTitle').focus(); }
['#addTaskButton', '#addTaskButtonBottom', '#addTaskButtonPlan'].forEach(id => $(id).addEventListener('click', openTaskDialog));
$('#closeDialog').addEventListener('click', () => $('#taskDialog').close());
$('#taskForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const title = $('#taskTitle').value.trim();
  if (!title) { $('#taskTitle').focus(); return; }
  tasks.push({ id: Date.now(), title, subject: $('#taskSubject').value, duration: Number($('#taskDuration').value), date: $('#taskDate').value, done: false, system: false });
  save(); $('#taskForm').reset(); $('#taskDialog').close(); render();
});
function toggleMobileMore(force) {
  const sheet = $('#mobileMoreSheet');
  const btn = $('#mobileMoreButton');
  if (!sheet) return;
  const show = typeof force === 'boolean' ? force : sheet.hidden;
  sheet.hidden = !show;
  btn?.setAttribute('aria-expanded', String(show));
}
function switchView(view, preserveScroll = true) {
  const valid = ['dashboard', 'plan', 'syllabus', 'progress', 'aspirants', 'notes'].includes(view) ? view : 'dashboard';
  const scrollY = window.scrollY;
  toggleMobileMore(false);
  localStorage.setItem('pulseActiveView', valid);
  document.body.dataset.view = valid;
  $$('.nav-link, .mobile-nav-item[data-view]').forEach(nav => nav.classList.toggle('active', nav.dataset.view === valid));
  $$('.view').forEach(item => item.classList.toggle('active', item.id === `${valid}View`));
  if (valid === 'aspirants') refreshCloudProfiles();
  if (preserveScroll) requestAnimationFrame(() => window.scrollTo({ top: scrollY, behavior: 'instant' }));
}
function applyActiveView() {
  switchView(localStorage.getItem('pulseActiveView') || 'dashboard', false);
}
$$('[data-view]').forEach(button => button.addEventListener('click', () => switchView(button.dataset.view, true)));
$$('[data-filter]').forEach(button => button.addEventListener('click', () => { currentFilter = button.dataset.filter; $$('[data-filter]').forEach(filter => filter.classList.toggle('active', filter === button)); renderTasks(); }));
$$('[data-syllabus-filter]').forEach(button => button.addEventListener('click', () => { currentSyllabusFilter = button.dataset.syllabusFilter; $$('[data-syllabus-filter]').forEach(filter => filter.classList.toggle('active', filter === button)); renderSyllabus(); }));
$$('[data-syllabus-status]').forEach(button => button.addEventListener('click', () => { currentSyllabusStatus = button.dataset.syllabusStatus; $$('[data-syllabus-status]').forEach(chip => chip.classList.toggle('active', chip === button)); renderSyllabus(); }));
$('#syllabusClassFilter')?.addEventListener('change', event => { currentSyllabusClass = event.target.value; renderSyllabus(); });
$('#syllabusSearch')?.addEventListener('input', event => { currentSyllabusQuery = event.target.value; renderSyllabus(); });
$('#mobileMoreButton')?.addEventListener('click', event => { event.stopPropagation(); toggleMobileMore(); });
$('#mobileSettingsButton')?.addEventListener('click', () => { toggleMobileMore(false); openSettings(); });
$('#mobileAudioButton')?.addEventListener('click', () => { toggleMobileMore(false); toggleSoundPopover(true); });
$('#mobileLogoutButton')?.addEventListener('click', () => { toggleMobileMore(false); $('#logoutButton').click(); });
document.addEventListener('click', event => {
  const sheet = $('#mobileMoreSheet');
  if (sheet && !sheet.hidden && !event.target.closest('#mobileMoreSheet') && !event.target.closest('#mobileMoreButton')) {
    toggleMobileMore(false);
  }
});
$('#notesSearch')?.addEventListener('input', event => { currentNotesQuery = event.target.value; renderNotes(); });
$('#addUserButtonPage').addEventListener('click', addProfile);
$('#authForm').addEventListener('submit', handleAuth);
$('#authSwitch').addEventListener('click', () => setAuthMode(authMode === 'login' ? 'register' : 'login'));
$('#logoutButton').addEventListener('click', async () => {
  clearTimeout(saveTimer);
  pendingSave = false;
  resetTimer();
  ['#settingsDialog', '#noteDialog', '#taskDialog', '#mockDialog', '#commandDialog'].forEach(sel => { const dlg = $(sel); if (dlg?.open) dlg.close(); });
  toggleSoundPopover(false);
  toggleMobileMore(false);
  if (calmMode !== 'off') setCalmMode('off');
  if (cloudEnabled && auth.currentUser) { try { await auth.signOut(); } catch (error) { console.warn('Sign out failed.', error); } }
  localStorage.removeItem('pulseAuthId');
  showAuth(cloudEnabled || hasRegisteredProfile() ? 'login' : 'register');
});
$('#refreshLeaderboardButton').addEventListener('click', () => refreshCloudProfiles());

const baseDocTitle = 'Pulse Plan — NEET Study Planner';
let timerEndAt = 0;
let timerIsBreak = selectedTimerMinutes === 5;
function updateTimer() {
  const minutes = Math.floor(timerSeconds / 60);
  const seconds = timerSeconds % 60;
  const formatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  $('#timerDisplay').textContent = formatted;
  document.title = timerRunning ? `${formatted} — Pulse Plan` : baseDocTitle;
}
function resetTimer() {
  clearInterval(timerInterval);
  timerRunning = false;
  timerEndAt = 0;
  timerSeconds = selectedTimerMinutes * 60;
  if (soundSyncTimer && calmMode !== 'off') { stopCalmAudio(); calmMode = 'off'; updateSoundButton(); }
  $('#timerButton').textContent = 'Start focus';
  $('#timerStatus').textContent = 'Ready when you are.';
  updateTimer();
}
$('#timerButton').addEventListener('click', () => {
  if (!timerRunning && timerSeconds <= 0) timerSeconds = selectedTimerMinutes * 60;
  timerRunning = !timerRunning;
  $('#timerButton').textContent = timerRunning ? 'Pause focus' : 'Resume focus';
  $('#timerStatus').textContent = timerRunning ? (timerIsBreak ? 'Short break — rest your eyes.' : 'Stay with it. You’re doing great.') : 'Paused for a moment.';
  if (soundSyncTimer && !timerIsBreak) {
    if (timerRunning && calmMode === 'off') {
      calmMode = localStorage.getItem('pulseLastCalmMode') || '432';
      startCalmAudio(calmMode);
      updateSoundButton();
    } else if (!timerRunning && calmMode !== 'off') {
      stopCalmAudio();
      calmMode = 'off';
      updateSoundButton();
    }
  }
  if (timerRunning) {
    timerEndAt = Date.now() + timerSeconds * 1000;
    timerInterval = setInterval(() => {
      timerSeconds = Math.max(0, Math.ceil((timerEndAt - Date.now()) / 1000));
      if (timerSeconds <= 0) {
        clearInterval(timerInterval);
        timerRunning = false;
        timerEndAt = 0;
        const finishedMinutes = selectedTimerMinutes;
        const wasBreak = timerIsBreak;
        timerSeconds = finishedMinutes * 60;
        $('#timerButton').textContent = 'Start focus';
        $('#timerStatus').textContent = wasBreak ? 'Break complete. Ready to focus.' : `${finishedMinutes}-minute session logged. Take a short break!`;
        playCompletionChime();
        if (!wasBreak) {
          tasks.push({ id: `focus-${Date.now()}`, title: `Focus session — ${finishedMinutes} min`, subject: 'Focus', duration: finishedMinutes, date: isoToday, done: true, system: false });
          toast(`${finishedMinutes}m focus session logged.`);
          save(); render();
        } else {
          toast('Break complete — ready for focus.');
        }
        if (soundSyncTimer && calmMode !== 'off') { stopCalmAudio(); calmMode = 'off'; updateSoundButton(); }
        document.title = baseDocTitle;
        updateTimer();
        return;
      }
      updateTimer();
    }, 500);
  } else {
    clearInterval(timerInterval);
    timerEndAt = 0;
    document.title = baseDocTitle;
  }
});
$('#resetTimerButton').addEventListener('click', resetTimer);
$$('.preset').forEach(preset => preset.addEventListener('click', () => {
  $$('.preset').forEach(item => item.classList.remove('active'));
  preset.classList.add('active');
  selectedTimerMinutes = Number(preset.dataset.minutes);
  timerIsBreak = /break/i.test(preset.textContent || '');
  localStorage.setItem('pulseTimerMinutes', String(selectedTimerMinutes));
  $('#customTimerMinutes').value = '';
  resetTimer();
}));
$('#applyTimerButton').addEventListener('click', () => {
  const minutes = Number($('#customTimerMinutes').value);
  if (!minutes || minutes < 1 || minutes > 180) { toast('Enter a timer between 1 and 180 min.'); return; }
  selectedTimerMinutes = Math.round(minutes);
  timerIsBreak = false;
  localStorage.setItem('pulseTimerMinutes', String(selectedTimerMinutes));
  $$('.preset').forEach(item => item.classList.remove('active'));
  resetTimer();
  $('#timerStatus').textContent = `${selectedTimerMinutes}-minute focus ready.`;
});

function updateCountdown() { const target = new Date(`${examDate}T14:00:00`).getTime(); const remaining = Math.max(0, target - Date.now()); const days = Math.floor(remaining / 86400000); const hours = Math.floor((remaining % 86400000) / 3600000); const minutes = Math.floor((remaining % 3600000) / 60000); const seconds = Math.floor((remaining % 60000) / 1000); $('#daysLeft').textContent = days; setCountdownUnit('#hoursLeft', String(hours).padStart(2, '0')); setCountdownUnit('#minutesLeft', String(minutes).padStart(2, '0')); setCountdownUnit('#secondsLeft', String(seconds).padStart(2, '0')); }
function setCountdownUnit(selector, value) { const element = $(selector); if (element.textContent === value) return; element.textContent = value; element.classList.remove('is-ticking'); void element.offsetWidth; element.classList.add('is-ticking'); }
function setExamDate() { const value = prompt('Enter your NEET exam date (YYYY-MM-DD):', examDate); if (value && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(new Date(`${value}T12:00:00`).getTime())) { examDate = value; hasCustomExamDate = true; localStorage.setItem('pulseExamDate', examDate); render(); } }
$('#setDateButton').addEventListener('click', setExamDate);
$('#daysLeft').addEventListener('click', setExamDate);
let refreshBtnTimer = null;
$('#addDailyPlanButton').addEventListener('click', () => {
  const result = refreshAutomaticRoute(true);
  render();
  const label = result.status === 'complete'
    ? 'Today’s target is already complete ✓'
    : result.status === 'rest'
      ? 'Rest day — route cleared ✓'
      : 'Plan refreshed ✓';
  $('#addDailyPlanButton').textContent = label;
  clearTimeout(refreshBtnTimer);
  refreshBtnTimer = setTimeout(() => { $('#addDailyPlanButton').textContent = 'Refresh automatic route'; }, 2200);
});
$('#resetButton').addEventListener('click', () => {
  if (!confirm('Reset this aspirant’s tasks, chapter checklist, mock tests, and progress?')) return;
  const profile = profiles.find(item => item.id === activeProfileId);
  if (profile) {
    const now = Date.now();
    const dt = { ...(profile.deletedTaskIds || {}) };
    tasks.forEach(t => { if (!t.system) dt[String(t.id)] = now; });
    const dm = { ...(profile.deletedMockIds || {}) };
    mockTests.forEach(m => { dm[String(m.id)] = now; });
    profile.deletedTaskIds = dt;
    profile.deletedMockIds = dm;
    profile.routeReplanAt = now;
  }
  tasks = []; chapterState = {}; mockTests = []; scheduleStartedAt = isoToday;
  persistProfiles(); render(); toast('Aspirant data reset.');
});
function applyTheme() {
  const hour = new Date().getHours();
  const autoDark = hour >= 17 || hour < 5;
  const dark = themeMode === 'dark' || (themeMode === 'auto' && autoDark);
  document.body.classList.toggle('dark-mode', dark);
  document.body.classList.remove('soft-mode');
  const button = $('#themeButton');
  button.textContent = themeMode === 'auto' ? '◐' : themeMode === 'light' ? '☼' : '☾';
  button.title = `Theme: ${themeMode}${themeMode === 'auto' ? ' (dark 5pm–5am)' : ''}`;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.setAttribute('content', dark ? '#111210' : '#eeeeec');
}
$('#themeButton').addEventListener('click', () => {
  themeMode = themeMode === 'auto' ? 'light' : themeMode === 'light' ? 'dark' : 'auto';
  localStorage.setItem('pulseThemeMode', themeMode);
  applyTheme();
});

const calmAudioModes = {
  off: { label: 'Off' },
  '432': {
    label: '432 Hz · calm focus',
    refHz: 432,
    refSemi: 0, // A4 = 432 Hz
    bpm: 54,
    cutoff: 820,
    // Warm, nostalgic study-piano progression: Fmaj7 -> G6 -> Em7 -> Am9
    bars: [
      { bass: -16, pad: [-4, 0], arp: [-9, -4, 0, 7] },
      { bass: -14, pad: [-2, 2], arp: [-7, -2, 2, 7] },
      { bass: -17, pad: [-5, -2], arp: [-10, -5, -2, 5] },
      { bass: -12, pad: [-5, 3], arp: [-5, 0, 3, 5] },
      { bass: -16, pad: [-4, 0], arp: [-9, 0, 3, 7] },
      { bass: -14, pad: [-2, 2], arp: [-7, 2, 5, 7] },
      { bass: -17, pad: [-5, -2], arp: [-10, -2, 2, 3] },
      { bass: -12, pad: [-5, 0], arp: [-5, -2, 0] }
    ]
  },
  '528': {
    label: '528 Hz · deep flow',
    refHz: 528,
    refSemi: 3, // C5 = 528 Hz
    bpm: 58,
    cutoff: 920,
    // Clear, serene flow progression: Cmaj9 -> Am9 -> Fmaj7 -> G6
    bars: [
      { bass: -21, pad: [-9, -2], arp: [-9, -5, -2, 5] },
      { bass: -12, pad: [-5, 3], arp: [-5, 0, 3, 7] },
      { bass: -16, pad: [-4, 0], arp: [-9, -4, 0, 3] },
      { bass: -14, pad: [-2, 2], arp: [-7, -2, 2] },
      { bass: -21, pad: [-5, -2], arp: [-5, -2, 2, 3] },
      { bass: -12, pad: [-9, 0], arp: [-9, -5, 0, 7] },
      { bass: -16, pad: [-4, 3], arp: [-4, 0, 3, 5] },
      { bass: -14, pad: [-2, 2], arp: [-2, 2, 3] }
    ]
  }
};
let calmMode = 'off';
let calmVolume = Number(localStorage.getItem('pulseSoundVolume'));
if (Number.isNaN(calmVolume) || localStorage.getItem('pulseSoundVolume') === null) calmVolume = 70;
calmVolume = Math.max(0, Math.min(100, calmVolume));
let soundNoiseEnabled = localStorage.getItem('pulseSoundNoise') === '1';
let soundSyncTimer = localStorage.getItem('pulseSoundSyncTimer') === '1';
let calmCtx = null;
let calmMaster = null;
let calmReverb = null;
let calmDry = null;
let calmWet = null;
let calmNoiseSource = null;
let calmNoiseGain = null;
let calmTimers = [];
let calmRunId = 0;

function toast(message, duration = 2600) {
  const stack = $('#toastStack');
  if (!stack || !message) return;
  while (stack.children.length >= 3) stack.firstChild.remove();
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  stack.appendChild(el);
  requestAnimationFrame(() => el.classList.add('is-visible'));
  setTimeout(() => {
    el.classList.remove('is-visible');
    setTimeout(() => el.remove(), 260);
  }, duration);
}
function calmMasterTarget() {
  return Math.max(0.0001, (calmVolume / 100) * 0.42);
}
function updateNoiseLayer() {
  if (!calmCtx || !calmMaster) return;
  const shouldPlay = soundNoiseEnabled && (calmMode !== 'off');
  if (shouldPlay && !calmNoiseSource) {
    const length = calmCtx.sampleRate * 3;
    const buffer = calmCtx.createBuffer(2, length, calmCtx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let last = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02;
        data[i] = last * 3.1;
      }
    }
    const src = calmCtx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const filter = calmCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, calmCtx.currentTime);
    const gain = calmCtx.createGain();
    gain.gain.setValueAtTime(0.0001, calmCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.14, calmCtx.currentTime + 1.0);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(calmMaster);
    src.start();
    calmNoiseSource = src;
    calmNoiseGain = gain;
  } else if (!shouldPlay && calmNoiseSource && calmNoiseGain) {
    const src = calmNoiseSource;
    const gain = calmNoiseGain;
    calmNoiseSource = null;
    calmNoiseGain = null;
    const now = calmCtx.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
    setTimeout(() => { try { src.stop(); src.disconnect(); gain.disconnect(); } catch (e) {} }, 700);
  }
}
function playCompletionChime() {
  if (calmVolume <= 0) return;
  const ctx = ensureCalmBus();
  if (!ctx) return;
  const scale = calmVolume / 100;
  const now = ctx.currentTime;
  [432, 648, 864].forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + idx * 0.09);
    gain.gain.setValueAtTime(0.0001, now + idx * 0.09);
    gain.gain.linearRampToValueAtTime((0.065 * scale) / (idx + 1), now + idx * 0.09 + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.09 + 2.6);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.onended = () => { try { osc.disconnect(); gain.disconnect(); } catch (e) {} };
    osc.start(now + idx * 0.09);
    osc.stop(now + idx * 0.09 + 2.7);
  });
}

function calmNoteFreq(preset, semiFromA4) {
  return preset.refHz * Math.pow(2, (semiFromA4 - preset.refSemi) / 12);
}
function clearCalmTimers() {
  calmTimers.forEach(id => clearTimeout(id));
  calmTimers = [];
}
function createCalmReverbBuffer(ctx, duration = 3.8, decay = 2.6) {
  const length = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
  let last = 0;
  for (let ch = 0; ch < 2; ch++) {
    const data = buffer.getChannelData(ch);
    last = 0;
    for (let i = 0; i < length; i++) {
      // One-pole smoothed noise gives a warm, velvet hall tail instead of bright fizz
      const white = (Math.random() * 2 - 1);
      last = last * 0.72 + white * 0.28;
      data[i] = last * Math.pow(1 - i / length, decay);
    }
  }
  return buffer;
}
function ensureCalmBus() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!calmCtx) calmCtx = new AudioCtx();
  if (calmCtx.state === 'suspended') calmCtx.resume().catch(() => {});
  if (!calmMaster) {
    calmMaster = calmCtx.createGain();
    calmMaster.gain.setValueAtTime(0.0001, calmCtx.currentTime);
    calmDry = calmCtx.createGain();
    calmDry.gain.setValueAtTime(0.58, calmCtx.currentTime);
    calmWet = calmCtx.createGain();
    calmWet.gain.setValueAtTime(0.56, calmCtx.currentTime);
    calmReverb = calmCtx.createConvolver();
    calmReverb.buffer = createCalmReverbBuffer(calmCtx, 3.8, 2.6);
    calmDry.connect(calmMaster);
    calmReverb.connect(calmWet);
    calmWet.connect(calmMaster);
    calmMaster.connect(calmCtx.destination);
  }
  return calmCtx;
}
// Warm felt-piano / electric Rhodes tone
function playCalmTone(freq, { duration = 3.6, attack = 0.045, gain = 0.08, cutoff = 840, pan = 0, overtone = 0.13, detune = 0 }) {
  if (!calmCtx || !calmDry || !calmReverb) return;
  const ctx = calmCtx;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const felt = ctx.createOscillator();
  const osc2Gain = ctx.createGain();
  const feltGain = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  const env = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq + detune, now);
  osc2.type = 'sine';
  osc2.frequency.setValueAtTime((freq + detune) * 2, now);
  osc2Gain.gain.setValueAtTime(overtone, now);
  felt.type = 'triangle';
  felt.frequency.setValueAtTime(freq, now);
  feltGain.gain.setValueAtTime(0.06, now);
  feltGain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(cutoff, now);
  filter.frequency.exponentialRampToValueAtTime(Math.max(240, cutoff * 0.34), now + duration);
  filter.Q.setValueAtTime(0.5, now);

  env.gain.setValueAtTime(0.0001, now);
  env.gain.linearRampToValueAtTime(gain, now + attack);
  env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(filter);
  osc2.connect(osc2Gain); osc2Gain.connect(filter);
  felt.connect(feltGain); feltGain.connect(filter);
  filter.connect(env);

  let tail = env;
  if (typeof ctx.createStereoPanner === 'function') {
    const panner = ctx.createStereoPanner();
    panner.pan.setValueAtTime(pan, now);
    env.connect(panner);
    tail = panner;
  }
  tail.connect(calmDry);
  tail.connect(calmReverb);

  osc.onended = () => {
    try {
      osc.disconnect(); osc2.disconnect(); felt.disconnect();
      osc2Gain.disconnect(); feltGain.disconnect();
      filter.disconnect(); env.disconnect();
      if (tail !== env) tail.disconnect();
    } catch (e) {}
  };
  osc.start(now); osc2.start(now); felt.start(now);
  const stopAt = now + duration + 0.14;
  osc.stop(stopAt); osc2.stop(stopAt); felt.stop(stopAt);
}
function stopCalmAudio() {
  calmRunId++;
  clearCalmTimers();
  updateNoiseLayer();
  if (!calmCtx || !calmMaster) return;
  const now = calmCtx.currentTime;
  calmMaster.gain.cancelScheduledValues(now);
  calmMaster.gain.setValueAtTime(Math.max(0.0001, calmMaster.gain.value), now);
  calmMaster.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
}
function startCalmAudio(mode) {
  const preset = calmAudioModes[mode];
  if (!preset || !preset.refHz) { stopCalmAudio(); return; }
  const ctx = ensureCalmBus();
  if (!ctx) return;

  calmRunId++;
  const runId = calmRunId;
  clearCalmTimers();
  localStorage.setItem('pulseLastCalmMode', mode);

  const now = ctx.currentTime;
  calmMaster.gain.cancelScheduledValues(now);
  calmMaster.gain.setValueAtTime(Math.max(0.0001, calmMaster.gain.value), now);
  calmMaster.gain.exponentialRampToValueAtTime(calmMasterTarget(), now + 1.0);
  updateNoiseLayer();

  const beatMs = Math.round(60000 / preset.bpm);
  const barMs = beatMs * 4;
  let barIndex = 0;

  function scheduleBar() {
    if (runId !== calmRunId || calmMode === 'off') return;
    const bar = preset.bars[barIndex % preset.bars.length];
    barIndex++;

    // Warm, wide stereo bass & fading chord cushion (swells and breathes out smoothly)
    const bassFreq = calmNoteFreq(preset, bar.bass);
    playCalmTone(bassFreq, { duration: (barMs / 1000) * 1.15, attack: 0.7, gain: 0.068, cutoff: 340, pan: -0.18, overtone: 0.05, detune: -0.4 });
    playCalmTone(bassFreq, { duration: (barMs / 1000) * 1.15, attack: 0.75, gain: 0.052, cutoff: 320, pan: 0.18, overtone: 0.04, detune: 0.4 });
    bar.pad.forEach((semi, idx) => {
      playCalmTone(calmNoteFreq(preset, semi), {
        duration: (barMs / 1000) * 1.12,
        attack: 1.1,
        gain: 0.028,
        cutoff: 520,
        pan: idx === 0 ? -0.42 : 0.42,
        overtone: 0.03,
        detune: idx === 0 ? -0.5 : 0.5
      });
    });

    // Gentle, flowing felt-piano arpeggio (steady calm heartbeat — leaves breath at bar end)
    bar.arp.forEach((semi, beat) => {
      const delay = beat * beatMs + (beat === 0 ? 12 : Math.floor((Math.random() - 0.5) * 28));
      const pan = -0.32 + (beat % 4) * 0.21;
      const isLead = beat === bar.arp.length - 1;
      const timer = setTimeout(() => {
        if (runId !== calmRunId || calmMode === 'off') return;
        playCalmTone(calmNoteFreq(preset, semi), {
          duration: (beatMs / 1000) * (isLead ? 3.4 : 2.5),
          attack: 0.04 + (beat === 0 ? 0.02 : 0),
          gain: isLead ? 0.095 : beat === 0 ? 0.088 : 0.072,
          cutoff: preset.cutoff + (isLead ? 120 : 0),
          pan,
          overtone: isLead ? 0.16 : 0.11
        });
      }, Math.max(0, delay));
      calmTimers.push(timer);
    });

    calmTimers.push(setTimeout(scheduleBar, barMs));
  }

  scheduleBar();
}
function updateSoundButton() {
  const button = $('#soundButton');
  if (button) {
    const playing = calmMode !== 'off';
    const preset = calmAudioModes[calmMode];
    button.classList.toggle('is-playing', playing);
    button.setAttribute('aria-pressed', String(playing));
    button.title = playing
      ? `Calm music: ${preset.label} (click to switch / turn off)`
      : 'Calm music: Off (click for 432 Hz / 528 Hz)';
  }
  $$('[data-sound-mode]').forEach(chip => chip.classList.toggle('is-active', chip.dataset.soundMode === calmMode));
  const volEl = $('#soundVolume');
  if (volEl) volEl.value = String(calmVolume);
  const volLabel = $('#soundVolumeLabel');
  if (volLabel) volLabel.textContent = `${calmVolume}%`;
  const noiseEl = $('#soundNoiseToggle');
  if (noiseEl) noiseEl.checked = soundNoiseEnabled;
  const syncEl = $('#soundSyncTimer');
  if (syncEl) syncEl.checked = soundSyncTimer;
}
function setCalmMode(nextMode) {
  calmMode = nextMode;
  if (calmMode === 'off') stopCalmAudio();
  else startCalmAudio(calmMode);
  updateSoundButton();
}
function toggleSoundPopover(force) {
  const pop = $('#soundPopover');
  const caret = $('#soundMenuButton');
  if (!pop) return;
  const show = typeof force === 'boolean' ? force : pop.hidden;
  pop.hidden = !show;
  caret?.setAttribute('aria-expanded', String(show));
}
const soundBtn = $('#soundButton');
if (soundBtn) {
  soundBtn.addEventListener('click', () => {
    setCalmMode(calmMode === 'off' ? '432' : calmMode === '432' ? '528' : 'off');
  });
  soundBtn.addEventListener('contextmenu', event => { event.preventDefault(); toggleSoundPopover(); });
  updateSoundButton();
}
$('#soundMenuButton')?.addEventListener('click', event => { event.stopPropagation(); toggleSoundPopover(); });
$('#closeSoundPopover')?.addEventListener('click', () => toggleSoundPopover(false));
$$('[data-sound-mode]').forEach(chip => chip.addEventListener('click', () => setCalmMode(chip.dataset.soundMode)));
$('#soundVolume')?.addEventListener('input', event => {
  calmVolume = Number(event.target.value);
  localStorage.setItem('pulseSoundVolume', String(calmVolume));
  const volLabel = $('#soundVolumeLabel');
  if (volLabel) volLabel.textContent = `${calmVolume}%`;
  if (calmCtx && calmMaster && calmMode !== 'off') {
    calmMaster.gain.setTargetAtTime(calmMasterTarget(), calmCtx.currentTime, 0.08);
  }
});
$('#soundNoiseToggle')?.addEventListener('change', event => {
  soundNoiseEnabled = event.target.checked;
  localStorage.setItem('pulseSoundNoise', soundNoiseEnabled ? '1' : '0');
  updateNoiseLayer();
});
$('#soundSyncTimer')?.addEventListener('change', event => {
  soundSyncTimer = event.target.checked;
  localStorage.setItem('pulseSoundSyncTimer', soundSyncTimer ? '1' : '0');
  toast(soundSyncTimer ? 'Focus music will sync with timer.' : 'Timer audio sync turned off.');
});
document.addEventListener('click', event => {
  const pop = $('#soundPopover');
  if (pop && !pop.hidden && !event.target.closest('.sound-wrap')) toggleSoundPopover(false);
});
function applySidebar() {
  document.body.classList.toggle('sidebar-collapsed', sidebarCollapsed);
  const button = $('#sidebarToggle');
  button.textContent = sidebarCollapsed ? '»' : '«';
  button.title = sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar';
}
$('#sidebarToggle').addEventListener('click', () => {
  sidebarCollapsed = !sidebarCollapsed;
  localStorage.setItem('pulseSidebarCollapsed', sidebarCollapsed ? '1' : '0');
  applySidebar();
});
setInterval(() => { applyTheme(); updateGreeting(); }, 60000);

const allowedNoteTags = new Set(['B', 'STRONG', 'I', 'EM', 'U', 'S', 'STRIKE', 'BR', 'P', 'DIV', 'SPAN', 'UL', 'OL', 'LI', 'H1', 'H2', 'H3', 'H4', 'BLOCKQUOTE', 'PRE', 'CODE', 'A', 'TABLE', 'THEAD', 'TBODY', 'TR', 'TH', 'TD']);
const dropNoteTags = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'SVG', 'MATH', 'NOSCRIPT', 'TEMPLATE', 'LINK', 'META']);
const allowedNoteStyles = ['text-align', 'font-size', 'font-weight', 'font-style', 'text-decoration', 'margin-left', 'padding-left'];
function sanitizeNoteHtml(html) {
  const parsed = new DOMParser().parseFromString(`<div>${String(html || '')}</div>`, 'text/html');
  const root = parsed.body.firstChild;
  function clean(node) {
    let child = node.firstChild;
    while (child) {
      const next = child.nextSibling;
      if (child.nodeType === Node.ELEMENT_NODE) {
        if (dropNoteTags.has(child.tagName)) {
          child.remove();
          child = next;
          continue;
        }
        if (!allowedNoteTags.has(child.tagName)) {
          const firstPromoted = child.firstChild;
          child.replaceWith(...child.childNodes);
          child = firstPromoted || next;
          continue;
        }
        [...child.attributes].forEach(attribute => {
          const name = attribute.name.toLowerCase();
          if (name === 'style') {
            const kept = attribute.value.split(';').map(rule => rule.trim()).filter(rule => {
              const colon = rule.indexOf(':');
              if (colon <= 0) return false;
              const prop = rule.slice(0, colon).trim().toLowerCase();
              return allowedNoteStyles.includes(prop);
            });
            if (kept.length) child.setAttribute('style', kept.join('; ')); else child.removeAttribute('style');
          } else if (name === 'href' && child.tagName === 'A' && /^https?:\/\//i.test(attribute.value.trim())) {
            child.setAttribute('href', attribute.value.trim());
            child.setAttribute('target', '_blank');
            child.setAttribute('rel', 'noreferrer');
          } else child.removeAttribute(attribute.name);
        });
        clean(child);
      } else if (child.nodeType !== Node.TEXT_NODE) {
        child.remove();
      }
      child = next;
    }
  }
  clean(root);
  return root.innerHTML;
}
function notePlainText(html) {
  const parsed = new DOMParser().parseFromString(String(html || ''), 'text/html');
  return parsed.body?.textContent || '';
}
function noteStatus(message) { $('#noteStatus').textContent = message; }
function updateNoteWordCount() {
  const el = $('#noteWordCount');
  if (!el) return;
  const text = notePlainText($('#noteEditor')?.innerHTML || '').trim();
  const words = text ? text.split(/\s+/).length : 0;
  el.textContent = `${words} word${words === 1 ? '' : 's'}`;
}
function renderNotes() {
  $('#notesMode').textContent = cloudEnabled ? 'Shared live' : 'This browser';
  const query = currentNotesQuery.trim().toLowerCase();
  const sorted = notes
    .filter(note => {
      if (!query) return true;
      const hay = `${note.title || ''} ${note.author || ''} ${notePlainText(note.html)}`.toLowerCase();
      return hay.includes(query);
    })
    .slice()
    .sort((a, b) => Number(b.updatedAt || 0) - Number(a.updatedAt || 0));
  $('#notesList').innerHTML = sorted.length ? sorted.map(note => `<button type="button" class="note-card" data-note="${escapeHtml(note.id)}" aria-label="Open note: ${escapeHtml(note.title || 'Untitled note')}"><strong>${escapeHtml(note.title || 'Untitled note')}</strong><small>${escapeHtml(note.author || 'Aspirant')} · ${new Date(note.updatedAt || Date.now()).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</small><span class="note-preview">${escapeHtml(notePlainText(note.html).slice(0, 140))}</span></button>`).join('') : `<div class="empty-state">${query ? 'No notes match your search.' : 'No shared notes yet. Start one.'}</div>`;
  $$('[data-note]').forEach(card => card.addEventListener('click', () => openNote(card.dataset.note)));
}
let noteDirty = false;
function openNote(id) {
  const note = notes.find(item => item.id === id);
  if (!note) return;
  activeNoteId = id;
  $('#noteTitle').value = note.title || '';
  $('#noteEditor').innerHTML = sanitizeNoteHtml(note.html || '');
  $('#noteMeta').textContent = `${note.author || 'Shared'} · ${new Date(note.updatedAt || Date.now()).toLocaleDateString('en-IN')}`;
  $('#noteDialogTitle').textContent = 'Edit note';
  noteStatus('');
  noteDirty = false;
  updateNoteWordCount();
  if (!$('#noteDialog').open) $('#noteDialog').showModal();
}
function resetNoteEditor() {
  activeNoteId = null;
  $('#noteTitle').value = '';
  $('#noteEditor').innerHTML = '';
  $('#noteMeta').textContent = '';
  noteStatus('');
  noteDirty = false;
  updateNoteWordCount();
}
function closeNoteDialogSafely() {
  if (noteDirty && !confirm('Close without saving your note changes?')) return;
  noteDirty = false;
  if ($('#noteDialog').open) $('#noteDialog').close();
}
function newNote() {
  resetNoteEditor();
  $('#noteMeta').textContent = 'New shared note';
  $('#noteDialogTitle').textContent = 'New note';
  if (!$('#noteDialog').open) $('#noteDialog').showModal();
  $('#noteTitle').focus();
}
function persistNotesPendingShare() {
  safeSetStorage('pulseNotesPendingShare', JSON.stringify(notesPendingShare));
}
async function saveNote() {
  const title = $('#noteTitle').value.trim() || 'Untitled note';
  const html = sanitizeNoteHtml($('#noteEditor').innerHTML);
  if (!notePlainText(html).trim()) { noteStatus('Write something before saving.'); return; }
  const id = activeNoteId || `note-${Date.now()}`;
  const note = { id, title, html, author: profiles.find(item => item.id === activeProfileId)?.name || 'Aspirant', authorId: auth?.currentUser?.uid || null, updatedAt: Date.now() };
  let shared = false;
  if (cloudEnabled) {
    try {
      await db.collection('notes').doc(id).set(note);
      notesPendingShare = notesPendingShare.filter(item => item !== id);
      persistNotesPendingShare();
      shared = true;
      noteStatus('Saved and shared.');
    } catch (error) {
      console.warn('Notes save failed.', error);
      if (!notesPendingShare.includes(id)) notesPendingShare.push(id);
      persistNotesPendingShare();
      noteStatus('Saved here — will retry sharing.');
    }
  } else noteStatus('Saved in this browser.');
  const index = notes.findIndex(item => item.id === id);
  if (index >= 0) notes[index] = note; else notes.push(note);
  activeNoteId = id;
  noteDirty = false;
  safeSetStorage('pulseNotes', JSON.stringify(notes));
  renderNotes();
  toast(cloudEnabled ? (shared ? 'Note saved & shared.' : 'Note saved offline — will sync.') : 'Note saved.');
  if ($('#noteDialog').open) $('#noteDialog').close();
}
async function deleteNote() {
  if (!activeNoteId) { noteStatus('Open a note first.'); return; }
  if (!confirm('Delete this note for everyone?')) return;
  const targetId = activeNoteId;
  if (cloudEnabled) {
    try { await db.collection('notes').doc(targetId).delete(); }
    catch (error) { console.warn('Note delete failed.', error); noteStatus('Could not delete the shared note. Try again.'); return; }
  }
  notesPendingShare = notesPendingShare.filter(item => item !== targetId);
  persistNotesPendingShare();
  notes = notes.filter(item => item.id !== targetId);
  activeNoteId = null;
  noteDirty = false;
  safeSetStorage('pulseNotes', JSON.stringify(notes));
  resetNoteEditor();
  renderNotes();
  toast('Note deleted.');
  if ($('#noteDialog').open) $('#noteDialog').close();
}
const storedPendingNotes = safeJsonParse('pulseNotesPendingShare', []);
let notesPendingShare = Array.isArray(storedPendingNotes) ? storedPendingNotes.map(String) : [];
let notesListenerUid = null;
let notesSnapshotSeq = 0;
function watchNotes() {
  if (!cloudEnabled) return;
  const uid = auth?.currentUser?.uid || null;
  if (notesUnsub && notesListenerUid === uid) return;
  if (notesUnsub) notesUnsub();
  notesListenerUid = uid;
  notesUnsub = db.collection('notes').onSnapshot(async snapshot => {
    const seq = ++notesSnapshotSeq;
    const remote = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    const merged = remote.slice();
    for (const id of notesPendingShare.slice()) {
      const local = notes.find(note => note.id === id);
      if (!local || merged.some(note => note.id === id)) {
        notesPendingShare = notesPendingShare.filter(item => item !== id);
        persistNotesPendingShare();
        continue;
      }
      try {
        await db.collection('notes').doc(id).set(local);
        notesPendingShare = notesPendingShare.filter(item => item !== id);
        persistNotesPendingShare();
      } catch (error) { console.warn('Could not share a saved note yet; retrying on next update.', error); }
      merged.push(local);
    }
    if (seq !== notesSnapshotSeq) return; // Discard stale snapshot
    notes = merged;
    safeSetStorage('pulseNotes', JSON.stringify(notes));
    renderNotes();
    if (activeNoteId && !notes.some(item => item.id === activeNoteId)) {
      if (noteDirty) toast('This note was deleted elsewhere — save to keep a copy.');
      else resetNoteEditor();
    }
  }, error => console.warn('Shared notes unavailable.', error));
}
$('#newNoteButton').addEventListener('click', newNote);
$('#closeNoteDialog').addEventListener('click', closeNoteDialogSafely);
$('#closeNoteButton').addEventListener('click', closeNoteDialogSafely);
$('#noteDialog').addEventListener('cancel', event => {
  if (noteDirty && !confirm('Close without saving your note changes?')) event.preventDefault();
  else noteDirty = false;
});
$('#noteTitle').addEventListener('input', () => { noteDirty = true; });
$('#saveNoteButton').addEventListener('click', saveNote);
$('#deleteNoteButton').addEventListener('click', deleteNote);
$('#copyNoteButton')?.addEventListener('click', async () => {
  const text = `${$('#noteTitle').value.trim()}\n\n${notePlainText($('#noteEditor').innerHTML)}`.trim();
  if (!text) return;
  try { await navigator.clipboard.writeText(text); toast('Note text copied.'); }
  catch (error) { noteStatus('Copy unavailable in this browser.'); }
});
$('#noteEditor').addEventListener('input', () => { noteDirty = true; updateNoteWordCount(); });
$('#noteEditor').addEventListener('paste', event => {
  const html = event.clipboardData?.getData('text/html');
  if (!html) return;
  event.preventDefault();
  document.execCommand('insertHTML', false, sanitizeNoteHtml(html));
  noteStatus('Formatting preserved.');
});
$$('#formatToolbar button').forEach(button => {
  button.addEventListener('mousedown', event => event.preventDefault());
  button.addEventListener('click', () => { $('#noteEditor').focus(); document.execCommand(button.dataset.command, false, null); });
});
$('#noteBlock').addEventListener('change', event => { $('#noteEditor').focus(); document.execCommand('formatBlock', false, event.target.value); });
$('#noteSize').addEventListener('change', event => { $('#noteEditor').focus(); document.execCommand('fontSize', false, event.target.value); });
function syncSettingsForm() {
  const difficulty = planSettings.difficulty || 'automatic';
  $$('[name="workload"]').forEach(input => { input.checked = input.value === difficulty; });
  $('#settingHours').value = planSettings.hours || '';
  updateCustomHoursField();
  $$('[data-rest-day]').forEach(input => { input.checked = planSettings.restDays.includes(Number(input.dataset.restDay)); });
  updateRestDaySelection();
  $('#settingFocus').value = planSettings.focus || 'balanced';
  const targetInput = $('#settingSyllabusTarget');
  if (targetInput) targetInput.value = syllabusTargetDate();
}
function openSettings() {
  syncSettingsForm();
  $('#settingsNote').textContent = cloudEnabled ? 'Saved with this aspirant and synced.' : 'Saved in this browser.';
  $('#settingsDialog').showModal();
}
$('#settingsButton').addEventListener('click', openSettings);
function updateCustomHoursField() {
  const selected = $('[name="workload"]:checked')?.value || 'automatic';
  const custom = selected === 'custom';
  $('#settingHours').disabled = !custom;
  $('#settingHoursLabel').classList.toggle('is-disabled', !custom);
  $$('.workload-option').forEach(option => {
    const input = option.querySelector('input[name="workload"]');
    option.classList.toggle('is-selected', Boolean(input?.checked));
  });
}
function updateRestDaySelection() {
  $$('#restDays label').forEach(label => {
    const input = label.querySelector('input[data-rest-day]');
    label.classList.toggle('is-selected', Boolean(input?.checked));
  });
}
$$('[name="workload"]').forEach(input => input.addEventListener('change', updateCustomHoursField));
$$('[data-rest-day]').forEach(input => input.addEventListener('change', updateRestDaySelection));
$('#closeSettings').addEventListener('click', () => $('#settingsDialog').close());
$('#saveSettingsButton').addEventListener('click', () => {
  const rawHours = $('#settingHours').value.trim();
  const hours = Number(rawHours);
  const difficulty = $('[name="workload"]:checked')?.value || 'automatic';
  if (difficulty === 'custom' && (!rawHours || Number.isNaN(hours) || hours < 1 || hours > 16)) {
    $('#settingsNote').textContent = 'Enter custom hours between 1 and 16.';
    $('#settingHours').focus();
    return;
  }
  const restDays = $$('[data-rest-day]').filter(input => input.checked).map(input => Number(input.dataset.restDay));
  if (restDays.length >= 7) {
    $('#settingsNote').textContent = 'Keep at least 1 study day per week.';
    return;
  }
  const targetInput = $('#settingSyllabusTarget');
  const nextTarget = targetInput ? targetInput.value.trim() : syllabusTargetDate();
  if (!isValidIsoDate(nextTarget)) {
    $('#settingsNote').textContent = 'Pick a valid syllabus finish target date.';
    if (targetInput) targetInput.focus();
    return;
  }
  if (nextTarget > examDate) {
    $('#settingsNote').textContent = `Target must be on or before exam date (${formatDate(examDate)}).`;
    if (targetInput) targetInput.focus();
    return;
  }
  const hasPendingCarryover = tasks.some(task => task.system && task.date === isoToday && task.carried && !task.done);
  planSettings = {
    hours: difficulty === 'custom' ? hours : 0,
    difficulty,
    restDays,
    focus: $('#settingFocus').value || 'balanced',
    syllabusTargetDate: nextTarget
  };
  const activeProf = profiles.find(item => item.id === activeProfileId);
  if (activeProf) activeProf.settingsUpdatedAt = Date.now();
  refreshAutomaticRoute();
  render();
  const cap = dailyCapacityHours();
  $('#settingsNote').textContent = hasPendingCarryover
    ? `Settings saved (${cap ? `${cap.toFixed(1)}h/day` : 'target done'}). Pending carryover preserved.`
    : `Settings saved — route updated for ${cap ? `${cap.toFixed(1)}h/day` : 'complete syllabus'} (target ${formatDate(nextTarget)}).`;
});
$('#exportButton').addEventListener('click', () => {
  const profile = profiles.find(item => item.id === activeProfileId);
  const data = { app: 'Pulse Plan', exportedAt: new Date().toISOString(), name: profile?.name || 'Aspirant', tasks, chapterState, mockTests, scheduleStartedAt, settings: planSettings };
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url; link.download = `pulse-plan-${isoToday}.json`; link.click();
  URL.revokeObjectURL(url);
  $('#settingsNote').textContent = 'Backup downloaded.';
  toast('Backup downloaded.');
});
$('#importButton').addEventListener('click', () => $('#importFile').click());
$('#importFile').addEventListener('change', async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (!Array.isArray(data.tasks) || !data.chapterState || typeof data.chapterState !== 'object') throw new Error('Invalid backup');
    tasks = data.tasks.filter(item => item && typeof item === 'object' && item.id !== undefined && isValidIsoDate(item.date));
    chapterState = data.chapterState;
    mockTests = Array.isArray(data.mockTests)
      ? data.mockTests.filter(item => item && typeof item === 'object' && item.id !== undefined && isValidIsoDate(item.date))
      : [];
    scheduleStartedAt = isValidIsoDate(data.scheduleStartedAt) ? data.scheduleStartedAt : isoToday;
    planSettings = settingsFor({ settings: data.settings });
    const activeProf = profiles.find(item => item.id === activeProfileId);
    if (activeProf) { activeProf.settingsUpdatedAt = Date.now(); activeProf.routeReplanAt = Date.now(); }
    syncSettingsForm();
    save(); render();
    $('#settingsNote').textContent = 'Backup restored.';
    toast('Backup restored.');
  } catch (error) { $('#settingsNote').textContent = 'Could not read that backup.'; }
  event.target.value = '';
});
$('#changeSecretButton').addEventListener('click', async () => {
  const profile = profiles.find(item => item.id === activeProfileId);
  const next = prompt('Enter your new secret:')?.trim();
  if (!next || !profile) return;
  let emailUpdated = false;
  try {
    if (cloudEnabled && auth.currentUser) {
      await auth.currentUser.updateEmail(authEmail(profile.name, next));
      emailUpdated = true;
      await auth.currentUser.updatePassword(authPassword(profile.name, next));
    } else {
      profile.secret = next;
    }
    profile.secretHash = secretHash(next);
    save();
    $('#settingsNote').textContent = 'Secret updated. Log in with it next time.';
    toast('Secret updated.');
  } catch (error) {
    console.warn('Secret change failed.', error);
    if (emailUpdated && auth?.currentUser) {
      $('#settingsNote').textContent = 'Warning: email updated but password update failed. Keep this tab open and try again.';
      return;
    }
    const messages = {
      'auth/requires-recent-login': 'Log out and back in first, then try again.',
      'auth/operation-not-allowed': 'Email updates are restricted in Firebase Auth settings.'
    };
    $('#settingsNote').textContent = messages[error.code] || 'Could not change the secret.';
  }
});
$('#deleteAccountButton').addEventListener('click', async () => {
  if (!confirm('Delete this aspirant’s account and all of its progress? This cannot be undone.')) return;
  try {
    clearTimeout(saveTimer);
    pendingSave = false;
    resetTimer();
    if (calmMode !== 'off') setCalmMode('off');
    const deletedId = activeProfileId;
    if (cloudEnabled && auth.currentUser) {
      const uid = auth.currentUser.uid;
      await db.collection('aspirants').doc(uid).delete();
      await auth.currentUser.delete().catch(error => console.warn('Auth account removal failed.', error));
    }
    markProfileDirty(deletedId, false);
    profiles = profiles.filter(item => item.id !== deletedId);
    tasks = []; chapterState = {}; mockTests = [];
    safeSetStorage('pulseProfiles', JSON.stringify(profiles));
    localStorage.removeItem('pulseAuthId');
    localStorage.removeItem('pulseActiveProfile');
    $('#settingsDialog').close();
    showAuth(cloudEnabled || hasRegisteredProfile() ? 'login' : 'register');
    render();
  } catch (error) {
    console.warn('Delete account failed.', error);
    $('#settingsNote').textContent = error.code === 'auth/requires-recent-login' ? 'Log out and back in first, then try again.' : 'Could not delete the account.';
  }
});
function checkForNewDay() { const liveToday = new Date(); const liveIso = new Date(liveToday.getTime() - liveToday.getTimezoneOffset() * 60000).toISOString().slice(0, 10); if (liveIso !== isoToday) { today = liveToday; isoToday = liveIso; ensureAutomaticSchedule(); render(); } }

function sharedProfileFromDoc(doc) { return { ...toLocalProfile({ id: doc.id, ...doc.data() }), settings: settingsFor(doc.data()), rev: Number(doc.data().rev) || 0, uidMigrated: true }; }
async function migrateLegacyAccounts(localProfiles) {
  let migrated = false;
  for (const profile of localProfiles) {
    if (!profile.secret || profile.uidMigrated) continue;
    const email = authEmail(profile.name, profile.secret);
    const password = authPassword(profile.name, profile.secret);
    let uid;
    try {
      uid = (await auth.createUserWithEmailAndPassword(email, password)).user.uid;
    } catch (error) {
      if (error.code !== 'auth/email-already-in-use') continue;
      uid = (await auth.signInWithEmailAndPassword(email, password)).user.uid;
    }
    await db.collection('aspirants').doc(uid).set({
      name: profile.name,
      secretHash: secretHash(profile.secret),
      tasks: Array.isArray(profile.tasks) ? profile.tasks : [],
      chapterState: profile.chapterState || {},
      mockTests: Array.isArray(profile.mockTests) ? profile.mockTests : [],
      settings: settingsFor(profile),
      scheduleStartedAt: profile.scheduleStartedAt || isoToday,
      rev: 0,
      updatedAt: Date.now()
    });
    profile.id = uid;
    profile.secretHash = secretHash(profile.secret);
    profile.uidMigrated = true;
    await db.collection('aspirants').doc(profileDocId(profile.name, profile.secret)).delete().catch(() => {});
    migrated = true;
  }
  if (migrated) await auth.signOut();
  return migrated;
}
async function initApp() {
  if (cloudEnabled && firebase.auth.Auth.Persistence) {
    try { await auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL); }
    catch (error) { console.warn('Could not set persistent login.', error); }
  }
  const localProfiles = profiles.slice();
  const firebaseUser = cloudEnabled ? await waitForAuth() : null;
  renderNotes();
  watchNotes();
  if (cloudEnabled) {
    try {
      let snapshot = await db.collection('aspirants').get();
      let shared = snapshot.docs.filter(doc => !doc.id.startsWith('aspirant_')).map(sharedProfileFromDoc);
      if (!firebaseUser && await migrateLegacyAccounts(profiles.slice())) {
        snapshot = await db.collection('aspirants').get();
        shared = snapshot.docs.filter(doc => !doc.id.startsWith('aspirant_')).map(sharedProfileFromDoc);
      }
      profiles = shared;
      localStorage.setItem('pulseProfiles', JSON.stringify(profiles));
      setSyncStatus('synced');
    } catch (error) { console.warn('Using saved local profiles.', error); setSyncStatus('offline'); }
  } else setSyncStatus('local');
  const dirtyIds = loadDirtyIds();
  let targetId = firebaseUser ? firebaseUser.uid : localStorage.getItem('pulseAuthId');
  let savedAuthProfile = profiles.find(profile => profile.id === targetId);
  if (savedAuthProfile && dirtyIds.has(String(targetId))) {
    const localMatch = localProfiles.find(profile => profile.id === targetId);
    if (localMatch) {
      const resolved = mergeProfiles(localMatch, savedAuthProfile);
      Object.assign(savedAuthProfile, resolved);
      pendingSave = true;
    }
  }
  if (!savedAuthProfile) {
    const remembered = localProfiles.find(profile => profile.id === targetId);
    if (remembered) { profiles.push(remembered); savedAuthProfile = remembered; }
  }
  if (firebaseUser && !savedAuthProfile) {
    savedAuthProfile = { id: firebaseUser.uid, name: 'Aspirant', tasks: [], chapterState: {}, mockTests: [], settings: settingsFor(null), scheduleStartedAt: isoToday, rev: 0, secretHash: firebaseUser.uid };
    profiles.push(savedAuthProfile);
    await db.collection('aspirants').doc(firebaseUser.uid).set({ ...savedAuthProfile, updatedAt: Date.now() }).catch(() => {});
  }
  if (savedAuthProfile) {
    activeProfileId = savedAuthProfile.id;
    loadProfile();
    document.body.classList.remove('auth-locked');
    if (pendingSave && cloudEnabled) flushCloudSave(activeProfileId);
  } else { showAuth(cloudEnabled ? 'login' : hasRegisteredProfile() ? 'login' : 'register'); }
  applyTheme();
  applySidebar();
  applyActiveView();
  render();
  updateTimer();
  const activePreset = $$('.preset').find(preset => Number(preset.dataset.minutes) === selectedTimerMinutes);
  if (activePreset) { $$('.preset').forEach(preset => preset.classList.remove('active')); activePreset.classList.add('active'); }
}
function openMockDialog() {
  const dialog = $('#mockDialog');
  if (!dialog) return;
  $('#mockDate').value = isoToday;
  updateMockPreview();
  dialog.showModal();
  $('#mockName').focus();
}
function updateMockPreview() {
  const clamp = (v, min, max) => Math.max(min, Math.min(max, Math.round(Number(v) || 0)));
  const p = clamp($('#mockPhysics')?.value, -45, 180);
  const c = clamp($('#mockChemistry')?.value, -45, 180);
  const b = clamp($('#mockBiology')?.value, -90, 360);
  const el = $('#mockTotalPreview');
  if (el) el.textContent = `${p + c + b} / 720`;
}
['#addMockButton', '#addMockButtonInline'].forEach(sel => $(sel)?.addEventListener('click', openMockDialog));
$('#closeMockDialog')?.addEventListener('click', () => $('#mockDialog')?.close());
['#mockPhysics', '#mockChemistry', '#mockBiology'].forEach(sel => $(sel)?.addEventListener('input', updateMockPreview));
$('#mockForm')?.addEventListener('submit', event => {
  event.preventDefault();
  const name = $('#mockName').value.trim();
  const date = $('#mockDate').value;
  if (!name || !isValidIsoDate(date)) return;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, Math.round(Number(v) || 0)));
  const entry = {
    id: `mock-${Date.now()}`,
    name,
    date,
    physics: clamp($('#mockPhysics').value, -45, 180),
    chemistry: clamp($('#mockChemistry').value, -45, 180),
    biology: clamp($('#mockBiology').value, -90, 360),
    createdAt: Date.now()
  };
  mockTests.push(entry);
  save();
  $('#mockForm').reset();
  $('#mockDialog').close();
  renderMockTracker();
  toast(`Logged ${mockTotal(entry)}/720 — ${entry.name}`);
});

let commandItems = [];
let commandActiveIdx = 0;
function buildCommandItems(query = '') {
  const q = query.trim().toLowerCase();
  const base = [
    { group: 'VIEWS', label: 'Dashboard', hint: 'Key 1', run: () => switchView('dashboard') },
    { group: 'VIEWS', label: 'My plan', hint: 'Key 2', run: () => switchView('plan') },
    { group: 'VIEWS', label: 'Syllabus', hint: 'Key 3', run: () => switchView('syllabus') },
    { group: 'VIEWS', label: 'Progress & Mock tracker', hint: 'Key 4', run: () => switchView('progress') },
    { group: 'VIEWS', label: 'Aspirants leaderboard', hint: 'Key 5', run: () => switchView('aspirants') },
    { group: 'VIEWS', label: 'Shared notes', hint: 'Key 6', run: () => switchView('notes') },
    { group: 'ACTIONS', label: 'Add study task', hint: 'Task', run: openTaskDialog },
    { group: 'ACTIONS', label: 'New shared note', hint: 'Note', run: newNote },
    { group: 'ACTIONS', label: 'Log mock test score (720)', hint: 'Mock', run: openMockDialog },
    { group: 'ACTIONS', label: 'Refresh automatic route', hint: 'Replan', run: () => { const res = refreshAutomaticRoute(true); render(); toast(res.status === 'complete' ? 'Today’s target is already complete.' : 'Plan refreshed.'); } },
    { group: 'ACTIONS', label: 'Open settings & backup', hint: 'Prefs', run: openSettings },
    { group: 'ACTIONS', label: 'Cycle theme (auto / light / dark)', hint: themeMode, run: () => $('#themeButton').click() },
    { group: 'ACTIONS', label: 'Calm music: Off / 432 Hz / 528 Hz', hint: calmMode, run: () => $('#soundButton').click() }
  ];
  const chapterHits = q.length >= 2
    ? chapters.filter(ch => `${ch.title} ${ch.subject} ${ch.topics.join(' ')}`.toLowerCase().includes(q)).slice(0, 10).map(ch => ({
        group: 'CHAPTERS',
        label: ch.title,
        hint: `${ch.subject} · ${stateFor(ch.id).complete ? 'Done' : 'Left'}`,
        run: () => {
          currentSyllabusFilter = 'all';
          currentSyllabusStatus = 'all';
          currentSyllabusClass = 'all';
          currentSyllabusQuery = ch.title;
          const sInput = $('#syllabusSearch');
          if (sInput) sInput.value = ch.title;
          $$('[data-syllabus-filter]').forEach(b => b.classList.toggle('active', b.dataset.syllabusFilter === 'all'));
          $$('[data-syllabus-status]').forEach(b => b.classList.toggle('active', b.dataset.syllabusStatus === 'all'));
          const cls = $('#syllabusClassFilter');
          if (cls) cls.value = 'all';
          switchView('syllabus');
          renderSyllabus();
          const card = document.querySelector(`[data-chapter-card="${ch.id}"]`);
          if (card) card.open = true;
        }
      }))
    : [];
  const filtered = q ? base.filter(item => `${item.label} ${item.group} ${item.hint}`.toLowerCase().includes(q)) : base;
  return [...filtered, ...chapterHits];
}
function renderCommandList() {
  const list = $('#commandList');
  if (!list) return;
  const query = $('#commandInput')?.value || '';
  commandItems = buildCommandItems(query);
  if (commandActiveIdx >= commandItems.length) commandActiveIdx = 0;
  if (!commandItems.length) { list.innerHTML = '<div class="empty-state" style="padding:24px;">No matching actions or chapters.</div>'; return; }
  let lastGroup = '';
  list.innerHTML = commandItems.map((item, idx) => {
    const header = item.group !== lastGroup ? `<div class="command-group" role="presentation">${escapeHtml(item.group)}</div>` : '';
    lastGroup = item.group;
    return `${header}<button type="button" id="cmd-opt-${idx}" class="command-item${idx === commandActiveIdx ? ' is-active' : ''}" role="option" aria-selected="${idx === commandActiveIdx}" data-cmd-idx="${idx}"><span>${escapeHtml(item.label)}</span><small>${escapeHtml(item.hint)}</small></button>`;
  }).join('');
  $('#commandInput')?.setAttribute('aria-activedescendant', `cmd-opt-${commandActiveIdx}`);
  const activeEl = list.querySelector('.command-item.is-active');
  if (activeEl && typeof activeEl.scrollIntoView === 'function') activeEl.scrollIntoView({ block: 'nearest' });
  $$('[data-cmd-idx]').forEach(btn => btn.addEventListener('click', () => runCommandItem(Number(btn.dataset.cmdIdx))));
}
function runCommandItem(idx) {
  const item = commandItems[idx];
  if (!item) return;
  $('#commandDialog')?.close();
  item.run();
}
function openCommandPalette() {
  if (document.body.classList.contains('auth-locked')) return;
  toggleSoundPopover(false);
  toggleMobileMore(false);
  const dialog = $('#commandDialog');
  if (!dialog) return;
  commandActiveIdx = 0;
  $('#commandInput').value = '';
  renderCommandList();
  if (!dialog.open) dialog.showModal();
  $('#commandInput').focus();
}
// Backdrop click-to-close on all dialogs (safe for noteDialog via closeNoteDialogSafely)
['#taskDialog', '#settingsDialog', '#mockDialog', '#commandDialog', '#noteDialog'].forEach(sel => {
  const dlg = $(sel);
  if (!dlg) return;
  dlg.addEventListener('click', event => {
    if (event.target !== dlg) return;
    if (sel === '#noteDialog') closeNoteDialogSafely();
    else dlg.close();
  });
});
$('#commandButton')?.addEventListener('click', openCommandPalette);
$('#closeCommandDialog')?.addEventListener('click', () => $('#commandDialog')?.close());
$('#commandInput')?.addEventListener('input', () => { commandActiveIdx = 0; renderCommandList(); });
$('#commandInput')?.addEventListener('keydown', event => {
  if (event.key === 'ArrowDown') { event.preventDefault(); commandActiveIdx = (commandActiveIdx + 1) % Math.max(1, commandItems.length); renderCommandList(); }
  else if (event.key === 'ArrowUp') { event.preventDefault(); commandActiveIdx = (commandActiveIdx - 1 + Math.max(1, commandItems.length)) % Math.max(1, commandItems.length); renderCommandList(); }
  else if (event.key === 'Enter') { event.preventDefault(); runCommandItem(commandActiveIdx); }
});
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    const dlg = $('#commandDialog');
    if (dlg?.open) dlg.close(); else openCommandPalette();
    return;
  }
  if (event.key === 'Escape') {
    toggleSoundPopover(false);
    return;
  }
  const tag = event.target?.tagName;
  const editing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || event.target?.isContentEditable;
  if (editing || document.body.classList.contains('auth-locked') || event.ctrlKey || event.metaKey || event.altKey) return;
  const viewKeys = { '1': 'dashboard', '2': 'plan', '3': 'syllabus', '4': 'progress', '5': 'aspirants', '6': 'notes' };
  if (viewKeys[event.key] && !document.querySelector('dialog[open]')) {
    switchView(viewKeys[event.key]);
  }
});

initApp();
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
if (cloudEnabled) auth.onAuthStateChanged(user => {
  renderNotes();
  watchNotes();
  if (!user || !document.body.classList.contains('auth-locked')) return;
  const profile = profiles.find(item => item.id === user.uid);
  if (!profile) return;
  activeProfileId = profile.id;
  localStorage.setItem('pulseAuthId', profile.id);
  loadProfile();
  document.body.classList.remove('auth-locked');
  render();
  refreshCloudProfiles();
});
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) { checkForNewDay(); updateCountdown(); refreshCloudProfiles(); }
});
setInterval(() => { if (!document.hidden) updateCountdown(); }, 1000);
setInterval(checkForNewDay, 30000);
setInterval(refreshCloudProfiles, 20000);
