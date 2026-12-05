import {Language} from '../types/agriculture';

export interface TranslationBundle {
  brandName: string;
  nav: {
    scanner: string;
    advisor: string;
    tips: string;
    history: string;
  };
  langButton: string;
  hero: {
    regionNote: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    helplineLabel: string;
  };
  scanner: {
    sectionTitle: string;
    sectionSubtitle: string;
    stepChooseTitle: string;
    uploadDevice: string;
    takeCamera: string;
    trySample: string;
    selectedPhoto: string;
    changePhoto: string;
    clearPhoto: string;
    cropHintLabel: string;
    cropHintPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    analyzeButton: string;
    analyzingButton: string;
    analyzingSubtext: string;
    errorTitle: string;
    retryButton: string;
    emptyPreviewTitle: string;
    emptyPreviewDesc: string;
    cameraModalTitle: string;
    cameraSwitch: string;
    cameraCapture: string;
    cameraCancel: string;
    cameraError: string;
  };
  uploadTypes: {
    leaf: {
      index: string;
      title: string;
      shortTitle: string;
      guidance: string;
      checklist: string;
    };
    plant: {
      index: string;
      title: string;
      shortTitle: string;
      guidance: string;
      checklist: string;
    };
    field: {
      index: string;
      title: string;
      shortTitle: string;
      guidance: string;
      checklist: string;
    };
  };
  cropPresets: string[];
  report: {
    sectionTitle: string;
    emptyTitle: string;
    emptyDesc: string;
    cropNameLabel: string;
    imageTypeLabel: string;
    scannedAtLabel: string;
    evidenceLabel: string;
    confidenceMap: {
      high: string;
      moderate: string;
      low: string;
      insufficient: string;
    };
    uncertaintyHeading: string;
    healthObservationsHeading: string;
    possibleIssuesHeading: string;
    possibleCausesLabel: string;
    symptomsHeading: string;
    nextStepsHeading: string;
    expertWarningHeading: string;
    askAdvisorButton: string;
    newScanButton: string;
    categoryLabels: {
      disease: string;
      pest: string;
      nutrient: string;
      environmental: string;
      healthy: string;
      uncertain: string;
    };
  };
  chatbot: {
    sectionTitle: string;
    sectionSubtitle: string;
    attachedReportLabel: string;
    detachReport: string;
    inputPlaceholder: string;
    sendButton: string;
    sendingLabel: string;
    clearChat: string;
    welcomeMessage: string;
    quickPrompts: string[];
    errorBanner: string;
  };
  tips: {
    sectionTitle: string;
    sectionSubtitle: string;
    offlineBadge: string;
    searchPlaceholder: string;
    filters: {
      all: string;
      kharif: string;
      rabi: string;
      vegetables: string;
      soil: string;
    };
    emptySearch: string;
    actionStepsLabel: string;
  };
  history: {
    sectionTitle: string;
    sectionSubtitle: string;
    emptyTitle: string;
    emptyDesc: string;
    viewReport: string;
    clearHistory: string;
  };
  footer: {
    disclaimer: string;
    helpline: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    brandName: 'AI Kisan Mitra',
    nav: {
      scanner: 'Crop Scanner',
      advisor: 'AI Advisor',
      tips: 'Farming Tips',
      history: 'Saved Reports',
    },
    langButton: 'हिन्दी',
    hero: {
      regionNote: 'Bihar Crop Health Companion · Hindi & English',
      title: 'Inspect your crop early with clear photo guidance.',
      subtitle:
        'Upload or photograph a leaf, whole plant, or full field. Get structured symptom observations, possible pest or disease clues, and safe next steps tailored for Bihar farms.',
      primaryCta: 'Scan Crop Photo',
      secondaryCta: 'Ask AI Advisor',
      helplineLabel: 'Kisan Call Centre: 1800-180-1551 · Always verify sprays with local KVK',
    },
    scanner: {
      sectionTitle: '01. Choose Photo View & Upload',
      sectionSubtitle:
        'Select the photo mode that best matches what you want to check. Natural daylight produces clearer observations.',
      stepChooseTitle: 'Three Photo Modes',
      uploadDevice: 'Upload Photo',
      takeCamera: 'Use Camera',
      trySample: 'Load Sample',
      selectedPhoto: 'Ready for Inspection',
      changePhoto: 'Replace Photo',
      clearPhoto: 'Remove',
      cropHintLabel: 'Crop Name (Optional)',
      cropHintPlaceholder: 'e.g., Rice (Dhan), Wheat, Maize, Mustard, Potato',
      notesLabel: 'Field Observation Note (Optional)',
      notesPlaceholder: 'e.g., Spots appeared on lower leaves after 2 days of rain',
      analyzeButton: 'Analyze Crop Photo',
      analyzingButton: 'Inspecting Crop Photo...',
      analyzingSubtext:
        'Checking visible leaf patterns, coloration, and possible crop stress indicators.',
      errorTitle: 'Could Not Complete Analysis',
      retryButton: 'Try Again',
      emptyPreviewTitle: 'No photo selected yet',
      emptyPreviewDesc:
        'Pick Leaf Photo, Whole Plant Photo, or Full Field Photo on the left to upload from your phone or capture directly with your camera.',
      cameraModalTitle: 'Capture Crop Photo',
      cameraSwitch: 'Switch Camera',
      cameraCapture: 'Take Photo',
      cameraCancel: 'Cancel',
      cameraError:
        'Camera access is unavailable in this browser window. You can upload a photo directly from your device instead.',
    },
    uploadTypes: {
      leaf: {
        index: '01',
        title: 'Leaf Photo',
        shortTitle: 'Leaf',
        guidance: 'Hold a single affected leaf steady in bright daylight.',
        checklist: 'Spots, yellowing, holes, rust, or powdery patches',
      },
      plant: {
        index: '02',
        title: 'Whole Plant Photo',
        shortTitle: 'Whole Plant',
        guidance: 'Frame the entire plant from soil base to upper foliage.',
        checklist: 'Wilting, stem damage, stunted growth, or lower-leaf spread',
      },
      field: {
        index: '03',
        title: 'Full Field Photo',
        shortTitle: 'Full Field',
        guidance: 'Stand at plot edge and capture wide crop row coverage.',
        checklist: 'Patchy yellowing, waterlogging, border stress, or weed load',
      },
    },
    cropPresets: ['Rice (Paddy)', 'Wheat', 'Maize', 'Mustard', 'Potato', 'Tomato / Brinjal', 'Lentil / Gram'],
    report: {
      sectionTitle: '02. Crop Inspection Report',
      emptyTitle: 'Your inspection report will appear here',
      emptyDesc:
        'After analyzing a leaf, whole plant, or field photo, this panel shows crop identification, visible symptoms, possible causes, safe actions, and expert consultation advice.',
      cropNameLabel: 'Crop Identified',
      imageTypeLabel: 'Photo Type',
      scannedAtLabel: 'Inspected',
      evidenceLabel: 'Visual Evidence',
      confidenceMap: {
        high: 'Clear Visual Evidence (Not a Guaranteed Diagnosis)',
        moderate: 'Moderate Visual Evidence (Verify in Field)',
        low: 'Limited Visual Evidence — High Uncertainty',
        insufficient: 'Insufficient Visual Evidence — Retake Clear Photo',
      },
      uncertaintyHeading: 'Clarity & Uncertainty Notice',
      healthObservationsHeading: 'Health Observations',
      possibleIssuesHeading: 'Possible Pest, Disease, or Stress',
      possibleCausesLabel: 'Possible Causes',
      symptomsHeading: 'Visible Symptoms',
      nextStepsHeading: 'Safe Recommended Next Steps',
      expertWarningHeading: 'Expert Consultation Warning',
      askAdvisorButton: 'Discuss Report in AI Advisor',
      newScanButton: 'Scan Another Photo',
      categoryLabels: {
        disease: 'Possible Disease',
        pest: 'Possible Pest',
        nutrient: 'Nutrient / Soil',
        environmental: 'Weather / Water',
        healthy: 'Healthy Appearance',
        uncertain: 'Uncertain Evidence',
      },
    },
    chatbot: {
      sectionTitle: 'AI Farming Advisor',
      sectionSubtitle:
        'Ask questions in English or Hindi about crop care, seasonal sowing, safe pest prevention, and soil health in Bihar.',
      attachedReportLabel: 'Discussing Report:',
      detachReport: 'Clear Context',
      inputPlaceholder: 'Ask about paddy leaf spots, wheat irrigation, organic sprays...',
      sendButton: 'Send',
      sendingLabel: 'Thinking...',
      clearChat: 'New Chat',
      welcomeMessage:
        'Namaste! I am AI Kisan Mitra. Ask me about Kharif, Rabi, or vegetable farming in Bihar, or attach your latest crop scan report for tailored follow-up guidance.',
      quickPrompts: [
        'How to protect paddy from brown spot in Bihar?',
        'When should I give first irrigation (CRI) to wheat?',
        'Safe neem-based spray tips for vegetable aphids',
        'How to manage waterlogging after heavy monsoon rain?',
      ],
      errorBanner: 'Unable to get a response right now.',
    },
    tips: {
      sectionTitle: 'Offline Bihar Farming Tips',
      sectionSubtitle:
        'Practical seasonal guidance stored locally on your device so it remains readable even in low-network areas.',
      offlineBadge: 'Available Offline',
      searchPlaceholder: 'Search crop, pest, or practice...',
      filters: {
        all: 'All Topics',
        kharif: 'Kharif (Paddy / Maize)',
        rabi: 'Rabi (Wheat / Mustard)',
        vegetables: 'Vegetables & Fruits',
        soil: 'Soil & Safe Care',
      },
      emptySearch: 'No offline tips match your search.',
      actionStepsLabel: 'Field Checklist',
    },
    history: {
      sectionTitle: 'Saved Crop Reports (Offline)',
      sectionSubtitle:
        'Recent inspections saved on this device so you can show them to a Krishi Vigyan Kendra expert.',
      emptyTitle: 'No saved scans yet',
      emptyDesc: 'Your completed crop photo reports will automatically appear here.',
      viewReport: 'Open Report',
      clearHistory: 'Clear Saved',
    },
    footer: {
      disclaimer:
        'Advisory Support Only: AI Kisan Mitra does not replace laboratory testing or certified agronomist diagnosis. Never apply chemical pesticides without verifying dosage with a local expert.',
      helpline: 'Kisan Call Centre (Toll-Free): 1800-180-1551 · Bihar Agriculture Department & KVK',
    },
  },
  hi: {
    brandName: 'AI किसान मित्र',
    nav: {
      scanner: 'फसल जाँच',
      advisor: 'AI सलाहकार',
      tips: 'खेती सुझाव',
      history: 'पुरानी रिपोर्ट',
    },
    langButton: 'English',
    hero: {
      regionNote: 'बिहार फसल स्वास्थ्य साथी · हिन्दी एवं अंग्रेज़ी',
      title: 'स्पष्ट फ़ोटो जाँच से अपनी फसल की समय पर देखभाल करें।',
      subtitle:
        'पत्ती, पूरे पौधे या पूरे खेत की फ़ोटो अपलोड करें या कैमरे से खींचें। बिहार की खेती के अनुसार संभावित रोग, कीट के लक्षण और सुरक्षित कृषि सलाह पाएं।',
      primaryCta: 'फसल फ़ोटो जाँचें',
      secondaryCta: 'AI सलाहकार से पूछें',
      helplineLabel: 'किसान कॉल सेंटर: 1800-180-1551 · छिड़काव से पहले स्थानीय KVK से पुष्टि करें',
    },
    scanner: {
      sectionTitle: '01. फ़ोटो का प्रकार चुनें और अपलोड करें',
      sectionSubtitle:
        'अपनी समस्या के अनुसार सही फ़ोटो विकल्प चुनें। दिन की साफ़ रोशनी में ली गई फ़ोटो से बेहतर जानकारी मिलती है।',
      stepChooseTitle: 'तीन फ़ोटो विकल्प',
      uploadDevice: 'फ़ोटो अपलोड करें',
      takeCamera: 'कैमरा खोलें',
      trySample: 'उदाहरण देखें',
      selectedPhoto: 'जाँच के लिए तैयार',
      changePhoto: 'फ़ोटो बदलें',
      clearPhoto: 'हटाएं',
      cropHintLabel: 'फसल का नाम (वैकल्पिक)',
      cropHintPlaceholder: 'जैसे: धान, गेहूँ, मक्का, सरसों, आलू',
      notesLabel: 'खेत की स्थिति लिखें (वैकल्पिक)',
      notesPlaceholder: 'जैसे: बारिश के बाद निचली पत्तियों पर भूरे धब्बे दिखे हैं',
      analyzeButton: 'फसल फ़ोटो की जाँच करें',
      analyzingButton: 'फसल फ़ोटो की जाँच हो रही है...',
      analyzingSubtext:
        'पत्तियों के रंग, धब्बों और संभावित कीट या रोग के लक्षणों का अवलोकन किया जा रहा है।',
      errorTitle: 'जाँच पूरी नहीं हो सकी',
      retryButton: 'पुनः प्रयास करें',
      emptyPreviewTitle: 'अभी कोई फ़ोटो नहीं चुनी गई है',
      emptyPreviewDesc:
        'बाईं ओर पत्ती, पूरे पौधे या पूरे खेत में से कोई एक विकल्प चुनें और फ़ोन से फ़ोटो अपलोड करें या कैमरे से खींचें।',
      cameraModalTitle: 'फसल की फ़ोटो खींचें',
      cameraSwitch: 'कैमरा बदलें',
      cameraCapture: 'फ़ोटो खींचें',
      cameraCancel: 'रद्द करें',
      cameraError:
        'इस ब्राउज़र में लाइव कैमरा उपलब्ध नहीं है। कृपया "फ़ोटो अपलोड करें" बटन से फ़ोन गैलरी या कैमरा चुनें।',
    },
    uploadTypes: {
      leaf: {
        index: '01',
        title: 'पत्ती की फोटो',
        shortTitle: 'पत्ती',
        guidance: 'प्रभावित पत्ती को साफ़ रोशनी में स्थिर रखकर नज़दीक से खींचें।',
        checklist: 'धब्बे, पीलापन, छेद, रतुआ या सफ़ेद पाउडर जैसे लक्षण',
      },
      plant: {
        index: '02',
        title: 'पूरे पौधे की फोटो',
        shortTitle: 'पूरा पौधा',
        guidance: 'मिट्टी की जड़ के पास से ऊपर की पत्तियों तक पूरा पौधा दिखाएं।',
        checklist: 'मुरझाना, तने का नुकसान, रुकी हुई बढ़वार या निचली पत्तियाँ',
      },
      field: {
        index: '03',
        title: 'पूरे खेत की फोटो',
        shortTitle: 'पूरा खेत',
        guidance: 'मेड़ पर खड़े होकर फसल की कतारों और फैलाव की चौड़ी फ़ोटो लें।',
        checklist: 'खेत में जगह-जगह पीलापन, जलजमाव या खरपतवार का असर',
      },
    },
    cropPresets: ['धान (Paddy)', 'गेहूँ (Wheat)', 'मक्का (Maize)', 'सरसों (Mustard)', 'आलू (Potato)', 'टमाटर / बैंगन', 'मसूर / चना'],
    report: {
      sectionTitle: '02. फसल जाँच रिपोर्ट',
      emptyTitle: 'आपकी फसल जाँच रिपोर्ट यहाँ दिखेगी',
      emptyDesc:
        'पत्ती, पूरे पौधे या पूरे खेत की फ़ोटो जाँचने के बाद यहाँ फसल का नाम, लक्षण, संभावित कारण, सुरक्षित कदम और विशेषज्ञ सलाह दिखेगी।',
      cropNameLabel: 'पहचानी गई फसल',
      imageTypeLabel: 'फ़ोटो का प्रकार',
      scannedAtLabel: 'जाँच समय',
      evidenceLabel: 'फ़ोटो स्पष्टता',
      confidenceMap: {
        high: 'स्पष्ट दृश्य संकेत (यह पक्का निदान नहीं है)',
        moderate: 'मध्यम दृश्य संकेत (खेत में पुष्टि आवश्यक)',
        low: 'कम दृश्य स्पष्टता — अधिक अनिश्चितता',
        insufficient: 'अपर्याप्त फ़ोटो स्पष्टता — साफ़ फ़ोटो दोबारा लें',
      },
      uncertaintyHeading: 'स्पष्टता एवं अनिश्चितता सूचना',
      healthObservationsHeading: 'फसल स्वास्थ्य अवलोकन',
      possibleIssuesHeading: 'संभावित रोग, कीट या तनाव',
      possibleCausesLabel: 'संभावित कारण',
      symptomsHeading: 'दिखने वाले लक्षण',
      nextStepsHeading: 'सुरक्षित अगले कदम',
      expertWarningHeading: 'कृषि विशेषज्ञ परामर्श चेतावनी',
      askAdvisorButton: 'इस रिपोर्ट पर AI सलाहकार से बात करें',
      newScanButton: 'नई फ़ोटो जाँचें',
      categoryLabels: {
        disease: 'संभावित रोग',
        pest: 'संभावित कीट',
        nutrient: 'पोषक तत्व / मिट्टी',
        environmental: 'मौसम / पानी',
        healthy: 'स्वस्थ स्थिति',
        uncertain: 'अस्पष्ट संकेत',
      },
    },
    chatbot: {
      sectionTitle: 'AI कृषि सलाहकार',
      sectionSubtitle:
        'बिहार की फसलों, बुवाई, सिंचाई, सुरक्षित कीट प्रबंधन और मिट्टी की सेहत के बारे में हिन्दी या अंग्रेज़ी में पूछें।',
      attachedReportLabel: 'संदर्भ रिपोर्ट:',
      detachReport: 'रिपोर्ट हटाएं',
      inputPlaceholder: 'धान के धब्बे, गेहूँ सिंचाई, या जैविक छिड़काव के बारे में पूछें...',
      sendButton: 'भेजें',
      sendingLabel: 'जवाब तैयार हो रहा है...',
      clearChat: 'नई बातचीत',
      welcomeMessage:
        'नमस्ते किसान भाई! मैं AI किसान मित्र हूँ। बिहार में खरीफ, रबी या सब्ज़ी की खेती से जुड़ा कोई भी सवाल पूछें, या अपनी जाँच रिपोर्ट पर आगे की सलाह लें।',
      quickPrompts: [
        'धान में भूरा धब्बा रोग से बचाव के सुरक्षित उपाय क्या हैं?',
        'गेहूँ में पहली सिंचाई (CRI अवस्था) कब करनी चाहिए?',
        'सब्जियों में माहू/चेपा कीट के लिए नीम आधारित उपाय बताएं',
        'तेज़ बारिश के बाद खेत में जलजमाव से फसल कैसे बचाएं?',
      ],
      errorBanner: 'अभी सलाहकार से संपर्क नहीं हो पा रहा है।',
    },
    tips: {
      sectionTitle: 'ऑफ़लाइन खेती सुझाव (बिहार)',
      sectionSubtitle:
        'यह जानकारी आपके फ़ोन में सुरक्षित रहती है ताकि कम नेटवर्क वाले गाँवों में भी पढ़ी जा सके।',
      offlineBadge: 'ऑफ़लाइन उपलब्ध',
      searchPlaceholder: 'फसल, कीट या सुझाव खोजें...',
      filters: {
        all: 'सभी सुझाव',
        kharif: 'खरीफ (धान / मक्का)',
        rabi: 'रबी (गेहूँ / सरसों)',
        vegetables: 'सब्जियाँ व फल',
        soil: 'मिट्टी व सुरक्षित देखभाल',
      },
      emptySearch: 'आपकी खोज से मिलता कोई सुझाव नहीं मिला।',
      actionStepsLabel: 'खेत में करने योग्य बातें',
    },
    history: {
      sectionTitle: 'सहेजी गई फसल रिपोर्ट (ऑफ़लाइन)',
      sectionSubtitle:
        'हाल की जाँच रिपोर्ट फ़ोन में सुरक्षित रहती हैं ताकि आप कृषि विज्ञान केंद्र (KVK) विशेषज्ञ को दिखा सकें।',
      emptyTitle: 'अभी कोई सहेजी गई रिपोर्ट नहीं है',
      emptyDesc: 'फसल फ़ोटो की जाँच करने के बाद रिपोर्ट यहाँ सहेजी जाएगी।',
      viewReport: 'रिपोर्ट खोलें',
      clearHistory: 'इतिहास मिटाएं',
    },
    footer: {
      disclaimer:
        'केवल प्रारंभिक सहायता के लिए: AI किसान मित्र प्रयोगशाला परीक्षण या प्रमाणित कृषि वैज्ञानिक की सलाह का विकल्प नहीं है। रासायनिक दवा की मात्रा हमेशा स्थानीय विशेषज्ञ से पूछकर ही तय करें।',
      helpline: 'किसान कॉल सेंटर (निःशुल्क): 1800-180-1551 · बिहार कृषि विभाग एवं KVK',
    },
  },
};
