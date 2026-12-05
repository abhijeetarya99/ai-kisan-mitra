import {OfflineFarmingTip} from '../types/agriculture';

export const OFFLINE_FARMING_TIPS: OfflineFarmingTip[] = [
  {
    id: 'paddy-brown-spot-blast',
    season: 'kharif',
    cropTag: {
      en: 'Rice (Paddy) · Kharif',
      hi: 'धान · खरीफ',
    },
    title: {
      en: 'Early Leaf Spot & Nitrogen Balance in Paddy',
      hi: 'धान में पत्ती धब्बा रोकथाम व संतुलित यूरिया',
    },
    summary: {
      en: 'Excess urea during cloudy humid weeks triggers leaf blast and brown spot across Bihar paddy belts. Split nitrogen doses and maintain clean bunds.',
      hi: 'बादल और नमी वाले दिनों में अधिक यूरिया डालने से धान में झुलसा व भूरा धब्बा बढ़ता है। नाइट्रोजन को किश्तों में दें और मेड़ साफ रखें।',
    },
    actionChecklist: {
      en: [
        'Inspect lower leaves twice a week at sunrise before dew dries.',
        'Avoid top-dressing urea when water is stagnant or leaves show wet lesions.',
        'Drain excess standing water temporarily if sheath blight appears near water line.',
      ],
      hi: [
        'सप्ताह में दो बार सुबह की रोशनी में निचली पत्तियों की जाँच करें।',
        'खेत में अधिक पानी भरे होने या पत्ती पर धब्बे दिखने पर यूरिया न डालें।',
        'शीथ ब्लाइट दिखे तो कुछ दिनों के लिए अतिरिक्त पानी खेत से निकाल दें।',
      ],
    },
  },
  {
    id: 'wheat-cri-irrigation',
    season: 'rabi',
    cropTag: {
      en: 'Wheat · Rabi',
      hi: 'गेहूँ · रबी',
    },
    title: {
      en: 'Critical 21-Day Crown Root Irrigation in Wheat',
      hi: 'गेहूँ में 21 दिन पर पहली (CRI) सिंचाई का महत्व',
    },
    summary: {
      en: 'In Bihar alluvial soils, missing the 20–25 day irrigation window reduces tillering and weakens plants against winter stress and termites.',
      hi: 'बिहार की दोमट मिट्टी में बुवाई के 20–25 दिन बाद पहली सिंचाई चूकने से कल्ले कम निकलते हैं और दीमक का प्रकोप बढ़ सकता है।',
    },
    actionChecklist: {
      en: [
        'Apply light, uniform irrigation 20–25 days after sowing (avoid flooding beds).',
        'Check yellowing streaks carefully to separate waterlogging from rust pustules.',
        'Use zero-tillage residue retention where available to preserve winter moisture.',
      ],
      hi: [
        'बुवाई के 20–25 दिन बाद हल्की व समान सिंचाई करें, खेत में पानी न भरने दें।',
        'पीलेपन की जांच करें कि यह जलजमाव से है या पीले रतुआ रोग से।',
        'नमी बचाने के लिए ज़ीरो-टिलेज व फसल अवशेष प्रबंधन अपनाएं।',
      ],
    },
  },
  {
    id: 'mustard-aphid-fog',
    season: 'rabi',
    cropTag: {
      en: 'Mustard · Rabi',
      hi: 'सरसों · रबी',
    },
    title: {
      en: 'Managing Mustard Aphids During January Fog',
      hi: 'जनवरी के कोहरे में सरसों में माहू (चेपा) नियंत्रण',
    },
    summary: {
      en: 'Cloudy cold spells in North and South Bihar accelerate aphid colonies on mustard flower shoots. Early mechanical removal prevents heavy spraying.',
      hi: 'जनवरी की ठंड व बदली में सरसों की फलियों और कोपलों पर माहू तेजी से फैलता है। शुरुआती रोकथाम से रासायनिक छिड़काव से बचा जा सकता है।',
    },
    actionChecklist: {
      en: [
        'Install 4–5 yellow sticky traps per acre at canopy height to monitor early arrival.',
        'Clip and destroy the first few heavily infested shoots away from the field.',
        'Spray diluted neem oil (Azadirachtin 1500 ppm) in late afternoon to protect honeybees.',
      ],
      hi: [
        'शुरुआती निगरानी के लिए प्रति एकड़ 4–5 पीले चिपचिपे ट्रैप लगाएं।',
        'सबसे पहले प्रभावित 2–4 टहनियों को तोड़कर खेत से दूर नष्ट करें।',
        'मधुमक्खियों की सुरक्षा के लिए नीम तेल का छिड़काव केवल शाम के समय करें।',
      ],
    },
  },
  {
    id: 'potato-late-blight',
    season: 'vegetables',
    cropTag: {
      en: 'Potato & Tomato · Winter',
      hi: 'आलू व टमाटर · शीतकालीन',
    },
    title: {
      en: 'Spotting Late Blight Before Rapid Spread',
      hi: 'आलू-टमाटर में झुलसा रोग की शुरुआती पहचान',
    },
    summary: {
      en: 'Persistent morning fog and night temperatures around 10–15°C can spread late blight across potato plots within 4–5 days.',
      hi: 'सुबह के घने कोहरे और 10–15°C रात के तापमान में पिछेती झुलसा 4–5 दिनों में पूरे खेत में फैल सकता है।',
    },
    actionChecklist: {
      en: [
        'Check undersides of leaves for pale white mildew rings around dark wet spots.',
        'Avoid sprinkler or late-evening irrigation during foggy days.',
        'Contact your nearest KVK immediately if water-soaked dark patches expand daily.',
      ],
      hi: [
        'पत्ती के निचले हिस्से में काले गीले धब्बों के किनारे सफेद फफूंद की जाँच करें।',
        'कोहरे वाले दिनों में शाम को या फव्वारे से सिंचाई करने से बचें।',
        'धब्बे रोज़ बढ़ते दिखें तो तुरंत नज़दीकी कृषि विज्ञान केंद्र (KVK) से संपर्क करें।',
      ],
    },
  },
  {
    id: 'maize-fall-armyworm',
    season: 'kharif',
    cropTag: {
      en: 'Maize · Kharif / Rabi',
      hi: 'मक्का · खरीफ / रबी',
    },
    title: {
      en: 'Whorl Inspection for Fall Armyworm in Maize',
      hi: 'मक्का के गाभे में फॉल आर्मीवर्म की पहचान',
    },
    summary: {
      en: 'Bihar winter and kharif maize both face whorl-feeding caterpillars. Sawdust-like frass inside the central whorl is the earliest field clue.',
      hi: 'बिहार के खरीफ और रबी मक्का दोनों में गाभे में सुंडी लग सकती है। बीच की पत्तियों में लकड़ी के बुरादे जैसा मल इसका पहला संकेत है।',
    },
    actionChecklist: {
      en: [
        'Look into the central leaf funnel of 20 random plants across the plot.',
        'Place pheromone traps early and encourage natural wasp/bird predators.',
        'Avoid mixing random pesticides; verify target-specific advice from KVK.',
      ],
      hi: [
        'खेत में 20 अलग-अलग पौधों के बीच के गाभे की पत्तियों को ध्यान से देखें।',
        'फेरोमोन ट्रैप लगाएं और खेत में पक्षियों के बैठने के लिए खूँटे (पर्च) लगाएं।',
        'बिना सलाह के कई दवाएं आपस में न मिलाएं; KVK से सही उपचार पूछें।',
      ],
    },
  },
  {
    id: 'safe-spraying-soil-health',
    season: 'soil',
    cropTag: {
      en: 'All Crops · Soil & Safety',
      hi: 'सभी फसलें · मिट्टी व सुरक्षा',
    },
    title: {
      en: 'Safe Spraying & Monsoon Drainage Basics',
      hi: 'सुरक्षित छिड़काव और खेत जल निकासी नियम',
    },
    summary: {
      en: 'Many yellow fields in North and East Bihar suffer from root oxygen loss after heavy rain rather than disease. Check soil drainage before spraying.',
      hi: 'उत्तर व पूर्वी बिहार में भारी बारिश के बाद कई बार रोग नहीं, बल्कि जड़ों में पानी भरने से फसल पीली पड़ती है। छिड़काव से पहले जल निकासी जांचें।',
    },
    actionChecklist: {
      en: [
        'Dig 6 inches near a yellow plant to check if soil is waterlogged or foul-smelling.',
        'Wear gloves, mask, and full sleeves whenever handling any agricultural spray.',
        'Never spray during strong midday wind or right before expected rainfall.',
      ],
      hi: [
        'पीले पौधे के पास 6 इंच मिट्टी खोदकर देखें कि जड़ में अधिक नमी या सड़न तो नहीं है।',
        'किसी भी छिड़काव के समय दस्ताने, मास्क और पूरी आस्तीन के कपड़े पहनें।',
        'तेज़ हवा, चिलचिलाती धूप या बारिश से ठीक पहले कभी छिड़काव न करें।',
      ],
    },
  },
];
