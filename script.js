const translations = {
  en: {
    navHome:"Home",navServices:"Services",navProducts:"Products",navAbout:"About",navContact:"Contact",
    eyebrow:"Digital solutions for ambitious businesses",heroTitle:"A smarter digital future starts here",
    heroText:"We help individuals and businesses improve the way they work through websites, software systems and practical technology solutions.",
    startProject:"Start your project",exploreServices:"Explore services",heroNote:"Clear ideas. Practical solutions. Digital growth.",
    strip1:"Solutions shaped around your needs",strip2:"Modern responsive design",strip3:"Attention to detail",strip4:"Ongoing support and improvement",
    servicesEyebrow:"WHAT WE DO",servicesTitle:"Technology services that move you forward",servicesText:"We understand your needs, then build a practical solution that can grow with you.",
    s1:"Website Design & Development",s1d:"Responsive business websites, landing pages and service or product showcases.",s2:"Software Solutions",s2d:"Custom systems for sales, inventory, customers, orders and daily operations.",
    s3:"Data & Reporting",s3d:"Data organization, Excel workbooks, reports and business dashboards.",s4:"IT Support",s4d:"Software setup, basic software maintenance, troubleshooting and technical guidance.",
    s5:"User Interface Design",s5d:"Clear, modern interfaces for websites and applications before development.",s6:"Automation & Smart Solutions",s6d:"Simplifying repetitive tasks with suitable digital tools and workflows.",
    s7:"Digital Presence",s7d:"Organizing product and service displays and preparing business information pages.",s8:"Initial Technology Consulting",s8d:"Helping businesses identify technology needs and suitable solutions.",
    productEyebrow:"IN DEVELOPMENT",productTitle:"Manage your business from one place",productText:"We are developing a simple system for products, sales, inventory and reports, designed for small and medium-sized stores.",askProduct:"Ask about the product →",
    aboutEyebrow:"ABOUT TECHNOVA",aboutTitle:"Technology should make work easier",aboutText:"TECHNOVA is an independent technology initiative focused on practical digital services for people and businesses across the Arab world, with an emphasis on quality, clarity and scalable solutions.",founderLabel:"Founder:",
    contactEyebrow:"HAVE AN IDEA?",contactTitle:"Let's build something useful together",contactText:"Tell us about your project and let's discuss the next step.",whatsappButton:"Chat on WhatsApp",callButton:"Call directly",
    footerText:"Digital solutions that make a difference.",rights:"All rights reserved."
  }
};
const arabicText={};
document.querySelectorAll("[data-i18n]").forEach(el=>arabicText[el.dataset.i18n]=el.textContent);
let currentLang="ar";
document.getElementById("langToggle").addEventListener("click",()=>{
  currentLang=currentLang==="ar"?"en":"ar";
  document.documentElement.lang=currentLang;
  document.documentElement.dir=currentLang==="ar"?"rtl":"ltr";
  document.body.classList.toggle("en",currentLang==="en");
  document.getElementById("langToggle").textContent=currentLang==="ar"?"EN":"عربي";
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n;
    if(currentLang==="en" && translations.en[key]) el.textContent=translations.en[key];
    else if(currentLang==="ar") el.textContent=arabicText[key];
  });
});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
