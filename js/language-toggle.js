(() => {
  const translations = new Map(Object.entries({
    "Toggle navigation": "नेविगेशन खोलें या बंद करें",
    "Home": "होम",
    "Skills & Tools": "कौशल और टूल",
    "Education & Learning": "शिक्षा और सीखना",
    "Social Profiles": "सोशल प्रोफ़ाइल",
    "Games": "गेम्स",
    "Game": "गेम",
    "About": "परिचय",
    "Skills": "कौशल",
    "Experience": "अनुभव",
    "Projects": "प्रोजेक्ट",
    "Education": "शिक्षा",
    "Social": "सोशल",
    "Contact": "संपर्क",
    "Welcome": "स्वागत",
    "All games": "सभी गेम",
    "← All games": "← सभी गेम",
    "Open game": "गेम खोलें",
    "Play Games": "गेम खेलें",
    "Portfolio pages": "पोर्टफोलियो के पेज",
    "Select language": "भाषा चुनें",
    "Choose a game": "एक गेम चुनें",
    "Go to the welcome page": "स्वागत पेज पर जाएँ",
    "Go to the first welcome page": "पहले स्वागत पेज पर जाएँ",
    "Good day. Activate to continue to the portfolio.": "पोर्टफोलियो पर जाने के लिए सक्रिय करें।",
    "Good morning": "सुप्रभात",
    "Good afternoon": "नमस्कार",
    "Good evening": "शुभ संध्या",
    "Good day": "नमस्कार",
    "Hey, I am Imran Ahmad.": "नमस्ते, मैं इमरान अहमद हूँ।",
    "Hey, I am": "नमस्ते, मैं",
    "Are you interested in my profile? Click Next to explore my skills, experience, education and more.": "क्या आप मेरी प्रोफ़ाइल देखना चाहते हैं? मेरे कौशल, अनुभव, शिक्षा और अन्य जानकारी के लिए आगे बढ़ें।",
    "Click Next": "आगे बढ़ें",
    "Tap or click anywhere to skip": "आगे जाने के लिए कहीं भी टैप या क्लिक करें",
    "Portfolio overview": "पोर्टफोलियो का परिचय",
    "About me": "मेरे बारे में",
    "Skills and tools": "कौशल और टूल",
    "Work experience": "कार्य अनुभव",
    "Project details": "प्रोजेक्ट की जानकारी",
    "Education details": "शिक्षा की जानकारी",
    "Connect with me": "मुझसे जुड़ें",
    "Get in touch": "संपर्क करें",
    "SALESFORCE DEVELOPER · PORTFOLIO": "सेल्सफोर्स डेवलपर · पोर्टफोलियो",
    "Hi, I'm Imran Ahmad.": "नमस्ते, मैं इमरान अहमद हूँ।",
    "Hi, I'm": "नमस्ते, मैं",
    "I'm a Salesforce Developer with internship experience in Salesforce Administration, Apex, SOQL, Lightning Web Components and Automation. I enjoy learning new technologies and building practical solutions.": "मैं सेल्सफोर्स डेवलपर हूँ और मुझे Salesforce Administration, Apex, SOQL, Lightning Web Components और Automation में इंटर्नशिप का अनुभव है। मुझे नई तकनीकें सीखना और उपयोगी समाधान बनाना पसंद है।",
    "Explore Projects": "प्रोजेक्ट देखें",
    "My Profile": "मेरी प्रोफ़ाइल",
    "Contact Me": "संपर्क करें",
    "Search": "खोजें",
    "PROFILE SNAPSHOT": "प्रोफ़ाइल की झलक",
    "What I bring": "मेरी विशेषताएँ",
    "A quick overview of my current professional background.": "मेरी वर्तमान पेशेवर पृष्ठभूमि का संक्षिप्त परिचय।",
    "Salesforce": "सेल्सफोर्स",
    "Administration, Apex, SOQL, LWC and automation fundamentals.": "Administration, Apex, SOQL, LWC और ऑटोमेशन की बुनियादी जानकारी।",
    "Internship": "इंटर्नशिप",
    "Salesforce Developer Intern at Maincrafts Technology, February–May 2026.": "Maincrafts Technology में Salesforce Developer इंटर्न, फ़रवरी–मई 2026।",
    "BCA, Integral University, Lucknow (2023–2026).": "BCA, इंटीग्रल यूनिवर्सिटी, लखनऊ (2023–2026)।",
    "A LITTLE ABOUT ME": "मेरे बारे में",
    "About Me": "मेरे बारे में",
    "My background, interests and professional direction.": "मेरी पृष्ठभूमि, रुचियाँ और पेशेवर लक्ष्य।",
    "Who I am": "मैं कौन हूँ",
    "I am Imran Ahmad, a Salesforce Developer interested in building solutions that align with business requirements. My learning and practice areas include Salesforce Administration, Apex, SOQL, Lightning Web Components and Automation.": "मैं इमरान अहमद हूँ, सेल्सफोर्स डेवलपर। मुझे व्यावसायिक ज़रूरतों के अनुरूप समाधान बनाना पसंद है। मैं Salesforce Administration, Apex, SOQL, Lightning Web Components और Automation सीखता और उन पर अभ्यास करता हूँ।",
    "I value problem-solving, debugging and continuously learning new Salesforce technologies.": "मैं समस्या-समाधान, डीबगिंग और सेल्सफोर्स की नई तकनीकें लगातार सीखने को महत्व देता हूँ।",
    "Career focus": "करियर का लक्ष्य",
    "I am looking to grow as a Salesforce Developer by contributing to real-world projects, improving my development skills and learning from experienced teams.": "मैं वास्तविक प्रोजेक्ट्स में योगदान देकर, अपने डेवलपमेंट कौशल सुधारकर और अनुभवी टीमों से सीखकर Salesforce Developer के रूप में आगे बढ़ना चाहता हूँ।",
    "This portfolio presents the education, internship and skills listed in my resume.": "इस पोर्टफोलियो में मेरे बायोडाटा में दी गई शिक्षा, इंटर्नशिप और कौशल शामिल हैं।",
    "WHAT I WORK WITH": "मेरे तकनीकी कौशल",
    "Skills & Tools": "कौशल और टूल",
    "Technologies and tools listed in my resume.": "मेरे बायोडाटा में दी गई तकनीकें और टूल।",
    "Salesforce Development": "सेल्सफोर्स डेवलपमेंट",
    "Salesforce Administration": "सेल्सफोर्स एडमिनिस्ट्रेशन",
    "Salesforce Admin Automation": "सेल्सफोर्स एडमिन और ऑटोमेशन",
    "Web Development": "वेब डेवलपमेंट",
    "Tools": "टूल",
    "Languages": "भाषाएँ",
    "PROFESSIONAL JOURNEY": "पेशेवर सफ़र",
    "Internship experience from my resume.": "मेरे बायोडाटा में दिया गया इंटर्नशिप अनुभव।",
    "Salesforce Developer Intern": "सेल्सफोर्स डेवलपर इंटर्न",
    "Maincrafts Technology": "Maincrafts Technology",
    "Worked with Salesforce Administration, Apex, SOQL and LWC.": "Salesforce Administration, Apex, SOQL और LWC पर काम किया।",
    "Worked on frontend and backend Salesforce development tasks in a professional environment.": "पेशेवर माहौल में फ्रंटएंड और बैकएंड सेल्सफोर्स डेवलपमेंट के काम किए।",
    "Assisted in building, testing, debugging and improving Salesforce features.": "सेल्सफोर्स सुविधाएँ बनाने, जाँचने, डीबग करने और बेहतर बनाने में सहयोग किया।",
    "Please verify the official company spelling and dates before publishing.": "प्रकाशित करने से पहले कंपनी की आधिकारिक वर्तनी और तारीखें जाँच लें।",
    "HANDS-ON WORK": "व्यावहारिक काम",
    "I'm currently preparing project work to showcase here.": "मैं यहाँ दिखाने के लिए अपने प्रोजेक्ट तैयार कर रहा हूँ।",
    "Projects coming soon": "प्रोजेक्ट जल्द आ रहे हैं",
    "No completed projects were provided for this portfolio yet. I have intentionally not invented project names or claims.": "इस पोर्टफोलियो के लिए अभी कोई पूरा प्रोजेक्ट उपलब्ध नहीं कराया गया है। इसलिए प्रोजेक्ट के नाम या दावे गढ़े नहीं गए हैं।",
    "When you complete a Salesforce or web development project, add its problem statement, features, technologies, screenshots and live demo links here.": "सेल्सफोर्स या वेब डेवलपमेंट प्रोजेक्ट पूरा होने पर उसकी समस्या, सुविधाएँ, तकनीकें, स्क्रीनशॉट और लाइव डेमो लिंक यहाँ जोड़ें।",
    "ACADEMIC BACKGROUND": "शैक्षणिक पृष्ठभूमि",
    "Education & Learning": "शिक्षा और सीखना",
    "Qualifications listed in my resume.": "मेरे बायोडाटा में दी गई योग्यताएँ।",
    "Bachelor of Computer Applications (BCA)": "बैचलर ऑफ कंप्यूटर एप्लिकेशन्स (BCA)",
    "Integral University, Lucknow": "इंटीग्रल यूनिवर्सिटी, लखनऊ",
    "Intermediate": "इंटरमीडिएट",
    "High School": "हाई स्कूल",
    "U.P. Board": "उत्तर प्रदेश बोर्ड",
    "Salesforce Trailhead": "Salesforce Trailhead",
    "Explore my Salesforce learning profile and badges.": "मेरी सेल्सफोर्स लर्निंग प्रोफ़ाइल और बैज देखें।",
    "Visit Trailhead ↗": "Trailhead देखें ↗",
    "FIND ME ONLINE": "मुझे ऑनलाइन खोजें",
    "Social Profiles": "सोशल प्रोफ़ाइल",
    "Professional, coding and personal profiles. Links open in a new tab.": "पेशेवर, कोडिंग और निजी प्रोफ़ाइल। लिंक नए टैब में खुलेंगे।",
    "Professional profile": "पेशेवर प्रोफ़ाइल",
    "Salesforce learning profile": "सेल्सफोर्स लर्निंग प्रोफ़ाइल",
    "Personal profile": "निजी प्रोफ़ाइल",
    "Social profile": "सोशल प्रोफ़ाइल",
    "LET'S CONNECT": "आइए जुड़ें",
    "For Salesforce opportunities, collaboration or professional conversations.": "सेल्सफोर्स के अवसरों, सहयोग या पेशेवर बातचीत के लिए।",
    "Email": "ईमेल",
    "Location": "स्थान",
    "LinkedIn": "लिंक्डइन",
    "Connect on LinkedIn ↗": "लिंक्डइन पर जुड़ें ↗",
    "Phone number is not displayed publicly . Contact me via email or LinkedIn.": "फ़ोन नंबर सार्वजनिक रूप से नहीं दिखाया गया है। ईमेल या लिंक्डइन से संपर्क करें।",
    "Phone number is not displayed publicly .": "फ़ोन नंबर सार्वजनिक रूप से नहीं दिखाया गया है।",
    "Contact me via email or LinkedIn.": "ईमेल या लिंक्डइन से संपर्क करें।",
    "link not added yet": "लिंक अभी नहीं जोड़ा गया है",
    "Ask me Something for Salesforce": "सेल्सफोर्स के बारे में पूछें",
    "Your name": "आपका नाम",
    "Your email": "आपका ईमेल",
    "Message": "संदेश",
    "Send Me ↗": "भेजें ↗",
    "Enter your name": "अपना नाम लिखें",
    "Write your message...": "अपना संदेश लिखें...",
    "Search Imran's profile": "इमरान की प्रोफ़ाइल खोजें",
    "Search my profile...": "मेरी प्रोफ़ाइल खोजें...",
    "Welcome Page": "स्वागत पेज",
    "Welcome screen and portfolio links.": "स्वागत स्क्रीन और पोर्टफोलियो लिंक।",
    "Game Arcade": "गेम आर्केड",
    "Dedicated pages for math, Salesforce quizzes, general knowledge, word search and aptitude reasoning.": "गणित, सेल्सफोर्स क्विज़, सामान्य ज्ञान, शब्द खोज और तर्कशक्ति के अलग-अलग पेज।",
    "Profile introduction and Salesforce background.": "प्रोफ़ाइल परिचय और सेल्सफोर्स की पृष्ठभूमि।",
    "Background, interests, and career focus.": "पृष्ठभूमि, रुचियाँ और करियर का लक्ष्य।",
    "Salesforce, web development, tools, and languages.": "सेल्सफोर्स, वेब डेवलपमेंट, टूल और भाषाएँ।",
    "Internship experience and work experience.": "इंटर्नशिप और कार्य अनुभव।",
    "Salesforce Developer internship and work experience.": "सेल्सफोर्स डेवलपर की इंटर्नशिप और कार्य अनुभव।",
    "Project portfolio and work in progress.": "प्रोजेक्ट पोर्टफोलियो और जारी काम।",
    "BCA, school education, and Salesforce Trailhead.": "BCA, स्कूली शिक्षा और Salesforce Trailhead।",
    "LinkedIn, Trailhead, Instagram, and Facebook.": "LinkedIn, Trailhead, Instagram और Facebook।",
    "Contact details and professional enquiries.": "संपर्क जानकारी और पेशेवर पूछताछ।",
    "No matches found. Try searching for skills, education, internship, or contact.": "कोई परिणाम नहीं मिला। कौशल, शिक्षा, इंटर्नशिप या संपर्क खोजें।",
    "Take a break and test your skills": "थोड़ा विराम लें और अपने कौशल आज़माएँ",
    "TAKE A BREAK AND TEST YOUR SKILLS": "थोड़ा विराम लें और अपने कौशल आज़माएँ",
    "Choose a game to open its own page, with a design and challenges made for that game.": "हर गेम के लिए बनाए गए अलग पेज, डिज़ाइन और चुनौतियों में से चुनें।",
    "Quick Math": "तेज़ गणित",
    "Keep solving fresh addition, subtraction and multiplication questions.": "जोड़, घटाव और गुणा के नए सवाल हल करते रहें।",
    "Before & After Trigger": "Before और After Trigger",
    "Practice Salesforce trigger timing with a changing 100-question bank.": "100 बदलते सवालों से सेल्सफोर्स ट्रिगर का सही समय चुनने का अभ्यास करें।",
    "SOQL Query Game": "SOQL क्वेरी गेम",
    "Build your query skills with 100 exact-match challenges.": "100 सवालों से SOQL क्वेरी का अभ्यास करें।",
    "Apex Logic Puzzle": "Apex लॉजिक पहेली",
    "Practice Apex coding logic with 100 short challenges.": "100 छोटी चुनौतियों से Apex कोडिंग लॉजिक का अभ्यास करें।",
    "General Knowledge": "सामान्य ज्ञान",
    "Explore over 100 questions across geography, science and space.": "भूगोल, विज्ञान और अंतरिक्ष के 100 से अधिक सवाल हल करें।",
    "Word Search": "शब्द खोज",
    "Find six hidden words in each of 100+ changing puzzles.": "100 से अधिक बदलती पहेलियों में हर बार छह छिपे शब्द खोजें।",
    "Aptitude & Logical Reasoning": "एप्टीट्यूड और तार्किक क्षमता",
    "Challenge yourself with number patterns, letter series and reasoning.": "संख्या पैटर्न, अक्षर श्रृंखला और तर्क के सवालों से खुद को चुनौती दें।",
    "Quick Math · Unlimited rounds": "तेज़ गणित · अनगिनत राउंड",
    "Quick Math Challenge": "तेज़ गणित चुनौती",
    "Sharpen your arithmetic with fresh addition, subtraction and multiplication questions.": "जोड़, घटाव और गुणा के नए सवालों से गणना तेज़ करें।",
    "Solve at your pace": "अपनी गति से हल करें",
    "Your next question": "आपका अगला सवाल",
    "Your answer": "आपका जवाब",
    "Check answer": "जवाब जाँचें",
    "Next question": "अगला सवाल",
    "Trigger Timing Challenge": "ट्रिगर समय चुनौती",
    "Which event fits?": "कौन-सा इवेंट सही है?",
    "Trigger timing challenge": "ट्रिगर समय चुनौती",
    "Salesforce · 100 questions": "सेल्सफोर्स · 100 सवाल",
    "Choose the right trigger event for each record scenario and build your Salesforce fundamentals.": "हर रिकॉर्ड स्थिति के लिए सही ट्रिगर इवेंट चुनें और सेल्सफोर्स की बुनियाद मज़बूत करें।",
    "SOQL Query Lab": "SOQL क्वेरी लैब",
    "Salesforce · 100 queries": "सेल्सफोर्स · 100 क्वेरी",
    "Read the task, compare query syntax and select the exact-match SOQL statement.": "काम समझें, क्वेरी का सिंटैक्स देखें और सही SOQL स्टेटमेंट चुनें।",
    "Query builder practice": "क्वेरी बनाने का अभ्यास",
    "Choose the correct query": "सही क्वेरी चुनें",
    "Apex code challenge": "Apex कोड चुनौती",
    "What does the code return?": "कोड का परिणाम क्या होगा?",
    "Apex · 100 challenges": "Apex · 100 चुनौतियाँ",
    "Salesforce · 100 challenges": "सेल्सफोर्स · 100 चुनौतियाँ",
    "Predict the result of short Apex expressions and sharpen your coding logic.": "छोटे Apex एक्सप्रेशन का परिणाम बताकर अपनी कोडिंग लॉजिक बेहतर करें।",
    "General Knowledge Quiz": "सामान्य ज्ञान क्विज़",
    "Explore · 100+ questions": "ज्ञान-विस्तार · 100+ सवाल",
    "Travel through geography, science, landmarks and space in a quick-fire quiz.": "तेज़ क्विज़ में भूगोल, विज्ञान, प्रसिद्ध स्थानों और अंतरिक्ष के सवाल हल करें।",
    "Knowledge challenge": "ज्ञान चुनौती",
    "Test what you know": "अपना ज्ञान परखें",
    "Word Search · Endless puzzles": "शब्द खोज · अनगिनत पहेलियाँ",
    "Find the Hidden Words": "छिपे हुए शब्द खोजें",
    "Find six coding and Salesforce terms in each generated grid. Words run across rows, in either direction.": "हर ग्रिड में कोडिंग और सेल्सफोर्स के छह शब्द खोजें। शब्द पंक्तियों में दोनों दिशाओं में हो सकते हैं।",
    "Puzzle round": "पहेली राउंड",
    "Scan the letter grid": "अक्षरों की ग्रिड देखें",
    "Clear selection": "चयन साफ़ करें",
    "Aptitude · 100 questions": "एप्टीट्यूड · 100 सवाल",
    "Spot the pattern, think a step ahead and sharpen your number and letter reasoning.": "पैटर्न पहचानें, अगला कदम सोचें और संख्या व अक्षर तर्क बेहतर करें।",
    "Reasoning challenge": "तर्कशक्ति चुनौती",
    "What comes next?": "आगे क्या आएगा?",
    "Score:": "स्कोर:",
    "Correct! Nice work.": "सही! बहुत बढ़िया।",
    "Not quite — try again.": "अभी सही नहीं। फिर कोशिश करें।",
    "Enter your answer to check it.": "जवाब जाँचने के लिए उसे लिखें।",
    "Please enter a whole number.": "कृपया पूर्ण संख्या लिखें।",
    "Found": "मिल गया",
    "Great job—you found every word!": "बहुत बढ़िया—आपने सभी शब्द ढूँढ़ लिए!",
    "Selection cleared.": "चयन साफ़ कर दिया गया।",
    "Play again": "फिर खेलें",
    "See results": "नतीजे देखें",
    "Quiz complete!": "क्विज़ पूरा हुआ!",
    "Question complete!": "सवाल पूरे हुए!",
    "words to find": "खोजने वाले शब्द",
    "Word search letter grid": "शब्द खोज अक्षर ग्रिड",
    "Words to find": "खोजने वाले शब्द",
    "before insert": "before insert (नया रिकॉर्ड सेव होने से पहले)",
    "before update": "before update (रिकॉर्ड अपडेट होने से पहले)",
    "before delete": "before delete (रिकॉर्ड हटाने से पहले)",
    "after insert": "after insert (नया रिकॉर्ड सेव होने के बाद)",
    "after update": "after update (रिकॉर्ड अपडेट होने के बाद)",
    "A before insert trigger can change field values before Salesforce saves a new record.": "before insert ट्रिगर Salesforce में नया रिकॉर्ड सेव होने से पहले फ़ील्ड की वैल्यू बदल सकता है।",
    "A before update trigger can adjust field values before the update is committed.": "before update ट्रिगर बदलाव सेव होने से पहले फ़ील्ड की वैल्यू ठीक कर सकता है।",
    "An after insert trigger runs after the record has been saved and assigned an Id.": "after insert ट्रिगर रिकॉर्ड सेव होने और उसे Id मिलने के बाद चलता है।",
    "An after update trigger is suitable for actions that should happen after an update is saved.": "after update ट्रिगर उन कामों के लिए है जिन्हें अपडेट सेव होने के बाद करना चाहिए।",
    "A before delete trigger can add an error and stop a record from being deleted.": "before delete ट्रिगर त्रुटि दिखाकर रिकॉर्ड को हटने से रोक सकता है।",
    "SOQL uses SELECT fields FROM object WHERE field = 'value' for an exact text match.": "सटीक टेक्स्ट खोजने के लिए SOQL में SELECT fields FROM object WHERE field = 'value' का उपयोग करें।",
    "Apex evaluates the addition expression and assigns its sum to total.": "Apex जोड़ का हिसाब करके उसका परिणाम total में रखता है।",
    "Apex code challenge": "Apex कोड चुनौती",
    "Question complete!": "सवाल पूरे हुए!",
    "New portfolio enquiry": "पोर्टफोलियो के बारे में नई पूछताछ",
    "Imran Ahmad · Salesforce Developer Portfolio": "इमरान अहमद · सेल्सफोर्स डेवलपर पोर्टफोलियो",
    "Welcome | Imran Ahmad": "स्वागत | इमरान अहमद",
    "Home | Imran Ahmad": "होम | इमरान अहमद",
    "About | Imran Ahmad": "परिचय | इमरान अहमद",
    "Skills | Imran Ahmad": "कौशल | इमरान अहमद",
    "Experience | Imran Ahmad": "अनुभव | इमरान अहमद",
    "Projects | Imran Ahmad": "प्रोजेक्ट | इमरान अहमद",
    "Education | Imran Ahmad": "शिक्षा | इमरान अहमद",
    "Social | Imran Ahmad": "सोशल | इमरान अहमद",
    "Contact | Imran Ahmad": "संपर्क | इमरान अहमद",
    "Games | Imran Ahmad": "गेम्स | इमरान अहमद",
    "Quick Math | Imran Ahmad": "तेज़ गणित | इमरान अहमद",
    "Trigger Timing | Imran Ahmad": "ट्रिगर समय | इमरान अहमद",
    "SOQL Query Game | Imran Ahmad": "SOQL क्वेरी गेम | इमरान अहमद",
    "Apex Logic Puzzle | Imran Ahmad": "Apex लॉजिक पहेली | इमरान अहमद",
    "General Knowledge | Imran Ahmad": "सामान्य ज्ञान | इमरान अहमद",
    "Word Search | Imran Ahmad": "शब्द खोज | इमरान अहमद",
    "Aptitude & Logical Reasoning | Imran Ahmad": "एप्टीट्यूड और तार्किक क्षमता | इमरान अहमद",
  }));

  const urduTranslations = new Map(Object.entries({
    "Toggle navigation": "مینو کھولیں یا بند کریں",
    "Home": "صفحۂ اول",
    "Skills & Tools": "مہارتیں اور ٹولز",
    "Education & Learning": "تعلیم اور سیکھنا",
    "Social Profiles": "سوشل پروفائلز",
    "Games": "کھیل",
    "Game": "کھیل",
    "About": "تعارف",
    "Skills": "مہارتیں",
    "Experience": "تجربہ",
    "Projects": "منصوبے",
    "Education": "تعلیم",
    "Social": "سوشل",
    "Contact": "رابطہ",
    "Welcome": "خوش آمدید",
    "All games": "تمام کھیل",
    "← All games": "← تمام کھیل",
    "Open game": "کھیل کھولیں",
    "Play Games": "کھیلیں",
    "Portfolio pages": "پورٹ فولیو کے صفحات",
    "Select language": "زبان منتخب کریں",
    "Choose a game": "ایک کھیل منتخب کریں",
    "Go to the welcome page": "خوش آمدید کے صفحے پر جائیں",
    "Go to the first welcome page": "پہلے خوش آمدید صفحے پر جائیں",
    "Good morning": "صبح بخیر",
    "Good afternoon": "دوپہر بخیر",
    "Good evening": "شام بخیر",
    "Good day": "سلام",
    "Hey, I am": "السلام علیکم، میں",
    "Hi, I'm": "السلام علیکم، میں",
    "Hey, I am Imran Ahmad.": "السلام علیکم، میں عمران احمد ہوں۔",
    "Hi, I'm Imran Ahmad.": "السلام علیکم، میں عمران احمد ہوں۔",
    "Are you interested in my profile? Click Next to explore my skills, experience, education and more.": "کیا آپ میری پروفائل دیکھنا چاہتے ہیں؟ میری مہارتوں، تجربے، تعلیم اور مزید معلومات کے لیے اگلا دبائیں۔",
    "Click Next": "اگلا دبائیں",
    "Tap or click anywhere to skip": "آگے جانے کے لیے کہیں بھی ٹیپ یا کلک کریں",
    "Portfolio overview": "پورٹ فولیو کا جائزہ",
    "About me": "میرے بارے میں",
    "Skills and tools": "مہارتیں اور ٹولز",
    "Work experience": "کام کا تجربہ",
    "Project details": "منصوبے کی تفصیل",
    "Education details": "تعلیم کی تفصیل",
    "Connect with me": "مجھ سے رابطہ کریں",
    "Get in touch": "رابطہ کریں",
    "SALESFORCE DEVELOPER · PORTFOLIO": "سیلز فورس ڈیولپر · پورٹ فولیو",
    "I'm a Salesforce Developer with internship experience in Salesforce Administration, Apex, SOQL, Lightning Web Components and Automation. I enjoy learning new technologies and building practical solutions.": "میں سیلز فورس ڈیولپر ہوں اور مجھے Salesforce Administration، Apex، SOQL، Lightning Web Components اور Automation میں انٹرن شپ کا تجربہ ہے۔ مجھے نئی ٹیکنالوجیز سیکھنا اور عملی حل بنانا پسند ہے۔",
    "Explore Projects": "منصوبے دیکھیں",
    "My Profile": "میری پروفائل",
    "Contact Me": "مجھ سے رابطہ کریں",
    "Search": "تلاش کریں",
    "PROFILE SNAPSHOT": "پروفائل کا خلاصہ",
    "What I bring": "میری خصوصیات",
    "A quick overview of my current professional background.": "میرے موجودہ پیشہ ورانہ پس منظر کا مختصر جائزہ۔",
    "Salesforce": "سیلز فورس",
    "Administration, Apex, SOQL, LWC and automation fundamentals.": "Administration، Apex، SOQL، LWC اور automation کی بنیادی معلومات۔",
    "Internship": "انٹرن شپ",
    "Salesforce Developer Intern at Maincrafts Technology, February–May 2026.": "Maincrafts Technology میں Salesforce Developer انٹرن، فروری تا مئی 2026۔",
    "BCA, Integral University, Lucknow (2023–2026).": "BCA، Integral University، لکھنؤ (2023–2026)۔",
    "A LITTLE ABOUT ME": "میرے بارے میں",
    "About Me": "میرے بارے میں",
    "My background, interests and professional direction.": "میرا پس منظر، دلچسپیاں اور پیشہ ورانہ سمت۔",
    "Who I am": "میرا تعارف",
    "I am Imran Ahmad, a Salesforce Developer interested in building solutions that align with business requirements. My learning and practice areas include Salesforce Administration, Apex, SOQL, Lightning Web Components and Automation.": "میں عمران احمد ہوں، Salesforce Developer۔ مجھے کاروباری ضروریات کے مطابق حل بنانا پسند ہے۔ میں Salesforce Administration، Apex، SOQL، Lightning Web Components اور Automation سیکھتا اور ان پر کام کرتا ہوں۔",
    "I value problem-solving, debugging and continuously learning new Salesforce technologies.": "میں مسائل حل کرنے، debugging اور Salesforce کی نئی ٹیکنالوجیز مسلسل سیکھنے کو اہمیت دیتا ہوں۔",
    "Career focus": "پیشہ ورانہ مقصد",
    "I am looking to grow as a Salesforce Developer by contributing to real-world projects, improving my development skills and learning from experienced teams.": "میں حقیقی منصوبوں میں حصہ لے کر، اپنی development skills بہتر بنا کر اور تجربہ کار ٹیموں سے سیکھ کر Salesforce Developer کے طور پر آگے بڑھنا چاہتا ہوں۔",
    "This portfolio presents the education, internship and skills listed in my resume.": "اس پورٹ فولیو میں میرے resume میں درج تعلیم، انٹرن شپ اور مہارتیں شامل ہیں۔",
    "WHAT I WORK WITH": "میری تکنیکی مہارتیں",
    "Technologies and tools listed in my resume.": "میرے resume میں درج ٹیکنالوجیز اور ٹولز۔",
    "Salesforce Development": "Salesforce Development",
    "Salesforce Administration": "Salesforce Administration",
    "Salesforce Admin Automation": "Salesforce Admin اور Automation",
    "Web Development": "ویب ڈیولپمنٹ",
    "Tools": "ٹولز",
    "Languages": "زبانیں",
    "PROFESSIONAL JOURNEY": "پیشہ ورانہ سفر",
    "Internship experience from my resume.": "میرے resume میں درج انٹرن شپ کا تجربہ۔",
    "Salesforce Developer Intern": "Salesforce Developer انٹرن",
    "Worked with Salesforce Administration, Apex, SOQL and LWC.": "Salesforce Administration، Apex، SOQL اور LWC پر کام کیا۔",
    "Worked on frontend and backend Salesforce development tasks in a professional environment.": "پیشہ ورانہ ماحول میں frontend اور backend Salesforce development کے کام کیے۔",
    "Assisted in building, testing, debugging and improving Salesforce features.": "Salesforce کی خصوصیات بنانے، جانچنے، debugging اور بہتر بنانے میں مدد کی۔",
    "Please verify the official company spelling and dates before publishing.": "شائع کرنے سے پہلے کمپنی کا درست نام اور تاریخیں چیک کریں۔",
    "HANDS-ON WORK": "عملی کام",
    "I'm currently preparing project work to showcase here.": "میں یہاں دکھانے کے لیے اپنے منصوبے تیار کر رہا ہوں۔",
    "Projects coming soon": "منصوبے جلد آ رہے ہیں",
    "No completed projects were provided for this portfolio yet. I have intentionally not invented project names or claims.": "اس پورٹ فولیو کے لیے ابھی مکمل منصوبوں کی تفصیل نہیں ملی، اس لیے منصوبوں کے نام یا دعوے خود سے شامل نہیں کیے۔",
    "When you complete a Salesforce or web development project, add its problem statement, features, technologies, screenshots and live demo links here.": "Salesforce یا web development کا منصوبہ مکمل ہونے پر اس کا مسئلہ، خصوصیات، ٹیکنالوجیز، اسکرین شاٹس اور ڈیمو لنکس یہاں شامل کریں۔",
    "ACADEMIC BACKGROUND": "تعلیمی پس منظر",
    "Qualifications listed in my resume.": "میرے resume میں درج تعلیمی قابلیت۔",
    "Bachelor of Computer Applications (BCA)": "بیچلر آف کمپیوٹر ایپلیکیشنز (BCA)",
    "Integral University, Lucknow": "Integral University، لکھنؤ",
    "Intermediate": "انٹرمیڈیٹ",
    "High School": "ہائی اسکول",
    "U.P. Board": "اتر پردیش بورڈ",
    "Explore my Salesforce learning profile and badges.": "میرا Salesforce learning profile اور badges دیکھیں۔",
    "Visit Trailhead ↗": "Trailhead دیکھیں ↗",
    "FIND ME ONLINE": "مجھے آن لائن تلاش کریں",
    "Professional, coding and personal profiles. Links open in a new tab.": "پیشہ ورانہ، coding اور ذاتی پروفائلز۔ لنکس نئے ٹیب میں کھلتے ہیں۔",
    "Professional profile": "پیشہ ورانہ پروفائل",
    "Salesforce learning profile": "Salesforce learning پروفائل",
    "Personal profile": "ذاتی پروفائل",
    "Social profile": "سوشل پروفائل",
    "LET'S CONNECT": "آئیے رابطہ کریں",
    "For Salesforce opportunities, collaboration or professional conversations.": "Salesforce کے مواقع، تعاون یا پیشہ ورانہ گفتگو کے لیے۔",
    "Email": "ای میل",
    "Location": "مقام",
    "LinkedIn": "LinkedIn",
    "Connect on LinkedIn ↗": "LinkedIn پر رابطہ کریں ↗",
    "Phone number is not displayed publicly . Contact me via email or LinkedIn.": "فون نمبر عوامی طور پر ظاہر نہیں کیا گیا۔ ای میل یا LinkedIn کے ذریعے رابطہ کریں۔",
    "Phone number is not displayed publicly .": "فون نمبر عوامی طور پر ظاہر نہیں کیا گیا۔",
    "Contact me via email or LinkedIn.": "ای میل یا LinkedIn کے ذریعے رابطہ کریں۔",
    "Ask me Something for Salesforce": "Salesforce کے بارے میں سوال پوچھیں",
    "Your name": "آپ کا نام",
    "Your email": "آپ کا ای میل",
    "Message": "پیغام",
    "Send Me ↗": "بھیجیں ↗",
    "Enter your name": "اپنا نام درج کریں",
    "Write your message...": "اپنا پیغام لکھیں...",
    "Search Imran's profile": "عمران کی پروفائل تلاش کریں",
    "Search my profile...": "میری پروفائل تلاش کریں...",
    "Welcome Page": "خوش آمدید کا صفحہ",
    "Welcome screen and portfolio links.": "خوش آمدید اسکرین اور پورٹ فولیو کے لنکس۔",
    "Game Arcade": "کھیلوں کا مرکز",
    "Dedicated pages for math, Salesforce quizzes, general knowledge, word search and aptitude reasoning.": "ریاضی، Salesforce quizzes، عام معلومات، لفظی تلاش اور ذہنی صلاحیت کے الگ صفحات۔",
    "Profile introduction and Salesforce background.": "پروفائل کا تعارف اور Salesforce کا پس منظر۔",
    "Background, interests, and career focus.": "پس منظر، دلچسپیاں اور پیشہ ورانہ مقصد۔",
    "Salesforce, web development, tools, and languages.": "Salesforce، web development، ٹولز اور زبانیں۔",
    "Internship experience and work experience.": "انٹرن شپ اور کام کا تجربہ۔",
    "Salesforce Developer internship and work experience.": "Salesforce Developer کی انٹرن شپ اور کام کا تجربہ۔",
    "Project portfolio and work in progress.": "منصوبوں کا پورٹ فولیو اور جاری کام۔",
    "BCA, school education, and Salesforce Trailhead.": "BCA، اسکولی تعلیم اور Salesforce Trailhead۔",
    "LinkedIn, Trailhead, Instagram, and Facebook.": "LinkedIn، Trailhead، Instagram اور Facebook۔",
    "Contact details and professional enquiries.": "رابطے کی معلومات اور پیشہ ورانہ سوالات۔",
    "No matches found. Try searching for skills, education, internship, or contact.": "کوئی نتیجہ نہیں ملا۔ مہارت، تعلیم، انٹرن شپ یا رابطہ تلاش کریں۔",
    "Take a break and test your skills": "ذرا وقفہ لیں اور اپنی مہارتیں آزمائیں",
    "TAKE A BREAK AND TEST YOUR SKILLS": "ذرا وقفہ لیں اور اپنی مہارتیں آزمائیں",
    "Choose a game to open its own page, with a design and challenges made for that game.": "ہر کھیل کے اپنے صفحے، ڈیزائن اور چیلنجز میں سے ایک منتخب کریں۔",
    "Quick Math": "تیز ریاضی",
    "Keep solving fresh addition, subtraction and multiplication questions.": "جمع، تفریق اور ضرب کے نئے سوال حل کرتے رہیں۔",
    "Before & After Trigger": "Before اور After Trigger",
    "Practice Salesforce trigger timing with a changing 100-question bank.": "100 بدلتے سوالات سے Salesforce trigger کا درست وقت چننے کی مشق کریں۔",
    "SOQL Query Game": "SOQL Query کھیل",
    "Build your query skills with 100 exact-match challenges.": "100 سوالات سے SOQL query کی مشق کریں۔",
    "Apex Logic Puzzle": "Apex منطق کی پہیلی",
    "Practice Apex coding logic with 100 short challenges.": "100 مختصر چیلنجز سے Apex coding logic کی مشق کریں۔",
    "General Knowledge": "عام معلومات",
    "Explore over 100 questions across geography, science and space.": "جغرافیہ، سائنس اور خلا کے 100 سے زیادہ سوال حل کریں۔",
    "Word Search": "الفاظ تلاش کریں",
    "Find six hidden words in each of 100+ changing puzzles.": "100 سے زیادہ بدلتی پہیلیوں میں ہر بار چھ پوشیدہ الفاظ تلاش کریں۔",
    "Aptitude & Logical Reasoning": "ذہنی صلاحیت اور منطقی استدلال",
    "Challenge yourself with number patterns, letter series and reasoning.": "اعداد کے نمونوں، حروف کی ترتیب اور استدلال کے سوالات سے خود کو آزمائیں۔",
    "Quick Math · Unlimited rounds": "تیز ریاضی · لامحدود راؤنڈز",
    "Quick Math Challenge": "تیز ریاضی کا چیلنج",
    "Sharpen your arithmetic with fresh addition, subtraction and multiplication questions.": "جمع، تفریق اور ضرب کے نئے سوالات سے حساب بہتر کریں۔",
    "Solve at your pace": "اپنی رفتار سے حل کریں",
    "Your next question": "آپ کا اگلا سوال",
    "Your answer": "آپ کا جواب",
    "Check answer": "جواب چیک کریں",
    "Next question": "اگلا سوال",
    "Trigger Timing Challenge": "Trigger کے وقت کا چیلنج",
    "Which event fits?": "کون سا event درست ہے؟",
    "Trigger timing challenge": "Trigger کے وقت کا چیلنج",
    "Salesforce · 100 questions": "Salesforce · 100 سوالات",
    "Choose the right trigger event for each record scenario and build your Salesforce fundamentals.": "ہر ریکارڈ کی صورتحال کے لیے درست trigger event منتخب کریں اور Salesforce کی بنیاد مضبوط کریں۔",
    "SOQL Query Lab": "SOQL Query لیب",
    "Salesforce · 100 queries": "Salesforce · 100 queries",
    "Salesforce · 100 challenges": "Salesforce · 100 چیلنجز",
    "Read the task, compare query syntax and select the exact-match SOQL statement.": "کام پڑھیں، query syntax کا موازنہ کریں اور عین مطابق SOQL statement منتخب کریں۔",
    "Query builder practice": "Query بنانے کی مشق",
    "Choose the correct query": "درست query منتخب کریں",
    "Apex code challenge": "Apex code چیلنج",
    "What does the code return?": "کوڈ کا نتیجہ کیا ہے؟",
    "Apex · 100 challenges": "Apex · 100 چیلنجز",
    "Predict the result of short Apex expressions and sharpen your coding logic.": "مختصر Apex expressions کا نتیجہ بتائیں اور اپنی coding logic بہتر کریں۔",
    "General Knowledge Quiz": "عام معلومات کا کوئز",
    "Explore · 100+ questions": "معلومات · 100+ سوالات",
    "Travel through geography, science, landmarks and space in a quick-fire quiz.": "تیز کوئز میں جغرافیہ، سائنس، مشہور مقامات اور خلا کے سوال حل کریں۔",
    "Knowledge challenge": "معلومات کا چیلنج",
    "Test what you know": "اپنی معلومات آزمائیں",
    "Word Search · Endless puzzles": "الفاظ کی تلاش · لامتناہی پہیلیاں",
    "Find the Hidden Words": "چھپے ہوئے الفاظ تلاش کریں",
    "Find six coding and Salesforce terms in each generated grid. Words run across rows, in either direction.": "ہر گرڈ میں coding اور Salesforce کے چھ الفاظ تلاش کریں۔ الفاظ قطاروں میں دونوں سمتوں میں ہو سکتے ہیں۔",
    "Puzzle round": "پہیلی کا راؤنڈ",
    "Scan the letter grid": "حروف کا گرڈ دیکھیں",
    "Clear selection": "انتخاب صاف کریں",
    "Aptitude · 100 questions": "ذہنی صلاحیت · 100 سوالات",
    "Spot the pattern, think a step ahead and sharpen your number and letter reasoning.": "نمونہ پہچانیں، اگلا قدم سوچیں اور اعداد و حروف کے استدلال کو بہتر کریں۔",
    "Reasoning challenge": "استدلال کا چیلنج",
    "What comes next?": "اگلا کیا آئے گا؟",
    "Score:": "اسکور:",
    "Correct! Nice work.": "درست! بہت خوب۔",
    "Not quite — try again.": "درست نہیں، دوبارہ کوشش کریں۔",
    "Enter your answer to check it.": "جواب چیک کرنے کے لیے درج کریں۔",
    "Please enter a whole number.": "براہ کرم مکمل عدد درج کریں۔",
    "Great job—you found every word!": "بہت خوب—آپ نے تمام الفاظ تلاش کر لیے!",
    "Selection cleared.": "انتخاب صاف کر دیا گیا۔",
    "Play again": "دوبارہ کھیلیں",
    "See results": "نتائج دیکھیں",
    "Quiz complete!": "کوئز مکمل!",
    "Question complete!": "سوال مکمل!",
    "words to find": "تلاش کرنے کے الفاظ",
    "Word search letter grid": "الفاظ کی تلاش کا حرفی گرڈ",
    "Words to find": "تلاش کرنے کے الفاظ",
    "A before insert trigger can change field values before Salesforce saves a new record.": "before insert trigger، Salesforce میں نیا ریکارڈ محفوظ ہونے سے پہلے field کی قدریں بدل سکتا ہے۔",
    "A before update trigger can adjust field values before the update is committed.": "before update trigger، تبدیلی محفوظ ہونے سے پہلے field کی قدریں درست کر سکتا ہے۔",
    "An after insert trigger runs after the record has been saved and assigned an Id.": "after insert trigger، ریکارڈ محفوظ ہونے اور اسے Id ملنے کے بعد چلتا ہے۔",
    "An after update trigger is suitable for actions that should happen after an update is saved.": "after update trigger ان کاموں کے لیے موزوں ہے جو update محفوظ ہونے کے بعد ہوں۔",
    "A before delete trigger can add an error and stop a record from being deleted.": "before delete trigger ایک error دے کر ریکارڈ کو حذف ہونے سے روک سکتا ہے۔",
    "SOQL uses SELECT fields FROM object WHERE field = 'value' for an exact text match.": "عین متن تلاش کرنے کے لیے SOQL میں SELECT fields FROM object WHERE field = 'value' استعمال ہوتا ہے۔",
    "Apex evaluates the addition expression and assigns its sum to total.": "Apex جمع کا حساب کرتا ہے اور نتیجہ total میں رکھتا ہے۔",
    "Imran Ahmad · Salesforce Developer Portfolio": "عمران احمد · Salesforce Developer پورٹ فولیو",
    "Welcome | Imran Ahmad": "خوش آمدید | عمران احمد",
    "Home | Imran Ahmad": "صفحۂ اول | عمران احمد",
    "About | Imran Ahmad": "تعارف | عمران احمد",
    "Skills | Imran Ahmad": "مہارتیں | عمران احمد",
    "Experience | Imran Ahmad": "تجربہ | عمران احمد",
    "Projects | Imran Ahmad": "منصوبے | عمران احمد",
    "Education | Imran Ahmad": "تعلیم | عمران احمد",
    "Social | Imran Ahmad": "سوشل | عمران احمد",
    "Contact | Imran Ahmad": "رابطہ | عمران احمد",
    "Games | Imran Ahmad": "کھیل | عمران احمد",
    "Quick Math | Imran Ahmad": "تیز ریاضی | عمران احمد",
    "Trigger Timing | Imran Ahmad": "Trigger کا وقت | عمران احمد",
    "SOQL Query Game | Imran Ahmad": "SOQL Query کھیل | عمران احمد",
    "Apex Logic Puzzle | Imran Ahmad": "Apex منطق کی پہیلی | عمران احمد",
    "General Knowledge | Imran Ahmad": "عام معلومات | عمران احمد",
    "Word Search | Imran Ahmad": "الفاظ کی تلاش | عمران احمد",
    "Aptitude & Logical Reasoning | Imran Ahmad": "ذہنی صلاحیت اور منطقی استدلال | عمران احمد",
  }));

  const countries = new Map(Object.entries({
    Japan: "जापान", Canada: "कनाडा", Australia: "ऑस्ट्रेलिया", Brazil: "ब्राज़ील",
    Egypt: "मिस्र", France: "फ्रांस", Germany: "जर्मनी", India: "भारत",
    Italy: "इटली", Kenya: "केन्या", Mexico: "मेक्सिको", "New Zealand": "न्यूज़ीलैंड",
    Nigeria: "नाइजीरिया", Norway: "नॉर्वे", Peru: "पेरू", Portugal: "पुर्तगाल",
    "South Korea": "दक्षिण कोरिया", Spain: "स्पेन", Thailand: "थाईलैंड",
    Turkey: "तुर्किये", Argentina: "अर्जेंटीना", Austria: "ऑस्ट्रिया",
    China: "चीन", Greece: "यूनान", Ireland: "आयरलैंड",
  }));

  const elements = new Map(Object.entries({
    oxygen: "ऑक्सीजन", hydrogen: "हाइड्रोजन", carbon: "कार्बन",
    nitrogen: "नाइट्रोजन", helium: "हीलियम", neon: "निऑन",
    sodium: "सोडियम", potassium: "पोटैशियम", iron: "लोहा",
    silver: "चाँदी", gold: "सोना", copper: "ताँबा", mercury: "पारा",
    lead: "सीसा", tin: "टिन", calcium: "कैल्शियम", chlorine: "क्लोरीन",
    silicon: "सिलिकॉन", sulfur: "गंधक", phosphorus: "फॉस्फोरस",
    magnesium: "मैग्नीशियम", zinc: "जस्ता", aluminium: "एल्युमिनियम",
    bromine: "ब्रोमीन", iodine: "आयोडीन", lithium: "लिथियम",
  }));

  const spaceQuestions = new Map(Object.entries({
    "Which planet is closest to the Sun?": "सूर्य के सबसे पास कौन-सा ग्रह है?",
    "Which planet has the highest average surface temperature?": "किस ग्रह का औसत सतही तापमान सबसे अधिक है?",
    "Which is the largest planet in the Solar System?": "सौरमंडल का सबसे बड़ा ग्रह कौन-सा है?",
    "Which planet is famous for its prominent rings?": "कौन-सा ग्रह अपने स्पष्ट छल्लों के लिए प्रसिद्ध है?",
    "Which planet is home to Olympus Mons?": "Olympus Mons किस ग्रह पर है?",
    "Which planet is farthest from the Sun among the eight planets?": "आठ ग्रहों में सूर्य से सबसे दूर कौन-सा ग्रह है?",
    "Which planet is third from the Sun?": "सूर्य से तीसरा ग्रह कौन-सा है?",
    "What is Earth's natural satellite called?": "पृथ्वी के प्राकृतिक उपग्रह को क्या कहते हैं?",
    "What galaxy contains our Solar System?": "हमारा सौरमंडल किस आकाशगंगा में है?",
    "What kind of object is the Sun?": "सूर्य किस प्रकार का खगोलीय पिंड है?",
    "How many planets are recognized in our Solar System?": "हमारे सौरमंडल में कितने मान्य ग्रह हैं?",
    "Which planet rotates with an extreme tilt, almost on its side?": "कौन-सा ग्रह बहुत अधिक झुका हुआ घूमता है, लगभग अपनी करवट पर?",
    "Which planet has the Great Red Spot?": "Great Red Spot किस ग्रह पर है?",
    "What is the largest moon in the Solar System?": "सौरमंडल का सबसे बड़ा उपग्रह कौन-सा है?",
    "Titan is a moon of which planet?": "Titan किस ग्रह का उपग्रह है?",
    "Which dwarf planet is located in the Kuiper Belt?": "Kuiper Belt में कौन-सा बौना ग्रह स्थित है?",
    "Which planet has the shortest year?": "किस ग्रह का एक वर्ष सबसे छोटा है?",
    "Which planet has a rotation period longer than its year?": "किस ग्रह का घूर्णन समय उसके एक वर्ष से अधिक है?",
    "What force keeps planets in orbit around the Sun?": "ग्रहों को सूर्य की कक्षा में कौन-सा बल रखता है?",
    "Between which two planets is the main asteroid belt?": "मुख्य क्षुद्रग्रह पट्टी किन दो ग्रहों के बीच है?",
    "Which planet appears blue partly because of methane in its atmosphere?": "वायुमंडल में मीथेन के कारण कौन-सा ग्रह नीला दिखाई देता है?",
    "Which planet has the most visible cloud bands?": "किस ग्रह पर बादलों की पट्टियाँ सबसे स्पष्ट दिखाई देती हैं?",
    "What is the name of the path a planet follows around a star?": "तारे के चारों ओर ग्रह जिस रास्ते पर चलता है, उसे क्या कहते हैं?",
    "What is a light-year a measurement of?": "प्रकाश-वर्ष किसकी माप है?",
    "Which planet is known for its large, ancient impact basin Hellas Planitia?": "Hellas Planitia नाम का विशाल प्राचीन प्रभाव-क्षेत्र किस ग्रह पर है?",
    "Which planet is the second from the Sun?": "सूर्य से दूसरा ग्रह कौन-सा है?",
    "What is the closest star to Earth?": "पृथ्वी के सबसे पास का तारा कौन-सा है?",
  }));

  const spaceAnswers = new Map(Object.entries({
    Mercury: "बुध", Venus: "शुक्र", Jupiter: "बृहस्पति", Saturn: "शनि",
    Mars: "मंगल", Neptune: "वरुण", Earth: "पृथ्वी", Uranus: "अरुण",
    "The Moon": "चंद्रमा", "Milky Way": "आकाशगंगा", "A star": "एक तारा",
    Eight: "आठ", Ganymede: "गेनीमेड", Pluto: "प्लूटो",
    Gravity: "गुरुत्वाकर्षण", "Mars and Jupiter": "मंगल और बृहस्पति",
    Distance: "दूरी", "The Sun": "सूर्य",
  }));

  const spaceExplanations = new Map(Object.entries({
    "Mercury is the innermost planet in the Solar System.": "बुध सौरमंडल का सूर्य के सबसे निकट का ग्रह है।",
    "Venus has the highest average surface temperature.": "शुक्र का औसत सतही तापमान सबसे अधिक है।",
    "Jupiter is the largest planet in the Solar System.": "बृहस्पति सौरमंडल का सबसे बड़ा ग्रह है।",
    "Saturn's rings are its most recognizable feature.": "शनि के छल्ले उसकी सबसे पहचानी जाने वाली विशेषता हैं।",
    "Olympus Mons is a giant volcano on Mars.": "Olympus Mons मंगल ग्रह का विशाल ज्वालामुखी है।",
    "Neptune is the eighth and farthest recognized planet from the Sun.": "वरुण सूर्य से आठवाँ और सबसे दूर का मान्य ग्रह है।",
    "Earth is the third planet from the Sun.": "पृथ्वी सूर्य से तीसरा ग्रह है।",
    "Earth's natural satellite is the Moon.": "पृथ्वी का प्राकृतिक उपग्रह चंद्रमा है।",
    "Our Solar System is part of the Milky Way galaxy.": "हमारा सौरमंडल आकाशगंगा का हिस्सा है।",
    "The Sun is the star at the center of our Solar System.": "सूर्य हमारे सौरमंडल के केंद्र में स्थित तारा है।",
    "There are eight recognized planets in our Solar System.": "हमारे सौरमंडल में आठ मान्य ग्रह हैं।",
    "Uranus has an axial tilt of about 98 degrees.": "अरुण का अक्षीय झुकाव लगभग 98 डिग्री है।",
    "The Great Red Spot is a long-lived storm in Jupiter's atmosphere.": "Great Red Spot बृहस्पति के वायुमंडल में लंबे समय से चल रहा तूफ़ान है।",
    "Jupiter's moon Ganymede is the largest moon in the Solar System.": "बृहस्पति का उपग्रह गेनीमेड सौरमंडल का सबसे बड़ा उपग्रह है।",
    "Titan is Saturn's largest moon.": "Titan शनि का सबसे बड़ा उपग्रह है।",
    "Pluto is a dwarf planet in the Kuiper Belt.": "प्लूटो Kuiper Belt में स्थित एक बौना ग्रह है।",
    "Mercury completes an orbit around the Sun in about 88 Earth days.": "बुध सूर्य की एक परिक्रमा लगभग 88 पृथ्वी-दिनों में पूरी करता है।",
    "Venus takes longer to rotate once than to orbit the Sun.": "शुक्र को सूर्य की परिक्रमा से अधिक समय एक बार घूमने में लगता है।",
    "Gravity keeps planets in orbit around the Sun.": "गुरुत्वाकर्षण ग्रहों को सूर्य की कक्षा में रखता है।",
    "The main asteroid belt lies between Mars and Jupiter.": "मुख्य क्षुद्रग्रह पट्टी मंगल और बृहस्पति के बीच है।",
    "Methane in Neptune's atmosphere absorbs red light.": "वरुण के वायुमंडल में मीथेन लाल प्रकाश को सोखती है।",
    "Jupiter's atmosphere has prominent alternating cloud bands.": "बृहस्पति के वायुमंडल में बारी-बारी से स्पष्ट बादल-पट्टियाँ दिखाई देती हैं।",
    "An orbit is the path an object follows around another object.": "कक्षा वह रास्ता है जिस पर कोई पिंड दूसरे पिंड के चारों ओर घूमता है।",
    "A light-year is the distance light travels in one year.": "प्रकाश-वर्ष वह दूरी है जो प्रकाश एक वर्ष में तय करता है।",
    "Hellas Planitia is a large impact basin on Mars.": "Hellas Planitia मंगल पर बना एक विशाल प्रभाव-गर्त है।",
    "Venus is the second planet from the Sun.": "शुक्र सूर्य से दूसरा ग्रह है।",
    "The Sun is the closest star to Earth.": "सूर्य पृथ्वी का सबसे निकट का तारा है।",
  }));

  const countriesByAnswer = new Map(Object.entries({
    Tokyo: "टोक्यो", Ottawa: "ओटावा", Canberra: "कैनबरा",
    Brasilia: "ब्रासीलिया", Cairo: "काहिरा", Paris: "पेरिस",
    Berlin: "बर्लिन", "New Delhi": "नई दिल्ली", Rome: "रोम",
    Nairobi: "नैरोबी", "Mexico City": "मेक्सिको सिटी",
    Wellington: "वेलिंगटन", Abuja: "अबुजा", Oslo: "ओस्लो",
    Lima: "लीमा", Lisbon: "लिस्बन", Seoul: "सियोल", Madrid: "मैड्रिड",
    Bangkok: "बैंकॉक", Ankara: "अंकारा", "Buenos Aires": "ब्यूनस आयर्स",
    Vienna: "वियना", Beijing: "बीजिंग", Athens: "एथेंस", Dublin: "डबलिन",
    France: "फ्रांस", India: "भारत", China: "चीन", Peru: "पेरू",
    Italy: "इटली", Egypt: "मिस्र", "United States": "संयुक्त राज्य अमेरिका",
    Brazil: "ब्राज़ील", Jordan: "जॉर्डन", Cambodia: "कंबोडिया",
    Greece: "यूनान", "United Arab Emirates": "संयुक्त अरब अमीरात",
    Mexico: "मेक्सिको", Australia: "ऑस्ट्रेलिया", Japan: "जापान",
    "United Kingdom": "यूनाइटेड किंगडम", Spain: "स्पेन", Germany: "जर्मनी",
    Turkey: "तुर्किये", "South Africa": "दक्षिण अफ्रीका",
    Canada: "कनाडा", Singapore: "सिंगापुर", Chile: "चिली",
    Agra: "आगरा", "New York Harbor": "न्यूयॉर्क हार्बर",
    "Rio de Janeiro": "रियो डी जनेरियो", Dubai: "दुबई",
    Istanbul: "इस्तांबुल", Toronto: "टोरंटो", Barcelona: "बार्सिलोना",
    Granada: "ग्रेनाडा", England: "इंग्लैंड",
  }));

  const urduCountries = new Map(Object.entries({
    Japan: "جاپان", Canada: "کینیڈا", Australia: "آسٹریلیا",
    Brazil: "برازیل", Egypt: "مصر", France: "فرانس", Germany: "جرمنی",
    India: "بھارت", Italy: "اٹلی", Kenya: "کینیا", Mexico: "میکسیکو",
    "New Zealand": "نیوزی لینڈ", Nigeria: "نائجیریا", Norway: "ناروے",
    Peru: "پیرو", Portugal: "پرتگال", "South Korea": "جنوبی کوریا",
    Spain: "اسپین", Thailand: "تھائی لینڈ", Turkey: "ترکیہ",
    Argentina: "ارجنٹینا", Austria: "آسٹریا", China: "چین",
    Greece: "یونان", Ireland: "آئرلینڈ", "United States": "امریکہ",
    Jordan: "اردن", Cambodia: "کمبوڈیا", "United Arab Emirates": "متحدہ عرب امارات",
    "United Kingdom": "برطانیہ", "South Africa": "جنوبی افریقہ",
    Singapore: "سنگاپور", Chile: "چلی",
  }));
  const urduPlaces = new Map(Object.entries({
    Tokyo: "ٹوکیو", Ottawa: "اوٹاوا", Canberra: "کینبرا",
    Brasilia: "برازیلیا", Cairo: "قاہرہ", Paris: "پیرس", Berlin: "برلن",
    "New Delhi": "نئی دہلی", Rome: "روم", Nairobi: "نیروبی",
    "Mexico City": "میکسیکو سٹی", Wellington: "ویلنگٹن", Abuja: "ابوجا",
    Oslo: "اوسلو", Lima: "لیما", Lisbon: "لزبن", Seoul: "سیول",
    Madrid: "میڈرڈ", Bangkok: "بینکاک", Ankara: "انقرہ",
    "Buenos Aires": "بیونس آئرس", Vienna: "ویانا", Beijing: "بیجنگ",
    Athens: "ایتھنز", Dublin: "ڈبلن", Agra: "آگرہ",
    "New York Harbor": "نیویارک ہاربر", "Rio de Janeiro": "ریو ڈی جنیرو",
    Dubai: "دبئی", Istanbul: "استنبول", Toronto: "ٹورنٹو",
    Barcelona: "بارسلونا", Granada: "گرانادا", England: "انگلینڈ",
  }));
  const urduElements = new Map(Object.entries({
    oxygen: "آکسیجن", hydrogen: "ہائیڈروجن", carbon: "کاربن",
    nitrogen: "نائٹروجن", helium: "ہیلیم", neon: "نیون",
    sodium: "سوڈیم", potassium: "پوٹاشیم", iron: "لوہا",
    silver: "چاندی", gold: "سونا", copper: "تانبا", mercury: "پارہ",
    lead: "سیسہ", tin: "ٹن", calcium: "کیلشیم", chlorine: "کلورین",
    silicon: "سلیکون", sulfur: "گندھک", phosphorus: "فاسفورس",
    magnesium: "میگنیشیم", zinc: "جست", aluminium: "ایلومینیم",
    bromine: "برومین", iodine: "آیوڈین", lithium: "لیتھیم",
  }));
  const urduSpaceQuestions = new Map(Object.entries({
    "Which planet is closest to the Sun?": "سورج کے سب سے قریب کون سا سیارہ ہے؟",
    "Which planet has the highest average surface temperature?": "کس سیارے کی اوسط سطحی حرارت سب سے زیادہ ہے؟",
    "Which is the largest planet in the Solar System?": "ہمارے نظامِ شمسی کا سب سے بڑا سیارہ کون سا ہے؟",
    "Which planet is famous for its prominent rings?": "اپنے نمایاں حلقوں کے لیے کون سا سیارہ مشہور ہے؟",
    "Which planet is home to Olympus Mons?": "Olympus Mons کس سیارے پر واقع ہے؟",
    "Which planet is farthest from the Sun among the eight planets?": "آٹھ سیاروں میں سورج سے سب سے دور کون سا سیارہ ہے؟",
    "Which planet is third from the Sun?": "سورج سے تیسرا سیارہ کون سا ہے؟",
    "What is Earth's natural satellite called?": "زمین کے قدرتی چاند کو کیا کہتے ہیں؟",
    "What galaxy contains our Solar System?": "ہمارا نظامِ شمسی کس کہکشاں میں ہے؟",
    "What kind of object is the Sun?": "سورج کس قسم کا فلکیاتی جسم ہے؟",
    "How many planets are recognized in our Solar System?": "ہمارے نظامِ شمسی میں کتنے تسلیم شدہ سیارے ہیں؟",
    "Which planet rotates with an extreme tilt, almost on its side?": "کون سا سیارہ انتہائی جھکاؤ کے ساتھ، تقریباً پہلو پر گھومتا ہے؟",
    "Which planet has the Great Red Spot?": "Great Red Spot کس سیارے پر ہے؟",
    "What is the largest moon in the Solar System?": "نظامِ شمسی کا سب سے بڑا چاند کون سا ہے؟",
    "Titan is a moon of which planet?": "Titan کس سیارے کا چاند ہے؟",
    "Which dwarf planet is located in the Kuiper Belt?": "Kuiper Belt میں کون سا بونا سیارہ واقع ہے؟",
    "Which planet has the shortest year?": "کس سیارے کا سال سب سے چھوٹا ہے؟",
    "Which planet has a rotation period longer than its year?": "کس سیارے کا محوری گردش کا دورانیہ اس کے سال سے زیادہ ہے؟",
    "What force keeps planets in orbit around the Sun?": "کون سی قوت سیاروں کو سورج کے گرد مدار میں رکھتی ہے؟",
    "Between which two planets is the main asteroid belt?": "اہم سیارچوں کی پٹی کن دو سیاروں کے درمیان ہے؟",
    "Which planet appears blue partly because of methane in its atmosphere?": "فضا میں میتھین کی وجہ سے کون سا سیارہ نیلا دکھائی دیتا ہے؟",
    "Which planet has the most visible cloud bands?": "کس سیارے پر بادلوں کی پٹیاں سب سے زیادہ نمایاں ہیں؟",
    "What is the name of the path a planet follows around a star?": "ستارے کے گرد سیارے کے راستے کو کیا کہتے ہیں؟",
    "What is a light-year a measurement of?": "نوری سال کس چیز کی پیمائش ہے؟",
    "Which planet is known for its large, ancient impact basin Hellas Planitia?": "Hellas Planitia کے قدیم اور بڑے گڑھے کے لیے کون سا سیارہ جانا جاتا ہے؟",
    "Which planet is the second from the Sun?": "سورج سے دوسرا سیارہ کون سا ہے؟",
    "What is the closest star to Earth?": "زمین کے قریب ترین ستارہ کون سا ہے؟",
  }));
  const urduSpaceAnswers = new Map(Object.entries({
    Mercury: "عطارد", Venus: "زہرہ", Jupiter: "مشتری", Saturn: "زحل",
    Mars: "مریخ", Neptune: "نیپچون", Earth: "زمین", Uranus: "یورینس",
    "The Moon": "چاند", "Milky Way": "ملکی وے کہکشاں", "A star": "ایک ستارہ",
    Eight: "آٹھ", Ganymede: "گینی میڈ", Pluto: "پلوٹو",
    Gravity: "کششِ ثقل", "Mars and Jupiter": "مریخ اور مشتری",
    Distance: "فاصلہ", "The Sun": "سورج",
  }));
  const urduSpaceExplanations = new Map(Object.entries({
    "Mercury is the innermost planet in the Solar System.": "عطارد نظامِ شمسی میں سورج کے سب سے قریب سیارہ ہے۔",
    "Venus has the highest average surface temperature.": "زہرہ کی اوسط سطحی حرارت سب سے زیادہ ہے۔",
    "Jupiter is the largest planet in the Solar System.": "مشتری نظامِ شمسی کا سب سے بڑا سیارہ ہے۔",
    "Saturn's rings are its most recognizable feature.": "زحل کے حلقے اس کی سب سے نمایاں خصوصیت ہیں۔",
    "Olympus Mons is a giant volcano on Mars.": "Olympus Mons مریخ پر ایک بہت بڑا آتش فشاں ہے۔",
    "Neptune is the eighth and farthest recognized planet from the Sun.": "نیپچون سورج سے آٹھواں اور سب سے دور تسلیم شدہ سیارہ ہے۔",
    "Earth is the third planet from the Sun.": "زمین سورج سے تیسرا سیارہ ہے۔",
    "Earth's natural satellite is the Moon.": "زمین کا قدرتی قمر چاند ہے۔",
    "Our Solar System is part of the Milky Way galaxy.": "ہمارا نظامِ شمسی ملکی وے کہکشاں کا حصہ ہے۔",
    "The Sun is the star at the center of our Solar System.": "سورج ہمارے نظامِ شمسی کے مرکز میں موجود ستارہ ہے۔",
    "There are eight recognized planets in our Solar System.": "ہمارے نظامِ شمسی میں آٹھ تسلیم شدہ سیارے ہیں۔",
    "Uranus has an axial tilt of about 98 degrees.": "یورینس کا محوری جھکاؤ تقریباً 98 درجے ہے۔",
    "The Great Red Spot is a long-lived storm in Jupiter's atmosphere.": "Great Red Spot مشتری کی فضا میں ایک دیرپا طوفان ہے۔",
    "Jupiter's moon Ganymede is the largest moon in the Solar System.": "مشتری کا چاند گینی میڈ نظامِ شمسی کا سب سے بڑا چاند ہے۔",
    "Titan is Saturn's largest moon.": "Titan زحل کا سب سے بڑا چاند ہے۔",
    "Pluto is a dwarf planet in the Kuiper Belt.": "پلوٹو Kuiper Belt میں ایک بونا سیارہ ہے۔",
    "Mercury completes an orbit around the Sun in about 88 Earth days.": "عطارد تقریباً 88 زمینی دنوں میں سورج کا ایک چکر مکمل کرتا ہے۔",
    "Venus takes longer to rotate once than to orbit the Sun.": "زہرہ کو ایک بار اپنے محور پر گھومنے میں سورج کے گرد چکر لگانے سے زیادہ وقت لگتا ہے۔",
    "Gravity keeps planets in orbit around the Sun.": "کششِ ثقل سیاروں کو سورج کے گرد مدار میں رکھتی ہے۔",
    "The main asteroid belt lies between Mars and Jupiter.": "سیارچوں کی اہم پٹی مریخ اور مشتری کے درمیان ہے۔",
    "Methane in Neptune's atmosphere absorbs red light.": "نیپچون کی فضا میں میتھین سرخ روشنی جذب کرتی ہے۔",
    "Jupiter's atmosphere has prominent alternating cloud bands.": "مشتری کی فضا میں باری باری نمایاں بادلوں کی پٹیاں ہیں۔",
    "An orbit is the path an object follows around another object.": "مدار وہ راستہ ہے جس پر کوئی جسم دوسرے جسم کے گرد حرکت کرتا ہے۔",
    "A light-year is the distance light travels in one year.": "نوری سال وہ فاصلہ ہے جو روشنی ایک سال میں طے کرتی ہے۔",
    "Hellas Planitia is a large impact basin on Mars.": "Hellas Planitia مریخ پر تصادم سے بننے والا ایک بڑا گڑھا ہے۔",
    "Venus is the second planet from the Sun.": "زہرہ سورج سے دوسرا سیارہ ہے۔",
    "The Sun is the closest star to Earth.": "سورج زمین کے قریب ترین ستارہ ہے۔",
  }));

  function translatePlace(place) {
    return place
      .split(",")
      .map((part) => {
        const name = part.trim();
        return countriesByAnswer.get(name) || countries.get(name) || name;
      })
      .join(", ");
  }

  function translateUrduPlace(place) {
    return place
      .split(",")
      .map((part) => {
        const name = part.trim();
        return urduPlaces.get(name) || urduCountries.get(name) || name;
      })
      .join("، ");
  }

  function translateUrduText(text) {
    const icon = ["⚡", "☁️", "🧠", "🌍", "🔎", "🧩", "🧮"].find((prefix) =>
      text.startsWith(`${prefix} `)
    );
    if (icon) {
      const remainder = text.slice(icon.length + 1);
      const translatedRemainder = translateUrduText(remainder);
      if (translatedRemainder !== remainder) {
        return `${icon} ${translatedRemainder}`;
      }
    }
    if (urduTranslations.has(text)) {
      return urduTranslations.get(text);
    }
    if (urduSpaceQuestions.has(text)) {
      return urduSpaceQuestions.get(text);
    }
    if (urduSpaceExplanations.has(text)) {
      return urduSpaceExplanations.get(text);
    }
    if (urduSpaceAnswers.has(text)) {
      return urduSpaceAnswers.get(text);
    }
    if (urduPlaces.has(text)) {
      return urduPlaces.get(text);
    }
    if (urduCountries.has(text)) {
      return urduCountries.get(text);
    }
    if (urduElements.has(text)) {
      return urduElements.get(text);
    }

    let match = text.match(/^Question (\d+) of (\d+\+?)$/);
    if (match) {
      return `سوال ${match[1]} / ${match[2]}`;
    }
    match = text.match(/^(Good morning|Good afternoon|Good evening|Good day)\. Activate to continue to the portfolio\.$/);
    if (match) {
      return `${translateUrduText(match[1])}۔ پورٹ فولیو پر جانے کے لیے فعال کریں۔`;
    }
    match = text.match(/^Completed (\d+) questions$/);
    if (match) {
      return `${match[1]} سوال مکمل ہوئے`;
    }
    match = text.match(/^Puzzle (\d+) · 100\+ puzzles available$/);
    if (match) {
      return `پہیلی ${match[1]} · 100+ پہیلیاں دستیاب`;
    }
    match = text.match(/^Your score: (\d+) out of (\d+)\.$/);
    if (match) {
      return `${match[2]} میں سے آپ کا اسکور ${match[1]} ہے۔`;
    }
    match = text.match(/^Found (.+)!$/);
    if (match) {
      return `${match[1]} مل گیا!`;
    }
    match = text.match(/^(.+) — link not added yet$/);
    if (match) {
      return `${translateUrduText(match[1])} — لنک ابھی شامل نہیں کیا گیا`;
    }
    match = text.match(/^Correct! (.+)$/);
    if (match) {
      return `درست! ${translateUrduText(match[1])}`;
    }
    match = text.match(/^Not quite\. Correct answer: (.+)\. (.+)$/);
    if (match) {
      return `درست نہیں۔ صحیح جواب: ${translateUrduText(match[1])}۔ ${translateUrduText(match[2])}`;
    }
    match = text.match(/^Set a default (.+) value before a new record is saved\. Which trigger event fits\?$/);
    if (match) {
      return `نیا ریکارڈ محفوظ ہونے سے پہلے ${match[1]} کی default value مقرر کرنے کے لیے کون سا trigger event درست ہے؟`;
    }
    match = text.match(/^Recalculate (.+) on an existing record before its changes are saved\. Which trigger event fits\?$/);
    if (match) {
      return `موجودہ ریکارڈ کی تبدیلیاں محفوظ ہونے سے پہلے ${match[1]} دوبارہ شمار کرنے کے لیے کون سا trigger event درست ہے؟`;
    }
    match = text.match(/^Create a related record after the parent is saved, using its new Id and (.+) value\. Which trigger event fits\?$/);
    if (match) {
      return `parent ریکارڈ محفوظ ہونے کے بعد اس کی نئی Id اور ${match[1]} value سے متعلقہ ریکارڈ بنانے کے لیے کون سا trigger event درست ہے؟`;
    }
    match = text.match(/^Send a notification after a saved record's (.+) changes\. Which trigger event fits\?$/);
    if (match) {
      return `محفوظ ریکارڈ کی ${match[1]} تبدیل ہونے کے بعد اطلاع بھیجنے کے لیے کون سا trigger event درست ہے؟`;
    }
    match = text.match(/^Prevent deletion when the record's (.+) value means it must be retained\. Which trigger event fits\?$/);
    if (match) {
      return `جب ریکارڈ کی ${match[1]} value کی وجہ سے اسے محفوظ رکھنا ضروری ہو تو حذف ہونے سے روکنے کے لیے کون سا trigger event درست ہے؟`;
    }
    match = text.match(/^Choose the SOQL query that finds (.+) records where (.+) exactly matches "(.+)"\.$/);
    if (match) {
      return `وہ SOQL query منتخب کریں جو ${match[1]} ریکارڈز میں ${match[2]} کی value "${match[3]}" سے بالکل ملاتی ہو۔`;
    }
    match = text.match(/^What value is assigned by this Apex statement\? (Integer total = \d+ \+ \d+;)$/);
    if (match) {
      return `اس Apex statement سے کون سی value ملے گی؟ ${match[1]}`;
    }
    match = text.match(/^What number comes next in this pattern: (.+), \?$/);
    if (match) {
      return `اس عددی سلسلے میں اگلا عدد کون سا ہے: ${match[1]}, ؟`;
    }
    match = text.match(/^Which letter comes next in this sequence: (.+), \?$/);
    if (match) {
      return `اس حروف کے سلسلے میں اگلا حرف کون سا ہے: ${match[1]}, ؟`;
    }
    match = text.match(/^The pattern increases by (\d+) each time\.$/);
    if (match) {
      return `ہر بار سلسلے میں ${match[1]} کا اضافہ ہوتا ہے۔`;
    }
    match = text.match(/^Move forward (\d+) letters? each time\.$/);
    if (match) {
      return `ہر بار حروفِ تہجی میں ${match[1]} حرف آگے جائیں۔`;
    }
    match = text.match(/^What is the capital of (.+)\?$/);
    if (match) {
      return `${urduCountries.get(match[1]) || match[1]} کا دارالحکومت کیا ہے؟`;
    }
    match = text.match(/^(.+) is the capital of (.+)\.$/);
    if (match) {
      return `${urduPlaces.get(match[1]) || match[1]}، ${urduCountries.get(match[2]) || match[2]} کا دارالحکومت ہے۔`;
    }
    match = text.match(/^What is the chemical symbol for (.+)\?$/);
    if (match) {
      return `${urduElements.get(match[1]) || match[1]} کی کیمیائی علامت کیا ہے؟`;
    }
    match = text.match(/^(.+) is the chemical symbol for (.+)\.$/);
    if (match) {
      return `${urduElements.get(match[2]) || match[2]} کی کیمیائی علامت ${match[1]} ہے۔`;
    }
    match = text.match(/^In which country (is|are) (.+)\?$/);
    if (match) {
      return `${match[2]} کس ملک میں واقع ہے؟`;
    }
    match = text.match(/^Petra is an archaeological site in (.+)\.$/);
    if (match) {
      return `Petra، ${translateUrduPlace(match[1])} کا ایک تاریخی مقام ہے۔`;
    }
    match = text.match(/^(.+) overlooks (.+)\.$/);
    if (match) {
      return `${match[1]}، ${translateUrduPlace(match[2])} کے مقام پر واقع ہے۔`;
    }
    match = text.match(/^(.+) is part of (.+)\.$/);
    if (match) {
      return `${match[1]}، ${translateUrduPlace(match[2])} کا حصہ ہے۔`;
    }
    match = text.match(/^The (.+) are in (.+)\.$/);
    if (match) {
      return `${match[1]}، ${translateUrduPlace(match[2])} میں واقع ہیں۔`;
    }
    match = text.match(/^The (.+) is in (.+)\.$/);
    if (match) {
      return `${match[1]}، ${translateUrduPlace(match[2])} میں واقع ہے۔`;
    }
    match = text.match(/^(.+) is in (.+)\.$/);
    if (match) {
      return `${match[1]}، ${translateUrduPlace(match[2])} میں واقع ہے۔`;
    }
    match = text.match(/^Row (\d+), column (\d+): (.+)$/);
    if (match) {
      return `قطار ${match[1]}، کالم ${match[2]}: ${match[3]}`;
    }
    return text;
  }

  function translateText(value, targetLanguage = language) {
    const text = value.trim().replace(/\s+/g, " ");
    if (targetLanguage === "en") {
      return text;
    }
    if (targetLanguage === "ur") {
      return translateUrduText(text);
    }
    const icon = ["⚡", "☁️", "🧠", "🌍", "🔎", "🧩", "🧮"].find((prefix) =>
      text.startsWith(`${prefix} `)
    );
    if (icon) {
      const remainder = text.slice(icon.length + 1);
      const translatedRemainder = translateText(remainder, targetLanguage);
      if (translatedRemainder !== remainder) {
        return `${icon} ${translatedRemainder}`;
      }
    }
    if (translations.has(text)) {
      return translations.get(text);
    }

    if (spaceQuestions.has(text)) {
      return spaceQuestions.get(text);
    }
    if (spaceExplanations.has(text)) {
      return spaceExplanations.get(text);
    }
    if (spaceAnswers.has(text)) {
      return spaceAnswers.get(text);
    }
    if (countriesByAnswer.has(text)) {
      return countriesByAnswer.get(text);
    }

    let match = text.match(/^Question (\d+) of (\d+\+?)$/);
    if (match) {
      return `सवाल ${match[1]} / ${match[2]}`;
    }
    match = text.match(/^(Good morning|Good afternoon|Good evening|Good day)\. Activate to continue to the portfolio\.$/);
    if (match) {
      return `${translateText(match[1])}। पोर्टफोलियो पर जाने के लिए सक्रिय करें।`;
    }
    match = text.match(/^Completed (\d+) questions$/);
    if (match) {
      return `${match[1]} सवाल पूरे हुए`;
    }
    match = text.match(/^Puzzle (\d+) · 100\+ puzzles available$/);
    if (match) {
      return `पहेली ${match[1]} · 100+ पहेलियाँ उपलब्ध`;
    }
    match = text.match(/^Your score: (\d+) out of (\d+)\.$/);
    if (match) {
      return `आपका स्कोर: ${match[2]} में से ${match[1]}।`;
    }
    match = text.match(/^Found (.+)!$/);
    if (match) {
      return `${match[1]} मिल गया!`;
    }
    match = text.match(/^(.+) — link not added yet$/);
    if (match) {
      return `${translateText(match[1])} — लिंक अभी नहीं जोड़ा गया है`;
    }
    match = text.match(/^Correct! (.+)$/);
    if (match) {
      return `सही! ${translateText(match[1])}`;
    }
    match = text.match(/^Not quite\. Correct answer: (.+)\. (.+)$/);
    if (match) {
      return `अभी सही नहीं। सही जवाब: ${translateText(match[1])}। ${translateText(match[2])}`;
    }
    match = text.match(/^Set a default (.+) value before a new record is saved\. Which trigger event fits\?$/);
    if (match) {
      return `नया रिकॉर्ड सेव होने से पहले ${match[1]} की डिफ़ॉल्ट वैल्यू सेट करने के लिए कौन-सा ट्रिगर इवेंट सही है?`;
    }
    match = text.match(/^Recalculate (.+) on an existing record before its changes are saved\. Which trigger event fits\?$/);
    if (match) {
      return `मौजूदा रिकॉर्ड के बदलाव सेव होने से पहले ${match[1]} की गणना दोबारा करने के लिए कौन-सा ट्रिगर इवेंट सही है?`;
    }
    match = text.match(/^Create a related record after the parent is saved, using its new Id and (.+) value\. Which trigger event fits\?$/);
    if (match) {
      return `पैरेंट रिकॉर्ड सेव होने के बाद उसकी नई Id और ${match[1]} वैल्यू से संबंधित रिकॉर्ड बनाने के लिए कौन-सा ट्रिगर इवेंट सही है?`;
    }
    match = text.match(/^Send a notification after a saved record's (.+) changes\. Which trigger event fits\?$/);
    if (match) {
      return `सेव किए गए रिकॉर्ड की ${match[1]} बदलने के बाद सूचना भेजने के लिए कौन-सा ट्रिगर इवेंट सही है?`;
    }
    match = text.match(/^Prevent deletion when the record's (.+) value means it must be retained\. Which trigger event fits\?$/);
    if (match) {
      return `जब रिकॉर्ड की ${match[1]} वैल्यू के कारण उसे रखना ज़रूरी हो, तब उसे हटने से रोकने के लिए कौन-सा ट्रिगर इवेंट सही है?`;
    }
    match = text.match(/^Choose the SOQL query that finds (.+) records where (.+) exactly matches "(.+)"\.$/);
    if (match) {
      return `वह SOQL क्वेरी चुनें जो ${match[1]} रिकॉर्ड में ${match[2]} की वैल्यू "${match[3]}" से बिल्कुल मिलाती है।`;
    }
    match = text.match(/^What value is assigned by this Apex statement\? (Integer total = \d+ \+ \d+;)$/);
    if (match) {
      return `इस Apex स्टेटमेंट से कौन-सी वैल्यू मिलेगी? ${match[1]}`;
    }
    match = text.match(/^What number comes next in this pattern: (.+), \?$/);
    if (match) {
      return `इस संख्या-श्रृंखला में आगे कौन-सी संख्या आएगी: ${match[1]}, ?`;
    }
    match = text.match(/^Which letter comes next in this sequence: (.+), \?$/);
    if (match) {
      return `इस अक्षर-श्रृंखला में आगे कौन-सा अक्षर आएगा: ${match[1]}, ?`;
    }
    match = text.match(/^The pattern increases by (\d+) each time\.$/);
    if (match) {
      return `हर बार संख्या ${match[1]} से बढ़ती है।`;
    }
    match = text.match(/^Move forward (\d+) letters? each time\.$/);
    if (match) {
      return `हर बार वर्णमाला में ${match[1]} अक्षर आगे बढ़ें।`;
    }
    match = text.match(/^What is the capital of (.+)\?$/);
    if (match) {
      return `${countries.get(match[1]) || match[1]} की राजधानी क्या है?`;
    }
    match = text.match(/^(.+) is the capital of (.+)\.$/);
    if (match) {
      return `${countriesByAnswer.get(match[1]) || match[1]}, ${countries.get(match[2]) || match[2]} की राजधानी है।`;
    }
    match = text.match(/^What is the chemical symbol for (.+)\?$/);
    if (match) {
      return `${elements.get(match[1]) || match[1]} का रासायनिक प्रतीक क्या है?`;
    }
    match = text.match(/^(.+) is the chemical symbol for (.+)\.$/);
    if (match) {
      return `${elements.get(match[2]) || match[2]} का रासायनिक प्रतीक ${match[1]} है।`;
    }
    match = text.match(/^In which country is (.+)\?$/);
    if (match) {
      return `${match[1]} किस देश में स्थित है?`;
    }
    match = text.match(/^Petra is an archaeological site in (.+)\.$/);
    if (match) {
      return `Petra ${translatePlace(match[1])} का एक पुरातात्विक स्थल है।`;
    }
    match = text.match(/^(.+) overlooks (.+)\.$/);
    if (match) {
      return `${match[1]} ${translatePlace(match[2])} के ऊपर स्थित है।`;
    }
    match = text.match(/^(.+) is part of (.+)\.$/);
    if (match) {
      return `${match[1]} ${translatePlace(match[2])} का हिस्सा है।`;
    }
    match = text.match(/^The (.+) are in (.+)\.$/);
    if (match) {
      return `${match[1]} ${translatePlace(match[2])} में स्थित हैं।`;
    }
    match = text.match(/^The (.+) is in (.+)\.$/);
    if (match) {
      return `${match[1]} ${translatePlace(match[2])} में स्थित है।`;
    }
    match = text.match(/^(.+) is in (.+)\.$/);
    if (match) {
      return `${match[1]} ${translatePlace(match[2])} में स्थित है।`;
    }
    match = text.match(/^Row (\d+), column (\d+): (.+)$/);
    if (match) {
      return `पंक्ति ${match[1]}, स्तंभ ${match[2]}: ${match[3]}`;
    }
    return text;
  }

  const textSources = new WeakMap();
  const attributeSources = new WeakMap();
  const attributesToTranslate = ["aria-label", "placeholder", "title", "alt"];
  const languageKey = "imran-portfolio-language";
  const originalTitle = document.title;
  const originalHtmlDirection = document.documentElement.dir || "ltr";
  let language = "en";

  function updateTextNode(node) {
    const currentText = node.nodeValue;
    let entry = textSources.get(node);
    if (!entry || currentText !== entry.rendered) {
      entry = { source: currentText, rendered: currentText };
      textSources.set(node, entry);
    }
    const translatedText = getTextForLanguage(entry.source, language);
    entry.rendered = translatedText;
    if (currentText !== translatedText) {
      node.nodeValue = translatedText;
    }
  }

  function getTextForLanguage(sourceText, targetLanguage) {
    if (targetLanguage === "en") {
      return sourceText;
    }

    const leading = sourceText.match(/^\s*/)[0];
    const trailing = sourceText.match(/\s*$/)[0];
    const content = sourceText.slice(leading.length, sourceText.length - trailing.length);
    return `${leading}${translateText(content, targetLanguage)}${trailing}`;
  }

  function updateAttribute(element, name) {
    const currentValue = element.getAttribute(name);
    if (currentValue === null) {
      return;
    }
    let sources = attributeSources.get(element);
    if (!sources) {
      sources = new Map();
      attributeSources.set(element, sources);
    }
    let entry = sources.get(name);
    if (!entry || currentValue !== entry.rendered) {
      entry = { source: currentValue, rendered: currentValue };
      sources.set(name, entry);
    }
    const translatedValue = language === "en"
      ? entry.source
      : translateText(entry.source, language);
    entry.rendered = translatedValue;
    if (currentValue !== translatedValue) {
      element.setAttribute(name, translatedValue);
    }
  }

  function updateElement(element) {
    if (element.nodeType === Node.TEXT_NODE) {
      if (
        element.parentElement &&
        element.parentElement.closest("script, style, pre, code, [data-language-toggle]")
      ) {
        return;
      }
      updateTextNode(element);
      return;
    }
    if (element.nodeType !== Node.ELEMENT_NODE) {
      return;
    }
    attributesToTranslate.forEach((name) => updateAttribute(element, name));
    element.childNodes.forEach(updateElement);
  }

  function setLanguage(nextLanguage, persist) {
    language = nextLanguage;
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ur" ? "rtl" : originalHtmlDirection;
    updateElement(document.body);
    document.title = language !== "en"
      ? translateText(originalTitle, language)
      : originalTitle;
    languageLabel.textContent = language === "hi"
      ? "भाषा"
      : language === "ur"
        ? "زبان"
        : "Language";
    languageSelect.value = language;
    languageSelect.setAttribute(
      "aria-label",
      language === "hi"
        ? "भाषा चुनें"
        : language === "ur"
          ? "زبان منتخب کریں"
          : "Select language"
    );

    if (persist) {
      try {
        window.localStorage.setItem(languageKey, language);
      } catch (error) {
        console.warn("Could not save the selected website language.", error);
      }
    }
  }

  const languagePicker = document.createElement("label");
  languagePicker.className = "language-picker language-picker--compact";
  languagePicker.dataset.languageToggle = "";
  const languageLabel = document.createElement("span");
  languageLabel.className = "language-picker-label";
  const languageSelect = document.createElement("select");
  languageSelect.className = "language-picker-select";
  [
    ["en", "English"],
    ["hi", "हिन्दी"],
    ["ur", "اردو"],
  ].forEach(([value, name]) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = name;
    languageSelect.appendChild(option);
  });
  languagePicker.appendChild(languageLabel);
  languagePicker.appendChild(languageSelect);
  const siteControls = document.querySelector(".site-controls");
  if (siteControls) {
    siteControls.appendChild(languagePicker);
  } else {
    languagePicker.classList.add("language-picker--floating");
    document.body.insertBefore(languagePicker, document.body.firstChild);
  }
  languageSelect.addEventListener("change", () => {
    setLanguage(languageSelect.value, true);
  });

  try {
    const savedLanguage = window.localStorage.getItem(languageKey);
    language = savedLanguage === "hi" || savedLanguage === "ur"
      ? savedLanguage
      : "en";
  } catch (error) {
    console.warn("Could not read the saved website language.", error);
  }
  setLanguage(language, false);

  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === "characterData") {
        updateTextNode(mutation.target);
        return;
      }
      mutation.addedNodes.forEach(updateElement);
      if (mutation.type === "attributes") {
        updateAttribute(mutation.target, mutation.attributeName);
      }
    });
  });
  observer.observe(document.body, {
    attributes: true,
    attributeFilter: attributesToTranslate,
    characterData: true,
    childList: true,
    subtree: true,
  });
})();
