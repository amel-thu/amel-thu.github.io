/* ============================================================
   網站內容都在這個檔案。更新成員、論文、消息、活動時，只要改這裡。
   - 文字放在引號 " " 裡，每一筆 { } 後面要有逗號
   - 新增一筆：複製一整段 { ... }, 貼上後修改
   - 照片放進 images 資料夾，再把檔名填在 photo / photos
   ============================================================ */

const LAB = {
  name: "Advanced Materials & Electronics Laboratory",
  dept: "Department of Chemical and Materials Engineering, Tunghai University",
  address: "No. 1727, Sec. 4, Taiwan Boulevard, Xitun District, Taichung City 407, Taiwan",
  addressZh: "臺中市西屯區福恩里台灣大道四段1727號 科技路化材系館",
  office: "CME214",
  phone: "(04) 2359-0121 #33214",
  email: "linch3139@thu.edu.tw",
};

/* 最新消息：最新的放最上面 */
const NEWS = [
  { date: "2026.03", text: "New paper in Vacuum: hydrogen plasma enables diamond-graphite coexistence", link: "https://doi.org/10.1016/j.vacuum.2026.115227" },
  { date: "2025.08", text: "New paper in Scientific Reports: low-temperature, low-pressure Cu-to-Cu direct bonding", link: "https://doi.org/10.1038/s41598-025-17058-2" },
  { date: "2025.02", text: "Prof. Chia-Hua Lin joins Tunghai University as Assistant Professor", link: "advisor.html" },
];

/* 活動相簿：最新的放最上面，photos 的第一張是首頁封面 */
const EVENTS = [
  { id: "iccmme-2026", date: "2026.01.28 – 01.30", title: "ICCMME conference, Japan", titleZh: "日本 ICCMME 研討會",
    photos: ["iccmme-1.jpg", "iccmme-2.jpg"] },
  { id: "twiche-2025", date: "2025.11.29 – 11.30", title: "TwIChE annual meeting", titleZh: "TwIChE 研討會",
    photos: ["twiche-1.jpg", "twiche-2.jpg"] },
  { id: "birthday-2025", date: "2025.10.08", title: "Prof. Lin’s birthday gathering", titleZh: "老師生日聚",
    photos: ["birthday-2.jpg", "birthday-1.jpg", "birthday-3.jpg"] },
];

/* 成員：topicLink 可填 research.html#metal-interface 或 research.html#packaging */
const MEMBERS = [
  { name: "Yu-Jie Huang", photo: "yu-jie-huang.jpg", topic: "Electroless plating", topicLink: "research.html#metal-interface",
    email: "G14310032@thu.edu.tw", award: "Honorable Mention, TwIChE" },
  { name: "Yu-An Lo", photo: "yu-an-lo.jpg", topic: "Electroless plating", topicLink: "research.html#metal-interface",
    email: "G14310014@thu.edu.tw" },
  { name: "Yu-Hsuan Chen", photo: "yu-hsuan-chen.jpg", topic: "Negative thermal expansion materials", topicLink: "research.html#packaging",
    email: "G14310010@thu.edu.tw" },
  { name: "Wei-Chih Lai", photo: "wei-chih-lai.jpg", topic: "Negative thermal expansion materials", topicLink: "research.html#packaging",
    email: "G12310016@thu.edu.tw" },
];

/* 論文：年份會自動分組；作者中的 Chia-Hua Lin 會自動加粗；* 代表通訊作者 */
const PUBLICATIONS = [
  { year: 2026, month: "12", title: "Engineering Ti-Substitution-Driven Negative Thermal Expansion in ZrV₂O₇ for Multifunctional Epoxy Underfills in Advanced Electronic Packaging",
    authors: "Yu-Hsuan Chen, Yu-Chieh Huang, Chia-Hua Lin",
    journal: "ACS Applied Engineering Materials", detail: "published online", doi: "10.1021/acsaenm.6c01529" },
  { year: 2026, month: "03", title: "Hydrogen plasma enables diamond-graphite coexistence: mechanism and optimized field emission",
    authors: "Wen-Yuan Chan, Chia-Hua Lin, Wen-Ching Shih, Yu-Ting Chow, Pei-Cheng Jiang, Cheng-Hsun-Tony Chang, Chi-Wen Liu",
    journal: "Vacuum", detail: "248, 115227", doi: "10.1016/j.vacuum.2026.115227" },
  { year: 2025, month: "08", title: "Grain boundary motions of low temperature and low pressure copper to copper direct bonding by electroplating ultra-fine-grain (UFG) Cu",
    authors: "Yun-Fong Lee, Chih-Wen Chiu, Chin-Yen Chiu, Yu-Chen Huang, Mei-Hsin Lo, Liu-Hsin-Chen Yang, Ting-Yi Cheng, Zhong-Yen Yu, Chih-En Hsu, Kai-Chi Lin, Po-Yu Chen, Wei-Cheih Huang, Jui-Sheng Chang, Shao-An Pan, Yi-Cheng Su, Chin-Li Lin, Hang-Chen Hsieh, Chia-Hua Lin*, Cheng-Yi Liu*",
    journal: "Scientific Reports", detail: "15(1), 30978", doi: "10.1038/s41598-025-17058-2" },
  { year: 2022, month: "02", title: "Mechanism and quantum efficiency of yellow emission at the organic-inorganic F8T2/p-GaN interface",
    authors: "Chia-Yueh Chou, Chia-Hua Lin, Ching-Han Liao, Yen-Ju Wu, Wei-Hao Chen, Bao-Jhen Li, Cheng-Yi Liu",
    journal: "Surfaces and Interfaces", detail: "29, 101799", doi: "10.1016/j.surfin.2022.101799" },
  { year: 2021, month: "04", title: "Nanostructured InGaN Quantum Wells as a Surface-Enhanced Raman Scattering Substrate with Expanded Hot Spots",
    authors: "Fan-Ching Chien, Ting Fu Zhang, Chi Chen, Thi Anh Nguyet Nguyen, Song-Yu Wang, Syuan Miao Lai, Chia-Hua Lin, Chun-Kai Huang, Cheng-Yi Liu, Kun-Yu Lai",
    journal: "ACS Applied Nano Materials", detail: "4(3), 2614–2620", doi: "10.1021/acsanm.0c03265" },
  { year: 2020, month: "06", title: "High-dielectric-constant silicon nitride thin films fabricated by radio frequency sputtering in Ar and Ar/N₂ gas mixture",
    authors: "Chia-Yueh Chou, Chia-Hua Lin, Wei-Hao Chen, Bao-Jhen Li, Cheng-Yi Liu",
    journal: "Thin Solid Films", detail: "709, 138198", doi: "10.1016/j.tsf.2020.138198" },
  { year: 2019, month: "04", title: "Fabrication of p-type TiO₂ and transparent p-TiO₂/n-ITO p-n junctions",
    authors: "Chia-Hua Lin, Ching-Han Liao, Wei-Hao Chen, Chia-Yuen Chou, Cheng-Yi Liu",
    journal: "AIP Advances", detail: "9(4), 045229", doi: "10.1063/1.5092782" },
];
