export const ANTIBIOTICS = [
  "Ciprofloxacin", "Meropenem", "Amoxicillin", "Azithromycin", "Ceftriaxone",
  "Levofloxacin", "Piperacillin-Tazobactam", "Colistin", "Gentamicin",
  "Trimethoprim-Sulfamethoxazole", "Nitrofurantoin", "Doxycycline",
  "Imipenem", "Vancomycin", "Linezolid"
];

export const BACTERIA = [
  "Escherichia coli", "Klebsiella pneumoniae", "Staphylococcus aureus",
  "Pseudomonas aeruginosa", "Acinetobacter baumannii", "Enterococcus faecalis",
  "Streptococcus pneumoniae", "Proteus mirabilis", "Salmonella typhi",
  "Mycobacterium tuberculosis"
];

export const INFECTIONS = [
  "Urinary Tract Infection (UTI)", "Pneumonia", "Sepsis", "Wound Infection",
  "Bloodstream Infection", "Skin & Soft Tissue Infection", "Meningitis",
  "Intra-abdominal Infection", "Bone & Joint Infection", "Endocarditis"
];

export const INDIAN_STATES = [
  { name: "Rajasthan", lat: 27.02, lng: 74.22, resistanceLevel: "high" },
  { name: "Delhi", lat: 28.70, lng: 77.10, resistanceLevel: "high" },
  { name: "Uttar Pradesh", lat: 26.85, lng: 80.91, resistanceLevel: "high" },
  { name: "Maharashtra", lat: 19.76, lng: 75.33, resistanceLevel: "medium" },
  { name: "Tamil Nadu", lat: 11.13, lng: 78.66, resistanceLevel: "medium" },
  { name: "Karnataka", lat: 15.32, lng: 75.71, resistanceLevel: "medium" },
  { name: "West Bengal", lat: 22.99, lng: 87.85, resistanceLevel: "medium" },
  { name: "Gujarat", lat: 22.26, lng: 71.19, resistanceLevel: "medium" },
  { name: "Punjab", lat: 31.15, lng: 75.34, resistanceLevel: "high" },
  { name: "Haryana", lat: 29.06, lng: 76.09, resistanceLevel: "high" },
  { name: "Bihar", lat: 25.10, lng: 85.31, resistanceLevel: "high" },
  { name: "Madhya Pradesh", lat: 22.97, lng: 78.66, resistanceLevel: "medium" },
  { name: "Kerala", lat: 10.85, lng: 76.27, resistanceLevel: "low" },
  { name: "Odisha", lat: 20.94, lng: 84.80, resistanceLevel: "medium" },
  { name: "Andhra Pradesh", lat: 15.91, lng: 79.74, resistanceLevel: "medium" },
  { name: "Telangana", lat: 18.11, lng: 79.02, resistanceLevel: "medium" },
  { name: "Assam", lat: 26.20, lng: 92.94, resistanceLevel: "low" },
  { name: "Jharkhand", lat: 23.61, lng: 85.28, resistanceLevel: "medium" },
  { name: "Chhattisgarh", lat: 21.28, lng: 81.87, resistanceLevel: "low" },
  { name: "Uttarakhand", lat: 30.07, lng: 79.49, resistanceLevel: "medium" },
  { name: "Himachal Pradesh", lat: 31.10, lng: 77.17, resistanceLevel: "low" },
  { name: "Goa", lat: 15.30, lng: 74.12, resistanceLevel: "low" },
  { name: "Jammu & Kashmir", lat: 33.78, lng: 76.58, resistanceLevel: "low" },
];

export const CITIES: Record<string, string[]> = {
  "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Ajmer"],
  "Delhi": ["New Delhi", "North Delhi", "South Delhi", "East Delhi"],
  "Uttar Pradesh": ["Lucknow", "Varanasi", "Kanpur", "Agra", "Noida"],
  "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Salem"],
  "Karnataka": ["Bengaluru", "Mysuru", "Mangaluru", "Hubli"],
  "West Bengal": ["Kolkata", "Howrah", "Durgapur", "Siliguri"],
  "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot"],
  "Punjab": ["Chandigarh", "Ludhiana", "Amritsar", "Jalandhar"],
  "Kerala": ["Thiruvananthapuram", "Kochi", "Kozhikode", "Thrissur"],
};

export interface PatientCase {
  id: string;
  patientName: string;
  age: number;
  gender: string;
  infection: string;
  bacteria: string;
  city: string;
  state: string;
  date: string;
  status: "completed" | "pending" | "critical";
  topResistant: string;
  resistanceLevel: number;
  recommendedAntibiotic: string;
}

export const DEMO_CASES: PatientCase[] = [
  { id: "C001", patientName: "Rajesh Kumar", age: 45, gender: "Male", infection: "Urinary Tract Infection (UTI)", bacteria: "Escherichia coli", city: "Jaipur", state: "Rajasthan", date: "2026-03-26", status: "completed", topResistant: "Ciprofloxacin", resistanceLevel: 78, recommendedAntibiotic: "Meropenem" },
  { id: "C002", patientName: "Priya Sharma", age: 32, gender: "Female", infection: "Pneumonia", bacteria: "Klebsiella pneumoniae", city: "New Delhi", state: "Delhi", date: "2026-03-25", status: "critical", topResistant: "Amoxicillin", resistanceLevel: 85, recommendedAntibiotic: "Piperacillin-Tazobactam" },
  { id: "C003", patientName: "Amit Patel", age: 58, gender: "Male", infection: "Sepsis", bacteria: "Staphylococcus aureus", city: "Mumbai", state: "Maharashtra", date: "2026-03-25", status: "completed", topResistant: "Azithromycin", resistanceLevel: 62, recommendedAntibiotic: "Vancomycin" },
  { id: "C004", patientName: "Sunita Devi", age: 67, gender: "Female", infection: "Wound Infection", bacteria: "Pseudomonas aeruginosa", city: "Lucknow", state: "Uttar Pradesh", date: "2026-03-24", status: "pending", topResistant: "Ceftriaxone", resistanceLevel: 71, recommendedAntibiotic: "Meropenem" },
  { id: "C005", patientName: "Vikram Singh", age: 41, gender: "Male", infection: "Bloodstream Infection", bacteria: "Acinetobacter baumannii", city: "Jodhpur", state: "Rajasthan", date: "2026-03-24", status: "critical", topResistant: "Ciprofloxacin", resistanceLevel: 91, recommendedAntibiotic: "Colistin" },
  { id: "C006", patientName: "Meera Nair", age: 29, gender: "Female", infection: "Urinary Tract Infection (UTI)", bacteria: "Escherichia coli", city: "Kochi", state: "Kerala", date: "2026-03-23", status: "completed", topResistant: "Trimethoprim-Sulfamethoxazole", resistanceLevel: 45, recommendedAntibiotic: "Nitrofurantoin" },
];

export const ALERTS = [
  { id: "A1", type: "critical" as const, title: "High MDR E. coli Cluster – Jaipur", message: "5 new multi-drug resistant E. coli cases reported in SMS Hospital, Jaipur in the last 48 hours. Ciprofloxacin resistance at 82%.", time: "2 hours ago", state: "Rajasthan" },
  { id: "A2", type: "warning" as const, title: "Rising Klebsiella Resistance – Delhi NCR", message: "Carbapenem-resistant Klebsiella pneumoniae cases increased 15% in Delhi NCR region this week.", time: "5 hours ago", state: "Delhi" },
  { id: "A3", type: "info" as const, title: "New ICMR Guidelines Released", message: "Updated empirical antibiotic therapy guidelines for community-acquired pneumonia now available.", time: "1 day ago", state: "National" },
  { id: "A4", type: "warning" as const, title: "Colistin Resistance Detected – Lucknow", message: "First confirmed case of colistin-resistant Acinetobacter baumannii at KGMU, Lucknow.", time: "1 day ago", state: "Uttar Pradesh" },
  { id: "A5", type: "critical" as const, title: "Hospital Outbreak Alert – Chandigarh", message: "MRSA outbreak reported in PGIMER ICU. 8 cases in 72 hours. Infection control measures activated.", time: "3 hours ago", state: "Punjab" },
];

export const ANTIBIOTIC_LIBRARY = [
  { name: "Ciprofloxacin", class: "Fluoroquinolone", spectrum: "Broad", route: "Oral/IV", commonUse: "UTI, Respiratory, GI infections", sideEffects: "Tendon rupture, QT prolongation, CNS effects", dosage: "250-750mg PO BID or 200-400mg IV q12h", resistanceNote: "High resistance in North India (60-80%) for E. coli and Klebsiella. Avoid empirical use in Delhi/Rajasthan.", efficacy: 35 },
  { name: "Meropenem", class: "Carbapenem", spectrum: "Very Broad", route: "IV only", commonUse: "Severe sepsis, MDR infections, hospital-acquired pneumonia", sideEffects: "Seizures (rare), diarrhea, nausea", dosage: "1-2g IV q8h", resistanceNote: "Rising resistance due to carbapenemase-producing organisms. Reserve for confirmed MDR cases.", efficacy: 82 },
  { name: "Amoxicillin", class: "Penicillin", spectrum: "Moderate", route: "Oral", commonUse: "Community-acquired respiratory infections, dental", sideEffects: "Rash, diarrhea, allergic reactions", dosage: "250-500mg PO TID", resistanceNote: "Very high resistance for gram-negative organisms across India. Limited utility for empirical therapy.", efficacy: 25 },
  { name: "Azithromycin", class: "Macrolide", spectrum: "Moderate", route: "Oral/IV", commonUse: "Respiratory infections, STIs, atypical pneumonia", sideEffects: "QT prolongation, GI upset, hepatotoxicity", dosage: "500mg day 1, then 250mg days 2-5", resistanceNote: "Overuse during COVID-19 has increased resistance. Streptococcus pneumoniae resistance rising.", efficacy: 48 },
  { name: "Ceftriaxone", class: "3rd Gen Cephalosporin", spectrum: "Broad", route: "IV/IM", commonUse: "Meningitis, pneumonia, complicated UTI, gonorrhea", sideEffects: "Biliary sludging, C. difficile, allergic reactions", dosage: "1-2g IV/IM q24h", resistanceNote: "ESBL-producing organisms show high resistance. Check local susceptibility patterns.", efficacy: 55 },
  { name: "Piperacillin-Tazobactam", class: "Beta-lactam + Inhibitor", spectrum: "Very Broad", route: "IV only", commonUse: "Hospital-acquired pneumonia, intra-abdominal infections", sideEffects: "Neutropenia, bleeding risk, hypersensitivity", dosage: "4.5g IV q6-8h", resistanceNote: "Generally effective against ESBL producers. Monitor for AmpC resistance.", efficacy: 72 },
  { name: "Colistin", class: "Polymyxin", spectrum: "Narrow (Gram-negative)", route: "IV/Inhaled", commonUse: "Last-resort for XDR gram-negative infections", sideEffects: "Nephrotoxicity, neurotoxicity", dosage: "Loading: 9 MU IV, then 4.5 MU q12h", resistanceNote: "Last line of defense. MCR-1 mediated resistance emerging in India. Use only when no alternatives.", efficacy: 88 },
  { name: "Vancomycin", class: "Glycopeptide", spectrum: "Gram-positive", route: "IV/Oral", commonUse: "MRSA, C. difficile (oral), endocarditis", sideEffects: "Red man syndrome, nephrotoxicity, ototoxicity", dosage: "15-20mg/kg IV q8-12h (target trough 15-20)", resistanceNote: "VRE emerging in Indian hospitals. Monitor MIC values closely.", efficacy: 85 },
  { name: "Nitrofurantoin", class: "Nitrofuran", spectrum: "Narrow", route: "Oral", commonUse: "Uncomplicated UTI only", sideEffects: "Pulmonary toxicity (long-term), neuropathy", dosage: "100mg PO BID x 5 days", resistanceNote: "Excellent option for uncomplicated UTI. Low resistance rates across India (~15%).", efficacy: 85 },
  { name: "Linezolid", class: "Oxazolidinone", spectrum: "Gram-positive", route: "Oral/IV", commonUse: "VRE, MRSA, MDR TB", sideEffects: "Thrombocytopenia, serotonin syndrome, optic neuritis", dosage: "600mg PO/IV q12h", resistanceNote: "Reserve drug. Resistance still rare in India but monitor for cfr gene.", efficacy: 90 },
];

export interface ResistanceData {
  state: string;
  bacteria: string;
  antibiotic: string;
  resistance: number;
  year: number;
  quarter: string;
}

export const generateResistanceData = (): ResistanceData[] => {
  const data: ResistanceData[] = [];
  const years = [2022, 2023, 2024, 2025, 2026];
  const quarters = ["Q1", "Q2", "Q3", "Q4"];
  const stateBase: Record<string, number> = {
    "Rajasthan": 70, "Delhi": 72, "Uttar Pradesh": 68, "Punjab": 65, "Haryana": 64,
    "Bihar": 62, "Maharashtra": 55, "Tamil Nadu": 50, "Karnataka": 48,
    "West Bengal": 56, "Gujarat": 52, "Kerala": 35, "Madhya Pradesh": 50,
  };
  const bacteriaBase: Record<string, number> = {
    "Escherichia coli": 0, "Klebsiella pneumoniae": 5, "Pseudomonas aeruginosa": 8,
    "Acinetobacter baumannii": 12, "Staphylococcus aureus": -5,
  };
  const antibioticBase: Record<string, number> = {
    "Ciprofloxacin": 10, "Amoxicillin": 15, "Ceftriaxone": 5,
    "Meropenem": -20, "Colistin": -35, "Azithromycin": 8,
  };

  Object.entries(stateBase).forEach(([state, base]) => {
    Object.entries(bacteriaBase).forEach(([bact, bMod]) => {
      Object.entries(antibioticBase).forEach(([ab, aMod]) => {
        years.forEach((year, yi) => {
          quarters.forEach((q) => {
            const trend = yi * 2 + Math.random() * 5;
            const val = Math.min(95, Math.max(5, base + bMod + aMod + trend + (Math.random() * 10 - 5)));
            data.push({ state, bacteria: bact, antibiotic: ab, resistance: Math.round(val), year, quarter: q });
          });
        });
      });
    });
  });
  return data;
};

export const RESISTANCE_DB = generateResistanceData();

export function predictResistance(input: {
  bacteria: string;
  state: string;
  previousAntibiotics: string[];
  infectionType: string;
  age: number;
}) {
  const testAntibiotics = ["Ciprofloxacin", "Meropenem", "Amoxicillin", "Azithromycin", "Ceftriaxone",
    "Piperacillin-Tazobactam", "Colistin", "Gentamicin", "Nitrofurantoin", "Linezolid"];

  const stateRisk: Record<string, number> = {
    "Rajasthan": 15, "Delhi": 18, "Uttar Pradesh": 12, "Punjab": 10, "Haryana": 10,
    "Bihar": 8, "Maharashtra": 5, "Tamil Nadu": 3, "Karnataka": 2, "Kerala": -5,
  };

  const bacteriaRisk: Record<string, number> = {
    "Escherichia coli": 8, "Klebsiella pneumoniae": 12, "Pseudomonas aeruginosa": 15,
    "Acinetobacter baumannii": 20, "Staphylococcus aureus": 5, "Enterococcus faecalis": 10,
  };

  const antibioticBase: Record<string, number> = {
    "Ciprofloxacin": 65, "Meropenem": 22, "Amoxicillin": 75, "Azithromycin": 58,
    "Ceftriaxone": 52, "Piperacillin-Tazobactam": 30, "Colistin": 12,
    "Gentamicin": 42, "Nitrofurantoin": 15, "Linezolid": 8,
  };

  return testAntibiotics.map(ab => {
    let base = antibioticBase[ab] || 40;
    base += stateRisk[input.state] || 0;
    base += bacteriaRisk[input.bacteria] || 0;
    if (input.previousAntibiotics.includes(ab)) base += 20;
    if (input.age > 60) base += 5;
    if (input.age < 18) base -= 3;
    if (input.infectionType.includes("Sepsis")) base += 8;
    if (input.infectionType.includes("UTI") && ab === "Nitrofurantoin") base -= 20;
    const resistance = Math.min(95, Math.max(5, base + (Math.random() * 8 - 4)));
    const confidence = Math.min(98, Math.max(70, 92 - Math.abs(resistance - 50) * 0.3 + Math.random() * 5));
    return {
      antibiotic: ab,
      resistance: Math.round(resistance),
      confidence: Math.round(confidence),
      recommendation: resistance < 30 ? "Recommended" : resistance < 50 ? "Consider" : resistance < 70 ? "Use with caution" : "Avoid",
    };
  }).sort((a, b) => a.resistance - b.resistance);
}

export function getContributingFactors(input: { bacteria: string; state: string; previousAntibiotics: string[]; age: number }) {
  const factors = [
    { factor: `Regional resistance pattern in ${input.state}`, impact: input.state === "Rajasthan" || input.state === "Delhi" ? 85 : 45, direction: "increases" as const },
    { factor: `${input.bacteria} baseline resistance profile`, impact: 72, direction: "increases" as const },
    { factor: `Patient age (${input.age} years)`, impact: input.age > 60 ? 55 : 25, direction: input.age > 60 ? "increases" as const : "neutral" as const },
  ];
  if (input.previousAntibiotics.length > 0) {
    factors.push({ factor: `Prior exposure to ${input.previousAntibiotics.slice(0, 2).join(", ")}`, impact: 68 + input.previousAntibiotics.length * 5, direction: "increases" as const });
  }
  factors.push({ factor: "Hospital vs community acquisition", impact: 40, direction: "increases" as const });
  factors.push({ factor: "Local antibiogram data (2025-2026)", impact: 60, direction: "increases" as const });
  return factors.sort((a, b) => b.impact - a.impact);
}

export const CHATBOT_RESPONSES: Record<string, string> = {
  "default": "I'm ResistAI Assistant. I can help you with antibiotic resistance predictions, treatment recommendations, regional trends, and general infectious disease queries. What would you like to know?",
  "greeting": "Hello, Doctor! I'm ResistAI Assistant, your AI-powered clinical decision support companion. I can help with:\n\n• **Resistance predictions** for specific pathogens\n• **Treatment recommendations** based on local resistance patterns\n• **Regional trends** and surveillance data\n• **Antibiotic information** including dosing and side effects\n\nHow can I assist you today?",
  "ciprofloxacin": "**Ciprofloxacin Resistance Overview:**\n\nCiprofloxacin resistance is notably high across North India:\n- **Rajasthan**: 68-78% for E. coli\n- **Delhi NCR**: 72-82% for E. coli\n- **Kerala**: 30-40% (relatively lower)\n\n⚠️ **Clinical Recommendation**: Avoid empirical ciprofloxacin for UTIs in North Indian patients. Consider Nitrofurantoin (resistance ~15%) or Fosfomycin as first-line alternatives.\n\nShall I run a detailed prediction for a specific patient?",
  "rajasthan": "**Rajasthan Resistance Profile (2025-2026):**\n\n🔴 **High Resistance:**\n- Ciprofloxacin: 68-78% (E. coli)\n- Amoxicillin: 82-88%\n- Ceftriaxone: 55-65%\n\n🟢 **Lower Resistance:**\n- Meropenem: 18-25%\n- Colistin: 8-12%\n- Nitrofurantoin: 12-18%\n\n📍 Jaipur and Jodhpur show the highest MDR rates, likely due to tertiary care referral patterns.\n\nWould you like specific city-level data or a recommendation for a patient case?",
  "prediction": "To run an AI resistance prediction, I need:\n\n1. **Patient age and gender**\n2. **Type of infection** (UTI, Pneumonia, Sepsis, etc.)\n3. **Suspected/confirmed bacteria**\n4. **Location** (City, State)\n5. **Previous antibiotics used**\n\nYou can also use the **AI Prediction Tool** page for a detailed analysis with visual charts. Would you like to provide these details here, or navigate to the prediction tool?",
  "treatment": "For treatment recommendations, I consider:\n\n• **Local resistance patterns** from ICMR surveillance data\n• **Patient factors** (age, comorbidities, renal function)\n• **Infection severity** (mild/moderate/severe)\n• **Previous antibiotic exposure**\n\nPlease share the specific clinical scenario and I'll provide evidence-based recommendations with dosing guidance.",
  "mdr": "**Multi-Drug Resistant (MDR) Organisms in India:**\n\nThe most concerning MDR patterns currently:\n\n1. **ESBL-producing E. coli & Klebsiella** – Widespread, especially in hospital settings\n2. **Carbapenem-resistant Enterobacteriaceae (CRE)** – Rising in Delhi, Mumbai, Chennai\n3. **MRSA** – 30-50% of S. aureus in Indian hospitals\n4. **XDR Acinetobacter** – ICU-associated, limited treatment options\n\n🏥 **Key concern**: India has among the highest rates of antimicrobial resistance globally. The ICMR AMR surveillance network monitors these trends.\n\nWant me to elaborate on any specific organism?",
};

export function getChatbotResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.match(/^(hi|hello|hey|good morning|good evening|namaste)/)) return CHATBOT_RESPONSES.greeting;
  if (lower.includes("ciprofloxacin") || lower.includes("cipro")) return CHATBOT_RESPONSES.ciprofloxacin;
  if (lower.includes("rajasthan") || lower.includes("jaipur")) return CHATBOT_RESPONSES.rajasthan;
  if (lower.includes("predict") || lower.includes("resistance for")) return CHATBOT_RESPONSES.prediction;
  if (lower.includes("treatment") || lower.includes("recommend") || lower.includes("what should i")) return CHATBOT_RESPONSES.treatment;
  if (lower.includes("mdr") || lower.includes("multi-drug") || lower.includes("multidrug")) return CHATBOT_RESPONSES.mdr;
  if (lower.includes("delhi")) return "**Delhi NCR Resistance Data:**\n\nDelhi NCR shows some of the highest AMR rates in India:\n- E. coli fluoroquinolone resistance: **72-82%**\n- Klebsiella carbapenem resistance: **35-42%**\n- MRSA prevalence: **42-48%**\n\nHigh population density, over-the-counter antibiotic sales, and tertiary referral patterns contribute to elevated resistance.\n\nWould you like treatment guidance for a Delhi-based patient?";
  if (lower.includes("klebsiella")) return "**Klebsiella pneumoniae** is a major concern in Indian hospitals:\n\n- ESBL production: **60-75%** of isolates\n- Carbapenem resistance: **30-45%** in ICU settings\n- Colistin resistance: **5-10%** (emerging)\n\n🔬 Recommended empirical therapy for suspected Klebsiella:\n- Mild-moderate: Piperacillin-Tazobactam\n- Severe/ICU: Meropenem (if CRE suspected, add Colistin)\n\nAlways confirm with culture & sensitivity results.";
  if (lower.includes("e. coli") || lower.includes("e.coli") || lower.includes("ecoli")) return "**E. coli Resistance in India (2025-2026):**\n\n| Antibiotic | Resistance |\n|---|---|\n| Ampicillin | 85-90% |\n| Ciprofloxacin | 65-78% |\n| Ceftriaxone | 50-65% |\n| Piperacillin-Taz | 25-35% |\n| Meropenem | 15-22% |\n| Nitrofurantoin | 10-18% |\n| Colistin | 5-8% |\n\n✅ For uncomplicated UTI: **Nitrofurantoin** remains the best empirical choice.\n✅ For complicated/systemic: **Meropenem** or **Pip-Taz** based on severity.";
  if (lower.includes("antibiotic") && (lower.includes("library") || lower.includes("list") || lower.includes("info"))) return "You can find comprehensive antibiotic information in the **Antibiotic Library** section. It includes:\n\n• Drug class and spectrum\n• Standard dosing\n• Side effects\n• Region-specific resistance notes for India\n\nNavigate to the Antibiotic Library from the top menu for detailed monographs. Is there a specific antibiotic you'd like information about?";
  if (lower.includes("report") || lower.includes("download")) return "You can generate and download reports from the **Alerts & Reports** section:\n\n📄 **Available Reports:**\n- Patient case summary (PDF)\n- Hospital resistance report (CSV)\n- Regional surveillance data export\n- Custom date-range analysis\n\nNavigate to Alerts & Reports and click 'Generate Report' for any template. Would you like help with a specific report?";
  if (lower.includes("help") || lower.includes("what can you")) return "I can assist you with:\n\n🔬 **Resistance Queries**: Ask about resistance rates for any bacteria/antibiotic/region\n💊 **Treatment Guidance**: Get evidence-based antibiotic recommendations\n📊 **Trend Analysis**: Learn about regional and temporal resistance patterns\n📋 **Case Support**: Help interpret prediction results\n🏥 **Clinical Info**: Antibiotic dosing, side effects, drug interactions\n\nTry asking: *'What is ciprofloxacin resistance in Rajasthan?'* or *'Recommend treatment for E. coli UTI in Delhi'*";
  // Default contextual response
  return `Thank you for your question about "${message.slice(0, 50)}..."\n\nBased on the latest Indian AMR surveillance data, here are some key points:\n\n1. Antibiotic resistance patterns vary significantly across Indian states\n2. North India (especially Delhi, Rajasthan, UP) shows higher resistance for most drug classes\n3. Always correlate with local antibiogram data and culture sensitivity results\n\nFor more specific guidance, please provide:\n- The specific **bacteria** involved\n- The **region/city**\n- The **infection type**\n\nI'm here to help with evidence-based clinical decisions. 🏥`;
}
