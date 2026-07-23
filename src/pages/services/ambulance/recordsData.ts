export interface DailyAmbulanceRecord {
  id: string;
  patientName: string;
  date: string;
  pickupLocation: string;
  destination: string;
  ambulanceName: string;
  description: string;
  image: string;
}

export const INITIAL_DAILY_RECORDS: DailyAmbulanceRecord[] = [
  {
  id: "rec-1",
  patientName: "Rehmatullah Khan",
  date: "2026-07-21",
  pickupLocation: "Village Spinkai, Sararogha",
  destination: "DHQ Hospital Tank",
  ambulanceName: "Tehsil Sararogha Ambulance Service",
  description: "Emergency transit for an adult male experiencing severe abdominal pain and symptoms of appendicitis. Patient stabilized with IV fluids and oxygen on route and successfully admitted to the surgical ward.",
  image: "/images/patient1-sararogha.jpeg"
},
 {
  id: "rec-2",
  patientName: "Bibi Amina",
  date: "2026-07-20",
  pickupLocation: "Mana Outpost, Shawal Valley",
  destination: "DHQ Hospital Miranshah",
  ambulanceName: "Tehsil Shawal Ambulance Service",
  description: "Maternal emergency transit conducted from a high-altitude outpost. Patient was in active labor with pre-eclampsia symptoms. Safely transported through tough mountainous tracks within the critical window.",
  image: "/images/patient2-shawal.jpg"
},
 {
  id: "rec-3",
  patientName: "Zia-ur-Rehman",
  date: "2026-07-19",
  pickupLocation: "Makeen Market, Makeen",
  destination: "Burn Care Center Peshawar",
  ambulanceName: "Tehsil Makeen Ambulance Service",
  description: "Secondary referral transit. Adult male patient with second-degree burns received initial stabilizing dressings at Makeen Health Center, then safely routed to specialized burn care in Peshawar via Kohat highway.",
  image: "/images/patient2-makeen.jpeg"
},
  {
  id: "rec-4",
  patientName: "Gul Nazar",
  date: "2026-07-18",
  pickupLocation: "Dattakhel Bypass, North Waziristan",
  destination: "Miranshah Field Hospital",
  ambulanceName: "Tehsil Shawal Ambulance Service",
  description: "First-aid response and swift transit for a construction laborer who suffered a compound lower leg fracture after an accidental falls at a local site. Immobilized and treated for pain management.",
  image: "/images/patient1-shawal.jpeg"
},
  {
  id: "rec-5",
  patientName: "Sher Muhammad",
  date: "2026-07-17",
  pickupLocation: "Sararogha Town Centre",
  destination: "DHQ Hospital Tank",
  ambulanceName: "Tehsil Sararogha Ambulance Service",
  description: "Rapid dispatch for a patient experiencing severe acute chest pain and cardiac symptoms. Paramedic administered initial aspirin and kept the patient comfortable under continuous cardiac monitoring during transit.",
  image: "/images/patient1-sararogha.jpeg"
},
];
