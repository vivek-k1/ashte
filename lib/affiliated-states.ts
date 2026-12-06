export type StateUnit = {
  id: number;
  state: string;
  president?: string;
  presidentPhone?: string;
  secretary?: string;
  secretaryPhone?: string;
  address?: string;
};

export const affiliatedStates: StateUnit[] = [
  {
    id: 1,
    state: "Andhra Pradesh",
    secretary: "Nagaraju Battu",
    address:
      "13-15-9/1, Pinapadu Post, Near Ramalayam Street, Tenali 522202, Dist. Guntur, Andhra Pradesh",
  },
  {
    id: 2,
    state: "Arunachal Pradesh",
    secretary: "Manoj Kumar",
    address: "VKV Roing, Arunachal Pradesh",
  },
  {
    id: 3,
    state: "Assam",
    address:
      "Vill. Mahaliapara, Post Bhergaon, PS Tangla, Dist. Udalguri, BTR, Assam",
  },
  {
    id: 4,
    state: "Bihar",
    secretary: "Rajshekar",
    address:
      "25, Adarsh Colony, Kidwaipuri, Shrikrishna Nagar, GPO Patna 800001",
  },
  {
    id: 5,
    state: "Chhattisgarh",
    president: "Ashwini Sharma",
    secretary: "Aman Kumar",
    address:
      "Behind Janpad Panchayat, K.K. Ward, Bhatapara, Dist. Balodabazar, Chhattisgarh 493118",
  },
  {
    id: 6,
    state: "Goa",
    president: "Pedro Natalino Gama",
    secretary: "Vilton Dacruz",
    address: "H. No. 1187/F, Unjirim, Curtorim, Salcete, Goa 403709",
  },
  {
    id: 7,
    state: "Gujarat",
    president: "Jayantibhai Modi",
    secretary: "Vinubhai Parmar",
    address:
      "16/405, Sant Vinoba Nagar, Sukhramnagar Road, Ahmedabad 380021",
  },
  {
    id: 8,
    state: "Haryana",
    secretary: "Jasdeep Singh Dera",
    address: "Kurukshetra, Haryana 136132",
  },
  {
    id: 9,
    state: "Himachal Pradesh",
    secretary: "Sundar Kumar",
    address: "Kansakoti, Tq. Rohru, Shimla, Himachal Pradesh",
  },
  {
    id: 10,
    state: "Jharkhand",
    secretary: "Uttam Kumar Borai",
    address:
      "S/o Chitta Ranjan Gorai, At & PO Bangurda, PS Kamalpur, Village Patamda, Dist. East Singhbhum, Jharkhand 832105",
  },
  {
    id: 11,
    state: "Karnataka",
    president: "Busraj N. Bagewadi",
    address: "At Post Utnala, Tq. & Dist. Vijayapura 586108, Karnataka",
  },
  {
    id: 12,
    state: "Kerala",
    secretary: "Rajila",
    address: "At Post Vatakara, Kozhikode, Kerala",
  },
  {
    id: 13,
    state: "Madhya Pradesh",
    secretary: "Dharmendra Gurjar",
    address:
      "139, Ward No. 07, Motiya Kuwa, Sanchi, Dist. Raisen, Madhya Pradesh 464661",
  },
  {
    id: 14,
    state: "Maharashtra",
    president: "Rushikumar Supare",
    presidentPhone: "9766813186",
    secretary: "Rajesh N. Talmale",
    secretaryPhone: "9823457790",
    address:
      "Niltara Restaurant, Near Bus Stand, Nagpur Road, Pauni 441910",
  },
  {
    id: 15,
    state: "Manipur",
    president: "Thokchom Norendro Singh",
    secretary: "Dr. Huidrom Romans Singh",
    address:
      "Ishok Awang Leikai, PO Nambol, PS Wangoi 795134, Dist. Bishnupur, Manipur",
  },
  {
    id: 16,
    state: "Meghalaya",
    secretary: "Swadesh Acharya",
    address: "YMCA Hall, Mavis Dunn Road, Mawkhar, Shillong 793001",
  },
  {
    id: 17,
    state: "Mizoram",
    secretary: "Saugata Sarkar",
    address: "MG Road, Upper Khatla, Aizawl 796001, Mizoram",
  },
  {
    id: 18,
    state: "Nagaland",
    secretary: "Victor Angami",
    address: "AG Colony, Kohima, Nagaland",
  },
  {
    id: 19,
    state: "Odisha",
    president: "Chittaranjan Natha Sharma",
    secretary: "Debadutta Mohapatra",
    address:
      "Village & Post Ganeswarpur, PS Gop, Dist. Puri, Odisha 752110",
  },
  {
    id: 20,
    state: "Punjab",
    president: "Parmindar Goyal",
    secretary: "Paramjit Krishan",
    address:
      "Sector A, Street No. 2, Ram Nagar, Near Bus Stand, Sunam, Dist. Sangrur",
  },
  {
    id: 21,
    state: "Rajasthan",
    president: "Upendra Dutt Sharma",
    secretary: "Vijay Sharma",
    address:
      "Krishna Colony, Behind Khethari Resort, G.T. Road, Dholpur, Rajasthan",
  },
  {
    id: 22,
    state: "Sikkim",
    secretary: "Anvar Patnaik",
    address: "Gangtok Bazar 737101",
  },
  {
    id: 23,
    state: "Tamil Nadu",
    president: "T.M. Kaliyanna",
    address:
      "Gounder K7 Traditional and Sports Martial Arts Association, Kumar Complex, 2nd Floor",
  },
  {
    id: 24,
    state: "Telangana",
    president: "V. Satishkumar",
    secretary: "N. Pochaiah",
    address:
      "House No. 1-25/1, Village Jaggampet, Mandal Chilapched, Dist. Medak, Telangana 502314",
  },
  {
    id: 25,
    state: "Tripura",
    president: "Arjun K. Singh",
    secretary: "Sushanta Sarkar",
    address: "Chandrapur, Agartala, Tripura 799008",
  },
  {
    id: 26,
    state: "Uttar Pradesh",
    secretary: "Dilip Singh",
    address: "33, Capper Road, Lucknow, Uttar Pradesh",
  },
  {
    id: 27,
    state: "Uttarakhand",
    secretary: "K.K. Panwar",
    address: "Siddharth Vihar, Dehradun",
  },
  {
    id: 28,
    state: "West Bengal",
    secretary: "Vijay Sharma",
    address: "Baksara, Santragachi, Howrah, West Bengal",
  },
  {
    id: 29,
    state: "Andaman and Nicobar Islands",
    secretary: "Navin Kumar Mohanpura",
    address: "Port Blair, Andaman and Nicobar Islands",
  },
  {
    id: 30,
    state: "Chandigarh",
    secretary: "Rahim Singh",
    address: "Sector 42, Chandigarh",
  },
  {
    id: 31,
    state: "Dadra and Nagar Haveli and Daman & Diu",
    secretary: "Mohan Shah",
    address: "Silvassa, Dadra and Nagar Haveli",
  },
  {
    id: 32,
    state: "Delhi",
    president: "Satendra Rana",
    address: "House No. 52, Shivpuri, Samaypur, Delhi 110042",
  },
  {
    id: 33,
    state: "Jammu & Kashmir",
    president: "Krishan Singh",
    secretary: "Rajkumar",
    address:
      "Chanjotra Steel Works, Vill. Surey Chack, Satwari, Phallian Mandal, Tehsil Mandal, Dist. Jammu",
  },
  {
    id: 34,
    state: "Ladakh",
    president: "Mohammad Hassan Ali",
    presidentPhone: "9149716520",
    address: "Gomaminji, Kargil, Ladakh",
  },
  {
    id: 35,
    state: "Lakshadweep",
    secretary: "Sandeep Kumar",
    address: "Kavaratti, Lakshadweep",
  },
  {
    id: 36,
    state: "Puducherry",
  },
];

export function associationName(state: string) {
  return `${state} Mardani Khel–Ashtedu Akhada Association`;
}
