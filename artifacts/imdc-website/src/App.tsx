import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Check, Menu, X } from 'lucide-react';

const base = import.meta.env.BASE_URL;
const image = (name: string) => `${base}images/${name}`;

const services = [
  ['Billing Services', 'We manage your complete billing process with speed and accuracy.'],
  ['Credential Services', 'We enroll doctors with insurance networks quickly and correctly.'],
  ['Coding Services', 'Our certified coders assign the correct medical codes for every service.'],
  ['Authorization Services', 'We get approval from insurance companies before treatment begins.'],
  ['Claim Management', 'We handle your insurance claims from start to finish.'],
];
const edgeItems = ['Seamless Experience', 'Reduce Cost', 'Increase Revenue', 'Save Time and Money', 'Improved Collections', 'Streamlined Procedures'];
const descriptions: Record<string, string> = {
  'Our Vision': 'We aim to create a connected, AI-driven healthcare ecosystem where every practice—large or small—can operate efficiently through intelligent automation, smart integrations, and data-driven decision support.',
  'Our Mission': 'We empower healthcare providers with intelligent, secure, and user-friendly technologies designed to simplify clinical, billing, and administrative operations so they can focus fully on delivering exceptional patient care.',
  'Our Values': 'Our values define how we serve healthcare organizations by delivering dependable, innovative, and human-centered technology solutions built on trust, security, and continuous improvement.',
};
const highlights: Record<string, string[]> = {
  'Our Vision': ['Interoperable digital platforms', 'AI-powered clinical insights', 'Global-ready health solutions', 'Scalable technology framework', 'Advanced analytics support', 'Enhanced patient experience', 'Sustainable digital innovation', 'Future-proof healthcare systems'],
  'Our Mission': ['Streamlined clinical workflows', 'Accurate and timely billing', 'Faster claim processing', 'Enhanced financial visibility', 'Secure data management', 'Improved patient engagement', 'AI-enabled healthcare tools', 'Operational efficiency support'],
  'Our Values': ['Commitment to innovation', 'Integrity in every service', 'Customer-first approach', 'Reliable and timely delivery', 'Strong collaborative partnerships', 'High data security standards', 'Excellence in execution', 'Continuous system improvement'],
};
const insurers = [
  ['imgi_24_oscar.png', 'Oscar'], ['imgi_21_humana-logo.png', 'Humana'], ['imgi_19_aetna-logo.png', 'Aetna'],
  ['imgi_25_well_point.png', 'Wellpoint'], ['imgi_26_first_health.png', 'First Health'], ['imgi_22_tricare.png', 'TRICARE'],
];
const latestPosts = [
  "What's the reason so many older adults aren't active?",
  'The Most important Ventilator Equipment available',
  'Blood Cancers: Early Signs, Symptoms, Institute',
  'Best & caring Orthopedic surgeons in hospital',
  'Cell perturbation and lasers illuminate the genetics',
  'Do’s and Don’ts or precautions after cataract surgery',
  'Dental or Implant. What is the Best Option?',
  'Must Read Safety Guide For Swine Flu Season',
  'Having Viral Pneumonia with Severe ARDS, CKD.',
];
type ServicePageData = {
  href: string; name: string; hero: string; intro: string; section: string; sub: string;
  features: string[][]; outcomes: string[]; trust: string; closing: string; extra?: string;
  tagline?: string; faq: string[][];
};
const servicePages: ServicePageData[] = [
  { href: '/services/medical-billing-services/', name: 'Billing Services', hero: 'Medical Billing That Maximizes Revenue', intro: 'Upgrade your practice revenue with IMDC’s Medical Billing Services. Reduce denials, accelerate reimbursements, and gain full financial visibility with expert support.', section: 'Stop Revenue Loss', sub: 'IMDC Billing Essentials', features: [['Claim Denials', 'Frequent claim denials can result from coding errors, incomplete documentation, or payer rule mismatches.'], ['Delayed Payments', 'Slow payer reimbursements and aging receivables can put pressure on cash flow.'], ['Insurance Verifications', 'Incomplete coverage checks or missing authorizations can lead to avoidable denials.'], ['Traditional Methods', 'Manual data entry increases errors and slows the billing workflow.'], ['Transparency Issues', 'Limited reporting makes it difficult to track claims and understand cash flow.'], ['Compliance Issues', 'Changing payer and regulatory requirements call for consistent reviews to help reduce audit and denial risk.']], outcomes: ['Transparent Revenue Tracking', 'Advanced Billing Technology', 'Expert Billing Support 24/7'], trust: 'Why IMDC is the Future of Medical Billing Services', closing: 'Grow Your Practice with IMDC Solutions', faq: [['What causes most claim denials in medical billing?', 'Common causes include: ● Coding errors ● Missing patient or provider details. ● Lack of authorizations ● Late or duplicate submissions'], ['How does prior authorization improve claim acceptance?', 'Getting prior authorization before a service helps meet payer rules. This reduces the chance that someone will deny a claim.'], ['Why is accurate coding important for clean claims?', 'Using the correct ICD-10, CPT, and HCPCS codes makes sure claims match the services given. This helps avoid errors and reduces rejections.'], ['How does insurance verification help practices?', 'Checking patient coverage and policy details before treatment helps prevent claim rejections. This way, you avoid issues from inactive coverage or services that aren’t covered.'], ['Can automation reduce billing errors and denials?', 'Yes. Blending AI-assisted coding with certified coders catches mistakes early. It also ensures compliance and boosts first-pass claim acceptance.'], ['What do you do if an insurance company denies a claim?', 'You can correct or appeal denied claims. Good documentation and denial management boost revenue and ensure a steady cash flow.']] },
   { href: '/services/claim-management-services/', name: 'Claim Management', hero: 'Claim Management Services | IMDC', intro: 'Boost revenue with IMDC Claim Management Services. Reduce denials, speed reimbursements, and ensure HIPAA-compliant billing today!', section: 'Claim Management That Boosts Revenue', sub: 'Why Claim Management Matters', features: [['Traditional Methods', 'Too much manual data entry is causing mistakes'], ['Transparency Issues', 'No real-time billing transparency. Low clean claim rate is affecting monthly cash flow.'], ['Compliance Issues', 'Compliance issues with ICD-10, CPT, and payer rules. Incomplete coverage checks or missing authorizations can lead to avoidable denials.'], ['Claim Denials', 'Frequent claim denials due to coding, manual or documentation errors.'], ['Delayed Payments', 'Delayed payments from insurance companies.Low clean claim rate is affecting monthly cash flow.'], ['Insurance Verifications', 'Missing or incorrect insurance verification. Incomplete coverage checks or missing authorizations can lead to avoidable denials.'], ['Patient Eligibility Checks', '']], outcomes: ['Patient Information Accuracy', 'Insurance Verification', '95% First-Pass Approval'], trust: 'Streamline Claims with IMDC', closing: 'Clean Claim Submission', faq: [['What are claim management services in medical billing?', 'Claim management services handle the full process of preparing, submitting, tracking, and correcting medical claims. They help reduce errors, prevent denials, and speed up reimbursements so your practice gets paid faster.'], ['How do claim management services reduce claim denials?', 'They check patient information, verify insurance, ensure accurate coding, and review documentation before submission. This prevents common mistakes that cause denials and keeps your clean claim rate high.'], ['Why is clean claim submission important for revenue?', 'A clean claim gets approved on the first attempt. High clean claim rates mean fewer delays, less rework, and faster payments, helping your practice maintain steady cash flow.'], ['How does eligibility verification help claim accuracy?', 'Eligibility checks confirm coverage, co-pays, deductibles, and plan rules before the visit. This prevents claim rejections caused by expired policies or incorrect insurance details.'], ['Can automation reduce billing errors and denials?', 'Yes. Blending AI-assisted coding with certified coders catches mistakes early. It also ensures compliance and boosts first-pass claim acceptance.'], ['Are claim management services HIPAA-compliant?', 'Yes. IMDC follows strict HIPAA rules to protect patient data during verification, coding, submission, and claim follow-up. Every step is secure and fully compliant.']] },
  { href: '/services/medical-coding-service/', name: 'Coding Services', hero: 'Streamlined Medical Coding with IMDC', intro: 'Accurate, HIPAA-compliant Medical Coding Services by IMDC. Reduce denials and optimize revenue quickly and efficiently for your practice.', section: 'Smarter Medical Coding', sub: 'Coding That Prevents Denials', features: [['Compliance Issues', 'Compliance issues with ICD-10, CPT, and payer rules. Incomplete coverage checks or missing authorizations can lead to avoidable denials.'], ['Claim Denials', 'Frequent claim denials can result from coding errors, incomplete documentation, or payer rule mismatches.'], ['Insurance Verifications', 'Missing or incorrect insurance verification. Incomplete coverage checks or missing authorizations can lead to avoidable denials.'], ['Old Methods', 'Too much manual data entry is causing mistakes'], ['Delayed Payments', 'Delayed payments from insurance companies. Low clean claim rate is affecting monthly cash flow.'], ['Transparency Issues', 'Limited reporting makes it difficult to track claims and understand cash flow.']], outcomes: ['Accurate Coding', 'Compliance Simplified', 'Revenue Growth'], trust: 'Why Choose IMDC', closing: 'Grow Revenue with IMDC', faq: [['What are Medical Coding Services?', 'Medical coding converts patient diagnoses, procedures, and treatments into standard codes. These include ICD-10, CPT, and HCPCS. This process ensures accurate billing and compliance.'], ['How do coding services reduce claim denials?', 'Accurate coding and compliance checks, along with AI tools, prevent errors. This helps avoid claim denials, leading to quicker reimbursements and a smoother revenue flow.'], ['Are these services HIPAA compliant?', 'Yes. All medical coding follows HIPAA standards. This protects patient data and ensures compliance with regulations.'], ['. Do you offer AI-assisted medical coding?', 'Yes. AI medical coding tools boost accuracy, spot errors, and help certified coders. This leads to faster and more reliable claims processing.'], ['Are these services suitable for all medical specialties?', 'Yes. IMDC offers coding tailored for cardiology, orthopedics, dermatology, behavioral health, and more. This ensures accurate claims for all practice types.']] },
  { href: '/services/physician-credentialing-services/', name: 'Credential Services', hero: 'Streamlined Physician Credentialing', intro: 'Simplify healthcare credentialing and payer enrollment with IMDC. Save time, reduce costs, and accelerate revenue with expert medical credentialing services for physicians and providers.', section: 'Grow Revenue with IMDC Credentialing', sub: 'Credentialing Challenges', features: [['Long Delays', 'Long delays has been caused in payer enrollment approvals.'], ['Errors', 'Errors or missing details in CAQH profile management. Low clean claim rate is affecting monthly cash flow.'], ['Incomplete Medicare', 'Incomplete Medicare and Medicaid enrollment applications.'], ['Traditional Methods', 'Too much manual data entry is causing mistakes that can cause big risks.'], ['Transparency Issues', 'Limited reporting makes it difficult to track claims and understand cash flow.'], ['Compliance Issues', 'Compliance issues with ICD-10, CPT, and payer rules. Incomplete coverage checks or missing authorizations can lead to avoidable denials.']], outcomes: ['AI-Powered Credentialing Automation', 'Faster Provider Onboarding', 'High Credential Accuracy'], trust: 'Comprehensive Physician Credentialing Services', closing: 'Your Trusted Partner for Physician Credentialing Services', extra: 'Work with IMDC today Solutions', faq: [['What are physician credentialing services?', 'Physician credentialing services check a provider’s qualifications and licenses. They also ensure compliance. This process helps providers join insurance networks and deliver safe, high-quality care.'], ['How does medical credentialing benefit my practice? acceptance?', 'Medical credentialing helps enroll providers faster, cuts down claim denials, and saves time. This lets your staff concentrate on patient care and ensures quick reimbursements.'], ['Healthcare provider credentialing includes various components.', 'Healthcare provider credentialing includes: ● Government program enrollment ● Insurance contracts ● Medicare and Medicaid registration ● Licensing ● Hospital privileges ● Ongoing compliance tracking Each step is crucial for maintaining standards and ensuring quality care.'], ['Can IMDC speed up payer enrollment services?', 'Yes. IMDC uses CAQH for profile management and credentialing automation. This speeds up provider onboarding, finishing enrollment up to 90% faster.'], ['Does IMDC provide ongoing credentialing support?', 'IMDC provides ongoing credential monitoring and status tracking. This helps keep providers compliant. It also lowers risks that might delay payments or impact revenue.']] },
  { href: '/services/prior-authorization-services/', name: 'Authorization Services', hero: 'Prior Authorization Services', intro: 'Enhance your practice revenue with IMDC Prior Authorization Services. Reduce claim denials, streamline approvals, and simplify billing for US healthcare providers.', section: 'Facing Denials & Delays?', sub: 'Why Authorization Efficiency Matters', features: [['Traditional Methods', 'Too much manual data entry is causing mistakes'], ['Delayed Payments', 'Delayed payments from insurance companies. Low clean claim rate is affecting monthly cash flow.'], ['Insurance Verifications', 'Missing or incorrect insurance verification. Incomplete coverage checks or missing authorizations can lead to avoidable denials.'], ['Claim Denials', 'Frequent claim denials can result from coding errors, incomplete documentation, or payer rule mismatches.'], ['Transparency Issues', 'Limited reporting makes it difficult to track claims and understand cash flow.'], ['Compliance Issues', 'Compliance issues with ICD-10, CPT, and payer rules. Incomplete coverage checks or missing authorizations can lead to avoidable denials.']], outcomes: ['Accurate Submissions', 'Proactive Tracking', 'Faster Payments'], trust: 'The Benefits of Choosing IMDC for Your Practice', closing: 'Take Control of Authorizations', extra: 'Streamline Your Approvals and Maximize Revenue – Contact IMDC Now!', faq: [['What are Prior Authorization Services?', 'Prior authorization services are processes used by healthcare providers to get insurer approval before performing certain procedures or prescribing medications. These services prevent claim denials and ensure faster reimbursements.'], ['Why are Prior Authorizations important for my practice?', 'ccurate prior authorizations reduce administrative workload, prevent claim denials, and improve cash flow, helping your practice maintain compliance and optimize revenue cycle management.'], ['How do IMDC Prior Authorization Services reduce claim denials?', 'IMDC handles complete documentation, timely submissions, and real-time monitoring using HIPAA-compliant medical billing services, minimizing errors and ensuring approvals before procedures.'], ['Can Prior Authorization Services speed up reimbursements?', 'Yes, by streamlining approvals, tracking peer-to-peer reviews, and managing insurer communications, IMDC accelerates claim approvals and improves overall revenue cycle efficiency.'], ['Do these services support all types of healthcare providers?', 'IMDC provides prior authorization support for physicians, clinics, and specialty providers, including Medicare and Medicaid, ensuring accurate submissions and compliance across all provider types.'], ['How can I track the status of prior authorizations?', 'IMDC offers real-time status updates and portal access, giving complete transparency and control over every prior authorization request to prevent delays and maintain smooth operations.']] },
];

type ServiceEnhancement = {
  heroCta?: string;
  afterProblemsCta?: string;
  stageHeadings: string[];
  stageCopy?: string;
  outcomeCopy: string[];
  trustHeading: string;
  trustCopy: string;
  trustCta: string;
  closingHeading: string;
  closingCta?: string;
  faq?: string[][];
};
const serviceEnhancements: Record<string, ServiceEnhancement> = {
  '/services/medical-billing-services/': {
    heroCta: 'Fix Your Claims Today!',
    stageHeadings: [],
    outcomeCopy: [
      'Get real-time reports and clear insights throughout the billing cycle. Better visibility helps your team catch issues earlier and make informed financial decisions.',
      'AI-assisted, cloud-based workflows reduce repetitive tasks, improve consistency, and support accurate, compliant billing.',
      'Our experienced billing team handles claims with privacy-conscious processes and personalized support across medical specialties.',
    ],
    trustHeading: 'Why IMDC is the Future of Medical Billing Services',
    trustCopy: 'IMDC combines AI-powered billing technology with expert oversight to reduce errors, speed up claims, and improve accuracy. Our specialists handle complex cases, support compliance, and provide personalized service. Smart automation and experienced guidance help your practice keep pace with changing healthcare requirements.',
    trustCta: 'Schedule a Billing Consultation',
    closingHeading: 'Grow Your Practice with IMDC Solutions',
    closingCta: 'Talk with a billing expert about growing your practice.',
  },
  '/services/claim-management-services/': {
    heroCta: 'Fix Your Claims Today!',
    stageHeadings: ['IMDC Claim Management Services'],
    outcomeCopy: [
      'Correct patient demographic information is vital for submitting claims. Accurate details help prevent claim rejections due to mismatched or incomplete records. They also help ensure a smoother revenue cycle.',
      "Understanding the patient's insurance coverage is key for quick reimbursements. Proper verification also helps cut down on denials. It also ensures accurate claim filing and minimizes payment delays.",
      'IMDC makes sure provider details are correct and coding is precise. This leads to a 95% approval rate for first-pass claims. This reduces errors, minimizes denials, and speeds up reimbursements for your practice.',
    ],
    trustHeading: 'Streamline Claims with IMDC',
    trustCopy: 'Outsource your claim management to IMDC and transform your revenue cycle. Our services help with accurate submissions, AR recovery, and reporting. This cuts down on errors, speeds up reimbursements, and boosts cash flow.',
    trustCta: 'Schedule a Billing Consultation',
    closingHeading: 'Clean Claim Submission',
    closingCta: 'Schedule your free consultation to maximize your practice revenue',
  },
  '/services/medical-coding-service/': {
    heroCta: 'Fix Your Claims Today!',
    stageHeadings: ['Why Choose IMDC', 'Our Coding Process'],
    outcomeCopy: [
      'IMDC uses AI tools and certified coders. This ensures 99% coding accuracy. Using ICD-10, CPT, and HCPCS standards cuts errors, reduces claim denials, and boosts revenue cycle efficiency.supports smarter financial choices.',
      'Ensure complete compliance with CMS, HIPAA, and payer regulations. IMDC helps your practice meet all requirements. This reduces audit risks, fines, and rejected claims. It also gives your staff peace of mind.',
      "Streamlined, HIPAA-compliant medical coding cut errors and speed up reimbursements. This boosts your practice's financial performance. Your team can then focus more on patient care.",
    ],
    trustHeading: 'Grow Revenue with IMDC',
    trustCopy: 'Outsource your medical coding to IMDC and transform your revenue cycle. Our coding practice keeps you HIPAA compliant. They also reduce claim denials and speed up reimbursements. Focus on patient care while we handle accuracy, efficiency, and optimized billing. Call us today or schedule your free consultation to boost your practice’s revenue.',
    trustCta: 'Schedule a Billing Consultation',
    closingHeading: '',
    faq: [
      ['What are Medical Coding Services?', 'Medical coding converts patient diagnoses, procedures, and treatments into standard codes. These include ICD-10, CPT, and HCPCS. This process ensures accurate billing and compliance.'],
      ['How do coding services reduce claim denials?', 'Accurate coding and compliance checks, along with AI tools, prevent errors. This helps avoid claim denials, leading to quicker reimbursements and a smoother revenue flow.'],
      ['Are these services HIPAA compliant?', 'Yes. All medical coding follows HIPAA standards. This protects patient data and ensures compliance with regulations.'],
      ['Can medical coding services improve revenue cycle optimization?', 'Streamlined coding speeds up claim submission and cuts errors. This helps practices get more reimbursements and reduces administrative delays.'],
      ['. Do you offer AI-assisted medical coding?', 'Yes. AI medical coding tools boost accuracy, spot errors, and help certified coders. This leads to faster and more reliable claims processing.'],
      ['Are these services suitable for all medical specialties?', 'Yes. IMDC offers coding tailored for cardiology, orthopedics, dermatology, behavioral health, and more. This ensures accurate claims for all practice types.'],
    ],
  },
  '/services/physician-credentialing-services/': {
    heroCta: 'Get a free billing audit!',
    stageHeadings: ['Comprehensive Physician Credentialing Services', 'Why Providers Trust IMDC'],
    outcomeCopy: [
      'IMDC uses advanced credentialing automation tools. This cuts administrative costs by up to 80%. As a result, processing is faster and errors are fewer.',
      'Our real-time updates with CAQH profiles speed up onboarding for physicians and healthcare providers by 90%.',
      'We maintain a 99.8% accuracy rate validated against over 1,500 primary-source rules, minimizing the risks of claim denials.Continuous status tracking ensures providers remain compliant, reducing credentialing-related claim denials.',
    ],
    trustHeading: 'Your Trusted Partner for Physician Credentialing Services',
    trustCopy: 'A dedicated team handles paperwork, follow-ups, and payer communications. End-to-end support lets your staff focus on patients. Efficient processes speed up enrollment, while secure portals provide 24/7 progress tracking. Streamlined credentialing helps practices grow faster and join more networks with ease.',
    trustCta: 'Schedule a Billing Consultation',
    closingHeading: 'Work with IMDC today Solutions',
    closingCta: 'Talk with a billing expert about growing your practice.',
    faq: [
      ['What are physician credentialing services?', 'Physician credentialing services check a provider’s qualifications and licenses. They also ensure compliance. This process helps providers join insurance networks and deliver safe, high-quality care.'],
      ['How does medical credentialing benefit my practice? acceptance?', 'Medical credentialing helps enroll providers faster, cuts down claim denials, and saves time. This lets your staff concentrate on patient care and ensures quick reimbursements.'],
      ['Healthcare provider credentialing includes various components.', 'Healthcare provider credentialing includes: ● Government program enrollment ● Insurance contracts ● Medicare and Medicaid registration ● Licensing ● Hospital privileges ● Ongoing compliance tracking Each step is crucial for maintaining standards and ensuring quality care.'],
      ['Can IMDC speed up payer enrollment services?', 'Yes. IMDC uses CAQH for profile management and credentialing automation. This speeds up provider onboarding, finishing enrollment up to 90% faster.'],
      ['How does credentialing automation reduce errors?', 'Credentialing automation cuts down on manual data entry. It tracks compliance and checks credentials using primary-source rules. This helps lower claim denials and cut administrative costs.'],
      ['Does IMDC provide ongoing credentialing support?', 'IMDC provides ongoing credential monitoring and status tracking. This helps keep providers compliant. It also lowers risks that might delay payments or impact revenue.'],
    ],
  },
  '/services/prior-authorization-services/': {
    heroCta: 'Fix Your Claims Today!',
    stageHeadings: ['The Benefits of Choosing IMDC for Your Practice', 'IMDC Prior Authorization'],
    outcomeCopy: [
      'IMDC handles all paperwork for prior authorization requests, ensuring every submission is complete and accurate. Requests are promptly sent to government and commercial insurers, including Cigna, Humana, and Medicaid, with HIPAA-compliant processes that minimize errors and maintain regulatory compliance.',
      'We monitor peer-to-peer reviews, upload documents to insurer portals, and maintain direct phone communication with insurance representatives. Real-time status updates give practices complete transparency, reducing delays and the risk of claim denials.',
      'By managing the entire authorization process efficiently, IMDC accelerates approvals, reduces administrative burden, and improves cash flow. Staff are freed to focus on patient care while your practice benefits from optimized prior authorization services.',
    ],
    trustHeading: 'Why Providers Trust IMDC',
    trustCopy: 'IMDC’s prior authorization services streamline approvals and reduce delays, ensuring faster reimbursements and smooth revenue flow. By combining accurate, HIPAA-compliant physician billing services with real-time monitoring, practices can minimize errors and achieve effective claim denial reduction. Timely authorizations and immediate issue resolution keep patient care on track while maintaining operational efficiency across your practice.',
    trustCta: 'Schedule a Billing Consultation',
    closingHeading: 'Take Control of Authorizations',
    closingCta: 'Streamline Your Approvals and Maximize Revenue – Contact IMDC Now!',
  },
};

function ServiceDetail({ page }: { page: ServicePageData }) {
  const supplemental = serviceEnhancements[page.href];
  return (
    <>
      <section className={`hero subhero service-subhero${page.href === '/services/medical-billing-services/' ? ' service-subhero-medical-billing' : page.href === '/services/claim-management-services/' ? ' service-subhero-claim-management' : page.href === '/services/medical-coding-service/' ? ' service-subhero-coding' : page.href === '/services/physician-credentialing-services/' ? ' service-subhero-credentialing' : page.href === '/services/prior-authorization-services/' ? ' service-subhero-authorization' : ''}`}>
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="eyebrow">{page.name}</div>
            <h1>{page.hero}</h1>
            <p>{page.intro}</p>
            {supplemental.heroCta && <a className="button" href="/contact-us/">{supplemental.heroCta} <ArrowRight size={16} /></a>}
          </div>
          {page.href === '/services/medical-billing-services/' && <div className="hero-art billing-hero-art"><img className="hero-photo billing-hero-photo" src={image('medical-billing-hero.jpg')} alt="Doctor reviewing medical billing paperwork" /></div>}
          {page.href === '/services/claim-management-services/' && <div className="hero-art billing-hero-art"><img className="hero-photo billing-hero-photo" src={image('claim-hero.jpg')} alt="Doctor holding insurance reimbursement documents" /></div>}
          {page.href === '/services/medical-coding-service/' && <div className="hero-art billing-hero-art"><img className="hero-photo billing-hero-photo" src={image('coding-hero.jpg')} alt="Healthcare professional reviewing medical documents at a computer" /></div>}
          {page.href === '/services/physician-credentialing-services/' && <div className="hero-art billing-hero-art"><img className="hero-photo billing-hero-photo" src={image('credentialing-hero.jpg')} alt="Physician holding a credentialing clipboard" /></div>}
          {page.href === '/services/prior-authorization-services/' && <div className="hero-art billing-hero-art authorization-hero-art"><img className="hero-photo billing-hero-photo authorization-hero-photo" src={image('authorization-services-hero.png')} alt="Prior authorization services" /></div>}
        </div>
      </section>
      <section className="section"><div className="container">
        <div className="section-heading-center reveal"><div className="eyebrow">{page.section}</div><h2 className="section-title">{page.sub}</h2></div>
        {page.features.length > 0 && <div className="service-grid">
          {page.features.map(([heading, text], i) => <article className="service-card reveal" key={`${heading}-${i}`}><span className="service-index">0{i + 1}</span><h3>{heading}</h3>{text && <p>{text}</p>}</article>)}
        </div>}
        {supplemental.afterProblemsCta && <p className="source-cta"><a href="/contact-us/" className="button">{supplemental.afterProblemsCta} <ArrowRight size={16} /></a></p>}
        {supplemental.stageHeadings.length > 0 && <div className="source-stages">{supplemental.stageHeadings.map((heading, i) => <h3 key={`${heading}-${i}`}>{heading}</h3>)}{supplemental.stageCopy && <p>{supplemental.stageCopy}</p>}</div>}
      </div></section>
      <section className="section edge"><div className="container">
        {page.href === '/services/medical-billing-services/' && <div className="service-benefits-heading"><div className="eyebrow">Our approach</div><h2 className="section-title">Benefits of IMDC Billing</h2><p>Clear reporting, intelligent automation, and experienced billing support help keep your revenue cycle moving.</p></div>}
        <div className="edge-grid reveal">{page.outcomes.map((outcome, i) => <article className="edge-item service-outcome" key={outcome}><span className="edge-num">0{i + 1}</span><h3>{outcome}</h3><p>{supplemental.outcomeCopy[i]}</p><a href="/contact-us/" className="mini-cta">sign up now <ArrowRight size={15} /></a></article>)}</div>
      </div></section>
      <section className="section expertise"><div className="container service-copy reveal">
        <h2 className="section-title">{supplemental.trustHeading}</h2>
        <p className="section-intro">{supplemental.trustCopy}</p>
        <a href="/contact-us/" className="button">{supplemental.trustCta} <ArrowRight size={16} /></a>
        {supplemental.closingHeading && <div className="service-closing"><h3>{supplemental.closingHeading}</h3>{supplemental.closingCta && <a href="/contact-us/" className="text-link">{supplemental.closingCta} <ArrowRight size={15} /></a>}</div>}
      </div></section>
      {(supplemental.faq ?? page.faq).length > 0 && <section className="section faq-section"><div className="container">
        <div className="section-heading-center reveal"><h2 className="section-title">FAQ</h2></div>
        <div className="faq-list">{(supplemental.faq ?? page.faq).map(([question, answer]) => <details className="faq-item reveal" key={question}><summary><span>{question}</span><span className="faq-plus">+</span></summary><p>{answer}</p></details>)}</div>
      </div></section>}
    </>
  );
}

function AboutPage() {
  return (
    <>
      <section className="hero subhero about-profile-hero">
        <div className="container hero-inner">
          <div className="hero-copy"><div className="eyebrow">About Us</div><h1>Christy Browning</h1><p>CEO IMDC</p><p>I am Christy Browning, RN, NREMT, a healthcare executive with over 20 years of experience in U.S. healthcare systems, spanning clinical care, regulatory compliance, emergency preparedness, operational leadership, and workforce development. My career has been driven by a commitment to accuracy, compliance, patient safety, and operational efficiency—principles that directly translate into strong medical billing and revenue cycle performance.</p></div>
          <div className="hero-art about-profile-art"><img className="hero-photo about-profile-photo" src={image('WhatsApp-Image-2025-12-16-at-11.10.54-PM.jpeg')} alt="Christy Browning" /></div>
        </div>
      </section>
      <section className="section expertise"><div className="container about-copy reveal">
        <h2 className="section-title">About Us</h2>
        <p className="section-intro">Throughout my career, I have served in senior clinical and leadership roles within hospital systems, including ICU and Medical-Surgical Registered Nurse, Emergency Department Nurse, Disaster Coordinator, Safety Director, Wound Care Case Manager, and Hyperbaric Oxygen Therapy Technician. These roles provided me with deep, hands-on insight into clinical workflows, provider documentation, coding accuracy, and the real-world operational challenges that directly impact clean claims, reimbursement, and audit readiness.</p>
        <p className="section-intro">I have led hospital-wide preparedness and compliance initiatives, coordinated multidisciplinary teams, and supported adherence to state and federal healthcare regulations. This experience enables me to understand U.S. payer requirements, CMS guidelines, risk management standards, and the importance of precise documentation—all critical components of successful medical billing and revenue cycle management.</p>
        <p className="section-intro">In addition to operational leadership, I have extensive experience in clinical education and professional training. As a former Clinical Instructor, I trained and mentored healthcare professionals with a strong emphasis on documentation accuracy, compliance, and best practices—skills that are foundational to reducing denials, improving coding integrity, and maximizing reimbursements.</p>
        <p className="section-intro">I hold both Bachelor’s and Master’s degrees in Disaster Preparedness, Emergency Management, and Health Science from Arkansas State University, along with advanced occupational safety training and nationally recognized certifications in emergency response, trauma care, and regulatory preparedness.</p>
        <p className="section-intro">As CEO of the International Medical and Dental Council (IMDC), I provide strategic leadership focused on delivering reliable, compliant, and efficient medical billing and revenue cycle solutions for U.S. healthcare providers. My approach combines clinical expertise, regulatory knowledge, and operational discipline to help physicians, dental practices, and healthcare organizations improve cash flow, reduce denials, ensure compliance, and achieve sustainable financial performance.</p>
      </div></section>
      <section className="section"><div className="container">
        <div className="section-heading-center"><div className="eyebrow">Why Choose Us</div><h2 className="section-title">Why Choose Us</h2><p className="section-intro">We grant physicians the chance to create a comprehensive products portfolio of WebEHR that are well integrated into other aspects of the medical line.</p></div>
        <div className="edge-grid about-features">{['Expert Team', 'Proven Results', 'Advanced Technology', 'Seamless Integration', 'Dedicated Support', 'Trusted Partnership'].map((item, i) => <article className="edge-item" key={item}><span className="edge-num">0{i + 1}</span><h3>{item}</h3></article>)}</div>
      </div></section>
      <PurposeSection idPrefix="about-direction" />
    </>
  );
}

function PurposeSection({ idPrefix }: { idPrefix: string }) {
  return <section className="section purpose">
    <div className="container purpose-container">
      <div className="purpose-heading">
        <span className="purpose-badge">Our Core Values</span>
        <h2>We Provide Direction To Success</h2>
      </div>
      <PurposeTabs idPrefix={idPrefix} />
    </div>
  </section>;
}

function PurposeTabs({ idPrefix }: { idPrefix: string }) {
  const [activeTab, setActiveTab] = useState('Our Vision');
  const tabs = Object.keys(descriptions);
  const activeIndex = tabs.indexOf(activeTab);
  const title = activeTab === 'Our Vision' ? 'Future Focus Vision' : activeTab === 'Our Mission' ? 'Our Core Mission' : 'Guiding Core Values';

  return <>
    <div className="purpose-tabs" role="tablist" aria-label="Our direction" onKeyDown={(event) => {
      const nextIndex = event.key === 'ArrowRight' ? (activeIndex + 1) % tabs.length : event.key === 'ArrowLeft' ? (activeIndex - 1 + tabs.length) % tabs.length : -1;
      if (nextIndex >= 0) {
        event.preventDefault();
        setActiveTab(tabs[nextIndex]);
        document.getElementById(`${idPrefix}-tab-${nextIndex}`)?.focus();
      }
    }}>
      {tabs.map((tab, index) => <button type="button" role="tab" id={`${idPrefix}-tab-${index}`} aria-selected={activeTab === tab} aria-controls={`${idPrefix}-panel`} tabIndex={activeTab === tab ? 0 : -1} onClick={() => setActiveTab(tab)} key={tab} data-testid={`tab-${tab.toLowerCase().replaceAll(' ', '-')}`}>{tab}</button>)}
    </div>
    <div className="purpose-panel" id={`${idPrefix}-panel`} role="tabpanel" aria-labelledby={`${idPrefix}-tab-${activeIndex}`}>
      <img src={image(activeTab === 'Our Mission' ? 'our-mission-doctor.jpg' : activeTab === 'Our Vision' ? 'ourvision-doctor.jpg' : 'purpose-doctor.jpg')} alt={activeTab === 'Our Mission' ? 'Physician reviewing records at a desk' : activeTab === 'Our Vision' ? 'Physician representing our vision' : 'Doctor reviewing a patient chart on a tablet'} loading="lazy" />
      <div className="purpose-content"><h3>{title}</h3><p>{descriptions[activeTab]}</p><ul>{highlights[activeTab].map((entry) => <li key={entry}>{entry}</li>)}</ul></div>
    </div>
  </>;
}

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? '').trim();
    const subject = value('subject') || 'Make an appointment';
    const body = [
      `Name: ${value('name')}`,
      `Email: ${value('email')}`,
      `Phone: ${value('phone')}`,
      `Subject: ${value('subject')}`,
      `Message: ${value('message')}`,
    ].join('\n');
    window.location.href = `mailto:info@imdc.us?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };
  return (
    <>
      <section className="hero subhero">
        <div className="container hero-inner">
          <div className="hero-copy"><div className="eyebrow">Contact Us</div><h1>Make an appointment</h1><p>Appointments</p><h2 className="contact-phones">(212) 516-6060<br />(202) 301-5502</h2><a className="text-link" href="mailto:info@imdc.us">Info@imdc.us <ArrowRight size={15} /></a></div>
          <div className="hero-art"><div className="orbital" /><img className="hero-photo" src={image('igel_leistungen-770x974.jpg')} alt="Healthcare professional" /></div>
        </div>
      </section>
      <section className="section"><div className="container contact-layout reveal">
        <div><div className="section-kicker">Contact Us</div><h2 className="section-title">Make an appointment</h2><p className="section-intro">208 Jennings Dr, Caraway, AR 72419</p><p className="section-intro"><a href="tel:+12125166060">(212) 516-6060</a><br /><a href="tel:+12023015502">(202) 301-5502</a><br /><a href="mailto:info@imdc.us">Info@imdc.us</a></p></div>
        <form className="appointment-form" onSubmit={handleSubmit}>
          <div className="form-row"><input required name="name" autoComplete="name" maxLength={100} placeholder="Your Name *" aria-label="Your Name *" /><input required name="email" type="email" autoComplete="email" maxLength={254} placeholder="Your Email *" aria-label="Your Email *" /></div>
          <div className="form-row"><input required name="phone" type="tel" autoComplete="tel" maxLength={32} placeholder="Your Phone *" aria-label="Your Phone *" /><input name="subject" maxLength={120} placeholder="Subject" aria-label="Subject" /></div>
          <textarea required name="message" maxLength={2000} placeholder="Message" aria-label="Message" rows={5} />
          <p className="privacy-note">Please do not include medical, insurance, payment, or other sensitive personal information. This form opens your email app and is not a secure patient portal.</p>
          <button className="button" type="submit" data-testid="button-submit-contact">Submit Now <ArrowRight size={16} /></button>
          {submitted && <p className="form-confirm">Your email application is opening.</p>}
        </form>
      </div></section>
    </>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = window.location.pathname;
  const selectedService = servicePages.find((page) => page.href === location.replace(/\/?$/, '/'));

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div>
      <div className="topline">
        <div className="container">
          <a href="tel:+12125166060" data-testid="link-phone-top">Call us: (212) 516-6060</a>
          <a href="mailto:info@imdc.us" data-testid="link-email-top">info@imdc.us</a>
        </div>
      </div>
      <header className="site-header">
        <div className="container nav-wrap">
          <a href="/" className="brand" aria-label="IMDC home" data-testid="link-home-logo">
            <img src={image('imdc-logo-dark.png')} alt="IMDC" />
          </a>
          <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} data-testid="button-mobile-menu">
            {menuOpen ? <X size={24} /> : <Menu size={25} />}
          </button>
          <nav className={`main-nav${menuOpen ? ' open' : ''}`} aria-label="Main navigation">
            <a href="/" onClick={closeMenu} data-testid="link-nav-home">Home</a>
            <div className="nav-services"><a href="/services/medical-billing-services/" onClick={closeMenu} data-testid="link-nav-services">Services</a><div className="nav-dropdown">{servicePages.map((service) => <a href={service.href} onClick={closeMenu} key={service.href}>{service.name}</a>)}</div></div>
            <a href="/#who-we-serve" onClick={closeMenu} data-testid="link-nav-clients">Who We Serve</a>
            <a href="/about-us/" onClick={closeMenu} data-testid="link-nav-about">About Us</a>
            <a href="/contact-us/" onClick={closeMenu} data-testid="link-nav-contact">Contact Us</a>
            <a href="/contact-us/" className="nav-cta" onClick={closeMenu} data-testid="link-appointment">Make An Appointment <ArrowUpRight size={15} /></a>
          </nav>
        </div>
      </header>

      <main>
        {location === '/about-us/' ? <AboutPage /> : location === '/contact-us/' ? <ContactPage /> : selectedService ? <ServiceDetail page={selectedService} /> : <>
        <section className="hero" id="home">
          <div className="container hero-inner">
            <div className="hero-copy">
              <div className="eyebrow">Revenue Management Cycle Company</div>
              <h1>Revenue Management Cycle Company</h1>
              <p>Upgrade your practice revenue with IMDC’s Medical Billing Services. Reduce denials, accelerate reimbursements, and gain full financial visibility with expert support.</p>
              <div className="hero-actions">
                <a href="/contact-us/" className="button" data-testid="button-explore-services">Make An Appointment <ArrowRight size={16} /></a>
                <a href="#services" className="text-link" data-testid="link-our-approach">We Offer <span>→</span></a>
              </div>
            </div>
            <div className="hero-art" aria-label="Healthcare professional">
              <div className="orbital" />
              <img className="hero-photo" src={image('homepage-hero.jpg')} alt="Masked healthcare professional giving a thumbs-up" />
              <div className="hero-stat"><span className="stamp-icon"><Check size={18} /></span><span><strong>IMDC EDGE</strong>Revenue Cycle Management</span></div>
              <div className="hero-stamp"><span className="stamp-icon"><ArrowUpRight size={19} /></span><span>Medical Billing Services</span></div>
            </div>
          </div>
        </section>

        <section className="section intro-section" id="about">
          <div className="container intro-grid reveal">
            <div>
              <div className="section-kicker">End-to End Revenue Management Cycle</div>
              <h2 className="section-title">End-to End Revenue Management Cycle</h2>
              <a href="#services" className="mini-cta" data-testid="link-view-services">We Offer <ArrowRight size={16} /></a>
            </div>
            <div>
              <p className="section-intro">We provide simple, secure, and reliable Medical Billing Services to help healthcare providers manage their revenue with ease. Our billing system works seamlessly with clinics, hospitals, and insurance companies to ensure prompt payments and effective Revenue Cycle Management nationwide, giving you peace of mind about data safety and legal compliance.</p>
            </div>
          </div>
        </section>

        <section className="section edge home-edge">
          <div className="container">
            <div className="edge-head reveal">
              <div><h2 className="section-title">IMDC EDGE</h2></div>
              <p>We provide simple, secure, and reliable Medical Billing Services</p>
            </div>
            <div className="edge-grid reveal">
              {edgeItems.map((item, index) => <article className="edge-item" key={item} data-testid={`feature-edge-${index}`}><h3>{item}</h3></article>)}
            </div>
          </div>
        </section>

        <section className="section expertise">
          <div className="container expertise-grid reveal">
            <div className="expertise-picture"><img src={image('expertise-doctor.jpg')} alt="Doctor in black hijab and scrubs giving a thumbs-up" loading="lazy" /></div>
            <div className="expertise-copy">
              <h2 className="section-title">Expertise and Accuracy in Revenue Management Cycle</h2>
              <p className="section-intro">As a medical billing solutions partner, a successful healthcare revenue cycle depends on a well-managed process. Our billing experts have years of experience improving <a href="https://www.pyramidsglobal.com/service/revenue-cycle-management/" target="_blank" rel="noreferrer" className="mini-cta">Revenue Cycle Management Healthcare</a> and are committed to providing the highest services possible.</p>
              <div className="promise-list">
                <div className="promise"><strong>Compliance &amp; Data Safety:</strong><p>Our Compliant Medical Billing process keeps patient data safe and secure. Every claim is thoroughly reviewed for accuracy and compliance with legal rules before submission. This helps reduce denials and protects your practice from payment issues.</p></div>
                <div className="promise"><strong>Smart Revenue Care:</strong><p>With AI-powered medical billing, we identify billing issues early and resolve them quickly. From patient eligibility to claim follow-ups, our system helps improve cash flow, expedite payments, and maintain stable revenue so that you can feel confident in your financial stability.</p></div>
                <div className="promise"><strong>Smart Digital Billing Operations:</strong><p>Our digital billing system helps clinics and hospitals manage their work efficiently and effectively. It improves focus, reduces manual stress, and keeps every step of the billing process clear and organized.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section services home-services" id="services">
          <div className="container">
            <div className="section-heading-center reveal">
              <div className="eyebrow">We Offer</div><h2 className="section-title">We Offer</h2>
            </div>
            <div className="service-grid">
              {services.map(([title, desc], index) => <a href={servicePages.find((service) => service.name === title)?.href ?? '/services/medical-billing-services/'} className="service-card reveal" key={title} data-testid={`card-service-${index}`}><span className="service-arrow"><ArrowUpRight size={17} /></span><h3>{title}</h3><p>{desc}</p></a>)}
            </div>
          </div>
        </section>

        <section className="section serve" id="who-we-serve">
          <div className="container serve-layout reveal">
            <div>
              <h2 className="section-title">Who We Serve</h2>
              <p className="serve-callout">Our billing system works seamlessly with clinics, hospitals, and insurance companies to ensure prompt payments and effective Revenue Cycle Management nationwide.</p>
            </div>
            <div className="payer-wrap" aria-label="Insurance partners">
              {insurers.map(([src, label]) => <div className="payer" key={src}><img src={image(src)} alt={label} loading="lazy" /></div>)}
            </div>
          </div>
        </section>

        <PurposeSection idPrefix="home-direction" />

        <section className="client-strip" aria-label="Insurance company logos">
          <div className="client-marquee">
            <div className="client-marquee-track">
              {[0, 1].map((copy) => <div className="client-marquee-group" aria-hidden={copy === 1} key={copy}>
                {insurers.map(([src, label]) => <div className="client-logo" key={src}><img src={image(src)} alt={copy === 0 ? label : ''} loading={copy === 0 ? 'lazy' : 'eager'} /></div>)}
              </div>)}
            </div>
          </div>
        </section>

        <section className="closing">
          <div className="container closing-inner">
            <h2>IMDC LLC is a full-service medical billing company handling everything from coding and claims to payments and follow-ups—so you can stay focused on delivering quality care.</h2>
            <a className="button-light" href="/contact-us/" data-testid="button-contact-imdc">Contact Us <ArrowRight size={16} /></a>
          </div>
        </section>
        </>}
      </main>

      <footer className="footer" id="contact">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a href="/" aria-label="IMDC home"><img src={image('imdc-logo-dark.png')} alt="IMDC" /></a>
            <p>IMDC LLC is a full-service medical billing company handling everything from coding and claims to payments and follow-ups—so you can stay focused on delivering quality care.</p>
          </div>
          <div><h3>Our Services</h3><div className="footer-links">
            <a href="/services/medical-billing-services/">Medical Billing</a><a href="/services/physician-credentialing-services/">Physician Credentialing</a><a href="/services/medical-coding-service/">Medical Coding</a><a href="/services/prior-authorization-services/">Prior Authorization</a><a href="/services/claim-management-services/">Claim Management</a>
          </div></div>
          <div><h3>Useful Link</h3><div className="footer-links"><a href="/about-us/">About Us</a><a href="/contact-us/">Contact Us</a><a href="/#who-we-serve">Who We Serve</a></div></div>
          <div><h3>Contact Us</h3><div className="contact-list">
            <a className="contact-line" href="https://maps.google.com/?q=208+Jennings+Dr,+Caraway,+AR+72419" target="_blank" rel="noreferrer">208 Jennings Dr, Caraway, AR 72419</a>
            <a className="contact-line" href="tel:+12125166060">(212) 516-6060</a>
            <a className="contact-line" href="mailto:info@imdc.us">info@imdc.us</a>
          </div></div>
        </div>
        <div className="footer-bottom"><div className="container"><span>© 2025 IMDC</span><a href="/" data-testid="link-back-top">Back to top ↑</a></div></div>
      </footer>
    </div>
  );
}

export default App;
