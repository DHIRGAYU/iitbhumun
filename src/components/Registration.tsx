import React, { useState } from "react";
import { User, CreditCard, CheckCircle, Calendar } from "lucide-react";
import { EVENT } from "../config/event";

import { supabase } from "../../supabaseClient";

interface RegistrationProps {
  email: string;
  onRegisterSuccess: () => void;
}

interface FormDataType {
  name: string;
  phone: string;
  institution: string;
  city: string;
  experience: string;
  committee1: string;
  portfolio1: string[];
  committee2: string;
  portfolio2: string[];
  committee3: string;
  portfolio3: string[];
  accommodation: boolean;
}

const Registration: React.FC<RegistrationProps> = ({
  email,
  onRegisterSuccess,
}) => {
  const [formData, setFormData] = useState<FormDataType>({
    name: "",
    phone: "",
    institution: "",
    city: "",
    experience: "",
    committee1: "",
    portfolio1: [],
    committee2: "",
    portfolio2: [],
    committee3: "",
    portfolio3: [],
    accommodation: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const committees = [
    {
      name: "Disarmament and International Security Committee (DISEC)",
      fee: 1799,
      portfolios: [
        // AFRICA (19 countries)
        "Nigeria",
        "South Africa",
        "Egypt",
        "Kenya",
        "Morocco",
        "Ethiopia",
        "Ghana",
        "Algeria",
        "Tanzania",
        "Uganda",
        "Zimbabwe",
        "Tunisia",
        "Senegal",
        "Ivory Coast",
        "Cameroon",
        "Democratic Republic of Congo",
        "Angola",
        "Rwanda",
        "Botswana",

        // ASIA (17 countries)
        "China",
        "India",
        "Japan",
        "Pakistan",
        "Indonesia",
        "South Korea",
        "Turkey",
        "Iran",
        "Saudi Arabia",
        "Israel",
        "Thailand",
        "Vietnam",
        "Philippines",
        "Malaysia",
        "Bangladesh",
        "Singapore",
        "Afghanistan",

        // EUROPE (12 countries)
        "United Kingdom",
        "France",
        "Russia",
        "Germany",
        "Italy",
        "Spain",
        "Poland",
        "Netherlands",
        "Sweden",
        "Switzerland",
        "Ukraine",
        "Czech Republic",

        // NORTH AMERICA (8 countries)
        "United States",
        "Canada",
        "Mexico",
        "Cuba",
        "Jamaica",
        "Costa Rica",
        "Panama",
        "Haiti",

        // SOUTH AMERICA (9 countries)
        "Brazil",
        "Argentina",
        "Chile",
        "Colombia",
        "Peru",
        "Venezuela",
        "Ecuador",
        "Uruguay",
        "Bolivia",

        // OCEANIA (5 countries)
        "Australia",
        "New Zealand",
        "Papua New Guinea",
        "Fiji",
        "Solomon Islands",
      ],
    },
    {
      name: "United Nations Human Rights Council (UNHRC)",
      fee: 1799,
      portfolios: [
        "Afghanistan",
        "Australia",
        "Bangladesh",
        "Brazil",
        "Bhutan",
        "Belgium",
        "Chile",
        "Canada",
        "Costa Rica",
        "Colombia",
        "China",
        "Central African Republic",
        "Democratic Republic of Congo",
        "Denmark",
        "El Salvador",
        "Egypt",
        "France",
        "Finland",
        "Germany",
        "Ghana",
        "Georgia",
        "India",
        "Iraq",
        "Iran",
        "Indonesia",
        "Italy",
        "Israel",
        "Iceland",
        "Jordan",
        "Japan",
        "Kenya",
        "Mexico",
        "Nepal",
        "Netherlands",
        "New Zealand",
        "North Korea",
        "Pakistan",
        "Phillipines",
        "Palestine",
        "Qatar",
        "Russia",
        "South Korea",
        "South Africa",
        "Turkey",
        "Ukraine",
        "United Arab Emirates",
        "United Kingdom",
        "United States",
        "Zimbabwe",
      ],
    },
    {
      name: "Joint Parliamentary Committee (JPC)",
      fee: 1799,
      portfolios: [
        "Narendra Modi - Varanasi - BJP",
        "Amit Shah - Gandhinagar - BJP",
        "Rajnath Singh - Lucknow - BJP",
        "Nitin Gadkari - Nagpur - BJP",
        "Smriti Irani - Amethi - BJP",
        "Piyush Goyal - Nellore - BJP",
        "Pralhad Joshi - Dharwad - BJP",
        "Om Birla - Kota - BJP",
        "Dharmendra Pradhan - Rajya Sabha Nominee - BJP",
        "Rajnath Singh - Lucknow - BJP",
        "Jyotiraditya Scindia - Guna - BJP",
        "Ramesh Pokhriyal - Haridwar - BJP",
        "Kiren Rijiju - Arunachal West - BJP",
        "Tapir Gao - Arunachal East - BJP",
        "Sarbananda Sonowal - Dibrugarh - BJP",
        "Gajendra Singh Shekhawat - Jodhpur - BJP",
        "Bhupender Yadav - Alwar - BJP",
        "Tejasvi Surya - Bangalore South - BJP",
        "Shobha Karandlaje - Bangalore North - BJP",
        "H. D. Kumaraswamy - Mandya - BJP",
        "Basavaraj Bommai - Haveri - BJP",
        "Shivraj Singh Chouhan - Vidisha - BJP",
        "Shankar Lalwani - Indore - BJP",
        "Om Birla - Kota - BJP",
        "Ganesh Singh - Satna - BJP",
        "V. D. Sharma - Khajuraho - BJP",
        "Janardan Mishra - Rewa - BJP",
        "Rajkumar Roat - Banswara - BJP",
        "Ramesh Jigajinagi - Bijapur - BJP",
        "Dilip Saikia - Darrang-Udalguri - BJP",
        "Joyanta Basumatary - Kokrajhar - BJP",
        "Kamakhya Prasad Tasa - Kaziranga - BJP",
        "Bijendra Singh - Jaipur Rural - BJP",
        "Anurag Thakur - Hamirpur - BJP",
        "Rajeev Chandrasekhar - Bangalore Rural - BJP",
        "Parvesh Verma - West Delhi - BJP",
        "Manoj Tiwari - North East Delhi - BJP",
        "Shiv Sena MP - Mumbai North - Shiv Sena (NDA)",
        "BJP MP - Nagpur - BJP",
        "BJP MP - Gujarat - BJP",
        "Rahul Gandhi - Wayanad - INC",
        "Priyanka Gandhi - Raebareli - INC",
        "Sonia Gandhi - Gandhinagar - INC",
        "Abhishek Banerjee - Diamond Harbour - AITC",
        "Mahua Moitra - Krishnanagar - AITC",
        "T. R. Baalu - Sriperumbudur - DMK",
        "Dayanidhi Maran - Chennai Central - DMK",
        "Dr. Kalanidhi Veeraswamy - Chennai North - DMK",
        "D. M. Kathir Anand - Vellore - DMK",
        "G. Selvam - Kancheepuram (SC) - DMK",
        "Jayant Chaudhary - Rae Bareli - RLD",
        "Akhilesh Yadav - Mainpuri - SP",
        "Shivpal Singh Yadav - Firozabad - SP",
        "Priyanka Yadav - Badaun - SP",
        "Mallikarjun Kharge - Gulbarga - INC",
        "Randeep Surjewala - Patiala - INC",
        "Sushmita Dev - Silchar - INC",
        "Kanimozhi Karunanidhi - Thanjavur - DMK",
        "M. K. Stalin MP - Chennai South - DMK",
        "B. Senguttuvan - Tiruchirappalli - DMK",
        "Mamata Banerjee - South Kolkata - AITC",
        "Saugata Roy - Kolkata North - AITC",
        "Sudip Bandyopadhyay - Kolkata Dakshin - AITC",
        "Abdul Khaleque - Barpeta - INC",
        "Ruhal Ahmed - Guwahati - INC",
        "R. K. Chaudhary - Mohanlalganj - SP",
        "Pradeep Kumar Singh - Saharsa - INC",
        "Ajay Kumar Lallu - Azamgarh - INC",
        "Ranjan Singh - Gaya - INC",
        "Dinesh Gundu Rao - Bangalore North - INC",
        "Chandrashekhar Azad - Nagina - Independent",
        "Asaduddin Owaisi - Hyderabad - AIMIM",
        "Hanuman Beniwal - Nagaur - RLP",
        "Richard Vanlalhmangaiha - Mizoram - Independent",
        "Pappu Yadav - Bhagalpur - Independent",
        "Gurmeet Singh Hayer - Fatehgarh Sahib - Independent",
        "Dushyant Singh Jhalawar - Baran - Independent",
        "Rahul Kaswan - Churu - Independent",
        "Arjun Ram Meghwal - Bikaner(SC) - BJP",
      ],
    },
    {
      name: "United Nations Commission on the Status of Women (UNCSW)",
      fee: 1799,
      portfolios: [
        "Afghanistan",
        "Argentina",
        "Australia",
        "Bangladesh",
        "Brazil",
        "Canada",
        "Chile",
        "China",
        "Colombia",
        "Cuba",
        "Czech Republic",
        "Domocratic Republic of Congo",
        "Egypt",
        "Ethiopia",
        "France",
        "Germany",
        "Ghana",
        "Haiti",
        "India",
        "Indonesia",
        "Iran",
        "Italy",
        "Jamaica",
        "Japan",
        "Kenya",
        "Lebanon",
        "Mexico",
        "Morocco",
        "Myanmar",
        "Nepal",
        "Nigeria",
        "Norway",
        "Pakistan",
        "Peru",
        "Phillipines",
        "Poland",
        "Qatar",
        "Romania",
        "Russia",
        "Rwanda",
        "Saudi Arabia",
        "Senegal",
        "Serbia",
        "South Africa",
        "South Korea",
        "Spain",
        "Srilanka",
        "Sudan",
        "Sweden",
        "Switzerland",
        "Syria",
        "Thailand",
        "Tunisia",
        "Turkey",
        "Uganda",
        "Ukaraine",
        "United Kingdom",
        "United States",
        "Venezuela",
        "Yemen",
        "African Union",
        "European Union",
        "Association of Southeast Asian Nations (ASEAN)",
        "South Asian Association for Regional Cooperation (SAARC)",
        "BRICS",
        "League of Arab States (LAS)",
        "Human Rights Watch (HRW)",
        "Amnesty International",
        "Women’s International League for Peace and Freedom (WILPF)",
        "Women for Women International",
        "Global Network of Women Peacebuilders (GNWP)",
        "CARE International",
        "Nordic Council",
        "Organisation of Islamic Cooperation (OIC)",
        "League of Arab States (LAS)",
      ],
    },
    {
      name: "All India Political Party Meet (AIPPM)",
      fee: 1799,
      portfolios: [
        "Narendra Modi - Bharatiya Janata Party",
        "Amit Shah - Bharatiya Janata Party",
        "Dharmendra Pradhan - Bharatiya Janata Party",
        "Ashwini Vaishnaw - Bharatiya Janata Party",
        "Bhupinder Patel - Bharatiya Janata Party",
        "Hardeep Singh Puri - Bharatiya Janata Party",
        "Kiren Rijiju - Bharatiya Janata Party",
        "Manoharlal Khattar - Bharatiya Janata Party",
        "Manoj Tiwari - Bharatiya Janata Party",
        "Anurag Singh Thakur - Bharatiya Janata Party",
        "Nirmala Sitharaman - Bharatiya Janata Party",
        "Nitin Gadkari - Bharatiya Janata Party",
        "Piyush Goyal - Bharatiya Janata Party",
        "Rajnath Singh - Bharatiya Janata Party",
        "Shivraj Singh Chouhan - Bharatiya Janata Party",
        "Smriti Irani - Bharatiya Janata Party",
        "Subramanyam Jaishankar - Bharatiya Janata Party",
        "Sudhanshu Trivedi - Bharatiya Janata Party",
        "Tejaswi Surya - Bharatiya Janata Party",
        "Vasundhara Raje - Bharatiya Janata Party",
        "Yogi Adityanath - Bharatiya Janata Party",
        "Maneka Gandhi - Bharatiya Janata Party",
        "Meenakshi Lekhi - Bharatiya Janata Party",
        "G Kishan Reddy - Bharatiya Janata Party",
        "Jyotiraditya Scindia - Bharatiya Janata Party",
        "Dr Mansukh Mandaviya - Bharatiya Janata Party",
        "Himanta Biswa Sarma - Bharatiya Janata Party",
        "Hardik Patel - Bharatiya Janata Party",
        "Pema Khandu - Bharatiya Janata Party",
        "J.P. Nadda - Bharatiya Janata Party",
        "Prahlad Joshi - Bharatiya Janata Party",
        "Diya Kumari - Bharatiya Janata Party",
        "Annamalai - Bharatiya Janata Party",
        "Arjun Ram Meghwal - Bharatiya Janata Party",
        "Devendra Fadnavis - Bharatiya Janata Party",
        "Navneet Kaur Rana - Bharatiya Janata Party",
        "Rahul Gandhi - Indian National Congress",
        "Sonia Gandhi - Indian National Congress",
        "Priyanka Gandhi Vadra - Indian National Congress",
        "Sachin Pilot - Indian National Congress",
        "Dr. Shashi Tharoor - Indian National Congress",
        "Dr. Manmohan Singh - Indian National Congress",
        "Ashok Gehlot - Indian National Congress",
        "Adhir Ranjan Chowdhury - Indian National Congress",
        "Bhupesh Baghel - Indian National Congress",
        "Mallikarjun Kharge - Indian National Congress",
        "Dr. Abhishek Manu - Indian National Congress",
        "Bhupinder Singh Hooda - Indian National Congress",
        "Imran Pratapgarhi - Indian National Congress",
        "Jairam Ramesh - Indian National Congress",
        "Ajay Maken - Indian National Congress",
        "Kanhaiya Kumar - Indian National Congress",
        "Shanti Dhariwal - Indian National Congress",
        "Siddaramaiah - Indian National Congress",
        "Arvind Kejriwal - Aam Admi Party",
        "Sanjay Singh - Aam Admi Party",
        "Raghav Chadha - Aam Admi Party",
        "Bhagwant Mann - Aam Admi Party",
        "Atishi Marlena - Aam Admi Party",
        "Manish Sisodia - Aam Admi Party",
        "Lalu Prasad Yadav - Rashtriya Janta Dal",
        "Manoj Jha - Rashtriya Janta Dal",
        "Rabri Devi - Rashtriya Janta Dal",
        "Tejashwi Yadav - Rashtriya Janta Dal",
        "Akhilesh Yadav - Samajwadi Party",
        "Ram Gopal Yadav - Samajwadi Party",
        "S.T. Hasan - Samajwadi Party",
        "Nitish Kumar - Janta Dal",
        "S. Ambreesh - Janta Dal",
        "Ajit Pawar - Nationalist Congress Party",
        "Praful Patel - Nationalist Congress Party",
        "Sharad Pawar - Nationalist Congress Party",
        "Supriya Sule - Nationalist Congress Party",
        "Kunwar Danish Ali - Bahujan Samaj Party",
        "Kumari Mayawati - Bahujan Samaj Party",
        "Sanjay Raut - Shiv Sena(UBT)",
        "Uddhav Thackeray - Shiv Sena(UBT)",
        "Eknath Shinde - Shiv Sena",
        "Mamta Banerjee - All India Trinamool Congress",
        "Abhishek Banerjee - All India Trinamool Congress",
        "Derek O'Brien - All India Trinamool Congress",
        "Mahua Moitra - All India Trinamool Congress",
        "Asaduddin Owaisi - All India Majlis-e-Ittehad-ul-Muslimeen",
        "Imtiaz Jaleel - All India Majlis-e-Ittehad-ul-Muslimeen",
        "Akhtarul Iman - All India Majlis-e-Ittehad-ul-Muslimeen",
        "Omar Abdullah - Jammu and Kashmir National Congress",
        "Farooq Abdullah - Jammu and Kashmir National Congress",
        "Mehbooba Mufti - Jammu and Kashmir People's Democratic Party",
        "Pinarayi Vijayan - Communist Party of India (Marxist)",
        "D. Raja - Communist Party of India",
        "Yogendra Yadav - Swaraj India Party",
        "Raj Thackeray - Maharashtra Navnirman Sena",
        "M. K. Stalin - Dravida Munnetra Kazhagam",
        "K. Karunanidhi - Dravida Munnetra Kazhagam",
        "Sukhbir Singh Badal - Shiromani Akali Dal",
        "Harsimrat Kaur Badal - Shiromani Akali Dal",
        "Nara Chandrababu Naidu - Telugu Desam Party",
        "Chirag Paswan - Lok Janshakti Party(Ram Vilas)",
        "Naveen Patnaik - Biju Janata Dal",
        "Prem Singh Tamang - Sikkim Krantikari Morcha",
        "Hemant Soren - Jharkhand Mukti Morcha",
        "Conrad Sangma - National People's Party",
        "Neiphiu Rio - Nationalist Democratic Progressive Party",
        "Pawan Kalyan - Janasena Party",
        "Jagan Mohan Reddy - YSR Congress Party",
        "Prashant Kishore - Jan Suraj",
        "HD Deve Gowda - Janata Dal (Secular)",
        "Naba Kumar Sarania - Independent",
        "Ranjan Gogoi - Independent",
        "Umesh Kumar - Independent",
        "Kapil Sibal - Independent",
        "Chandrashekhar Azad Ravan - Independent",
        "Mohammad Haneefa - Independent",
        "Sheikh Abdul Rashid - Independent",
      ],
    },
    {
      name: "United Nations Environment Programme (UNEP)",
      fee: 1799,
      portfolios: [
        "Afghanistan",
        "Algeria",
        "Argentina",
        "Australia",
        "Bangladesh",
        "Brazil",
        "Cambodia",
        "Canada",
        "Chile",
        "China",
        "Czech Republic",
        "Denmark",
        "Dominica",
        "Ecuador",
        "Egypt",
        "Ethiopia",
        "France",
        "Germany",
        "Ghana",
        "Greece",
        "Haiti",
        "India",
        "Indonesia",
        "Iran",
        "Iraq",
        "Ireland",
        "Israel",
        "Italy",
        "Japan",
        "Kazakhstan",
        "Kuwait",
        "Libya",
        "Madagascar",
        "Maldives",
        "Mexico",
        "Montenegro",
        "Myanmar",
        "Nepal",
        "New Zealand",
        "Pakistan",
        "Palestine",
        "Philippines",
        "Poland",
        "Russia",
        "Rwanda",
        "Saudi Arabia",
        "Serbia",
        "Singapore",
        "South Africa",
        "South Korea",
        "Spain",
        "Sri Lanka",
        "Sweden",
        "Syria",
        "Turkiye",
        "UAE",
        "Ukraine",
        "UK",
        "USA",
        "Vietnam",
        "Yemen",
        "Malta",
        "Marshall Islands"
      ]
      ,
    },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    let fieldValue: string | boolean = value;

    if (type === "checkbox") {
      fieldValue = (e.target as HTMLInputElement).checked;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: fieldValue,
      ...(name === "committee1"
        ? { committee2: "", committee3: "", portfolio1: [], portfolio2: [], portfolio3: [] }
        : {}),
      ...(name === "committee2" ? { committee3: "", portfolio2: [], portfolio3: [] } : {}),
      ...(name === "committee3" ? { portfolio3: [] } : {}),
    }));
  };

  const handlePortfolioChange = (
    committeeKey: "portfolio1" | "portfolio2" | "portfolio3",
    value: string
  ) => {
    setFormData((prev) => {
      const selected = prev[committeeKey];
      if (!selected.includes(value) && selected.length >= 5) return prev;
      const updated = selected.includes(value)
        ? selected.filter((p) => p !== value)
        : [...selected, value];
      return { ...prev, [committeeKey]: updated };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || !EVENT.registrationOpen) return;
    setSubmitting(true);
    setSubmitError("");

    try {
      const { error: insertError } = await supabase
        .from("registrations")
        .insert([
          {
            name: formData.name,
            email,
            phone: formData.phone,
            institution: formData.institution,
            city: formData.city,
            experience: formData.experience,
            committee1: formData.committee1,
            portfolio1: formData.portfolio1,
            committee2: formData.committee2,
            portfolio2: formData.portfolio2,
            committee3: formData.committee3,
            portfolio3: formData.portfolio3,
            accommodation: formData.accommodation,

            created_at: new Date(),
          },
        ]);

      if (insertError) throw insertError;

      alert("Registration submitted successfully!");
      onRegisterSuccess();
    } catch {
      setSubmitError("We couldn’t submit your registration. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const getCommitteeFee = () => {
    const selected = committees.find((c) => c.name === formData.committee1);
    return selected ? selected.fee : 0;
  };

  const getTotalFee = () => {
    const total = getCommitteeFee();
    return total;
  };

  const renderPortfolioDropdown = (
    committeeName: string,
    portfolioKey: "portfolio1" | "portfolio2" | "portfolio3"
  ) => {
    const committee = committees.find((c) => c.name === committeeName);
    if (!committee) return null;

    return (
      <fieldset className="mt-4">
        <legend className="field-label">
          Select Portfolios (up to 5)
        </legend>
        {/* Scrollable container */}
        <div className="max-h-48 overflow-y-auto border border-paper-100/20 p-3">
          <div className="grid grid-cols-2 gap-2">
            {[...new Set(committee.portfolios)].map((p) => (
              <label key={p} className="flex items-center text-sm text-paper-100/85">
                <input
                  type="checkbox"
                  value={p}
                  checked={formData[portfolioKey].includes(p)}
                  disabled={formData[portfolioKey].length >= 5 && !formData[portfolioKey].includes(p)}
                  onChange={() => handlePortfolioChange(portfolioKey, p)}
                  className="mr-2 accent-[#e3d5b4]"
                />
                {p}
              </label>
            ))}
          </div>
        </div>
      </fieldset>
    );
  };

  return (
    <section
      id="register"
      className="relative overflow-hidden py-10 md:py-14"
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 id="registration-title" className="display mb-6 text-5xl md:text-6xl">
            Register for{" "}
            <span className="text-paper-300">
              {EVENT.name} {EVENT.year}
            </span>
          </h2>
          <p className="lede mx-auto max-w-3xl">
            Secure your spot at one of India's premier Model United Nations
            conferences. Limited seats available!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="bg-forest-950/40 p-8 border border-paper-100/15">
              <h3 className="mb-6 flex items-center font-display text-3xl uppercase text-paper-50">
                <User className="mr-3" size={24} />
                Registration Form
              </h3>
              <form onSubmit={handleSubmit}>
                <fieldset disabled={submitting} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="field-label" htmlFor="registration-name">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="registration-name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      required
                      className="field"
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="registration-email">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="registration-email"
                      name="email"
                      value={email}
                      placeholder="Enter your email"
                      required
                      readOnly
                      className="field cursor-not-allowed opacity-60"
                    />

                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="field-label" htmlFor="registration-phone">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="registration-phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Enter your phone number"
                      required
                      className="field"
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="registration-institution">
                      Institution/School
                    </label>
                    <input
                      type="text"
                      id="registration-institution"
                      name="institution"
                      value={formData.institution}
                      onChange={handleInputChange}
                      placeholder="Enter your institution"
                      required
                      className="field"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="field-label" htmlFor="registration-city">
                      City
                    </label>
                    <input
                      type="text"
                      id="registration-city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="Enter your city"
                      required
                      className="field"
                    />
                  </div>
                  <div>
                    <label className="field-label" htmlFor="registration-experience">
                      MUN Experience
                    </label>
                    <select
                      id="registration-experience"
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                      required
                      className="field"
                    >
                      <option value="">Select experience level</option>
                      <option value="beginner">
                        Beginner (0-5 conferences)
                      </option>
                      <option value="intermediate">
                        Intermediate (5-15 conferences)
                      </option>
                      <option value="advanced">
                        Advanced (15+ conferences)
                      </option>
                    </select>
                  </div>
                </div>

                {/* Committee Preferences + Portfolio */}
                <div>
                  <label className="field-label" htmlFor="registration-committee1">
                    1st Preference Committee
                  </label>
                  <select
                    id="registration-committee1"
                    name="committee1"
                    value={formData.committee1}
                    onChange={handleInputChange}
                    required
                    className="field disabled:opacity-50"
                  >
                    <option value="">Select committee</option>
                    {committees.map((c, i) => (
                      <option key={i} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  {renderPortfolioDropdown(formData.committee1, "portfolio1")}
                </div>
                <div>
                  <label className="field-label" htmlFor="registration-committee2">
                    2nd Preference Committee
                  </label>
                  <select
                    id="registration-committee2"
                    name="committee2"
                    value={formData.committee2}
                    onChange={handleInputChange}
                    disabled={!formData.committee1}
                    className="field disabled:opacity-50"
                  >
                    <option value="">Select committee</option>
                    {committees
                      .filter((c) => c.name !== formData.committee1)
                      .map((c, i) => (
                        <option key={i} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                  </select>
                  {renderPortfolioDropdown(formData.committee2, "portfolio2")}
                </div>
                <div>
                  <label className="field-label" htmlFor="registration-committee3">
                    3rd Preference Committee
                  </label>
                  <select
                    id="registration-committee3"
                    name="committee3"
                    value={formData.committee3}
                    onChange={handleInputChange}
                    disabled={!formData.committee2}
                    className="field disabled:opacity-50"
                  >
                    <option value="">Select committee</option>
                    {committees
                      .filter(
                        (c) =>
                          c.name !== formData.committee1 &&
                          c.name !== formData.committee2
                      )
                      .map((c, i) => (
                        <option key={i} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                  </select>
                  {renderPortfolioDropdown(formData.committee3, "portfolio3")}
                </div>

                <div className="space-y-3">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="registration-accommodation"
                      name="accommodation"
                      checked={formData.accommodation}
                      onChange={handleInputChange}
                      className="h-4 w-4 accent-[#e3d5b4]"
                    />
                    <label className="ml-2 text-paper-200" htmlFor="registration-accommodation">
                      I need accommodation
                    </label>
                  </div>
                </div>
                <button
                  type="submit"
                  className="btn-primary w-full"
                >
                  {submitting ? "Submitting…" : "Register Now"}
                </button>
                <p className="text-sm text-paper-200">
                  *Breakfast and dinner are available only to delegates who book accommodation.
                </p>
                </fieldset>
                {submitError && <p role="alert" className="mt-4">{submitError}</p>}
              </form>
            </div>
            {/* Right panel */}
            <div className="space-y-6">
              {/* Fee Structure */}
              <div className="bg-forest-950/40 p-6 border border-paper-100/15">
                <h3 className="mb-4 flex items-center font-display text-2xl uppercase text-paper-50">
                  <CreditCard className="mr-3" size={20} />
                  Fee Structure
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-paper-100/75">
                    <span>Committee Fee:</span>
                    <span>₹{getCommitteeFee()}</span>
                  </div>
                  <div className="border-t border-paper-100/20 pt-3">
                    <div className="flex justify-between text-paper-50 font-semibold text-lg">
                      <span>Total Amount:</span>
                      <span>₹{getTotalFee()}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Important Dates */}
              <div className="bg-forest-950/40 p-6 border border-paper-100/15">
                <h3 className="mb-4 flex items-center font-display text-2xl uppercase text-paper-50">
                  <Calendar className="mr-3" size={20} />
                  Important Dates
                </h3>
                <div className="space-y-3 text-paper-100/75">
                  <div className="flex justify-between">
                    <span>Conference Dates:</span>
                    <span>{EVENT.datesShort}</span>
                  </div>
                </div>
              </div>

              {/* What's Included */}
              <div className="bg-forest-950/40 p-6 border border-paper-100/15">
                <h3 className="mb-4 flex items-center font-display text-2xl uppercase text-paper-50">
                  <CheckCircle className="mr-3" size={20} />
                  What's Included
                </h3>
                <ul className="space-y-2 text-paper-100/75">
                  <li className="flex items-center">
                    <CheckCircle className="mr-2 text-paper-300" size={16} />
                    Meals during all three days*
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="mr-2 text-paper-300" size={16} />
                    Cultural evening and networking events
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="mr-2 text-paper-300" size={16} />
                    Certificate of participation
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="mr-2 text-paper-300" size={16} />
                    Chance to win awards and recognition
                  </li>
                </ul>
                <label className="ml-2 text-paper-200">
                  <CreditCard className="mr-3" size={20} />
                  Payment should be done in Payment Tab after submitting the form
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Registration;
