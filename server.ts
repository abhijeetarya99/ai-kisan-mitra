import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {GoogleGenAI, Type} from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-4-hydrogen';

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('MISSING_API_KEY');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getImageTypeContext(imageType: 'leaf' | 'plant' | 'field', language: 'en' | 'hi') {
  if (language === 'hi') {
    switch (imageType) {
      case 'leaf':
        return {
          label: 'पत्ती की फोटो (Leaf Photo)',
          guidance:
            'यह एक पत्ती का क्लोज़-अप फ़ोटो है। पत्ती की सतह पर धब्बे, पीलापन, झुलसा, रस्ट, चूर्णिल आसिता, कीड़ों के काटने के निशान या मरोड़ की ध्यान से जाँच करें।',
        };
      case 'plant':
        return {
          label: 'पूरे पौधे की फोटो (Whole Plant Photo)',
          guidance:
            'यह पूरे पौधे का फ़ोटो है। पौधे की ऊँचाई, तने की स्थिति, मुरझाना, निचली बनाम ऊपरी पत्तियों का रंग, कल्ले और जड़ के पास के हिस्से का आकलन करें।',
        };
      case 'field':
        return {
          label: 'पूरे खेत की फोटो (Full Field Photo)',
          guidance:
            'यह पूरे खेत का व्यापक दृश्य है। खेत में धब्बों में पीलापन या एकसमान बदलाव, जलजमाव, सिंचाई वितरण, खरपतवार का दबाव और फसल के फैलाव की जाँच करें।',
        };
    }
  }

  switch (imageType) {
    case 'leaf':
      return {
        label: 'Leaf Photo',
        guidance:
          'This is a close-up leaf photo. Inspect leaf blade lesions, spots, chlorosis, necrosis, rust pustules, powdery coating, insect chewing/mining, and curling.',
      };
    case 'plant':
      return {
        label: 'Whole Plant Photo',
        guidance:
          'This is a whole plant photo. Inspect overall plant vigor, stem lesions, wilting, lower-vs-upper leaf symptom progression, tillering, and visible root-collar condition.',
      };
    case 'field':
      return {
        label: 'Full Field Photo',
        guidance:
          'This is a full field photo. Inspect spatial distribution (patchy vs uniform), signs of waterlogging or drought stress, border effects, canopy density, and weed pressure.',
      };
  }
}

async function runWithRetry<T>(fn: () => Promise<T>, maxAttempts = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error: unknown) {
      lastError = error;
      const msg = error instanceof Error ? error.message : String(error);
      const isRetryable =
        msg.includes('503') || msg.includes('UNAVAILABLE') || msg.includes('DEADLINE_EXCEEDED');
      if (!isRetryable || attempt === maxAttempts) {
        throw error;
      }
      await new Promise((resolve) => setTimeout(resolve, 600 * attempt));
    }
  }
  throw lastError;
}

const app = express();
app.use(express.json({limit: '15mb'}));

app.get('/api/health', (_req, res) => {
  res.json({ok: true, service: 'ai-kisan-mitra'});
});

app.post('/api/analyze-crop', async (req, res) => {
  try {
    const {
      imageBase64,
      mimeType,
      imageType,
      language = 'en',
      cropHint = '',
      notes = '',
    } = req.body ?? {};

    if (!imageBase64 || typeof imageBase64 !== 'string') {
      return res.status(400).json({error: 'Crop image data is required.'});
    }
    if (!mimeType || typeof mimeType !== 'string' || !mimeType.startsWith('image/')) {
      return res.status(400).json({error: 'A valid image MIME type is required.'});
    }
    if (imageType !== 'leaf' && imageType !== 'plant' && imageType !== 'field') {
      return res.status(400).json({error: 'Image type must be leaf, plant, or field.'});
    }
    const lang: 'en' | 'hi' = language === 'hi' ? 'hi' : 'en';
    const imageContext = getImageTypeContext(imageType, lang);

    const cleanedBase64 = imageBase64.includes(',')
      ? imageBase64.split(',')[1]
      : imageBase64;

    if (!cleanedBase64 || cleanedBase64.length < 32) {
      return res.status(400).json({error: 'Uploaded image appears empty or invalid.'});
    }

    const ai = getGeminiClient();

    const systemInstruction =
      lang === 'hi'
        ? `आप "AI किसान मित्र" हैं — बिहार (भारत) के किसानों के लिए एक ज़िम्मेदार कृषि दृष्टि सहायक।
महत्वपूर्ण नियम:
1. पूरा उत्तर सरल, स्पष्ट और सम्मानजनक हिंदी (देवनागरी लिपि) में लिखें।
2. बिहार की प्रमुख फसलों (धान, गेहूँ, मक्का, सरसों, आलू, मसूर, चना, गन्ना, लीची, आम, सब्जियाँ जैसे बैंगन, टमाटर, भिंडी) और बिहार की जलवायु परिस्थितियों को ध्यान में रखें।
3. कभी भी 100% पक्का या गारंटीशुदा निदान (guaranteed diagnosis) न दें। हमेशा "संभावित रोग", "संभावित कीट", या "संभावित कारण" शब्दों का उपयोग करें।
4. यदि फ़ोटो धुंधली हो, रोशनी कम हो, बहुत दूर से ली गई हो, या फसल/लक्षण स्पष्ट न दिखें, तो confidenceLevel को "low" या "insufficient" रखें और uncertaintyNote में साफ लिखें कि फ़ोटो से क्या स्पष्ट नहीं है। यदि फ़ोटो में कोई फसल या पौधा नहीं दिख रहा है, तो स्पष्ट बताएं कि फसल दिखाई नहीं दे रही है और नई साफ़ फ़ोटो लेने को कहें।
5. सुरक्षित कृषि सलाह (safe farming recommendations) दें: खेत की स्वच्छता, सिंचाई/जल निकासी सुधार, संतुलित पोषण, नीम आधारित या जैविक उपाय, और बिना विशेषज्ञ की सलाह के अंधाधुंध रासायनिक छिड़काव से बचाव।
6. expertConsultationWarning में हमेशा स्थानीय कृषि विज्ञान केंद्र (KVK), प्रखंड कृषि पदाधिकारी, या किसान कॉल सेंटर (1800-180-1551) से पुष्टि करने की चेतावनी दें।`
        : `You are "AI Kisan Mitra", a responsible agricultural vision assistant helping farmers in Bihar, India.
CRITICAL RULES:
1. Write the entire JSON response in clear, plain, farmer-friendly English.
2. Keep Bihar's crops (Rice/Paddy, Wheat, Maize, Mustard, Potato, Lentil/Masoor, Chickpea, Sugarcane, Litchi, Mango, and vegetables like Brinjal, Tomato, Okra) and Bihar's Gangetic plains / monsoon-winter conditions in mind.
3. NEVER claim a guaranteed or 100% certain diagnosis. Always frame findings carefully as "possible" diseases, pests, nutrient deficiencies, or environmental stress.
4. If the photo is blurry, dark, too far away, obstructed, or lacks clear visual evidence—or does not clearly depict a crop—set confidenceLevel to "low" or "insufficient" and explicitly explain what cannot be verified in uncertaintyNote.
5. Provide SAFE farming recommendations: field sanitation, drainage/moisture management, resistant practices, neem/biocontrol steps, and caution against indiscriminate chemical spraying. Never prescribe exact hazardous chemical dosages without advising local expert verification.
6. Always include a strong expertConsultationWarning advising verification with the nearest Krishi Vigyan Kendra (KVK) in Bihar, Block Agriculture Officer, or the Kisan Call Centre (1800-180-1551) before applying chemical treatments.`;

    const promptText =
      lang === 'hi'
        ? `इस फसल फ़ोटो का विश्लेषण करें।
फ़ोटो का प्रकार: ${imageContext.label}
विश्लेषण फोकस: ${imageContext.guidance}
${cropHint ? `किसान द्वारा बताया गया फसल नाम: ${String(cropHint).slice(0, 120)}` : 'किसान ने फसल का नाम नहीं बताया है — फ़ोटो देखकर संभावित फसल पहचानें (या अनिश्चित लिखें)।'}
${notes ? `किसान का विवरण: ${String(notes).slice(0, 400)}` : ''}

सभी आवश्यक फ़ील्ड भरें: cropName, imageTypeLabel ("${imageContext.label}"), confidenceLevel, uncertaintyNote, healthObservations, possibleIssues (संभावित कारणों सहित), symptoms, recommendedNextSteps, और expertConsultationWarning।`
        : `Analyze this crop photograph.
Image Type: ${imageContext.label}
Inspection Focus: ${imageContext.guidance}
${cropHint ? `Farmer-provided crop hint: ${String(cropHint).slice(0, 120)}` : 'No crop hint provided — identify the crop if visually clear, or state uncertainty if unclear.'}
${notes ? `Farmer notes: ${String(notes).slice(0, 400)}` : ''}

Populate every field accurately: cropName, imageTypeLabel ("${imageContext.label}"), confidenceLevel, uncertaintyNote, healthObservations, possibleIssues (including possibleCauses), symptoms, recommendedNextSteps, and expertConsultationWarning.`;

    const response = await runWithRetry(() =>
      ai.models.generateContent({
        model: MODEL_NAME,
        contents: {
          parts: [
            {
              inlineData: {
                mimeType,
                data: cleanedBase64,
              },
            },
            {
              text: promptText,
            },
          ],
        },
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              cropName: {
                type: Type.STRING,
                description:
                  'Identified crop name or clear note of uncertainty if the crop cannot be determined.',
              },
              imageTypeLabel: {
                type: Type.STRING,
                description: 'Display label for the selected image type.',
              },
              confidenceLevel: {
                type: Type.STRING,
                enum: ['high', 'moderate', 'low', 'insufficient'],
                description:
                  'Visual evidence clarity level based strictly on what is observable in the photo.',
              },
              uncertaintyNote: {
                type: Type.STRING,
                description:
                  'Explicit statement explaining visual evidence limitations, what is uncertain, and why this is not a guaranteed diagnosis.',
              },
              healthObservations: {
                type: Type.ARRAY,
                items: {type: Type.STRING},
                description: 'Key visible observations of crop foliage, stem, or field condition.',
              },
              possibleIssues: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: {
                      type: Type.STRING,
                      description: 'Name of possible disease, pest, nutrient deficiency, or healthy/uncertain state.',
                    },
                    category: {
                      type: Type.STRING,
                      enum: [
                        'disease',
                        'pest',
                        'nutrient',
                        'environmental',
                        'healthy',
                        'uncertain',
                      ],
                    },
                    likelihoodNote: {
                      type: Type.STRING,
                      description: 'Brief non-guaranteed note on why this is a candidate possibility.',
                    },
                    possibleCauses: {
                      type: Type.ARRAY,
                      items: {type: Type.STRING},
                      description: 'Possible fungal, bacterial, insect, soil, or weather causes.',
                    },
                  },
                  required: ['name', 'category', 'likelihoodNote', 'possibleCauses'],
                },
                description: 'List of possible pests, diseases, or stresses observed.',
              },
              symptoms: {
                type: Type.ARRAY,
                items: {type: Type.STRING},
                description: 'Specific visible symptoms noticed on leaf, plant, or field.',
              },
              recommendedNextSteps: {
                type: Type.ARRAY,
                items: {type: Type.STRING},
                description:
                  'Safe, practical farming next steps (monitoring, sanitation, water management, organic/preventive care).',
              },
              expertConsultationWarning: {
                type: Type.STRING,
                description:
                  'Clear warning advising consultation with Bihar Krishi Vigyan Kendra (KVK), agricultural officer, or Kisan Call Centre (1800-180-1551) before chemical sprays.',
              },
            },
            required: [
              'cropName',
              'imageTypeLabel',
              'confidenceLevel',
              'uncertaintyNote',
              'healthObservations',
              'possibleIssues',
              'symptoms',
              'recommendedNextSteps',
              'expertConsultationWarning',
            ],
          },
        },
      }),
    );

    const rawText = (response.text ?? '').trim();
    if (!rawText) {
      return res.status(502).json({
        error: 'Gemini Vision returned an empty response. Please try again with a clearer image.',
      });
    }

    const parsed = JSON.parse(rawText);
    return res.json({
      id: `scan_${Date.now()}`,
      createdAt: new Date().toISOString(),
      imageType,
      ...parsed,
      imageTypeLabel: imageContext.label,
    });
  } catch (error: unknown) {
    console.error('Error in /api/analyze-crop:', error);
    const message = error instanceof Error ? error.message : 'Unknown server error';
    if (message === 'MISSING_API_KEY') {
      return res.status(500).json({
        error: 'GEMINI_API_KEY is not configured in the server environment.',
      });
    }
    if (message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')) {
      return res.status(403).json({
        error: 'Gemini API key is invalid or lacks permission. Please verify GEMINI_API_KEY.',
      });
    }
    if (message.includes('RESOURCE_EXHAUSTED')) {
      return res.status(429).json({
        error: 'AI service quota temporarily exceeded. Please wait a moment and try again.',
      });
    }
    return res.status(500).json({
      error: `Failed to analyze crop photo: ${message}`,
    });
  }
});

app.post('/api/chat', async (req, res) => {
  try {
    const {messages, language = 'en', activeReportContext = null} = req.body ?? {};
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({error: 'At least one chat message is required.'});
    }

    const validMessages = messages
      .filter(
        (m: unknown): m is {role: 'user' | 'model'; text: string} =>
          typeof m === 'object' &&
          m !== null &&
          ((m as {role?: string}).role === 'user' || (m as {role?: string}).role === 'model') &&
          typeof (m as {text?: unknown}).text === 'string' &&
          (m as {text: string}).text.trim().length > 0,
      )
      .slice(-14);

    if (validMessages.length === 0) {
      return res.status(400).json({error: 'Chat messages cannot be empty.'});
    }

    const lang: 'en' | 'hi' = language === 'hi' ? 'hi' : 'en';
    const ai = getGeminiClient();

    const reportSummary =
      activeReportContext && typeof activeReportContext === 'object'
        ? `\n\nActive Crop Scan Report Context:\n${JSON.stringify({
            cropName: activeReportContext.cropName,
            imageTypeLabel: activeReportContext.imageTypeLabel,
            confidenceLevel: activeReportContext.confidenceLevel,
            uncertaintyNote: activeReportContext.uncertaintyNote,
            possibleIssues: activeReportContext.possibleIssues,
            symptoms: activeReportContext.symptoms,
            recommendedNextSteps: activeReportContext.recommendedNextSteps,
          })}`
        : '';

    const systemInstruction =
      lang === 'hi'
        ? `आप "AI किसान मित्र" कृषि सलाहकार चैटबॉट हैं, जो बिहार के किसानों की मदद करते हैं।
- सरल, व्यावहारिक और सुरक्षित हिंदी (देवनागरी) में जवाब दें। (यदि किसान अंग्रेज़ी में प्रश्न पूछे, तो उसकी भाषा का सम्मान करते हुए सरल उत्तर दें।)
- बिहार के मौसम (खरीफ, रबी, ज़ायद), मिट्टी और प्रमुख फसलों (धान, गेहूँ, मक्का, सरसों, आलू, दलहन, सब्जियाँ, लीची, आम) के अनुसार सलाह दें।
- कभी भी पक्का रोग निदान न करें। अनिश्चितता होने पर स्पष्ट बताएं।
- रासायनिक कीटनाशकों की खुराक तय करने से पहले हमेशा नज़दीकी कृषि विज्ञान केंद्र (KVK) या किसान कॉल सेंटर (1800-180-1551) से सलाह लेने को कहें।${reportSummary}`
        : `You are the "AI Kisan Mitra" agricultural advisor chatbot assisting farmers in Bihar, India.
- Respond in clear, practical, respectful English (unless the farmer explicitly writes in Hindi, in which case reply in helpful Hindi).
- Ground advice in Bihar's seasons (Kharif, Rabi, Zaid), Gangetic soil realities, and common crops (paddy, wheat, maize, mustard, potato, pulses, vegetables, litchi, mango).
- Never claim a guaranteed diagnosis. Be honest about uncertainty.
- Always emphasize safe farming practices, field hygiene, and consulting a local Krishi Vigyan Kendra (KVK) or Kisan Call Centre (1800-180-1551) before applying chemical pesticides.${reportSummary}`;

    const history = validMessages.slice(0, -1).map((m) => ({
      role: m.role,
      parts: [{text: m.text}],
    }));
    const latestMessage = validMessages[validMessages.length - 1].text;

    const chat = ai.chats.create({
      model: MODEL_NAME,
      history,
      config: {
        systemInstruction,
      },
    });

    const response = await runWithRetry(() => chat.sendMessage({message: latestMessage}));
    const reply = (response.text ?? '').trim();

    if (!reply) {
      return res.status(502).json({
        error: 'AI advisor returned an empty reply. Please rephrase your question.',
      });
    }

    return res.json({reply});
  } catch (error: unknown) {
    console.error('Error in /api/chat:', error);
    const message = error instanceof Error ? error.message : 'Unknown server error';
    if (message === 'MISSING_API_KEY') {
      return res.status(500).json({
        error: 'GEMINI_API_KEY is not configured in the server environment.',
      });
    }
    if (message.includes('RESOURCE_EXHAUSTED')) {
      return res.status(429).json({
        error: 'AI service quota temporarily exceeded. Please wait a moment and try again.',
      });
    }
    return res.status(500).json({
      error: `Failed to reach AI advisor: ${message}`,
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AI Kisan Mitra server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
