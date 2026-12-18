import { useEffect, useRef, useState, type FormEvent } from 'react'
import pageMetadata from './pageMetadata.json'
import {
  Menu, X, ArrowUpRight, ArrowRight, BookOpen, ScrollText,
  GraduationCap, UsersRound, Phone, MapPin, Mail,
  Quote, Sparkles, Send, HeartHandshake, CheckCircle2
} from 'lucide-react'

type Page = 'home' | 'about' | 'vedas' | 'curriculum' | 'admissions' | 'acharyas' | 'activities' | 'donations' | 'contact'

const siteText = {
  nav: ['मुख्यपृष्ठ', 'आमच्याविषयी', 'वेद व शाखा', 'अभ्यासक्रम', 'विद्यार्थी जीवन', 'छायाचित्रे', 'देणगी व सहकार्य', 'प्रवेश', 'संपर्क'],
  institute: 'वागीश वेदविज्ञान संस्था',
  pageHome: 'मुख्यपृष्ठ',
  pageVedas: 'वेद व शाखा',
  pageContact: 'संपर्क',
  eyebrow: 'वैदिक ज्ञान · संस्कृत विद्या · गुरु-शिष्य परंपरा',
  blessing: '॥ श्रीगुरुभ्यो नमः ॥',
  heroTitle: 'वागीश वेदविज्ञान संस्था',
  heroText: 'वैदिक ज्ञानपरंपरेचे जतन, संवर्धन आणि वेदाध्ययनाच्या प्रसारासाठी समर्पित संस्था. येथे वेद, संस्कृत, ज्योतिष आणि योगाचे अध्ययन केले जाते.',
  heroAbout: 'संस्थेविषयी जाणून घ्या',
  heroContact: 'संपर्क साधा',
  admission: 'प्रवेशासाठी चौकशी करा',
  courses: 'अभ्यासक्रम पहा',
  aboutLabel: 'आमच्या पाठशाळेविषयी',
  aboutTitle: 'परंपरेतून ज्ञानाकडे',
  aboutText: 'वागीश वेदविज्ञान संस्था ही वेदाध्ययन, संस्कृतविद्या आणि पारंपारिक भारतीय ज्ञानपरंपरेच्या संवर्धनासाठी समर्पित आहे. आचार्यांच्या मार्गदर्शनाखाली विद्यार्थ्यांना वेदपाठ, स्वरशुद्धी, उच्चारशुद्धी आणि स्वाध्यायाची संधी उपलब्ध करून देणे हे आमचे उद्दिष्ट आहे.',
  studyLabel: 'आमचे अध्ययनक्षेत्र',
  studyTitle: 'वेद आणि शाखांचा परिचय',
  vedasIntroTitle: 'परंपरेतून ज्ञानाकडे – वागीश',
  vedasQualities: ['स्वरशुद्धी', 'एकाग्रता', 'शुद्ध उच्चारयुक्त', 'संस्कार'],
  studies: [
    { name: 'ऋग्वेद', desc: 'ऋग्वेद संहिता, पदक्रमपाठ तसेच श्रौत व स्मार्त विषयांचे अध्ययन.', topics: ['ऋग्वेद संहिता', 'पदपाठ','क्रमपाठ', 'श्रौत', 'स्मार्त विषयांचे अध्ययन'] },
    { name: 'यजुर्वेद – मैत्रायणी शाखा', desc: 'मैत्रायणी संहिता, पदपाठ, क्रमपाठ तसेच श्रौत व स्मार्त विषयांचे अध्ययन.', topics: ['मैत्रायणी संहिता', 'पदपाठ', 'क्रमपाठ', 'श्रौत व स्मार्त विषयांचे अध्ययन'] },
    { name: 'अथर्ववेद', desc: 'अथर्ववेद संहिता आणि श्रौत व स्मार्त प्रयोगांचे अध्ययन.', topics: ['संहिता', 'श्रौत व स्मार्त प्रयोगांचे अध्ययन'] }
  ],
  goalsLabel: 'आमची उद्दिष्टे ',
  goalsTitle: 'ज्ञानपरंपरेचे जतन',
  goals: ['वैदिक पाठपरंपरेचे जतन व संवर्धन.', 'विद्यार्थ्यांमध्ये शुद्ध उच्चार, शिस्त आणि स्वाध्यायाची आवड निर्माण करणे.', 'संस्कृत व पारंपारिक शास्त्रांच्या अध्ययनाला प्रोत्साहन देणे.', 'गुरु-शिष्य परंपरेने ज्ञान पुढील पिढीपर्यंत पोहोचवणे.'],
  learnMore: 'अधिक माहिती',
  admissionTitle: 'वेदाध्ययनासाठी संपर्क साधा',
  admissionText: 'प्रवेशपात्रता, अभ्यासक्रम, शुल्क आणि उपलब्ध सुविधांबाबत अधिक माहितीसाठी पाठशाळेशी संपर्क साधा.',
  contactTitle: 'संपर्क माहिती',
  contactText: 'प्रवेश, अभ्यासक्रम, वेदाध्ययन आणि संस्थेच्या विविध उपक्रमांबाबत अधिक माहितीसाठी आमच्याशी संपर्क साधा.',
  contactPerson: 'संपर्क व्यक्ती',
  phone: 'दूरध्वनी',
  address: 'संस्थेचा पत्ता',
  email: 'ई-मेल',
  addressValue: 'जैन मंदिराजवळ, कसबा भूम, महाराष्ट्र – ४१३५०४',
  emailValue: 'vvvs.2062024@gmail.com',
  contactPeople: 'गणेश वैद्य / अमृता वैद्य',
  footerText: 'वैदिक ज्ञान, संस्कृत विद्या आणि गुरु-शिष्य परंपरेच्या संवर्धनासाठी समर्पित.',
  footerLinks: 'महत्त्वाचे दुवे',
  allRights: 'सर्व हक्क राखीव.',
  formName: 'विद्यार्थ्याचे नाव',
  contactFormName: 'आपले नाव',
  contactFormPhone: 'दूरध्वनी क्रमांक',
  contactFormMessage: 'संदेश',
  formPhone: 'मोबाईल क्रमांक',
  formCourse: 'अभ्यासक्रम निवडा',
  formMessage: 'संदेश',
  send: 'चौकशी पाठवा',
  contactFormTitle: 'संपर्क साधा',
  contactFormIntro: 'संदेश पाठवण्यासाठी खालील माहिती भरा.',
  contactSend: 'संदेश पाठवा',
  contactFormSuccess: 'तुमचा संदेश यशस्वीरीत्या पाठवला आहे. आम्ही लवकरच संपर्क करू.',
  admissionFormSuccess: 'तुमची प्रवेश चौकशी यशस्वीरीत्या पाठवली आहे. आम्ही लवकरच संपर्क करू.',
  formNote: 'ही चौकशी FormSubmit सेवेद्वारे संस्थेच्या ई-मेलवर पाठवली जाईल.',
  pageAbout: 'आमच्याविषयी',
  pageAboutText: 'संस्थेची स्थापना, इतिहास, उद्दिष्टे आणि वैदिक ज्ञानपरंपरेच्या जतनासाठी केलेल्या कार्याची माहिती.',
  history: [
    {
      title: 'स्थापनेची पार्श्वभूमी',
      text: 'वेदविद्येचा पवित्र वारसा जतन करणे, त्याचे संवर्धन करणे आणि भावी पिढीपर्यंत वेदज्ञान पोहोचविणे या उदात्त हेतूने आपल्या पाठशाळेची स्थापना इ. स. २०२४ मध्ये झाली.'
    },
    {
      title: 'संस्थापक व मार्गदर्शक',
      text: 'या पाठशाळेच्या स्थापनेमागे आहिताग्नी गवामयनसंवत्सर सत्रयाजी श्री नारायण गोविंद काळे (नाना काळे), आहिताग्नी श्री वेदमूर्ती विजय नारायण मणेरीकर आणि षट्शाखाध्यायी वेदमूर्ती श्री G. परमेश्वर दीक्षित या पूजनीय गुरुजनांची प्रेरणा व मार्गदर्शन लाभले आहे.'
    },
    {
      title: 'संस्थेचे कार्य',
      text: 'वागीश वेद विज्ञान संस्था या पाठशाळेत गुरुकुल पद्धतीने वेदाध्ययन केले जाते. विद्यार्थ्यांना वेदांच्या पारंपारिक अध्ययनासोबतच संस्कार, शिस्त, स्वावलंबन आणि भारतीय संस्कृतीचे ज्ञान दिले जाते. संस्थेचे अध्यक्ष वेदमूर्ती श्री गणेश सुरेश वैद्य (सचिन वैद्य) यांच्या मार्गदर्शनाखाली पाठशाळेचे कार्य अविरतपणे सुरू आहे. वेदविद्येची परंपरा अखंडितपणे पुढे सुरू ठेवणे व संस्कारक्षम वैदिक विद्यार्थी घडविणे हेच पाठशाळेचे प्रमुख ध्येय आहे.'
    }
  ],
  historyTitle: 'संस्थेचा इतिहास',
  pageVedasText: 'वेदशाखा आणि त्यांच्या अध्ययनपरंपरेची माहिती.',
  pageCurriculum: 'अभ्यासक्रम',
  pageCurriculumText: 'वेदशास्त्र आणि ज्योतिषशास्त्रातील विविध अध्ययनविषयांची माहिती.',
  curriculum: [
    { name: 'वेदशास्त्र', desc: 'वेदसंहिता, वेदपाठ, स्वरशुद्धी आणि वैदिक मंत्रांच्या अर्थाचा अभ्यास.', topics: [
      { name: 'वेदपाठ', desc: 'संहितापाठ आणि संबंधित पारंपारिक पाठपद्धती.' },
      { name: 'स्वर व उच्चार', desc: 'आचार्यांच्या मार्गदर्शनाखाली श्रवण व अभ्यास.' },
      { name: 'संस्कृत', desc: 'देवनागरी वाचन, शब्दार्थ आणि आवश्यक व्याकरण.' },
      { name: 'शास्त्राध्ययन', desc: 'संस्थेत उपलब्ध असलेले संबंधित ग्रंथ व विषय.' },
      { name: 'मूल्यमापन', desc: 'पाठांतर, मौखिक परीक्षा आणि प्रगतीचा आढावा.' }
    ] },
    { name: 'ज्योतिषशास्त्र', desc: 'वेदांग ज्योतिषाची मूलतत्त्वे, कालगणना, नक्षत्रे आणि पंचांगाचा परिचय.', topics: [
      { name: 'ज्योतिष प्रबोध', desc: 'ग्रह, राशी, नक्षत्र आणि पंचांग यांसारख्या ज्योतिषशास्त्रातील मूलभूत संकल्पनांचा परिचय.' },
      { name: 'ज्योतिष प्राज्ञ', desc: 'जन्मकुंडली, भाव आणि ग्रहस्थिती यांचा अभ्यास व प्राथमिक फलितविचार.' },
      { name: 'ज्योतिष विशारद', desc: 'दशा, गोचर आणि कुंडलीतील योगांचा सखोल अभ्यास व फलितविचार.' }
    ] }
  ],
  pageAdmissions: 'प्रवेश',
  admissionSteps: [
    { title: 'प्रवेश चौकशी अर्ज भरा.', description: 'विद्यार्थ्याची प्राथमिक माहिती भरून प्रवेशासाठी चौकशी नोंदवा.' },
    { title: 'पाठशाळेशी संपर्क साधा.', description: 'प्रवेशासंबंधी अधिक माहिती व मार्गदर्शन मिळवा.' },
    { title: 'आचार्य किंवा व्यवस्थापनाशी चर्चा करा.', description: 'अभ्यासक्रम, अध्ययनपद्धती आणि प्रवेशासंबंधी माहिती जाणून घ्या.' },
    { title: 'आवश्यक कागदपत्रे व पात्रता तपासा.', description: 'प्रवेशासाठी आवश्यक कागदपत्रे आणि पात्रतेची माहिती निश्चित करा.' }
  ],
  pageActivities: 'छायाचित्रे',
  activityText: 'संस्थेतील वेदाध्ययन, वैदिक उपक्रम, धार्मिक कार्यक्रम आणि विद्यार्थ्यांच्या विविध गतिविधींची छायाचित्रे.',
  pageDonations: 'देणगी व सहकार्य',
  donationText: 'अन्नदान, ग्रंथदान, विद्यार्थी साहाय्य आणि पायाभूत सुविधांच्या विकासासाठी आपण सहकार्य करू शकता.',
  pageAcharyas: 'विद्यार्थी जीवन',
  acharyaText: 'गुरुकुलातील विद्यार्थ्यांच्या दैनंदिन दिनचर्येत संध्या वंदन, जप, अग्निकार्य आणि वेदाध्ययन यांचा समावेश असतो.',
  acharyaHeroText: 'गुरुकुलातील विद्यार्थ्यांच्या दैनंदिन दिनचर्येत संध्याकाळचे प्रार्थन, जप, अग्निकार्य आणि वेदाध्ययन यांचा समावेश असतो.',
  viewDetails: 'अधिक माहिती',
  courseOptions: ['ऋग्वेद', 'मैत्रायणी शाखा', 'यजुर्वेद', 'सामवेद', 'अथर्ववेद', 'ज्योतिषशास्त्र', 'संस्कृत अध्ययन', 'इतर चौकशी'],
  selectCourse: 'अभ्यासक्रम निवडा',
  galleryNote: 'वेदपारायण, वार्षिक परीक्षा, संस्कृत संभाषण, ग्रंथपूजन, व्याख्याने आणि शैक्षणिक शिबिरे अशा विविध कार्यक्रमांची माहिती व वृत्त येथे प्रसिद्ध केले जाईल.',
  ui: {
    home: 'मुख्यपृष्ठ',
    brandName: 'वागीश वेदविज्ञान संस्था',
    brandAlt: 'वागीश वेद विज्ञान संस्था',
    menuOpen: 'मेनू उघडा',
    menuClose: 'मेनू बंद करा',
    donationButton: 'देणगी द्या',
    languageEnglish: 'English',
    languageMarathi: 'मराठी',
    heroNote: 'श्रुतीपरंपरेचा आदर · ज्ञानाचा अखंड प्रवाह',
    heroBottom: 'परंपरा • साधना • ज्ञान',
    introImageAlt: 'आचार्यांच्या मार्गदर्शनाखाली वेदाध्ययन करणारे विद्यार्थी',
    introCaption: 'ज्ञानपरंपरेचा वारसा',
    introQuote: 'विद्या ही केवळ अभ्यास नसून ती जीवनाला दिशा देणारी साधना आहे.',
    studySubtitle: 'प्रत्येक शाखेची वैशिष्ट्ये जाणून घ्या.',
    availabilityNote: '* प्रत्येक वेदशाखेतील अध्ययनपद्धती, उपलब्ध पाठ्यसाहित्य आणि अभ्यासक्रमासंबंधी अधिक माहितीसाठी कृपया संस्थेशी संपर्क साधावा.',
    templeAlt: 'भारतीय मंदिर स्थापत्य',
    admissionEyebrow: 'प्रवेश चौकशी',
    footerDonations: 'देणगी व सहकार्य',
    footerMotto: '॥ स्वाध्यायान्मा प्रमदः ॥',
    mapLink: 'नकाशावर पहा ↗',
    footerCopyright: 'सर्व हक्क राखीव.',
    footerTagline: 'श्रद्धा · संस्कृती · अध्यापन',
    floatingContact: 'संपर्क',
    pageHomeTitle: 'मुख्यपृष्ठ',
    aboutYear: 'स्थापना – २०२४',
    aboutImageAlt: 'चार वेदांचे ग्रंथ',
    aboutImageCaption: 'गुरुकुल पद्धतीने वेदाध्ययन',
    aboutGoalsTitle: 'ध्येय व उद्दिष्टे',
    instituteInfoLabel: 'संस्थेची माहिती',
    instituteInfoTitle: 'संस्थेची वैशिष्ट्ये',
    instituteInfoIntro: 'संस्थेत प्रामुख्याने वेद, ज्योतिष आणि योगाचा अभ्यास घेतला जातो.',
    instituteInfoFacts: [
      'विद्यार्थ्यांना वेदपाठशाळेत वेदाध्ययनासह शालेय शिक्षणही दिले जाते.',
      'ऋग्वेद, यजुर्वेदाची मैत्रायणी शाखा, सामवेद आणि अथर्ववेद या वैदिक परंपरांतील महत्त्वपूर्ण अध्ययनशाखा आहेत. यजुर्वेदाची मैत्रायणी संहिता ही प्राचीन व दुर्मिळ वैदिक परंपरेचा अनमोल ठेवा आहे. या वैदिक शाखांचे जतन, संवर्धन आणि अध्ययन पुढील पिढीपर्यंत पोहोचविण्याचे कार्य आपली पाठशाळा करीत आहे.'
    ],
    vedasTradition: 'अध्ययनपरंपरा',
    vedasTopicsTitle: 'अध्ययन विषय',
    vedasStudyImageAlts: ['ऋग्वेद संहितेचा ग्रंथ', 'मैत्रायणी संहितेचा ग्रंथ', 'अथर्ववेद संहितेचा ग्रंथ'],
    vedasStudyDescriptions: [
      'ऋग्वेद हा प्राचीन वैदिक ज्ञानपरंपरेचा महत्त्वपूर्ण स्रोत आहे. यामध्ये विविध देवतांची स्तुती करणाऱ्या ऋचा आणि सूक्तांचा समावेश आहे. ऋग्वेद संहिता, पदपाठ आणि क्रमपाठ यांचे अध्ययन केले जाते.',
      'मैत्रायणी शाखा ही कृष्ण यजुर्वेदाची एक प्राचीन शाखा आहे. यामध्ये यज्ञविधी, मंत्र आणि वैदिक कर्मकांडांचे ज्ञान समाविष्ट आहे. मैत्रायणी संहिता, पदपाठ आणि क्रमपाठ यांचे अध्ययन केले जाते.',
      'अथर्ववेद हा चार वेदांपैकी एक महत्त्वपूर्ण वेद आहे. यामध्ये जीवन, आरोग्य, शांती, प्रार्थना आणि विविध वैदिक विषयांचा समावेश आहे. अथर्ववेद संहिता आणि त्यातील वैदिक मंत्रांचे अध्ययन केले जाते.'
    ],
    vedasMethodTitle: 'अध्ययनाची पारंपरिक पद्धती',
    vedasMethodText: 'वैदिक ज्ञानाचे अध्ययन पारंपरिक पाठपरंपरेनुसार केले जाते. आचार्यांच्या मार्गदर्शनाखाली मंत्रांचे शुद्ध उच्चार, स्वर, पाठांतर आणि नियमित स्वाध्याय यांना महत्त्व दिले जाते.',
    vedasMethods: [
      { title: 'संहितापाठ', description: 'वैदिक मंत्रांचे अध्ययन' },
      { title: 'स्वर व उच्चार', description: 'शुद्ध उच्चारांचा सराव' },
      { title: 'पदपाठ व क्रमपाठ', description: 'पारंपरिक पाठपद्धतींचा अभ्यास' },
      { title: 'स्वाध्याय', description: 'नियमित अध्ययन व अभ्यास' }
    ],
    curriculumFeaturesTitle: 'अध्ययनाची वैशिष्ट्ये',
    curriculumFeatures: [
      'आचार्यांच्या मार्गदर्शनाखाली अध्ययन.',
      'नियमित स्वाध्याय आणि पाठांतर.',
      'शुद्ध उच्चार व स्वरांचा सराव.',
      'मौखिक परीक्षा आणि अध्ययनाचे मूल्यमापन.'
    ],
    curriculumNote: 'अभ्यासक्रमाचा कालावधी, शुल्क, परीक्षा व प्रमाणपत्रासंबंधी सविस्तर माहितीसाठी संस्थेशी संपर्क साधावा.',
    admissionStepsEyebrow: 'प्रवेशाचे टप्पे',
    admissionStepsTitle: 'प्रवेश कसा घ्यावा?',
    admissionNote: 'वयोमर्यादा, शुल्क, शिष्यवृत्ती आणि निवासव्यवस्थेबाबत अधिक माहितीसाठी कृपया संस्थेशी संपर्क साधावा.',
    studentLifeTitle: 'शिष्यांची दिनचर्या',
    studentLifeActivities: [
      { name: 'अर्घ्य प्रदान', desc: 'मंत्रोच्चारासह सूर्यास अर्घ्य अर्पण केले जाते.', alt: 'शिष्य अर्घ्य अर्पण करताना' },
      { name: 'प्रात: संध्या वंदन, जप', desc: 'दिवसाची सुरुवात प्रातःकाळच्या संध्या वंदनाने होते.', alt: 'प्रात: संध्या वंदन, जप करताना विद्यार्थी' },
      { name: 'अग्निकार्य', desc: 'वैदिक परंपरेनुसार अग्निकार्य आचार्यांच्या मार्गदर्शनाखाली केले जाते.', alt: 'अग्निकार्य करताना शिष्य' },
      { name: 'वेदाध्ययन', desc: 'गुरुजींच्या मार्गदर्शनाखाली वेदाध्ययन केले जाते.', alt: 'आचार्यांच्या मार्गदर्शनाखाली वेदाध्ययन करणारे विद्यार्थी' }
    ],
    gurukulRoutineTitle: 'गुरुकुलातील दिनचर्या',
    gurukulRoutineText: 'गुरुकुलातील विद्यार्थ्यांचे जीवन हे शिस्त, स्वाध्याय, साधना आणि अध्ययन यांवर आधारित असते. दैनंदिन उपक्रमांमधून विद्यार्थ्यांमध्ये नियमितता, एकाग्रता आणि वैदिक संस्कारांची जाणीव विकसित करण्याचा प्रयत्न केला जातो.',
    galleryIntro: 'वागीश वेदविज्ञान संस्थेतील वेदाध्ययन, विद्यार्थ्यांचे दैनंदिन जीवन, धार्मिक कार्यक्रम आणि विविध शैक्षणिक उपक्रमांच्या आठवणींचा हा छायाचित्र संग्रह.',
    galleryItems: [
      { caption: 'विद्यार्थी उपक्रम', alt: 'विद्यार्थी एकत्रित उपक्रमात सहभागी' },
      { caption: 'वेदाध्ययन', alt: 'आचार्यांच्या मार्गदर्शनाखाली वेदाध्ययन करणारे विद्यार्थी' },
      { caption: 'मृत्तिका निर्मिती', alt: 'विद्यार्थ्यांनी मातीपासून तयार केलेली प्रतिकृती' },
      { caption: 'संस्थेतील कार्यक्रम', alt: 'संस्थेतील कार्यक्रमात सहभागी महिला' },
      { caption: 'संस्थेतील कार्यक्रम', alt: 'संस्थेच्या कार्यक्रमातील समूहछायाचित्र' },
      { caption: 'अग्निकार्य', alt: 'अग्निकार्य करताना विद्यार्थी' },
      { caption: 'प्रार्थना', alt: 'प्रार्थना करताना विद्यार्थी' }
    ],
    donationEyebrow: 'आमच्या शैक्षणिक कार्यासाठी',
    donationHeading: 'संस्थेच्या शैक्षणिक कार्यासाठी आणि विद्यार्थ्यांच्या अध्ययनासाठी आपण आर्थिक स्वरूपात योगदान देऊ शकता.',
    donationIntro: 'आपले आर्थिक सहकार्य वेदाध्ययन, विद्यार्थ्यांच्या शैक्षणिक गरजा आणि संस्थेच्या विविध उपक्रमांना बळ देण्यास मदत करते.',
    donationCategories: [
      { name: 'अन्नदान', desc: 'विद्यार्थ्यांच्या दैनंदिन भोजनव्यवस्थेसाठी आपले आर्थिक सहकार्य मोलाचे ठरते.' },
      { name: 'ग्रंथदान', desc: 'वेद, संस्कृत, पारंपरिक शास्त्रे आणि शैक्षणिक संदर्भग्रंथांच्या उपलब्धतेसाठी आर्थिक सहकार्य.' },
      { name: 'विद्यार्थी सहाय्य', desc: 'विद्यार्थ्यांच्या शैक्षणिक गरजा, अध्ययन साहित्य आणि शिक्षणाशी संबंधित खर्चासाठी सहकार्य.' },
      { name: 'पायाभूत सुविधा', desc: 'अध्ययनासाठी आवश्यक वर्गखोल्या, शैक्षणिक साधने आणि संस्थेच्या पायाभूत सुविधांच्या विकासासाठी सहकार्य.' }
    ],
    donationCalloutEyebrow: 'देणगीद्वारे आमच्या पाठशाळेला सहकार्य करा',
    donationCalloutTitle: 'वैदिक शिक्षणाचे जतन आणि प्रसार करण्यासाठी सहकार्य करा',
    donationCalloutParagraphs: [
      'आपले आर्थिक सहकार्य वागीश वेदविज्ञान संस्थेला पारंपरिक वैदिक शिक्षणासाठी आणि विद्यार्थ्यांना उत्तम अध्ययन वातावरण उपलब्ध करून देण्यासाठी मदत करते.',
      'पाठशाळेचे शैक्षणिक उपक्रम, विद्यार्थ्यांचे अध्ययन साहित्य, पायाभूत सुविधा आणि वैदिक ज्ञानाचे जतन यांसाठी देणगीचे स्वागत आहे.',
      'आपली प्रत्येक देणगी, लहान असो वा मोठी, संस्थेचे शैक्षणिक कार्य पुढे नेण्यासाठी मोलाची ठरते.',
      'देणगी देण्यासाठी किंवा पाठशाळेला सहकार्य करण्याविषयी अधिक माहिती जाणून घेण्यासाठी कृपया आमच्याशी संपर्क साधा.'
    ],
    donationContactButton: 'संपर्क साधा',
    taxBenefits: 'करसवलतीची माहिती',
    taxHeading: 'विश्वासाने देणगी द्या',
    taxDescription: 'वागीश वेदविज्ञान संस्थेकडे CSRA आणि ATG प्रमाणपत्रे आहेत. देणगीवर आयकर कायद्याच्या कलम ८०G अंतर्गत करसवलत मिळू शकते.',
    taxNote: 'देणगी देण्यापूर्वी करसवलतीची पात्रता आणि आवश्यक कागदपत्रांसाठी संस्थेशी संपर्क साधावा.',
    getInTouch: 'संपर्क साधा',
    donationContactTitle: 'देणगीसाठी संपर्क तपशील',
    writeToUs: 'आम्हाला लिहा',
    contactNames: ['गणेश वैद्य', 'अमृता वैद्य'],
    emailLabel: 'ई-मेल',
    contactUsTitle: 'संपर्क साधा',
    contactMapLink: 'गूगल नकाशावर संस्थेचे ठिकाण पहा',
    contactMapTitle: '१८ अंश २७ मिनिटे ३५.५ सेकंद उत्तर आणि ७५ अंश ३९ मिनिटे ९.४ सेकंद पूर्व येथे संस्थेचे ठिकाण दर्शविणारा नकाशा',
    admissionFormTitle: 'प्रवेश चौकशी अर्ज',
    admissionFormIntro: 'खालील माहिती भरा',
    admissionFormName: 'पूर्ण नाव लिहा',
    admissionFormMessage: 'तुमचा संदेश (ऐच्छिक)',
    formSubmitError: 'चौकशी पाठवता आली नाही. कृपया पुन्हा प्रयत्न करा किंवा +91 9420028961 या क्रमांकावर संपर्क साधा.',
    formSubmitSending: 'पाठवत आहे…',
    formThankYou: 'धन्यवाद!',
    contactFormPlaceholderName: 'आपले नाव लिहा',
    contactFormPlaceholderMessage: 'आपला संदेश लिहा'
  }
} as const

type Localized<T> = T extends string
  ? string
  : T extends readonly (infer Item)[]
    ? readonly Localized<Item>[]
    : T extends object
      ? { [Key in keyof T]: Localized<T[Key]> }
      : T

const englishText: Localized<typeof siteText> = {
  ...siteText,
  nav: ['Home', 'About Us', 'Vedas & Shakhas', 'Curriculum', 'Student Life', 'Gallery', 'Donations & Support', 'Admissions', 'Contact'],
  institute: 'Vagish Ved Vidnyan Organisation',
  pageHome: 'Home',
  pageVedas: 'The Vedas',
  pageContact: 'Contact',
  eyebrow: 'Vedic knowledge · Sanskrit learning · Guru–disciple tradition',
  blessing: '॥ Shri Gurubhyo Namah ॥',
  heroTitle: 'Vagish Ved Vidnyan Organisation',
  heroText: 'An organisation dedicated to preserving and sharing the Vedic knowledge tradition through Vedic study. Students learn the Vedas, Sanskrit, Jyotish, and Yoga.',
  heroAbout: 'Discover the Organisation',
  heroContact: 'Contact Us',
  admission: 'Enquire About Admission',
  courses: 'Explore Courses',
  aboutLabel: 'About our pathshala',
  aboutTitle: 'From Tradition to Knowledge',
  aboutText: 'Vagish Ved Vidnyan Organisation is dedicated to the preservation and promotion of Vedic studies, Sanskrit learning, and traditional Indian knowledge systems. Under the guidance of our Acharyas (Vedic teachers), we aim to provide students with opportunities to learn Vedic recitation, develop clear pronunciation, master correct intonation, and cultivate the habit of self-study (Swadhyaya).',
  studyLabel: 'What we study',
  studyTitle: 'An introduction to the Vedas and their branches',
  vedasIntroTitle: 'FROM TRADITION TO KNOWLEDGE – VAGISH',
  vedasQualities: ['Self-discipline', 'Concentration', 'Correct Pronunciation', 'Moral and Cultural Values (Sanskar)'],
  studies: [
    { name: 'RIGVEDA', desc: 'Students study the Rigveda Samhita, Padapatha, and Kramapatha.', topics: ['Rigveda Samhita', 'Padapatha (Word-by-Word Recitation)', 'Kramapatha (Sequential Recitation)', 'Shrauta (Vedic Ritual Studies)', 'Study of Smarta Subjects (Traditional Religious and Ritual Studies)'] },
    { name: 'YAJURVEDA – MAITRAYANI SHAKHA', desc: 'Students study the Maitrayani Samhita, Padapatha, and Kramapatha.', topics: ['Maitrayani Samhita', 'Padapatha (Word-by-Word Recitation)', 'Kramapatha (Sequential Recitation)', 'Study of Shrauta and Smarta Subjects (Vedic Rituals and Traditional Religious Practices)'] },
    { name: 'ATHARVAVEDA', desc: 'Students study the Atharvaveda Samhita and its Vedic mantras.', topics: ['Samhita', 'Study of Shrauta and Smarta Practices (Vedic Rituals and Traditional Religious Practices)'] }
  ],
  goalsLabel: 'Vision and Objectives',
  goalsTitle: 'Preservation of Vedic Knowledge and Traditions',
  goals: [
    'Preservation and promotion of the traditional Vedic education system.',
    'Developing correct pronunciation, discipline, and a passion for self-study among students.',
    'Encouraging the study of Sanskrit and traditional scriptures.',
    'Passing on knowledge to future generations through the Guru-Shishya (Teacher-Disciple) tradition.'
  ],
  learnMore: 'Learn More',
  admissionTitle: 'Get in touch to learn about Vedic study',
  admissionText: 'Contact the pathshala for information about admission, curriculum, and available facilities.',
  contactTitle: 'Contact Information',
  contactText: 'Contact us to learn more about admissions, courses, Vedic study, and activities at the organisation.',
  contactPerson: 'Contact person',
  phone: 'Phone',
  address: 'Organisation address',
  email: 'Email',
  addressValue: 'Near Jain Temple, Kasba Bhoom, Maharashtra – 413504',
  emailValue: 'vvvs.2062024@gmail.com',
  contactPeople: 'Ganesh Vaidya / Amruta Vaidya',
  footerText: 'Dedicated to Vedic knowledge, Sanskrit learning, and the guru–disciple tradition.',
  footerLinks: 'Quick Links',
  allRights: 'All rights reserved.',
  formName: 'Student name',
  contactFormName: 'Your Name',
  contactFormPhone: 'Phone Number',
  contactFormMessage: 'Message',
  formPhone: 'Mobile number',
  formCourse: 'Select a course',
  formMessage: 'Message',
  send: 'Submit Enquiry',
  contactFormTitle: 'Contact Us',
  contactFormIntro: 'Fill in the details below to send us a message.',
  contactSend: 'Send Message',
  contactFormSuccess: 'Your message has been sent successfully. We will be in touch soon.',
  admissionFormSuccess: 'Your admission enquiry has been sent successfully. We will be in touch soon.',
  formNote: 'This enquiry will be sent to the organisation by email through FormSubmit.',
  pageAbout: 'About Us',
  pageAboutText: 'Learn about the organisation’s history, mission, and work to preserve the Vedic knowledge tradition.',
  history: [
    { title: 'Background of Establishment', text: 'With the noble vision of preserving the sacred heritage of Vedic knowledge, promoting its development, and passing it on to future generations, our Gurukul was established in 2024.' },
    { title: 'Founder and Guiding Mentors', text: 'The establishment of this Gurukul was inspired and guided by the blessings, motivation, and valuable guidance of our revered Gurus: His Holiness Shri Narayan Govind Kale (Nana Kale), Ahitagni Shri Vedamurti Vijay Narayan Manerikar, and Ahitagni Shri Vedamurti G. Parameshwar Dixit, Ghatashakhadhyayi.' },
    { title: 'Activities of the Organisation', text: 'Vagish Ved Vidnyan Organisation conducts Vedic studies through the traditional Gurukul system. Along with the traditional study of the Vedas, students are imparted values, discipline, self-reliance, and knowledge of Indian culture. Under the guidance of the organisation’s president, Vedamurti Shri Ganesh Suresh Vaidya (Sachin Vaidya), the activities of the Gurukul are progressing continuously. The primary objective of the organisation is to preserve and carry forward the Vedic tradition while nurturing Vedic students who are rooted in traditional values and cultural heritage.' }
  ],
  historyTitle: 'History of the Organisation',
  pageVedasText: 'Information about Vedic Branches and Their Traditional Methods of Study',
  pageCurriculum: 'Curriculum',
  pageCurriculumText: 'Information about various subjects of study in Vedic Studies and Jyotish Shastra (Vedic Astrology).',
  curriculum: [
    { name: 'VEDIC STUDIES (VEDASHASTRA)', desc: 'Study of the Vedic Samhitas, Vedic recitation, correct pronunciation, and the meaning of Vedic mantras.', topics: [
      { name: 'Veda Patha (Vedic Recitation)', desc: 'Samhita Patha and related traditional methods of Vedic recitation.' },
      { name: 'Swar and Pronunciation', desc: 'Listening, learning, and practice under the guidance of Acharyas (Vedic teachers).' },
      { name: 'Sanskrit', desc: 'Devanagari reading, word meanings, and essential Sanskrit grammar.' },
      { name: 'Study of Traditional Scriptures (Shastradhyayan)', desc: 'Study of relevant texts and subjects available at the organisation.' },
      { name: 'Assessment (Mulyamapan)', desc: 'Revision of recitation, oral examinations, and evaluation of student progress.' }
    ] },
    { name: 'JYOTISH SHASTRA (VEDIC ASTROLOGY)', desc: 'An introduction to the fundamentals of Vedanga Jyotisha, time calculation, Nakshatras, and the Panchanga.', topics: [
      { name: 'Jyotish Prabodh (Introduction to Astrology)', desc: 'Introduction to the fundamental concepts of Jyotish Shastra, including Grahas (planets), Rashis (zodiac signs), Nakshatras (lunar constellations), and Panchanga.' },
      { name: 'Jyotish Prajna (Elementary Astrology)', desc: 'Study of Janma Kundali (birth chart), Bhavas (houses), and Graha Sthiti (planetary positions), along with basic predictive astrology.' },
      { name: 'Jyotish Visharad (Advanced Astrology)', desc: 'In-depth study of Dashas, Gochar (planetary transits), and Yogas in the birth chart, along with predictive astrology.' }
    ] }
  ],
  pageAdmissions: 'Admissions',
  admissionSteps: [
    { title: 'Submit an admission enquiry', description: 'Share the student’s basic information to register an admission enquiry.' },
    { title: 'Contact the pathshala', description: 'Get further information and guidance about admission.' },
    { title: 'Speak with an acharya or the administration', description: 'Learn about the curriculum, study methods, and admission process.' },
    { title: 'Check the documents and eligibility', description: 'Confirm the documents and eligibility requirements for admission.' }
  ],
  pageActivities: 'Gallery',
  activityText: 'Photographs of Vedic study, traditional observances, organisation events, and student activities.',
  pageDonations: 'Donations & Support',
  donationText: 'Your contribution can support student meals, books, educational needs, and the development of organisation facilities.',
  pageAcharyas: 'Student Life',
  acharyaText: 'The daily routine of students in the Gurukul includes Sandhya Vandan (daily prayers), Japa (chanting), Agnihotra (Vedic fire rituals), and Vedic studies.',
  acharyaHeroText: 'The daily routine of students in Gurukuls includes evening prayers, chanting, agnikaraya , and Vedic study.',
  viewDetails: 'Learn More',
  courseOptions: ['Rigveda', 'Maitrayani Shakha', 'Yajurveda', 'Samaveda', 'Atharvaveda', 'Jyotish', 'Sanskrit Studies', 'Other enquiry'],
  selectCourse: 'Select a course',
  galleryNote: 'Updates and information about Veda recitations, annual examinations, Sanskrit conversation, book worship, lectures, and educational camps will be shared here.',
  ui: {
    ...siteText.ui,
    home: 'Home',
    brandName: 'Vagish Ved Vidnyan Organisation',
    brandAlt: 'Vagish Ved Vidnyan Organisation',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    donationButton: 'Donate',
    languageEnglish: 'English',
    languageMarathi: 'मराठी',
    heroNote: 'Rooted in the Vedic tradition · A continuous stream of knowledge',
    heroBottom: 'Tradition • Practice • Knowledge',
    introImageAlt: 'Students studying the Vedas under the guidance of an acharya',
    introCaption: 'A legacy of knowledge',
    introQuote: 'Learning is not only the pursuit of knowledge; it is a practice that guides life.',
    studySubtitle: 'Discover the distinctive features of each branch.',
    availabilityNote: '* Please contact the organisation for details about the study methods, available learning materials, and curriculum for each Vedic branch.',
    templeAlt: 'Traditional Indian temple architecture',
    admissionEyebrow: 'Admission enquiry',
    footerDonations: 'Donations & Support',
    footerMotto: '॥ Swādhyāyān Mā Pramadaḥ ॥',
    mapLink: 'View on map ↗',
    footerCopyright: 'All rights reserved.',
    footerTagline: 'Faith · Culture · Learning',
    floatingContact: 'Contact',
    pageHomeTitle: 'Home',
    aboutYear: 'Established – 2024',
    aboutImageAlt: 'Books of the four Vedas',
    aboutImageCaption: 'Vedic study in the gurukul tradition',
    aboutGoalsTitle: 'Our Mission and Goals',
    instituteInfoLabel: 'UNIQUE FEATURES OF THE Organisation',
    instituteInfoTitle: 'Key Features',
    instituteInfoIntro: 'This organisation primarily focuses on the study of the Vedas, Astrology (Jyotish), and Yoga.',
    instituteInfoFacts: [
      'Students receive formal academic education along with Vedic studies through the traditional Gurukul system.',
      'The Rigveda, Yajurveda\'s Maitrayani Shakha, Samaveda, and Atharvaveda are important branches of the Vedic tradition. The Maitrayani Samhita of the Yajurveda is a priceless treasure of ancient and rare Vedic heritage. Our Gurukul is committed to preserving, promoting, and studying these Vedic branches and passing this valuable knowledge on to future generations.'
    ],
    vedasTradition: 'Our Core Values',
    vedasTopicsTitle: 'Subjects of Study',
    vedasStudyImageAlts: ['A copy of the Rigveda Samhita', 'A copy of the Maitrayani Samhita', 'A copy of the Atharvaveda Samhita'],
    vedasStudyDescriptions: [
      'The Rigveda is one of the most important sources of ancient Vedic knowledge and tradition. It contains hymns and Suktas dedicated to various deities.',
      'The Maitrayani Shakha is an ancient branch of the Krishna Yajurveda. It contains knowledge of Yajna rituals, Vedic mantras, and traditional Vedic practices.',
      'The Atharvaveda is one of the four important Vedas. It encompasses knowledge related to life, health, peace, prayers, and various Vedic subjects.'
    ],
    vedasMethodTitle: 'TRADITIONAL METHOD OF VEDIC STUDY',
    vedasMethodText: 'Vedic knowledge is taught according to the traditional system of Vedic recitation. Under the guidance of Acharyas (Vedic teachers), special importance is given to the correct pronunciation of mantras, intonation (Swar), recitation (Pathantara), and regular self-study (Swadhyaya).',
    vedasMethods: [
      { title: 'Samhita Patha', description: 'Study and recitation of Vedic mantras.' },
      { title: 'Swar and Pronunciation', description: 'Practice of correct Vedic intonation and pronunciation.' },
      { title: 'Padapatha and Kramapatha', description: 'Study of traditional Vedic recitation methods.' },
      { title: 'Swadhyaya (Self-Study)', description: 'Regular study, revision, and practice.' }
    ],
    curriculumFeaturesTitle: 'FEATURES OF THE STUDY PROGRAMME',
    curriculumFeatures: [
      'Learning under the guidance of experienced Acharyas (Vedic teachers).',
      'Regular self-study (Swadhyaya) and revision of lessons.',
      'Practice of correct pronunciation and Vedic intonation (Swar).',
      'Oral examinations and assessment of academic progress.'
    ],
    curriculumNote: 'For detailed information regarding the course duration, examinations, and certification, please contact the organisation.',
    admissionStepsEyebrow: 'Admission process',
    admissionStepsTitle: 'How to apply',
    admissionNote: 'Please contact the organisation for details about age requirements, scholarships, and accommodation.',
    studentLifeTitle: 'Daily Routine of Students',
    studentLifeActivities: [
      { name: 'Offering Arghya (अर्घ्य प्रदान)', desc: 'Water is offered to the Sun (Surya) while chanting sacred Vedic mantras.', alt: 'Students offering arghya to the Sun' },
      { name: 'Morning Sandhya Vandan and Japa (प्रातः संध्या वंदन, जप)', desc: 'The day begins with the traditional morning Sandhya Vandan (prayers and rituals) and chanting of sacred mantras.', alt: 'Students performing morning Sandhya Vandan and japa' },
      { name: 'Agnikarya (अग्निकार्य)', desc: 'Sacred fire rituals are performed according to Vedic traditions under the guidance of the Acharya (teacher).', alt: 'Students performing sacred fire rituals under an Acharya’s guidance' },
      { name: 'Vedic Studies (वेदाध्ययन)', desc: 'Students study and recite the Vedas under the guidance of their Guru (teacher).', alt: 'Students studying and reciting the Vedas under their Guru’s guidance' }
    ],
    gurukulRoutineTitle: 'Daily life at the gurukul',
    gurukulRoutineText: 'Life at the gurukul is shaped by discipline, self-study, practice, and learning. Daily activities help students develop regularity, concentration, and an understanding of Vedic values.',
    galleryIntro: 'A collection of moments from Vedic study, student life, traditional observances, and educational activities at Vagish Ved Vidnyan Organisation.',
    galleryItems: [
      { caption: 'Student activities', alt: 'Students taking part in a group activity' },
      { caption: 'Vedic study', alt: 'Students studying the Vedas under the guidance of an acharya' },
      { caption: 'Clay modelling', alt: 'A model made by students from clay' },
      { caption: 'Organisation event', alt: 'Women attending an organisation event' },
      { caption: 'Organisation event', alt: 'A group photograph at an organisation event' },
      { caption: 'Agnikarya', alt: 'Students performing Agnikarya' },
      { caption: 'Prayer', alt: 'Students offering a prayer' }
    ],
    donationEyebrow: 'Support our educational work',
    donationHeading: 'You can contribute financially to the organisation’s educational work and the learning of its students.',
    donationIntro: 'Your support helps strengthen Vedic study, meet students’ educational needs, and sustain the organisation’s activities.',
    donationCategories: [
      { name: 'Food donation', desc: 'Your financial support helps provide daily meals for students.' },
      { name: 'Book donation', desc: 'Support access to Vedic, Sanskrit, traditional studies, and educational reference books.' },
      { name: 'Student assistance', desc: 'Help meet students’ educational needs, learning materials, and study-related expenses.' },
      { name: 'Infrastructure', desc: 'Support classrooms, educational resources, and the development of organisation facilities.' }
    ],
    donationCalloutEyebrow: 'Support our school through donations',
    donationCalloutTitle: 'Help us preserve and promote Vedic education',
    donationCalloutParagraphs: [
      'Your generous financial contribution helps Vagish Ved Vidnyan Organisation support traditional Vedic education and provide a better learning environment for students.',
      'We welcome donations to support our educational activities, student learning resources, infrastructure, and the preservation of Vedic knowledge.',
      'Every contribution, big or small, makes a meaningful difference in continuing our educational mission.',
      'To make a donation or learn more about supporting our school, please contact us.'
    ],
    donationContactButton: 'Contact Us',
    taxBenefits: 'Tax benefits',
    taxHeading: 'Give with confidence',
    taxDescription: 'Vagish Ved Vidnyan Organisation holds CSRA and ATG certificates. Your contributions are eligible for tax benefits under Section 80G.',
    taxNote: 'Please contact the organisation before donating to confirm eligibility for tax benefits and the required documents.',
    getInTouch: 'Get in touch',
    donationContactTitle: 'Donation contact details',
    writeToUs: 'Write to us',
    contactNames: ['Ganesh Vaidya', 'Amruta Vaidya'],
    emailLabel: 'Email',
    contactUsTitle: 'Contact Us',
    contactMapLink: 'View campus in Google Maps',
    contactMapTitle: 'Map showing the organisation campus at 18 degrees 27 minutes 35.5 seconds north, 75 degrees 39 minutes 9.4 seconds east',
    admissionFormTitle: 'Admission enquiry form',
    admissionFormIntro: 'Enter the following information',
    admissionFormName: 'Enter your full name',
    admissionFormMessage: 'Your message (optional)',
    formSubmitError: 'Your enquiry could not be sent. Please try again or call +91 9420028961.',
    formSubmitSending: 'Sending…',
    formThankYou: 'Thank you!',
    contactFormPlaceholderName: 'Enter your name',
    contactFormPlaceholderMessage: 'Enter your message'
  }
}

const images = {
  hero: 'https://images.unsplash.com/photo-1604608672516-8d9f5b4c9f0b?auto=format&fit=crop&w=1800&q=85',
  manuscript: 'https://images.unsplash.com/photo-1605648916361-9bc12ad6a569?auto=format&fit=crop&w=900&q=80',
  books: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=80',
  temple: 'home-mission-gurukul.jpg',
  learning: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=900&q=80'
}

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`

const campusCoordinates = '18.459861,75.652611'
const campusMapUrl = `https://www.google.com/maps/search/?api=1&query=${campusCoordinates}`
const formatIndex = (index: number, language: 'mr' | 'en') => {
  const numeral = new Intl.NumberFormat(language === 'mr' ? 'mr-IN' : 'en-IN', { useGrouping: false }).format(index)
  return numeral.padStart(2, language === 'mr' ? '०' : '0')
}
const englishPageMetadata = {
  home: { title: 'Vagish Ved Vidnyan | Official Website, Maharashtra', description: 'Official website of Vagish Ved Vidnyan Organisation (वागीश वेदविज्ञान संस्था) in Kasaba Bhoom, Maharashtra. Learn about Ved Vidnyan, Vedic education, Sanskrit, Gurukul activities and Indian knowledge traditions.' },
  about: { title: 'About Us | Vagish Ved Vidnyan Organisation, Kasba Bhoom', description: 'Learn about the history, mission, and gurukul-based Vedic learning at Vagish Ved Vidnyan Organisation, established in 2024 in Kasba Bhoom.' },
  vedas: { title: 'The Vedas | Rigveda, Maitrayani and Atharvaveda', description: 'Learn about the traditional study of the Rigveda, Maitrayani branch of the Yajurveda, and Atharvaveda at Vagish Ved Vidnyan Organisation.' },
  curriculum: { title: 'Curriculum | Vedic Study, Jyotish and Yoga', description: 'Explore Vedic learning, Sanskrit, Jyotish, and Yoga studies at Vagish Ved Vidnyan Organisation in Kasba Bhoom.' },
  admissions: { title: 'Admissions | Vagish Ved Vidnyan Organisation', description: 'Contact Vagish Ved Vidnyan Organisation in Kasba Bhoom to learn about admissions, eligibility, courses, and student facilities.' },
  acharyas: { title: 'Student Life | Gurukul Daily Routine', description: 'Discover gurukul life, Vedic study, Sandhya Vandana, japa, and Agnikarya at Vagish Ved Vidnyan Organisation.' },
  activities: { title: 'Gallery | Vagish Ved Vidnyan Organisation', description: 'Photographs of Vedic learning, student activities, prayers, and events at Vagish Ved Vidnyan Organisation in Kasba Bhoom.' },
  donations: { title: 'Donations & Support | Vagish Ved Vidnyan Organisation', description: 'Learn how to support Vedic learning, student assistance, books, and educational facilities at Vagish Ved Vidnyan Organisation.' },
  contact: { title: 'Contact & Location | Vagish Ved Vidnyan Organisation', description: 'Contact Vagish Ved Vidnyan Organisation near Jain Temple, Kasba Bhoom, Maharashtra 413504. Find phone, email, admissions, and campus location.' }
}
const marathiPageTitles: Record<Page, string> = {
  home: 'वागीश वेदविज्ञान संस्था | वेदपाठशाळा, कसबा भूम',
  about: 'आमच्याविषयी | वागीश वेदविज्ञान संस्था, कसबा भूम',
  vedas: 'वेद व शाखा | ऋग्वेद, मैत्रायणी व अथर्ववेद',
  curriculum: 'अभ्यासक्रम | वेद, ज्योतिष व योग',
  admissions: 'प्रवेश | वागीश वेदविज्ञान संस्था, कसबा भूम',
  acharyas: 'विद्यार्थी जीवन | गुरुकुल दिनचर्या',
  activities: 'छायाचित्रे | वागीश वेदविज्ञान संस्था, कसबा भूम',
  donations: 'देणगी व सहकार्य | वागीश वेदविज्ञान संस्था',
  contact: 'संपर्क व ठिकाण | वागीश वेदविज्ञान संस्था, कसबा भूम'
}

const pageKeys: Page[] = ['home', 'about', 'vedas', 'curriculum', 'acharyas', 'activities', 'donations', 'admissions', 'contact']
const basePath = import.meta.env.BASE_URL.replace(/^\/+|\/+$/g, '')
const pageFromPath = (): Page => {
  const pathname = window.location.pathname.replace(/^\/+|\/+$/g, '')
  const segment = basePath ? (pathname === basePath ? '' : pathname.startsWith(`${basePath}/`) ? pathname.slice(basePath.length + 1) : pathname) : pathname
  return pageKeys.includes(segment as Page) ? segment as Page : 'home'
}

export default function App() {
  const [page, setPage] = useState<Page>(pageFromPath)
  const [language, setLanguage] = useState<'mr' | 'en'>(() => {
    const savedLanguage = window.localStorage.getItem('vvvs-language')
    return savedLanguage === 'mr' ? 'mr' : 'en'
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const menuToggleRef = useRef<HTMLButtonElement>(null)
  const t: Localized<typeof siteText> = language === 'en' ? englishText : siteText
  useEffect(() => {
    const onPopState = () => { setPage(pageFromPath()); setMenuOpen(false) }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuToggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  useEffect(() => {
    document.documentElement.lang = language
    window.localStorage.setItem('vvvs-language', language)
    const metadata = page === 'home' || language === 'en' ? englishPageMetadata[page] : pageMetadata[page]
    const title = page === 'home' || language === 'en' ? metadata.title : marathiPageTitles[page]
    document.title = title

    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (description) description.content = metadata.description

    const openGraphTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]')
    if (openGraphTitle) openGraphTitle.content = title

    const openGraphDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]')
    if (openGraphDescription) openGraphDescription.content = metadata.description

    const pageUrl = `https://vedvidnyan.co.in/${page === 'home' ? '' : `${page}/`}`
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonical) canonical.href = pageUrl
    const openGraphUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]')
    if (openGraphUrl) openGraphUrl.content = pageUrl
  }, [page, language])

  const changeLanguage = (nextLanguage: 'mr' | 'en') => setLanguage(nextLanguage)

  const go = (target: Page) => {
    if (page !== target) window.history.pushState({}, '', `${import.meta.env.BASE_URL}${target === 'home' ? '' : target}`)
    setPage(target)
    setMenuOpen(false)
    setSubmitted(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navPages = pageKeys
  const navLabels = t.nav

  return (
    <div className="site-shell">
      <div className="topbar">
        <div className="container topbar-inner">
          <span className="topbar-blessing">{t.blessing}</span>
          <div className="topbar-controls">
            <div className="language-switch" role="group" aria-label={language === 'en' ? 'Select language' : 'भाषा निवडा'}>
              <button type="button" className={language === 'en' ? 'selected' : ''} aria-pressed={language === 'en'} onClick={() => changeLanguage('en')}>{t.ui.languageEnglish}</button>
              <span aria-hidden="true">|</span>
              <button type="button" className={language === 'mr' ? 'selected' : ''} aria-pressed={language === 'mr'} onClick={() => changeLanguage('mr')}>{t.ui.languageMarathi}</button>
            </div>
          </div>
        </div>
      </div>
      <header className="header">
        <div className="container header-inner">
          <button className="brand" onClick={() => go('home')} aria-label={t.ui.home}>
            <img className="brand-seal"
              src={`${import.meta.env.BASE_URL}vagish-logo.jpeg`}
              alt={t.ui.brandAlt}
            />
            <span className="brand-copy"><strong>{t.ui.brandName}</strong></span>
          </button>
          <nav id="main-navigation" className={`nav ${menuOpen ? 'nav-open' : ''}`} aria-label={language === 'en' ? 'Main navigation' : 'मुख्य नेव्हिगेशन'}>
            {navPages.map((p, i) => (
              <button key={p} className={`nav-link ${page === p ? 'active' : ''}`} aria-current={page === p ? 'page' : undefined} onClick={() => go(p)}>{navLabels[i]}</button>
            ))}
            <div className="mobile-header-actions">
              <button className="mobile-donation" onClick={() => go('donations')}>{t.ui.donationButton}</button>
            </div>
          </nav>
          <div className="header-actions">
            <button className="header-cta donation-cta" onClick={() => go('donations')}>{t.ui.donationButton}<HeartHandshake size={14} /></button>
            <button ref={menuToggleRef} className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? t.ui.menuClose : t.ui.menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
          </div>
        </div>
      </header>

      {page === 'home' ? (
        <>
          <section className="hero">
            <div className="hero-photo" />
            <div className="hero-overlay" />
            <div className="container hero-content">
              <div className="hero-copy">
                <div className="eyebrow light"><span className="eyebrow-line" />{t.eyebrow}</div>
                <div className="sanskrit">{t.blessing}</div>
                <h1>Vagish Ved Vidnyan Organisation</h1>
                <h2 className="hero-native-name">About Vagish Ved Vidnyan</h2>
                <p>Vagish Ved Vidnyan Organisation is dedicated to preserving and sharing Ved Vidnyan, Vedic education, Sanskrit and traditional Indian knowledge.</p>
                <div className="hero-actions">
                  <button className="button button-gold" onClick={() => go('about')}>{t.heroAbout}<ArrowUpRight size={17} /></button>
                  <button className="button button-outline" onClick={() => go('contact')}>{t.heroContact}<ArrowRight size={17} /></button>
                </div>
                <div className="hero-note"><span className="note-icon"><Sparkles size={17} /></span><span>{t.ui.heroNote}</span></div>
              </div>
            </div>
            <div className="hero-bottom"><div className="container hero-bottom-inner"><span>{t.ui.heroBottom}</span><span>{formatIndex(1, language)} / {formatIndex(4, language)}</span></div></div>
          </section>

          <section className="intro section-pad">
            <div className="container intro-grid">
              <div className="intro-image-wrap">
                <img src={publicAsset('home-knowledge-tradition-new.jpg')} alt={t.ui.introImageAlt} loading="lazy" decoding="async" />
                <div className="image-caption"><span className="caption-symbol">ॐ</span><span>{t.ui.introCaption}</span></div>
                {/* <div className="vertical-label">सनातन विद्या</div> */}
              </div>
              <div className="intro-copy">
                <div className="eyebrow"><span className="eyebrow-line" />{t.aboutLabel}</div>
                <h2>{t.aboutTitle}</h2>
                <p className="lead">{t.aboutText}</p>
                <div className="intro-quote"><Quote size={23} /><p>{t.ui.introQuote}</p></div>
                <button className="text-link" onClick={() => go('about')}>{t.learnMore}<ArrowRight size={17} /></button>
              </div>
            </div>
          </section>

          <section className="study-section section-pad">
            <div className="container">
              <div className="section-heading centered">
                <div className="eyebrow"><span className="eyebrow-line" />{t.studyLabel}<span className="eyebrow-line" /></div>
                <h2>{t.studyTitle}</h2>
                <p>{t.ui.studySubtitle}</p>
              </div>
              <div className="study-grid">
                {t.studies.map((study, i) => {
                  const Icon = [ScrollText, BookOpen, GraduationCap, ScrollText][i]
                  return <article className="study-card" key={study.name}>
                    <div className="study-card-top"><span className="card-number">{formatIndex(i + 1, language)}</span><span className="study-icon"><Icon size={23} strokeWidth={1.5} /></span></div>
                    <h3>{study.name}</h3><p>{study.desc}</p>
                    <button className="card-link" onClick={() => go('vedas')}>{t.viewDetails}<ArrowUpRight size={16} /></button>
                  </article>
                })}
              </div>
              <p className="availability-note">{t.ui.availabilityNote}</p>
            </div>
          </section>

          <section className="mission section-pad">
            <div className="mission-image"><img src={publicAsset(images.temple)} alt={t.ui.templeAlt} loading="lazy" decoding="async" /></div>
            <div className="mission-content">
              <div className="eyebrow light"><span className="eyebrow-line" />{t.goalsLabel}</div>
              <h2>{t.goalsTitle}</h2>
              <ul>{t.goals.map((goal, i) => <li key={goal}><span className="goal-check"><CheckCircle2 size={18} /></span><span>{goal}</span></li>)}</ul>
              <button className="button button-gold" onClick={() => go('about')}>{t.learnMore}<ArrowRight size={16} /></button>
            </div>
          </section>

          <section className="admission-band">
            <div className="container admission-band-inner">
              <div><div className="eyebrow light"><span className="eyebrow-line" />{t.ui.admissionEyebrow}</div><h2>{t.admissionTitle}</h2><p>{t.admissionText}</p></div>
              <button className="button button-light" onClick={() => go('admissions')}>{t.admission}<ArrowUpRight size={17} /></button>
            </div>
          </section>
        </>
      ) : (
        <InnerPage page={page} language={language} t={t} go={go} submitted={submitted} setSubmitted={setSubmitted} />
      )}

      <footer className="footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <div className="footer-logo"><img src={`${import.meta.env.BASE_URL}vagish-logo-transparent-optimized.png`} alt={t.ui.brandAlt} loading="lazy" decoding="async" /></div>
            <h3>{t.ui.brandName}</h3><p>{t.ui.footerMotto}</p>
            <div className="footer-actions">
              <button className="button button-gold" onClick={() => go('donations')}>{t.ui.footerDonations}<ArrowUpRight size={15} /></button>
              <button className="button button-light" onClick={() => go('admissions')}>{t.admission}<ArrowUpRight size={15} /></button>
            </div>
          </div>
          <div className="footer-nav"><h4>{t.footerLinks}</h4>{navPages.map((p, i) => <button key={p} onClick={() => go(p)}>{navLabels[i]}</button>)}</div>
          <div className="footer-contact"><h4>{t.contactTitle}</h4><p><Phone size={16} /> <span><a href="tel:+919420028961">+91 9420028961</a></span></p><p><MapPin size={16} /> <span><a href={campusMapUrl} target="_blank" rel="noreferrer">{t.addressValue}</a><br /><a className="footer-map-link" href={campusMapUrl} target="_blank" rel="noreferrer">{t.ui.mapLink}</a></span></p><p><Mail size={16} /> <span><a href={`mailto:${t.emailValue}`}>{t.emailValue}</a></span></p></div>
        </div>
        <div className="footer-bottom"><div className="container footer-bottom-inner"><span>© {new Intl.NumberFormat(language === 'mr' ? 'mr-IN' : 'en-IN', { useGrouping: false }).format(new Date().getFullYear())} {t.ui.brandName}. {t.ui.footerCopyright}</span><span>{t.ui.footerTagline}</span></div></div>
      </footer>
      <button className="floating-contact" aria-label={t.ui.floatingContact} onClick={() => go('contact')}><Phone size={19} /></button>
    </div>
  )
}

function InnerPage({ page, language, t, go, submitted, setSubmitted }: {
  page: Page; language: 'mr' | 'en'; t: Localized<typeof siteText>; go: (p: Page) => void;
  submitted: boolean; setSubmitted: (v: boolean) => void
}) {
  const titleMap: Record<Page, string> = {
    home: t.pageHome, about: t.pageAbout, vedas: t.pageVedas, curriculum: t.pageCurriculum,
    admissions: t.pageAdmissions, acharyas: t.pageAcharyas, activities: t.pageActivities,
    donations: t.pageDonations, contact: t.pageContact
  }
  const introMap: Record<Page, string> = {
    home: t.heroText, about: t.pageAboutText, vedas: t.pageVedasText, curriculum: t.pageCurriculumText,
    admissions: t.admissionText, acharyas: t.acharyaHeroText, activities: t.activityText,
    donations: t.donationText, contact: t.contactText
  }
  return <main className="inner-page">
    <section className="page-hero"><div className="container"><div className="eyebrow light"><span className="eyebrow-line" />{t.institute}</div><h1>{titleMap[page]}</h1><p>{introMap[page]}</p><div className="breadcrumbs"><button onClick={() => go('home')}>{t.ui.home}</button><span>/</span><span>{titleMap[page]}</span></div></div></section>
    <section className={`section-pad inner-content ${page === 'vedas' ? 'vedas-inner-content' : ''}`}><div className="container">
      {page === 'about' && <div className="about-page">
        <section className="institute-information about-history" data-year={language === 'mr' ? '२०२४' : '2024'}>
          <div className="institute-facts">
            <span className="about-year">{t.ui.aboutYear}</span>
            <h2>{t.historyTitle}</h2>
            {t.history.map(({ title, text }) => <div className="about-history-section" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>)}
          </div>
        </section>
        <section className="about-overview">
          <div className="about-image-wrap">
            <img src={`${import.meta.env.BASE_URL}about-vedic-books.jpg`} alt={t.ui.aboutImageAlt} loading="lazy" decoding="async" />
            <span>{t.ui.aboutImageCaption}</span>
          </div>
          <div className="about-copy">
            <div className="eyebrow"><span className="eyebrow-line" />{t.aboutLabel}</div>
            <h2>{t.aboutTitle}</h2>
            <p className="lead">{t.aboutText}</p>
            <h3>{t.ui.aboutGoalsTitle}</h3>
            <ul className="about-goals">{t.goals.map((goal, i) => <li key={goal}>
              <span>{formatIndex(i + 1, language)}</span><p>{goal}</p>
            </li>)}</ul>
          </div>
        </section>
        <div className="about-details">
          <InstituteInformation t={t} />
        </div>
      </div>}
      {page === 'vedas' && <div className="vedas-page">
        <section className="vedas-overview">
          <div className="eyebrow"><span className="eyebrow-line" />{t.ui.vedasTradition}</div>
          <h2>{t.vedasIntroTitle}</h2>
          <p>{t.pageVedasText}</p>
          <ul className="vedas-qualities">{t.vedasQualities.map((quality) => <li key={quality}><CheckCircle2 size={17}/>{quality}</li>)}</ul>
        </section>
        <div className="vedas-study-grid">{t.studies.map((study, i) => {
          const studyImages = ['rigveda-samhita.jpg', 'maitrayani-samhita.jpg', 'atharvaveda-samhita.jpg']
          return <article className="vedas-study-card" key={study.name}>
            <div className="vedas-study-image">
              <img src={publicAsset(studyImages[i])} alt={t.ui.vedasStudyImageAlts[i]} loading="lazy" decoding="async" />
              <span className="vedas-study-number">{formatIndex(i + 1, language)}</span>
            </div>
            <div className="vedas-study-content">
              <h3>{study.name}</h3>
              <p>{t.ui.vedasStudyDescriptions[i]}</p>
              <p>{study.desc}</p>
              <h4>{t.ui.vedasTopicsTitle}</h4>
              <ul className="vedas-topics">{study.topics.map((topic) => <li key={topic}><CheckCircle2 size={17}/>{topic}</li>)}</ul>
            </div>
          </article>
        })}</div>
        <section className="vedas-method">
          <div className="vedas-method-heading">
            <h2>{t.ui.vedasMethodTitle}</h2>
            <p>{t.ui.vedasMethodText}</p>
          </div>
          <div className="vedas-method-grid">
            {t.ui.vedasMethods.map(({ title, description }, i) => {
              const Icon = [ScrollText, BookOpen, GraduationCap, Sparkles][i]
              return <article className="vedas-method-card" key={title}>
              <span className="vedas-method-icon"><Icon size={22} strokeWidth={1.6} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
            })}
          </div>
        </section>
      </div>}
      {page === 'curriculum' && <div className="curriculum-list curriculum-grid">
        {t.curriculum.map(({ name, desc, topics }) => <section className="curriculum-group" key={name}>
          <h2>{name}</h2>
          <p className="curriculum-group-description">{desc}</p>
          {topics.map((topic, i) => <article className="curriculum-row" key={topic.name}>
            <span className="curriculum-icon">{i + 1}</span>
            <div><h3>{topic.name}</h3>{topic.desc && <p>{topic.desc}</p>}</div>
            <BookOpen size={22} />
          </article>)}
        </section>)}
        <section className="curriculum-features">
          <h2>{t.ui.curriculumFeaturesTitle}</h2>
          <ul>{t.ui.curriculumFeatures.map((feature) => <li key={feature}><CheckCircle2 size={19} /><span>{feature}</span></li>)}</ul>
        </section>
        <p className="notice">{t.ui.curriculumNote}</p>
      </div>}
      {page === 'admissions' && <div className="admission-layout"><div><div className="eyebrow"><span className="eyebrow-line" />{t.ui.admissionStepsEyebrow}</div><h2>{t.ui.admissionStepsTitle}</h2><div className="steps">{t.admissionSteps.map(({ title, description }, i) => <div className="step" key={title}><span>{formatIndex(i + 1, language)}</span><div><h3>{title}</h3><p>{description}</p></div></div>)}</div><p className="notice">{t.ui.admissionNote}</p></div><EnquiryForm type="admission" language={language} t={t} submitted={submitted} setSubmitted={setSubmitted} /></div>}
      {page === 'acharyas' && <div className="student-life">
        <div className="student-life-heading">
          <div className="eyebrow"><span className="eyebrow-line" />{t.pageAcharyas}</div>
          <h2>{t.ui.studentLifeTitle}</h2>
          <p className="lead">{t.acharyaText}</p>
        </div>
        <div className="student-life-grid">
          {t.ui.studentLifeActivities.map((activity, i) => {
            const activityImages = ['student-life-arghya-jap.jpg', 'student-life-pratah-sandhya.jpg', 'student-life-agnikarya.jpg', 'student-life-vedadhyayan-new.jpg']
            return <article className="student-life-card" key={activity.name}>
              <div className="student-life-image"><img src={publicAsset(activityImages[i])} alt={activity.alt} loading="lazy" decoding="async" /></div>
              <div className="student-life-card-copy"><span>{formatIndex(i + 1, language)}</span><div><h3>{activity.name}</h3><p>{activity.desc}</p></div></div>
            </article>
          })}
        </div>
        <section className="gurukul-routine">
          <h2>{t.ui.gurukulRoutineTitle}</h2>
          <p>{t.ui.gurukulRoutineText}</p>
        </section>
        {/* <p className="notice student-life-note">टीप: भोजन आणि निवासव्यवस्थेची सोय आहे.</p> */}
      </div>}
      {page === 'activities' && <div className="gallery-page">
        <p className="gallery-intro">{t.ui.galleryIntro}</p>
        <div className="gallery-grid">{[
          'gallery-submission-1.jpg',
          'home-knowledge-tradition-new.jpg',
          'gallery-submission-3.jpg',
          'gallery-submission-4.jpg',
          'gallery-submission-5.jpg',
          'gallery-submission-6.jpg',
          'gallery-submission-8.jpg'
        ].map((image, i) => <div className="gallery-item" key={image}><img src={publicAsset(image)} alt={t.ui.galleryItems[i].alt} loading="lazy" decoding="async" /><span>{t.ui.galleryItems[i].caption}</span></div>)}</div><p className="notice">{t.galleryNote}</p></div>}
      {page === 'donations' && <div className="donation-page">
        <div className="donation-section-heading">
          <div className="eyebrow"><span className="eyebrow-line" />{t.ui.donationEyebrow}</div>
          <h2>{t.ui.donationHeading}</h2>
          <p>{t.ui.donationIntro}</p>
        </div>
        <div className="donation-grid">{t.ui.donationCategories.map(({ name, desc }, i) => <article className="donation-card" key={name}>
          <span className="donation-card-number">{formatIndex(i + 1, language)}</span>
          <span className="donation-card-icon"><HeartHandshake size={24}/></span>
          <h3>{name}</h3>
          <p>{desc}</p>
        </article>)}</div>
        <section className="supplies-callout">
          <div className="supplies-icon"><HeartHandshake size={30}/></div>
          <div className="supplies-copy">
            <div className="eyebrow"><span className="eyebrow-line" />{t.ui.donationCalloutEyebrow}</div>
            <h2>{t.ui.donationCalloutTitle}</h2>
            {t.ui.donationCalloutParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <button className="button button-maroon supplies-link" onClick={() => go('contact')}>{t.ui.donationContactButton}<ArrowUpRight size={16}/></button>
        </section>
        <div className="donation-info-grid">
          <article className="donation-info-card donation-tax">
            <span className="donation-info-label">{t.ui.taxBenefits}</span>
            <h3>{t.ui.taxHeading}</h3>
            <p>{t.ui.taxDescription}</p>
            <p className="donation-tax-note"><strong>{language === 'mr' ? 'टीप:' : 'Note:'}</strong> {t.ui.taxNote}</p>
          </article>
          <article className="donation-info-card">
            <span className="donation-info-label">{t.ui.getInTouch}</span>
            <h3>{t.ui.donationContactTitle}</h3>
            <p>{t.ui.contactNames[0]} - <a href="tel:+919420028961">+91 94200 28961</a></p>
            <p>{t.ui.contactNames[1]} - <a href="tel:+919420028722">+91 94200 28722</a></p>
            <p>{t.ui.emailLabel} - <a href="mailto:vvvs.2062024@gmail.com">vvvs.2062024@gmail.com</a></p>
            <div className="donation-contact-actions">
              <a className="button button-maroon" href={`mailto:${t.emailValue}?subject=${encodeURIComponent(language === 'mr' ? 'देणगीविषयक चौकशी' : 'Donation enquiry')}`}>{t.ui.writeToUs}<ArrowUpRight size={15}/></a>
            </div>
          </article>
        </div>
      </div>}
      {page === 'contact' && <div className="contact-layout"><div className="contact-card"><div className="eyebrow"><span className="eyebrow-line" />{t.institute}</div><h2>{t.contactTitle}</h2><p>{t.contactText}</p><div className="contact-item"><span><Phone size={19}/></span><div><small>{t.ui.contactNames[0]}</small><strong><a href="tel:+919420028961">+91 94200 28961</a></strong></div></div><div className="contact-item"><span><Phone size={19}/></span><div><small>{t.ui.contactNames[1]}</small><strong><a href="tel:+919420028722">+91 94200 28722</a></strong></div></div><div className="contact-item"><span><MapPin size={19}/></span><div><small>{t.address}</small><strong><a href={campusMapUrl} target="_blank" rel="noreferrer">{t.addressValue}</a><br /><small>18°27′35.5″N 75°39′09.4″E</small></strong></div></div><div className="contact-item"><span><Mail size={19}/></span><div><small>{t.email}</small><strong><a href={`mailto:${t.emailValue}`}>{t.emailValue}</a></strong></div></div><div className="contact-map"><h3>{t.ui.contactUsTitle}</h3><a href={campusMapUrl} target="_blank" rel="noreferrer">{t.ui.contactMapLink}</a><iframe title={t.ui.contactMapTitle} src={`https://www.google.com/maps?q=${campusCoordinates}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></div><EnquiryForm type="contact" language={language} t={t} submitted={submitted} setSubmitted={setSubmitted} /></div>}
    </div></section>
  </main>
}

function InstituteInformation({ t }: { t: Localized<typeof siteText> }) {
  return <section className="institute-information" aria-label={t.ui.instituteInfoLabel}>
    <div className="institute-facts">
      <h2>{t.ui.instituteInfoTitle}</h2>
      <p>{t.ui.instituteInfoIntro}</p>
      <ul>{t.ui.instituteInfoFacts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
    </div>
  </section>
}

function EnquiryForm({ type, language, t, submitted, setSubmitted }: {
  type: 'admission' | 'contact'; language: 'mr' | 'en'; t: Localized<typeof siteText>; submitted: boolean; setSubmitted: (v: boolean) => void
}) {
  const [course, setCourse] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const isContactForm = type === 'contact'
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    setSubmitError('')

    const formData: Record<string, string> = {}
    new FormData(event.currentTarget).forEach((value, key) => {
      if (typeof value === 'string') formData[key] = value
    })
    formData._subject = isContactForm
      ? language === 'mr' ? 'वेबसाइट संपर्क चौकशी' : 'Website contact enquiry'
      : language === 'mr' ? 'वेबसाइट प्रवेश चौकशी' : 'Website admission enquiry'
    formData._template = 'table'

    try {
      const response = await fetch('https://formsubmit.co/ajax/vvvs.2062024@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData)
      })
      const result: unknown = await response.json()
      const wasAccepted = typeof result === 'object' && result !== null && 'success' in result
        && (result.success === true || result.success === 'true')

      if (!response.ok || !wasAccepted) {
        setSubmitError(t.ui.formSubmitError)
        return
      }

      setSubmitted(true)
    } catch (error) {
      console.error('Enquiry submission failed', error)
      setSubmitError(language === 'mr'
        ? 'चौकशी पाठवताना तांत्रिक अडचण आली. कृपया पुन्हा प्रयत्न करा किंवा +91 9420028961 या क्रमांकावर संपर्क साधा.'
        : 'A technical issue prevented your enquiry from being sent. Please try again or call +91 9420028961.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return <form className="enquiry-form" onSubmit={handleSubmit}>
    <div className="form-heading"><span><Send size={20}/></span><div><h3>{isContactForm ? t.contactFormTitle : t.ui.admissionFormTitle}</h3><p>{isContactForm ? t.contactFormIntro : t.ui.admissionFormIntro}</p></div></div>
    {submitted ? <div className="form-success" role="status" aria-live="polite"><CheckCircle2 size={25}/><strong>{t.ui.formThankYou}</strong><p>{isContactForm ? t.contactFormSuccess : t.admissionFormSuccess}</p></div> : <>
      <label>{isContactForm ? t.contactFormName : t.formName}<input name="name" required placeholder={isContactForm ? t.ui.contactFormPlaceholderName : t.ui.admissionFormName} /></label>
      <label>{isContactForm ? t.contactFormPhone : t.formPhone}<input name="phone" required type="tel" pattern="[0-9+\-\s]{10,15}" placeholder="+91" /></label>
      {!isContactForm && <label>{t.formCourse}<select name="course" required value={course} onChange={e => setCourse(e.target.value)}><option value="">{t.selectCourse}</option>{t.courseOptions.map(c => <option key={c} value={c}>{c}</option>)}</select></label>}
      <label>{isContactForm ? t.contactFormMessage : t.formMessage}<textarea name="message" rows={3} required={isContactForm} placeholder={isContactForm ? t.ui.contactFormPlaceholderMessage : t.ui.admissionFormMessage} /></label>
      <input className="form-honeypot" type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {submitError && <p className="form-error" role="alert">{submitError}</p>}
      <button className="button button-maroon form-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? t.ui.formSubmitSending : isContactForm ? t.contactSend : t.send}<ArrowRight size={17}/></button>
      <p className="form-note">{t.formNote}</p>
    </>}
  </form>
}
