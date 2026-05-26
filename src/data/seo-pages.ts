export interface SEOState {
  slug: string;
  name: string;
  nameHindi: string;
  description: string;
  metaDescription: string;
  jobCount: number;
  majorCities: string[];
  topEmployers: string[];
}

export interface SEOQualification {
  slug: string;
  label: string;
  labelHindi: string;
  description: string;
  metaDescription: string;
  jobCount: number;
  exampleJobs: string[];
}

export const indianStates: SEOState[] = [
  {
    slug: "uttar-pradesh",
    name: "Uttar Pradesh",
    nameHindi: "उत्तर प्रदेश",
    description:
      "Uttar Pradesh mein sarkari naukri ke liye UPSC, UPPSC, UP Police, Railway aur kendra sarkar ke vibhag regularly bharti nikalte hain. UP mein sarkari jobs ke liye sabse bada source UPPSC, UPSSSC aur UP Police hai. Yahan par shiksha vibhag, svashthya vibhag, rajya krishi board aur nagar nigam mein bhi bahut si bhartiyan hoti hain.",
    metaDescription:
      "Uttar Pradesh mein latest sarkari naukri 2026: UP Police, UPPSC, UPSSSC, Railway, Banking aur kendra sarkar ki bhartiyan. 5000+ vacancies UP mein.",
    jobCount: 55000,
    majorCities: ["Lucknow", "Kanpur", "Varanasi", "Agra", "Prayagraj", "Ghaziabad", "Noida", "Meerut"],
    topEmployers: ["UPPSC", "UP Police", "UPSSSC", "UP Board", "Indian Railways", "Nagar Nigam"],
  },
  {
    slug: "bihar",
    name: "Bihar",
    nameHindi: "बिहार",
    description:
      "Bihar mein sarkari naukri ke liye BPSC, Bihar Police, Railway aur kendra sarkar ke vibhag regularly bharte hain. BPSC 68th, 70th aur Bihar Police bharti sabse badi recruitment hain. Patna, Gaya, Muzaffarpur aur Bhagalpur mein government jobs ke bahut opportunities hain.",
    metaDescription:
      "Bihar mein sarkari naukri 2026: BPSC, Bihar Police, Railway, SSC aur all central government jobs. 30000+ vacancies Bihar mein.",
    jobCount: 30000,
    majorCities: ["Patna", "Gaya", "Muzaffarpur", "Bhagalpur", "Darbhanga", "Purnia"],
    topEmployers: ["BPSC", "Bihar Police", "Bihar Board", "Indian Railways", "SSC"],
  },
  {
    slug: "madhya-pradesh",
    name: "Madhya Pradesh",
    nameHindi: "मध्य प्रदेश",
    description:
      "Madhya Pradesh mein MPPSC, MP Police, MP Vyapam aur kendra sarkar ki bhartiyan hoti hain. MP mein sarkari jobs ke liye MPPSC state service, MP Police constable, MP Board aur nagar nigam bharti sabse popular hain.",
    metaDescription:
      "Madhya Pradesh latest sarkari jobs 2026: MPPSC, MP Police, Vyapam, Railway, SSC aur all govt vacancies. 20000+ jobs MP mein.",
    jobCount: 20000,
    majorCities: ["Bhopal", "Indore", "Gwalior", "Jabalpur", "Ujjain"],
    topEmployers: ["MPPSC", "MP Police", "MP Vyapam", "MP Board", "Indian Railways"],
  },
  {
    slug: "rajasthan",
    name: "Rajasthan",
    nameHindi: "राजस्थान",
    description:
      "Rajasthan mein RPSC, Rajasthan Police, RSMSSB aur kendra sarkar ki bhartiyan mukhya roop se hoti hain. RPSC RAS, Rajasthan Police constable aur RSMSSB jenor teacher bharti sabse badi recruitments hain. Jaipur, Jodhpur, Udaipur mein government job opportunities zyada hain.",
    metaDescription:
      "Rajasthan sarkari jobs 2026: RPSC RAS, Rajasthan Police, RSMSSB, Railway aur SSC bhartiyan. 15000+ vacancies Rajasthan mein.",
    jobCount: 15000,
    majorCities: ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Bikaner", "Ajmer"],
    topEmployers: ["RPSC", "Rajasthan Police", "RSMSSB", "Banasthali University", "Indian Railways"],
  },
  {
    slug: "maharashtra",
    name: "Maharashtra",
    nameHindi: "महाराष्ट्र",
    description:
      "Maharashtra mein MPSC, Maharashtra Police, Mumbai University aur kendra sarkar ki bhartiyan hoti hain. Mumbai, Pune, Nagpur aur Aurangabad mein banking, railway aur state government jobs ke bahut opportunities hain. MPSC rajya seva aur Maharashtra Police bharti sabse popular hain.",
    metaDescription:
      "Maharashtra sarkari naukri 2026: MPSC, Maharashtra Police, Railway, Banking aur SSC. Latest government jobs in Mumbai, Pune, Nagpur.",
    jobCount: 25000,
    majorCities: ["Mumbai", "Pune", "Nagpur", "Aurangabad", "Thane", "Nashik"],
    topEmployers: ["MPSC", "Maharashtra Police", "SSC", "Indian Railways", "Banks"],
  },
  {
    slug: "gujarat",
    name: "Gujarat",
    nameHindi: "गुजरात",
    description:
      "Gujarat mein GPSC, Gujarat Police, GSSSB aur kendra sarkar ki bhartiyan hoti hain. Ahmedabad, Vadodara, Surat aur Rajkot mein government jobs ke bahut options hain. GPSC class 1-2, Gujarat Police constable aur Railway bharti sabse popular hain.",
    metaDescription:
      "Gujarat sarkari jobs 2026: GPSC, Gujarat Police, Railway, Banking and SSC. Latest govt jobs in Ahmedabad, Surat, Vadodara.",
    jobCount: 12000,
    majorCities: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar"],
    topEmployers: ["GPSC", "Gujarat Police", "GSSSB", "Indian Railways", "SSC"],
  },
  {
    slug: "west-bengal",
    name: "West Bengal",
    nameHindi: "पश्चिम बंगाल",
    description:
      "West Bengal mein WBPSC, WB Police, WBSSSC aur kendra sarkar ki bhartiyan hoti hain. Kolkata, Howrah, Durgapur aur Siliguri mein government jobs ke opportunities hain. WBPSC civil service aur WB Police bharti sabse badi recruitment hain.",
    metaDescription:
      "West Bengal sarkari jobs 2026: WBPSC, WB Police, Railway, SSC, Banking. Latest govt jobs in Kolkata and West Bengal.",
    jobCount: 20000,
    majorCities: ["Kolkata", "Howrah", "Durgapur", "Siliguri", "Asansol"],
    topEmployers: ["WBPSC", "WB Police", "WBSSSC", "Indian Railways", "SSC"],
  },
  {
    slug: "delhi",
    name: "Delhi",
    nameHindi: "दिल्ली",
    description:
      "Delhi mein kendra sarkar ki bhartiyan — SSC, UPSC, Railway, Banking sabse zyada hoti hain. Delhi Police, MCD aur Delhi Government bhi regularly bharti nikalte hain. Delhi sarkari naukri ke liye sabse important city hai kyunki sabhi central government offices yahan hain.",
    metaDescription:
      "Delhi sarkari jobs 2026: SSC, UPSC, Railway, Banking, Delhi Police aur central government jobs. Latest vacancies in Delhi NCR.",
    jobCount: 50000,
    majorCities: ["New Delhi", "Dwarka", "Rohini", "Saket"],
    topEmployers: ["SSC", "UPSC", "Indian Railways", "Banks", "Delhi Police"],
  },
  {
    slug: "punjab",
    name: "Punjab",
    nameHindi: "पंजाब",
    description:
      "Punjab mein PPSC, Punjab Police, PSSSB aur kendra sarkar ki bhartiyan hoti hain. Chandigarh, Ludhiana, Amritsar aur Jalandhar mein government jobs ke opportunities hain. PPSC civil service aur Punjab Police bharti sabse popular recruitments hain.",
    metaDescription:
      "Punjab sarkari naukri 2026: PPSC, Punjab Police, PSSSB, Railway, SSC aur central govt jobs. Latest vacancies in Punjab.",
    jobCount: 12000,
    majorCities: ["Chandigarh", "Ludhiana", "Amritsar", "Jalandhar", "Patiala"],
    topEmployers: ["PPSC", "Punjab Police", "PSSSB", "Indian Railways", "SSC"],
  },
  {
    slug: "tamil-nadu",
    name: "Tamil Nadu",
    nameHindi: "तमिल नाडु",
    description:
      "Tamil Nadu mein TNPSC, Tamil Nadu Police, TRB aur kendra sarkar ki bhartiyan hoti hain. Chennai, Coimbatore, Madurai aur Tiruchirappalli mein government jobs ke opportunities hain. TNPSC group exams aur Railway bharti sabse popular hain.",
    metaDescription:
      "Tamil Nadu sarkari jobs 2026: TNPSC, TN Police, Railway, SSC Banking. Latest government jobs in Chennai and Tamil Nadu.",
    jobCount: 18000,
    majorCities: ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem"],
    topEmployers: ["TNPSC", "Tamil Nadu Police", "TRB", "Indian Railways", "SSC"],
  },
  {
    slug: "karnataka",
    name: "Karnataka",
    nameHindi: "कर्नाटक",
    description:
      "Karnataka mein KPSC, Karnataka Police, KEA aur kendra sarkar ki bhartiyan hoti hain. Bengaluru, Mysuru, Hubli aur Mangaluru mein government jobs ke opportunities hain. KPSC group exams aur Karnataka Police bharti sabse popular hain.",
    metaDescription:
      "Karnataka sarkari jobs 2026: KPSC, Karnataka Police, KEA, Railway, SSC. Latest govt jobs in Bengaluru and Karnataka.",
    jobCount: 15000,
    majorCities: ["Bengaluru", "Mysuru", "Hubli", "Mangaluru", "Belagavi"],
    topEmployers: ["KPSC", "Karnataka Police", "KEA", "Indian Railways", "SSC"],
  },
  {
    slug: "haryana",
    name: "Haryana",
    nameHindi: "हरियाणा",
    description:
      "Haryana mein HPSC, Haryana Police, HSSC aur kendra sarkar ki bhartiyan hoti hain. Gurugram, Faridabad, Panchkula aur Hisar mein government jobs ke bahut options hain. HPSC civil service aur HSSC group bharti sabse popular hain.",
    metaDescription:
      "Haryana sarkari jobs 2026: HPSC, Haryana Police, HSSC, Railway, SSC aur central govt vacancies. Latest jobs in Haryana.",
    jobCount: 12000,
    majorCities: ["Gurugram", "Faridabad", "Panchkula", "Hisar", "Ambala"],
    topEmployers: ["HPSC", "Haryana Police", "HSSC", "SSC", "Indian Railways"],
  },
];

export const qualifications: SEOQualification[] = [
  {
    slug: "10th-pass",
    label: "10th Pass",
    labelHindi: "दसवीं पास",
    description:
      "10th pass candidates ke liye sarkari naukri ke bahut options hain. Indian Army Agniveer, CISF Constable, Indian Navy Sailor, RRB Group D aur various state police constable bhartiyan 10th pass candidates ke liye available hain. Sarkari jobs mein 10th pass ke candidates ko good salary aur job security milti hai.",
    metaDescription:
      "10th pass sarkari jobs 2026: Indian Army, CISF, Railway Group D, Police Constable. 50000+ vacancies 10th pass candidates ke liye.",
    jobCount: 50000,
    exampleJobs: ["Indian Army Agniveer", "CISF Constable", "RRB Group D", "Police Constable", "Forest Guard"],
  },
  {
    slug: "12th-pass",
    label: "12th Pass",
    labelHindi: "बारहवीं पास",
    description:
      "12th pass candidates ke liye sarkari naukri ke bohot sare options hain. SBI Clerk, Railway NTPC, UP Police Constable, Indian Navy, CRPF, BSF aur various state board bhartiyan 12th pass candidates ke liye hain. Banking, Defence aur Central government mein 12th pass ke liye bahut si vacancies nikalta hain.",
    metaDescription:
      "12th pass sarkari jobs 2026: SBI Clerk, Railway NTPC, Police, Defence, Banking. 100000+ vacancies 12th pass candidates ke liye.",
    jobCount: 100000,
    exampleJobs: ["SBI Clerk", "Railway NTPC", "UP Police Constable", "Indian Navy", "CRPF"],
  },
  {
    slug: "graduate",
    label: "Graduate",
    labelHindi: "स्नातक",
    description:
      "Graduate candidates ke liye sarkari naukri ke sabse zyada options hain. SSC CGL, UPSC Civil Services, IBPS PO, RBI Grade B, RRB NTPC Graduate posts aur various state PSC exams graduate candidates ke liye hain. Sarkari jobs graduate candidates ko best salary, promotion aur job security provide karti hain.",
    metaDescription:
      "Graduate sarkari jobs 2026: SSC CGL, UPSC, IBPS PO, Banking, Railway. 200000+ vacancies graduate candidates ke liye.",
    jobCount: 200000,
    exampleJobs: ["SSC CGL", "UPSC Civil Services", "IBPS PO", "RBI Grade B", "State PCS"],
  },
  {
    slug: "postgraduate",
    label: "Postgraduate",
    labelHindi: "परास्नातक",
    description:
      "Postgraduate candidates ke liye sarkari naukri mein assistant professor, lecturer, UPSC specialist aur research officer jaisi posts hain. UGC NET, UPSC, state PCS aur university bhartiyan PG candidates ke liye available hain. PG degree holders ko higher pay scale aur better promotion milta hai.",
    metaDescription:
      "Postgraduate sarkari jobs 2026: Assistant Professor, Lecturer, UPSC, UGC NET, Research Officer. PG candidates ke liye top govt jobs.",
    jobCount: 50000,
    exampleJobs: ["Assistant Professor", "UPSC Specialist", "Research Officer", "Scientist", "Economist"],
  },
  {
    slug: "engineering",
    label: "Engineering",
    labelHindi: "इंजीनियरिंग",
    description:
      "Engineering graduates ke liye sarkari naukri mein IES, SSC JE, Railways JE, PSU recruitment aur state engineering service exams hain. B.Tech candidates ko ONGC, NTPC, BHEL, GAIL, IOCL jaisi maharatna PSUs mein bharti hoti hai. Engineers ko government sector mein best salary packages milte hain.",
    metaDescription:
      "Engineering sarkari jobs 2026: IES, SSC JE, Railways JE, PSU jobs, State Engineering Services. Top govt jobs for engineers.",
    jobCount: 75000,
    exampleJobs: ["IES (UPSC)", "SSC JE", "Railways JE", "PSU Engineer", "State PSC Engineer"],
  },
];
