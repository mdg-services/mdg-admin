/**
 * Words overlay for 'mr': exact English text -> the text written for that language (ADR 0062).
 * Placeholders ({name}), numbers, links and codes stay exactly as in the English. A gap reads English.
 * Check with `npm run lang:check` in mdg-client (the backend also drops a bad line at boot: lib/installCheckedWords).
 * Written as a pilot and NOT yet read by a native reader.
 */
export const words: Readonly<Record<string, string>> = {
  'We have our own tanker': 'आमचा स्वतःचा टँकर आहे',
  'Hired tanker': 'भाड्याचा टँकर',
  'Our own tanker': 'आमच्या स्वतःच्या टँकरने',
  Yes: 'हो',
  No: 'नाही',
  'Yes, one more': 'हो, आणखी एक',
  'No, that is enough': 'नाही, एवढे पुरे',
  'One more': 'आणखी एक',
  'Cancel one, place new': 'एक रद्द करून नवीन लावा',
  'That is enough': 'एवढे पुरे',
  'Sorry, I did not quite get that. Please pick one below:':
    'माफ करा, मला हे नीट समजले नाही. कृपया खालीलपैकी एक निवडा:',
  'To order this, reply "yes". The whole order is shown once more after that.':
    'ही ऑर्डर लावायची असेल तर "हो" लिहा. त्यानंतर संपूर्ण ऑर्डर पुन्हा एकदा दाखवली जाईल.',
  'To order this, reply "yes" — and say the day. The whole order is shown once more after that.':
    'ही ऑर्डर लावायची असेल तर "हो" लिहा — आणि दिवसही सांगा. त्यानंतर संपूर्ण ऑर्डर पुन्हा एकदा दाखवली जाईल.',
  'Order no.': 'ऑर्डर क्र.',
  'Delivery date': 'डिलिव्हरीची तारीख',
  'Cancel this order — please check:': 'ही ऑर्डर रद्द करायची आहे — कृपया तपासा:',
  'Once cancelled it cannot be undone.': 'रद्द केल्यानंतर ही ऑर्डर पुन्हा चालू करता येणार नाही.',
  'Reply "yes" to cancel it': 'रद्द करण्यासाठी "हो" लिहा',
  '⚠ Last time the funds were short — it goes through only if the money is in':
    '⚠ मागच्या वेळी पैसे कमी होते — पैसे जमा असतील तरच ती लागते',
  "Okay — we're placing your order on IndianOil's portal now. We'll tell you here what the portal says. To stop it, write \"stop\" now.":
    'ठीक आहे — आम्ही तुमची ऑर्डर आता IndianOil च्या पोर्टलवर लावत आहोत. पोर्टल काय सांगते ते आम्ही तुम्हाला इथेच सांगू. ती थांबवायची असेल तर आता "थांबा" लिहा.',
  'Done — the order is stopped. It will not be placed on the portal. Please say the changed order once more in full.':
    'झाले — ऑर्डर थांबवली आहे. ती पोर्टलवर लावली जाणार नाही. कृपया बदललेली ऑर्डर पुन्हा एकदा पूर्ण सांगा.',
  'Done — the order is stopped. It will not be placed on the portal.':
    'झाले — ऑर्डर थांबवली आहे. ती पोर्टलवर लावली जाणार नाही.',
  'Done — the cancel is stopped. The order stays as it was.':
    'झाले — रद्द करणे थांबवले आहे. ऑर्डर होती तशीच राहील.',
  "The cancel has already gone to the portal and cannot be stopped now. The portal's answer will come here.":
    'रद्द करण्याची विनंती पोर्टलवर आधीच गेली आहे आणि आता थांबवता येणार नाही. पोर्टलचे उत्तर इथेच येईल.',
  'The order is being placed on the portal right now and cannot be stopped. When its answer comes, the option to cancel appears here.':
    'ऑर्डर आता पोर्टलवर लावली जात आहे आणि ती थांबवता येणार नाही. तिचे उत्तर येताच रद्द करण्याचा पर्याय इथेच दिसेल.',
  'Fine — the order was not placed.': 'ठीक आहे — ऑर्डर लावली नाही.',
  'No order is being placed right now, so there is nothing to stop.':
    'सध्या कोणतीही ऑर्डर लावली जात नाही, त्यामुळे थांबवण्यासारखे काहीही नाही.',
  "Okay — we're cancelling the order on IndianOil's portal now. We'll tell you here what the portal says.":
    'ठीक आहे — आम्ही आता IndianOil च्या पोर्टलवर ऑर्डर रद्द करत आहोत. पोर्टल काय सांगते ते आम्ही तुम्हाला इथेच सांगू.',
  'How many KL?': 'किती KL?',
  'Do you have your own tanker, or does the load come on a hired one?':
    'तुमचा स्वतःचा टँकर आहे, की लोड भाड्याच्या टँकरने येतो?',
  'Should this load come on your own tanker or a hired one?':
    'हा लोड तुमच्या स्वतःच्या टँकरने आणायचा आहे की भाड्याच्या टँकरने?',
  'Your earlier order was sent to the portal and its answer is still being checked. Until that is clear, a new order cannot be taken — the same load could go in twice. We will tell you here the moment it is settled.':
    'तुमची आधीची ऑर्डर पोर्टलवर पाठवली गेली आहे आणि तिचे उत्तर अजून तपासले जात आहे. हे स्पष्ट होईपर्यंत नवीन ऑर्डर घेता येणार नाही — तोच लोड दोनदा लागू शकतो. हे निश्चित होताच आम्ही तुम्हाला इथेच सांगू.',
  'To cancel the order, reply "yes". If not, reply "no".':
    'ऑर्डर रद्द करायची असेल तर "हो" लिहा. नसेल तर "नाही" लिहा.',
  'To place the order, reply "yes". If anything should change, say what.':
    'ऑर्डर लावायची असेल तर "हो" लिहा. काही बदलायचे असेल तर काय ते सांगा.',
  'To place this as one more load, reply "yes, one more". If not, reply "no".':
    'हा आणखी एक लोड म्हणून लावायचा असेल तर "हो, आणखी एक" लिहा. नसेल तर "नाही" लिहा.',
  Order: 'ऑर्डर',
  'Order {no} is already there.': 'ऑर्डर {no} आधीच आहे.',
  'An order for this fuel is already there.': 'या इंधनाची एक ऑर्डर आधीच आहे.',
  'These orders are still open:': 'या ऑर्डर्स अजून खुल्या आहेत:',
  'Do you still want one more load?': 'तरीही आणखी एक लोड लावायचा आहे का?',
  'Do you want a new load as well (one more), in place of one (cancel the old one and place a new one), or is that enough?':
    'नवीन लोड यांच्याबरोबर आणखी हवा आहे (आणखी एक), यापैकी एकाच्या जागी हवा आहे (जुनी रद्द करून नवीन लावणे), की एवढे पुरे आहे?',
  'Which order should be cancelled? Reply with its number:':
    'कोणती ऑर्डर रद्द करायची आहे? तिचा नंबर लिहा:',
  'valid till': 'पर्यंत वैध',
  "We've told the owners; the order is placed only after an owner says yes.":
    'आम्ही मालकांना सांगितले आहे; मालकाने हो म्हटल्यानंतरच ऑर्डर लावली जाते.',
  'The owners have already been told; the order is placed only after an owner says yes.':
    'मालकांना आधीच सांगितले आहे; मालकाने हो म्हटल्यानंतरच ऑर्डर लावली जाते.',
  'An order of yours is waiting for your "yes" just now — this was not added to it. Finish that first; if you want the manager\'s order too, write the fuel, KL and day after it.':
    'तुमची एक ऑर्डर सध्या तुमच्या "हो" ची वाट पाहत आहे — ही त्यात जोडली गेली नाही. आधी ती पूर्ण करा; मॅनेजरची ऑर्डरही हवी असेल तर ती झाल्यानंतर इंधन, KL आणि दिवस लिहा.',
  'An order of yours is already being put together — this was not added to it. To add it to that order, write the fuel and KL; for a separate order, say so.':
    'तुमची एक ऑर्डर आधीपासून तयार होत आहे — ही त्यात जोडली गेली नाही. ती त्या ऑर्डरमध्ये जोडायची असेल तर इंधन आणि KL लिहा; वेगळी ऑर्डर हवी असेल तर तसे सांगा.',
  'To order it, write the fuel, the KL and the day.':
    'ऑर्डर लावायची असेल तर इंधन, KL आणि दिवस लिहा.',
  "We'll check this and reply right here.": 'आम्ही हे तपासून इथेच उत्तर देऊ.',
  "We're a little busy right now. Everything you've asked has reached us — we'll reply right here.":
    'आम्ही आता थोडे व्यस्त आहोत. तुम्ही विचारलेले सर्व काही आमच्यापर्यंत पोहोचले आहे — आम्ही इथेच उत्तर देऊ.',
  'Hello! What do you need — a report, density, staff points, or a document?':
    'नमस्कार! तुम्हाला काय हवे आहे — रिपोर्ट, घनता, कर्मचाऱ्यांचे पॉइंट, किंवा एखादे कागदपत्र?',
  "We've sent the Daily Sales Report for {date}. The button on our message opens it.":
    'आम्ही {date} चा दैनिक विक्री रिपोर्ट पाठवला आहे. आमच्या मेसेजवरील बटणाने तो उघडतो.',
  'The report for {date} is ready and we are checking it. We will send it here once that is done.':
    '{date} चा रिपोर्ट तयार आहे आणि आम्ही तो तपासत आहोत. तपासून झाल्यावर आम्ही तो इथेच पाठवू.',
  "The report for {date} isn't ready yet. We're looking into it.":
    '{date} चा रिपोर्ट अजून तयार नाही. आम्ही ते पाहत आहोत.',
  'The report for {date} is being corrected. We will send the corrected one here as soon as it is done.':
    '{date} चा रिपोर्ट दुरुस्त केला जात आहे. तो पूर्ण होताच आम्ही दुरुस्त केलेला रिपोर्ट इथेच पाठवू.',
  "The report for {date} isn't ready yet. The newest one we have is for {have}, and we've already sent it — the button on our message opens it.":
    '{date} चा रिपोर्ट अजून तयार नाही. आमच्याकडे असलेला सर्वांत नवीन रिपोर्ट {have} चा आहे, आणि तो आम्ही आधीच पाठवला आहे — आमच्या मेसेजवरील बटणाने तो उघडतो.',
  "The report for {date} isn't ready yet. The most recent one we have is for {have}, and we are checking that one.":
    '{date} चा रिपोर्ट अजून तयार नाही. आमच्याकडे असलेला सर्वांत अलीकडचा रिपोर्ट {have} चा आहे, आणि तो आम्ही तपासत आहोत.',
  "The report for {date} isn't ready yet. The most recent one we have is for {have}, and that one is being corrected.":
    '{date} चा रिपोर्ट अजून तयार नाही. आमच्याकडे असलेला सर्वांत अलीकडचा रिपोर्ट {have} चा आहे, आणि तो दुरुस्त केला जात आहे.',
  'Sending the report for {date} again.': '{date} चा रिपोर्ट पुन्हा पाठवत आहोत.',
  'The density register page for {date} has reached us.':
    '{date} च्या घनता रजिस्टरचे पान आमच्यापर्यंत पोहोचले आहे.',
  "The density register page for {date} hasn't reached us.":
    '{date} च्या घनता रजिस्टरचे पान आमच्यापर्यंत पोहोचलेले नाही.',
  "The density register page for {date} hasn't reached us. Send a photo of that day's page right here.":
    '{date} च्या घनता रजिस्टरचे पान आमच्यापर्यंत पोहोचलेले नाही. त्या दिवसाच्या पानाचा फोटो इथेच पाठवा.',
  'The most recent density register page we have is for {date}.':
    'आमच्याकडे असलेले सर्वांत अलीकडचे घनता रजिस्टरचे पान {date} चे आहे.',
  'No density register page has reached us yet.':
    'घनता रजिस्टरचे एकही पान अजून आमच्यापर्यंत पोहोचलेले नाही.',
  'For {date}, {recorded} of {expected} checks are recorded.':
    '{date} साठी {expected} पैकी {recorded} तपासण्या नोंदवल्या गेल्या आहेत.',
  'For {date}, {recorded} of {expected} checks are recorded. The {window} one is open right now.':
    '{date} साठी {expected} पैकी {recorded} तपासण्या नोंदवल्या गेल्या आहेत. {window} ची तपासणी आता खुली आहे.',
  "We don't have anything recorded for {date} yet. We're looking into it.":
    '{date} साठी आमच्याकडे अजून काहीही नोंदवलेले नाही. आम्ही ते पाहत आहोत.',
  'Your outlet’s {field}: {value}': 'तुमच्या पेट्रोल पंपासाठी {field}: {value}',
  'Your outlet’s {field}: {value} — valid till {expiry}.':
    'तुमच्या पेट्रोल पंपासाठी {field}: {value} — {expiry} पर्यंत वैध.',
  'Your outlet’s {field}: {value} — it expired on {expiry}.':
    'तुमच्या पेट्रोल पंपासाठी {field}: {value} — त्याची मुदत {expiry} रोजी संपली आहे.',
  "Your {field} is not on our file yet. Tell us and we'll add it.":
    'तुमच्या {field} ची नोंद आमच्याकडे अजून नाही. आम्हाला सांगा, आम्ही ती जोडू.',
  'These outlet details are on our file: {items}. Tell us which one you need.':
    'पेट्रोल पंपाचे हे तपशील आमच्या नोंदीत आहेत: {items}. तुम्हाला कोणता हवा आहे ते सांगा.',
  'No outlet details are recorded with us yet.':
    'पेट्रोल पंपाचे कोणतेही तपशील आमच्याकडे अजून नोंदवलेले नाहीत.',
  'These are still left: {items}. The full list, and where to send the photos, is under the Kavach button at the bottom.':
    'या गोष्टी अजून बाकी आहेत: {items}. पूर्ण यादी आणि फोटो कुठे पाठवायचे ते खाली असलेल्या Kavach बटणात आहे.',
  "There's nothing left on your side right now. What MDG is still checking shows under the Kavach button at the bottom.":
    'सध्या तुमच्याकडून काहीही बाकी नाही. MDG अजून काय तपासत आहे ते खाली असलेल्या Kavach बटणात दिसते.',
  'The team has {points} points for {month}.': '{month} साठी टीमचे {points} पॉइंट आहेत.',
  '{name} is marked on leave for {date}.': '{name} ची {date} रोजी रजा नोंदवली आहे.',
  '{name} is not marked on leave for {date}.': '{name} ची {date} रोजी रजा नोंदवलेली नाही.',
  'Points were last submitted for {date} — {points} points.':
    'पॉइंट शेवटचे {date} साठी सादर केले होते — {points} पॉइंट.',
  'No points have been submitted yet.': 'कोणतेही पॉइंट अजून सादर केलेले नाहीत.',
  'These services are running for your outlet: {services}':
    'तुमच्या पेट्रोल पंपावर या सेवा सुरू आहेत: {services}',
  'No services are running for your outlet at the moment.':
    'सध्या तुमच्या पेट्रोल पंपावर कोणतीही सेवा सुरू नाही.',
  '{service} is not running for your outlet. These are the ones that are: {services}':
    '{service} तुमच्या पेट्रोल पंपावर सुरू नाही. जे सुरू आहेत ते हे आहेत: {services}',
  '{service} is not running for your outlet, and no other service is running for it either.':
    '{service} तुमच्या पेट्रोल पंपावर सुरू नाही, आणि इतर कोणतीही सेवाही सुरू नाही.',
  'The last work logged was on {date} — {service}.':
    'शेवटचे काम {date} रोजी नोंदवले गेले — {service}.',
  'No work has been logged yet.': 'अजून कोणतेही काम नोंदवलेले नाही.',
  'We need these papers from you: {items}': 'आम्हाला तुमच्याकडून ही कागदपत्रे हवी आहेत: {items}',
  'No papers are outstanding right now.': 'सध्या कोणतीही कागदपत्रे बाकी नाहीत.',
  'These papers of yours are on our file: {items}':
    'तुमची ही कागदपत्रे आमच्या फाइलमध्ये आहेत: {items}',
  'None of your papers are on our file yet.': 'तुमचे कोणतेही कागदपत्र अजून आमच्या फाइलमध्ये नाही.',
  'These papers are running out: {items}': 'या कागदपत्रांची मुदत संपत आली आहे: {items}',
  'Your {paper} — it expired on {expiry}.': 'तुमचे {paper} — त्याची मुदत {expiry} रोजी संपली.',
  'Your {paper} is on our file. No validity date is recorded against it.':
    'तुमचे {paper} आमच्या फाइलमध्ये आहे. त्यावर वैधतेची तारीख नोंदवलेली नाही.',
  'Sending your {paper}.': 'तुमचे {paper} पाठवत आहोत.',
  'Sending your {paper}. It is no longer in date — {validity}.':
    'तुमचे {paper} पाठवत आहोत. ते आता वैध नाही — {validity}.',
  "We'll check the rest and reply right here.": 'बाकीचे आम्ही तपासू आणि इथेच उत्तर देऊ.',
  "Nothing is waiting on you right now — what's left is on our side.":
    'सध्या तुमच्याकडून काहीही बाकी नाही — जे उरले आहे ते आमच्याकडे आहे.',
  'We need these from you: {items}': 'आम्हाला तुमच्याकडून हे हवे आहे: {items}',
  'Nothing is pending from your side. These are with us and we are looking at them: {items}':
    'तुमच्याकडून काहीही बाकी नाही. या गोष्टी आमच्याकडे आहेत आणि आम्ही त्या पाहत आहोत: {items}',
  "You're welcome. Anything else, just say so here.":
    'तुमचे स्वागत आहे. आणखी काही हवे असेल तर इथेच सांगा.',
  'All good here, thank you! What would you like to check about your outlet?':
    'सर्व ठीक आहे, धन्यवाद! तुमच्या पेट्रोल पंपाबद्दल काय तपासायचे आहे?',
  "That figure isn't one we can give out over chat. We'll look into it and reply right here.":
    'ही आकडेवारी आम्ही चॅटमध्ये देऊ शकत नाही. आम्ही ती तपासून इथेच उत्तर देऊ.',
  "Right — we'll take this up and reply right here.": 'ठीक आहे — आम्ही हे पाहू आणि इथेच उत्तर देऊ.',
  "Got what you sent. We'll take a look and reply right here.":
    'तुम्ही पाठवलेले मिळाले. आम्ही पाहू आणि इथेच उत्तर देऊ.',
  "We couldn't make out this voice note. Please record it again, or type your question here.":
    'आम्हाला हा व्हॉइस मेसेज समजला नाही. कृपया तो पुन्हा रेकॉर्ड करा, किंवा तुमचा प्रश्न इथे टाइप करा.',
  'This voice note is too long for us. Please send a shorter one, or type your question here.':
    'हा व्हॉइस मेसेज आमच्यासाठी खूप मोठा आहे. कृपया छोटा पाठवा, किंवा तुमचा प्रश्न इथे टाइप करा.',
  "We couldn't make out this voice note. We'll look into it — or you can type it here.":
    'आम्हाला हा व्हॉइस मेसेज समजला नाही. आम्ही तपासू — किंवा तुम्ही तो इथे टाइप करू शकता.',
  "This one needs a proper look from us — we'll reply right here.":
    'हे आम्हाला नीट पाहावे लागेल — आम्ही इथेच उत्तर देऊ.',
  "We want to be sure before we answer this — we'll check and reply right here.":
    'याचे उत्तर देण्याआधी आम्हाला खात्री करायची आहे — आम्ही तपासून इथेच उत्तर देऊ.',
  'We will see this in the morning and reply right here.':
    'आम्ही हे सकाळी पाहू आणि इथेच उत्तर देऊ.',
  "We couldn't make this out, so we're taking a look at your messages. We'll reply here.":
    'आम्हाला हे समजले नाही, म्हणून आम्ही तुमचे मेसेज स्वतः पाहत आहोत. आम्ही इथे उत्तर देऊ.',
  "We can only look at your own pump's records. If this is about another outlet, tell us right here.":
    'आम्ही फक्त तुमच्या स्वतःच्या पेट्रोल पंपाचे रेकॉर्ड पाहू शकतो. हे दुसऱ्या पेट्रोल पंपाबद्दल असेल तर आम्हाला इथेच सांगा.',
  "Tell us the name and we'll check it for you.": 'नाव सांगा, आम्ही ते तुमच्यासाठी तपासू.',
  "Got the density register page for {date} and it's on the record. We'll take a look.":
    '{date} च्या घनता रजिस्टरचे पान मिळाले आणि ते रेकॉर्डमध्ये नोंदवले आहे. आम्ही एकदा पाहू.',
  "Got the photo. Several things are waiting — {items} — so we can't be sure which one it's for. Tap “Send photo” on our message for the one it's for. We'll look at it too.":
    'फोटो मिळाला. अनेक गोष्टी बाकी आहेत — {items} — त्यामुळे तो कशासाठी आहे हे नक्की सांगता येत नाही. ज्यासाठी आहे त्यासाठी आमच्या मेसेजवर “फोटो पाठवा” दाबा. आम्हीही तो पाहू.',
  "Got the photo, we have it. Nothing is pending from your side right now, but we'll still take a look at it.":
    'फोटो मिळाला, तो आमच्याकडे आहे. सध्या तुमच्याकडून काहीही बाकी नाही, तरीही आम्ही तो पाहू.',
  "Got the photo, we'll look at it. But your order isn't complete yet — please answer our question above, here.":
    'फोटो मिळाला, आम्ही तो पाहू. पण तुमची ऑर्डर अजून पूर्ण झालेली नाही — कृपया वरील आमच्या प्रश्नाचे उत्तर इथे लिहा.',
  "Got the photo, we'll look at it. But your order isn't complete yet — pick your answer to our question below, or type it here.":
    'फोटो मिळाला, आम्ही तो पाहू. पण तुमची ऑर्डर अजून पूर्ण झालेली नाही — कृपया खाली आमच्या प्रश्नाचे उत्तर निवडा, किंवा इथे टाइप करा.',
  "Got the photo, we have it, but we couldn't add it to the register for that day. We'll sort it out.":
    'फोटो मिळाला, तो आमच्याकडे आहे, पण त्या दिवसाच्या रजिस्टरमध्ये तो जोडता आला नाही. आम्ही ते मार्गी लावू.',
  and: 'आणि',
  'Your Kavach Shuruaat plan is not active yet. It starts as soon as the payment is done, and until then there are no answers here. The payment details were sent to your WhatsApp and SMS.':
    'तुमचा Kavach Shuruaat प्लॅन अजून सुरू झालेला नाही. पेमेंट होताच तो सुरू होईल, आणि तोपर्यंत इथे उत्तरे मिळणार नाहीत. पेमेंटची माहिती तुमच्या WhatsApp आणि SMS वर पाठवली आहे.',
  ' If you cannot find them, tap "Send the payment details again" in the app.':
    ' ती सापडत नसेल तर ॲपमध्ये "पेमेंटची माहिती पुन्हा पाठवा" दाबा.',
  'Your Kavach Shuruaat plan is not active right now. Sorry, we could not send the payment details just now.':
    'तुमचा Kavach Shuruaat प्लॅन सध्या सुरू नाही. माफ करा, आम्ही आत्ता पेमेंटची माहिती पाठवू शकलो नाही.',
  ' In a little while, tap the button in the app that sends the payment details again.':
    ' थोड्या वेळाने ॲपमध्ये पेमेंटची माहिती पुन्हा पाठवणारे बटण दाबा.',
  'Your Kavach Shuruaat plan is paused because the payment did not come.':
    'तुमचा Kavach Shuruaat प्लॅन थांबला आहे, कारण पेमेंट आले नाही.',
  ' Whenever you want to start again, write anything here or tap "Get the payment details again" in the app, and the payment details will come to your WhatsApp and SMS again.':
    ' पुन्हा सुरू करायचे असेल तेव्हा इथे काहीही लिहा किंवा ॲपमध्ये "पेमेंटची माहिती पुन्हा मिळवा" दाबा, म्हणजे पेमेंटची माहिती तुमच्या WhatsApp आणि SMS वर पुन्हा येईल.',
  ' To start again, tap "Get the payment details again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' पुन्हा सुरू करण्यासाठी ॲपमध्ये "पेमेंटची माहिती पुन्हा मिळवा" दाबा, म्हणजे पेमेंटची माहिती तुमच्या WhatsApp आणि SMS वर येईल.',
  'Your Kavach Shuruaat plan has ended, so there are no answers here for now.':
    'तुमचा Kavach Shuruaat प्लॅन संपला आहे, त्यामुळे सध्या इथे उत्तरे मिळणार नाहीत.',
  ' To start it again, tap "Start again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' तो पुन्हा सुरू करण्यासाठी ॲपमध्ये "पुन्हा सुरू करा" दाबा, म्हणजे पेमेंटची माहिती तुमच्या WhatsApp आणि SMS वर येईल.',
  'Your Kavach Shuruaat plan is not running, so there are no answers here for now.':
    'तुमचा Kavach Shuruaat प्लॅन सुरू नाही, त्यामुळे सध्या इथे उत्तरे मिळणार नाहीत.',
  ' To start it, tap "Start again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' तो सुरू करण्यासाठी ॲपमध्ये "पुन्हा सुरू करा" दाबा, म्हणजे पेमेंटची माहिती तुमच्या WhatsApp आणि SMS वर येईल.',
  "I can't read photos or files. Please type your question.":
    'मी फोटो किंवा फाइल वाचू शकत नाही. कृपया तुमचा प्रश्न टाइप करा.',
  "I couldn't make out the voice note. Please type the question or record it again.":
    'मला व्हॉइस मेसेज समजला नाही. कृपया प्रश्न टाइप करा किंवा पुन्हा रेकॉर्ड करा.',
  'I answer questions about opening and running a petrol pump. Please ask yours.':
    'मी पेट्रोल पंप सुरू करणे आणि चालवणे याबद्दलच्या प्रश्नांची उत्तरे देतो. कृपया तुमचा प्रश्न विचारा.',
  "Sorry, I couldn't put the answer together just now. Please ask again in a little while.":
    'माफ करा, मला आत्ता उत्तर तयार करता आले नाही. कृपया थोड्या वेळाने पुन्हा विचारा.',
  Autopay: 'ऑटोपे',
  'Autopay is on': 'ऑटोपे सुरू आहे',
  'Autopay stopped': 'ऑटोपे बंद झाले',
  'Autopay did not go through': 'ऑटोपे झाले नाही',
  'Autopay has ended': 'ऑटोपे संपले',
  'We will refund your first month. Our team will call you about it.':
    'आम्ही तुमच्या पहिल्या महिन्याचे पैसे परत करू. आमची टीम याबद्दल तुम्हाला फोन करेल.',
  'Refund done': 'पैसे परत केले',
  'Payment date moved': 'पेमेंटची तारीख बदलली',
  'Payment received': 'पेमेंट मिळाले',
  'Got it, thank you. Anything else you wanted to ask?':
    'ठीक आहे, धन्यवाद. आणखी काही विचारायचे आहे का?',
  'Done — someone from the MDG team will call you. We work 9am to 9pm, every day.':
    'झाले — MDG टीममधील कोणीतरी तुम्हाला फोन करेल. आम्ही रोज सकाळी 9 ते रात्री 9 पर्यंत असतो.',
  'We have finished this.': 'आम्ही हे पूर्ण केले आहे.',
  'New message': 'नवीन मेसेज',
  'You have a new message': 'तुमच्यासाठी नवीन मेसेज आहे',
  '🎤 Voice message': '🎤 व्हॉइस मेसेज',
  '📷 Photo': '📷 फोटो',
  '🎬 Video': '🎬 व्हिडिओ',
  'Sorry, this is taking a little longer. We are on it and will tell you here soon.':
    'माफ करा, यासाठी थोडा जास्त वेळ लागत आहे. आम्ही यावर काम करत आहोत आणि लवकरच इथे कळवू.',
  'We could not start this just now and will look into it. Please try again later, or tell us here.':
    'आम्ही हे आत्ता सुरू करू शकलो नाही, आम्ही ते तपासू. कृपया नंतर पुन्हा प्रयत्न करा, किंवा आम्हाला इथे सांगा.',
  'The code ran out of time. Tap Send OTP to get a new one.':
    'कोडची वेळ संपली. नवीन कोड मिळवण्यासाठी OTP पाठवा दाबा.',
  'This mobile number is not registered on the weights and measures website. Check the number and try again.':
    'हा मोबाइल नंबर वजन आणि मापे वेबसाइटवर नोंदवलेला नाही. नंबर तपासा आणि पुन्हा प्रयत्न करा.',
  'The website did not accept that code. Please try again.':
    'वेबसाइटने तो कोड स्वीकारला नाही. कृपया पुन्हा प्रयत्न करा.',
  'The website did not send a code. Please try again in a few minutes.':
    'वेबसाइटने कोड पाठवला नाही. कृपया काही मिनिटांनी पुन्हा प्रयत्न करा.',
  'The website has locked this login. We will help you open it.':
    'वेबसाइटने हे लॉगिन लॉक केले आहे. ते उघडण्यासाठी आम्ही तुम्हाला मदत करू.',
  'The password could not be reset this time. Please try again, or tell us here.':
    'यावेळी पासवर्ड रीसेट करता आला नाही. कृपया पुन्हा प्रयत्न करा, किंवा आम्हाला इथेच सांगा.',
  '1. Download the letter and print it.\n2. Sign it and put your stamp on it.\n3. Send a photo or a scan of the signed letter here, with the button below.\nNo printer? Reply here and our team will help.':
    '1. पत्र डाउनलोड करा आणि त्याची प्रिंट काढा.\n2. त्यावर सही करा आणि तुमचा शिक्का मारा.\n3. सही केलेल्या पत्राचा फोटो किंवा स्कॅन खालील बटणाने इथे पाठवा.\nप्रिंटर नाही? इथे उत्तर लिहा, आमची टीम मदत करेल.',
  'the calibration certificate from the weights and measures office (the Certificate of Verification)':
    'वजन आणि माप कार्यालयाचे कॅलिब्रेशन प्रमाणपत्र (Certificate of Verification)',
  'the receipt for the calibration fee you paid (the treasury receipt)':
    'तुम्ही भरलेल्या कॅलिब्रेशन फीची पावती (ट्रेझरी पावती)',
  'For your yearly calibration subsidy claim, we need your eMaaptaul (Bihar weights and measures) login to download your calibration certificate and fee receipt. Fill it in below.\nForgot the password? Tap “Forgot password” and we will reset it with an OTP sent to your registered mobile.':
    'तुमच्या वार्षिक कॅलिब्रेशन सबसिडी क्लेमसाठी आम्हाला तुमचे eMaaptaul (बिहार वजन आणि माप) लॉगिन हवे आहे, म्हणजे आम्ही तुमचे कॅलिब्रेशन प्रमाणपत्र आणि फीची पावती डाउनलोड करू शकू. खाली भरा.\nपासवर्ड विसरलात? “पासवर्ड विसरलात” दाबा. तुमच्या रजिस्टर्ड मोबाइलवर येणाऱ्या OTP ने आम्ही पासवर्ड रीसेट करू.',
  'We need your eMaaptaul login': 'आम्हाला तुमचे eMaaptaul लॉगिन हवे आहे',
  'We need your eMaaptaul login for the calibration claim':
    'कॅलिब्रेशन क्लेमसाठी आम्हाला तुमचे eMaaptaul लॉगिन हवे आहे',
  'Opening the weights and measures site…': 'वजन आणि माप कार्यालयाची साइट उघडत आहोत…',
  'Checking the OTP…': 'OTP तपासत आहोत…',
  'That OTP did not match. Type the latest OTP again.':
    'तो OTP जुळला नाही. सर्वात नवीन OTP पुन्हा टाका.',
  'Type the OTP and the letters you see in the picture.': 'OTP आणि चित्रात दिसणारी अक्षरे टाका.',
  'Setting the new password…': 'नवीन पासवर्ड सेट करत आहोत…',
  'Done. Your login is saved and we will take it from here.':
    'झाले. तुमचे लॉगिन सेव्ह झाले आहे आणि आता पुढचे काम आम्ही करू.',
  'The reset did not work. Please try again in a few minutes.':
    'रीसेट झाले नाही. कृपया काही मिनिटांनी पुन्हा प्रयत्न करा.',
  'The OTP timed out. Send a new one.': 'OTP ची मुदत संपली. नवीन OTP पाठवा.',
  'An OTP was sent to your registered mobile. Type it here within 2 minutes.':
    'तुमच्या रजिस्टर्ड मोबाइलवर OTP पाठवला आहे. तो 2 मिनिटांच्या आत इथे टाका.',
  'Tap “Send photo” below.': 'खालील “फोटो पाठवा” दाबा.',
  'Tap “Send photo” below, or choose a file.': 'खालील “फोटो पाठवा” दाबा, किंवा फाइल निवडा.',
  'We could not open that file. Please send a photo or PDF.':
    'ती फाइल आम्हाला उघडता आली नाही. कृपया फोटो किंवा PDF पाठवा.',
  'We could not open that file. Please send a photo.':
    'ती फाइल आम्हाला उघडता आली नाही. कृपया फोटो पाठवा.',
  'We already have one for this and are checking it.':
    'हे आमच्याकडे आधीच आहे, आम्ही ते तपासत आहोत.',
  'We could not record this photo. We will look at it.':
    'हा फोटो आम्हाला नोंदवता आला नाही. आम्ही तो पाहू.',
  'Your credit and DOD report is ready. We are checking it once and will send it here shortly.':
    'तुमचा क्रेडिट आणि DOD रिपोर्ट तयार आहे. आम्ही तो एकदा तपासत आहोत आणि थोड्याच वेळात इथे पाठवू.',
  "We couldn't make your credit and DOD report just now. We're looking into it.":
    'आम्हाला तुमचा क्रेडिट आणि DOD रिपोर्ट आत्ताच तयार करता आला नाही. आम्ही ते पाहत आहोत.',
  'The IndianOil portal shows no dues for you.':
    'IndianOil पोर्टलवर तुमची कोणतीही बाकी रक्कम दिसत नाही.',
  'The safety declaration is filed': 'सेफ्टी डिक्लेरेशन भरले आहे',
  "Today's safety declaration is filed": 'आजचे सेफ्टी डिक्लेरेशन भरले आहे',
  "This week's washroom declaration is filed": 'या आठवड्याचे वॉशरूम डिक्लेरेशन भरले आहे',
  'The washroom declaration is filed': 'वॉशरूम डिक्लेरेशन भरले आहे',
  Date: 'तारीख',
  'Filed every day': 'रोज भरले जाते',
  'Next: tomorrow': 'पुढील: उद्या',
  Outside: 'बाहेर',
  Inside: 'आत',
  "Filed by MDG's team on IndianOil's portal for you":
    'MDG टीमने तुमच्यासाठी IndianOil च्या पोर्टलवर भरले',
  'Photo not available': 'फोटो उपलब्ध नाही',
  'We filed the safety declaration.': 'आम्ही सेफ्टी डिक्लेरेशन भरले आहे.',
  "We filed today's safety declaration.": 'आम्ही आजचे सेफ्टी डिक्लेरेशन भरले आहे.',
  "We filed this week's washroom declaration.": 'आम्ही या आठवड्याचे वॉशरूम डिक्लेरेशन भरले आहे.',
  'We filed the washroom declaration.': 'आम्ही वॉशरूम डिक्लेरेशन भरले आहे.',
  "The washroom declaration is already on IndianOil's portal.":
    'वॉशरूम डिक्लेरेशन IndianOil च्या पोर्टलवर आधीपासूनच आहे.',
  'We filed your washroom declaration': 'आम्ही तुमचे वॉशरूम डिक्लेरेशन भरले आहे',
  'Please send the 2 washroom photos': 'कृपया वॉशरूमचे 2 फोटो पाठवा',
  'We need 2 washroom photos': 'आम्हाला वॉशरूमचे 2 फोटो हवे आहेत',
  'That photo was not uploaded for this outlet. Send it again.':
    'तो फोटो या पेट्रोल पंपासाठी अपलोड केला नव्हता. तो पुन्हा पाठवा.',
  'The photo did not arrive. Send it again.': 'फोटो पोहोचला नाही. तो पुन्हा पाठवा.',
  'That photo is larger than 500 KB, which IndianOil’s page does not take. Send a smaller one, or take it again with the camera.':
    'तो फोटो 500 KB पेक्षा मोठा आहे, आणि IndianOil चे पेज तो स्वीकारत नाही. लहान फोटो पाठवा, किंवा कॅमेराने पुन्हा फोटो काढा.',
  'That file is not a picture. Send a photo of the washroom.':
    'ती फाइल फोटो नाही. वॉशरूमचा फोटो पाठवा.',
  'That file is not a JPEG picture, and IndianOil’s page only takes JPEG. Take a photo of the washroom with the camera and send it.':
    'ती फाइल JPEG फोटो नाही, आणि IndianOil चे पेज फक्त JPEG स्वीकारते. कॅमेराने वॉशरूमचा फोटो काढा आणि पाठवा.',
  'We are not waiting for washroom photos from this outlet right now.':
    'आम्ही सध्या या पेट्रोल पंपाकडून वॉशरूमच्या फोटोंची वाट पाहत नाही आहोत.',
  'The photos have already been sent. We are filing the declaration.':
    'फोटो आधीच पाठवले आहेत. आम्ही डिक्लेरेशन भरत आहोत.',
  'We could not file the last declaration and we are looking into it. Nothing is needed from you yet.':
    'आम्हाला मागचे डिक्लेरेशन भरता आले नाही, आम्ही ते पाहत आहोत. तुम्हाला अजून काहीही करण्याची गरज नाही.',
  'Send both photos first, one from outside and one from inside the washroom.':
    'आधी दोन्ही फोटो पाठवा, एक वॉशरूमच्या बाहेरून आणि एक आतून.',
  'Please confirm that the photos were taken today of your own washroom, then send them.':
    'कृपया खात्री करा की फोटो आज तुमच्या स्वतःच्या वॉशरूमचे काढलेले आहेत, आणि मग ते पाठवा.',
  'One of the photos is from an earlier day. Please take both photos again today, or tap “Use the same photos”.':
    'एक फोटो आधीच्या दिवसाचा आहे. कृपया आज दोन्ही फोटो पुन्हा काढा, किंवा “तेच फोटो वापरा” दाबा.',
  'There are no photos from last time to use. Please send new photos.':
    'वापरण्यासाठी मागच्या वेळचे फोटो नाहीत. कृपया नवीन फोटो पाठवा.',
  'The photos from last time are gone. Please send new photos.':
    'मागच्या वेळचे फोटो आता राहिलेले नाहीत. कृपया नवीन फोटो पाठवा.',
  'The declarations service is not switched on for this outlet.':
    'या पेट्रोल पंपासाठी डिक्लेरेशन सेवा सुरू केलेली नाही.',
  'That just changed. Try again.': 'ते आत्ताच बदलले. पुन्हा प्रयत्न करा.',
  "We could not file it on IndianOil's portal. We are looking into it.":
    'आम्हाला ते IndianOil च्या पोर्टलवर भरता आले नाही. आम्ही ते पाहत आहोत.',
  'We have sent the document you asked for in your chat.':
    'तुम्ही मागितलेले कागदपत्र आम्ही तुमच्या चॅटमध्ये पाठवले आहे.',
  "This month's earlier sales": 'या महिन्याची आधीची विक्री',
  'The month has changed — the total now covers the whole month, so there is nothing to fill here.':
    'महिना बदलला आहे — आता एकूण विक्रीत संपूर्ण महिना येतो, त्यामुळे इथे भरण्यासारखे काही नाही.',
  'Yes, this is right': 'हो, हे बरोबर आहे',
  "This month's total does not include the days before our first report. Please fill in that figure from your register below.":
    'या महिन्याच्या एकूण विक्रीत आमच्या पहिल्या रिपोर्टच्या आधीचे दिवस समाविष्ट नाहीत. कृपया तुमच्या रजिस्टरमधून तो आकडा खाली भरा.',
  "Fill in this month's earlier sales": 'या महिन्याची आधीची विक्री भरा',
  'The report you asked for.': 'तुम्ही मागितलेला रिपोर्ट.',
  'A DU OTP acknowledgement is pending and IndianOil has stopped your supply. Tap “Do it for me” below and we will do the rest.':
    'DU OTP ची पोचपावती बाकी आहे आणि IndianOil ने तुमचा पुरवठा थांबवला आहे. खालील “माझ्यासाठी करा” दाबा, बाकी आम्ही करू.',
  'A DU OTP acknowledgement is pending. Tap “Do it for me” below and we will do the rest.':
    'DU OTP ची पोचपावती बाकी आहे. खालील “माझ्यासाठी करा” दाबा, बाकी आम्ही करू.',
  'A DU OTP acknowledgement is pending': 'DU OTP ची पोचपावती बाकी आहे',
  'A DU OTP acknowledgement is pending and supply is stopped. We can submit it for you.':
    'DU OTP ची पोचपावती बाकी आहे आणि पुरवठा थांबला आहे. आम्ही ती तुमच्यासाठी सादर करू शकतो.',
  "A DU OTP acknowledgement is pending on IndianOil's portal. We can submit it for you.":
    'IndianOil च्या पोर्टलवर DU OTP ची पोचपावती बाकी आहे. आम्ही ती तुमच्यासाठी सादर करू शकतो.',
  'We submitted the DU OTP acknowledgement': 'आम्ही DU OTP ची पोचपावती सादर केली आहे',
  'We submitted your DU OTP acknowledgement to IndianOil':
    'आम्ही तुमच्या DU OTP ची पोचपावती IndianOil कडे सादर केली आहे',
  "IndianOil's portal shows no open electrical audit point right now, so there was nothing to submit.":
    'IndianOil च्या पोर्टलवर सध्या इलेक्ट्रिकल ऑडिटचा कोणताही खुला पॉइंट दिसत नाही, त्यामुळे सादर करण्यासारखे काहीच नव्हते.',
  'The SDMS portal did not accept your login, so the electrical audit compliance could not be done. Nothing was submitted on the portal. We are looking into it and will tell you here.':
    'SDMS पोर्टलने तुमचे लॉगिन स्वीकारले नाही, म्हणून इलेक्ट्रिकल ऑडिट कंप्लायन्स करता आला नाही. पोर्टलवर काहीही सबमिट झाले नाही. आम्ही तपासत आहोत आणि तुम्हाला इथेच कळवू.',
  'The electrical audit compliance could not be done just now. Nothing was submitted on the portal. We are looking into it and will tell you here.':
    'इलेक्ट्रिकल ऑडिट कंप्लायन्स आत्ता करता आला नाही. पोर्टलवर काहीही सबमिट झाले नाही. आम्ही तपासत आहोत आणि तुम्हाला इथेच कळवू.',
  'The electrical audit compliance stopped part-way: some points were saved, but the submit is not confirmed. We will check the portal and tell you here.':
    'इलेक्ट्रिकल ऑडिट कंप्लायन्स मध्येच थांबला: काही पॉइंट सेव्ह झाले आहेत, पण सबमिट झाल्याची खात्री नाही. आम्ही पोर्टल तपासून तुम्हाला इथेच कळवू.',
  'The electrical audit compliance is being worked on right now. Please ask again in a little while.':
    'इलेक्ट्रिकल ऑडिट कंप्लायन्सवर आत्ता काम सुरू आहे. कृपया थोड्या वेळाने पुन्हा विचारा.',
  'The electrical audit compliance has been run several times today already. We are looking into it and will reply here.':
    'इलेक्ट्रिकल ऑडिट कंप्लायन्स आज आधीच अनेकदा चालवला गेला आहे. आम्ही तपासत आहोत आणि इथेच उत्तर देऊ.',
  'The electrical audit compliance is submitted. On IndianOil\'s portal, {n} point(s) of {what} were marked "Yes" (complied) with "Done" as the action taken, saved and submitted.':
    'इलेक्ट्रिकल ऑडिट कंप्लायन्स सबमिट झाला आहे. IndianOil च्या पोर्टलवर {what} चे {n} पॉइंट "हो" (पूर्तता झाली) असे चिन्हांकित करून, केलेली कारवाई "झाले" भरून, सेव्ह आणि सबमिट केले.',
  'audit no.': 'ऑडिट क्र.',
  'The portal still shows some points as open. We will check and tell you here.':
    'पोर्टलवर अजूनही काही पॉइंट खुले दिसत आहेत. आम्ही तपासून तुम्हाला इथेच कळवू.',
  Page: 'पान',
  'Fuel order — please check:': 'इंधन ऑर्डर — कृपया तपासा:',
  Tanker: 'टँकर',
  'your own tanker': 'तुमचा स्वतःचा टँकर',
  'a hired tanker (IndianOil assigns one)': 'भाड्याचा टँकर (IndianOil नेमून देते)',
  'Split load: yes': 'स्प्लिट लोड: हो',
  Total: 'एकूण',
  'Reply "yes" to place it': 'ऑर्डर देण्यासाठी "हो" असे उत्तर द्या',
  'This order is ONE MORE load on top of the one above. To place it, reply "yes, one more"':
    'ही ऑर्डर वरच्या ऑर्डरव्यतिरिक्त आणखी एक लोड आहे. ती देण्यासाठी "हो, आणखी एक" असे उत्तर द्या',
  today: 'आज',
  tomorrow: 'उद्या',
  'day after tomorrow': 'परवा',
  'Already there': 'आधीच दिलेली',
  'Another order for that day': 'त्याच दिवसाची दुसरी ऑर्डर',
  'An order for a day nearby': 'जवळच्या दिवसाची ऑर्डर',
  'On the way': 'वाटेत',
  'Being cancelled': 'रद्द होत आहे',
  'being placed now': 'आता दिली जात आहे',
  'your order': 'तुमची ऑर्डर',
  "The portal's order list has not been read yet; it is read before placing":
    'पोर्टलवरील ऑर्डरची यादी अजून पाहिलेली नाही; ऑर्डर देण्यापूर्वी ती पाहिली जाते',
  'Understood from a voice note — please check the figures':
    'व्हॉइस नोटवरून समजले — कृपया आकडे तपासा',
  'IndianOil checks the funds; if they are short, the order is not taken':
    'IndianOil पैसे तपासते; ते कमी असतील तर ऑर्डर स्वीकारली जात नाही',
  date: 'तारीख',
  fuel: 'इंधन',
  quantity: 'मात्रा',
  tanker: 'टँकर',
  'split load': 'स्प्लिट लोड',
  pump: 'पंप',
  order: 'ऑर्डर',
  'The last order was refused for short funds, and no credit report came after it — it goes through only if the money is in':
    'मागील ऑर्डर पैसे कमी असल्यामुळे नाकारली गेली होती, आणि त्यानंतर क्रेडिट रिपोर्ट आला नाही — पैसे जमा असतील तरच ती दिली जाईल',
  'Tanker changed': 'टँकर बदलला',
  'Tanker details': 'टँकरची माहिती',
  'Tanker was assigned': 'टँकर नेमला गेला होता',
  'Tanker assigned': 'टँकर नेमला गेला',
  'Order number': 'ऑर्डर क्रमांक',
  Shipment: 'शिपमेंट',
  Delivery: 'डिलिव्हरी',
  'Seen on the portal just now.': 'पोर्टलवर आत्ताच दिसले.',
  'Tanker number': 'टँकर क्रमांक',
  'We will tell you here as soon as a tanker is assigned.':
    'टँकर नेमला गेला की आम्ही तुम्हाला इथेच कळवू.',
  'You asked to stop it, but it was already placed. To cancel it, write "cancel" — it is cancelled only after your "yes".':
    'तुम्ही ऑर्डर थांबवायला सांगितले होते, पण ती आधीच दिली गेली होती. ती रद्द करण्यासाठी "cancel" असे लिहा — तुमच्या "हो" नंतरच ती रद्द केली जाते.',
  "IndianOil's portal did not accept your fuel order. Nothing was ordered.":
    'IndianOil च्या पोर्टलने तुमची इंधन ऑर्डर स्वीकारली नाही. कोणतीही ऑर्डर दिली गेली नाही.',
  'Your account is on Cash & Carry — there is no credit; the money must be in before the order.':
    'तुमचे खाते कॅश अँड कॅरी वर आहे — क्रेडिट नाही; ऑर्डरपूर्वी पैसे जमा असले पाहिजेत.',
  "Your credit limit's review date has passed — IndianOil may hold the limit; please speak to the sales officer.":
    'तुमच्या क्रेडिट लिमिटच्या रिव्ह्यूची तारीख उलटून गेली आहे — IndianOil लिमिट रोखू शकते; कृपया सेल्स ऑफिसरशी बोला.',
  'Deposit that amount, then ask for the order again — it will be read back to you and placed after your "yes".':
    'तेवढी रक्कम जमा करा, मग ऑर्डर पुन्हा मागवा — ती तुम्हाला वाचून दाखवली जाईल आणि तुमच्या "हो" नंतर दिली जाईल.',
  'Our team is looking into it; if needed, speak to the sales officer.':
    'आमची टीम तपासत आहे; गरज असेल तर सेल्स ऑफिसरशी बोला.',
  "Your fuel order was sent to the portal, but the portal's answer could not be read. We are checking the portal's order list and will tell you here.":
    'तुमची इंधन ऑर्डर पोर्टलवर पाठवली गेली, पण पोर्टलचे उत्तर वाचता आले नाही. आम्ही पोर्टलवरील ऑर्डरची यादी तपासत आहोत आणि तुम्हाला इथेच कळवू.',
  'Until then, please do not place the same order on the portal yourself.':
    'तोपर्यंत कृपया तीच ऑर्डर पोर्टलवर स्वतः देऊ नका.',
  'it could not be placed on the portal within 30 minutes of your "yes"':
    'तुमच्या "हो" नंतर 30 मिनिटांच्या आत ती पोर्टलवर देता आली नाही',
  'placing orders is switched off just now': 'ऑर्डर देणे आत्ता बंद आहे',
  "the portal's form did not match your order, so Submit was not pressed":
    'पोर्टलचा फॉर्म तुमच्या ऑर्डरशी जुळला नाही, म्हणून Submit दाबले गेले नाही',
  'the portal does not offer that fuel for your outlet':
    'ते इंधन पोर्टलवर तुमच्या पेट्रोल पंपासाठी उपलब्ध नाही',
  'the portal did not accept the delivery date': 'पोर्टलने डिलिव्हरीची तारीख स्वीकारली नाही',
  'the portal did not accept the quantity': 'पोर्टलने मात्रा स्वीकारली नाही',
  "the portal's order screen did not look the way it should":
    'पोर्टलची ऑर्डर स्क्रीन जशी दिसायला हवी तशी दिसली नाही',
  'the portal was too slow': 'पोर्टल खूप हळू होते',
  'the last check before pressing Submit did not allow it':
    'Submit दाबण्यापूर्वीच्या शेवटच्या तपासणीने त्याला परवानगी दिली नाही',
  "IndianOil refused the pump's SDMS password": 'IndianOil ने पंपाचा SDMS पासवर्ड नाकारला',
  "we do not have the pump's SDMS login": 'आमच्याकडे पंपाचे SDMS लॉगिन नाही',
  'fuel ordering is paused for this pump on our side':
    'आमच्या बाजूने या पंपासाठी इंधन ऑर्डर देणे थांबवले आहे',
  'placing orders through us is not switched on for this pump yet':
    'या पंपासाठी आमच्यामार्फत ऑर्डर देणे अजून सुरू केलेले नाही',
  'ordering through us is not set up for this pump':
    'या पंपासाठी आमच्यामार्फत ऑर्डर देणे सेट केलेले नाही',
  'we have paused placing orders for now': 'आम्ही सध्या ऑर्डर देणे थांबवले आहे',
  'the portal did not open in the 30 minutes after your "yes"':
    'तुमच्या "हो" नंतरच्या 30 मिनिटांत पोर्टल उघडले नाही',
  'the portal\'s captcha could not be passed in the 30 minutes after your "yes"':
    'तुमच्या "हो" नंतरच्या 30 मिनिटांत पोर्टलचा कॅप्चा पार करता आला नाही',
  'the portal had this login on hold for a while': 'पोर्टलने हे लॉगिन काही वेळ रोखून ठेवले होते',
  'someone was working on the portal with the same login':
    'त्याच लॉगिनने पोर्टलवर कोणीतरी काम करत होते',
  'the delivery date passed before it could be placed':
    'ती देता येण्याआधी डिलिव्हरीची तारीख उलटून गेली',
  "the portal's order list did not reach that date, so a duplicate could not be ruled out":
    'पोर्टलवरील ऑर्डरची यादी त्या तारखेपर्यंत पोहोचली नाही, म्हणून डुप्लिकेट ऑर्डर नाही याची खात्री करता आली नाही',
  'after your "yes", another order of the same kind appeared on the portal':
    'तुमच्या "हो" नंतर पोर्टलवर त्याच प्रकारची आणखी एक ऑर्डर दिसली',
  'the old order was not cancelled, so the new one was not placed':
    'जुनी ऑर्डर रद्द झाली नाही, म्हणून नवीन ऑर्डर दिली गेली नाही',
  'we could not confirm the old order was cancelled, so the new one was not placed':
    'जुनी ऑर्डर रद्द झाली आहे याची खात्री करता आली नाही, म्हणून नवीन ऑर्डर दिली गेली नाही',
  'you asked to stop it': 'तुम्ही ते थांबवायला सांगितले',
  'this fuel is on a contract at your pump; we do not order contract fuels':
    'हे इंधन तुमच्या पेट्रोल पंपावर कॉन्ट्रॅक्टवर आहे; आम्ही कॉन्ट्रॅक्टवरील इंधनाची ऑर्डर देत नाही',
  'our team checked the portal: this order was not placed':
    'आमच्या टीमने पोर्टल तपासले: ही ऑर्डर दिली गेली नाही',
  'your earlier order was sent to the portal and its answer is still being checked; so that the same order is not placed twice, this one was not sent. Our team will check and tell you here':
    'तुमची आधीची ऑर्डर पोर्टलवर पाठवली होती आणि तिचे उत्तर अजून तपासले जात आहे; तीच ऑर्डर दोनदा दिली जाऊ नये, म्हणून ही पाठवली नाही. आमची टीम तपासून तुम्हाला इथेच सांगेल',
  'Put the new password in the SDMS password box in the chat (write "SDMS password"), then ask for the order again. Meanwhile you can place it on the portal yourself.':
    'चॅटमधील SDMS पासवर्ड बॉक्समध्ये नवीन पासवर्ड टाका ("SDMS password" लिहा), मग ऑर्डर पुन्हा सांगा. तोपर्यंत तुम्ही ती पोर्टलवर स्वतः देऊ शकता.',
  'You can place it on the portal yourself, or tell us here.':
    'तुम्ही ती पोर्टलवर स्वतः देऊ शकता, किंवा आम्हाला इथेच सांगा.',
  'If it is urgent, place it on the portal yourself; otherwise ask again in a while.':
    'ती तातडीची असेल तर ती पोर्टलवर स्वतः द्या; नाहीतर थोड्या वेळाने पुन्हा सांगा.',
  'If you want one more load, ask again — the order already there will be shown first.':
    'आणखी एक लोड हवा असेल तर पुन्हा सांगा — आधीपासून असलेली ऑर्डर आधी दाखवली जाईल.',
  'Ask again if you still need it.': 'अजूनही हवे असेल तर पुन्हा सांगा.',
  'The portal removes an unexecuted order from the list once it is cancelled or withdrawn — it does not show it as "Cancelled". If you still need fuel for that day, ask for a new order.':
    'पोर्टल पूर्ण न झालेली ऑर्डर रद्द किंवा मागे घेतली की यादीतून काढून टाकते — ती "रद्द" म्हणून दाखवत नाही. त्या दिवसासाठी अजूनही इंधन हवे असेल तर नवीन ऑर्डर सांगा.',
  'If needed, you can cancel it on the portal yourself.':
    'गरज असल्यास तुम्ही ती पोर्टलवर स्वतः रद्द करू शकता.',
  'a tanker is already on it, and it is not certain a cancel would stop the tanker':
    'त्यावर टँकर आधीच नेमला आहे, आणि रद्द केल्याने टँकर थांबेल की नाही हे निश्चित नाही',
  'Please speak to the depot or the sales officer at once; our team is looking too.':
    'कृपया डेपो किंवा सेल्स ऑफिसरशी ताबडतोब बोला; आमची टीमही पाहत आहे.',
  "the portal's list of cancel reasons had none that we could pick on your behalf":
    'पोर्टलवरील रद्द करण्याच्या कारणांच्या यादीत तुमच्या वतीने निवडता येईल असे एकही कारण नव्हते',
  "We'll look into it and tell you here. If you need to, you can also cancel it on the portal yourself.":
    'आम्ही ते तपासून तुम्हाला इथेच सांगू. गरज असल्यास तुम्ही ती पोर्टलवर स्वतःही रद्द करू शकता.',
  "this order is no longer on the portal's list — it may already be gone":
    'ही ऑर्डर आता पोर्टलच्या यादीत दिसत नाही — ती कदाचित आधीच काढली गेली असेल',
  "We'll check the portal and tell you here.": 'आम्ही पोर्टल तपासून तुम्हाला इथेच सांगू.',
  'Write "SDMS password" in the chat and put in the new one. Meanwhile you can cancel it on the portal yourself.':
    'चॅटमध्ये "SDMS password" लिहा आणि नवीन पासवर्ड टाका. तोपर्यंत तुम्ही ती पोर्टलवर स्वतः रद्द करू शकता.',
  'This order': 'ही ऑर्डर',
  'If needed, speak to the sales officer.': 'गरज असल्यास सेल्स ऑफिसरशी बोला.',
  'If needed, speak to the depot or the sales officer. We will tell you here as soon as a tanker is assigned.':
    'गरज असल्यास डेपो किंवा सेल्स ऑफिसरशी बोला. टँकर नेमला जाताच आम्ही तुम्हाला इथेच सांगू.',
  'If you no longer need it, write "cancel" — it is cancelled only after your "yes". If you do, speak to the sales officer.':
    'आता गरज नसेल तर "cancel" लिहा — तुमच्या "हो" नंतरच ती रद्द केली जाते. गरज असेल तर सेल्स ऑफिसरशी बोला.',
  'The tanker told earlier will not come on this order.':
    'आधी सांगितलेला टँकर या ऑर्डरवर येणार नाही.',
  'If you still need the fuel, ask for a new order, or speak to the sales officer.':
    'इंधन अजूनही हवे असेल तर नवीन ऑर्डर सांगा, किंवा सेल्स ऑफिसरशी बोला.',
  'If you want both, nothing to do. If one is a mistake, tell us — we never cancel anything by ourselves.':
    'दोन्ही हव्या असतील तर काहीही करायचे नाही. एखादी चुकून दिली गेली असेल तर आम्हाला सांगा — आम्ही कधीच स्वतः काहीही रद्द करत नाही.',
  "the portal's captcha is not getting through": 'पोर्टलचा कॅप्चा पास होत नाही',
  'the portal has put the login on hold for a while': 'पोर्टलने काही वेळासाठी लॉगिन थांबवले आहे',
  'someone is working on the portal with the same login':
    'त्याच लॉगिनने पोर्टलवर कोणीतरी काम करत आहे',
  'the portal is not opening just now': 'पोर्टल सध्या उघडत नाही',
  "The pump's SDMS password is not working, so we cannot look at your open orders on the portal — you will not hear about tankers for now.":
    'पेट्रोल पंपाचा SDMS पासवर्ड चालत नाही, त्यामुळे आम्ही पोर्टलवर तुमच्या खुल्या ऑर्डर पाहू शकत नाही — सध्या टँकर नेमल्याची बातमी तुम्हाला मिळणार नाही.',
  'Checking the fuel orders is paused for this pump on our side, so you will not hear about tankers for now.':
    'आमच्या बाजूने या पेट्रोल पंपासाठी इंधन ऑर्डरची तपासणी थांबली आहे, त्यामुळे सध्या टँकर नेमल्याची बातमी तुम्हाला मिळणार नाही.',
  'Write "SDMS password" in the chat and put in the new one; the checks start again by themselves.':
    'चॅटमध्ये "SDMS password" लिहा आणि नवीन पासवर्ड टाका; तपासण्या आपोआप पुन्हा सुरू होतील.',
  'Meanwhile you can check the portal yourself, or tell us here.':
    'तोपर्यंत तुम्ही पोर्टल स्वतः पाहू शकता, किंवा आम्हाला इथेच सांगा.',
  'There is no open order.': 'कोणतीही खुली ऑर्डर नाही.',
  'Diesel (HSD)': 'डिझेल (HSD)',
  'Petrol (MS)': 'पेट्रोल (MS)',
  'The photo is not clear': 'फोटो स्पष्ट नाही',
  'It is the wrong page': 'हे चुकीचे पान आहे',
  "The numbers don't match": 'आकडे जुळत नाहीत',
  'It is not updated for today': 'आजसाठी अपडेट केलेले नाही',
  'Kavach: please send again': 'Kavach: कृपया पुन्हा पाठवा',
  'Kavach: a note from MDG': 'Kavach: MDG कडून एक निरोप',
  'DTO trade licence': 'DTO ट्रेड लायसन्स',
  'Weights & measures certificate': 'वजन आणि मापे सर्टिफिकेट',
  'PESO licence': 'PESO लायसन्स',
  'Fuel purchase invoice': 'इंधन खरेदीचे इन्व्हॉइस',
  'Deposit from the dealer': 'डीलरकडून डिपॉझिट',
  'Fleet card sales settled': 'फ्लीट कार्ड विक्रीचे पेमेंट जमा झाले',
  'Commission paid to the dealer': 'डीलरला दिलेले कमिशन',
  'Interest charged on the outstanding': 'बाकी रकमेवर आकारलेले व्याज',
  'Charge on the account': 'खात्यावर लावलेले शुल्क',
  'Loan / EMI recovery': 'कर्ज / EMI वसुली',
  'Entry posted on the wrong side': 'चुकीच्या बाजूला नोंदवलेली एन्ट्री',
  'Unrecognised ledger entry': 'ओळख न पटलेली लेजर एन्ट्री',
  'Outstanding does not match the portal': 'बाकी रक्कम पोर्टलशी जुळत नाही',
  Diesel: 'डिझेल',
  Petrol: 'पेट्रोल',
  'That complaint is already being filed again. Check the summary above and say yes there.':
    'ती तक्रार आधीच पुन्हा नोंदवली जात आहे. वरील सारांश पहा आणि तिथे हो म्हणा.',
  'That question is closed now. Please look at the box above.':
    'तो प्रश्न आता बंद झाला आहे. कृपया वरील बॉक्स पहा.',
  'Your yes came too late, so nothing was filed. Tell me again if you still want it.':
    'तुमचा होकार उशिरा आला, त्यामुळे काहीही नोंदवले गेले नाही. तुम्हाला अजूनही हवे असेल तर मला पुन्हा सांगा.',
  'There was no answer in 30 minutes, so nothing was filed. Tell me again if you still want it.':
    '30 मिनिटांत उत्तर आले नाही, त्यामुळे काहीही नोंदवले गेले नाही. तुम्हाला अजूनही हवे असेल तर मला पुन्हा सांगा.',
  'XP petrol': 'XP पेट्रोल',
  Dispenser: 'डिस्पेन्सर',
  Complaint: 'तक्रार',
  'Goes to': 'कुठे जाते',
  Problem: 'समस्या',
  'Which machine': 'कोणते मशीन',
  'E-mail to the card machine company': 'कार्ड मशीन कंपनीला ई-मेल',
  'Product dip': 'इंधनाची डिप',
  'Water dip': 'पाण्याची डिप',
  'Sales stopped': 'विक्री थांबली',
  Fuels: 'इंधन',
  'Dispensers closed': 'डिस्पेन्सर बंद',
  'Nozzles closed': 'नोझल बंद',
  'You said': 'तुम्ही सांगितले',
  'If there is a leak or fire risk right now, stop sales first.':
    'सध्या गळती किंवा आगीचा धोका असेल, तर आधी विक्री थांबवा.',
  'Is this right? Shall I file it? Write "yes" or tap the button.':
    'हे बरोबर आहे का? मी नोंदवू का? "हो" लिहा किंवा बटण दाबा.',
  'I will tell you as soon as an engineer is on it.': 'इंजिनिअर कामाला लागताच मी तुम्हाला कळवेन.',
  'This complaint is already filed': 'ही तक्रार आधीच नोंदवली आहे',
  'Our team is looking into it.': 'आमची टीम ते पाहत आहे.',
  'The complaint could not be filed': 'तक्रार नोंदवता आली नाही',
  'An engineer is on it.': 'इंजिनिअर कामाला लागला आहे.',
  'An engineer is on it': 'इंजिनिअर कामाला लागला',
  'Is it working now? If it is still not working, tap "No, still not working" and I will reopen it.':
    'आता व्यवस्थित चालू आहे का? अजूनही चालत नसेल, तर "नाही, अजूनही चालत नाही" दाबा, मी तक्रार पुन्हा उघडेन.',
  'Is it working now?': 'आता व्यवस्थित चालू आहे का?',
  'If there is no answer IndianOil may close it by itself.':
    'उत्तर न मिळाल्यास IndianOil ती आपोआप बंद करू शकते.',
  'Complaint closed': 'तक्रार बंद झाली',
  'The complaint has been re-opened.': 'तक्रार पुन्हा उघडली आहे.',
  'The engineer will come again.': 'इंजिनिअर पुन्हा येईल.',
  'Complaint re-opened': 'तक्रार पुन्हा उघडली',
  'Complaint sent back': 'तक्रार परत आली',
  'IndianOil will do this work itself.': 'हे काम IndianOil स्वतः करेल.',
  'I will keep you posted.': 'पुढची माहिती मी तुम्हाला कळवत राहीन.',
  "IndianOil's system closed this complaint.": 'IndianOil च्या सिस्टीमने ही तक्रार बंद केली.',
  'Tell me if the problem is still there.': 'समस्या अजूनही असेल, तर मला सांगा.',
  'Complaint closed by the system': 'सिस्टीमने तक्रार बंद केली',
  'Done, we are taking it up now.': 'ठीक आहे, आम्ही आता हे हाती घेत आहोत.',
  'We already know about this one.': 'आम्हाला याबद्दल आधीच माहिती आहे.',
  'That did not go through just now. Please try again in a little while.':
    'हे आत्ता पोहोचले नाही. कृपया थोड्या वेळाने पुन्हा प्रयत्न करा.',
  'I have e-mailed the card machine company a reminder. You are in copy.':
    'मी कार्ड मशीन कंपनीला आठवण करून देणारा ई-मेल पाठवला आहे. तुम्ही कॉपीमध्ये आहात.',
  "I do not have the card machine company's address right now.":
    'कार्ड मशीन कंपनीचा पत्ता सध्या माझ्याकडे नाही.',
  'I cannot send this e-mail right now. You can send it yourself.':
    'मी हा ई-मेल आत्ता पाठवू शकत नाही. तुम्ही तो स्वतः पाठवू शकता.',
  'Noted that you reminded the card machine company. I will keep following it.':
    'तुम्ही कार्ड मशीन कंपनीला आठवण करून दिली, हे नोंदवले आहे. मी पाठपुरावा करत राहीन.',
  'Test run: the form was filled and checked, all correct, but not sent to IndianOil yet':
    'चाचणी: फॉर्म भरून तपासला, सर्व बरोबर होते, पण IndianOil ला अजून पाठवलेला नाही',
  'What is the problem with?': 'ही समस्या कशाची आहे?',
  'Which card machine?': 'कोणते कार्ड मशीन?',
  'Which dispenser?': 'कोणता डिस्पेन्सर?',
  'Which tank?': 'कोणती टाकी?',
  'What is the product dip in the tank? Measure with the dip rod and tell me (in mm).':
    'टाकीतील इंधनाची डिप किती आहे? डिप रॉडने मोजून मला सांगा (mm मध्ये).',
  'And the water dip? (in mm, 0 if there is no water)':
    'आणि पाण्याची डिप? (mm मध्ये, पाणी नसेल तर 0)',
  'How many nozzles does that dispenser have in all? (write the number)':
    'त्या डिस्पेन्सरला एकूण किती नोझल आहेत? (नंबर लिहा)',
  'How many nozzles are not working?': 'किती नोझल चालत नाहीत?',
  All: 'सर्व',
  'Has this stopped sales?': 'यामुळे विक्री थांबली आहे का?',
  'Which fuel is not being sold? (pick one or more)':
    'कोणत्या इंधनाची विक्री होत नाही? (एक किंवा अधिक निवडा)',
  'How many dispensers are closed?': 'किती डिस्पेन्सर बंद आहेत?',
  'Send it for me': 'माझ्या वतीने पाठवा',
  'Your e-mail is copied in': 'तुमचा ई-मेल कॉपीमध्ये आहे',
  "I'll send it myself": 'मी स्वतः पाठवेन',
  'I write the mail, you just send it': 'मेल मी लिहीन, तुम्ही फक्त पाठवा',
  'Our e-mail may already have gone: the mail server did not answer. You are in copy, so check your inbox first. If it is not there, send it yourself; I will write it for you.':
    'आमचा ई-मेल कदाचित आधीच गेला असेल: मेल सर्व्हरने उत्तर दिले नाही. तुम्ही कॉपीमध्ये आहात, म्हणून आधी तुमचा इनबॉक्स तपासा. तिथे नसेल तर तो स्वतः पाठवा; मी तो तुमच्यासाठी लिहून देईन.',
  'We could not send the e-mail just now. You can send it yourself; I will write it for you.':
    'आम्ही आत्ता ई-मेल पाठवू शकलो नाही. तुम्ही तो स्वतः पाठवू शकता; मी तो तुमच्यासाठी लिहून देईन.',
  'IndianOil asks that the card machine company gets an e-mail about this first. How should it be sent?':
    'IndianOil चे म्हणणे आहे की याबद्दल आधी कार्ड मशीन कंपनीला ई-मेल जावा. तो कसा पाठवायचा?',
  'The full e-mail is below. Once you have sent it, tell me: have you sent it?':
    'संपूर्ण ई-मेल खाली आहे. पाठवल्यानंतर मला सांगा: तुम्ही पाठवला का?',
  'Yes, sent today': 'हो, आज पाठवला',
  'Yes, on another day': 'हो, दुसऱ्या दिवशी',
  'Which day did you send it?': 'तुम्ही तो कोणत्या दिवशी पाठवला?',
  Today: 'आज',
  Yesterday: 'काल',
  'How many nozzles are closed in all?': 'एकूण किती नोझल बंद आहेत?',
  'What should change?': 'काय बदलायचे आहे?',
  'Add something': 'काहीतरी जोडा',
  'What should I add? Write it here.': 'मी काय जोडू? इथे लिहा.',
  'What is still wrong?': 'अजूनही काय समस्या आहे?',
  'Same problem again': 'पुन्हा तीच समस्या',
  'Better, but not fully fixed': 'थोडे बरे झाले, पण पूर्ण ठीक झाले नाही',
  'No engineer came': 'इंजिनिअर आलाच नाही',
  'File a new one anyway': 'तरीही नवीन तक्रार नोंदवा',
  'Leave it': 'राहू द्या',
  'Yes, reopen it': 'हो, पुन्हा उघडा',
  'I will file the same complaint again, with the same details':
    'मी तीच तक्रार त्याच माहितीसह पुन्हा नोंदवेन',
  'IndianOil will be told it is not fixed': 'IndianOil ला कळवले जाईल की ते ठीक झालेले नाही',
  'No, leave it': 'नाही, राहू द्या',
  'Remind the card-machine company': 'कार्ड मशीन कंपनीला आठवण करून द्या',
  'Tell us': 'आम्हाला सांगा',
  "I'll wait": 'मी थांबेन',
  'Our reminder e-mail may already have gone: the mail server did not answer. You are in copy, so check your inbox first. If it is not there, send it yourself; I will write it for you.':
    'आमचा आठवण करून देणारा ई-मेल कदाचित आधीच गेला असेल: मेल सर्व्हरने उत्तर दिले नाही. तुम्ही कॉपीमध्ये आहात, म्हणून आधी तुमचा इनबॉक्स तपासा. तिथे नसेल तर तो स्वतः पाठवा; मी तो तुमच्यासाठी लिहून देईन.',
  'We could not send the reminder e-mail just now. You can send it yourself; I will write it for you.':
    'आम्ही आठवण करून देणारा ई-मेल आत्ता पाठवू शकलो नाही. तुम्ही तो स्वतः पाठवू शकता; मी तो तुमच्यासाठी लिहून देईन.',
  'How should the reminder e-mail to the card machine company be sent?':
    'कार्ड मशीन कंपनीला आठवण करून देणारा ई-मेल कसा पाठवायचा?',
  'The reminder e-mail is below. Once you have sent it, tell me: have you sent it?':
    'आठवण करून देणारा ई-मेल खाली आहे. पाठवल्यानंतर मला सांगा: तुम्ही पाठवला का?',
  'Yes, I sent it': 'हो, मी पाठवला',
  'Not now': 'आता नाही',
  'Checking your machines…': 'तुमची मशीन्स तपासत आहोत…',
  'What is wrong?': 'काय समस्या आहे?',
  'Something else': 'आणखी काही',
  'Not fixed, so it was filed again': 'दुरुस्त झाले नाही, म्हणून पुन्हा नोंदवली गेली',
  'Open the app': 'ॲप उघडा',
  'For the mock drill report, choose below which emergency you practised and send 2 photos. We will fill in the rest.':
    'मॉक ड्रिल रिपोर्टसाठी खाली कोणत्या आणीबाणीचा सराव केला ते निवडा आणि 2 फोटो पाठवा. बाकी आम्ही भरू.',
  'Please send the mock drill report': 'कृपया मॉक ड्रिल रिपोर्ट पाठवा',
  'Send 2 photos for the mock drill report and we will fill in the rest':
    'मॉक ड्रिल रिपोर्टसाठी 2 फोटो पाठवा, बाकी आम्ही भरू',
  'Please send the mock drill photos again': 'कृपया मॉक ड्रिलचे फोटो पुन्हा पाठवा',
  'The mock drill photos need to be sent again, please open the chat':
    'मॉक ड्रिलचे फोटो पुन्हा पाठवावे लागतील, कृपया चॅट उघडा',
  'We have your mock drill report. We are checking the photos, and after that we will file it on the IndianOil portal.':
    'आम्हाला तुमचा मॉक ड्रिल रिपोर्ट मिळाला आहे. आम्ही फोटो तपासत आहोत, आणि त्यानंतर तो IndianOil पोर्टलवर सादर करू.',
  'We have your mock drill report': 'आम्हाला तुमचा मॉक ड्रिल रिपोर्ट मिळाला',
  'We have filed the mock drill report on the IndianOil portal. Now we are waiting for the Field Officer’s approval.':
    'आम्ही मॉक ड्रिल रिपोर्ट IndianOil पोर्टलवर सादर केला आहे. आता फील्ड ऑफिसरच्या मंजुरीची वाट पाहत आहोत.',
  'We filed the mock drill report': 'आम्ही मॉक ड्रिल रिपोर्ट सादर केला',
  'We filed your mock drill report on the IndianOil portal':
    'आम्ही तुमचा मॉक ड्रिल रिपोर्ट IndianOil पोर्टलवर सादर केला',
  'Pump details': 'पंपाची माहिती',
  'A few things about your pump. Fill them once; you can change them later.':
    'तुमच्या पंपाबद्दल काही गोष्टी. एकदाच भरा; नंतर बदलता येतील.',
  "Please fill in your pump's details — it takes a minute.":
    'कृपया तुमच्या पंपाची माहिती भरा — एक मिनिट लागेल.',
  'Fill in your pump details': 'तुमच्या पंपाची माहिती भरा',
  'Which state is your petrol pump in?': 'तुमचा पेट्रोल पंप कोणत्या राज्यात आहे?',
  'Bank holidays differ from state to state. This keeps your credit due dates right.':
    'बँकेच्या सुट्ट्या प्रत्येक राज्यात वेगळ्या असतात. यामुळे तुमच्या क्रेडिटच्या देय तारखा बरोबर राहतात.',
  email: 'ईमेल',
  'We could not send your bill again just now. Ask again in a little while, or tap "Send again" on the bill strip at the top.':
    'आम्ही आत्ता तुमचे बिल पुन्हा पाठवू शकलो नाही. थोड्या वेळाने पुन्हा सांगा, किंवा वरच्या बिलाच्या पट्टीवरील "पुन्हा पाठवा" दाबा.',
  ' To get the bill again, tap "Send again" on the bill strip at the top.':
    ' बिल पुन्हा हवे असल्यास वरच्या बिलाच्या पट्टीवरील "पुन्हा पाठवा" दाबा.',
  'Complete payment': 'पेमेंट पूर्ण करा',
  "Welcome to Dealer Kavach! This is your direct chat with MDG's team — ask anything here. Below is a short video on how the app works. It also shows how to add your partner as another owner, so either of you can fill in what we ask for. To begin, tell us which company your petrol pump is with.":
    'Dealer Kavach मध्ये स्वागत आहे! ही MDG टीमशी तुमची थेट चॅट आहे — इथे काहीही विचारा. खाली ॲप कसे चालते याचा एक छोटा व्हिडिओ आहे. त्यात तुमच्या भागीदाराला दुसरा मालक म्हणून कसे जोडायचे हेही दाखवले आहे, म्हणजे तुम्हा दोघांपैकी कोणीही आम्ही विचारलेली माहिती भरू शकेल. सुरू करण्यासाठी, तुमचा पेट्रोल पंप कोणत्या कंपनीचा आहे ते आम्हाला सांगा.',
  'First step: pick your company below.': 'पहिला टप्पा: खाली तुमची कंपनी निवडा.',
  'In what name and address should the bill be made? Add a GST number if you want to, or leave it.':
    'बिल कोणत्या नावाने आणि पत्त्यावर बनवायचे? हवे असल्यास GST नंबर टाका, नाहीतर सोडून द्या.',
  'Your bill has been sent.': 'तुमचे बिल पाठवले आहे.',
  'We have received your payment, thank you!': 'आम्हाला तुमचे पेमेंट मिळाले, धन्यवाद!',
  'Thank you! We are now getting your services ready to start.':
    'धन्यवाद! आम्ही आता तुमच्या सेवा सुरू करण्याची तयारी करत आहोत.',
  'We helped you get started in the app.': 'आम्ही तुम्हाला ॲपमध्ये सुरुवात करण्यास मदत केली.',
  "We chose your pump's company for you.": 'आम्ही तुमच्या पंपाची कंपनी तुमच्यासाठी निवडली.',
  'We filled in your bill details for you.': 'आम्ही तुमच्यासाठी तुमच्या बिलाचा तपशील भरला.',
  'Your services have started. In the first days our team will keep a close eye on everything.':
    'तुमच्या सेवा सुरू झाल्या आहेत. सुरुवातीच्या दिवसांत आमची टीम सर्व गोष्टींवर बारकाईने लक्ष ठेवेल.',
  "Your pump's company": 'तुमच्या पंपाची कंपनी',
  'Bill name and address': 'बिलाचे नाव आणि पत्ता',
  'Your bill': 'तुमचे बिल',
  'Getting your services ready': 'सेवा सुरू होण्याची तयारी',
  'We helped you get started': 'आम्ही सुरुवात करण्यास मदत केली',
  'We chose your company': 'आम्ही कंपनी निवडली',
  'We filled in your bill details': 'आम्ही बिलाचा तपशील भरला',
  'Your services have started': 'तुमच्या सेवा सुरू झाल्या आहेत',
  'Please tell us which company your petrol pump is with. Open the company card in this chat and pick it. Ask here if you have any question.':
    'कृपया तुमचा पेट्रोल पंप कोणत्या कंपनीचा आहे ते सांगा. या चॅटमधील कंपनीचे कार्ड उघडा आणि ती निवडा. काही प्रश्न असल्यास इथेच विचारा.',
  'The name and address for your bill are still pending. Open the bill card in this chat and fill them in. Ask here if you have any question.':
    'तुमच्या बिलाचे नाव आणि पत्ता अजून बाकी आहे. या चॅटमधील बिलाचे कार्ड उघडा आणि ते भरा. काही प्रश्न असल्यास इथेच विचारा.',
  'Your portal logins are still pending. Open the login box in this chat and add them. Ask here if you have any question.':
    'तुमचे पोर्टल लॉगिन अजून बाकी आहेत. या चॅटमधील लॉगिन बॉक्स उघडा आणि ते भरा. काही प्रश्न असल्यास इथेच विचारा.',
  ' If it has not reached you, you can ask for it again from the app.':
    ' ते तुम्हाला मिळाले नसेल, तर तुम्ही ॲपमधून ते पुन्हा मागवू शकता.',
  'Which password do you want to change? Choose it below — then type the new one there, or tap "Forgot password?".':
    'कोणता पासवर्ड बदलायचा आहे? खाली तो निवडा — मग तिथेच नवीन पासवर्ड टाका, किंवा "पासवर्ड विसरलात?" दाबा.',
  'Which password to change': 'कोणता पासवर्ड बदलायचा',
  'Do you also own a tanker? If yes, we also need your IndianOil Partners login. Tap Yes or No below.':
    'तुमचा टँकरही आहे का? असल्यास आम्हाला तुमचे IndianOil Partners लॉगिनही हवे आहे. खाली हो किंवा नाही दाबा.',
  'Do you also own a tanker?': 'तुमचा टँकरही आहे का?',
  'Your outlet cannot lift fuel right now. The supply report shows the work still pending. Please get it done so fuel can be lifted again.':
    'तुमचा पेट्रोल पंप सध्या इंधन उचलू शकत नाही. सप्लाय रिपोर्टमध्ये बाकी असलेले काम दिसत आहे. कृपया ते पूर्ण करा, म्हणजे इंधन पुन्हा उचलता येईल.',
  'Your supply report is ready. Nothing is holding up your supply at the moment.':
    'तुमचा सप्लाय रिपोर्ट तयार आहे. सध्या तुमचा सप्लाय कशानेही अडलेला नाही.',
  'We could not get a clear answer from the portal. Please look at the supply report and check the portal yourself too.':
    'आम्हाला पोर्टलकडून स्पष्ट उत्तर मिळाले नाही. कृपया सप्लाय रिपोर्ट पहा आणि पोर्टलही स्वतः तपासा.',
  'The reset stopped part-way. Tap Forgot password again to start over.':
    'रीसेट मध्येच थांबला. पुन्हा सुरू करण्यासाठी "पासवर्ड विसरलात?" पुन्हा दाबा.',
  'IndianOil has expired your SDMS password (it asks for a new one every few months). If you have already set a new one, enter it below. If not, tap "Forgot password?" — an OTP will come to the mobile registered with SDMS; type the OTP and your new password here, and we do the rest.':
    'IndianOil ने तुमचा SDMS पासवर्ड कालबाह्य केला आहे (ते दर काही महिन्यांनी नवीन पासवर्ड मागतात). तुम्ही आधीच नवीन पासवर्ड बनवला असेल, तर तो खाली टाका. नसेल, तर "पासवर्ड विसरलात?" दाबा — SDMS मध्ये नोंदवलेल्या मोबाइलवर OTP येईल; OTP आणि तुमचा नवीन पासवर्ड इथे टाका, बाकी आम्ही करू.',
  'Your SDMS password no longer works — it may have been changed. Enter the new one below, or tap "Forgot password?" to set a new one with an OTP.':
    'तुमचा SDMS पासवर्ड आता चालत नाही — तो बदलला गेला असेल. नवीन पासवर्ड खाली टाका, किंवा OTP ने नवीन पासवर्ड बनवण्यासाठी "पासवर्ड विसरलात?" दाबा.',
  'Your SDMS password has expired': 'तुमचा SDMS पासवर्ड कालबाह्य झाला आहे',
  'Your SDMS password is not working': 'तुमचा SDMS पासवर्ड चालत नाही',
  'Your SDMS password has expired, we need a new one':
    'तुमचा SDMS पासवर्ड कालबाह्य झाला आहे, आम्हाला नवीन पासवर्ड हवा आहे',
  'Your SDMS password is not working, we need a new one':
    'तुमचा SDMS पासवर्ड चालत नाही, आम्हाला नवीन पासवर्ड हवा आहे',
  "Your new IRAS password is set on IndianOil's website and we have saved it. Your reports will start coming in again shortly.":
    'तुमचा नवीन IRAS पासवर्ड IndianOil च्या वेबसाइटवर सेट झाला आहे आणि आम्ही तो सेव्ह केला आहे. तुमचे रिपोर्ट थोड्या वेळात पुन्हा येऊ लागतील.',
  "We have saved your new IRAS password. IndianOil's website did not clearly confirm the change — it will be checked the next time your reports run, and if it doesn't work, tap Forgot password again.":
    'आम्ही तुमचा नवीन IRAS पासवर्ड सेव्ह केला आहे. IndianOil च्या वेबसाइटने बदलाची स्पष्ट खात्री दिली नाही — तुमचे रिपोर्ट पुढच्या वेळी चालतील तेव्हा तो तपासला जाईल, आणि चालला नाही तर पुन्हा "पासवर्ड विसरलात?" दाबा.',
  "Your new Old SDMS password is set on IndianOil's website and we have saved it.":
    'तुमचा नवीन Old SDMS पासवर्ड IndianOil च्या वेबसाइटवर सेट झाला आहे आणि आम्ही तो सेव्ह केला आहे.',
  "We have saved your new Old SDMS password. IndianOil's website did not clearly confirm the change — if it doesn't work, tap Forgot password again.":
    'आम्ही तुमचा नवीन Old SDMS पासवर्ड सेव्ह केला आहे. IndianOil च्या वेबसाइटने बदलाची स्पष्ट खात्री दिली नाही — तो चालला नाही तर पुन्हा "पासवर्ड विसरलात?" दाबा.',
  "Your new SDMS password is set on IndianOil's website and we have saved it. Your services will run again shortly.":
    'तुमचा नवीन SDMS पासवर्ड IndianOil च्या वेबसाइटवर सेट झाला आहे आणि आम्ही तो सेव्ह केला आहे. तुमच्या सेवा थोड्या वेळात पुन्हा चालू होतील.',
  "We have saved your new SDMS password. IndianOil's website did not confirm the change, so it will be checked the next time your services run.":
    'आम्ही तुमचा नवीन SDMS पासवर्ड सेव्ह केला आहे. IndianOil च्या वेबसाइटने बदलाची खात्री दिली नाही, त्यामुळे तुमच्या सेवा पुढच्या वेळी चालतील तेव्हा तो तपासला जाईल.',
  'We saved your new IRAS password': 'आम्ही तुमचा नवीन IRAS पासवर्ड सेव्ह केला',
  'We saved your new Old SDMS password': 'आम्ही तुमचा नवीन Old SDMS पासवर्ड सेव्ह केला',
  'We saved your new SDMS password': 'आम्ही तुमचा नवीन SDMS पासवर्ड सेव्ह केला',
  "IndianOil's website did not accept that user ID for a reset. Type your IRAS user ID in the box, then tap Forgot password again.":
    'IndianOil च्या वेबसाइटने रीसेटसाठी तो यूझर ID स्वीकारला नाही. बॉक्समध्ये तुमचा IRAS यूझर ID टाका, मग पुन्हा "पासवर्ड विसरलात?" दाबा.',
  'IndianOil has no mobile number on record for this IRAS login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.':
    'IndianOil कडे या IRAS लॉगिनसाठी मोबाइल नंबर नोंदवलेला नाही, म्हणून OTP पाठवता आला नाही. तुमच्या IndianOil सेल्स ऑफिसरला तो जोडण्यास सांगा, मग पुन्हा प्रयत्न करा. आम्हालाही कळवले गेले आहे.',
  "IndianOil's website did not accept that user ID for a reset. Type your Old SDMS user ID in the box, then tap Forgot password again.":
    'IndianOil च्या वेबसाइटने रीसेटसाठी तो यूझर ID स्वीकारला नाही. बॉक्समध्ये तुमचा Old SDMS यूझर ID टाका, मग पुन्हा "पासवर्ड विसरलात?" दाबा.',
  'IndianOil has no mobile number on record for this login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.':
    'IndianOil कडे या लॉगिनसाठी मोबाइल नंबर नोंदवलेला नाही, म्हणून OTP पाठवता आला नाही. तुमच्या IndianOil सेल्स ऑफिसरला तो जोडण्यास सांगा, मग पुन्हा प्रयत्न करा. आम्हालाही कळवले गेले आहे.',
  'The time for this OTP ran out. Tap Forgot password again to get a new one.':
    'या OTP ची वेळ संपली. नवीन OTP मिळवण्यासाठी पुन्हा "पासवर्ड विसरलात?" दाबा.',
  "IndianOil's website closed the OTP form. Tap Forgot password again to get a new OTP.":
    'IndianOil च्या वेबसाइटने OTP चा फॉर्म बंद केला. नवीन OTP मिळवण्यासाठी पुन्हा “पासवर्ड विसरलात” दाबा.',
  'Stopped: the new password was saved in the box instead.':
    'थांबवले: नवीन पासवर्ड त्याऐवजी बॉक्समध्ये सेव्ह झाला.',
  "IndianOil has no mobile number on record for this outlet's SDMS login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.":
    'या पेट्रोल पंपाच्या SDMS लॉगिनसाठी IndianOil कडे मोबाइल नंबर नोंदवलेला नाही, म्हणून OTP पाठवता आले नाही. तुमच्या IndianOil सेल्स ऑफिसरला तो नंबर जोडायला सांगा, मग पुन्हा प्रयत्न करा. आम्हालाही कळवण्यात आले आहे.',
  "IndianOil's website did not accept this outlet's SAP code for a reset. We have been told and will sort it out.":
    'IndianOil च्या वेबसाइटने रीसेटसाठी या पेट्रोल पंपाचा SAP कोड स्वीकारला नाही. आम्हाला कळवण्यात आले आहे आणि आम्ही ते सोडवू.',
  "IndianOil's website did not respond properly just now. Please tap Forgot password again in a few minutes.":
    'IndianOil च्या वेबसाइटने आत्ता नीट प्रतिसाद दिला नाही. कृपया काही मिनिटांनी पुन्हा “पासवर्ड विसरलात” दाबा.',
  'The reset could not start just now. Please try again in a minute.':
    'रीसेट आत्ता सुरू होऊ शकला नाही. कृपया एका मिनिटाने पुन्हा प्रयत्न करा.',
  'Last inspection report (HPCL)': 'मागील निरीक्षण रिपोर्ट (HPCL)',
  'Send a clear photo of the report page that has the inspection date, time, and the meter and tank readings. If there are several pages, send a photo of each one.':
    'ज्या रिपोर्टच्या पानावर निरीक्षणाची तारीख, वेळ आणि मीटर व टाकीचे रीडिंग लिहिलेले आहे, त्या पानाचा स्पष्ट फोटो पाठवा. पाने अनेक असतील तर प्रत्येक पानाचा फोटो पाठवा.',
  'A reminder: please send a photo of your last inspection report.':
    'आठवण: कृपया तुमच्या मागील निरीक्षण रिपोर्टचा फोटो पाठवा.',
  'Please send a photo of your last inspection report.':
    'कृपया तुमच्या मागील निरीक्षण रिपोर्टचा फोटो पाठवा.',
  "IRAS isn't opening properly right now, so we couldn't see your stock. We're looking into it. Please ask again in 10-15 minutes.":
    'IRAS आत्ता नीट उघडत नाही, त्यामुळे आम्हाला तुमचा स्टॉक पाहता आले नाही. आम्ही ते तपासत आहोत. कृपया 10-15 मिनिटांनी पुन्हा विचारा.',
  "IRAS didn't accept your login, so we couldn't see your stock. We'll look into it and tell you here.":
    'IRAS ने तुमचे लॉगिन स्वीकारले नाही, त्यामुळे आम्हाला तुमचा स्टॉक पाहता आले नाही. आम्ही ते तपासू आणि इथेच कळवू.',
  'IRAS has no reading of your tanks in the last 24 hours. It looks like the pump’s automation (FCC) is not sending data to IRAS. We are looking into it.':
    'गेल्या 24 तासांत IRAS कडे तुमच्या टाक्यांचे कोणतेही रीडिंग नाही. असे दिसते की पंपाचे ऑटोमेशन (FCC) IRAS ला डेटा पाठवत नाही. आम्ही ते तपासत आहोत.',
  "We've already checked your stock on the portal many times today, so we can't check again today. Please ask again tomorrow.":
    'आज आम्ही पोर्टलवर तुमचा स्टॉक अनेकदा तपासला आहे, त्यामुळे आज पुन्हा तपासता येणार नाही. कृपया उद्या पुन्हा विचारा.',
  'Here is the stock in your tanks, as IRAS showed it at {t}:':
    'तुमच्या टाक्यांमधील स्टॉक, IRAS ने {t} ला दाखवल्याप्रमाणे:',
  Tank: 'टाकी',
  water: 'पाणी',
  'no reading': 'रीडिंग नाही',
  total: 'एकूण',
  'Please note, this is the last reading IRAS has. No newer one has come in since.':
    'कृपया लक्षात घ्या, IRAS कडे असलेले हे शेवटचे रीडिंग आहे. त्यानंतर नवीन रीडिंग आलेले नाही.',
  'Tanker paper expired': 'टँकरच्या कागदपत्राची मुदत संपली',
  'Tanker papers running out': 'टँकरच्या कागदपत्रांची मुदत संपत आहे',
  'Please get it renewed soon. Once the new date is on IndianOil Partners, we see it the next day.':
    'कृपया ते लवकर रिन्यू करून घ्या. नवीन तारीख IndianOil Partners वर आली की आम्हाला ती दुसऱ्या दिवशी दिसते.',
  'Please renew in time. Once the new date is on IndianOil Partners, we see it the next day.':
    'कृपया वेळेत रिन्यू करा. नवीन तारीख IndianOil Partners वर आली की आम्हाला ती दुसऱ्या दिवशी दिसते.',
  'A DU OTP acknowledgement is waiting': 'DU OTP ची पोचपावती बाकी आहे',
  'Send the mock drill report': 'मॉक ड्रिलचा रिपोर्ट पाठवा',
  'Send 2 washroom photos': 'वॉशरूमचे 2 फोटो पाठवा',
  'Confirm your fuel order': 'तुमच्या इंधन ऑर्डरची पुष्टी करा',
  'Reply “yes” in the chat': 'चॅटमध्ये “हो” असे उत्तर द्या',
  'MDG needs a photo from you': 'MDG ला तुमच्याकडून एक फोटो हवा आहे',
  'Sign the letter and send it back': 'पत्रावर सही करा आणि ते परत पाठवा',
  'Choose your oil company': 'तुमची तेल कंपनी निवडा',
  'Fill in your billing details': 'तुमच्या बिलाची माहिती भरा',
  'See your bill': 'तुमचे बिल पहा',
  'One step of your setup is waiting for you': 'तुमच्या सेटअपची एक पायरी तुमची वाट पाहत आहे',
  Invoice: 'इन्व्हॉइस',
  'We could not fill the challan (TT Acknowledgement) on the IndianOil portal just now. We are looking into it and will tell you here.':
    'आम्हाला आत्ता IndianOil पोर्टलवर चलन (TT Acknowledgement) भरता आले नाही. आम्ही ते तपासत आहोत आणि इथेच कळवू.',
  '{v} — we have filled the challan (TT Acknowledgement), with the vehicle condition entered as Excellent. The receipt for each tanker is coming here in the chat.':
    '{v} — आम्ही चलन (TT Acknowledgement) भरले आहे, गाडीची स्थिती Excellent अशी भरली आहे. प्रत्येक टँकरची पावती इथे चॅटमध्ये येत आहे.',
  '{v} — we could not fill this challan yet. We are looking into it and will tell you here.':
    '{v} — हे चलन आम्हाला अजून भरता आले नाही. आम्ही ते तपासत आहोत आणि इथेच कळवू.',
  'We could not fill the other challans yet. We are looking into it and will tell you here.':
    'इतर चलने आम्हाला अजून भरता आली नाहीत. आम्ही ते तपासत आहोत आणि इथेच कळवू.',
  "Invoice {n} was not in the portal's list.": 'इन्व्हॉइस {n} पोर्टलच्या यादीत नव्हते.',
  'The challans you asked for were already filled. Nothing is left to fill.':
    'तुम्ही सांगितलेली चलने आधीच भरलेली होती. भरायला काहीही बाकी नाही.',
  'No unfilled challan was found on the portal.': 'पोर्टलवर न भरलेले एकही चलन आढळले नाही.',
  'Work permit': 'वर्क परमिट',
  'Here is a short video for each of your services, and sentences you can use to ask in this chat. Watch one to get a ✓.':
    'तुमच्या प्रत्येक सेवेसाठी एक छोटा व्हिडिओ आणि या चॅटमध्ये विचारण्यासाठी वापरता येतील अशी वाक्ये येथे आहेत. ✓ मिळवण्यासाठी एक व्हिडिओ पहा.',
  'Your videos': 'तुमचे व्हिडिओ',
  'A positive variation beyond the limit: samples are drawn for lab testing and sales & supplies of all products are suspended immediately.':
    'मर्यादेपेक्षा जास्त पॉझिटिव्ह व्हेरिएशन: प्रयोगशाळेतील चाचणीसाठी नमुने घेतले जातात आणि सर्व उत्पादनांची विक्री व पुरवठा तात्काळ थांबवला जातो.',
  'A negative variation beyond the limit: samples are drawn for testing and the dealer’s explanation is called for; supply is suspended if it is not found satisfactory.':
    'मर्यादेपेक्षा जास्त निगेटिव्ह व्हेरिएशन: चाचणीसाठी नमुने घेतले जातात आणि डीलरकडून स्पष्टीकरण मागवले जाते; ते समाधानकारक आढळले नाही तर पुरवठा थांबवला जातो.',
  English: 'इंग्रजी',
  'What do I need to do now?': 'आता मला काय करायचे आहे?',
  'Where has my setup reached?': 'माझा सेटअप कुठपर्यंत झाला आहे?',
  'When will my services start?': 'माझ्या सेवा कधी सुरू होतील?',
  'When will I get my first report?': 'मला माझा पहिला रिपोर्ट कधी मिळेल?',
  'Where do I enter my login?': 'मी माझे लॉगिन कुठे टाकू?',
  'Where do I fill in the bill name and address?': 'बिलाचे नाव आणि पत्ता मी कुठे भरू?',
  'What is the current stock?': 'सध्याचा स्टॉक किती आहे?',
  'Acknowledge my TT': 'माझ्या TT ची पोचपावती द्या',
  'Create indent': 'इंडेंट तयार करा',
  'Which of my services are running?': 'माझ्या कोणत्या सेवा सुरू आहेत?',
  'How far from a highway junction must a pump be?':
    'हायवेवरील जंक्शनपासून पेट्रोल पंप किती अंतरावर असायला हवा?',
  'How much land does a pump need?': 'पेट्रोल पंपासाठी किती जमीन लागते?',
  'Which licences are needed?': 'कोणते परवाने लागतात?',
  'How does dealer selection work?': 'डीलरची निवड कशी केली जाते?',
  'What does it cost to build a pump?': 'पेट्रोल पंप बांधायला किती खर्च येतो?',
  'What does PESO approve?': 'PESO कशाला मंजुरी देते?',
  'Credit & DOD Monitoring': 'क्रेडिट आणि DOD देखरेख',
  'Custom request': 'खास विनंती',
  'Daily Sales Report': 'दैनिक विक्री रिपोर्ट',
  'Inspection Reports': 'निरीक्षण रिपोर्ट',
  'IRAS shift data': 'IRAS शिफ्ट डेटा',
  'BPCL day readings': 'BPCL दिवसाचे रीडिंग',
  'HPCL day readings': 'HPCL दिवसाचे रीडिंग',
  'HPCL account and orders': 'HPCL खाते आणि ऑर्डर',
  'HPCL inspection reports': 'HPCL निरीक्षण रिपोर्ट',
  'TT Density': 'TT घनता',
  'Tanker documents': 'टँकरची कागदपत्रे',
  'Water ingress testing': 'टाक्यांमधील पाण्याची तपासणी',
  'Calibration subsidy claim': 'कॅलिब्रेशन सबसिडी क्लेम',
  'DU OTP acknowledgement': 'DU OTP पोचपावती',
  'Mock drill report': 'मॉक ड्रिल रिपोर्ट',
  'TT acknowledgement': 'TT पोचपावती',
  'Fuel orders': 'इंधन ऑर्डर',
  'Stock check': 'स्टॉक तपासणी',
  'Electrical audit compliance': 'इलेक्ट्रिकल ऑडिट कंप्लायन्स',
  Complaints: 'तक्रारी',
  'Work permits': 'वर्क परमिट',
  'Forgot SDMS password': 'SDMS पासवर्ड विसरलात',
  'Forgot old SDMS password': 'जुना SDMS पासवर्ड विसरलात',
  'Forgot IRAS password': 'IRAS पासवर्ड विसरलात',
  "the day's sales and the stock in the tanks, as two sheets every day":
    'दिवसाची विक्री आणि टाक्यांमधील स्टॉक, रोज दोन शीटमध्ये',
  "how much has to reach IndianOil's account, and by when":
    'IndianOil च्या खात्यात किती जमा करायचे आहे, आणि कधीपर्यंत',
  'the tank water checks, kept up to date on time':
    'टाक्यांमधील पाण्याच्या तपासण्या, वेळेवर अपडेट ठेवलेल्या',
  "the density of each new tanker, as a report that opens from the team's note in your chat":
    'प्रत्येक नवीन टँकरची घनता, एका रिपोर्टमध्ये, जो तुमच्या चॅटमधील टीमच्या मेसेजमधून उघडतो',
  "your tanker's papers, such as the road permit, insurance and licences, kept in one place, with a warning in your chat before any of them runs out":
    'तुमच्या टँकरची कागदपत्रे, जसे की रोड परमिट, विमा आणि लायसन्स, एकाच ठिकाणी, आणि त्यातील कोणतेही संपण्यापूर्वी तुमच्या चॅटमध्ये इशारा',
  'whether supply to the pump is open, and what to do if it stops':
    'पेट्रोल पंपाचा पुरवठा सुरू आहे की नाही, आणि तो थांबला तर काय करायचे',
  "the pump's inspection reports, kept in one place":
    'पेट्रोल पंपाचे निरीक्षण रिपोर्ट, एकाच ठिकाणी',
  'when to order the next tanker, planned a few days ahead':
    'पुढचा टँकर कधी मागवायचा, काही दिवस आधी आखलेले नियोजन',
  'the readings of every shift, which the daily sales report is built from':
    'प्रत्येक शिफ्टचे रीडिंग, ज्यावरून रोजचा विक्री रिपोर्ट बनतो',
  "the day's meter and tank readings, which the daily sales report is built from":
    'दिवसाचे मीटर आणि टाकीचे रीडिंग, ज्यावरून रोजचा विक्री रिपोर्ट बनतो',
  "an HPCL pump's day of meter and tank readings, which the daily sales report is built from":
    'HPCL पेट्रोल पंपाचे दिवसभराचे मीटर आणि टाकीचे रीडिंग, ज्यावरून रोजचा विक्री रिपोर्ट बनतो',
  'what the pump owes HPCL, the interest HPCL charged on it, the payments HPCL received, and where each fuel order stands':
    'पेट्रोल पंपाकडे HPCL ची किती बाकी रक्कम आहे, त्यावर HPCL ने लावलेले व्याज, HPCL ला मिळालेले पेमेंट, आणि प्रत्येक इंधन ऑर्डरची स्थिती',
  "an HPCL pump's QA inspection reports, kept in one place":
    'HPCL पेट्रोल पंपाचे QA निरीक्षण रिपोर्ट, एकाच ठिकाणी',
  'any other piece of work the owner asks MDG for': 'मालकाने MDG ला सांगितलेले इतर कोणतेही काम',
  'the yearly calibration subsidy, claimed from IndianOil for the owner':
    'वार्षिक कॅलिब्रेशन सबसिडी, मालकाच्या वतीने IndianOil कडून क्लेम केलेली',
  "IndianOil's DU OTP acknowledgements, spotted and filed for the owner so supply is not stopped":
    'IndianOil च्या DU OTP पोचपावत्या, लक्षात घेऊन मालकाच्या वतीने जमा केलेल्या, जेणेकरून पुरवठा थांबू नये',
  "the emergency mock drill report filed on IndianOil's portal for the owner, from two photos and the kind of emergency practised":
    'आपत्कालीन मॉक ड्रिलचा रिपोर्ट, दोन फोटो आणि सराव केलेल्या आपत्कालीन परिस्थितीच्या प्रकारावरून, मालकाच्या वतीने IndianOil च्या पोर्टलवर जमा केलेला',
  "IndianOil's dealer declarations kept up to date for the owner: the daily safety declaration, the weekly washroom cleanliness declaration from two photos, and the one-time standard form; MDG's team is told if the one-time Branded Fuels form is still empty":
    'IndianOil चे डीलर डिक्लेरेशन मालकाच्या वतीने अपडेट ठेवलेले: रोजचे सेफ्टी डिक्लेरेशन, दर आठवड्याचे वॉशरूमच्या स्वच्छतेचे डिक्लेरेशन दोन फोटोंवरून, आणि एकदाच भरायचा स्टँडर्ड फॉर्म; एकदाच भरायचा ब्रँडेड इंधन फॉर्म अजून रिकामा असल्यास MDG च्या टीमला कळवले जाते',
  "the day's tanker receipts acknowledged on IndianOil's portal for the owner, with the vehicle condition entered as excellent and not inspected by MDG, and the portal's confirmation told to you in the chat and listed on your Today page under Done for you":
    'दिवसभरात आलेल्या टँकरची पोचपावती मालकाच्या वतीने IndianOil च्या पोर्टलवर देणे, वाहनाची स्थिती उत्कृष्ट म्हणून भरून, आणि MDG ती तपासत नाही, आणि पोर्टलची पुष्टी तुम्हाला चॅटमध्ये सांगणे आणि तुमच्या आज पेजवरील "तुमच्यासाठी केले" मध्ये दाखवणे',
  "fuel orders (indents) placed on IndianOil's portal for the owner after the owner says yes to the order read back in the chat, every order tracked, and the owners and manager told in the chat the moment a tanker is assigned, with its number and shipment time":
    'इंधन ऑर्डर (इंडेंट), चॅटमध्ये ऑर्डर वाचून दाखवल्यानंतर मालकाने "हो" म्हटल्यावर मालकाच्या वतीने IndianOil च्या पोर्टलवर लावणे, प्रत्येक ऑर्डरवर लक्ष ठेवणे, आणि टँकर नेमला जाताच त्याचा नंबर आणि शिपमेंटची वेळ मालकांना आणि मॅनेजरला चॅटमध्ये सांगणे',
  "the fuel in each tank right now, read from IRAS whenever the owner or manager asks in the chat, and shown as a report with each tank, its litres and the time of the reading, which opens from the team's note in the chat":
    'प्रत्येक टाकीत आता किती इंधन आहे, मालकाने किंवा मॅनेजरने चॅटमध्ये विचारताच IRAS मधून पाहून, प्रत्येक टाकी, तिचे लिटर आणि रीडिंगची वेळ यांसह रिपोर्टच्या रूपात दाखवलेले, जो चॅटमधील टीमच्या मेसेजमधून उघडतो',
  "the open points of IndianOil's electrical audit closed on the portal for the owner when the owner or manager asks in the chat: every point marked complied with the action taken as done, saved and submitted, and what was filed told in the chat":
    'IndianOil च्या इलेक्ट्रिकल ऑडिटचे बाकी मुद्दे, मालकाने किंवा मॅनेजरने चॅटमध्ये सांगताच मालकाच्या वतीने पोर्टलवर बंद करणे: प्रत्येक मुद्द्यावर "पालन केले" आणि केलेली कारवाई "पूर्ण" अशी भरून, सेव्ह करून आणि सबमिट करून, आणि काय जमा केले ते चॅटमध्ये सांगणे',
  "something broken at the pump — the card machine, the automation, a dispenser or another facility — reported in the chat in your own words, filed on IndianOil's portal after your yes, followed step by step, and closed when you say it works again":
    'पेट्रोल पंपावर काही बिघडल्यास — कार्ड मशीन, ऑटोमेशन, डिस्पेन्सर किंवा इतर सुविधा — चॅटमध्ये तुमच्या शब्दांत सांगणे, तुमच्या "हो" नंतर IndianOil च्या पोर्टलवर नोंदवणे, प्रत्येक टप्प्यावर पाठपुरावा करणे, आणि ते पुन्हा नीट चालते असे तुम्ही सांगताच बंद करणे',
  "the work permit an engineer needs before starting work at the pump, issued on SDMS from the chat: say who came and for what, MDG fills IndianOil's form, writes the letter of authorization on your letterhead, sends you the permit PDF, and closes it when you say the work is done":
    'पेट्रोल पंपावर काम सुरू करण्यापूर्वी इंजिनिअरला लागणारे वर्क परमिट, चॅटमधून SDMS वर जारी केलेले: कोण आले आणि कशासाठी ते सांगा, MDG IndianOil चा फॉर्म भरते, तुमच्या लेटरहेडवर अधिकारपत्र लिहिते, तुम्हाला परमिटची PDF पाठवते, आणि काम पूर्ण झाल्याचे तुम्ही सांगताच ते बंद करते',
  "a new SDMS password when IndianOil expires the old one, set with the OTP from the owner's phone":
    'IndianOil ने जुना SDMS पासवर्ड बंद केला तर नवीन SDMS पासवर्ड, मालकाच्या फोनवर आलेल्या OTP ने सेट केलेला',
  "a new password for the old SDMS login (IndianOil's Business Login), set with the OTP from the owner's phone":
    'जुन्या SDMS लॉगिनसाठी (IndianOil चे Business Login) नवीन पासवर्ड, मालकाच्या फोनवर आलेल्या OTP ने सेट केलेला',
  "a new IRAS password when the owner has forgotten it, set with the OTP from the owner's phone":
    'IRAS पासवर्ड विसरल्यास नवीन IRAS पासवर्ड, मालकाच्या फोनवर आलेल्या OTP ने सेट केलेला',
  'We have your message': 'तुमचा मेसेज आम्हाला मिळाला आहे',
  'We are looking at it': 'आम्ही ते पाहत आहोत',
  'We are on it': 'आम्ही त्यावर काम करत आहोत',
  Closed: 'बंद केले',
  'We will look at this from 9 am': 'आम्ही हे सकाळी 9 वाजल्यापासून पाहू',
  'We are on it · update by {when}': 'आम्ही त्यावर काम करत आहोत · {when} पर्यंत अपडेट',
  'Taking a little longer than we said': 'आम्ही सांगितल्यापेक्षा थोडा जास्त वेळ लागत आहे',
  'Done ✓': 'पूर्ण झाले ✓',
  "Send yesterday's DSR again": 'कालचा DSR पुन्हा पाठवा',
  'How much diesel did we sell today?': 'आज डिझेलची विक्री किती झाली?',
  'How much variation is there in diesel?': 'डिझेलमध्ये व्हेरिएशन किती आहे?',
  'How much due do I have to pay today?': 'आज मला किती बाकी रक्कम द्यायची आहे?',
  'How much DOD is left?': 'DOD किती शिल्लक आहे?',
  'How much of my credit limit is left?': 'माझ्या क्रेडिट लिमिटपैकी किती शिल्लक आहे?',
  'Place a load of 12 KL HSD': '12 KL HSD चा लोड लावा',
  'Order 8 KL diesel and 4 KL petrol for tomorrow':
    'उद्यासाठी 8 KL डिझेल आणि 4 KL पेट्रोल ऑर्डर करा',
  'Cancel this order': 'ही ऑर्डर रद्द करा',
  'How much stock do I have?': 'माझ्याकडे किती स्टॉक आहे?',
  'How much diesel is left in the tank?': 'टाकीत किती डिझेल शिल्लक आहे?',
  'What does the load plan say?': 'लोड प्लॅन काय सांगतो?',
  'Show me the tanker plan for the next few days': 'पुढच्या काही दिवसांचा टँकर प्लॅन दाखवा',
  'Is my supply open or stopped?': 'माझा पुरवठा सुरू आहे की बंद?',
  'How many of today’s tank water checks are recorded?':
    'आजच्या टाक्यांमधील पाण्याच्या किती तपासण्या नोंदवल्या गेल्या आहेत?',
  'Safety declaration': 'सेफ्टी डिक्लेरेशन',
  'Washroom cleanliness': 'वॉशरूमची स्वच्छता',
  'MDG & Customer Service Standard': 'MDG आणि कस्टमर सर्व्हिस स्टँडर्ड',
  'Branded fuels': 'ब्रँडेड इंधन',
  'Dealer commission paid': 'डीलर कमिशन दिले गेले',
  'Licence fee (SSLF) recovered': 'लायसन्स फी (SSLF) वसूल केली',
  'Xtra Power machine monthly rental': 'Xtra Power मशीनचे मासिक भाडे',
  'K0 merchant consent charge': 'K0 मर्चंट कन्सेंटचे शुल्क',
  'Machinery lease / rental charge': 'मशिनरी लीज / भाड्याचे शुल्क',
  'Site modernisation EMI recovered': 'साइट मॉडर्नायझेशनचा EMI वसूल केला',
  'Corpus fund EMI recovered': 'कॉर्पस फंडाचा EMI वसूल केला',
  'Fleet card settlement reversed': 'फ्लीट कार्ड सेटलमेंट रिव्हर्स केले',
  'Add your manager': 'तुमचा मॅनेजर जोडा',
  'Add your manager under Your team with a name, mobile number and temporary password; they choose their own password at first sign-in. A pump can have more than one manager.':
    'तुमच्या टीममध्ये नाव, मोबाइल नंबर आणि तात्पुरता पासवर्ड टाकून तुमचा मॅनेजर जोडा; पहिल्यांदा साइन इन करताना ते स्वतःचा पासवर्ड निवडतात. एका पंपावर एकापेक्षा जास्त मॅनेजर असू शकतात.',
  "Answering a dealer in the Inbox: the Reply helper's drafts, yellow and red marks, changing and sending, the video it suggests and Preview and send, Send a guide video by hand, and the same on WhatsApp with its 24-hour rule":
    'इनबॉक्समध्ये डीलरला उत्तर देणे: Reply helper चे ड्राफ्ट, पिवळ्या आणि लाल खुणा, बदलून पाठवणे, तो सुचवत असलेला व्हिडिओ आणि Preview and send, हाताने Send a guide video, आणि WhatsApp वर तेच, त्याच्या 24 तासांच्या नियमासह',
  'Checking what dealers send: papers, licences and Kavach photos':
    'डीलर काय पाठवतात ते तपासणे: कागदपत्रे, परवाने आणि Kavach फोटो',
  'Credit & DOD — what the service actually does': 'Credit & DOD — ही सेवा प्रत्यक्षात काय करते',
  'For the MDG team: where the number on the report comes from':
    'MDG टीमसाठी: रिपोर्टवरील आकडा कुठून येतो',
  'Running Credit & DOD in the admin portal': 'ॲडमिन पोर्टलमध्ये Credit & DOD चालवणे',
  "From the dealer's Data Vault: generate the Credit & DOD report, check it, and send it to the owners":
    'डीलरच्या Data Vault मधून: Credit & DOD रिपोर्ट तयार करा, तो तपासा आणि मालकांना पाठवा',
  'Typing a day by hand, and a tanker receipt': 'एक दिवस हाताने भरणे, आणि टँकरची पावती',
  'Typing a day into the Shift sheet for an outlet with no portal login, then building the report. Adding a missed tanker, correcting its receipt, and rebuilding the out-of-date reports':
    'पोर्टल लॉगिन नसलेल्या पेट्रोल पंपासाठी Shift sheet मध्ये एक दिवस भरणे, मग रिपोर्ट तयार करणे. राहून गेलेला टँकर जोडणे, त्याची पावती दुरुस्त करणे आणि जुने झालेले रिपोर्ट पुन्हा तयार करणे',
  'Setting up an HPCL pump': 'HPCL पंपाचा सेटअप',
  "An HPCL pump's Standard package: the owner's last inspection report asked for in the chat, Mark received in the Inbox, the inspection's date and time typed into the card, the CRIS figures checked against the paper, Start services, and a watch the team ends":
    'HPCL पंपाचे स्टँडर्ड पॅकेज: चॅटमध्ये मालकाकडे मागितलेला मागील निरीक्षणाचा रिपोर्ट, इनबॉक्समध्ये Mark received, निरीक्षणाची तारीख आणि वेळ कार्डमध्ये टाइप करणे, CRIS चे आकडे कागदाशी जुळवून पाहणे, Start services, आणि टीमने संपवायची निगराणी',
  "Who planners are, the Kavach Shuruaat filter and badge, a planner's page, Closed unpaid (7 days) and the fresh bill when they write again, out of counts and alerts, no phone buzz, a refund question is a ticket, and Switch to Dealer Kavach.":
    'प्लॅनर्स कोण आहेत, Kavach Shuruaat फिल्टर आणि बॅज, प्लॅनरचे पेज, Closed unpaid (7 days) आणि त्यांनी पुन्हा लिहिल्यावर नवे बिल, मोजणी आणि अलर्टमधून बाहेर, फोनवर घंटी नाही, रिफंडचा प्रश्न म्हणजे तिकीट, आणि Switch to Dealer Kavach.',
  'How onboarding works: for the team': 'ऑनबोर्डिंग कसे चालते: टीमसाठी',
  "The registration, the first bill and the start of the services happen by themselves. The team reviews held messages in the watch, records a UPI or bank payment, and takes a stuck dealer's step; Send bill and Start services only when something is stuck":
    'रजिस्ट्रेशन, पहिले बिल आणि सेवा सुरू होणे आपोआप होतात. टीम निगराणीमधील थांबवलेले मेसेज तपासते, UPI किंवा बँक पेमेंट नोंदवते आणि अडलेल्या डीलरचा टप्पा स्वतः करते; Send bill आणि Start services फक्त काही अडले असेल तेव्हा',
  'Sending reports to a dealer: who gets which sheet, and what lands in their chat':
    'डीलरला रिपोर्ट पाठवणे: कोणाला कोणती शीट मिळते, आणि त्यांच्या चॅटमध्ये काय येते',
  "Splitting a DSR's two sheets between owners and the manager (Who gets what, the outlet's rule), sending from the Today board, a corrected report and its old copy, and what each person gets in their chat":
    'DSR च्या दोन शीट मालक आणि मॅनेजर यांच्यात वाटणे (Who gets what, पेट्रोल पंपाचा नियम), Today बोर्डवरून पाठवणे, दुरुस्त केलेला रिपोर्ट आणि त्याची जुनी प्रत, आणि प्रत्येकाला त्यांच्या चॅटमध्ये काय मिळते',
  "The ticket desk: picking up, answering and closing a dealer's ticket":
    'तिकीट डेस्क: डीलरचे तिकीट हाती घेणे, उत्तर देणे आणि बंद करणे',
  "How a dealer's question becomes a ticket, what the Inbox's Tickets tab shows, On it until, what happens when the time runs out, replying and closing. What the dealer sees under the chat name at every step":
    'डीलरचा प्रश्न तिकीट कसा बनतो, इनबॉक्सच्या Tickets टॅबमध्ये काय दिसते, On it until, वेळ संपल्यावर काय होते, उत्तर देणे आणि बंद करणे. प्रत्येक टप्प्यावर डीलरला चॅटच्या नावाखाली काय दिसते',
  'A tour of the everyday app: the Today page, the three buttons, your chat with our team and the setup strip, asking questions, the Send photo button, the report button, the Reports button, Settings, and adding a partner.':
    'रोजच्या ॲपची ओळख: आजचे पान, खालची तीन बटणे, आमच्या टीमसोबतचे तुमचे चॅट आणि सेटअपची पट्टी, प्रश्न विचारणे, “फोटो पाठवा” बटण, रिपोर्टचे बटण, “रिपोर्ट” बटण, सेटिंग्ज, आणि पार्टनरला जोडणे.',
  'Reports and chat basics': 'रिपोर्ट आणि चॅटची मूलभूत माहिती',
  'Everyday chat basics: the report button, Share, older reports, photos you sent, search, voice notes, a photo or paper with a caption, and the line under the chat name.':
    'चॅटच्या रोजच्या मूलभूत गोष्टी: रिपोर्टचे बटण, शेअर, जुने रिपोर्ट, तुम्ही पाठवलेले फोटो, शोध घेणे, व्हॉइस मेसेज, कॅप्शनसह फोटो किंवा कागद, आणि चॅटच्या नावाखालील ओळ.',
  'Install from the Play Store, register your pump in the app (name, mobile, password, site type, SAP code, terms), what you see if the account does not open at once, signing in, a code if you forget the password, and allowing notifications.':
    'Play Store वरून इन्स्टॉल करा, ॲपमध्ये तुमचा पंप रजिस्टर करा (नाव, मोबाइल, पासवर्ड, साइटचा प्रकार, SAP कोड, अटी), खाते लगेच उघडले नाही तर काय दिसते, साइन इन करणे, पासवर्ड विसरल्यास कोड, आणि सूचनांना परवानगी देणे.',
  'Send your last inspection report': 'तुमच्या मागील निरीक्षणाचा रिपोर्ट पाठवा',
  'HPCL pumps: after the login, MDG asks in the chat for the last inspection report. Which page, how to send it as photos or a PDF, what to do if it comes back, and why the services start only after it':
    'HPCL पंप: लॉगिननंतर MDG चॅटमध्ये मागील निरीक्षणाचा रिपोर्ट मागते. कोणते पान, तो फोटो किंवा PDF म्हणून कसा पाठवायचा, तो परत आला तर काय करायचे, आणि रिपोर्टनंतरच सेवा का सुरू होतात',
  "MDG asks for a Kavach task photo in the chat: press Send photo, take a clear picture, MDG's team checks it and sends it back with a reason if something is missing.":
    'चॅटमध्ये MDG Kavach च्या कामाचा फोटो मागते: फोटो पाठवा दाबा, स्पष्ट फोटो काढा, MDG टीम तो तपासते आणि काही कमी असल्यास कारणासह परत पाठवते.',
  'Kavach Shuruaat: help with opening a petrol pump':
    'Kavach Shuruaat: पेट्रोल पंप सुरू करण्यासाठी मदत',
  "Planning a petrol pump? Getting the app, choosing 'I want to open a petrol pump', the short form, the ₹199 + GST monthly plan (payment details on WhatsApp and SMS), asking anything in the chat, the plan page, and moving to Dealer Kavach.":
    "पेट्रोल पंप सुरू करायचा विचार आहे? ॲप घेणे, 'मला पेट्रोल पंप सुरू करायचा आहे' निवडणे, छोटा फॉर्म, ₹199 + GST चा मासिक प्लॅन (पेमेंटची माहिती WhatsApp आणि SMS वर), चॅटमध्ये काहीही विचारणे, प्लॅनचे पेज, आणि Dealer Kavach वर जाणे.",
  "Planning a petrol pump? Choosing 'I want to open a petrol pump', the short form, the ₹199 + GST monthly plan (payment details on WhatsApp and SMS), asking anything in the chat, the plan page, and moving to Dealer Kavach.":
    "पेट्रोल पंप सुरू करायचा विचार आहे? 'मला पेट्रोल पंप सुरू करायचा आहे' निवडणे, छोटा फॉर्म, ₹199 + GST चा मासिक प्लॅन (पेमेंटची माहिती WhatsApp आणि SMS वर), चॅटमध्ये काहीही विचारणे, प्लॅनचे पेज, आणि Dealer Kavach वर जाणे.",
  "In the Khata Kavach Pump app the owner adds a nozzle man with a name and a 6-digit PIN; he signs in on the pump phone, or his own phone joins with a code sent to the owner's WhatsApp, and he is switched off when he leaves.":
    'Khata Kavach Pump ॲपमध्ये मालक नोझल मॅनला नाव आणि 6 अंकी PIN देऊन जोडतो; तो पंपाच्या फोनवर साइन इन करतो, किंवा त्याचा स्वतःचा फोन मालकाच्या WhatsApp वर आलेल्या कोडने जोडला जातो, आणि तो काम सोडून गेला की त्याला बंद केले जाते.',
  'Khata Kavach Pump: the bill’s letterhead, and till what time a bill runs':
    'Khata Kavach Pump: बिलाचे लेटरहेड, आणि बिल किती वाजेपर्यंतचे',
  'In "Pump details" add the two logos, the line under the name and the numbers printed on bills, or a picture of the printed letterhead; in "Make a bill" choose till what time it runs.':
    '"पंपाची माहिती" मध्ये दोन लोगो, नावाखालील ओळ आणि बिलांवर छापले जाणारे नंबर भरा, किंवा छापलेल्या लेटरहेडचा फोटो जोडा; "बिल बनवा" मध्ये ते किती वाजेपर्यंतचे असेल ते निवडा.',
  'Khata Kavach Pump: the daily work (fills, lights, bills, payments)':
    'Khata Kavach Pump: रोजचे काम (भरणी, लाइट, बिले, पेमेंट)',
  'The nozzle man’s day: name and PIN, the truck number, the green card, typing the rupees, a photo and Done; red and amber cards; "My fills today"; then the owner’s day: total owed, bills and payments received.':
    'नोझल मॅनचा दिवस: नाव आणि PIN, ट्रकचा नंबर, हिरवे कार्ड, रुपये लिहिणे, फोटो आणि झाले; लाल आणि पिवळे कार्ड; "आजची माझी भरणी"; मग मालकाचा दिवस: एकूण बाकी, बिले आणि मिळालेले पेमेंट.',
  'Khata Kavach Pump: the green, red and amber card, and fixing a wrong fill':
    'Khata Kavach Pump: हिरवे, लाल आणि पिवळे कार्ड, आणि चुकीची भरणी दुरुस्त करणे',
  'At the nozzle: green means fill; red means no request today (no credit, cash is fine); if the rupees pass the credit left a manager’s PIN is needed. A wrong fill is put right with "Fix" within two minutes.':
    'नोझलवर: हिरवे म्हणजे इंधन भरा; लाल म्हणजे आज विनंती नाही (उधार नाही, रोख चालेल); रुपये उरलेल्या उधारीपेक्षा जास्त झाले तर मॅनेजरचा PIN लागतो. चुकीची भरणी दोन मिनिटांच्या आत "दुरुस्त करा"ने ठीक केली जाते.',
  'A wrong PIN shows how many tries are left; five wrong ones lock it for fifteen minutes. The owner changes a PIN from Staff, you change your own from the Menu, and if the primary owner is locked out, call MDG.':
    'चुकीचा PIN टाकला तर किती प्रयत्न बाकी आहेत ते दिसते; पाच चुकीचे PIN टाकले तर पंधरा मिनिटांसाठी बंद होते. मालक कर्मचारी मधून PIN बदलतो, तुम्ही तुमचा PIN मेनूमधून बदलता, आणि मुख्य मालक लॉक झाला असेल तर MDG ला फोन करा.',
  'Khata Kavach: join a pump with your own phone (which button?)':
    'Khata Kavach: तुमच्या स्वतःच्या फोनने पंपात सामील व्हा (कोणते बटन?)',
  'Joining a pump that is already on Khata Kavach: tap "Add this phone to a pump", type the primary owner’s number, the code goes to his WhatsApp, then your name and PIN. And what to do if you tapped the wrong button.':
    'आधीपासून Khata Kavach वर असलेल्या पंपात सामील होणे: "हा फोन पंपात जोडा" दाबा, मुख्य मालकाचा नंबर टाका, कोड त्याच्या WhatsApp वर जातो, मग तुमचे नाव आणि PIN. आणि चुकीचे बटन दाबले गेले तर काय करायचे.',
  'Khata Kavach: make an owner, or step down to manager':
    'Khata Kavach: मालक बनवा, किंवा मालकपद सोडून मॅनेजर व्हा',
  "In the Khata Kavach Pump app an owner can make anyone an owner, or an owner a manager. The primary owner (who started the pump) hands that role on first, by a code to the other owner's WhatsApp, then can step down. Managers and nozzle men cannot.":
    'Khata Kavach Pump ॲपमध्ये मालक कोणालाही मालक बनवू शकतो, किंवा एखाद्या मालकाला मॅनेजर बनवू शकतो. मुख्य मालक (ज्याने पंप सुरू केला) आधी दुसऱ्या मालकाच्या WhatsApp वर कोड पाठवून ते पद त्याला देतो, मग मालकपद सोडू शकतो. मॅनेजर आणि नोझल मॅन हे करू शकत नाहीत.',
  'Khata Kavach: give a new person a phone (for the owner)':
    'Khata Kavach: नवीन माणसाचा फोन जोडा (मालकासाठी)',
  'For the owner: open Phones in the Menu, confirm your number the first time, send the four steps to the new person on WhatsApp, give the code only to him. A joined phone shows "PIN not entered yet", and a lost phone can be switched off.':
    'मालकासाठी: मेनूमध्ये फोन उघडा, पहिल्यांदा तुमचा नंबर पक्का करा, नवीन माणसाला WhatsApp वर चार टप्पे पाठवा, कोड फक्त त्यालाच द्या. जोडलेल्या फोनवर "PIN अजून टाकलेला नाही" दिसते, आणि हरवलेला फोन बंद करता येतो.',
  'Khata Kavach Pump: what is owed, asking for it, making a bill, recording a payment':
    'Khata Kavach Pump: किती बाकी आहे, ते मागणे, बिल बनवणे, पेमेंट नोंदवणे',
  'See today’s credit and the month from "Total owed"; ask on WhatsApp from a transporter’s page; make a numbered bill with "Make bill" and send it; record money with "Money received".':
    '"एकूण बाकी" मधून आजचा उधार आणि महिन्याचा हिशेब पहा; ट्रान्सपोर्टरच्या पेजवरून WhatsApp वर मागणी करा; "बिल बनवा"ने नंबर असलेले बिल बनवून पाठवा; "पैसे मिळाले"ने पैसे नोंदवा.',
  'Khata Kavach Pump: the pump’s bank account (the bank and last four digits)':
    'Khata Kavach Pump: पंपाचे बँक खाते (बँक आणि शेवटचे चार अंक)',
  'An alert says a payment was made; the bank confirms the money reached the account. Pick the bank of the account the pump’s online money goes to and type only its last four digits. Never the full account number, a password, PIN or OTP.':
    'सूचना सांगते की पेमेंट झाले; पैसे खात्यात पोहोचले हे बँक पक्के करते. पंपाचे ऑनलाइन पैसे ज्या खात्यात जातात त्या खात्याची बँक निवडा आणि फक्त शेवटचे चार अंक लिहा. पूर्ण खाते नंबर, पासवर्ड, PIN किंवा OTP कधीही नाही.',
  'Khata Kavach Pump: the card machine, so card money counts on the right day':
    'Khata Kavach Pump: कार्ड मशीन, जेणेकरून कार्डचे पैसे योग्य दिवशी मोजले जातील',
  'Card money reaches the bank the next day in one sum; adding the machine counts it on the right day. The machine’s name, whose machine, which account. A Paytm or PhonePe machine with its key added needs nothing more; others need a photo of the night slip.':
    'कार्डचे पैसे दुसऱ्या दिवशी बँकेत एकाच रकमेत येतात; मशीन जोडल्यावर ते योग्य दिवशी मोजले जातात. मशीनचे नाव, कोणाचे मशीन, कोणते खाते. Paytm किंवा PhonePe ची मशीन असेल आणि तिची चावी जोडली असेल तर आणखी काही लागत नाही; इतरांसाठी रात्रीच्या स्लिपचा फोटो लागतो.',
  'Khata Kavach Pump: the morning account (online money and drawer cash)':
    'Khata Kavach Pump: सकाळचा हिशेब (ऑनलाइन पैसे आणि गल्ल्यातील रोख)',
  'After the setup, every morning: yesterday’s total online money and the cash the drawer should hold (fuel sales less credit, fleet cards and online). Each way money came in is shown apart; a bank with no daily link sends last month’s statement by the 7th.':
    'सेटअपनंतर दर सकाळी: कालचे एकूण ऑनलाइन पैसे आणि गल्ल्यात किती रोख असायला हवी (इंधन विक्री वजा उधार, फ्लीट कार्ड आणि ऑनलाइन). पैसे येण्याचा प्रत्येक मार्ग वेगळा दाखवला जातो; ज्या बँकेची रोजची लिंक नाही ती मागील महिन्याचे स्टेटमेंट 7 तारखेपर्यंत पाठवते.',
  'Khata Kavach Pump: what Online payments is, and is it safe':
    'Khata Kavach Pump: ऑनलाइन पेमेंट म्हणजे काय, आणि ते सुरक्षित आहे का',
  'Online payments in the Menu: every morning, yesterday’s online money and the cash the drawer should hold. The app only looks: no button sends money, and we never ask for a bank password, PIN or OTP. A one-time setup; only the first step is needed.':
    'मेनूमधील ऑनलाइन पेमेंट: दर सकाळी कालचे ऑनलाइन पैसे आणि गल्ल्यात किती रोख असायला हवी. ॲप फक्त पाहते: पैसे पाठवणारे कोणतेही बटन नाही, आणि आम्ही बँकेचा पासवर्ड, PIN किंवा OTP कधीही मागत नाही. एकदाच करायचे सेटअप; फक्त पहिला टप्पा गरजेचा आहे.',
  'Khata Kavach Pump: the bank statement every morning, by itself':
    'Khata Kavach Pump: दर सकाळी बँक स्टेटमेंट, आपोआप',
  'Shown when your bank can be linked: approve once and the statement arrives every morning by itself. "Link bank", your PIN, then you type the login and OTP on the bank’s own page. Some banks take two or three days; we can only read.':
    'तुमची बँक जोडता येत असेल तेव्हा हे दिसते: एकदा मंजूर करा आणि स्टेटमेंट दर सकाळी आपोआप येते. "बँक जोडा", तुमचा PIN, मग बँकेच्या स्वतःच्या पेजवर लॉगिन आणि OTP तुम्ही टाकता. काही बँकांना दोन किंवा तीन दिवस लागतात; आम्ही फक्त वाचू शकतो.',
  'Khata Kavach Pump: payment alerts on the counter phone':
    'Khata Kavach Pump: काउंटरवरील फोनवर पेमेंटच्या सूचना',
  'On the Android phone that gets the PhonePe, Paytm or bank app’s money-received alerts: "Switch on", your PIN, Khata Kavach Pump on in the phone’s settings, no battery restriction, and a one-rupee check. Only money-received alerts are read.':
    'ज्या Android फोनवर PhonePe, Paytm किंवा बँक ॲपच्या पैसे मिळाल्याच्या सूचना येतात त्यावर: "चालू करा", तुमचा PIN, फोनच्या सेटिंग्जमध्ये Khata Kavach Pump चालू करणे, बॅटरीवर कोणताही निर्बंध नाही, आणि एक रुपयाची तपासणी. फक्त पैसे मिळाल्याच्या सूचना वाचल्या जातात.',
  'Khata Kavach Pump: who the primary owner is, and handing it on':
    'Khata Kavach Pump: मुख्य मालक कोण, आणि ते पद दुसऱ्याला कसे द्यायचे',
  'The person who started the pump is the primary owner; every new phone’s code goes to his WhatsApp. Other owners cannot change or switch him off. To hand it to another owner: your PIN, his number and the code on his WhatsApp.':
    'पंप सुरू करणारी व्यक्ती मुख्य मालक आहे; प्रत्येक नवीन फोनचा कोड त्याच्या WhatsApp वर जातो. इतर मालक त्याला बदलू शकत नाहीत किंवा बंद करू शकत नाहीत. ते दुसऱ्या मालकाला द्यायचे असेल तर: तुमचा PIN, त्याचा नंबर आणि त्याच्या WhatsApp वरचा कोड.',
  'Khata Kavach Pump: the morning rate, and when there is no signal':
    'Khata Kavach Pump: सकाळचा दर, आणि सिग्नल नसेल तेव्हा',
  'Each morning enter today’s rates (or "same as yesterday"); in a fill, type the rupees and the app works out the litres. An odd rate is asked about. With no signal a fill stays on the phone and goes when the signal returns.':
    'दर सकाळी आजचे दर टाका (किंवा "कालसारखेच"); भरणी करताना रुपये लिहा आणि लिटर ॲप काढते. विचित्र दराबद्दल विचारले जाते. सिग्नल नसेल तर भरणी फोनमध्येच राहते आणि सिग्नल परत आला की जाते.',
  'Khata Kavach Pump: start your pump (the first day)':
    'Khata Kavach Pump: तुमचा पंप सुरू करा (पहिला दिवस)',
  'A pump owner’s first day: start your pump in the app, confirm your number with a WhatsApp code, choose the fuels, pump details, the first transporter, a nozzle man and the pump phone.':
    'पंप मालकाचा पहिला दिवस: ॲपमध्ये तुमचा पंप सुरू करा, WhatsApp कोडने तुमचा नंबर पक्का करा, इंधने निवडा, पंपाची माहिती, पहिला ट्रान्सपोर्टर, एक नोझल मॅन आणि पंपाचा फोन.',
  'For someone whose number is already on Khata Kavach: "Sign in to your account", your number and the WhatsApp code, then your PIN. If you forgot it, "Forgot your PIN?" makes a new one with the same code; your other phones are signed out.':
    'ज्याचा नंबर आधीपासून Khata Kavach वर आहे अशा व्यक्तीसाठी: "तुमच्या खात्यात साइन इन करा", तुमचा नंबर आणि WhatsApp चा कोड, मग तुमचा PIN. तो विसरलात तर "PIN विसरलात?" त्याच कोडने नवीन PIN बनवते; तुमचे इतर फोन साइन आउट केले जातात.',
  'The pump sent a link on WhatsApp: open it, enter your name, confirm your mobile with the code on your own WhatsApp (the pump typed the number, you do not), make your PIN, and tap "I agree" on the pump’s terms.':
    'पंपाने WhatsApp वर लिंक पाठवली आहे: ती उघडा, तुमचे नाव लिहा, तुमच्या स्वतःच्या WhatsApp वर आलेल्या कोडने तुमचा मोबाइल पक्का करा (नंबर पंपाने टाकला होता, तुम्ही टाकत नाही), तुमचा PIN बनवा, आणि पंपाच्या अटींवर "मी सहमत आहे" दाबा.',
  'Home shows the credit left and what is owed; "Bills" has the pump’s bill and a UPI pay button; "See account" lists every fill, and a line shows the fuel, litres, rate, when and who filled.':
    'होमवर उरलेली उधारी आणि बाकी रक्कम दिसते; “बिले”मध्ये पंपाचे बिल आणि UPI ने पेमेंट करण्याचे बटण आहे; “हिशेब पहा”मध्ये प्रत्येक वेळी इंधन भरल्याची ओळ आहे, आणि एका ओळीत इंधन, लिटर, दर, कधी आणि कोणी इंधन भरले ते दिसते.',
  'Khata Kavach Pump: enter what a transporter already owes from before':
    'Khata Kavach Pump: ट्रान्सपोर्टरची आधीची बाकी रक्कम नोंदवा',
  'When adding a transporter, answer "Does he owe from before?" with Yes and type the balance from the paper book; for one added earlier, his page → More → Add the old balance; the transporter sees the amount before he agrees to the terms.':
    'ट्रान्सपोर्टर जोडताना “यांच्याकडे आधीपासूनची बाकी रक्कम आहे का?” याला “हो” असे उत्तर द्या आणि कागदी वहीतील बाकी रक्कम लिहा; आधी जोडलेल्या ट्रान्सपोर्टरसाठी यांचे पान → अधिक → जुनी बाकी रक्कम जोडा; ट्रान्सपोर्टर अटी मान्य करण्याआधी ही रक्कम पाहतो.',
  'The transporter’s owner opens People in Settings, adds a manager and sends the link on WhatsApp (he makes his own PIN), switches someone off, and pastes several truck numbers at once in Trucks.':
    'ट्रान्सपोर्टरचा मालक सेटिंग्जमध्ये “लोक” उघडतो, मॅनेजर जोडतो आणि WhatsApp वर लिंक पाठवतो (तो स्वतःचा PIN बनवतो), एखाद्याला बंद करतो, आणि “ट्रक”मध्ये अनेक ट्रक नंबर एकाच वेळी पेस्ट करतो.',
  'Sign yourself up with your own mobile: your number, the code on your WhatsApp, your name and PIN. When a pump adds your number its name shows up in the app: read the terms and tap "I agree".':
    'तुमच्या मोबाइलने स्वतः नोंदणी करा: तुमचा नंबर, तुमच्या WhatsApp वरील कोड, तुमचे नाव आणि PIN. पंपाने तुमचा नंबर जोडल्यावर ॲपमध्ये त्याचे नाव दिसते: अटी वाचा आणि “मला मान्य आहे” दाबा.',
  'For the transporter: getting in the first time from the pump’s link, sending requests each morning, "reached the pump" and "filled", the pump’s bill and account, and adding trucks.':
    'ट्रान्सपोर्टरसाठी: पंपाच्या लिंकवरून पहिल्यांदा आत येणे, रोज सकाळी रिक्वेस्ट पाठवणे, “पंपावर पोहोचला” आणि “भरले”, पंपाचे बिल आणि हिशेब, आणि ट्रक जोडणे.',
  "The manager's first day": 'मॅनेजरचा पहिला दिवस',
  'For a new manager: sign in (do not register), your own password, the Today page, the Manager chat, the report button, sending a photo or paper, and Settings.':
    'नवीन मॅनेजरसाठी: साइन इन (रजिस्टर करू नका), तुमचा स्वतःचा पासवर्ड, आजचे पान, मॅनेजर चॅट, रिपोर्टचे बटण, फोटो किंवा कागद पाठवणे, आणि सेटिंग्ज.',
  'How to send MDG your papers and licences': 'MDG ला तुमची कागदपत्रे आणि लायसन्स कसे पाठवायचे',
  'MDG asks for a paper in the chat: send a photo or PDF, and MDG reminds you before one runs out':
    'MDG चॅटमध्ये कागदपत्र मागते: फोटो किंवा PDF पाठवा, आणि कागदपत्राची मुदत संपण्यापूर्वी MDG तुम्हाला आठवण करून देते',
  'Paying your bill: the autopay approval': 'तुमचे बिल भरणे: ऑटोपेची मंजुरी',
  'Payments & receipts: your bills, receipts and GST invoices':
    'पेमेंट आणि पावत्या: तुमची बिले, पावत्या आणि GST इन्व्हॉइस',
  "Where your bills are in the app: Payments & receipts in Settings (the owner's only), where each bill stands, the receipt of a bill that is done, and opening and downloading its GST invoice.":
    'ॲपमध्ये तुमची बिले कुठे दिसतात: सेटिंग्जमधील पेमेंट आणि पावत्या (फक्त मालकासाठी), प्रत्येक बिलाची स्थिती, पूर्ण झालेल्या बिलाची पावती, आणि त्याचे GST इन्व्हॉइस उघडणे व डाउनलोड करणे.',
  'A zero is a reading': 'शून्य हे देखील एक रीडिंग आहे',
  'One dead tank gauge can wreck a whole month': 'एक बंद पडलेले टाकीचे गेज पूर्ण महिना बिघडवू शकते',
  'What one litre costs': 'एका लिटरची किंमत',
  'Read missing fuel in rupees, not in litres': 'गायब इंधन लिटरमध्ये नव्हे, रुपयांमध्ये पहा',
  'Sales this month': 'या महिन्याची विक्री',
  'The column that quietly counts the same fuel twice': 'गुपचूप तेच इंधन दोनदा मोजणारा कॉलम',
  'Three books by 10 am': 'सकाळी 10 वाजेपर्यंत तीन रजिस्टर',
  'The cheapest work on the whole board': 'संपूर्ण बोर्डवरील सर्वात स्वस्त काम',
  'Decant a tanker properly': 'टँकर योग्य पद्धतीने उतरवा',
  'The clip, the chain, the dip, the sample, the papers': 'क्लिप, साखळी, डिप, सॅम्पल, कागदपत्रे',
  'Six declarations': 'सहा घोषणापत्रे',
  'Each one on its own clock, and nobody sends a reminder':
    'प्रत्येकाची स्वतःची मुदत, आणि कोणीही आठवण पाठवत नाही',
  'The density on the invoice': 'इन्व्हॉइसवरील घनता',
  'Your proof that what you ordered is what arrived':
    'तुम्ही ऑर्डर केलेले तेच आले, याचा तुमचा पुरावा',
  'Let the tank settle': 'टाकीला स्थिर होऊ द्या',
  'Why a dip taken straight after a decant lies to you':
    'टँकर उतरवल्यानंतर लगेच घेतलेले डिप तुम्हाला खोटे का सांगते',
  'The three-day clock': 'तीन दिवसांची मुदत',
  'Fuel taken on credit, and the day it must be paid back':
    'उधारीवर घेतलेले इंधन, आणि ते परत करावे लागणारा दिवस',
  'Seals and the certificate': 'सील आणि प्रमाणपत्र',
  'Every quantity argument ends at these two pieces of paper':
    'मापाचा प्रत्येक वाद या दोन कागदांवर संपतो',
  'The electrical audit list': 'विजेच्या ऑडिटची यादी',
  'Cheap work that sits on somebody else’s list': 'दुसऱ्या कोणाच्या तरी यादीत असलेले स्वस्त काम',
  'The count starts again': 'मोजणी पुन्हा सुरू होते',
  'The day of an inspection, your old measuring period closes':
    'निरीक्षणाच्या दिवशी तुमचा जुना मोजणीचा कालावधी बंद होतो',
  'Invoice litres, dip litres': 'इन्व्हॉइसचे लिटर, डिपचे लिटर',
  'Both numbers are right, and they never agree': 'दोन्ही आकडे बरोबर आहेत, आणि ते कधीच जुळत नाहीत',
  'What quietly moves money on your oil-company account':
    'तुमच्या ऑइल कंपनीच्या खात्यात गुपचूप पैसे हलवणारी गोष्ट',
  'The quarterly mock drill': 'तिमाही मॉक ड्रिल',
  'One drill, one declaration, and the indent opens': 'एक ड्रिल, एक घोषणापत्र, आणि इंडेंट उघडते',
  'Over and short': 'जास्त आणि कमी',
  'Which way your stock variation runs, and why it matters':
    'तुमचे स्टॉक व्हेरिएशन कोणत्या बाजूला आहे, आणि ते का महत्त्वाचे आहे',
  'Prove it with the slip': 'स्लिपने सिद्ध करा',
  'The rupee counter tells you whether the litre counter was read right':
    'रुपयांचे काउंटर सांगते की लिटरचे काउंटर बरोबर वाचले होते का',
  'When your day closes': 'तुमचा दिवस कधी बंद होतो',
  'A decision you make, not a detail that decides itself':
    'तुम्ही घ्यायचा निर्णय, आपोआप ठरणारा तपशील नव्हे',
  'A value for every job': 'प्रत्येक कामासाठी एक मूल्य',
  'Staff rewards worked out, not guessed at':
    'कर्मचाऱ्यांची बक्षिसे हिशेबाने ठरवलेली, अंदाजाने नव्हे',
  'What the permissible stock variation is actually made of':
    'परवानगी असलेले स्टॉक व्हेरिएशन खरोखर कशापासून बनते',
  'Seven conditions': 'सात अटी',
  'The short list checked before your next load':
    'तुमच्या पुढच्या लोडपूर्वी तपासली जाणारी छोटी यादी',
  'Which day does the tanker belong to?': 'टँकर कोणत्या दिवसाचा आहे?',
  'A night delivery, a morning entry, and the day it counts on':
    'रात्रीची डिलिव्हरी, सकाळची नोंद, आणि ती कोणत्या दिवशी मोजली जाते',
  'The testing litres': 'चाचणीचे लिटर',
  'Through the meter but never sold — and only if it goes back':
    'मीटरमधून गेले पण कधीच विकले नाही — आणि फक्त ते परत टाकले तरच',
  'The wall before the books': 'रजिस्टरच्या आधी भिंत',
  'The papers that must hang, and the sheets that must be filled':
    'जी कागदपत्रे टांगलेली असलीच पाहिजेत, आणि ज्या शीट्स भरल्याच पाहिजेत',
  'The water dip': 'पाण्याचे डिप',
  'The reading everyone takes and nobody reads': 'ते रीडिंग जे प्रत्येकजण घेतो पण कोणीच वाचत नाही',
  'The two-hour window': 'दोन तासांची वेळमर्यादा',
  'The water check, and why it cannot be filled in later':
    'पाण्याची तपासणी, आणि ती नंतर का भरता येत नाही',
  'Adding a warrior': 'योद्धा जोडणे',
  'Add the people who work at your pump (warriors) to the app: type a name, a phone and role if you like, then save':
    'तुमच्या पंपावर काम करणाऱ्या लोकांना (योद्धे) ॲपमध्ये जोडा: नाव लिहा, हवे असल्यास फोन आणि पद लिहा, मग सेव्ह करा',
  'Giving staff points and submitting them': 'कर्मचाऱ्यांना पॉइंट देणे आणि ते सबमिट करणे',
  'In Warriors & points: pick who did the work and what they did (the points are on every row), add it to the list, then submit it with a photo of the paper record. Points join the board once submitted; a submitted list cannot be changed in the app.':
    'योद्धा आणि पॉइंटमध्ये: कोणी काम केले आणि काय केले ते निवडा (पॉइंट प्रत्येक ओळीवर लिहिलेले आहेत), ते यादीत जोडा, मग कागदी नोंदीच्या फोटोसह सबमिट करा. सबमिट होताच पॉइंट बोर्डवर जोडले जातात; सबमिट केलेली यादी ॲपमध्ये बदलता येत नाही.',
  'Why we need your login': 'आम्हाला तुमचे लॉगिन का हवे आहे',
  'The login box that arrives in the chat as soon as the bill address is saved: the user ID and password for both portals, SDMS and IRAS, and how it is kept safe.':
    'बिलाचा पत्ता सेव्ह होताच चॅटमध्ये येणारा लॉगिन बॉक्स: दोन्ही पोर्टल, SDMS आणि IRAS, यांचा यूझर आयडी आणि पासवर्ड, आणि ते कसे सुरक्षित ठेवले जाते.',
  'The portal login box for BPCL and HPCL pumps': 'BPCL आणि HPCL पंपांसाठी पोर्टल लॉगिन बॉक्स',
  'The box that arrives in the chat right after the bill: the BPCL portal and BROMA/eConnect for a BPCL pump, the HPCL portal for an HPCL pump; filling it, saving it, and what to do when the password changes.':
    'बिलानंतर लगेच चॅटमध्ये येणारा बॉक्स: BPCL पंपासाठी BPCL पोर्टल आणि BROMA/eConnect, HPCL पंपासाठी HPCL पोर्टल; तो भरणे, सेव्ह करणे, आणि पासवर्ड बदलल्यावर काय करायचे.',
  'Settings: profile, password, language and log out':
    'सेटिंग्ज: प्रोफाइल, पासवर्ड, भाषा आणि लॉग आउट',
  'What Settings holds and how to use it: your profile, changing your password, changing the language, the notifications row (on, off, not turned on yet), switching pump if you have more than one, and logging out.':
    'सेटिंग्जमध्ये काय आहे आणि ते कसे वापरायचे: तुमचे प्रोफाइल, पासवर्ड बदलणे, भाषा बदलणे, सूचनांची ओळ (चालू, बंद, अजून चालू नाही), एकापेक्षा जास्त पंप असतील तर पंप बदलणे, आणि लॉग आउट करणे.',
  'Your setup, step by step': 'तुमचे सेटअप, टप्प्याटप्प्याने',
  'Credit & DOD: how much to deposit, and by when':
    'क्रेडिट आणि DOD: किती जमा करायचे, आणि कधीपर्यंत',
  'The amount to deposit and by when: the dues tile on Today, then the report with the amount, the date, the days left and the credit-limit ring.':
    'जमा करायची रक्कम आणि कधीपर्यंत: आजच्या पानावरील बाकी रकमेचा बॉक्स, मग रक्कम, तारीख, उरलेले दिवस आणि क्रेडिट मर्यादेचे वर्तुळ दाखवणारा रिपोर्ट.',
  'Daily Sales Report (DSR)': 'रोजचा विक्री रिपोर्ट (DSR)',
  "The daily sales report (DSR): the sales tile on Today, the report that opens in the app (sales, stock, receipts, the register's own table), the report button in the chat, and what you can ask in the chat.":
    'रोजचा विक्री रिपोर्ट (DSR): आजच्या पानावरील विक्रीचा बॉक्स, ॲपमध्ये उघडणारा रिपोर्ट (विक्री, स्टॉक, आवक, रजिस्टरचाच तक्ता), चॅटमधील रिपोर्टचे बटण, आणि चॅटमध्ये तुम्ही काय विचारू शकता.',
  'Fuel orders from the chat': 'चॅटमधून इंधन ऑर्डर',
  'Order and cancel a tanker load in the chat: we ask only what is missing, write the whole order back to you, and place nothing before your yes.':
    'चॅटमध्ये टँकर लोड ऑर्डर करा आणि रद्द करा: फक्त जी माहिती कमी आहे तीच आम्ही विचारतो, पूर्ण ऑर्डर तुम्हाला परत लिहून दाखवतो, आणि तुम्ही हो म्हणण्याआधी कोणतीही ऑर्डर देत नाही.',
  'Load planner': 'लोड प्लॅनर',
  'When to order the next tanker: the Next tanker report from Today and the chat button, whether to order today, which fuel and how much goes in each compartment, the plan for the coming days, and asking in the chat.':
    'पुढचा टँकर कधी मागवायचा: आजच्या पानावरून आणि चॅटच्या बटणावरून उघडणारा “पुढचा टँकर” रिपोर्ट, आज मागवायचा की नाही, प्रत्येक चेंबरमध्ये कोणते इंधन आणि किती, येणाऱ्या दिवसांचा प्लॅन, आणि चॅटमध्ये विचारणे.',
  'Stock in your tanks': 'तुमच्या टाक्यांमधील स्टॉक',
  "A new service: ask how much fuel is in your tanks. The tank stock button in the chat, the report with each tank's fuel and water, the time of the reading, and both owner and manager can ask.":
    'नवीन सेवा: तुमच्या टाक्यांमध्ये किती इंधन आहे ते विचारा. चॅटमधील “टाकीचा स्टॉक पहा” बटण, प्रत्येक टाकीतील इंधन आणि पाणी दाखवणारा रिपोर्ट, रीडिंगची वेळ, आणि मालक व मॅनेजर दोघेही विचारू शकतात.',
  'RO supply status': 'RO सप्लायची स्थिती',
  'Whether supply to your pump is open: the Needs a look card on Today, the report with the state and the gate, what is pending and what to do, ticks on what is fine, and asking in the chat.':
    'तुमच्या पंपाला सप्लाय सुरू आहे की नाही: आजच्या पानावरील “लक्ष द्या” कार्ड, सप्लायची स्थिती आणि गेट दाखवणारा रिपोर्ट, काय बाकी आहे आणि काय करायचे, जे ठीक आहे त्यावर बरोबरच्या खुणा, आणि चॅटमध्ये विचारणे.',
  'Tank water checks': 'टाकीतील पाण्याची तपासणी',
  'Tank water checks: each check has its own time and our team files it on time; the water tile on Today, the report with the whole day (recorded or missed), the portal login, and asking in the chat.':
    'टाकीतील पाण्याच्या तपासण्या: प्रत्येक तपासणीची स्वतःची वेळ असते आणि आमची टीम ती वेळेवर भरते; आजच्या पानावरील पाण्याचा बॉक्स, पूर्ण दिवसाची स्थिती दाखवणारा रिपोर्ट (नोंदवलेली किंवा चुकलेली), पोर्टलचे लॉगिन, आणि चॅटमध्ये विचारणे.',
  'Reading your stock variation sheet': 'तुमची स्टॉक व्हेरिएशन शीट वाचणे',
  'Reading the stock difference report that comes with the daily report: which fuel is short or fine, the permitted-band bar and where you are, minus and plus, and what to do when you are outside the limit.':
    'रोजच्या रिपोर्टसोबत येणारा स्टॉकमधील फरकाचा रिपोर्ट वाचणे: कोणते इंधन कमी आहे आणि कोणते ठीक, परवानगी असलेल्या मर्यादेची पट्टी आणि तुम्ही त्यात कुठे आहात, मायनस आणि प्लस, आणि मर्यादेबाहेर असाल तर काय करायचे.',
  'What MDG does for your pump': 'MDG तुमच्या पेट्रोल पंपासाठी काय करते',
  "What MDG's team does for the pump every day, at a glance: the sales report and stock difference, credit and DOD, water checks, tankers, supply, paper and licence reminders, Kavach checks. All on Today, the Reports button and the chat.":
    'MDG ची टीम पेट्रोल पंपासाठी रोज काय करते, एका नजरेत: विक्री रिपोर्ट आणि स्टॉकमधील फरक, क्रेडिट आणि DOD, पाण्याच्या तपासण्या, टँकर, सप्लाय, कागदपत्रे आणि लायसन्सच्या आठवणी, Kavach च्या तपासण्या. हे सर्व आजच्या पानावर, “रिपोर्ट” बटणात आणि चॅटमध्ये.',
  "What's new in the app": 'ॲपमध्ये नवीन काय आहे',
  'The app now opens on Today: your work, needs a look, your pump today. A report button in the chat that opens the report inside the app, Share and Close, and the three tabs at the bottom: Today, Chats, Reports.':
    'ॲप आता आजच्या पानावर उघडते: तुमचे काम, लक्ष द्यायचे, आज तुमचा पेट्रोल पंप. चॅटमध्ये रिपोर्टचे बटण जे रिपोर्ट ॲपमध्येच उघडते, शेअर आणि बंद, आणि खाली तीन टॅब: आज, चॅट, रिपोर्ट.',
  'The letterhead for the letter of authorization': 'अधिकारपत्रासाठी लेटरहेड',
  "MDG writes and submits the letter of authorization that comes with each work permit; you sign nothing. The first time, choose the letterhead: a photo of your own blank sheet, or MDG's own. You choose once.":
    'प्रत्येक वर्क परमिटसोबत येणारे अधिकारपत्र MDG लिहिते आणि जमा करते; तुम्ही काहीही सही करत नाही. पहिल्यांदा लेटरहेड निवडा: तुमच्या स्वतःच्या कोऱ्या कागदाचा फोटो, किंवा MDG चे स्वतःचे. तुम्ही एकदाच निवडता.',
  'Density register page': 'घनता रजिस्टरचे पान',
  'One flat photo of that day’s density register page, with the date and every line readable.':
    'त्या दिवसाच्या घनता रजिस्टरच्या पानाचा एक सरळ फोटो, ज्यात तारीख आणि प्रत्येक ओळ वाचता येईल.',
  'Send this register page?': 'रजिस्टरचे हे पान पाठवायचे का?',
  'Fire NOC': 'फायर NOC',
  'Every page of the fire NOC, with the date it is valid until clearly readable.':
    'फायर NOC ची सर्व पाने, कोणत्या तारखेपर्यंत वैध आहे ती तारीख स्पष्ट वाचता येईल अशी.',
  'Send your fire NOC?': 'तुमचे फायर NOC पाठवायचे का?',
  'A document MDG asked for': 'MDG ने मागितलेले कागदपत्र',
  'Photograph the whole paper MDG named, flat and in good light.':
    'MDG ने सांगितलेल्या कागदपत्राचा संपूर्ण फोटो काढा, सरळ आणि चांगल्या प्रकाशात.',
  'Send this document?': 'हे कागदपत्र पाठवायचे का?',
  'Explosive (PESO) licence': 'स्फोटक (PESO) लायसन्स',
  'Every page of the PESO licence, with the date it runs to clearly readable.':
    'PESO लायसन्सची सर्व पाने, लायसन्स ज्या तारखेपर्यंत चालू आहे ती तारीख स्पष्ट वाचता येईल अशी.',
  'Send your explosive licence?': 'तुमचे स्फोटक लायसन्स पाठवायचे का?',
  'The whole trade licence, with the date it runs to clearly readable.':
    'संपूर्ण ट्रेड लायसन्स, ज्या तारखेपर्यंत चालू आहे ती तारीख स्पष्ट वाचता येईल असे.',
  'Send your trade licence?': 'तुमचे ट्रेड लायसन्स पाठवायचे का?',
  'Weights & Measures licence': 'वजन-माप लायसन्स',
  'The whole W&M licence, with the date it is valid till clearly readable.':
    'संपूर्ण वजन-माप लायसन्स, ज्या तारखेपर्यंत वैध आहे ती तारीख स्पष्ट वाचता येईल असे.',
  'Send your Weights & Measures licence?': 'तुमचे वजन-माप लायसन्स पाठवायचे का?',
  'Signed calibration claim letter': 'सही केलेले कॅलिब्रेशन क्लेम पत्र',
  'The letter MDG sent, printed, signed and stamped by the owner — the whole page, clearly readable.':
    'MDG ने पाठवलेले, प्रिंट काढलेले, मालकाने सही करून शिक्का मारलेले पत्र — संपूर्ण पान, स्पष्ट वाचता येईल असे.',
  'Send the signed letter?': 'सही केलेले पत्र पाठवायचे का?',
  "Update today's DSR (before 10 am)": 'आजचा DSR अपडेट करा (सकाळी 10 वाजण्यापूर्वी)',
  'Update density book (before 10 am)': 'घनता बुक अपडेट करा (सकाळी 10 वाजण्यापूर्वी)',
  'Update stock board (by 10 am)': 'स्टॉक बोर्ड अपडेट करा (सकाळी 10 वाजेपर्यंत)',
  'Fill toilet inspection sheet': 'शौचालय निरीक्षण शीट भरा',
  'Fill bathroom display sheet outside': 'बाहेर लावायची बाथरूम शीट भरा',
  'Display PESO licence number': 'PESO लायसन्स नंबर लावा',
  'Display emergency number outside': 'इमर्जन्सी नंबर बाहेर लावा',
  'Keep first-aid box stocked': 'फर्स्ट एड बॉक्स भरलेला ठेवा',
  'Keep complaint book ready': 'तक्रार बुक तयार ठेवा',
  'Keep stock variation within limit': 'स्टॉक व्हेरिएशन मर्यादेत ठेवा',
  'Keep DTO trade licence valid': 'DTO ट्रेड लायसन्स वैध ठेवा',
  'Keep weights & measures certificate valid': 'वजन-माप प्रमाणपत्र वैध ठेवा',
  'Upload TDS certificate to IOCL portal': 'IOCL पोर्टलवर TDS प्रमाणपत्र अपलोड करा',
  'File subsidy & claim in SDMS': 'SDMS मध्ये सबसिडी आणि क्लेम भरा',
  'Service the air compressor': 'एअर कॉम्प्रेसरची सर्व्हिस करून घ्या',
  'Clean the underground tank chamber': 'अंडरग्राउंड टाकीचा चेंबर साफ करा',
  'Clean the water cooler area': 'वॉटर कूलरचा परिसर साफ करा',
  'Clean the solar panels': 'सोलर पॅनेल साफ करा',
  'Display Servo neatly on island': 'आयलंडवर Servo नीटनेटके मांडा',
  'Register equipment complaint': 'उपकरणाची तक्रार नोंदवा',
  'Store product samples correctly': 'प्रॉडक्ट सॅम्पल योग्य प्रकारे ठेवा',
  'Do tanker decantation & paperwork': 'टँकर खाली करा आणि कागदपत्रांचे काम करा',
  'Fill mock drill on web portal': 'वेब पोर्टलवर मॉक ड्रिल भरा',
  'Complete safety declaration in SDMS': 'SDMS मध्ये सुरक्षा घोषणा पूर्ण करा',
  'Declare minimum wages in SDMS': 'SDMS मध्ये किमान वेतन घोषित करा',
  'Declare cleanliness in SDMS': 'SDMS मध्ये स्वच्छता घोषित करा',
  'Fill staff evaluation in SDMS': 'SDMS मध्ये कर्मचारी मूल्यमापन भरा',
  'Keep RO matching PESO map': 'RO PESO नकाशाप्रमाणे ठेवा',
  'Renew NH/SH road NOC': 'NH/SH रोड NOC चे नूतनीकरण करा',
  'Keep hydrometer/thermometer calibrated': 'हायड्रोमीटर/थर्मामीटर कॅलिब्रेट केलेले ठेवा',
  'Keep insurance renewed': 'विम्याचे नूतनीकरण करून ठेवा',
  'Keep MDG copy at the RO': 'MDG ची कॉपी RO मध्ये ठेवा',
  'Number the earthing pits': 'अर्थिंग पिटांवर नंबर टाका',
  'Give all staff ID cards': 'सर्व कर्मचाऱ्यांना आयडी कार्ड द्या',
  'Keep staff photos on file': 'कर्मचाऱ्यांचे फोटो फाइलमध्ये ठेवा',
  'File DAR in SDMS': 'SDMS मध्ये DAR भरा',
  'Display trade licence copy': 'ट्रेड लायसन्सची प्रत लावा',
  'Display GST certificate copy': 'GST प्रमाणपत्राची प्रत लावा',
  'Display weights & measures copy': 'वजन आणि मापे प्रमाणपत्राची प्रत लावा',
  'Make work permit in SDMS': 'SDMS मध्ये वर्क परमिट तयार करा',
  'Keep quality & quantity kit ready': 'गुणवत्ता आणि मात्रा किट तयार ठेवा',
  'Display safety signage': 'सुरक्षेचे फलक लावा',
  'Keep crocodile clips & bucket ready': 'क्रोकोडाइल क्लिप आणि बादली तयार ठेवा',
  'Keep tanker crocodile clips ready': 'टँकरच्या क्रोकोडाइल क्लिप तयार ठेवा',
  'Clean the sales building and driveway': 'सेल्स बिल्डिंग आणि ड्राइव्हवे स्वच्छ करा',
  'Clean sales building & driveway': 'सेल्स बिल्डिंग व ड्राइव्हवे स्वच्छ करा',
  'Clean the DU island': 'DU आयलंड स्वच्छ करा',
  'Clean DU island': 'DU आयलंड स्वच्छ करा',
  'Maintain the air machine': 'हवेच्या मशीनची देखभाल करा',
  'Maintain air machine': 'हवेच्या मशीनची देखभाल करा',
  'Give air service to a customer': 'ग्राहकाला हवा भरण्याची सेवा द्या',
  'Give air to a vehicle': 'वाहनात हवा भरा',
  'Clean the men’s and women’s toilets': 'पुरुषांचे आणि महिलांचे शौचालय स्वच्छ करा',
  'Clean the toilets': 'शौचालये स्वच्छ करा',
  'Clean underground tank chamber': 'जमिनीखालील टाकीचा चेंबर स्वच्छ करा',
  'Clean the water cooler outside and its surroundings':
    'वॉटर कूलर बाहेरून आणि आजूबाजूचा परिसर स्वच्छ करा',
  'Clean water cooler (outside)': 'वॉटर कूलर स्वच्छ करा (बाहेरून)',
  'Clean the water cooler from inside': 'वॉटर कूलर आतून स्वच्छ करा',
  'Clean water cooler (inside)': 'वॉटर कूलर स्वच्छ करा (आतून)',
  'Clean solar panels': 'सोलर पॅनल स्वच्छ करा',
  'Stay in proper uniform on the premises during duty hours':
    'ड्युटीच्या वेळेत पेट्रोल पंपाच्या परिसरात योग्य गणवेशात राहा',
  'Proper uniform on duty': 'ड्युटीवर योग्य गणवेश',
  'Clean the CCTV cameras': 'CCTV कॅमेरे स्वच्छ करा',
  'Clean CCTV cameras': 'CCTV कॅमेरे स्वच्छ करा',
  'Clean the electric panel': 'इलेक्ट्रिक पॅनल स्वच्छ करा',
  'Clean electric panel': 'इलेक्ट्रिक पॅनल स्वच्छ करा',
  'Clean and maintain all automation-related equipment':
    'ऑटोमेशनशी संबंधित सर्व उपकरणे स्वच्छ करा आणि त्यांची देखभाल करा',
  'Clean & maintain automation equipment': 'ऑटोमेशन उपकरणे स्वच्छ करा व त्यांची देखभाल करा',
  'Clean the inverter': 'इन्व्हर्टर स्वच्छ करा',
  'Clean inverter': 'इन्व्हर्टर स्वच्छ करा',
  'Clean and maintain the DU': 'DU स्वच्छ करा आणि त्याची देखभाल करा',
  'Clean & maintain DU': 'DU स्वच्छ करा व त्याची देखभाल करा',
  'Maintain the green area — watering, weeding, trimming plants':
    'हिरवळीच्या भागाची देखभाल करा — झाडांना पाणी देणे, तण काढणे, झाडे छाटणे',
  'Maintain green area': 'हिरवळीच्या भागाची देखभाल करा',
  'Fix a technical problem in a tap, motor or flush':
    'नळ, मोटर किंवा फ्लशमधील तांत्रिक समस्या दुरुस्त करा',
  'Fix tap / motor / flush issue': 'नळ / मोटर / फ्लश समस्या दुरुस्त करा',
  'Any other cleaning-related work beyond the above':
    'वरील कामांव्यतिरिक्त स्वच्छतेशी संबंधित इतर कोणतेही काम',
  'Other cleaning work': 'स्वच्छतेशी संबंधित इतर काम',
  'Check the seals of all DUs': 'सर्व DU चे सील तपासा',
  'Check all DU seals': 'सर्व DU चे सील तपासा',
  'Handle DU problems/upkeep — rain protection, change nozzle/hose, fix oil leaks, clean filters, etc.':
    'DU मधील समस्या/देखभाल हाताळा — पावसापासून बचाव, नोझल/होज बदलणे, तेल गळती दुरुस्त करणे, फिल्टर स्वच्छ करणे इत्यादी.',
  'DU upkeep (nozzle / hose / leak / filter)': 'DU देखभाल (नोझल / होज / गळती / फिल्टर)',
  'Sell ₹1000 of HSD & XTRA GREEN from the nozzle': 'नोझलमधून ₹1000 चे HSD & XTRA GREEN विका',
  'Sell HSD / XTRA GREEN': 'HSD / XTRA GREEN विका',
  'Sell ₹1000 of MS & XP-95 from the nozzle': 'नोझलमधून ₹1000 चे MS & XP-95 विका',
  'Clean the generator inside and out and add diesel':
    'जनरेटर आतून आणि बाहेरून स्वच्छ करा आणि डिझेल भरा',
  'Clean generator & add diesel': 'जनरेटर स्वच्छ करा व डिझेल भरा',
  'Turn electric switches off and on daily': 'रोज इलेक्ट्रिक स्विच बंद आणि चालू करा',
  'Daily electric switch on/off': 'रोज इलेक्ट्रिक स्विच चालू/बंद',
  'Check and fill the battery water': 'बॅटरीचे पाणी तपासा आणि भरा',
  'Check & fill battery water': 'बॅटरीचे पाणी तपासा व भरा',
  'Do proper marshaling': 'योग्य मार्शलिंग करा',
  'Proper marshaling': 'योग्य मार्शलिंग',
  'Welcome a guest properly': 'पाहुण्याचे योग्य प्रकारे स्वागत करा',
  'Welcome a guest': 'पाहुण्याचे स्वागत करा',
  'Inform the dealer and MDG Services in an emergency':
    'आपत्कालीन परिस्थितीत डीलर आणि MDG Services ला कळवा',
  'Report an emergency': 'आपत्कालीन परिस्थितीबद्दल कळवा',
  'Draw oil directly from the tanker lorry into the drum': 'टँकर लॉरीमधून थेट ड्रममध्ये तेल काढा',
  'Tanker → drum oil transfer': 'टँकर → ड्रम तेल काढणे',
  'Accompany the freight oil with the tanker': 'मालवाहतुकीच्या तेलासह टँकरसोबत जा',
  'Accompany freight oil tanker': 'मालवाहतुकीच्या तेलाच्या टँकरसोबत जा',
  'Do a transaction on the swiping machine': 'स्वाइपिंग मशीनवर व्यवहार करा',
  'Swiping-machine transaction': 'स्वाइपिंग मशीन व्यवहार',
  'Any other DU-related work beyond the above':
    'वरील कामांव्यतिरिक्त DU शी संबंधित इतर कोणतेही काम',
  'Other DU work': 'DU शी संबंधित इतर काम',
  'Fill the DSR book': 'DSR बुक भरा',
  'Fill DSR book': 'DSR बुक भरा',
  'Fill the density book': 'घनता बुक भरा',
  'Fill density book': 'घनता बुक भरा',
  'Fill the toilet inspection sheet': 'टॉयलेट निरीक्षण शीट भरा',
  'Write the account book (Credit & Debit, Lubricant, Digital payment, etc.)':
    'अकाउंट बुक लिहा (क्रेडिट आणि डेबिट, ल्युब्रिकंट, डिजिटल पेमेंट इत्यादी)',
  'Write account book': 'अकाउंट बुक लिहा',
  'Keep the stock board updated': 'स्टॉक बोर्ड अपडेट ठेवा',
  'Update stock board': 'स्टॉक बोर्ड अपडेट करा',
  'Deposit cash in the bank': 'बँकेत रोख रक्कम जमा करा',
  'Deposit cash in bank': 'बँकेत रोख रक्कम जमा करा',
  'Fill the sampling box (complete task)': 'सॅम्पलिंग बॉक्स भरा (पूर्ण काम)',
  'Fill sampling box': 'सॅम्पलिंग बॉक्स भरा',
  'Empty and refill the tanker lorry in Automation':
    'ऑटोमेशनमध्ये टँकर लॉरी रिकामी करा आणि पुन्हा भरा',
  'Automation: empty & refill tanker': 'ऑटोमेशन: टँकर रिकामा करा आणि पुन्हा भरा',
  'Do testing in Automation': 'ऑटोमेशनमध्ये टेस्टिंग करा',
  'Automation testing': 'ऑटोमेशन टेस्टिंग',
  'Help when the price does not change in Automation (after dealer approval)':
    'ऑटोमेशनमध्ये किंमत बदलत नसेल तर मदत करा (डीलरच्या मंजुरीनंतर)',
  'Help with Automation price change': 'ऑटोमेशनमध्ये किंमत बदलण्यात मदत करा',
  'Help with any problem in Automation (after dealer approval)':
    'ऑटोमेशनमध्ये कोणतीही समस्या आली तर मदत करा (डीलरच्या मंजुरीनंतर)',
  'Help with an Automation issue': 'ऑटोमेशनच्या समस्येत मदत करा',
  'Take a manual dip of the underground tank along with the water dip':
    'भूमिगत टाकीचा वॉटर डिपसह मॅन्युअल डिप घ्या',
  'Manual dip + water dip of tank': 'टाकीचा मॅन्युअल डिप + वॉटर डिप',
  'Report an emergency (major)': 'आपत्कालीन स्थिती कळवा (मोठी)',
  'Do all the paperwork for the tanker lorry': 'टँकर लॉरीचे सर्व कागदपत्रांचे काम करा',
  'Tanker paperwork': 'टँकरचे कागदपत्रांचे काम',
  'Take the density of the tanker lorry': 'टँकर लॉरीची घनता घ्या',
  'Take tanker density': 'टँकरची घनता घ्या',
  'Any other office-related work beyond the above':
    'वरील कामांव्यतिरिक्त ऑफिसशी संबंधित इतर कोणतेही काम',
  'Other office work': 'ऑफिसचे इतर काम',
  'Do the customer-attendant accounting (24-hour point)':
    'कस्टमर अटेंडंटचा हिशेब करा (24 तासांचा पॉइंट)',
  'Customer-attendant accounting': 'कस्टमर अटेंडंटचा हिशेब',
  'Shake out the tanker lorry when empty': 'टँकर लॉरी रिकामी झाल्यावर झटकून घ्या',
  'Shake out empty tanker': 'रिकामा टँकर झटकून घ्या',
  'Take the tanker lorry dip (checking water dip too)': 'टँकर लॉरीचा डिप घ्या (वॉटर डिपही तपासा)',
  'Take tanker dip (water + product)': 'टँकरचा डिप घ्या (वॉटर + प्रोडक्ट)',
  'Do the safety check of the tanker lorry': 'टँकर लॉरीची सुरक्षा तपासणी करा',
  'Tanker safety check': 'टँकर सुरक्षा तपासणी',
  'Attach and stow the crocodile clip while emptying the tanker lorry':
    'टँकर लॉरी रिकामी करताना क्रोकोडाइल क्लिप लावा आणि आवरून ठेवा',
  'Crocodile clip on/off (tanker)': 'क्रोकोडाइल क्लिप लावा/काढा (टँकर)',
  'Attach and stow the fencing chain while emptying the tanker lorry':
    'टँकर लॉरी रिकामी करताना फेन्सिंग चेन लावा आणि आवरून ठेवा',
  'Fencing chain on/off (tanker)': 'फेन्सिंग चेन लावा/काढा (टँकर)',
  'Help when there is a problem opening the tanker lorry’s e-lock':
    'टँकर लॉरीचे ई-लॉक उघडण्यात समस्या आल्यास मदत करा',
  'Help open tanker e-lock': 'टँकरचे ई-लॉक उघडण्यात मदत करा',
  'Do any paint-related work inside the petrol pump':
    'पेट्रोल पंपाच्या आत रंगकामाशी संबंधित कोणतेही काम करा',
  'Paint work in the pump': 'पंपामध्ये रंगकाम',
  'Park vehicles properly inside the petrol pump':
    'पेट्रोल पंपाच्या आत गाड्या व्यवस्थित पार्क करवून घ्या',
  'Park vehicles properly': 'गाड्या व्यवस्थित पार्क करवून घ्या',
  'Do electric work': 'इलेक्ट्रिकचे काम करा',
  'Electric work': 'इलेक्ट्रिकचे काम',
  'Inform all credit customers of their credit status (via SMS, WhatsApp or call)':
    'सर्व क्रेडिट ग्राहकांना त्यांच्या क्रेडिटची स्थिती कळवा (SMS, WhatsApp किंवा कॉलद्वारे)',
  'Inform credit customer of balance': 'क्रेडिट ग्राहकाला बाकी रक्कम कळवा',
  'Add a new customer': 'नवीन ग्राहक जोडा',
  'Make the morning breakfast': 'सकाळचा नाश्ता बनवा',
  'Make morning breakfast': 'सकाळचा नाश्ता बनवा',
  'Help make the roti for breakfast': 'नाश्त्यासाठी पोळी बनवण्यात मदत करा',
  'Help make breakfast roti': 'नाश्त्याच्या पोळीत मदत करा',
  'Make the afternoon meal (lunch)': 'दुपारचे जेवण (लंच) बनवा',
  'Make lunch': 'दुपारचे जेवण बनवा',
  'Make the night meal (dinner)': 'रात्रीचे जेवण (डिनर) बनवा',
  'Make dinner': 'रात्रीचे जेवण बनवा',
  'Help make the roti at night': 'रात्रीची पोळी बनवण्यात मदत करा',
  'Help make dinner roti': 'रात्रीच्या पोळीत मदत करा',
  'Wash the kitchen utensils': 'किचनची भांडी धुवा',
  'Wash kitchen utensils': 'किचनची भांडी धुवा',
  'Wash the guest utensils': 'पाहुण्यांची भांडी धुवा',
  'Wash guest utensils': 'पाहुण्यांची भांडी धुवा',
  'Bring the kitchen supplies from the market': 'बाजारातून किचनचे सामान आणा',
  'Bring kitchen supplies': 'किचनचे सामान आणा',
  'Drive the vehicle to the refinery, bring the load and return':
    'गाडी चालवून रिफायनरीला जा, लोड घेऊन परत या',
  'Drive to refinery for load': 'लोडसाठी गाडी चालवून रिफायनरीला जा',
  'Accompany the tanker to the refinery for the load and return':
    'टँकरसोबत रिफायनरीला जा, लोड घेऊन परत या',
  'Accompany tanker for refinery load': 'रिफायनरीच्या लोडसाठी टँकरसोबत जा',
  'Help when the vehicle breaks down': 'गाडीत बिघाड झाल्यास मदत करा',
  'Help with a vehicle breakdown': 'गाडीतील बिघाडात मदत करा',
  'Do some work on the vehicle to keep it from breaking down':
    'गाडीत बिघाड होऊ नये म्हणून गाडीवर काही काम करा',
  'Preventive work on the vehicle': 'गाडीवर प्रतिबंधात्मक काम',
  'Sell oil at the petrol pump from the mobile dispenser':
    'पेट्रोल पंपावर मोबाइल डिस्पेन्सरमधून तेल विका',
  'Sell oil from mobile dispenser': 'मोबाइल डिस्पेन्सरमधून तेलाची विक्री करणे',
  'Help when the mobile dispenser has any kind of fault':
    'मोबाइल डिस्पेन्सरमध्ये कोणताही बिघाड झाल्यास मदत करणे',
  'Help with a mobile dispenser fault': 'मोबाइल डिस्पेन्सरच्या बिघाडात मदत करणे',
  'Load oil into the mobile dispenser': 'मोबाइल डिस्पेन्सरमध्ये तेल भरणे',
  'Load oil into mobile dispenser': 'मोबाइल डिस्पेन्सरमध्ये तेल भरणे',
  'Update the mobile dispenser accounts': 'मोबाइल डिस्पेन्सरचा हिशेब अपडेट करणे',
  'Update mobile dispenser accounts': 'मोबाइल डिस्पेन्सरचा हिशेब अपडेट करणे',
  "Share the mobile dispenser's totalizer reading on WhatsApp":
    'मोबाइल डिस्पेन्सरचे टोटलायझर रीडिंग WhatsApp वर पाठवणे',
  'Share totalizer reading on WhatsApp': 'टोटलायझर रीडिंग WhatsApp वर पाठवणे',
  "Clean the mobile dispenser's filter": 'मोबाइल डिस्पेन्सरचा फिल्टर साफ करणे',
  'Clean mobile dispenser filter': 'मोबाइल डिस्पेन्सरचा फिल्टर साफ करणे',
  'Go to another place and deliver oil from the mobile dispenser':
    'दुसऱ्या ठिकाणी जाऊन मोबाइल डिस्पेन्सरमधून तेलाची डिलिव्हरी करणे',
  'Deliver oil off-site by mobile dispenser': 'मोबाइल डिस्पेन्सरने पंपाबाहेर तेलाची डिलिव्हरी करणे',
  'STOCK VARIATION': 'स्टॉक तफावत',
  'Stock check — what to do': 'स्टॉक तपासणी — काय करायचे',
  'DAILY SALES REPORT': 'दैनिक विक्री रिपोर्ट',
  'Yesterday and today': 'काल आणि आजचा हिशोब',
  'CURRENT DATE AND TIME': 'तारीख व वेळ',
  'BUSINESS DATE': 'रिपोर्टची तारीख',
  'The evaporation allowance applies to a shortage only':
    'बाष्पीभवनाची परवानगी असलेली मर्यादा फक्त तुटीला लागू होते',
  'Stock is fine': 'स्टॉक बरोबर आहे',
  'WITHIN PERMISSIBLE LIMIT': 'मान्य मर्यादेत',
  'Stock is short beyond the limit': 'स्टॉक मर्यादेबाहेर कमी आहे',
  'SHORTAGE BEYOND PERMISSIBLE LIMIT': 'मर्यादेपेक्षा जास्त तूट',
  'Stock is over beyond the limit': 'स्टॉक मर्यादेबाहेर जास्त आहे',
  'EXCESS BEYOND PERMISSIBLE LIMIT': 'मर्यादेपेक्षा जास्त वाढ',
  'EXPLANATION WILL BE CALLED FOR': 'स्पष्टीकरण मागितले जाईल',
  'SALES CAN BE STOPPED IMMEDIATELY': 'विक्री त्वरित थांबू शकते',
  'WHAT TO DO': 'काय करावे',
  VARIATION: 'तफावत',
  'Difference between stock and sales': 'स्टॉक आणि विक्रीतील फरक',
  'PERMISSIBLE VARIATION': 'मान्य तफावत',
  'The allowed band': 'मान्य मर्यादा',
  'VARIATION NOT WITHIN LIMIT': 'तफावत मर्यादेत नाही',
  'How far outside the band': 'मर्यादेबाहेर किती',
  TODAY: 'आज',
  '— today’s sales close on tomorrow’s reading': '— आजची विक्री उद्याच्या रीडिंगवर बंद होईल',
  'receipt entered by hand': 'पावती हाताने भरली',
  'no receipt on the portal; read from the rise in the tank dip':
    'पोर्टलवर पावती नव्हती; टाकीच्या डिपमधील वाढीवरून मोजली',
  'a row with one dip predates per-tank readings':
    'एकच डिप असलेली ओळ टाकीनिहाय रीडिंगच्या आधीची आहे',
  DATE: 'तारीख',
  DIP: 'डिप',
  'WATER<br/>DIP': 'पाणी<br/>डिप',
  STOCK: 'स्टॉक',
  'OPENING<br/>STOCK': 'सुरुवातीचा<br/>स्टॉक',
  RECEIPT: 'आवक',
  'TOTAL<br/>STOCK': 'एकूण<br/>स्टॉक',
  'OPENING METRE READING': 'सुरुवातीचे मीटर रीडिंग',
  TESTING: 'टेस्टिंग',
  SALES: 'विक्री',
  'CUMULATIVE<br/>SALES': 'एकूण<br/>विक्री',
  'this month': 'या महिन्यात',
  REMARKS: 'शेरा',
  'PRODUCT : {1}': 'उत्पादन : {1}',
  '{0} of tank stock ({1} L)': 'टाकीतील स्टॉकच्या {0} ({1} L)',
  '{0} evaporation & handling on sales ({1} L)': 'विक्रीवरील बाष्पीभवन व हाताळणी {0} ({1} L)',
  'Guideline {0} — {1} of tank stock plus the evaporation/handling allowance on sales':
    'मार्गदर्शक {0} — टाकीतील स्टॉकच्या {1} अधिक विक्रीवर बाष्पीभवन/हाताळणीसाठी परवानगी असलेली मर्यादा',
  'MDG GUIDELINE {0}': 'MDG मार्गदर्शक {0}',
  'No action needed — stock is within the allowed limit':
    'कारवाईची गरज नाही — स्टॉक मान्य मर्यादेत आहे',
  'Top up ≈ {1} L from the DU into the underground tank': 'DU मधून भूमिगत टाकीत ≈ {1} L भरा',
  'Account for ≈ {1} L (show testing / draw off) before the next decant':
    'पुढच्या डिकँटपूर्वी ≈ {1} L चा हिशेब द्या (टेस्टिंग दाखवा / काढून घ्या)',
  'Total receipt from {0}': '{0} कडून एकूण आवक',
  'Total test from {0}': '{0} पासून एकूण टेस्ट',
  'SOLD {0}': 'विक्री {0}',
  SOLD: 'विक्री',
  'STOCK IN TANKS NOW': 'टाक्यांमधील सध्याचा स्टॉक',
  'STOCK IN TANK NOW': 'टाकीतील सध्याचा स्टॉक',
  'RECEIVED {0}': 'मिळाले {0}',
  RECEIVED: 'मिळाले',
  '+ sales before {0}': '+ {0} पूर्वीची विक्री',
  "This month's total counts from {0}; sales before that are not in it. Send your own figure in the chat and the full total will show.":
    'या महिन्याची एकूण बेरीज {0} पासून मोजली जाते; त्याआधीची विक्री त्यात नाही. तुमचा स्वतःचा आकडा चॅटमध्ये पाठवा, म्हणजे पूर्ण एकूण दिसेल.',
  'CREDIT & DOD MONITORING': 'क्रेडिट आणि DOD देखरेख',
  'Your daily credit statement': 'तुमचे रोजचे क्रेडिट विवरण',
  'ADVANCE WITH INDIAN OIL': 'इंडियन ऑइलकडे ॲडव्हान्स',
  'Your money held in your Indian Oil account': 'तुमच्या Indian Oil खात्यातील तुमचे पैसे',
  'NOTHING DUE': 'बाकी रक्कम नाही',
  'Your account is settled — nothing to deposit': 'तुमचा हिशेब चुकता आहे — काहीही जमा करायचे नाही',
  'PAST DEADLINE': 'तारीख उलटून गेली',
  'The amount whose deposit date has passed': 'जमा करण्याची तारीख उलटून गेलेली रक्कम',
  'OVERDUE AMOUNT': 'थकबाकी रक्कम',
  'DUE AMOUNT': 'जमा करायची रक्कम',
  'To deposit in your Indian Oil account': 'तुमच्या Indian Oil खात्यात जमा करायची',
  'DUE AMOUNT below is only part of this': 'खालील जमा करायची रक्कम ही यातील फक्त एक भाग आहे',
  'DUE DATE': 'अंतिम तारीख',
  'DEADLINE WAS': 'शेवटची तारीख होती',
  None: 'काहीही नाही',
  'Nothing to pay': 'काही बाकी नाही',
  'Last date to deposit': 'जमा करण्याची अंतिम तारीख',
  'CREDIT LOCKED — REVIEW DATE PASSED': 'क्रेडिट लॉक — रिव्ह्यू तारीख उलटली',
  'Credit is stopped — every purchase must be paid for upfront (cash & carry).':
    'क्रेडिट बंद आहे — प्रत्येक खरेदीचे पैसे आधीच द्यावे लागतील (cash & carry).',
  'Contact your sales officer to get the limit reviewed and the account reopened.':
    'मर्यादेचा आढावा घेऊन खाते पुन्हा सुरू करण्यासाठी तुमच्या सेल्स ऑफिसरशी संपर्क साधा.',
  'YOUR LIMIT': 'तुमची मर्यादा',
  'CURRENT LIMIT': 'सध्याची मर्यादा',
  'The limit set for you': 'तुमच्यासाठी ठरवलेली मर्यादा',
  'AVAILED LIMIT': 'वापरलेली मर्यादा',
  'Used so far': 'आतापर्यंत वापरलेली रक्कम',
  'AVAILABLE LIMIT': 'उपलब्ध मर्यादा',
  'Still free to use': 'वापरासाठी उरलेली रक्कम',
  'This remaining amount cannot be used while the review is lapsed':
    'रिव्ह्यू लॅप्स असताना ही उरलेली रक्कम वापरता येत नाही',
  'FORM OF LIMIT': 'मर्यादेचा प्रकार',
  'One of these three — yours is highlighted': 'या तीनपैकी एक — तुमचा हायलाइट केला आहे',
  'This limit is suspended until the review is renewed — purchases are cash & carry for now':
    'रिव्ह्यू नूतनीकरण होईपर्यंत ही मर्यादा स्थगित आहे — सध्या खरेदी cash & carry आहे',
  'DATA PREPARED AT': 'हिशोबाची वेळ',
  'Figures up to this time · later purchases and payments are not in it':
    'या वेळेपर्यंतचे आकडे · नंतरची खरेदी आणि पेमेंट त्यात नाहीत',
  '{0} day ago': '{0} दिवसापूर्वी',
  '{0} days ago': '{0} दिवसांपूर्वी',
  '{0}% used': '{0}% वापरले',
  '{0}% left': '{0}% उरले',
  'Deadline passed {0} day ago — payment may not be posted yet':
    'मुदत संपून {0} दिवस झाला — पेमेंट अजून दिसत नसेल',
  'Deadline passed {0} days ago — payment may not be posted yet':
    'मुदत संपून {0} दिवस झाले — पेमेंट अजून दिसत नसेल',
  'Deadline passed at least {0} day ago — payment may not be posted yet':
    'मुदत संपून किमान {0} दिवस झाला — पेमेंट अजून दिसत नसेल',
  'Deadline passed at least {0} days ago — payment may not be posted yet':
    'मुदत संपून किमान {0} दिवस झाले — पेमेंट अजून दिसत नसेल',
  'Overdue by {0} day — deposit now': '{0} दिवस उशीर — आता डिपॉझिट करा',
  'Overdue by {0} days — deposit now': '{0} दिवस उशीर — आता डिपॉझिट करा',
  'Overdue by at least {0} day — deposit now': 'किमान {0} दिवस उशीर — आता डिपॉझिट करा',
  'Overdue by at least {0} days — deposit now': 'किमान {0} दिवस उशीर — आता डिपॉझिट करा',
  'Overdue by {0} day': '{0} दिवस उशीर',
  'Overdue by {0} days': '{0} दिवस उशीर',
  'Due today': 'आज देय',
  'Due tomorrow': 'उद्या देय',
  '{0} days left': '{0} दिवस बाकी',
  'to do': 'करायचे आहे',
  'outstanding and late': 'बाकी आणि उशीर झालेले',
  'MDG asked for it again': 'MDG ने ते पुन्हा मागितले',
  'MDG is checking it': 'MDG ते तपासत आहे',
  "Orders can be placed only from the owners' chat. Please ask an owner to write it there.":
    'ऑर्डर फक्त मालकांच्या चॅटमधूनच लावता येते. कृपया एका मालकाला तिथे लिहायला सांगा.',
  'The manager asked for an order: "{quote}"': 'मॅनेजरने ऑर्डर मागितली: "{quote}"',
  '{amount} will be taken by autopay on {when}. Nothing to do.':
    '{amount} {when} रोजी ऑटोपेने घेतले जातील. तुम्हाला काहीही करायचे नाही.',
  '{now} taken for the first month. {amount} from {from}, then every month. Nothing to do.':
    'पहिल्या महिन्यासाठी {now} घेतले. {from} पासून {amount}, त्यानंतर दर महिन्याला. तुम्हाला काहीही करायचे नाही.',
  '{amount} will be taken each month by itself. Nothing to do.':
    'दर महिन्याला {amount} आपोआप घेतले जातील. तुम्हाला काहीही करायचे नाही.',
  'Nothing more will be taken automatically. Dealer Kavach works till {till}.':
    'यापुढे काहीही आपोआप घेतले जाणार नाही. Dealer Kavach {till} पर्यंत चालते.',
  'Nothing more will be taken automatically.': 'यापुढे काहीही आपोआप घेतले जाणार नाही.',
  'The {amount} autopay did not go through. Please check your bank balance. It will be tried again in the next few days.':
    '{amount} चे ऑटोपे झाले नाही. कृपया तुमच्या बँकेतील शिल्लक तपासा. पुढच्या काही दिवसांत ते पुन्हा केले जाईल.',
  "Autopay has ended. We have sent you a message about this month's payment.":
    'ऑटोपे संपले आहे. या महिन्याच्या पेमेंटबद्दल आम्ही तुम्हाला मेसेज पाठवला आहे.',
  'Autopay has ended.': 'ऑटोपे संपले आहे.',
  'Your first month of {amount} has been refunded.':
    'तुमच्या पहिल्या महिन्याचे {amount} परत केले आहेत.',
  '📷 {n} photos': '📷 {n} फोटो',
  '🎤 {n} voice messages': '🎤 {n} व्हॉइस मेसेज',
  '📎 {n} attachments': '📎 {n} अटॅचमेंट',
  'We need this from you: {w}.': 'आम्हाला तुमच्याकडून हे हवे आहे: {w}.',
  'Reminder — we are still waiting for: {w}.': 'आठवण — आम्ही अजूनही याची वाट पाहत आहोत: {w}.',
  'Please send this again: {w}.': 'कृपया हे पुन्हा पाठवा: {w}.',
  '{en}: {left}. Please send the new one.': '{en}: {left}. कृपया नवीन पाठवा.',
  'We have received {what}, thank you.': 'आम्हाला {what} मिळाले आहे, धन्यवाद.',
  'We already have {en}’s page.': 'आमच्याकडे {en} चे पान आधीच आहे.',
  'Credit and DOD{n1}, position as of {asOfDate}.':
    'क्रेडिट आणि DOD{n1}, {asOfDate} रोजीची स्थिती.',
  'Credit and DOD{n1}, as on the IndianOil portal on {asOfDate}.':
    'क्रेडिट आणि DOD{n1}, {asOfDate} रोजी IndianOil पोर्टलवर जशी आहे तशी.',
  'Credit and DOD update{n1}.': 'क्रेडिट आणि DOD अपडेट{n1}.',
  ', locked': ', लॉक केलेले',
  locked: 'लॉक केलेले',
  'Out of your {cur} limit, {av} is used and {free} is available{form}.':
    'तुमच्या {cur} मर्यादेपैकी {av} वापरले आहे आणि {free} शिल्लक आहे{form}.',
  'This is the position on that past date, not today.':
    'ही त्या मागील तारखेची स्थिती आहे, आजची नाही.',
  'A payment made in the last day or two may not appear here yet.':
    'गेल्या एक-दोन दिवसांत केलेले पेमेंट इथे कदाचित अजून दिसणार नाही.',
  'The deposit date has passed: {amt} was due on {since}.':
    'जमा करण्याची तारीख उलटून गेली आहे: {amt} {since} पर्यंत जमा करायचे होते.',
  'If you have already deposited, the portal can take a day or two to show it.':
    'तुम्ही आधीच जमा केले असेल, तर पोर्टलवर ते दिसायला एक-दोन दिवस लागू शकतात.',
  '{amt} is overdue. The deadline was {since} ({days} ago).':
    '{amt} थकले आहेत. शेवटची तारीख {since} होती ({days} आधी).',
  'Please deposit immediately.': 'कृपया ताबडतोब जमा करा.',
  'This covers {n} missed deadlines.': 'यात {n} चुकलेल्या अंतिम मुदतींचा समावेश आहे.',
  'by approx. {d}': 'अंदाजे {d} पर्यंत',
  'by {d}': '{d} पर्यंत',
  '{amt} is due, {by}.': '{amt} बाकी आहेत, {by}.',
  'No dues.': 'काहीही बाकी नाही.',
  'Your credit is locked, the review date {on} has passed.':
    'तुमचे क्रेडिट लॉक झाले आहे, आढाव्याची तारीख {on} उलटून गेली आहे.',
  'Purchases must now be paid for upfront (cash & carry).':
    'आता खरेदीचे पैसे आधीच द्यावे लागतील (कॅश अँड कॅरी).',
  'Contact your sales officer to get the account reopened.':
    'खाते पुन्हा सुरू करण्यासाठी तुमच्या सेल्स ऑफिसरशी संपर्क साधा.',
  ' (position on {en})': ' ({en} ची स्थिती)',
  '{amt} was due by {en}. Already paid? The portal can take 1–2 days.':
    '{amt} {en} पर्यंत भरायचे होते. आधीच भरले आहे का? पोर्टलवर दिसायला 1–2 दिवस लागू शकतात.',
  'The IndianOil portal shows {amt} overdue, the deadline was {en}. Please deposit it now.':
    'IndianOil पोर्टलवर {amt} थकलेले दिसत आहेत, शेवटची तारीख {en} होती. कृपया ते आता जमा करा.',
  'Your credit is locked, the review date {en} has passed. Please talk to your sales officer.':
    'तुमचे क्रेडिट लॉक झाले आहे, आढाव्याची तारीख {en} उलटून गेली आहे. कृपया तुमच्या सेल्स ऑफिसरशी बोला.',
  'The IndianOil portal shows {amt} due by about {en}. Please deposit it by then.':
    'IndianOil पोर्टलवर {amt} साधारण {en} पर्यंत बाकी दिसत आहेत. कृपया तोपर्यंत ते जमा करा.',
  'The IndianOil portal shows {amt} due by {en}. Please deposit it by then.':
    'IndianOil पोर्टलवर {amt} {en} पर्यंत बाकी दिसत आहेत. कृपया तोपर्यंत ते जमा करा.',
  'Stock and sales variation is within the permissible limit. For an even better result, aim to keep the variation on the negative side.':
    'स्टॉक आणि विक्रीमधील तफावत परवानगी असलेल्या मर्यादेत आहे. आणखी चांगल्या निकालासाठी, तफावत ऋण बाजूला ठेवण्याचा प्रयत्न करा.',
  'The stock-vs-sales variation is below the permissible limit. Draw fuel from the dispensing unit back into the underground tank to correct the stock.':
    'स्टॉक आणि विक्रीमधील तफावत परवानगी असलेल्या मर्यादेपेक्षा कमी आहे. स्टॉक दुरुस्त करण्यासाठी डिस्पेन्सिंग युनिटमधील इंधन परत भूमिगत टाकीत ओढून घ्या.',
  'The stock-vs-sales variation is above the permissible limit. Record testing in the D.S.R. book to correct the stock, or draw the excess into a separate drum before the next tanker decantation.':
    'स्टॉक आणि विक्रीमधील तफावत परवानगी असलेल्या मर्यादेपेक्षा जास्त आहे. स्टॉक दुरुस्त करण्यासाठी D.S.R. रजिस्टरमध्ये टेस्टिंगची नोंद करा, किंवा पुढच्या टँकर डिकँटेशनच्या आधी जास्तीचे इंधन वेगळ्या ड्रममध्ये काढून घ्या.',
  "Our DSR starts on {en}, so sales from the 1st to {en2} are not in the month's total. Fill in this month's total sales up to {en3} (in litres) from your register, and the report will show the full month.":
    'आमचे DSR {en} पासून सुरू होते, त्यामुळे 1 तारखेपासून {en2} पर्यंतची विक्री महिन्याच्या एकूण आकड्यात नाही. तुमच्या रजिस्टरमधून {en3} पर्यंतची या महिन्याची एकूण विक्री (लिटरमध्ये) भरा, म्हणजे रिपोर्टमध्ये पूर्ण महिना दिसेल.',
  '{labelEn}: {litres} L looks far too high for your daily sales up to {en}. Please check your register once.':
    '{labelEn}: {litres} L हे {en} पर्यंतच्या तुमच्या रोजच्या विक्रीसाठी खूपच जास्त वाटते. कृपया तुमचे रजिस्टर एकदा तपासा.',
  '{labelEn}: {litres} L looks far too low for your daily sales up to {en}. Please check your register once.':
    '{labelEn}: {litres} L हे {en} पर्यंतच्या तुमच्या रोजच्या विक्रीसाठी खूपच कमी वाटते. कृपया तुमचे रजिस्टर एकदा तपासा.',
  'We corrected the DSR for {en}. Please use this one, not the earlier copy.':
    'आम्ही {en} चा DSR दुरुस्त केला आहे. कृपया आधीची प्रत नाही, हाच वापरा.',
  'The DSR for {en} is ready. Stock variation is within the limit.':
    '{en} चा DSR तयार आहे. स्टॉकमधील तफावत मर्यादेत आहे.',
  'The DSR for {en} is ready. Stock variation is over the limit, please take a look.':
    '{en} चा DSR तयार आहे. स्टॉकमधील तफावत मर्यादेपेक्षा जास्त आहे, कृपया पहा.',
  'Here are the daily sales for {en}.': '{en} ची रोजची विक्री येथे आहे.',
  'No order needed today — next order on {shortDate}':
    'आज ऑर्डरची गरज नाही — पुढची ऑर्डर {shortDate} रोजी',
  'No order needed in the next {horizonDays} days': 'पुढील {horizonDays} दिवसांत ऑर्डरची गरज नाही',
  '{n1} in your supply {n2} still not clear, and any one of them can stop your fuel. Please look at the supply report.':
    'तुमच्या सप्लायमधील {n1} {n2} अजून स्पष्ट नाहीत, आणि त्यातील कोणतेही एक तुमचे इंधन थांबवू शकते. कृपया सप्लाय रिपोर्ट पहा.',
  'Your {names} login is not working': 'तुमचे {names} लॉगिन चालत नाही',
  'Enter your {names} login': 'तुमचे {names} लॉगिन टाका',
  '• Invoice {named}: acknowledged': '• इन्व्हॉइस {named}: पोचपावती दिली',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded and the rest were missed. Please open the report to see which.':
    '{en} चा पाणी तपासणी रिपोर्ट तयार आहे. {totalSlots} पैकी {recordedSlots} वेळा नोंदवल्या गेल्या आणि बाकीच्या चुकल्या. कोणत्या ते पाहण्यासाठी कृपया रिपोर्ट उघडा.',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows recorded so far.':
    '{en} चा पाणी तपासणी रिपोर्ट तयार आहे. आतापर्यंत {totalSlots} पैकी {recordedSlots} वेळा नोंदवल्या गेल्या आहेत.',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded.':
    '{en} चा पाणी तपासणी रिपोर्ट तयार आहे. {totalSlots} पैकी {recordedSlots} वेळा नोंदवल्या गेल्या.',
  point: 'पॉइंट',
  diesel: 'डिझेल',
  petrol: 'पेट्रोल',
  "Filed by MDG's team on IndianOil's portal for you.":
    'MDG च्या टीमने तुमच्यासाठी IndianOil च्या पोर्टलवर भरले आहे.',
  'Photo is not shown here': 'फोटो येथे दाखवलेला नाही',
  'Photo did not open': 'फोटो उघडला नाही',
  'Open full screen': 'पूर्ण स्क्रीनवर उघडा',
  Copy: 'कॉपी करा',
  Copied: 'कॉपी केले',
  'Press and hold to copy': 'कॉपी करण्यासाठी दाबून ठेवा',
  'Deposit by {day}': '{day} पर्यंत जमा करा',
  'Amount to deposit': 'जमा करायची रक्कम',
  'Deposit today': 'आज जमा करा',
  Overdue: 'थकीत',
  'Deadline passed': 'मुदत संपली',
  'IndianOil holds your advance': 'IndianOil ने तुमची आगाऊ रक्कम ठेवली आहे',
  'Nothing due': 'काही बाकी नाही',
  'No dues': 'बाकी नाही',
  'Nothing is due on your IndianOil account.': 'तुमच्या IndianOil खात्यात काहीही बाकी नाही.',
  'Due soon': 'लवकरच बाकी',
  'To deposit': 'जमा करायचे',
  Advance: 'आगाऊ',
  Settled: 'निकाली',
  'Deadline was {day}': 'मुदत {day} होती',
  'Deadline was about {day}': 'मुदत सुमारे {day} होती',
  '{d} overdue': '{d} थकीत',
  'At least {d} overdue': 'किमान {d} थकीत',
  'Covers {n} missed deadlines': 'चुकलेल्या {n} मुदती समाविष्ट',
  'Part of this: {n} is the oldest due, the rest is also overdue.':
    'यातील {n} ही सर्वात जुनी बाकी रक्कम आहे, उरलेली रक्कमही थकीत आहे.',
  'Your payment may not be posted yet.': 'तुमचे पेमेंट कदाचित अजून नोंदवले गेले नसेल.',
  'by {day}': '{day} पर्यंत',
  'by about {day}': 'सुमारे {day} पर्यंत',
  'last day today': 'शेवटचा दिवस आज',
  'last day tomorrow': 'शेवटचा दिवस उद्या',
  '{d} left': '{d} बाकी',
  'Position as of {day}, not today.': 'स्थिती {day} पर्यंतची, आजची नाही.',
  'Credit is locked': 'क्रेडिट लॉक आहे',
  'Pay for each purchase before loading. Call your sales officer.':
    'प्रत्येक खरेदीचे पैसे लोडिंगच्या आधी भरा. तुमच्या सेल्स ऑफिसरला फोन करा.',
  'The review date, {day}, passed {d} ago.': 'आढावा तारीख, {day}, {d} पूर्वी उलटून गेली.',
  Locked: 'लॉक झाले',
  'This remaining amount cannot be used': 'ही उरलेली रक्कम वापरता येत नाही',
  used: 'वापरले',
  'Used {p} percent of the limit': 'मर्यादेच्या {p} टक्के वापरले',
  'Credit is locked, the limit cannot be used': 'क्रेडिट लॉक आहे, मर्यादा वापरता येत नाही',
  'Used {n}': 'वापरले {n}',
  'Left {n}': 'उरले {n}',
  'The limit is nearly full': 'मर्यादा जवळजवळ भरली आहे',
  Limit: 'मर्यादा',
  Used: 'वापरले',
  Left: 'उरले',
  'Form of limit': 'मर्यादेचा प्रकार',
  'Open purchases': 'उघड्या खरेदी',
  'Bought {day}': '{day} ला खरेदी केले',
  'deposit by {day}': '{day} पर्यंत जमा करा',
  'Credit review on {day} ({d})': '{day} रोजी क्रेडिट आढावा ({d})',
  'Credit review is today': 'आज क्रेडिट आढावा आहे',
  'More details: exact amounts': 'अधिक तपशील: नेमकी रक्कम',
  'Figures are up to {when}.': 'आकडे {when} पर्यंतचे आहेत.',
  'Later purchases and payments are not in it.': 'नंतरच्या खरेदी आणि पेमेंट यात नाहीत.',
  'Deposit it with IndianOil now.': 'ते आता IndianOil कडे जमा करा.',
  ' Credit is also locked.': ' क्रेडिटही लॉक आहे.',
  'The deposit deadline passed': 'जमा करण्याची मुदत उलटून गेली',
  '{n} to deposit by {day}': '{n} {day} पर्यंत जमा करायचे',
  '{n} to deposit': '{n} जमा करायचे',
  '{n} to deposit today': '{n} आज जमा करायचे',
  '{n} overdue': '{n} थकीत',
  '{n}: deadline passed': '{n}: मुदत उलटली',
  'Payment may not be posted': 'पेमेंट कदाचित नोंदवले गेले नसेल',
  'IndianOil holds it for you': 'IndianOil ते तुमच्यासाठी राखून ठेवते',
  'Limit left {n}': 'उरलेली मर्यादा {n}',
  'Credit locked': 'क्रेडिट लॉक झाले',
  'As of {day}': '{day} नुसार',
  'Position as of {when}': '{when} पर्यंतची स्थिती',
  'From the IndianOil portal, via MDG.': 'IndianOil पोर्टलवरून, MDG मार्फत.',
  Sold: 'विकले',
  'Stock this morning': 'आज सकाळचा स्टॉक',
  Received: 'मिळाले',
  'Not worked out yet': 'अजून मोजलेले नाही',
  'Not enough weeks to compare yet': 'तुलना करण्यासाठी अजून पुरेसे आठवडे नाहीत',
  'from the portal record': 'पोर्टलच्या नोंदीतून',
  'entered by hand': 'हाताने भरले',
  'worked out from the tank dip': 'टाकीच्या डिपवरून काढले',
  'by hand': 'हाताने',
  'from dip': 'डिपवरून',
  'This is a corrected copy. Use this one in place of the earlier copy.':
    'ही दुरुस्त केलेली प्रत आहे. आधीच्या प्रतीऐवजी ही वापरा.',
  'Jump to a fuel': 'इंधनाकडे जा',
  'Scroll sideways to see all columns': 'सर्व स्तंभ पाहण्यासाठी बाजूला सरकवा',
  Dip: 'डिप',
  'Opening stock': 'सुरुवातीचा स्टॉक',
  'Total stock': 'एकूण स्टॉक',
  Testing: 'टेस्टिंग',
  Sales: 'विक्री',
  'This month': 'या महिन्यात',
  Remarks: 'शेरा',
  'Report day': 'रिपोर्टचा दिवस',
  'Open day': 'खुला दिवस',
  'New month': 'नवीन महिना',
  'Sales for the open day are worked out on the next reading.':
    'खुल्या दिवसाची विक्री पुढच्या रीडिंगवर मोजली जाते.',
  'More details': 'अधिक तपशील',
  'Received: "by hand" means someone typed it in. "from dip" means we worked it out from the tank dip. Anything else is from the portal record.':
    'मिळाले: "हाताने" म्हणजे कोणीतरी टाइप करून भरले आहे. "डिपवरून" म्हणजे आम्ही टाकीच्या डिपवरून काढले आहे. बाकी सर्व पोर्टलच्या नोंदीतून आहे.',
  'T4 means tank 4.': 'T4 म्हणजे टाकी 4.',
  'Remarks are shown as they were typed.': 'शेरे जसे टाइप केले तसे दाखवले आहेत.',
  'Retired nozzles (meter stopped)': 'निवृत्त नोझल (मीटर थांबले)',
  'as of': 'नुसार',
  Receipt: 'पावती',
  'Opening meter reading': 'सुरुवातीचे मीटर रीडिंग',
  'Cumulative sales': 'संचित विक्री',
  'XP95 petrol': 'XP95 पेट्रोल',
  'XG diesel': 'XG डिझेल',
  Short: 'कमी',
  Over: 'जास्त',
  'Within limit': 'मर्यादेत',
  'Not counted yet': 'अजून मोजले नाही',
  'Counting starts after the inspection': 'निरीक्षणानंतर मोजणी सुरू होते',
  'This day is before the first inspection, so there is no stock variation to judge. The figures are for information.':
    'हा दिवस पहिल्या निरीक्षणाच्या आधीचा आहे, म्हणून तपासण्यासाठी स्टॉकमधील फरक नाही. आकडे फक्त माहितीसाठी आहेत.',
  'You may be asked to explain': 'तुम्हाला स्पष्टीकरण विचारले जाऊ शकते',
  'Sales can be stopped': 'विक्री थांबवली जाऊ शकते',
  Variation: 'फरक',
  'Permissible variation': 'परवानगी असलेला फरक',
  'Beyond the limit': 'मर्यादेबाहेर',
  'The evaporation allowance counts only when stock is short.':
    'बाष्पीभवन भत्ता फक्त स्टॉक कमी असतानाच मोजला जातो.',
  'How we worked this out': 'आम्ही हे कसे काढले',
  'Meter sales': 'मीटर विक्री',
  'Sales after testing': 'चाचणीनंतरची विक्री',
  'Total stock (book)': 'एकूण स्टॉक (रजिस्टर)',
  'Stock by dip': 'डिपनुसार स्टॉक',
  'Sales by dip': 'डिपनुसार विक्री',
  'This is a corrected copy.': 'ही दुरुस्त केलेली प्रत आहे.',
  'Daily sales sheet': 'दैनिक विक्री शीट',
  'MDG guideline {GUIDELINE_REF}': 'MDG मार्गदर्शक सूचना {GUIDELINE_REF}',
  'E-calibration': 'ई-कॅलिब्रेशन',
  'Pulsar repair': 'पल्सर दुरुस्ती',
  'Part replaced': 'भाग बदलला',
  'Other reason': 'इतर कारण',
  'Supply may stop if this waits': 'यास उशीर झाल्यास पुरवठा थांबू शकतो',
  'We are checking the supply': 'आम्ही पुरवठा तपासत आहोत',
  Submitted: 'सादर केले',
  'A dispenser was opened or re-checked. IndianOil wants a paper from you.':
    'एक डिस्पेन्सर उघडला किंवा पुन्हा तपासला गेला. IndianOil ला तुमच्याकडून एक कागद हवा आहे.',
  'We submitted this to IndianOil{n1}. Nothing to do.':
    'आम्ही हे IndianOil ला सादर केले{n1}. तुम्हाला काहीही करायचे नाही.',
  '1 dispenser': '1 डिस्पेन्सर',
  '{n} dispensers': '{n} डिस्पेन्सर',
  'Serial {s}': 'सिरीयल {s}',
  Nozzles: 'नोझल',
  'Nozzle {n}': 'नोझल {n}',
  'Date: {d}': 'तारीख: {d}',
  'and 1 more dispenser': 'आणि आणखी 1 डिस्पेन्सर',
  'and {n} more dispensers': 'आणि आणखी {n} डिस्पेन्सर',
  '1 more entry is in the chat': 'आणखी 1 नोंद चॅटमध्ये आहे',
  '{n} more entries are in the chat': 'आणखी {n} नोंदी चॅटमध्ये आहेत',
  'What we need from you': 'आम्हाला तुमच्याकडून काय हवे आहे',
  'Why it was opened': 'तो का उघडला गेला',
  'Service report': 'सर्व्हिस रिपोर्ट',
  'A PDF or a photo is fine.': 'PDF किंवा फोटो चालेल.',
  'Papers sent': 'कागदपत्रे पाठवली',
  Sent: 'पाठवले',
  'Not sent': 'पाठवले नाही',
  'Another paper': 'आणखी एक कागद',
  Reason: 'कारण',
  'VC number: {n}': 'VC क्रमांक: {n}',
  'Calibration date: {d}': 'कॅलिब्रेशनची तारीख: {d}',
  'Read from the portal {when}': 'पोर्टलवरून {when} वाचले',
  'Submitted {when}': '{when} सादर केले',
  'This message has no list of dispensers.': 'या मेसेजमध्ये डिस्पेन्सरची यादी नाही.',
  'Supply is stopped: {n} {n2} a paper': 'पुरवठा थांबला आहे: {n} {n2} प्रति कागद',
  '{n} {n2} a paper from you': 'तुमच्याकडून {n} {n2} कागद',
  'DU OTP filed: {n} {n2}': 'DU OTP भरला: {n} {n2}',
  'A dispenser paper is needed': 'डिस्पेन्सरचा कागद हवा आहे',
  'DU OTP filed': 'DU OTP भरला',
  'Open the DU OTP work': 'DU OTP चे काम उघडा',
  'Order now': 'आता ऑर्डर करा',
  'Order today': 'आज ऑर्डर करा',
  'No order today': 'आज ऑर्डर नाही',
  'Order a tanker now.': 'आता टँकर ऑर्डर करा.',
  'Order a tanker today.': 'आज टँकर ऑर्डर करा.',
  'No order needed today.': 'आज ऑर्डर करण्याची गरज नाही.',
  'What to order': 'काय ऑर्डर करायचे',
  'Stock and days left': 'स्टॉक आणि उरलेले दिवस',
  'not enough days of sales yet': 'अजून पुरेशा दिवसांची विक्री नाही',
  'At the minimum': 'किमान पातळीवर',
  'Next 4 days': 'पुढील 4 दिवस',
  'Copy all order lines': 'सर्व ऑर्डर ओळी कॉपी करा',
  'Not a full tanker': 'पूर्ण टँकर नाही',
  'No tanker is planned yet.': 'अजून कोणताही टँकर ठरवलेला नाही.',
  'Credit is enough': 'क्रेडिट पुरेसे आहे',
  '"About" means the tank size or the invoice litres are an estimate. The plan is made from the morning reading.':
    '"सुमारे" म्हणजे टाकीचा आकार किंवा इन्व्हॉइसवरील लिटर हे अंदाजे आहेत. प्लॅन सकाळच्या रीडिंगवरून केला आहे.',
  Chamber: 'चेंबर',
  Litres: 'लिटर',
  You: 'तुम्ही',
  'Your vendor': 'तुमचा व्हेंडर',
  'Your sales officer': 'तुमचे सेल्स ऑफिसर',
  'Automation data has not reached the portal': 'ऑटोमेशन डेटा पोर्टलवर पोहोचलेला नाही',
  'Automation data is reaching the portal': 'ऑटोमेशन डेटा पोर्टलवर पोहोचत आहे',
  'Get the automation link at the pump working again. Your vendor fixes this.':
    'पंपावरील ऑटोमेशन लिंक पुन्हा सुरू करून घ्या. हे तुमचा व्हेंडर दुरुस्त करतो.',
  'An OTP approval is waiting': 'OTP मंजुरी वाट पाहत आहे',
  'No OTP pending': 'कोणताही OTP बाकी नाही',
  'Do the DU OTP for the dispenser. We can do it for you.':
    'डिस्पेन्सरसाठी DU OTP करा. आम्ही तुमच्यासाठी ते करू शकतो.',
  'A block is set in SDMS-DAR': 'SDMS-DAR मध्ये ब्लॉक लावला आहे',
  'No block in SDMS-DAR': 'SDMS-DAR मध्ये ब्लॉक नाही',
  'Talk to your sales officer. The block is set on their side.':
    'तुमच्या सेल्स ऑफिसरशी बोला. ब्लॉक त्यांच्या बाजूने लावला आहे.',
  'No machine or tank data for 24 hours': '24 तास कोणत्याही मशीन किंवा टाकीचा डेटा नाही',
  'Machine and tank data is reaching the portal': 'मशीन आणि टाकीचा डेटा पोर्टलवर पोहोचत आहे',
  'Check that every dispenser and tank is reporting again. Ask your vendor.':
    'प्रत्येक डिस्पेन्सर आणि टाकी पुन्हा डेटा पाठवत आहे का ते तपासा. तुमच्या व्हेंडरला विचारा.',
  'The quarterly mock drill has not been done': 'तिमाही मॉक ड्रिल झालेले नाही',
  'The quarterly mock drill is done': 'तिमाही मॉक ड्रिल झाले आहे',
  'Do the mock drill and file the declaration on the portal.':
    'मॉक ड्रिल करा आणि पोर्टलवर डिक्लेरेशन भरा.',
  'Open the mock drill work': 'मॉक ड्रिलचे काम उघडा',
  'Electrical audit points are still open': 'इलेक्ट्रिकल ऑडिटचे मुद्दे अजून बाकी आहेत',
  'Electrical audit points are closed': 'इलेक्ट्रिकल ऑडिटचे मुद्दे पूर्ण झाले आहेत',
  'Close the audit points and send the proof. We will file it.':
    'ऑडिटचे मुद्दे पूर्ण करा आणि पुरावा पाठवा. आम्ही तो दाखल करू.',
  'Ask MDG to file it': 'MDG ला दाखल करायला सांगा',
  'The pump is not on automation': 'पंप ऑटोमेशनवर नाही',
  'The pump is on automation': 'पंप ऑटोमेशनवर आहे',
  'Put the pump back on automation. Ask your vendor.':
    'पंप पुन्हा ऑटोमेशनवर आणा. तुमच्या व्हेंडरला सांगा.',
  'Your fuel lifting is stopped.': 'तुमचे इंधन उचलणे बंद केले आहे.',
  'The stop stays until the work below is done.': 'खालील काम पूर्ण होईपर्यंत हा बंद राहील.',
  'Nothing is listed below, but IndianOil still shows a stop. Talk to your sales officer.':
    'खाली काहीही दिसत नाही, पण IndianOil वर अजूनही बंद दिसत आहे. तुमच्या सेल्स ऑफिसरशी बोला.',
  '{n} {n2} pending. Any one can stop your fuel.':
    '{n} {n2} बाकी आहेत. यातील कोणतीही एक गोष्ट तुमचे इंधन थांबवू शकते.',
  'All clear. Your pump can lift fuel.': 'सर्व ठीक आहे. तुमचा पंप इंधन उचलू शकतो.',
  'We could not read the supply status. Please check the portal.':
    'आम्हाला सप्लाय स्टेटस वाचता आला नाही. कृपया पोर्टल तपासा.',
  'Work pending': 'बाकी काम',
  'Could not read': 'वाचता आले नाही',
  'Any one of these left undone is enough for IndianOil to stop your fuel.':
    'यातील कोणतीही एक गोष्ट केली नसेल तरी IndianOil तुमचे इंधन थांबवू शकते.',
  'Every condition': 'सर्व अटी',
  'Who fixes it: {who}': 'कोण दुरुस्त करतो: {who}',
  'On the portal: {term}': 'पोर्टलवर: {term}',
  "The portal's own words": 'पोर्टलचे स्वतःचे शब्द',
  'We could not read this one. Please check the portal.':
    'आम्हाला हे वाचता आले नाही. कृपया पोर्टल तपासा.',
  Fine: 'ठीक',
  'Part of the list could not be read.': 'यादीचा काही भाग वाचता आला नाही.',
  'We could not read {n} {n2}. Please check the portal.':
    'आम्हाला {n} {n2} वाचता आले नाहीत. कृपया पोर्टल तपासा.',
  'The last check could not finish. This list is from the last good check{n1}.':
    'शेवटची तपासणी पूर्ण होऊ शकली नाही. ही यादी शेवटच्या चांगल्या तपासणीची आहे{n1}.',
  'Checked {when}': 'तपासले {when}',
  'Fuel lifting stopped': 'इंधन उचलणे बंद',
  '1 item pending': '1 गोष्ट बाकी',
  '{n} items pending': '{n} गोष्टी बाकी',
  Unclear: 'अस्पष्ट',
  'Supply has stopped': 'सप्लाय बंद झाला आहे',
  'IndianOil has stopped fuel lifting. Here is what to do.':
    'IndianOil ने इंधन उचलणे बंद केले आहे. काय करायचे ते येथे आहे.',
  '1 supply item is pending': 'सप्लायची 1 गोष्ट बाकी आहे',
  '{n} supply items are pending': 'सप्लायच्या {n} गोष्टी बाकी आहेत',
  'Any one can stop your fuel. Take a look.':
    'यातील कोणतीही एक गोष्ट तुमचे इंधन थांबवू शकते. एकदा पहा.',
  'Supply status is unclear': 'सप्लाय स्टेटस स्पष्ट नाही',
  'Please check the IndianOil portal yourself.': 'कृपया IndianOil पोर्टल स्वतः तपासा.',
  Reading: 'रीडिंग',
  'Reading time not known': 'रीडिंगची वेळ माहीत नाही',
  'This reading is old. Stock now may be different.':
    'हे रीडिंग जुने आहे. आताचा स्टॉक वेगळा असू शकतो.',
  'Stock reading is old': 'स्टॉकचे रीडिंग जुने आहे',
  "This tank's gauge is not sending a reading": 'या टाकीचा गेज रीडिंग पाठवत नाही',
  'Size not known': 'आकार माहीत नाही',
  'Size is an estimate': 'आकार अंदाजे आहे',
  Low: 'कमी',
  "Stock means fuel without water. IndianOil's tank gauge reads every 30 minutes. We fetched this reading when you asked.":
    'स्टॉक म्हणजे पाण्याशिवाय इंधन. IndianOil चा टाकी गेज दर 30 मिनिटांनी रीडिंग घेतो. तुम्ही विचारले तेव्हा आम्ही हे रीडिंग आणले.',
  'Ask again': 'पुन्हा विचारा',
  'How much stock is there now?': 'आता किती स्टॉक आहे?',
  'Asked. The new reading will come in your chat.':
    'विचारले आहे. नवीन रीडिंग तुमच्या चॅटमध्ये येईल.',
  'Newest reading possible at {clock}': 'सर्वात नवीन रीडिंग {clock} ला मिळू शकते',
  'Tanker {v} has come. Write the density below in your register.':
    'टँकर {v} आला आहे. खालील घनता तुमच्या रजिस्टरमध्ये लिहा.',
  'A tanker has come. Write the density below in your register.':
    'टँकर आला आहे. खालील घनता तुमच्या रजिस्टरमध्ये लिहा.',
  'We could not read a density on this invoice. Please look at the IndianOil invoice.':
    'या इन्व्हॉइसवरील घनता आम्हाला वाचता आली नाही. कृपया IndianOil चे इन्व्हॉइस पहा.',
  'Tanker number is not on the invoice': 'टँकर नंबर इन्व्हॉइसवर नाही',
  'Write this in your register': 'हे तुमच्या रजिस्टरमध्ये लिहा',
  Density: 'घनता',
  'Copy all': 'सर्व कॉपी करा',
  'Copy density': 'घनता कॉपी करा',
  'Could not copy. Press and hold the number to copy it.':
    'कॉपी करता आले नाही. नंबर कॉपी करण्यासाठी त्यावर दाबून धरा.',
  'From the IndianOil invoice. We check nothing here.':
    'IndianOil च्या इन्व्हॉइसवरून. आम्ही येथे काहीही तपासत नाही.',
  '{n} more lines on the invoice': 'इन्व्हॉइसवर आणखी {n} ओळी',
  '1 more line on the invoice': 'इन्व्हॉइसवर आणखी 1 ओळ',
  'From the IndianOil invoice.': 'IndianOil च्या इन्व्हॉइसवरून.',
  'Tanker number not recorded': 'टँकर नंबर नोंदवलेला नाही',
  "We marked this tanker as received on IndianOil's portal for you.":
    'आम्ही तुमच्यासाठी हा टँकर IndianOil च्या पोर्टलवर आला म्हणून नोंदवला आहे.',
  'The portal shows {n} short.': 'पोर्टलवर {n} कमी दिसत आहे.',
  'The portal shows this tanker came short.': 'पोर्टलवर या टँकरमध्ये कमी माल आल्याचे दिसते.',
  "We marked this tanker as received. We could not read the portal's shortage figure, so please check the portal.":
    'आम्ही हा टँकर मिळाला म्हणून नोंदवला आहे. पोर्टलवरील तुटीचा आकडा आम्हाला वाचता आला नाही, म्हणून कृपया पोर्टल तपासा.',
  Entered: 'नोंदवले',
  'Condition entered': 'स्थिती नोंदवली',
  'Short {n}': '{n} कमी',
  'See the portal': 'पोर्टल पहा',
  "We could not read the portal's shortage figure. Check the portal.":
    'पोर्टलवरील तुटीचा आकडा आम्हाला वाचता आला नाही. पोर्टल तपासा.',
  'total short {total}, claim short {claim}': 'एकूण कमी {total}, क्लेमसाठी कमी {claim}',
  'Speak to your IndianOil sales officer': 'तुमच्या IndianOil सेल्स ऑफिसरशी बोला',
  "Received: the tanker is marked as received on IndianOil's portal":
    'मिळाले: IndianOil च्या पोर्टलवर टँकर मिळाल्याचे नोंदवले आहे',
  'Short: the portal shows litres short': 'कमी: पोर्टलवर लिटर कमी दिसत आहेत',
  "MDG's team entered this for you.": 'हे MDG च्या टीमने तुमच्यासाठी नोंदवले.',
  'Tanker came short by {n}': 'टँकर {n} ने कमी आला',
  'Tanker came short': 'टँकर कमी आला',
  'Speak to your IndianOil sales officer.': 'तुमच्या IndianOil सेल्स ऑफिसरशी बोला.',
  'Tanker receipt: check the shortage on the portal': 'टँकर मिळाला: पोर्टलवरील तूट तपासा',
  'We could not read the shortage figure. We are looking too.':
    'तुटीचा आकडा आम्हाला वाचता आला नाही. आम्हीही पाहत आहोत.',
  'Tanker {v}: received, no shortage': 'टँकर {v}: मिळाला, तूट नाही',
  'Tanker {v}: {n} short': 'टँकर {v}: {n} कमी',
  'Tanker {v}: check the portal for shortage': 'टँकर {v}: तुटीसाठी पोर्टल तपासा',
  'Tanker receipt (acknowledged on the IndianOil portal)':
    'टँकर पावती (IndianOil पोर्टलवर स्वीकारली)',
  "MDG's team entered this at the dealer's word. MDG did not inspect the vehicle and filed no claim.":
    'MDG च्या टीमने हे डीलरच्या सांगण्यावरून नोंदवले. MDG ने वाहनाची तपासणी केली नाही आणि कोणताही क्लेम केला नाही.',
  Open: 'उघडा',
  'All {n} water checks are done.': 'सर्व {n} पाण्याच्या तपासण्या झाल्या आहेत.',
  'Water was checked in {done} of {total} windows.':
    '{total} पैकी {done} वेळांमध्ये पाणी तपासले गेले.',
  'So far {done} of {total}. The day is not over.':
    'आतापर्यंत {total} पैकी {done}. दिवस अजून संपलेला नाही.',
  'The list of checks for this day is empty.': 'या दिवसाची तपासण्यांची यादी रिकामी आहे.',
  '1 window closed before it was recorded. A window can only be recorded in its own time, so it cannot be done now. You do not need to do anything. We are looking at why.':
    '1 विंडो नोंदवण्याआधीच बंद झाली. विंडो फक्त तिच्या स्वतःच्या वेळेतच नोंदवता येते, म्हणून ती आता करता येत नाही. तुम्हाला काहीही करायची गरज नाही. असे का झाले ते आम्ही पाहत आहोत.',
  '{n} windows closed before they were recorded. A window can only be recorded in its own time, so it cannot be done now. You do not need to do anything. We are looking at why.':
    '{n} विंडो नोंदवण्याआधीच बंद झाल्या. विंडो फक्त तिच्या स्वतःच्या वेळेतच नोंदवता येते, म्हणून ती आता करता येत नाही. तुम्हाला काहीही करायची गरज नाही. असे का झाले ते आम्ही पाहत आहोत.',
  'This is not final. It can change until the day ends.':
    'हे अंतिम नाही. दिवस संपेपर्यंत बदलू शकते.',
  '{n} {n2} recorded by your own staff, the rest by our service.':
    '{n} {n2} तुमच्या स्वतःच्या कर्मचाऱ्यांनी नोंदवले, बाकी आमच्या सेवेने.',
  'Last checked {when}': 'शेवटची तपासणी {when}',
  'Pump hours {from} to {to}': 'पंपाची वेळ {from} ते {to}',
  'Pump open round the clock': 'पंप चोवीस तास उघडा',
  'Pump hours are not on the portal': 'पंपाची वेळ पोर्टलवर नाही',
  'Time windows of the day': 'दिवसाच्या वेळेच्या खिडक्या',
  'so far': 'आतापर्यंत',
  'done, {n} missed': 'झाले, {n} चुकले',
  '1 water check was missed': '1 पाण्याची तपासणी चुकली',
  '{n} water checks were missed': '{n} पाण्याच्या तपासण्या चुकल्या',
  'It cannot be recorded now. You do not need to do anything.':
    'ते आता नोंदवता येत नाही. तुम्हाला काहीही करायची गरज नाही.',
  'Check windows': 'तपासणी वेळा',
  '1 missed': '1 चुकली',
  '{n} missed': '{n} चुकल्या',
  'Daily sales (DSR)': 'दैनिक विक्री (DSR)',
  'See sales report': 'विक्री रिपोर्ट पहा',
  'Stock variation': 'स्टॉकमधील फरक',
  'See stock variation': 'स्टॉकमधील फरक पहा',
  'Tank stock': 'टाकीचा स्टॉक',
  'See tank stock': 'टाकीचा स्टॉक पहा',
  'Next tanker plan': 'पुढील टँकर प्लॅन',
  'See next tanker plan': 'पुढील टँकर प्लॅन पहा',
  'Tanker density': 'टँकर घनता',
  'See tanker density': 'टँकर घनता पहा',
  'Tanker receipt': 'टँकर पावती',
  'See tanker receipt': 'टँकर पावती पहा',
  'Fuel order': 'इंधन ऑर्डर',
  'See fuel order': 'इंधन ऑर्डर पहा',
  'Other ledger entries': 'इतर खाते नोंदी',
  'See other ledger entries': 'इतर खाते नोंदी पहा',
  'Calibration subsidy': 'कॅलिब्रेशन सबसिडी',
  'See calibration subsidy': 'कॅलिब्रेशन सबसिडी पहा',
  'Water checks': 'पाण्याच्या तपासण्या',
  'See water checks': 'पाण्याच्या तपासण्या पहा',
  'Supply status': 'पुरवठा स्थिती',
  'See supply status': 'पुरवठा स्थिती पहा',
  'See DU OTP': 'DU OTP पहा',
  'Declaration filed': 'डिक्लेरेशन भरले',
  'See declaration filed': 'भरलेले डिक्लेरेशन पहा',
  'Mock drill': 'मॉक ड्रिल',
  'See mock drill': 'मॉक ड्रिल पहा',
  'Electrical audit': 'इलेक्ट्रिकल ऑडिट',
  'See electrical audit': 'इलेक्ट्रिकल ऑडिट पहा',
  'Papers running out': 'संपत आलेली कागदपत्रे',
  'See papers running out': 'संपत आलेली कागदपत्रे पहा',
  'News from MDG': 'MDG कडून बातम्या',
  'Open news from MDG': 'MDG कडून बातम्या उघडा',
  'Sales & stock': 'विक्री आणि स्टॉक',
  Money: 'पैसे',
  'Water & supply': 'पाणी आणि पुरवठा',
  'Papers & filings': 'कागदपत्रे आणि फाइलिंग',
  'All fine': 'सर्व ठीक',
  Info: 'माहिती',
  'Filed every {everyDays} days': 'दर {everyDays} दिवसांनी भरले जाते',
  'DU OTP acknowledgement pending': 'DU OTP पोचपावती बाकी आहे',
  'IndianOil has stopped your supply because a DU OTP acknowledgement is pending. The block stays until it is submitted.':
    'DU OTP पोचपावती बाकी असल्यामुळे IndianOil ने तुमचा पुरवठा थांबवला आहे. ती सादर होईपर्यंत हा अडथळा राहील.',
  'A DU OTP acknowledgement is pending on the IndianOil portal. Left too long, IndianOil can stop your supply.':
    'IndianOil पोर्टलवर DU OTP पोचपावती बाकी आहे. जास्त वेळ तशीच राहिली तर IndianOil तुमचा पुरवठा थांबवू शकते.',
  PENDING: 'बाकी',
  '1 acknowledgement': '1 पोचपावती',
  '{n} acknowledgements': '{n} पोचपावत्या',
  Nozzle: 'नोझल',
  'OTP date': 'OTP तारीख',
  'and {n} more — see the app': 'आणि आणखी {n} — ॲपमध्ये पहा',
  'What is pending': 'काय बाकी आहे',
  'What MDG needs from you': 'MDG ला तुमच्याकडून काय हवे आहे',
  'Why the DU was opened': 'DU का उघडला होता',
  'DU service report': 'DU सर्व्हिस रिपोर्ट',
  'Any other paper (if any)': 'इतर कोणतेही कागद (असल्यास)',
  'A PDF or a photo is fine. MDG fills in the calibration date.':
    'PDF किंवा फोटो चालेल. कॅलिब्रेशनची तारीख MDG भरते.',
  'Tap “Do it for me” below — MDG’s team will submit it on IndianOil’s portal for you.':
    'खाली “माझ्यासाठी करा” दाबा — MDG ची टीम ते तुमच्यासाठी IndianOil च्या पोर्टलवर सादर करेल.',
  'Read from the IndianOil portal': 'IndianOil पोर्टलवरून वाचले',
  'Entries other than fuel and payments': 'इंधन आणि पेमेंट सोडून इतर नोंदी',
  'Nothing unusual': 'काही वेगळे नाही',
  'Nothing came up outside fuel, your deposits and your card sales {p}.':
    'इंधन, तुमचे जमा केलेले पैसे आणि तुमची कार्ड विक्री {p} याशिवाय काहीही आले नाही.',
  'Nothing outside the usual — only fuel, your deposits and your card sales.':
    'नेहमीपेक्षा वेगळे काही नाही — फक्त इंधन, तुमचे जमा केलेले पैसे आणि तुमची कार्ड विक्री.',
  'Entries other than fuel and your deposits': 'इंधन आणि तुमच्या जमा रकमेशिवाय इतर नोंदी',
  '{n} of {m} · full list in the app': '{m} पैकी {n} · पूर्ण यादी ॲपमध्ये',
  'Showing the {shown} most recent of {all} — the totals below cover all {all2}':
    '{all} पैकी सर्वात अलीकडील {shown} दाखवत आहोत — खालील बेरीज सर्व {all2} साठी आहे',
  charged: 'आकारले',
  'paid to you': 'तुम्हाला दिले',
  'Charged, of these {n}': 'आकारले, यापैकी {n}',
  'Paid to you, of these {n}': 'तुम्हाला दिले, यापैकी {n}',
  'This is not your DOD deposit amount': 'ही तुमची DOD जमा रक्कम नाही',
  'between {from} and {to}': '{from} ते {to} दरम्यान',
  'There {n1} on your account {n2}besides fuel, deposits and card sales. Please have a look at the report.':
    'तुमच्या खात्यावर {n2}इंधन, जमा रक्कम आणि कार्ड विक्री याशिवाय {n1}. कृपया रिपोर्ट पहा.',
  'Next tanker': 'पुढचा टँकर',
  'Stock at 6 AM, {d}': '{d} रोजी सकाळी 6 वाजता स्टॉक',
  'Tanker {n}': 'टँकर {n}',
  'At the low-stock line': 'कमी स्टॉकच्या पातळीवर',
  'Runs out': 'संपेल',
  days: 'दिवस',
  'Loads at depot': 'डेपोमध्ये भरतो',
  Unloads: 'खाली करतो',
  about: 'सुमारे',
  'Order on {d}': '{d} रोजी ऑर्डर',
  'Unload on {d}': '{d} रोजी खाली करा',
  'Orders for the next {n} days': 'पुढील {n} दिवसांच्या ऑर्डर',
  '{n} tanker{n2}': '{n} टँकर{n2}',
  'On the way: about {l} {n2}, billed {d}': 'वाटेत: सुमारे {l} {n2}, बिल {d} रोजी',
  'On the way: {l} {n2}, invoiced {d}': 'वाटेत: {l} {n2}, इन्व्हॉइस {d} रोजी',
  'Deposit {r} before ordering': 'ऑर्डर करण्यापूर्वी {r} जमा करा',
  'Credit covers this tanker ({r} available)': 'क्रेडिट या टँकरला पुरते ({r} उपलब्ध)',
  'Daily sale = average of recent normal days.': 'रोजची विक्री = अलीकडील सामान्य दिवसांची सरासरी.',
  'Please send the mock drill photos again. {reason}':
    'कृपया मॉक ड्रिलचे फोटो पुन्हा पाठवा. {reason}',
  'Can your outlet lift fuel': 'तुमचा पंप इंधन उचलू शकतो का',
  '1 item': '1 बाब',
  '{n} items': '{n} बाबी',
  'Fuel lifting is stopped': 'इंधन उचलणे थांबले आहे',
  'Your outlet cannot lift fuel from Indian Oil right now. The block stays until the work below is done.':
    'तुमचा पेट्रोल पंप सध्या Indian Oil कडून इंधन उचलू शकत नाही. खालील काम पूर्ण होईपर्यंत हा अडथळा राहील.',
  '{n1} pending': '{n1} बाकी',
  'Any one of these can stop your outlet buying fuel. Supply is running today — clear them while it is.':
    'यांपैकी कोणतीही एक गोष्ट तुमच्या पंपाची इंधन खरेदी थांबवू शकते. आज पुरवठा सुरू आहे — तो सुरू असतानाच त्या दूर करा.',
  'Nothing pending': 'काहीही बाकी नाही',
  'Nothing is holding up your supply at the moment, and your outlet can lift fuel.':
    'सध्या तुमचा पुरवठा कशानेही अडलेला नाही आणि तुमचा पंप इंधन उचलू शकतो.',
  'Status unclear': 'स्थिती अस्पष्ट',
  Unknown: 'माहीत नाही',
  'Any ONE of these conditions left unmet is enough for Indian Oil to stop your outlet buying fuel.':
    'यांपैकी कोणतीही एक अट पूर्ण नसली तरी Indian Oil तुमच्या पंपाची इंधन खरेदी थांबवण्यासाठी पुरेशी आहे.',
  '{n} condition(s) could not be read from the portal — please check those directly.':
    '{n} अट(ी) पोर्टलवरून वाचता आल्या नाहीत — कृपया त्या थेट तपासा.',
  'Already clear': 'आधीच ठीक',
  'Read from the Indian Oil portal': 'Indian Oil पोर्टलवरून वाचले',
  'Supply status not stated on the portal': 'पोर्टलवर पुरवठ्याची स्थिती दिलेली नाही',
  'IRAS reading': 'IRAS वाचन',
  Outlet: 'पेट्रोल पंप',
  'Tank {n}': 'टाकी {n}',
  "This tank's gauge is not sending readings to IRAS": 'या टाकीचा गेज IRAS ला रीडिंग पाठवत नाही',
  '{f} total ({n} tanks)': 'एकूण {f} ({n} टाक्या)',
  'Read at {t}': '{t} वाजता वाचले',
  "Please note: IRAS's last reading is from {w}. No newer reading has come from the pump's automation since, so the stock now may differ.":
    'कृपया लक्षात घ्या: IRAS चे शेवटचे रीडिंग {w} चे आहे. तेव्हापासून पंपाच्या ऑटोमेशनकडून नवीन रीडिंग आले नाही, त्यामुळे आताचा स्टॉक वेगळा असू शकतो.',
  'Stock = fuel in the tank, without the water under it. IRAS reads the tanks every 30 minutes.':
    'स्टॉक = टाकीतील इंधन, खालच्या पाण्याशिवाय. IRAS दर 30 मिनिटांनी टाक्या वाचते.',
  'From the IndianOil IRAS portal · fetched by MDG at your request':
    'IndianOil IRAS पोर्टलवरून · तुमच्या विनंतीवरून MDG ने आणले',
  'Tanker receipt acknowledged': 'टँकर पावती मान्य केली',
  'On the IndianOil portal, on your behalf': 'IndianOil पोर्टलवर, तुमच्या वतीने',
  'Vehicle condition entered': 'वाहनाची स्थिती भरली',
  Acknowledged: 'मान्य केले',
  'Please note: the portal shows a shortage. Speak to your IndianOil sales officer about it.':
    'कृपया लक्षात घ्या: पोर्टलवर तूट दिसत आहे. त्याबद्दल तुमच्या IndianOil सेल्स ऑफिसरशी बोला.',
  'MDG’s team entered this acknowledgement on your behalf.':
    'MDG च्या टीमने ही पोचपावती तुमच्या वतीने भरली.',
  'As confirmed by the IndianOil portal': 'IndianOil पोर्टलने खात्री केल्याप्रमाणे',
  'See the shortage details on the portal': 'तुटीचा तपशील पोर्टलवर पहा',
  'Short: {l} L': 'कमी: {l} L',
  '{p}: total short {t} L · claim short {c} L': '{p}: एकूण कमी {t} L · क्लेम कमी {c} L',
  'Write this density in your register.': 'ही घनता तुमच्या रजिस्टरमध्ये लिहा.',
  'From the IndianOil invoice': 'IndianOil च्या इन्व्हॉइसवरून',
  'Daily check for water in the tanks': 'टाक्यांमध्ये पाणी आहे का याची रोजची तपासणी',
  '{r} of {t} windows recorded': '{t} पैकी {r} वेळा नोंदवल्या',
  'FOR THE DAY': 'दिवसासाठी',
  'Nothing missed so far': 'आतापर्यंत काहीही चुकले नाही',
  'Nothing missed': 'काहीही चुकले नाही',
  'Not stated': 'सांगितले नाही',
  'Round the clock': 'चोवीस तास',
  '{enWindows} closed without being recorded: {labels}. A window can only be filled in while the clock is inside it, so these cannot be recovered.':
    '{enWindows} नोंद न करता बंद झाल्या: {labels}. वेळेची खिडकी सुरू असतानाच ती भरता येते, त्यामुळे या आता भरून काढता येणार नाहीत.',
  'Every window that has closed was recorded.': 'बंद झालेली प्रत्येक वेळ नोंदवली गेली.',
  'This day is still running — {enWindows} have yet to close, so the figure above is not final.':
    'हा दिवस अजून सुरू आहे — {enWindows} अजून बंद व्हायच्या आहेत, त्यामुळे वरचा आकडा अंतिम नाही.',
  'The last attempt did not complete ({reason}), so the grid below is as of the last successful read.':
    'शेवटचा प्रयत्न पूर्ण झाला नाही ({reason}), त्यामुळे खालील तक्ता शेवटच्या यशस्वी वाचनापर्यंतचा आहे.',
  STATUS: 'स्थिती',
  Recorded: 'नोंदवले',
  'Still open': 'अजून उघडे',
  'None found': 'काही सापडले नाही',
  Water: 'पाणी',
  Stock: 'स्टॉक',
  'What to do': 'काय करावे',
  'Supply is stopped': 'पुरवठा थांबला आहे',
  'On the portal': 'पोर्टलवर',
  'Calibration certificate': 'कॅलिब्रेशन प्रमाणपत्र',
  'A short remark': 'छोटा शेरा',
  'What it was': 'ते काय होते',
  Amount: 'रक्कम',
  Fuel: 'इंधन',
  'Days left': 'उरलेले दिवस',
  'No order': 'ऑर्डर नाही',
  'Depot closed': 'डेपो बंद',
  Empty: 'रिकामी',
  'All clear': 'सर्व ठीक',
  'No reading': 'रीडिंग नाही',
  Quantity: 'प्रमाण',
  'Invoice number': 'इन्व्हॉइस क्रमांक',
  'No shortage': 'तूट नाही',
  'MDG did not inspect the vehicle and filed no claim.':
    'MDG ने वाहनाची तपासणी केली नाही आणि कोणताही क्लेम भरला नाही.',
  'For any change, speak to your IndianOil sales officer.':
    'कोणत्याही बदलासाठी तुमच्या IndianOil सेल्स ऑफिसरशी बोला.',
  Missed: 'चुकले',
  'We have sent your bill again. Please check {places}.':
    'आम्ही तुमचे बिल पुन्हा पाठवले आहे. कृपया {places} तपासा.',
  "Your Dealer's Kavach bill was due on {en}.{en2}":
    'तुमच्या Dealer Kavach चे बिल {en} रोजी भरायचे होते.{en2}',
  'Welcome to the Dealer Kavach app': 'Dealer Kavach ॲपमध्ये तुमचे स्वागत आहे',
  'Enter the new {en} password in the box below — it is never shown in the chat.':
    'नवीन {en} पासवर्ड खालील box मध्ये लिहा — तो चॅटमध्ये कधीही दिसत नाही.',
  "{en} Also fill your {en2} login (IndianOil's Business Login) — we need it for a piece of work.":
    '{en} तुमचे {en2} लॉगिन (IndianOil चे Business Login) सुद्धा भरा — एका कामासाठी ते आम्हाला हवे आहे.',
  'We need your {en} login (IndianOil\'s Business Login) for a piece of work on your outlet. Fill it in the box below — it is never shown in the chat. Don\'t remember the password? Tap "Forgot password?" — an OTP will come to the registered mobile.':
    'तुमच्या पेट्रोल पंपावरील एका कामासाठी आम्हाला तुमचे {en} लॉगिन (IndianOil चे Business Login) हवे आहे. ते खालील box मध्ये भरा — ते चॅटमध्ये कधीही दिसत नाही. पासवर्ड आठवत नाही? "पासवर्ड विसरलात?" दाबा — नोंदणीकृत मोबाइलवर OTP येईल.',
  'Your old {en} password no longer works — it may have been changed. Enter the new one in the box below.':
    'तुमचा जुना {en} पासवर्ड आता चालत नाही — तो बदलला गेला असू शकतो. नवीन पासवर्ड खालील box मध्ये लिहा.',
  'To run your services we need your {en} login. Fill it in the box below — it is never shown in the chat.':
    'तुमच्या सेवा चालवण्यासाठी आम्हाला तुमचे {en} लॉगिन हवे आहे. ते खालील box मध्ये भरा — ते चॅटमध्ये कधीही दिसत नाही.',
  'Please add your {slash} login': 'कृपया तुमचे {slash} लॉगिन जोडा',
  'We need your {slash} login': 'आम्हाला तुमचे {slash} लॉगिन हवे आहे',
  'Got your {name} login, thank you. We will use it for the work we asked for.':
    'तुमचे {name} लॉगिन मिळाले, धन्यवाद. आम्ही सांगितलेल्या कामासाठी ते वापरू.',
  "Got your {name} login, thank you. We will use it to do your services' work.":
    'तुमचे {name} लॉगिन मिळाले, धन्यवाद. तुमच्या सेवांचे काम करण्यासाठी आम्ही ते वापरू.',
  'We got your {name} login': 'आम्हाला तुमचे {name} लॉगिन मिळाले',
  'We entered your {name} login for you.': 'आम्ही तुमचे {name} लॉगिन तुमच्यासाठी भरले आहे.',
  'We entered your {name} login': 'आम्ही तुमचे {name} लॉगिन भरले',
  'We tried your {name} login and it works.':
    'आम्ही तुमचे {name} लॉगिन वापरून पाहिले आणि ते चालते.',
  'Your {name} login did not work. Please check the ID and password and enter them again.':
    'तुमचे {name} लॉगिन चालले नाही. कृपया आयडी आणि पासवर्ड तपासा आणि पुन्हा भरा.',
  'Your {name} login works': 'तुमचे {name} लॉगिन चालते',
  'Your {name} login did not work': 'तुमचे {name} लॉगिन चालले नाही',
  'IndianOil has sent a new {name} password to your registered mobile or email. Enter it in the login box when it arrives.':
    'IndianOil ने तुमच्या नोंदणीकृत मोबाइलवर किंवा ईमेलवर नवीन {name} पासवर्ड पाठवला आहे. तो आल्यावर लॉगिन box मध्ये भरा.',
  'We have asked IndianOil for a new {name} password. If it reaches your registered mobile or email, enter it in the login box.':
    'आम्ही IndianOil कडे नवीन {name} पासवर्ड मागितला आहे. तो तुमच्या नोंदणीकृत मोबाइलवर किंवा ईमेलवर आला तर लॉगिन box मध्ये भरा.',
  'IndianOil did not recognise that {name} user ID. Check the ID (your vendor SAP code) in the login box and try again.':
    'IndianOil ला तो {name} युजर आयडी ओळखता आला नाही. लॉगिन box मध्ये आयडी (तुमचा व्हेंडर SAP कोड) तपासा आणि पुन्हा प्रयत्न करा.',
  'We could not reset your {name} password just now. Please try again from the login box in a while.':
    'आम्ही आत्ता तुमचा {name} पासवर्ड रीसेट करू शकलो नाही. कृपया थोड्या वेळाने लॉगिन box मधून पुन्हा प्रयत्न करा.',
  'A new {name} password was sent': 'नवीन {name} पासवर्ड पाठवला',
  'We asked IndianOil for a new {name} password': 'आम्ही IndianOil कडे नवीन {name} पासवर्ड मागितला',
  '{name} password was not reset': '{name} पासवर्ड रीसेट झाला नाही',
  'Stopped: {byName} saved the new password in the box instead.':
    'थांबवले: {byName} यांनी त्याऐवजी नवीन पासवर्ड box मध्ये सेव्ह केला.',
  New: 'नवीन',
  Notice: 'सूचना',
  Important: 'महत्त्वाचे',
  'From MDG': 'MDG कडून',
  'This one is important. Please read it all.': 'हे महत्त्वाचे आहे. कृपया पूर्ण वाचा.',
  'opens in the browser': 'ब्राउझरमध्ये उघडते',
  'Watch the video': 'व्हिडिओ पहा',
  'Play the video: {title}': 'व्हिडिओ चालवा: {title}',
  'For outlets with {name}': '{name} असलेल्या पेट्रोल पंपांसाठी',
  'Sent {when}': 'पाठवले {when}',
  'MDG has something important. Please read it.': 'MDG कडे काहीतरी महत्त्वाचे आहे. कृपया वाचा.',
  'A letter from MDG': 'MDG कडून पत्र',
  'Not in this claim': 'या क्लेममध्ये नाही',
  Dispensers: 'डिस्पेन्सर',
  'No reference shown by the portal.': 'पोर्टलने कोणताही संदर्भ दाखवला नाही.',
  Year: 'वर्ष',
  'We filed your calibration subsidy claim for {fy}.':
    'आम्ही तुमचा कॅलिब्रेशन सबसिडी क्लेम {fy} साठी भरला आहे.',
  'In this claim': 'या क्लेममध्ये',
  'Washroom declaration': 'वॉशरूम डिक्लेरेशन',
  'Last 14 days': 'गेले 14 दिवस',
  Filed: 'भरला',
  'No filing': 'भरले नाही',
  'This report': 'हा रिपोर्ट',
  'Outside photo': 'बाहेरचा फोटो',
  'Inside photo': 'आतला फोटो',
  'Same photos as last time': 'मागच्या वेळेसारखेच फोटो',
  'The photos for this one are not kept here.': 'याचे फोटो येथे ठेवलेले नाहीत.',
  "This was already on IndianOil's portal. MDG did not file it.":
    'हे IndianOil च्या पोर्टलवर आधीपासून होते. MDG ने भरले नाही.',
  "The safety declaration for {d} is filed on IndianOil's portal.":
    '{d} चे सेफ्टी डिक्लेरेशन IndianOil च्या पोर्टलवर भरले आहे.',
  "The washroom declaration for {d} is filed on IndianOil's portal.":
    '{d} चे वॉशरूम डिक्लेरेशन IndianOil च्या पोर्टलवर भरले आहे.',
  'It was for {forDay}. It went in on {filed}.': 'हे {forDay} साठी होते. {filed} रोजी भरले गेले.',
  'Filed every day.': 'रोज भरले.',
  'Filed every {days} days.': 'दर {days} दिवसांनी भरले.',
  'Already on the portal, {fmtDay}': 'पोर्टलवर आधीपासून, {fmtDay}',
  '{streak} days in a row': 'सलग {streak} दिवस',
  '{n} was already on the portal, {d}': '{n} पोर्टलवर आधीपासून होते, {d}',
  '{n} filed, {d}': '{n} भरले, {d}',
  "Filed by MDG's team on IndianOil's portal.": 'MDG च्या टीमने IndianOil च्या पोर्टलवर भरले.',
  'Saved, not confirmed': 'सेव्ह केले, पक्के झाले नाही',
  'Not done': 'झाले नाही',
  'Audit {no}': 'ऑडिट {no}',
  'No audit is open right now.': 'सध्या कोणतेही ऑडिट उघडे नाही.',
  'Audit checklist': 'ऑडिट चेकलिस्ट',
  "We marked {fmtPoints} as done on IndianOil's portal and submitted them.":
    'आम्ही IndianOil च्या पोर्टलवर {fmtPoints} पूर्ण म्हणून नोंदवले आणि ते सबमिट केले.',
  'Nothing was open to do.': 'करण्यासाठी काहीही उघडे नव्हते.',
  'We stopped part-way. Points are saved but the submit is not confirmed. We are looking into it.':
    'आम्ही मध्येच थांबलो. मुद्दे सेव्ह झाले आहेत, पण सबमिट पक्के झालेले नाही. आम्ही ते पाहत आहोत.',
  "IndianOil's portal did not accept the login, so nothing was filed. We are looking into it.":
    'IndianOil च्या पोर्टलने लॉगिन स्वीकारले नाही, त्यामुळे काहीही भरले गेले नाही. आम्ही ते पाहत आहोत.',
  'The audit did not go through. We are looking into it.':
    'ऑडिट पूर्ण झाले नाही. आम्ही ते पाहत आहोत.',
  'Still open on the portal: {fmtPoints}': 'पोर्टलवर अजून उघडे: {fmtPoints}',
  'Electrical audit filed: {fmtPoints}': 'इलेक्ट्रिकल ऑडिट भरले: {fmtPoints}',
  'Electrical audit: nothing was open': 'इलेक्ट्रिकल ऑडिट: काहीही उघडे नव्हते',
  'Electrical audit stopped part-way{n1}': 'इलेक्ट्रिकल ऑडिट मध्येच थांबले{n1}',
  'Electrical audit did not go through': 'इलेक्ट्रिकल ऑडिट पूर्ण झाले नाही',
  'The audit stopped part-way': 'ऑडिट मध्येच थांबले',
  'The audit did not go through': 'ऑडिट पूर्ण झाले नाही',
  'We are looking into it. You do not need to do anything yet.':
    'आम्ही ते पाहत आहोत. तुम्हाला अजून काहीही करण्याची गरज नाही.',
  'Order placed': 'ऑर्डर लावली',
  Loaded: 'लोड केले',
  Delivered: 'डिलिव्हर झाले',
  'Order journey': 'ऑर्डरचा प्रवास',
  'Step {i} of 4': '4 पैकी पायरी {i}',
  current: 'सध्याची',
  done: 'झाले',
  'not yet': 'अजून नाही',
  'This order did not go further': 'ही ऑर्डर पुढे गेली नाही',
  'Placing the order': 'ऑर्डर लावत आहोत',
  'Tanker on the way': 'टँकर वाटेत आहे',
  'Order closed': 'ऑर्डर बंद',
  'Order not taken': 'ऑर्डर घेतली नाही',
  'Order cancelled': 'ऑर्डर रद्द केली',
  'Order not placed': 'ऑर्डर लावली नाही',
  '{n} orders': '{n} ऑर्डर',
  '1 order': '1 ऑर्डर',
  'Tanker not assigned yet': 'टँकर अजून ठरवलेला नाही',
  'Earlier tanker': 'आधीचा टँकर',
  'Delivery day': 'डिलिव्हरीचा दिवस',
  'MDG placed this for you': 'MDG ने हे तुमच्यासाठी लावले',
  'Placed by you': 'तुम्ही लावले',
  'Order source': 'ऑर्डर कुठून आली',
  'Total {kl}': 'एकूण {kl}',
  'KL not shown': 'KL दिसत नाही',
  Status: 'स्थिती',
  'Not taken': 'स्वीकारली नाही',
  'Not sure': 'खात्री नाही',
  'Not placed': 'लावली नाही',
  Cancelled: 'रद्द केली',
  Cancelling: 'रद्द होत आहे',
  'Not run': 'चालवली नाही',
  'No tanker yet': 'अजून टँकर नाही',
  Lapsed: 'संपुष्टात आले',
  'Maybe a repeat': 'पुन्हा लावलेली असू शकते',
  'Taking longer': 'जास्त वेळ लागत आहे',
  'Open orders': 'चालू ऑर्डर',
  'Not following': 'मागोवा घेतला जात नाही',
  "Your fuel order is placed on IndianOil's portal. We will tell you here as soon as a tanker is assigned.":
    'तुमची इंधन ऑर्डर IndianOil च्या पोर्टलवर लावली आहे. टँकर मिळताच आम्ही तुम्हाला इथे सांगू.',
  'IndianOil did not take your fuel order.': 'IndianOil ने तुमची इंधन ऑर्डर स्वीकारली नाही.',
  'We could not confirm that the order went through. Please check the portal.':
    'ऑर्डर लागली की नाही याची खात्री करता आली नाही. कृपया पोर्टल तपासा.',
  'Your fuel order was not placed.': 'तुमची इंधन ऑर्डर लावली गेली नाही.',
  'Your tanker is assigned: {tt}. Delivery {day}.':
    'तुमच्यासाठी टँकर नेमला आहे: {tt}. डिलिव्हरी {day}.',
  'Your tanker is assigned: {tt}.': 'तुमच्यासाठी टँकर नेमला आहे: {tt}.',
  'Your tanker {tt} was assigned earlier.': 'तुमच्यासाठी टँकर {tt} आधी नेमला होता.',
  'Your tanker is assigned.': 'तुमचा टँकर ठरला आहे.',
  'Your fuel order is cancelled.': 'तुमची इंधन ऑर्डर रद्द झाली आहे.',
  'Your fuel order is being cancelled.': 'तुमची इंधन ऑर्डर रद्द होत आहे.',
  'The portal did not let us cancel. The order is still on.':
    'पोर्टलने आम्हाला रद्द करू दिले नाही. ऑर्डर अजून चालू आहे.',
  'We could not confirm that the order was cancelled. Please check the portal.':
    'ऑर्डर रद्द झाली की नाही याची खात्री करता आली नाही. कृपया पोर्टल तपासा.',
  'The order was not cancelled.': 'ऑर्डर रद्द झाली नाही.',
  'The order had already run out of time.': 'ऑर्डरची मुदत आधीच संपली होती.',
  'IndianOil has not run this order.': 'IndianOil ने ही ऑर्डर चालवली नाही.',
  'No tanker has been assigned to this order by the afternoon.':
    'दुपारपर्यंत या ऑर्डरसाठी कोणताही टँकर नेमला गेला नाही.',
  'The order ran out of time without IndianOil running it.':
    'IndianOil ने ऑर्डर न चालवता तिची मुदत संपली.',
  'This order is closed on the portal.': 'ही ऑर्डर पोर्टलवर बंद आहे.',
  'Your tanker has changed. The new tanker is {tt}.': 'तुमचा टँकर बदलला आहे. नवीन टँकर {tt} आहे.',
  'Your tanker has changed.': 'तुमचा टँकर बदलला आहे.',
  'Tanker details added: {tt}.': 'टँकरचे तपशील जोडले: {tt}.',
  'Tanker details added.': 'टँकरचे तपशील जोडले.',
  'This looks like the same order as {other}.': 'ही ऑर्डर {other} सारखीच दिसते.',
  'This looks like the same order as another one.': 'ही ऑर्डर दुसऱ्या एका ऑर्डरसारखीच दिसते.',
  'Placing your order is taking longer than usual.':
    'तुमची ऑर्डर लावण्यास नेहमीपेक्षा जास्त वेळ लागत आहे.',
  'We are not able to follow this order.': 'आम्ही या ऑर्डरचा मागोवा घेऊ शकत नाही.',
  'Your open fuel orders as of {when}.': '{when} नुसार तुमच्या चालू इंधन ऑर्डर.',
  'You have no open fuel orders right now.': 'सध्या तुमची कोणतीही इंधन ऑर्डर चालू नाही.',
  'Next check {when}': 'पुढची तपासणी {when}',
  'Short by {n}': '{n} कमी',
  'Your credit limit was not enough for this order.':
    'तुमची क्रेडिट मर्यादा या ऑर्डरसाठी पुरेशी नव्हती.',
  'Your credit position ({when})': 'तुमची क्रेडिट स्थिती ({when})',
  'To deposit {n}': '{n} जमा करण्यासाठी',
  'To deposit {n} by {day}': '{n} जमा करण्यासाठी {day} पर्यंत',
  'Overdue {n}': 'मुदत उलटून गेलेले {n}',
  'IndianOil holds your advance {n}': 'तुमचा ॲडव्हान्स {n} IndianOil कडे आहे',
  'Your usual tanker size is {kl}.': 'तुमच्या नेहमीच्या टँकरचा आकार {kl} आहे.',
  'We could not sign in to IndianOil, so the order was not placed.':
    'आम्हाला IndianOil मध्ये साइन इन करता आले नाही, त्यामुळे ऑर्डर लावली नाही.',
  'The order ran out of time.': 'ऑर्डरची मुदत संपली.',
  "IndianOil's site asked for a check. We will try again.":
    'IndianOil च्या साइटने तपासणी मागितली. आम्ही पुन्हा प्रयत्न करू.',
  'We are waiting a little before trying again.':
    'पुन्हा प्रयत्न करण्यापूर्वी आम्ही थोडा वेळ थांबत आहोत.',
  "IndianOil's site is busy. We will try again.":
    'IndianOil ची साइट व्यस्त आहे. आम्ही पुन्हा प्रयत्न करू.',
  "We cannot reach IndianOil's site right now. We will try again.":
    'सध्या आम्हाला IndianOil च्या साइटशी संपर्क साधता येत नाही. आम्ही पुन्हा प्रयत्न करू.',
  'We will keep trying until {when}.': 'आम्ही {when} पर्यंत प्रयत्न करत राहू.',
  'The fuel order service is paused, so we are not following this order.':
    'इंधन ऑर्डर सेवा थांबवली आहे, त्यामुळे आम्ही या ऑर्डरचा मागोवा घेत नाही.',
  'IndianOil login is not working, so we cannot follow this order.':
    'IndianOil लॉगिन चालत नाही, त्यामुळे आम्ही या ऑर्डरचा मागोवा घेऊ शकत नाही.',
  'Fuel order not placed: short of funds': 'इंधन ऑर्डर लावली गेली नाही: पैसे कमी पडले',
  'IndianOil did not take your fuel order': 'IndianOil ने तुमची इंधन ऑर्डर स्वीकारली नाही',
  'See the reason in the report.': 'कारण रिपोर्टमध्ये पहा.',
  'Fuel order was not placed': 'इंधन ऑर्डर लावली गेली नाही',
  'Not sure the order went through': 'ऑर्डर लागली की नाही याची खात्री नाही',
  'Please check the portal.': 'कृपया पोर्टल तपासा.',
  'New tanker {tt}.': 'नवीन टँकर {tt}.',
  'We are watching the portal.': 'आम्ही पोर्टलवर लक्ष ठेवून आहोत.',
  'IndianOil has not run the order': 'IndianOil ने ऑर्डर चालवली नाही',
  'The order ran out of time': 'ऑर्डरची वेळ संपली',
  'This order may be a repeat': 'ही ऑर्डर पुन्हा लावलेली असू शकते',
  'We cannot follow this order': 'आम्ही या ऑर्डरचा मागोवा घेऊ शकत नाही',
  'Order {no}': 'ऑर्डर {no}',
  '{n} entries on your account that are not fuel and not your deposits.':
    'तुमच्या खात्यावर {n} नोंदी आहेत ज्या इंधनाच्या नाहीत आणि तुमच्या डिपॉझिट रकमांच्याही नाहीत.',
  '1 entry on your account that is not fuel and not your deposit.':
    'तुमच्या खात्यावर 1 नोंद आहे जी इंधनाची नाही आणि तुमच्या डिपॉझिटचीही नाही.',
  Period: 'कालावधी',
  'on {a}': '{a} रोजी',
  'Showing the {shown} newest of {total}. Totals cover all {total}.':
    'एकूण {total} पैकी सर्वात नवीन {shown} दाखवत आहोत. बेरजेत सर्व {total} धरले आहेत.',
  'Showing the {shown} newest of {total}. The totals below are of these {shown}.':
    'एकूण {total} पैकी सर्वात नवीन {shown} दाखवत आहोत. खालील बेरीज या {shown} ची आहे.',
  Charged: 'आकारले',
  'Paid to you': 'तुम्हाला पैसे दिले',
  'We are looking into it': 'आम्ही ते पाहत आहोत',
  'Charged (of these {n})': 'आकारले (या {n} पैकी)',
  'Paid to you (of these {n})': 'तुम्हाला दिले (यापैकी {n})',
  'Charged (all {n})': 'आकारले (सर्व {n})',
  'Paid to you (all {n})': 'तुम्हाला दिले (एकूण {n})',
  'This is not your DOD deposit amount.': 'ही तुमची DOD डिपॉझिट रक्कम नाही.',
  '{n} other entries on your account': 'तुमच्या खात्यावर आणखी {n} नोंदी',
  '1 other entry on your account': 'तुमच्या खात्यावर आणखी 1 नोंद',
  '{c} charged, {r} paid to you': '{c} आकारले, {r} तुम्हाला दिले',
  '1 other entry: {money}': '1 इतर नोंद: {money}',
  'Outlet {code}': 'पेट्रोल पंप {code}',
  Fire: 'आग',
  'Fuel spill': 'इंधन सांडले',
  Leak: 'गळती',
  Electrical: 'इलेक्ट्रिकल',
  Vehicle: 'वाहन',
  Injury: 'दुखापत',
  'Security threat': 'सुरक्षेला धोका',
  'Natural disaster': 'नैसर्गिक आपत्ती',
  Explosion: 'स्फोट',
  Siren: 'सायरन',
  'Chief controller': 'मुख्य नियंत्रक',
  'Site controller': 'साइट नियंत्रक',
  'Fire team': 'अग्निशमन पथक',
  'Medical team': 'वैद्यकीय पथक',
  Security: 'सुरक्षा',
  'Mutual aid': 'परस्पर मदत',
  'Emergency team': 'आपत्कालीन पथक',
  Others: 'इतर',
  'How fast each step started': 'प्रत्येक पायरी किती लवकर सुरू झाली',
  Expected: 'अपेक्षित',
  Actual: 'प्रत्यक्ष',
  'Photo 1': 'फोटो 1',
  'Photo 2': 'फोटो 2',
  'Where it stands': 'सध्याची स्थिती',
  Now: 'आता',
  Next: 'पुढे',
  'Step {n1}': 'पायरी {n1}',
  'We are checking your photos. Then we file it.': 'आम्ही तुमचे फोटो तपासत आहोत. मग ते भरू.',
  "We filed your mock drill report on IndianOil's portal.":
    'आम्ही तुमचा मॉक ड्रिल रिपोर्ट IndianOil च्या पोर्टलवर भरला आहे.',
  "IndianOil's officer approves": 'IndianOil चे अधिकारी मंजुरी देतात',
  "Waiting for IndianOil's officer (as of {day})":
    'IndianOil च्या अधिकाऱ्यांची वाट पाहत आहोत ({day} पर्यंतची स्थिती)',
  'IndianOil sent it back. Please send the photos again in the chat.':
    'IndianOil ने ते परत पाठवले आहे. कृपया फोटो चॅटमध्ये पुन्हा पाठवा.',
  "Filed {day}. The approval is IndianOil's.": '{day} रोजी सादर केले. मंजुरी IndianOil ची आहे.',
  'Your report arrived': 'तुमचा रिपोर्ट मिळाला',
  'We checked the photos': 'आम्ही फोटो तपासले',
  'Filed on the portal': 'पोर्टलवर भरले',
  'All clear {fmtClock}': 'सर्व सुरक्षित {fmtClock}',
  'People present {present}.{n2}': 'उपस्थित लोक {present}.{n2}',
  'Level {level} drill': 'लेव्हल {level} ड्रिल',
  'Mock drill received, checking the photos': 'मॉक ड्रिल मिळाले, फोटो तपासत आहोत',
  'Mock drill filed, {d}{len}': 'मॉक ड्रिल सादर केले, {d}{len}',
  'Send photos again': 'फोटो पुन्हा पाठवा',
  'Road permit': 'रोड परमिट',
  'Explosive licence': 'स्फोटक परवाना',
  Insurance: 'विमा',
  'Fitness certificate': 'फिटनेस प्रमाणपत्र',
  'Pollution (PUC)': 'प्रदूषण (PUC)',
  'Date of manufacture': 'उत्पादन तारीख',
  'days left': 'दिवस बाकी',
  'day left': 'दिवस बाकी',
  'days ago': 'दिवसांपूर्वी',
  'day ago': 'दिवसापूर्वी',
  'Ran out': 'संपले',
  'Last day': 'शेवटचा दिवस',
  Papers: 'कागदपत्रे',
  'ends today': 'आज संपते',
  'No paper is running out.': 'कोणतेही कागदपत्र संपत नाही.',
  'Renew with the authority. We will see the new date in our daily read. Nothing to upload.':
    'प्राधिकरणाकडून नूतनीकरण करा. नवीन तारीख आम्हाला आमच्या रोजच्या तपासणीत दिसेल. काही अपलोड करायचे नाही.',
  'Please send us the new paper. We will file it.':
    'कृपया आम्हाला नवीन कागदपत्र पाठवा. आम्ही ते भरू.',
  'Renew it with the authority, then send us the new paper.':
    'ते प्राधिकरणाकडून नूतनीकरण करा, मग आम्हाला नवीन कागदपत्र पाठवा.',
  'Every paper on this list has run out.': 'या यादीतील प्रत्येक कागदपत्र संपले आहे.',
  'and {more} more {n2}': 'आणि आणखी {more} {n2}',
  'Days counted from {fmtDay}': 'दिवस {fmtDay} पासून मोजले',
  'Renew it with the authority. Nothing to upload.':
    'प्राधिकरणाकडून नूतनीकरण करा. काही अपलोड करायचे नाही.',
  'Papers running out (as of {fmtDay})': 'संपत आलेली कागदपत्रे ({fmtDay} पर्यंतची स्थिती)',
  Pending: 'प्रलंबित',
  'Carried forward': 'पुढे नेले',
  confirmed: 'निश्चित केले',
  'Daily target': 'रोजचे लक्ष्य',
  'Confirmation screenshots': 'निश्चितीचे स्क्रीनशॉट',
  Confirmation: 'निश्चिती',
  Day: 'दिवस',
  'simple English': 'सोपे इंग्रजी',
  'Last time the portal did not cancel it: "{earlier}"':
    'मागच्या वेळी पोर्टलने ती रद्द केली नाही: "{earlier}"',
  '{length} orders went on the portal{n2}': '{length} ऑर्डर पोर्टलवर लावल्या गेल्या{n2}',
  'Orders already there are subtracted from this: {n1}':
    'आधीच दिलेल्या ऑर्डरचे प्रमाण यातून कमी धरले आहे: {n1}',
  'The portal said: "{how}"': 'पोर्टलने सांगितले: "{how}"',
  '{n1}: {linesText} (from your usual tanker of {klText} KL)':
    '{n1}: {linesText} (तुमच्या नेहमीच्या {klText} KL च्या टँकरमधून)',
  'You asked for {was} a while ago. Should that stay in this order too? Reply "yes", or say what to drop.':
    'तुम्ही थोड्या वेळापूर्वी {was} मागितले होते. ते या ऑर्डरमध्येही राहू द्यायचे का? "हो" लिहा, किंवा काय वगळायचे ते सांगा.',
  'Order {sapOrderNo} has already gone to the portal and cannot be stopped. To cancel it, write "cancel".':
    'ऑर्डर {sapOrderNo} पोर्टलवर आधीच गेली आहे आणि ती थांबवता येत नाही. ती रद्द करायची असेल तर "cancel" लिहा.',
  'For the new order in its place, write the fuel, KL and day — it is placed only after order {sapOrderNo} is cancelled.':
    'तिच्या जागी नवीन ऑर्डरसाठी इंधन, KL आणि दिवस लिहा — ऑर्डर {sapOrderNo} रद्द झाल्यानंतरच नवीन ऑर्डर लावली जाईल.',
  '{klText} KL for which fuel — {n2}?': '{klText} KL कोणत्या इंधनाचे — {n2}?',
  'Which fuel and how many KL — {n1}?': 'कोणते इंधन आणि किती KL — {n1}?',
  'Which fuel — {n1}?': 'कोणते इंधन — {n1}?',
  'Which day should it be delivered? Please pick one of: {days}.':
    'डिलिव्हरी कोणत्या दिवशी हवी? कृपया यापैकी एक निवडा: {days}.',
  '{dateWords} cannot be ordered on the portal right now. ':
    '{dateWords} साठी पोर्टलवर सध्या ऑर्डर लावता येत नाही. ',
  '{n1}This would be ONE MORE load on top of it — to place it, reply "yes, one more".':
    '{n1}हा त्यावर आणखी एक लोड असेल — ऑर्डर लावायची असेल तर "हो, आणखी एक" लिहा.',
  '{desc} is still open.': '{desc} अजून उघडे आहे.',
  'Number {n1}': 'क्रमांक {n1}',
  'Your Kavach Shuruaat plan is not active right now. We have sent the payment details to your {where}. Please complete the payment: as soon as it is done, answers to your questions start here.':
    'तुमचा Kavach Shuruaat प्लॅन सध्या सुरू नाही. आम्ही पेमेंटचा तपशील तुमच्या {where} वर पाठवला आहे. कृपया पेमेंट पूर्ण करा: ते होताच तुमच्या प्रश्नांची उत्तरे इथे सुरू होतील.',
  "You have asked all {limit} of today's questions. You can ask again from tomorrow.":
    'तुम्ही आजचे सर्व {limit} प्रश्न विचारले आहेत. तुम्ही उद्यापासून पुन्हा विचारू शकता.',
  'Your payment date for {title} is now {shortDay}.':
    '{title} साठी तुमची पेमेंटची तारीख आता {shortDay} आहे.',
  'We received {amount} for {title}. Thank you.': '{title} साठी आम्हाला {amount} मिळाले. धन्यवाद.',
  'This is done: {named}.': 'हे झाले आहे: {named}.',
  'The reset could not start: {reason}': 'रीसेट सुरू करता आला नाही: {reason}',
  "MDG read today's register page.": 'MDG ने आजचे रजिस्टरचे पान वाचले.',
  "Not done yet: today's DSR has not come in.": 'अजून झाले नाही: आजचा DSR आलेला नाही.',
  'Please sign the calibration claim letter ({en}) and send it back':
    'कृपया कॅलिब्रेशन क्लेमच्या पत्रावर ({en}) सही करा आणि ते परत पाठवा',
  'Print the calibration claim letter ({en}), sign it and send it back.':
    'कॅलिब्रेशन क्लेमचे पत्र ({en}) प्रिंट करा, त्यावर सही करा आणि ते परत पाठवा.',
  'Still waiting for the signed calibration claim letter ({en}).':
    'कॅलिब्रेशन क्लेमच्या सही केलेल्या पत्राची ({en}) अजून वाट पाहत आहोत.',
  'Signed letter: {reason}': 'सही केलेले पत्र: {reason}',
  'Calibration certificate ({en})': 'कॅलिब्रेशन प्रमाणपत्र ({en})',
  'Calibration fee receipt ({en})': 'कॅलिब्रेशन फी पावती ({en})',
  'Reminder — for your calibration subsidy claim ({en}) we are still waiting for {en2}.':
    'आठवण — तुमच्या कॅलिब्रेशन सबसिडी क्लेमसाठी ({en}) आम्ही अजून {en2} ची वाट पाहत आहोत.',
  'For your calibration subsidy claim ({en}), we need {en2}.':
    'तुमच्या कॅलिब्रेशन सबसिडी क्लेमसाठी ({en}) आम्हाला {en2} हवे आहे.',
  "We have submitted your calibration subsidy claim for {en} on IndianOil's portal: {nozzleCount} nozzles, {total}.{n4}":
    'आम्ही तुमचा {en} साठीचा कॅलिब्रेशन सबसिडी क्लेम IndianOil च्या पोर्टलवर सादर केला आहे: {nozzleCount} नोझल, {total}.{n4}',
  'We submitted your calibration claim, {total}': 'आम्ही तुमचा कॅलिब्रेशन क्लेम सादर केला, {total}',
  'An OTP was sent to {mobileMasked}. Type it here within 2 minutes.':
    '{mobileMasked} वर OTP पाठवला आहे. तो 2 मिनिटांच्या आत इथे लिहा.',
  'We are still waiting for the 2 washroom photos, one from outside and one from inside. Send them below and we will file the rest.':
    'आम्ही अजून वॉशरूमच्या 2 फोटोंची वाट पाहत आहोत, एक बाहेरून आणि एक आतून. ते खाली पाठवा, बाकीचे आम्ही भरू.',
  'IndianOil needs 2 photos of your washroom this week for the cleanliness declaration, one from outside and one from inside. Send them below and we will file the rest.':
    'IndianOil ला स्वच्छता डिक्लेरेशनसाठी या आठवड्यात तुमच्या वॉशरूमचे 2 फोटो हवे आहेत, एक बाहेरून आणि एक आतून. ते खाली पाठवा, बाकीचे काम आम्ही करू.',
  'We are still waiting for the 2 washroom photos': 'आम्ही अजून वॉशरूमच्या 2 फोटोंची वाट पाहत आहोत',
  'Send 2 washroom photos and we will file the rest': 'वॉशरूमचे 2 फोटो पाठवा, बाकीचे आम्ही भरू',
  'We need a document. Please send: {en}.': 'आम्हाला एक कागदपत्र हवे आहे. कृपया पाठवा: {en}.',
  'Still waiting for: {en}.': 'अजून वाट पाहत आहोत: {en}.',
  '{en} has been checked by our team. Thank you.': '{en} आमच्या टीमने तपासले आहे. धन्यवाद.',
  'We have received: {en}.': 'आम्हाला मिळाले आहे: {en}.',
  'Please send {en} again.': 'कृपया {en} पुन्हा पाठवा.',
  '{en}: {en2}. Please send the new one.': '{en}: {en2}. कृपया नवीन पाठवा.',
  'New fuel order': 'नवीन इंधन ऑर्डर',
  'How much?': 'किती?',
  'For which day?': 'कोणत्या दिवशी?',
  'Does the pump own a tanker?': 'पंपाकडे स्वतःचा टँकर आहे का?',
  'Which tanker?': 'कोणता टँकर?',
  'An order for this day is already there': 'या दिवसाची ऑर्डर आधीच आहे',
  'Place order': 'ऑर्डर लावा',
  'Start a new order': 'नवीन ऑर्डर सुरू करा',
  'Talk to MDG': 'MDG शी बोला',
  'I want to talk to the MDG team about the fuel order.':
    'मला इंधन ऑर्डरबद्दल MDG टीमशी बोलायचे आहे.',
  'Stop it': 'थांबवा',
  'Placing the order on the portal…': 'पोर्टलवर ऑर्डर लावत आहोत…',
  'It takes two or three minutes. The answer comes in this card.':
    'यासाठी दोन-तीन मिनिटे लागतात. उत्तर या कार्डमध्ये येते.',
  'This order was not placed.': 'ही ऑर्डर लावली नाही.',
  'This order did not go through. The new one is below.':
    'ही ऑर्डर पूर्ण झाली नाही. नवीन ऑर्डर खाली आहे.',
  'This order was left unfinished.': 'ही ऑर्डर अर्धवट राहिली.',
  'An order for this fuel is being placed right now. Place a new one after its answer comes.':
    'या इंधनाची ऑर्डर आत्ता लावली जात आहे. तिचे उत्तर आल्यानंतर नवीन ऑर्डर लावा.',
  'Order number {no}': 'ऑर्डर नंबर {no}',
  'Your tanker: {ch} KL': 'तुमचा टँकर: {ch} KL',
  '₹{v} lakh': '₹{v} लाख',
  'This order was not found.': 'ही ऑर्डर सापडली नाही.',
  'The portal did not take the order — the account is {en} short.':
    'पोर्टलने ऑर्डर घेतली नाही — खात्यात {en} कमी पडले आहेत.',
  'Deposit the money, then try again.': 'पैसे जमा करा, मग पुन्हा प्रयत्न करा.',
  'The portal did not take the order — the account is short of money.':
    'पोर्टलने ऑर्डर घेतली नाही — खात्यात पैसे कमी पडले आहेत.',
  "The portal did not take the order — the depot's tanker is bigger than {kl} KL.":
    'पोर्टलने ऑर्डर घेतली नाही — डेपोचा टँकर {kl} KL पेक्षा मोठा आहे.',
  'Increase the total and try again.': 'एकूण मात्रा वाढवा आणि पुन्हा प्रयत्न करा.',
  'The portal did not take the order. Nothing was ordered.':
    'पोर्टलने ऑर्डर घेतली नाही. काहीही ऑर्डर केले गेले नाही.',
  'The portal said: "{said}"': 'पोर्टलने सांगितले: "{said}"',
  'We could not tell whether the order went through — our team is checking the portal.':
    'ऑर्डर लागली की नाही ते आम्हाला समजले नाही — आमची टीम पोर्टल तपासत आहे.',
  'The portal did not open in time, so the order was not placed.':
    'पोर्टल वेळेत उघडले नाही, म्हणून ऑर्डर लावली नाही.',
  'Only an owner can place an order.': 'ऑर्डर फक्त मालकच लावू शकतो.',
  'This order can no longer be changed.': 'ही ऑर्डर आता बदलता येत नाही.',
  'That day can no longer be ordered. Pick another day.':
    'त्या दिवसासाठी आता ऑर्डर करता येत नाही. दुसरा दिवस निवडा.',
  'The portal does not offer this fuel for this pump.': 'पोर्टल या पंपासाठी हे इंधन देत नाही.',
  'One order cannot carry more than 100 KL.': 'एका ऑर्डरमध्ये 100 KL पेक्षा जास्त घेता येत नाही.',
  'The depot does not take a load this small. Increase it.':
    'डेपो इतका लहान लोड घेत नाही. प्रमाण वाढवा.',
  'That amount cannot be ordered: 1 to 100 KL.': 'एवढी रक्कम ऑर्डर करता येत नाही: 1 ते 100 KL.',
  'That answer was not understood.': 'ते उत्तर समजले नाही.',
  'It can no longer be stopped.': 'आता ते थांबवता येणार नाही.',
  'The order has gone to the portal; it can no longer be stopped.':
    'ऑर्डर पोर्टलवर गेली आहे; आता ती थांबवता येणार नाही.',
  'That button was not understood.': 'ते बटण समजले नाही.',
  'This order has already moved on.': 'ही ऑर्डर आधीच पुढे गेली आहे.',
  'The order has changed. Please check the card again.':
    'ऑर्डर बदलली आहे. कृपया कार्ड पुन्हा तपासा.',
  'First tell us: is this one more load?': 'आधी आम्हाला सांगा: हा आणखी एक लोड आहे का?',
  'The order is not complete or has changed. Please check the card.':
    'ऑर्डर पूर्ण नाही किंवा बदलली आहे. कृपया कार्ड तपासा.',
  'An order for this fuel is being placed now. Place this one after its answer.':
    'या इंधनाची ऑर्डर आता लावली जात आहे. ही ऑर्डर तिच्या उत्तरानंतर लावा.',
  'The last order’s answer is still coming. We will tell you here.':
    'मागच्या ऑर्डरचे उत्तर अजून येत आहे. आम्ही तुम्हाला इथे सांगू.',
  'The SDMS login is not working, so the order cannot be placed. Write "SDMS login".':
    'SDMS लॉगिन चालत नाही, त्यामुळे ऑर्डर लावता येत नाही. "SDMS login" लिहा.',
  'A new order for this day has appeared. Please check the card again.':
    'या दिवसासाठी नवीन ऑर्डर आली आहे. कृपया कार्ड पुन्हा तपासा.',
  'Placing orders through us is off right now. Please talk to our team.':
    'आमच्यामार्फत ऑर्डर लावणे सध्या बंद आहे. कृपया आमच्या टीमशी बोला.',
  'This order is too old. Start a new one.': 'ही ऑर्डर खूप जुनी आहे. नवीन सुरू करा.',
  'The order could not be placed just now. Please talk to our team.':
    'ऑर्डर आत्ता लावता आली नाही. कृपया आमच्या टीमशी बोला.',
  'This order is still open.': 'ही ऑर्डर अजून उघडी आहे.',
  'This order’s chat was not found.': 'या ऑर्डरचे चॅट सापडले नाही.',
  'New fuel order — choose in the card below and tap "Place order".':
    'नवीन इंधन ऑर्डर — खालील कार्डमध्ये निवडा आणि "ऑर्डर लावा" दाबा.',
  'The same order is ready again — check it once and tap "Place order".':
    'तीच ऑर्डर पुन्हा तयार आहे — एकदा तपासा आणि "ऑर्डर लावा" दाबा.',
  'The card could not be made just now. Please try again shortly.':
    'कार्ड आत्ता तयार करता आले नाही. कृपया थोड्या वेळाने पुन्हा प्रयत्न करा.',
  'Fuel order — pump {code} — please check:': 'इंधन ऑर्डर — पंप {code} — कृपया तपासा:',
  'It is placed only after the old order {no} is cancelled':
    'जुनी ऑर्डर {no} रद्द झाल्यानंतरच ही लावली जाईल',
  'order {no}': 'ऑर्डर {no}',
  "The portal's order list was last read at {at}; it is read again before placing":
    'पोर्टलची ऑर्डर यादी शेवटची {at} वाजता वाचली होती; ऑर्डर लावण्यापूर्वी ती पुन्हा वाचली जाते',
  'Please check the {en} once more': 'कृपया {en} पुन्हा एकदा तपासा',
  '{fuel}: {k} KL is more than the tanks hold in all ({k2} KL)':
    '{fuel}: {k} KL हे सर्व टाक्यांच्या एकूण क्षमतेपेक्षा ({k2} KL) जास्त आहे',
  '{fuel}: there will be room for about {k} KL that day (from the {asOf} load plan); the order is {k2} KL':
    '{fuel}: त्या दिवशी सुमारे {k} KL साठी जागा असेल ({asOf}च्या लोड प्लॅननुसार); ऑर्डर {k2} KL ची आहे',
  '{fuel}: {k} KL is well above the largest order of the last 2 months ({k2} KL)':
    '{fuel}: {k} KL हे गेल्या 2 महिन्यांतील सर्वात मोठ्या ऑर्डरपेक्षा ({k2} KL) खूप जास्त आहे',
  '{k} KL in all is under your usual tanker ({k2} KL) — the plant may refuse it':
    'एकूण {k} KL हे तुमच्या नेहमीच्या टँकरपेक्षा ({k2} KL) कमी आहे — प्लांट ते नाकारू शकतो',
  "Your tanker's chambers ({ch} KL) will not be filled whole — please check the quantities":
    'तुमच्या टँकरचे चेंबर ({ch} KL) पूर्ण भरले जाणार नाहीत — कृपया मात्रा तपासा',
  'The depot is closed on {day} — the load may leave on the next open day':
    'डेपो {day} रोजी बंद आहे — लोड पुढच्या उघड्या दिवशी निघू शकतो',
  'The portal has been failing since {at} — placing it may take longer':
    'पोर्टल {at} पासून नीट चालत नाही — ऑर्डर लावायला जास्त वेळ लागू शकतो',
  'At {at} IndianOil showed supply as blocked{said} — if it still is, the order will be refused':
    '{at} वाजता IndianOil ने पुरवठा बंद दाखवला{said} — तो अजून बंद असेल तर ऑर्डर नाकारली जाईल',
  'The portal said: "{text}"': 'पोर्टलने सांगितले: "{text}"',
  'A tanker had been assigned — {no} (seen on the portal just now).':
    'टँकर आधीच दिला गेला होता — {no} (आत्ताच पोर्टलवर दिसला).',
  'Tanker assigned — {no}.': 'टँकर दिला गेला — {no}.',
  'Tanker number: *{tt}*': 'टँकर नंबर: *{tt}*',
  'Delivery asked for: {dateWords}': 'मागितलेली डिलिव्हरी: {dateWords}',
  'Tanker assigned: {tt}': 'टँकर दिला गेला: {tt}',
  'It was tanker {oldTt} before.': 'आधी तो टँकर {oldTt} होता.',
  "This order is already on IndianOil's portal ({no}), so it was not placed again.":
    'ही ऑर्डर आधीच IndianOil च्या पोर्टलवर आहे ({no}), म्हणून ती पुन्हा लावली नाही.',
  "Your fuel order went through on IndianOil's portal — it is on the order list ({no}).":
    'तुमची इंधन ऑर्डर IndianOil च्या पोर्टलवर लागली आहे — ती ऑर्डर यादीत आहे ({no}).',
  "Your fuel order is placed on IndianOil's portal{n1}.":
    'तुमची इंधन ऑर्डर IndianOil च्या पोर्टलवर लावली आहे{n1}.',
  'available limit {v}': 'उपलब्ध मर्यादा {v}',
  'due {v}{n2}': 'देय {v}{n2}',
  'overdue {v}': 'मुदत उलटून गेली {v}',
  "The plant's smallest tanker is bigger than this order — {total} KL in all is too little.{n2} and order again.":
    'प्लांटचा सर्वात लहान टँकर या ऑर्डरपेक्षा मोठा आहे — एकूण {total} KL खूप कमी आहे.{n2} आणि पुन्हा ऑर्डर करा.',
  'Your fuel order was NOT placed{n1}. Nothing was ordered.':
    'तुमची इंधन ऑर्डर लावली गेली नाही{n1}. काहीही ऑर्डर केले नाही.',
  'Already on the portal: {n1}': 'आधीच पोर्टलवर आहे: {n1}',
  '{No} is cancelled on the portal.': '{No} पोर्टलवर रद्द झाली आहे.',
  'The portal did not cancel {no}.': 'पोर्टलने {no} रद्द केली नाही.',
  "Cancel was pressed for {no}, but the portal's answer could not be read. We will check the order list and tell you.":
    '{no} साठी रद्द करा दाबले होते, पण पोर्टलचे उत्तर वाचता आले नाही. आम्ही ऑर्डर यादी तपासून तुम्हाला सांगू.',
  '{No} was not cancelled — the portal could not be reached within 30 minutes.':
    '{No} रद्द झाली नाही — 30 मिनिटांत पोर्टलशी संपर्क होऊ शकला नाही.',
  "{No} is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    '{No} आता IndianOil च्या ऑर्डर यादीत नाही, त्यामुळे रद्द करण्यासारखे काहीही उरले नाही. आम्ही काहीही बदलले नाही.',
  '{No} was not cancelled — {en}. Nothing changed.':
    '{No} रद्द झाली नाही — {en}. काहीही बदलले नाही.',
  '{No} was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    '{No} रद्द झाली नाही — पोर्टलने ती रद्द करण्याचा पर्याय दिला नाही, किंवा आम्हाला निवडता येईल असे कारण दिले नाही. काहीही बदलले नाही.',
  ' — as checked at {seen}': ' — {seen} वाजता तपासल्याप्रमाणे',
  '{no} was NOT placed on the portal{n2} ({what})': '{no} पोर्टलवर लावली गेली नाही{n2} ({what})',
  '{no} was sent to the portal but its answer could not be read ({what}) — the order list is being checked; please do not place it again meanwhile':
    '{no} पोर्टलला पाठवली होती, पण त्याचे उत्तर वाचता आले नाही ({what}) — ऑर्डरची यादी तपासली जात आहे; तोपर्यंत कृपया ती पुन्हा लावू नका',
  '{no} is being placed on the portal now ({what}) — the answer comes here in a few minutes':
    '{no} आता पोर्टलवर लावली जात आहे ({what}) — उत्तर काही मिनिटांत इथे येईल',
  'shipment {ship}': 'शिपमेंट {ship}',
  '{no} is invoiced (invoice {n2}{n3}{n4}) ({what}){checked}':
    '{no} चे इन्व्हॉइस झाले आहे (इन्व्हॉइस {n2}{n3}{n4}) ({what}){checked}',
  '{no} is closed on the portal{status} — we did not cancel it ({what}){checked}':
    '{no} पोर्टलवर बंद झाली आहे{status} — आम्ही ती रद्द केली नाही ({what}){checked}',
  'The portal did not accept this order ({what}){n2}':
    'पोर्टलने ही ऑर्डर स्वीकारली नाही ({what}){n2}',
  '{no} is cancelled ({what})': '{no} रद्द झाली आहे ({what})',
  '{orderLabel} is not executed by IndianOil yet.':
    '{orderLabel} ची IndianOil कडून अजून अंमलबजावणी झालेली नाही.',
  '{orderLabel} — delivery is today, but no tanker was assigned by the 3 pm check.':
    '{orderLabel} — डिलिव्हरी आज आहे, पण दुपारी 3 च्या तपासणीपर्यंत कोणताही टँकर नेमला गेला नाही.',
  'Status on the portal: "{status}"': 'पोर्टलवरील स्थिती: "{status}"',
  '{orderLabel} was closed on the portal — we did not cancel it.':
    '{orderLabel} पोर्टलवर बंद झाली — आम्ही ती रद्द केली नाही.',
  'The tanker on {orderLabel} has changed.': '{orderLabel} वरील टँकर बदलला आहे.',
  'Tanker number now: {tt}{n2}': 'आताचा टँकर नंबर: {tt}{n2}',
  'Shipment: {ship}': 'शिपमेंट: {ship}',
  'More details are in for the tanker on {orderLabel}.':
    '{orderLabel} वरील टँकरची आणखी माहिती आली आहे.',
  'Note: the portal has two open orders for the same day and fuel — {orderLabel} and order {other}.':
    'टीप: पोर्टलवर त्याच दिवसाच्या आणि त्याच इंधनाच्या दोन ऑर्डर उघड्या आहेत — {orderLabel} आणि ऑर्डर {other}.',
  'Your fuel order is not placed yet — {en}.': 'तुमची इंधन ऑर्डर अजून लावली गेली नाही — {en}.',
  'We will keep trying until {n1} and tell you here. If it is urgent, you can place it on the portal yourself — then tell us here, so it is not placed twice.':
    'आम्ही {n1} पर्यंत प्रयत्न करत राहू आणि तुम्हाला इथे सांगू. तातडीचे असेल तर तुम्ही स्वतः पोर्टलवर ऑर्डर लावू शकता — मग आम्हाला इथे सांगा, म्हणजे ती दोनदा लावली जाणार नाही.',
  'The portal did not open just now{n1}.': 'पोर्टल आत्ता उघडले नाही{n1}.',
  'Checked the portal just now ({istClock}):': 'पोर्टल आत्ता तपासले ({istClock}):',
  Opening: 'सुरुवातीचा स्टॉक',
  'DSR book — figures of {label}': 'DSR बुक — {label} चे आकडे',
  Time: 'वेळ',
  'Floor clean': 'फरशी स्वच्छ',
  'Soap / tissue': 'साबण / टिश्यू',
  'Cleaned by': 'स्वच्छता करणारा',
  Signature: 'सही',
  'Toilet inspection sheet — {shortDate}': 'शौचालय निरीक्षण पत्रक — {shortDate}',
  Cleaned: 'स्वच्छ केले',
  Sign: 'सही',
  'Bathroom cleaning sheet — display on the door': 'स्नानगृह स्वच्छता पत्रक — दारावर लावा',
  'Outlet phone': 'पेट्रोल पंपाचा फोन',
  'Waiting for the DSR of {label}.': '{label} च्या DSR ची वाट पाहत आहोत.',
  'The DSR of {label} is being made again.': '{label} चा DSR पुन्हा तयार केला जात आहे.',
  'The DSR of {label} is being checked.': '{label} चा DSR तपासला जात आहे.',
  'The DSR of {label} has no figures yet.': '{label} च्या DSR मध्ये अजून आकडे नाहीत.',
  'Variation is outside the limit for {names} on {label}.':
    '{label} रोजी {names} साठी फरक मर्यादेबाहेर आहे.',
  'All products within the limit on {label}.': '{label} रोजी सर्व उत्पादने मर्यादेत आहेत.',
  'Register page of {label} received.': '{label} चे रजिस्टर पान मिळाले.',
  'Waiting for the register page photo of {label}.':
    '{label} च्या रजिस्टर पानाच्या फोटोची वाट पाहत आहोत.',
  'Your {en} expiry date is not filled in yet.':
    'तुमच्या {en} ची मुदत संपण्याची तारीख अजून भरलेली नाही.',
  'Your {en} expiry date could not be read.':
    'तुमच्या {en} ची मुदत संपण्याची तारीख वाचता आली नाही.',
  'Your {en} ran out on {expiresOn}. Renew it.':
    'तुमची {en} {expiresOn} रोजी संपली. तिचे नूतनीकरण करा.',
  'No mock drill has been filed yet.': 'अजून कोणतेही मॉक ड्रिल भरलेले नाही.',
  'The last mock drill is too old. A new one is due.':
    'शेवटचा मॉक ड्रिल खूप जुना झाला आहे. नवीन मॉक ड्रिल करणे बाकी आहे.',
  'Mock drill filed on {istDateKey}.': 'मॉक ड्रिल {istDateKey} रोजी भरले.',
  'The safety declaration of {label} is not filed yet.':
    '{label} चे सेफ्टी डिक्लेरेशन अजून भरलेले नाही.',
  'Safety declaration of {label} filed.': '{label} चे सेफ्टी डिक्लेरेशन भरले आहे.',
  'The safety declaration of {label} did not go through. MDG is looking at it.':
    '{label} चे सेफ्टी डिक्लेरेशन भरले गेले नाही. MDG ते पाहत आहे.',
  'MDG is checking this.': 'MDG हे तपासत आहे.',
  'This code works for {MINUTES} minutes.': 'हा कोड {MINUTES} मिनिटे चालतो.',
  'Do not share this code with anyone.': 'हा कोड कोणालाही सांगू नका.',
  'If you did not ask for a code, ignore this email. Your password stays as it is.':
    'तुम्ही कोड मागितला नसेल तर हा ई-मेल दुर्लक्षित करा. तुमचा पासवर्ड आहे तसाच राहील.',
  'Alright, I did not file a new one. {n1} now: {en}.':
    'ठीक आहे, मी नवीन भरले नाही. आता {n1}: {en}.',
  'Dispenser {label}': 'डिस्पेन्सर {label}',
  'Tank {no}': 'टाकी {no}',
  'Card machine {s}': 'कार्ड मशीन {s}',
  'Dispenser {en}': 'डिस्पेन्सर {en}',
  'We sent it on {en}': 'आम्ही ते {en} रोजी पाठवले',
  'Sent by you on {en}': 'तुम्ही {en} रोजी पाठवले',
  'Nozzles not working': 'नोझल चालत नाहीत',
  'Complaint ready: {en}': 'तक्रार तयार: {en}',
  'Complaint filed again{n1}.': 'तक्रार पुन्हा नोंदवली{n1}.',
  'Complaint filed{n1}.': 'तक्रार नोंदवली{n1}.',
  'Complaint filed{n1}': 'तक्रार नोंदवली{n1}',
  'This complaint is already filed{n1}{n2}.': 'ही तक्रार आधीच नोंदवली आहे{n1}{n2}.',
  'Now: {en}. I am following that one.': 'आता: {en}. मी तिचा पाठपुरावा करत आहे.',
  'The complaint could not be filed{n1}': 'तक्रार नोंदवता आली नाही{n1}',
  'Engineer {name}{n2} is on it.': 'इंजिनिअर {name}{n2} हे यावर काम करत आहेत.',
  'He is expected within {etaHours} hours.': 'तो {etaHours} तासांच्या आत येईल अशी अपेक्षा आहे.',
  'The engineer says "{en}" is fixed.': 'इंजिनिअर म्हणतात "{en}" दुरुस्त झाले आहे.',
  'A reminder: is "{en}" working now?': 'आठवण: "{en}" आता चालू आहे का?',
  'Complaint{n1} has not moved': 'तक्रार{n1} पुढे सरकलेली नाही',
  'Complaint closed ({en})': 'तक्रार बंद केली ({en})',
  'The vendor sent the complaint back{n1}': 'वेंडरने तक्रार परत पाठवली{n1}',
  'Card machine': 'कार्ड मशीन',
  Automation: 'ऑटोमेशन',
  'Other facility': 'इतर सुविधा',
  'Card (swipe) machine, paper roll, card money': 'कार्ड (स्वाइप) मशीन, पेपर रोल, कार्डचे पैसे',
  'Automation, BOS computer, tank probe (ATG), UPS, router':
    'ऑटोमेशन, BOS कॉम्प्युटर, टाकी प्रोब (ATG), UPS, राउटर',
  'Dispenser meter, nozzle, motor, display, hose': 'डिस्पेन्सर मीटर, नोझल, मोटर, डिस्प्ले, होज',
  'Tank, pipeline, high mast, hoarding, lights': 'टाकी, पाइपलाइन, हाय मास्ट, होर्डिंग, दिवे',
  'Card machine vendor': 'कार्ड मशीन वेंडर',
  'Automation vendor': 'ऑटोमेशन वेंडर',
  'Dispenser company engineer': 'डिस्पेन्सर कंपनीचा इंजिनिअर',
  'Card machine fault': 'कार्ड मशीनमध्ये बिघाड',
  'Paper roll': 'पेपर रोल',
  'Money, changes or help': 'पैसे, बदल किंवा मदत',
  'Fleet card (XTRAPOWER)': 'फ्लीट कार्ड (XTRAPOWER)',
  'Card machine not working': 'कार्ड मशीन चालत नाही',
  'Card machine charger problem': 'कार्ड मशीनच्या चार्जरची समस्या',
  'Card machine screen problem': 'कार्ड मशीनच्या स्क्रीनची समस्या',
  'Card machine buttons not working': 'कार्ड मशीनची बटणे चालत नाहीत',
  'Card machine broken': 'कार्ड मशीन तुटले आहे',
  'Card machine not getting network': 'कार्ड मशीनला नेटवर्क मिळत नाही',
  'Cards not being accepted': 'कार्ड स्वीकारले जात नाहीत',
  'Card machine slip not printing': 'कार्ड मशीनची स्लिप छापली जात नाही',
  'Card machine software problem': 'कार्ड मशीनच्या सॉफ्टवेअरची समस्या',
  'Card machine locked': 'कार्ड मशीन लॉक झाले आहे',
  'Paper roll stuck or print faint': 'पेपर रोल अडकला आहे किंवा प्रिंट फिकट येते',
  'Card machine charger or accessories lost': 'कार्ड मशीनचा चार्जर किंवा ॲक्सेसरीज हरवल्या',
  'Card machine broken or stolen': 'कार्ड मशीन तुटले आहे किंवा चोरीला गेले आहे',
  'Paper rolls needed': 'पेपर रोल हवे आहेत',
  'Card settlement problem': 'कार्ड सेटलमेंटची समस्या',
  'Card money received does not match': 'मिळालेले कार्डचे पैसे जुळत नाहीत',
  'A card sale is missing from the settlement': 'सेटलमेंटमध्ये एक कार्ड विक्री दिसत नाही',
  'Card money not received by the next day': 'कार्डचे पैसे दुसऱ्या दिवशीपर्यंत मिळाले नाहीत',
  'Change the bank account for card settlement': 'कार्ड सेटलमेंटसाठी बँक खाते बदला',
  'Change the registered mobile number': 'नोंदणीकृत मोबाइल नंबर बदला',
  'Change the registered email': 'नोंदणीकृत ईमेल बदला',
  'Change of ownership': 'मालकी बदल',
  'Training on the card machine': 'कार्ड मशीनचे प्रशिक्षण',
  'Help with the card machine': 'कार्ड मशीनसाठी मदत',
  'XTRAPOWER card activation problem': 'XTRAPOWER कार्ड सुरू करण्याची समस्या',
  'XTRAPOWER batch settlement problem': 'XTRAPOWER बॅच सेटलमेंटची समस्या',
  'XTRAPOWER transaction problem': 'XTRAPOWER व्यवहाराची समस्या',
  'Other XTRAPOWER problem': 'XTRAPOWER ची इतर समस्या',
  'Dispenser stuck in auto mode': 'डिस्पेन्सर ऑटो मोडमध्ये अडकले आहे',
  'FCC (automation main unit) not working': 'FCC (ऑटोमेशनचे मुख्य युनिट) चालत नाही',
  'UPS battery backup problem': 'UPS बॅटरी बॅकअपची समस्या',
  'Both UPS down': 'दोन्ही UPS बंद आहेत',
  'UPS keeps restarting': 'UPS वारंवार रीस्टार्ट होतो',
  'Price not updating on any dispenser': 'कोणत्याही डिस्पेन्सरवर किंमत अपडेट होत नाही',
  'Price on all dispensers differs from automation':
    'सर्व डिस्पेन्सरवरील किंमत ऑटोमेशनपेक्षा वेगळी आहे',
  'Dispenser not giving fuel in auto mode': 'डिस्पेन्सर ऑटो मोडमध्ये इंधन देत नाही',
  'Totaliser reading differs from automation': 'टोटलायझरचे रीडिंग ऑटोमेशनपेक्षा वेगळे आहे',
  'Price not updating on a dispenser': 'एका डिस्पेन्सरवर किंमत अपडेट होत नाही',
  'Dispenser price differs from automation': 'डिस्पेन्सरची किंमत ऑटोमेशनपेक्षा वेगळी आहे',
  'Probe not working on any tank': 'कोणत्याही टाकीवर प्रोब चालत नाही',
  'Wrong readings on all tanks': 'सर्व टाक्यांचे रीडिंग चुकीचे आहे',
  'Wrong tank reading': 'टाकीचे रीडिंग चुकीचे आहे',
  'Tank probe not working': 'टाकीचा प्रोब चालत नाही',
  'ATG works but readings do not reach the BOS computer':
    'ATG चालतो पण रीडिंग BOS कॉम्प्युटरपर्यंत पोहोचत नाहीत',
  'ATG console screen is blank': 'ATG कन्सोलची स्क्रीन रिकामी आहे',
  'ATG console not working': 'ATG कन्सोल चालत नाही',
  'Automation software not opening': 'ऑटोमेशन सॉफ्टवेअर उघडत नाही',
  'BOS computer not working': 'BOS संगणक चालत नाही',
  'FCC communication failure alarm in BOS': 'BOS मध्ये FCC कम्युनिकेशन फेल्युअर अलार्म',
  'FCC keeps rebooting': 'FCC वारंवार रीबूट होतो',
  'Monitor not working': 'मॉनिटर चालत नाही',
  'Cannot mark testing in automation': 'ऑटोमेशनमध्ये टेस्टिंग नोंदवता येत नाही',
  'Internet dongle not working': 'इंटरनेट डोंगल चालत नाही',
  'Router not working': 'राउटर चालत नाही',
  'Totaliser readings on all dispensers differ from automation':
    'सर्व डिस्पेन्सरचे टोटलायझर रीडिंग ऑटोमेशनपेक्षा वेगळे आहे',
  'Dispenser RFID tag reader with display not connecting':
    'डिस्प्लेसह डिस्पेन्सर RFID टॅग रीडर कनेक्ट होत नाही',
  'Tanker delivery recorded wrongly': 'टँकर डिलिव्हरीची नोंद चुकीची झाली आहे',
  'Invoice not available for the TT receipt entry': 'TT पावतीच्या नोंदीसाठी इन्व्हॉइस उपलब्ध नाही',
  'Hand-held tag reader not working': 'हँड-हेल्ड टॅग रीडर चालत नाही',
  'Nozzle tag reader not working': 'नोझल टॅग रीडर चालत नाही',
  'Wrong date or time in BOS/FCC': 'BOS/FCC मध्ये तारीख किंवा वेळ चुकीची आहे',
  'Wrong master data in automation': 'ऑटोमेशनमध्ये मास्टर डेटा चुकीचा आहे',
  'Dispenser totaliser mismatch': 'डिस्पेन्सर टोटलायझर जुळत नाही',
  'New tank not connected to automation': 'नवीन टाकी ऑटोमेशनला जोडलेली नाही',
  'Payment or loyalty not working from automation data':
    'ऑटोमेशन डेटावरून पेमेंट किंवा लॉयल्टी चालत नाही',
  'Keyboard not working': 'कीबोर्ड चालत नाही',
  'Mouse not working': 'माउस चालत नाही',
  "Data not reaching IndianOil's server": 'डेटा IndianOil च्या सर्व्हरपर्यंत पोहोचत नाही',
  'Thermal printer print not visible': 'थर्मल प्रिंटरची प्रिंट दिसत नाही',
  'Printer display not working': 'प्रिंटरचा डिस्प्ले चालत नाही',
  'Printer keypad not working': 'प्रिंटरचा कीपॅड चालत नाही',
  'Printer paper jammed': 'प्रिंटरमध्ये कागद अडकला आहे',
  'Printer keeps restarting': 'प्रिंटर वारंवार रीस्टार्ट होतो',
  'Thermal printer not working': 'थर्मल प्रिंटर चालत नाही',
  'One UPS down': 'एक UPS बंद आहे',
  'All dispensers stuck in auto mode': 'सर्व डिस्पेन्सर ऑटो मोडमध्ये अडकले आहेत',
  Meter: 'मीटर',
  'Pump and motor': 'पंप आणि मोटर',
  'Reading and display': 'रीडिंग आणि डिस्प्ले',
  'Nozzle, hose, printer': 'नोझल, होज, प्रिंटर',
  Vigilance: 'व्हिजिलन्स',
  'Excess delivery': 'जास्त डिलिव्हरी',
  'Short delivery': 'कमी डिलिव्हरी',
  'Slow delivery': 'संथ डिलिव्हरी',
  'Meter variation': 'मीटर फरक',
  'Leak from the meter dome seal': 'मीटर डोमच्या सीलमधून गळती',
  'Leak at the meter inlet': 'मीटरच्या इनलेटवर गळती',
  'Re-calibration needed': 'पुन्हा कॅलिब्रेशन हवे आहे',
  'Meter O-ring swollen': 'मीटरची O-रिंग फुगली आहे',
  'Other meter problem': 'मीटरची इतर समस्या',
  'Pump not drawing fuel': 'पंप इंधन खेचत नाही',
  'Inlet filter clogged': 'इनलेट फिल्टर चोक झाला',
  'Pump rotor jammed': 'पंप रोटर जाम झाला',
  'Pump bush worn out': 'पंप बुश झिजली',
  'Carbon blades worn out': 'कार्बन ब्लेड्स झिजले',
  'Strange noise from the pump': 'पंपातून विचित्र आवाज',
  'Leak from the filter cover': 'फिल्टर कव्हरमधून गळती',
  'Micro switch problem': 'मायक्रो स्विचची समस्या',
  'Toggle switch problem': 'टॉगल स्विचची समस्या',
  '2T dosing pump problem': '2T डोझिंग पंपची समस्या',
  'Fuel overflowing through the vent': 'व्हेंटमधून इंधन ओव्हरफ्लो होत आहे',
  'Water entered the motor': 'मोटरमध्ये पाणी गेले',
  'Motor burnt': 'मोटर जळाली',
  'Motor overheating': 'मोटर जास्त गरम होत आहे',
  'Relay failure': 'रिले बिघडले',
  'MCB problem or tripping': 'MCB ची समस्या किंवा ट्रिप होणे',
  'Other pump unit problem': 'पंप युनिटची इतर समस्या',
  'Decimal point jumping on the display': 'डिस्प्लेवर दशांश बिंदू उडत आहे',
  'Register display not working': 'रजिस्टर डिस्प्ले चालत नाही',
  'Register card failure': 'रजिस्टर कार्ड बिघडले',
  'Totaliser not working': 'टोटलायझर चालत नाही',
  'Short circuit': 'शॉर्ट सर्किट',
  'Motherboard failure': 'मदरबोर्ड बिघडले',
  'Other register problem': 'रजिस्टरची इतर समस्या',
  'Nozzle trigger hard to press': 'नोझल ट्रिगर दाबायला कठीण आहे',
  'Auto nozzle problem': 'ऑटो नोझलची समस्या',
  'Nozzle or spout leaking': 'नोझल किंवा स्पाउटमधून गळती',
  'Spout damaged': 'स्पाउट खराब झाला',
  'Auto cut-off not working': 'ऑटो कट-ऑफ चालत नाही',
  'Breakaway coupling problem': 'ब्रेकअवे कपलिंगची समस्या',
  'Hose pipe damaged': 'होज पाइप खराब झाला',
  'Other nozzle or hose problem': 'नोझल किंवा होजची इतर समस्या',
  'Dispenser printer not working': 'डिस्पेन्सर प्रिंटर चालत नाही',
  'Print button not working': 'प्रिंट बटण चालत नाही',
  'Dispenser printer paper jammed': 'डिस्पेन्सर प्रिंटरचा कागद अडकला',
  'Print not visible on paper': 'कागदावर प्रिंट दिसत नाही',
  'Printout incomplete or wrong': 'प्रिंटआउट अपूर्ण किंवा चुकीचा आहे',
  'Pump inspection by vigilance or QRC': 'व्हिजिलन्स किंवा QRC कडून पंपाचे निरीक्षण',
  'Civil or electrical work for automation': 'ऑटोमेशनसाठी सिव्हिल किंवा इलेक्ट्रिकल काम',
  'Dispenser electrical or pipeline': 'डिस्पेन्सरचे इलेक्ट्रिकल किंवा पाइपलाइन',
  'High mast': 'हाय मास्ट',
  Hoarding: 'होर्डिंग',
  'Monolith or unipole': 'मोनोलिथ किंवा युनिपोल',
  Pipeline: 'पाइपलाइन',
  'Storage tank': 'स्टोरेज टाकी',
  'CNG maintenance work': 'CNG देखभालीचे काम',
  'Dispenser electrical fault': 'डिस्पेन्सरमध्ये इलेक्ट्रिकल बिघाड',
  'Dispenser pipeline fault': 'डिस्पेन्सरच्या पाइपलाइनमध्ये बिघाड',
  'Other dispenser problem': 'डिस्पेन्सरची इतर समस्या',
  'High mast panel damaged': 'हाय मास्ट पॅनल खराब झाले',
  'Other high mast problem': 'हाय मास्टची इतर समस्या',
  'Hoarding structure damaged': 'होर्डिंगचा सांगाडा खराब झाला',
  'Hoarding lights faulty': 'होर्डिंगचे दिवे बिघडले आहेत',
  'Other hoarding problem': 'होर्डिंगची इतर समस्या',
  'Monolith lights not working': 'मोनोलिथचे दिवे चालत नाहीत',
  'Monolith vinyl faded': 'मोनोलिथचे विनाइल फिके झाले',
  'Monolith panels damaged': 'मोनोलिथचे पॅनल खराब झाले',
  'Monolith granite pedestal damaged': 'मोनोलिथचा ग्रॅनाइट चौथरा खराब झाला',
  'Other monolith problem': 'मोनोलिथची इतर समस्या',
  'Product pipeline leaking': 'प्रॉडक्ट पाइपलाइनमधून गळती होत आहे',
  'Pipeline not drawing fuel': 'पाइपलाइन इंधन ओढत नाही',
  'Check valve faulty': 'चेक व्हॉल्व्ह बिघडला आहे',
  'Other pipeline problem': 'पाइपलाइनची इतर समस्या',
  'Water entering the tank': 'टाकीत पाणी येत आहे',
  'Camlock coupling missing': 'कॅमलॉक कपलिंग नाही',
  'Camlock coupling leaking': 'कॅमलॉक कपलिंगमधून गळती',
  'Earthing or bonding faulty': 'अर्थिंग किंवा बाँडिंग बिघडले आहे',
  'Vent pipe choked': 'व्हेंट पाइप चोक झाला',
  'Manhole chambers damaged': 'मॅनहोल चेंबर्स खराब झाले',
  'Other tank problem': 'टाकीची इतर समस्या',
  'Another fuel': 'दुसरे इंधन',
  'Complaint filed': 'तक्रार नोंदवली',
  'Engineer assigned': 'इंजिनिअर नेमला',
  'Engineer says fixed': 'इंजिनिअर म्हणतात दुरुस्त झाले',
  'I am asking a few things': 'मी काही गोष्टी विचारत आहे',
  'Waiting for your yes': 'तुमच्या "हो" ची वाट पाहत आहोत',
  'Filing the complaint': 'तक्रार नोंदवत आहोत',
  'Filed, waiting for an engineer': 'दाखल केले, इंजिनिअरची वाट पाहत आहे',
  'IndianOil approved it, waiting for an engineer':
    'IndianOil ने मंजूर केले, इंजिनिअरची वाट पाहत आहे',
  'Engineer says it is fixed': 'इंजिनिअर म्हणतो की दुरुस्त झाले आहे',
  'Sending your answer': 'तुमचे उत्तर पाठवत आहोत',
  'Re-opened, the engineer will come again': 'पुन्हा उघडले, इंजिनिअर पुन्हा येईल',
  'Sent back by the vendor, our team is looking': 'व्हेंडरने परत पाठवले, आमची टीम पाहत आहे',
  'Closed by the system': 'सिस्टीमने बंद केले',
  'You left it': 'तुम्ही हे सोडून दिले',
  'Your yes ran out, not filed': 'तुमचा होकार कालबाह्य झाला, दाखल केले नाही',
  'Could not be filed, our team is looking': 'दाखल करता आले नाही, आमची टीम पाहत आहे',
  'Checking whether it was filed': 'दाखल झाले का ते तपासत आहोत',
  'Already filed': 'आधीच दाखल केले आहे',
  'Checking where it stands': 'सध्याची स्थिती तपासत आहोत',
  'Dispensers and automation': 'डिस्पेन्सर आणि ऑटोमेशन',
  'Tanks, probes and ATG': 'टाक्या, प्रोब आणि ATG',
  'Computer, UPS, internet, printer': 'कॉम्प्युटर, UPS, इंटरनेट, प्रिंटर',
  'Wrong data or readings': 'चुकीचा डेटा किंवा रीडिंग',
  'The engineer says {n1} ({en}){n3} is fixed, and you have not confirmed it yet. Is it still not working?':
    'इंजिनिअर म्हणतो की {n1} ({en}){n3} दुरुस्त झाले आहे, आणि तुम्ही अजून पुष्टी केलेली नाही. ते अजूनही चालत नाही का?',
  'Complaint{num} ({en}) has not moved for {days} days. IndianOil still shows it as: {en2}.':
    'तक्रार{num} ({en}) {days} दिवस पुढे सरकलेली नाही. IndianOil अजूनही ती अशी दाखवते: {en2}.',
  'Attach a photo of a cancelled cheque': 'रद्द केलेल्या चेकचा फोटो जोडा',
  'Attach a screenshot or photo of the missing transaction':
    'न दिसणाऱ्या व्यवहाराचा स्क्रीनशॉट किंवा फोटो जोडा',
  ' {eta} hours promised.': ' {eta} तासांचे आश्वासन दिले आहे.',
  'Engineer {name} is on it.{en}': 'इंजिनिअर {name} हे काम पाहत आहेत.{en}',
  'Already filed, number {number}': 'आधीच दाखल केले आहे, क्रमांक {number}',
  'Good news: the fee for Kavach Shuruaat has been removed, and you can use our services. It is a special sale for a limited time, so ask your questions here as you like. There is nothing to pay.':
    'खुशखबर: Kavach Shuruaat ची फी काढून टाकली आहे आणि तुम्ही आमच्या सेवा वापरू शकता. ही मर्यादित काळासाठीची खास सेल आहे, त्यामुळे तुमचे प्रश्न इथे हवे तसे विचारा. काहीही भरायचे नाही.',
  'Payment received, thank you. Your Kavach Shuruaat plan is active until {day}. Ask your first question now.':
    'पेमेंट मिळाले, धन्यवाद. तुमचा Kavach Shuruaat प्लॅन {day} पर्यंत सुरू आहे. आता तुमचा पहिला प्रश्न विचारा.',
  'We have the density for tanker {truck}.': 'टँकर {truck} साठी आमच्याकडे घनता आहे.',
  'We have the density for the new tanker.': 'नवीन टँकरसाठी आमच्याकडे घनता आहे.',
  '{n1} hours from now (starts in {START_IN_MINUTES} minutes)':
    'आतापासून {n1} तासांनी ({START_IN_MINUTES} मिनिटांत सुरू होते)',
  'An Aadhaar number has 12 digits. Please type the whole number again.':
    'आधार क्रमांकात 12 अंक असतात. कृपया पूर्ण क्रमांक पुन्हा लिहा.',
  'Type a 10-digit mobile number, e.g. 9876543210.': '10 अंकी मोबाइल नंबर लिहा, उदा. 9876543210.',
  'Type the date of birth like 15/08/1990, or pick it above.':
    'जन्मतारीख 15/08/1990 अशी लिहा, किंवा वर निवडा.',
  'Type the full e-mail, e.g. name@gmail.com.': 'पूर्ण ई-मेल लिहा, उदा. name@gmail.com.',
  'The person present during the work must be 18 or older. Please type the right date of birth.':
    'कामाच्या वेळी हजर असणारी व्यक्ती 18 वर्षांची किंवा त्यापेक्षा मोठी असली पाहिजे. कृपया बरोबर जन्मतारीख लिहा.',
  'That photo did not work ({n1}). Please send it again.':
    'तो फोटो चालला नाही ({n1}). कृपया पुन्हा पाठवा.',
  'Check the permit details': 'परमिटचा तपशील तपासा',
  'Permit {number} issued': 'परमिट {number} जारी केले',
  "Send the engineer's company vendor code (a 10-digit number — the engineer has it).":
    'इंजिनिअरच्या कंपनीचा व्हेंडर कोड पाठवा (10 अंकी नंबर — तो इंजिनिअरकडे असतो).',
  'SDMS has no company with that code. Ask the engineer again and send it.':
    'SDMS वर त्या कोडची कोणतीही कंपनी नाही. इंजिनिअरला पुन्हा विचारा आणि तो पाठवा.',
  'What will the engineer do? In your own words — e.g. "repair dispenser 2".':
    'इंजिनिअर काय काम करेल? तुमच्या शब्दांत लिहा — उदा. "डिस्पेन्सर 2 दुरुस्त करा".',
  'Which of these is the work?': 'यापैकी कोणते काम आहे?',
  'Which complaint is this work for?': 'हे काम कोणत्या तक्रारीसाठी आहे?',
  'Which engineer has come?': 'कोणता इंजिनिअर आला आहे?',
  'Who from the pump will be present during the work?':
    'कामाच्या वेळी पेट्रोल पंपाकडून कोण हजर असेल?',
  'Is there a work order number? Type it, or tap "None".':
    'वर्क ऑर्डर नंबर आहे का? तो लिहा, किंवा "नाही" दाबा.',
  "We make the engineer's letter of authorization and submit it — you don't sign anything. Which letterhead should it be on? (you choose once)":
    'इंजिनिअरचे अधिकारपत्र आम्ही तयार करून सादर करतो — तुम्हाला काहीही सही करायची नाही. ते कोणत्या लेटरहेडवर हवे? (तुम्ही एकदाच निवडा)',
  'Send a straight, clear photo of one blank sheet of your letterhead (the whole page).':
    'तुमच्या लेटरहेडच्या एका कोऱ्या कागदाचा सरळ, स्पष्ट फोटो पाठवा (पूर्ण पान).',
  'Type the full name of the person who will be present.':
    'हजर राहणाऱ्या व्यक्तीचे पूर्ण नाव लिहा.',
  'Their mobile number?': 'त्यांचा मोबाइल नंबर?',
  'Their date of birth?': 'त्यांची जन्मतारीख?',
  'Male or female?': 'पुरुष की स्त्री?',
  'Their e-mail?': 'त्यांचा ई-मेल?',
  'Their Aadhaar number (12 digits). It is only used to add them on SDMS.':
    'त्यांचा आधार क्रमांक (12 अंक). तो फक्त त्यांना SDMS वर जोडण्यासाठी वापरला जातो.',
  "Is the engineer's work finished?": 'इंजिनिअरचे काम पूर्ण झाले का?',
  'Send a photo of your letterhead once and every letter is made on it.':
    'तुमच्या लेटरहेडचा फोटो एकदा पाठवा आणि प्रत्येक पत्र त्यावर तयार केले जाईल.',
  "{name}'s SDMS validity ended on {till}.": '{name} यांची SDMS वैधता {till} रोजी संपली.',
  'Show more names': 'आणखी नावे दाखवा',
  "Something else — I'll type it": 'दुसरे काहीतरी — मी लिहीन',
  'Not for a complaint': 'तक्रारीसाठी नाही',
  '{name} — extend by 1 year': '{name} — 1 वर्षाने वाढवा',
  'Someone else will be there': 'दुसरे कोणीतरी हजर असेल',
  Male: 'पुरुष',
  Female: 'स्त्री',
  "MDG's letterhead (with the pump's name and code)":
    'MDG चे लेटरहेड (पेट्रोल पंपाचे नाव आणि कोडसह)',
  "I'll send a photo of a blank letterhead sheet": 'मी कोऱ्या लेटरहेड कागदाचा फोटो पाठवतो',
  'Yes, work is done': 'हो, काम झाले आहे',
  'Needs more time': 'आणखी वेळ हवा',
  Company: 'कंपनी',
  Engineer: 'इंजिनिअर',
  Work: 'काम',
  'From the pump': 'पेट्रोल पंपाकडून',
  'Work order': 'वर्क ऑर्डर',
  'A few things are needed for the permit.': 'परमिटसाठी काही गोष्टी हव्या आहेत.',
  'Looking up the company and its engineers on SDMS — a minute or two.':
    'SDMS वर कंपनी आणि तिचे इंजिनिअर शोधत आहोत — एक-दोन मिनिटे लागतील.',
  'If all is right, tap "Issue permit".': 'सर्व बरोबर असेल तर "परमिट जारी करा" दाबा.',
  'Issuing the permit on SDMS…': 'SDMS वर परमिट जारी करत आहोत…',
  'Permit {n} is issued — valid till {till}. The PDF is below; show it to the engineer.':
    'परमिट {n} जारी केले आहे — {till} पर्यंत वैध. PDF खाली आहे; ती इंजिनिअरला दाखवा.',
  'This was a test: the form was filled and checked, but not submitted on SDMS.':
    'ही फक्त चाचणी होती: फॉर्म भरला आणि तपासला, पण SDMS वर सबमिट केला नाही.',
  'The permit could not be issued. We are looking into it and will tell you.':
    'परमिट जारी करता आले नाही. आम्ही ते पाहत आहोत आणि तुम्हाला कळवू.',
  "The permit was sent but SDMS's answer was lost. The team will check — it will not be sent twice.":
    'परमिट पाठवले होते, पण SDMS चे उत्तर हरवले. टीम तपासेल — ते दोनदा पाठवले जाणार नाही.',
  'Closing the permit on SDMS…': 'SDMS वर परमिट बंद करत आहोत…',
  'Permit {n} is closed.': 'परमिट {n} बंद केले आहे.',
  'Okay, no permit was issued.': 'ठीक आहे, कोणतेही परमिट जारी केले नाही.',
  'The permit could not be issued within 30 minutes of your yes. Ask again if you still need it.':
    'तुमच्या "हो" नंतर 30 मिनिटांच्या आत परमिट जारी करता आले नाही. अजूनही हवे असेल तर पुन्हा विचारा.',
  "Permit {n}'s time is over. Tell us when the work is done and we'll close it.":
    'परमिट {n} ची वेळ संपली आहे. काम झाले की आम्हाला सांगा, आम्ही ते बंद करू.',
  'The permit could not be closed on SDMS. We are looking into it — you can tap "Yes, work is done" again.':
    'SDMS वर परमिट बंद करता आले नाही. आम्ही ते पाहत आहोत — तुम्ही पुन्हा "हो, काम झाले" दाबू शकता.',
  "SDMS did not give the company's details. We are looking into it — if it is urgent, issue the permit on SDMS yourself.":
    'SDMS ने कंपनीचा तपशील दिला नाही. आम्ही ते पाहत आहोत — तातडीचे असेल तर SDMS वर स्वतः परमिट जारी करा.',
  'No engineer of this company is valid on SDMS right now. The company must add its engineer on SDMS — we have been told too.':
    'या कंपनीचा कोणताही इंजिनिअर सध्या SDMS वर वैध नाही. कंपनीने तिच्या इंजिनिअरला SDMS वर जोडले पाहिजे — आम्हालाही तसे सांगितले आहे.',
  'Happy Independence Day': 'स्वातंत्र्य दिनाच्या शुभेच्छा',
  'Happy Republic Day': 'प्रजासत्ताक दिनाच्या शुभेच्छा',
  'Happy Diwali': 'दिवाळीच्या शुभेच्छा',
  'Happy Holi': 'होळीच्या शुभेच्छा',
  'Happy New Year': 'नवीन वर्षाच्या शुभेच्छा',
  "Copy yesterday's figures into the DSR book before 10 am. Send a photo of the full page.":
    'काल��्या आकड्यांची DSR रजिस्टरमध्ये नोंद सकाळी 10 वाजण्यापूर्वी करा. पूर्ण पानाचा फोटो पाठवा.',
  'We read this from the density register page you send each morning. Nothing more to send.':
    'तुम्ही रोज सकाळी पाठवत असलेल्या घनता रजिस्टरच्या पानावरून आम्ही हे वाचतो. आणखी काही पाठवायचे नाही.',
  "Write the morning stock on the board. The photo must show the whole board and today's date.":
    'सकाळचा स्टॉक बोर्डवर लिहा. फोटोमध्ये पूर्ण बोर्ड आणि आजची तारीख दिसली पाहिजे.',
  'Print the sheet, fill every time slot, sign it. Send a photo showing all rows and the signature.':
    'शीट प्रिंट करा, प्रत्येक वेळेचा रकाना भरा आणि सही करा. सर्व ओळी आणि सही दिसेल असा फोटो पाठवा.',
  'Print the sheet, put it on the bathroom door and fill it. Send a photo with the door in view.':
    'शीट प्रिंट करा, ती स्वच्छतागृहाच्या दारावर लावा आणि भरा. दार दिसेल असा फोटो पाठवा.',
  'The PESO licence number must be displayed where customers can see it. Photo must show the number clearly.':
    'PESO परवाना क्रमांक ग्राहकांना दिसेल अशा ठिकाणी लावला पाहिजे. फोटोमध्ये क्रमांक स्पष्ट दिसला पाहिजे.',
  'Print the emergency numbers poster and put it up outside. Send a photo of it on the wall.':
    'आणीबाणी क्रमांकांचे पोस्टर प्रिंट करून बाहेर लावा. भिंतीवर लावलेल्या पोस्टरचा फोटो पाठवा.',
  'Open the box and photograph everything inside. Medicines must be in date.':
    'बॉक्स उघडा आणि आतील सर्व वस्तूंचा फोटो काढा. औषधे मुदतीत असली पाहिजेत.',
  'The complaint book must be at the counter. Photo shows the book open at the first page with the outlet name.':
    'तक्रार पुस्तक काउंटरवर असले पाहिजे. फोटोमध्ये पुस्तक पहिल्या पानावर उघडलेले आणि पेट्रोल पंपाचे नाव दिसले पाहिजे.',
  "We read this from the day's DSR. Every product must be within the permitted variation.":
    'आम्ही हे दिवसाच्या DSR मधून घेतो. प्रत्येक उत्पादन परवानगी असलेल्या फरकाच्या आत असले पाहिजे.',
  'We read the expiry date from your pump papers. Keep it renewed and the date filled in.':
    'आम्ही मुदत संपण्याची तारीख तुमच्या पेट्रोल पंपाच्या कागदपत्रांवरून वाचतो. ते नूतनीकरण करून ठेवा आणि तारीख भरलेली ठेवा.',
  'We read the valid-till date from your pump papers. Keep it renewed and the date filled in.':
    'आम्ही वैधतेची शेवटची तारीख तुमच्या पेट्रोल पंपाच्या कागदपत्रांवरून वाचतो. ते नूतनीकरण करून ठेवा आणि तारीख भरलेली ठेवा.',
  'Upload the TDS certificate on the IOCL portal. Send the portal page that shows it was uploaded.':
    'TDS प्रमाणपत्र IOCL पोर्टलवर अपलोड करा. ते अपलोड झाल्याचे दाखवणारे पोर्टलचे पान पाठवा.',
  'When you file a subsidy or claim in SDMS, send the page showing it was filed.':
    'SDMS मध्ये सबसिडी किंवा क्लेम दाखल केल्यावर, तो दाखल झाल्याचे दाखवणारे पान पाठवा.',
  'Send a photo of the service slip or the compressor with the service sticker. The date must be readable.':
    'सर्व्हिस स्लिपचा किंवा सर्व्हिस स्टिकर असलेल्या कंप्रेसरचा फोटो पाठवा. तारीख वाचता आली पाहिजे.',
  'Open the tank chamber lid and photograph the inside. It must be clean and dry.':
    'टाकीच्या चेंबरचे झाकण उघडा आणि आतील भागाचा फोटो काढा. तो स्वच्छ आणि कोरडा असला पाहिजे.',
  'Photograph the water cooler and the floor around it after cleaning.':
    'स्वच्छता केल्यानंतर वॉटर कूलरचा आणि त्याच्या भोवतीच्या फरशीचा फोटो काढा.',
  'Photograph the solar panels after cleaning. No dust or bird droppings on them.':
    'स्वच्छता केल्यानंतर सोलर पॅनेलचा फोटो काढा. त्यावर धूळ किंवा पक्ष्यांची विष्ठा नसावी.',
  'Arrange the Servo oils neatly on the island. Photo shows the whole display.':
    'Servo ऑइल आयलंडवर व्यवस्थित मांडा. फोटोमध्ये पूर्ण डिस्प्ले दिसला पाहिजे.',
  'When a machine, dispenser or pipeline has a problem, send a photo of the complaint you registered.':
    'मशीन, डिस्पेन्सर किंवा पाइपलाइनमध्ये समस्या आल्यास, तुम्ही नोंदवलेल्या तक्रारीचा फोटो पाठवा.',
  'After taking a product sample, send a photo of the sample box stored in its place.':
    'उत्पादनाचा नमुना घेतल्यानंतर, तो नमुना बॉक्स त्याच्या जागी ठेवल्याचा फोटो पाठवा.',
  'After each tanker is emptied, send a photo of the decantation papers, signed.':
    'प्रत्येक टँकर रिकामा झाल्यानंतर, सही केलेल्या डिकँटेशन कागदपत्रांचा फोटो पाठवा.',
  'We read this from the mock drill MDG filed for you. Nothing to send.':
    'MDG ने तुमच्यासाठी भरलेल्या मॉक ड्रिलवरून आम्ही हे वाचतो. काही पाठवायचे नाही.',
  'We read this from the safety declaration MDG files each day. Nothing to send.':
    'आम्ही हे MDG रोज भरत असलेल्या सेफ्टी डिक्लेरेशनमधून घेतो. पाठवण्यासारखे काहीही नाही.',
  'Fill the minimum wages declaration in SDMS. Send the page showing it was submitted.':
    'SDMS मध्ये किमान वेतन डिक्लेरेशन भरा. ते सबमिट झाल्याचे दाखवणारे पेज पाठवा.',
  'Fill the cleanliness declaration in SDMS. Send the page showing it was submitted.':
    'SDMS मध्ये स्वच्छता डिक्लेरेशन भरा. ते सबमिट झाल्याचे दाखवणारे पेज पाठवा.',
  'Fill the staff evaluation in SDMS. Send the page showing it was submitted.':
    'SDMS मध्ये कर्मचारी मूल्यमापन भरा. ते सादर केल्याचे दाखवणारे पान पाठवा.',
  'Keep the PESO approved map at the outlet. Send a photo of the map; it must match the layout.':
    'PESO ने मंजूर केलेला नकाशा पेट्रोल पंपावर ठेवा. नकाशाचा फोटो पाठवा; तो प्रत्यक्ष लेआउटशी जुळला पाहिजे.',
  'Send a photo or PDF of the current road NOC. The validity date must be readable.':
    'सध्याच्या रोड NOC चा फोटो किंवा PDF पाठवा. वैधतेची तारीख वाचता आली पाहिजे.',
  'Send a photo or PDF of the calibration certificate for the hydrometer and thermometer.':
    'हायड्रोमीटर आणि थर्मामीटरच्या कॅलिब्रेशन प्रमाणपत्राचा फोटो किंवा PDF पाठवा.',
  'Send a photo or PDF of the current insurance paper. The end date must be readable.':
    'सध्याच्या विमा कागदाचा फोटो किंवा PDF पाठवा. शेवटची तारीख वाचता आली पाहिजे.',
  'Keep the MDG copy at the outlet. Photo shows the copy on the counter or file.':
    'MDG ची प्रत पेट्रोल पंपावर ठेवा. फोटोमध्ये ती प्रत काउंटरवर किंवा फाइलमध्ये दिसली पाहिजे.',
  'Every earthing pit has a painted number. Send a photo of each pit with its number.':
    'प्रत्येक अर्थिंग पिटवर रंगवलेला क्रमांक असतो. प्रत्येक पिटचा त्याच्या क्रमांकासह फोटो पाठवा.',
  'Every staff member wears an ID card. Send a group photo with the cards visible.':
    'प्रत्येक कर्मचारी ओळखपत्र घालतो. कार्ड दिसतील असा ग्रुप फोटो पाठवा.',
  'Keep a recent photo of every staff member on file. Send a photo of the file page.':
    'प्रत्येक कर्मचाऱ्याचा अलीकडचा फोटो फाइलमध्ये ठेवा. फाइलच्या पानाचा फोटो पाठवा.',
  'File the yearly DAR in SDMS. Send the page showing it was submitted.':
    'SDMS मध्ये वार्षिक DAR भरा. ते सादर केल्याचे दाखवणारे पान पाठवा.',
  'Display a copy of the trade licence. Photo shows the copy on the wall, readable.':
    'ट्रेड लायसन्सची प्रत लावा. फोटोमध्ये ती प्रत भिंतीवर वाचता येईल अशी दिसली पाहिजे.',
  'Display a copy of the GST certificate. Photo shows the copy on the wall, readable.':
    'GST प्रमाणपत्राची प्रत लावा. फोटोमध्ये भिंतीवरील प्रत वाचता येईल अशी दिसली पाहिजे.',
  'Display a copy of the weights and measures certificate. Photo shows it on the wall, readable.':
    'वजन आणि मापे प्रमाणपत्राची प्रत लावा. फोटोमध्ये ती भिंतीवर वाचता येईल अशी दिसली पाहिजे.',
  'Before any repair or digging work, make the work permit in SDMS and send the permit page.':
    'कोणतेही दुरुस्तीचे किंवा खोदकामाचे काम सुरू करण्यापूर्वी SDMS मध्ये वर्क परमिट तयार करा आणि परमिटचे पेज पाठवा.',
  'Lay out the 5-litre measure, filter paper and density kit. One photo with all of it.':
    '5 लिटरचे माप, फिल्टर पेपर आणि घनता किट मांडा. त्या सर्वांचा एक फोटो.',
  'Safety posters (no smoking, switch off engine, no mobile) are up. Photo shows them on the forecourt.':
    'सुरक्षा पोस्टर (धूम्रपान करू नका, इंजिन बंद करा, मोबाइल वापरू नका) लावलेले आहेत. फोटोमध्ये ते फोरकोर्टवर दिसले पाहिजेत.',
  'Keep the crocodile clip wires and the aluminium bucket ready. One photo with both.':
    'मगरमिठी क्लिपच्या तारा आणि अॅल्युमिनियमची बादली तयार ठेवा. दोन्हींचा एक फोटो.',
  'The tanker earthing clip wires are in place at the unloading point. Photo shows them.':
    'टँकर अर्थिंग क्लिपच्या तारा उतरवण्याच्या जागी लावलेल्या आहेत. फोटोमध्ये त्या दिसल्या पाहिजेत.',
  'Get the automation link at the pump working again — your vendor fixes this.':
    'पेट्रोल पंपावरील ऑटोमेशन लिंक पुन्हा सुरू करून घ्या — हे तुमचा व्हेंडर दुरुस्त करतो.',
  'Approve the pending OTP on the portal.': 'पोर्टलवर प्रलंबित OTP मंजूर करा.',
  'Take this up with your Sales Officer — the block is set on their side.':
    'हे तुमच्या सेल्स ऑफिसरकडे मांडा — ब्लॉक त्यांच्या बाजूने लावलेला आहे.',
  'Check that every dispensing unit and tank is reporting again.':
    'प्रत्येक डिस्पेन्सिंग युनिट आणि टाकी पुन्हा रिपोर्ट करत आहे का ते तपासा.',
  'Conduct the quarterly mock drill and file the declaration on the portal.':
    'तिमाही मॉक ड्रिल घ्या आणि पोर्टलवर डिक्लेरेशन भरा.',
  'Close the electrical audit points and upload the proof.':
    'इलेक्ट्रिकल ऑडिटमधील मुद्दे बंद करा आणि पुरावा अपलोड करा.',
  'Put the outlet back on automation.': 'पेट्रोल पंप पुन्हा ऑटोमेशनवर आणा.',
  'Counts only if completed before 10 AM.': 'फक्त सकाळी 10 वाजण्यापूर्वी पूर्ण केले तरच गणले जाईल.',
  'per vehicle': 'प्रति वाहन',
  'per ₹1000': 'प्रति ₹1000',
  'per guest': 'प्रति पाहुणा',
  'per customer': 'प्रति ग्राहक',
  'per transaction': 'प्रति व्यवहार',
  'per item': 'प्रति वस्तू',
  'per tank': 'प्रति टाकी',
  'per photo': 'प्रति फोटो',
  'Clean uniform, shoes, I-card and cap.': 'स्वच्छ गणवेश, बूट, ओळखपत्र आणि टोपी.',
  'With an entry in the generator log book.': 'जनरेटर लॉग बुकमध्ये नोंदीसह.',
  'Promptly, morning and evening.': 'वेळेवर, सकाळी आणि संध्याकाळी.',
  'Send customer vehicles to the right nozzle so they don’t wait.':
    'ग्राहकांची वाहने योग्य नोझलकडे पाठवा, म्हणजे त्यांना थांबावे लागणार नाही.',
  'Per item — litres do not matter.': 'प्रत्येक नगासाठी — लिटर महत्त्वाचे नाहीत.',
  'For the whole day.': 'पूर्ण दिवसासाठी.',
  '2 points for each tank.': 'प्रत्येक टाकीसाठी 2 गुण.',
  'Get water & product dip recorded by the manager and ensure the office record.':
    'मॅनेजरकडून पाणी आणि उत्पादनाची डिप नोंद करून घ्या आणि ऑफिसमध्ये रेकॉर्ड असल्याची खात्री करा.',
  'Darpan feedback': 'दर्पण अभिप्राय',
  'Satisfactory Darpan responses for consenting visitors, submitted to the mapped outlet page':
    'संमती देणाऱ्या अभ्यागतांचे समाधानकारक Darpan प्रतिसाद, मॅप केलेल्या पेट्रोल पंपाच्या पेजवर सबमिट केलेले',
  'update by {when}': '{when} पर्यंत अपडेट करा',
  'SHORT {n}': '{n} कमी',
  SHORT: 'कमी',
  'SAFETY DECLARATION': 'सेफ्टी डिक्लेरेशन',
  'WASHROOM CLEANLINESS': 'वॉशरूम स्वच्छता',
  'DU OTP ACKNOWLEDGEMENT': 'DU OTP पोचपावती',
  'SUPPLY IS STOPPED': 'पुरवठा थांबला आहे',
  'ACKNOWLEDGEMENT PENDING': 'पोचपावती बाकी',
  'OTHER MOVEMENTS': 'इतर नोंदी',
  'RO SUPPLY STATUS': 'RO पुरवठा स्थिती',
  'PENDING WORK': 'बाकी कामे',
  '{n1} NOT CLEAR': '{n1} स्पष्ट नाहीत',
  'ALL CLEAR': 'सर्व ठीक',
  'STATUS UNCLEAR': 'स्थिती अस्पष्ट',
  'TANKER DENSITY': 'टँकर घनता',
  'TANKER NUMBER': 'टँकर नंबर',
  INVOICE: 'इन्व्हॉइस',
  DENSITY: 'घनता',
  'WATER INGRESS TESTING': 'पाणी शिरण्याची तपासणी',
  COMPLIANCE: 'अनुपालन',
  'WINDOWS RECORDED': 'नोंदवलेल्या वेळा',
  MISSED: 'चुकलेल्या',
  'OPERATING HOURS': 'कामाचे तास',
  'LAST CHECKED': 'शेवटची तपासणी',
  'TIME SLOT': 'वेळ',
  'WATER INGRESS': 'पाणी शिरणे',
  'UPDATED ON': 'अपडेट तारीख',
  'ON PORTAL': 'पोर्टलवर',
  'EMERGENCY NUMBERS': 'आपत्कालीन नंबर',
  FILED: 'भरला',
  'Adding your manager': 'तुमचा मॅनेजर जोडणे',
  'Settings, then Your team': 'सेटिंग्ज, मग तुमची टीम',
  'Name, mobile, temporary password': 'नाव, मोबाइल, तात्पुरता पासवर्ड',
  'The manager signs in': 'मॅनेजर साइन इन करतो',
  'Choosing a new password': 'नवीन पासवर्ड निवडणे',
  'The manager chat': 'मॅनेजर चॅट',
  'More than one manager': 'एकापेक्षा जास्त मॅनेजर',
  'Any question': 'कोणताही प्रश्न',
  Welcome: 'स्वागत',
  'The app opens on Today': 'ॲप आज पेजवर उघडते',
  'The three buttons at the bottom': 'खालची तीन बटणे',
  'Chat: straight to our team': 'चॅट: थेट आमच्या टीमकडे',
  'The strip at the top and the setup video': 'वरची पट्टी आणि सेटअप व्हिडिओ',
  'Type or speak': 'लिहा किंवा बोला',
  'When you need a person, and where your question stands':
    'जेव्हा माणूस हवा असतो, आणि तुमचा प्रश्न कुठवर आला आहे',
  'When MDG asks you for something': 'जेव्हा MDG तुमच्याकडे काही मागते',
  'The report button': 'रिपोर्ट बटण',
  'The Reports button and your pump today': 'रिपोर्ट बटण आणि आजचा तुमचा पंप',
  Settings: 'सेटिंग्ज',
  'Add your partner as another owner': 'तुमच्या भागीदाराला दुसरा मालक म्हणून जोडा',
  'Name, mobile and password, then send the invite': 'नाव, मोबाइल आणि पासवर्ड, मग आमंत्रण पाठवा',
  'In short': 'थोडक्यात',
  'The report button: opens in the app': 'रिपोर्ट बटण: ॲपमध्येच उघडते',
  'Share and Close': 'शेअर आणि बंद करा',
  'Older reports: the Reports button': 'जुने रिपोर्ट: रिपोर्ट बटण',
  'Photos you sent: media, links and docs': 'तुम्ही पाठवलेले फोटो: मीडिया, लिंक आणि डॉक्स',
  'Find by a word: Search': 'शब्दाने शोधा: शोध',
  'A voice note: hold the mic': 'व्हॉइस नोट: माईक दाबून धरा',
  'A voice note, hands-free: tap the mic once': 'व्हॉइस नोट, हात न लावता: माईक एकदा दाबा',
  'A photo or a paper, with a caption': 'कॅप्शनसह फोटो किंवा कागद',
  'Where your question stands: the line under the name': 'तुमचा प्रश्न कुठवर आला: नावाखालची ओळ',
  'If you get stuck, write in the chat': 'अडकलात तर चॅटमध्ये लिहा',
  'Just three steps': 'फक्त तीन पायऱ्या',
  'Install the app': 'ॲप इंस्टॉल करा',
  'First time: register': 'पहिल्यांदा: नोंदणी करा',
  'If the account does not open at once': 'अकाउंट लगेच उघडले नाही तर',
  'Already registered: sign in': 'आधीच नोंदणी केली आहे: साइन इन करा',
  'Forgot your password?': 'पासवर्ड विसरलात?',
  'Press Sign in': 'साइन इन दाबा',
  'Allow notifications': 'सूचना सुरू करा',
  'The app is running': 'ॲप सुरू आहे',
  'If you need help': 'मदत हवी असेल तर',
  'After the HPCL login, MDG asks for the report': 'HPCL लॉगिननंतर MDG रिपोर्ट मागते',
  'The paper HPCL’s officer gave you': 'HPCL च्या अधिकाऱ्याने दिलेला कागद',
  'The page with the date, time, meters and tanks': 'तारीख, वेळ, मीटर आणि टाक्या असलेले पान',
  'Send photo, or Choose file for a PDF': 'फोटो पाठवा, किंवा PDF साठी फाइल निवडा',
  'The whole page, a clear photo; + for more pages': 'पूर्ण पान, स्पष्ट फोटो; जास्त पानांसाठी +',
  'Sent, MDG is checking': 'पाठवले, MDG तपासत आहे',
  'Not clear? Send it again, then Received': 'स्पष्ट नाही? पुन्हा पाठवा, मग मिळाले',
  'The services start only after the report': 'सेवा रिपोर्टनंतरच सुरू होतात',
  'We remind you; ask anything in the chat': 'आम्ही आठवण करून देतो; चॅटमध्ये काहीही विचारा',
  'What Kavach is': 'Kavach म्हणजे काय',
  'MDG asks for the photo here': 'MDG फोटो इथे मागते',
  'How to take a clear photo': 'स्पष्ट फोटो कसा काढायचा',
  "MDG's team checks it": 'MDG ची टीम तपासते',
  'If something is missing': 'काही कमी असेल तर',
  'Planning a petrol pump?': 'नवीन पेट्रोल पंप सुरू करत आहात?',
  'Get the app': 'ॲप मिळवा',
  'Choose on the first screen': 'पहिल्या स्क्रीनवर निवडा',
  'The short form': 'छोटा फॉर्म',
  'State, district and a few easy questions': 'राज्य, जिल्हा आणि काही सोपे प्रश्न',
  '₹199 + GST a month, details on WhatsApp and SMS': 'महिना ₹199 + GST, तपशील WhatsApp आणि SMS वर',
  'Get the payment details again': 'पेमेंटचे तपशील पुन्हा मिळवा',
  'Ask anything in the chat': 'चॅटमध्ये काहीही विचारा',
  'Answers based on the rule books': 'नियम पुस्तकांवर आधारित उत्तरे',
  'Hindi or English, any time': 'हिंदी किंवा इंग्रजी, कधीही',
  'Your plan page': 'तुमचे प्लॅन पान',
  'Sign in (do not register)': 'साइन इन करा (नोंदणी करू नका)',
  'Choose your own password': 'तुमचा स्वतःचा पासवर्ड निवडा',
  'The Today page and the three buttons': 'आज पेज आणि तीन बटणे',
  'Your one chat: the Manager chat': 'तुमचे एकच चॅट: मॅनेजर चॅट',
  'When MDG asks for a photo or a paper': 'जेव्हा MDG फोटो किंवा कागद मागते',
  'Settings: account, language, help videos': 'सेटिंग्ज: अकाउंट, भाषा, मदत व्हिडिओ',
  'MDG keeps your papers and licences': 'MDG तुमची कागदपत्रे आणि परवाने सांभाळते',
  'We ask for a paper in the chat': 'आम्ही चॅटमध्ये कागद मागतो',
  'Tap Send photo, take a clear photo': 'फोटो पाठवा दाबा, स्पष्ट फोटो काढा',
  'Sent, then received': 'पाठवले, मग मिळाले',
  'Photo not clear? Send it again': 'फोटो स्पष्ट नाही? पुन्हा पाठवा',
  'We remind you before the date runs out': 'तारीख संपण्यापूर्वी आम्ही आठवण करून देतो',
  'Any question, ask in chat': 'कोणताही प्रश्न, चॅटमध्ये विचारा',
  'Settings → Payments & receipts (owner only)': 'सेटिंग्ज → पेमेंट आणि पावत्या (फक्त मालक)',
  'Your bills and where each one stands': 'तुमची बिले आणि प्रत्येक बिल कुठे आहे',
  'Open a bill that is done: the receipt': 'पूर्ण झालेले बिल उघडा: पावती',
  'The GST invoice and Download': 'GST इन्व्हॉइस आणि डाउनलोड',
  'If the invoice says it is being prepared': 'इन्व्हॉइस तयार होत आहे असे दिसले तर',
  'Who the warriors are': 'वॉरियर्स कोण आहेत',
  'Open Warriors & points': 'वॉरियर्स आणि पॉइंट्स उघडा',
  'Tap Add warrior': 'वॉरियर जोडा दाबा',
  "Type the warrior's name": 'वॉरियरचे नाव लिहा',
  'Phone and role (optional)': 'फोन आणि भूमिका (ऐच्छिक)',
  'Save the warrior': 'वॉरियर सेव्ह करा',
  'The warrior is added': 'वॉरियर जोडला गेला',
  'Adding more warriors': 'आणखी वॉरियर्स जोडणे',
  'Open Warriors & points in Settings': 'सेटिंग्जमध्ये Warriors आणि पॉइंट्स उघडा',
  'Give points: who did the work': 'पॉइंट्स द्या: काम कोणी केले',
  'Pick what they did, the points beside each': 'त्यांनी काय केले ते निवडा, प्रत्येकासमोर पॉइंट्स',
  "Everyone who did it, a description for 'Other' work, add to the list":
    "ज्यांनी ते केले ते सर्व, 'इतर' कामाचे वर्णन, यादीत जोडा",
  'Pending submission: the list waits': 'सबमिशन बाकी: यादी थांबलेली आहे',
  'Final submit, with a photo of the paper record': 'अंतिम सबमिट, कागदी रेकॉर्डच्या फोटोसह',
  'Points join the board once submitted': 'सबमिट केल्यावरच पॉइंट्स बोर्डवर जमा होतात',
  'What each portal holds': 'प्रत्येक पोर्टलमध्ये काय आहे',
  "MDG's team works for you": 'MDG ची टीम तुमच्यासाठी काम करते',
  'Everything arrives in this chat': 'सर्व काही या चॅटमध्ये येते',
  'Your password is kept safe': 'तुमचा पासवर्ड सुरक्षित ठेवला जातो',
  'The login box': 'लॉगिन बॉक्स',
  'If you change the password': 'पासवर्ड बदलला तर',
  'Right after the bill, the box arrives in the chat': 'बिलानंतर लगेच, बॉक्स चॅटमध्ये येतो',
  'Which portals: BPCL two, HPCL one': 'कोणती पोर्टल: BPCL ची दोन, HPCL ची एक',
  'Fill in the user ID and password, then Save': 'युजर आयडी आणि पासवर्ड भरा, मग सेव्ह करा',
  'Kept safe, never shown in the chat': 'सुरक्षित ठेवला जातो, चॅटमध्ये कधीही दिसत नाही',
  'HPCL pump: then a photo of the last inspection report':
    'HPCL पंप: मग शेवटच्या निरीक्षण रिपोर्टचा फोटो',
  'Password changed? Press Change': 'पासवर्ड बदलला? बदला दाबा',
  'Open Settings and see your profile': 'सेटिंग्ज उघडा आणि तुमची प्रोफाइल पहा',
  'Change your password: Account': 'तुमचा पासवर्ड बदला: खाते',
  'Change the language': 'भाषा बदला',
  'The notifications row': 'सूचना ही ओळ',
  'More than one pump: Switch pump': 'एकापेक्षा जास्त पंप: पंप बदला',
  'Log out': 'लॉग आउट',
  'You are registered': 'तुमची नोंदणी झाली आहे',
  'The strip at the top': 'वरची पट्टी',
  'Step 1: Company': 'पायरी 1: कंपनी',
  'Step 2: Bill address': 'पायरी 2: बिलाचा पत्ता',
  'Step 3: Payment': 'पायरी 3: पेमेंट',
  'Last step: Start': 'शेवटची पायरी: सुरू करा',
  'If a step waits or you get stuck': 'एखादी पायरी थांबली किंवा तुम्ही अडकलात तर',
  'How much to deposit, and by when': 'किती जमा करायचे आणि कधीपर्यंत',
  'The amount, the date, the days left': 'रक्कम, तारीख, उरलेले दिवस',
  'Your credit limit: used and left': 'तुमची क्रेडिट मर्यादा: वापरलेली आणि उरलेली',
  'Nothing to work out': 'काहीही हिशोब करायचा नाही',
  'To start: your SDMS login': 'सुरुवातीला: तुमचे SDMS लॉगिन',
  'Ask it like this': 'असे विचारा',
  'The sales tile on Today': 'आज वरील विक्रीची टाइल',
  'The report: sales, stock, received': 'रिपोर्ट: विक्री, स्टॉक, आलेले',
  "The register's own table": 'रजिस्टरची स्वतःची टेबल',
  'The report button in the chat': 'चॅटमधील रिपोर्ट बटण',
  'The team does the rest': 'बाकी काम टीम करते',
  'Order in the chat': 'चॅटमध्ये ऑर्डर',
  'We ask only what is missing': 'जे कमी आहे तेवढेच आम्ही विचारतो',
  'Your own tanker or a hired one': 'तुमचा स्वतःचा टँकर किंवा भाड्याचा',
  'The whole order is written back to you': 'संपूर्ण ऑर्डर तुम्हाला परत लिहून दाखवली जाते',
  'Nothing is placed without your yes': 'तुमच्या हो शिवाय काहीही लावली जात नाही',
  'After the yes': 'हो म्हटल्यानंतर',
  'When a load is already in': 'जेव्हा लोड आधीच आलेला असतो',
  'The tanker number comes to the chat': 'टँकरचा नंबर चॅटमध्ये येतो',
  'Cancelling, the same way': 'रद्द करणे, त्याच पद्धतीने',
  'If the order is refused': 'ऑर्डर नाकारली गेली तर',
  'Say it like this': 'असे सांगा',
  'When to order the next tanker': 'पुढचा टँकर कधी मागवायचा',
  'It goes with the daily sales report': 'ते रोजच्या विक्री रिपोर्टसोबत येते',
  'The Next tanker button in the chat': 'चॅटमधील पुढचा टँकर बटण',
  'Order today or not': 'आज ऑर्डर करायची की नाही',
  'Which fuel in each compartment': 'प्रत्येक कप्प्यात कोणते इंधन',
  'The plan for the coming days': 'पुढील दिवसांची योजना',
  'Order by it': 'त्यानुसार ऑर्डर करा',
  'New: stock in your tanks': 'नवीन: तुमच्या टाक्यांमधील स्टॉक',
  'Ask in your own words': 'तुमच्या स्वतःच्या शब्दांत विचारा',
  'Each tank, the water and the total': 'प्रत्येक टाकी, पाणी आणि एकूण',
  'The time of the reading': 'रीडिंगची वेळ',
  'Owners and the manager': 'मालक आणि मॅनेजर',
  'Is supply open or not': 'पुरवठा सुरू आहे की नाही',
  'It goes with the tank water checks': 'ते टाकीतील पाण्याच्या तपासणीसोबत येते',
  'The report: the state at the top': 'रिपोर्ट: वर स्थिती',
  'What is pending and what to do': 'काय बाकी आहे आणि काय करायचे',
  'What is fine has a tick': 'जे ठीक आहे त्यावर बरोबरची खूण असते',
  'Every check has its own time': 'प्रत्येक तपासणीची स्वतःची वेळ असते',
  'Our team files it on time': 'आमची टीम ते वेळेवर भरते',
  'The water tile on Today': 'आज वरील पाण्याची टाइल',
  "The report: the day's record": 'रिपोर्ट: दिवसाची नोंद',
  'What it needs: the SDMS login': 'यासाठी काय हवे: SDMS लॉगिन',
  'The stock difference report': 'स्टॉक फरक रिपोर्ट',
  'On top: which fuel, and the mark': 'वर: कोणते इंधन आणि खूण',
  'The bar: the permitted band and where you are':
    'पट्टी: परवानगी असलेली मर्यादा आणि तुम्ही कुठे आहात',
  'Minus is short, plus is over': 'वजा म्हणजे कमी, अधिक म्हणजे जास्त',
  'What to do when it is outside the limit': 'मर्यादेबाहेर असेल तर काय करावे',
  'Tell the team in the chat': 'चॅटमध्ये टीमला सांगा',
  'Do not stay quiet': 'गप्प बसू नका',
  "MDG's team does the daily work": 'MDG ची टीम रोजचे काम करते',
  'Everything comes to you': 'सर्व काही तुमच्याकडे येते',
  'The sales report and the stock difference': 'विक्री रिपोर्ट आणि स्टॉक फरक',
  'Water checks, on time': 'पाण्याच्या तपासण्या, वेळेवर',
  'Tankers: the plan and the density': 'टँकर: योजना आणि घनता',
  'Whether supply is open': 'पुरवठा सुरू आहे का',
  'Papers, licences and Kavach': 'कागदपत्रे, परवाने आणि Kavach',
  'Ask anything': 'काहीही विचारा',
  'Your work, one at a time': 'तुमचे काम, एका वेळी एक',
  'Needs a look': 'पाहावे लागेल',
  'Your pump today': 'तुमचा पंप आज',
  'The sales report table': 'विक्री रिपोर्टची टेबल',
  'The three tabs': 'तीन टॅब',
  'MDG writes the letter, you sign nothing': 'पत्र MDG लिहिते, तुम्ही काही सही करत नाही',
  'Choose the letterhead, once': 'लेटरहेड निवडा, एकदाच',
  'A photo of your own letterhead': 'तुमच्या स्वतःच्या लेटरहेडचा फोटो',
  "MDG's letterhead": 'MDG चे लेटरहेड',
  'You choose only once': 'तुम्ही फक्त एकदाच निवडता',
  'This outlet is not active any more.': 'हा पेट्रोल पंप आता सक्रिय नाही.',
  'This account is no longer active.': 'हे खाते आता सक्रिय नाही.',
  'That report just changed. Try again.': 'तो रिपोर्ट आत्ताच बदलला आहे. पुन्हा प्रयत्न करा.',
  'There is nothing to fill now: the month has changed and the total covers the whole month.':
    'आता भरण्यासारखे काही नाही: महिना बदलला आहे आणि एकूण रक्कम पूर्ण महिन्याची आहे.',
  '{fuel}: give the litres sold from the 1st to the {days}th, as a number from 0 to {max}.':
    '{fuel}: 1 तारखेपासून {days} तारखेपर्यंत विकलेले लिटर 0 ते {max} यापैकी एका संख्येत द्या.',
  'The figure could not be saved to the DSR settings.':
    'ही आकडेवारी DSR सेटिंग्जमध्ये सेव्ह करता आली नाही.',
  'That DU has nothing pending any more.': 'त्या DU साठी आता काहीही बाकी नाही.',
  'It is being submitted to IndianOil right now. Wait a minute.':
    'हे आत्ता IndianOil कडे सादर केले जात आहे. एक मिनिट थांबा.',
  'Press “Do it for me” first.': 'आधी “माझ्यासाठी करा” दाबा.',
  'There is no DU OTP acknowledgement pending.': 'कोणतीही DU OTP पोचपावती बाकी नाही.',
  'We have no calibration certificate for this outlet yet. Upload it, or fetch it from eMaaptaul.':
    'या पेट्रोल पंपासाठी आमच्याकडे अजून कॅलिब्रेशन प्रमाणपत्र नाही. ते अपलोड करा, किंवा eMaaptaul मधून घ्या.',
  'Something is still missing. Fill every step first.':
    'अजून काहीतरी राहिले आहे. आधी प्रत्येक पायरी भरा.',
  "The OTP date of event {id} could not be read from the portal, so the calibration date is unknown. MDG's team will look at it.":
    'इव्हेंट {id} ची OTP तारीख पोर्टलवरून वाचता आली नाही, त्यामुळे कॅलिब्रेशनची तारीख माहीत नाही. MDG ची टीम ते पाहील.',
  'That file was not uploaded for this outlet. Upload it again.':
    'ती फाइल या पेट्रोल पंपासाठी अपलोड केलेली नाही. पुन्हा अपलोड करा.',
  'The upload did not arrive. Upload the file again.': 'अपलोड पोहोचले नाही. फाइल पुन्हा अपलोड करा.',
  'The DU OTP acknowledgement service is not attached to this outlet.':
    'DU OTP पोचपावती सेवा या पेट्रोल पंपाला जोडलेली नाही.',
  'The DU OTP acknowledgement service is paused for this outlet.':
    'DU OTP पोचपावती सेवा या पेट्रोल पंपासाठी थांबवली आहे.',
  'A drill can only be recorded for today or yesterday. Pick the day again.':
    'ड्रिल फक्त आजसाठी किंवा कालसाठी नोंदवता येते. दिवस पुन्हा निवडा.',
  'It is too early to record a drill for today. Pick yesterday, or try again after 10 AM.':
    'आजसाठी ड्रिल नोंदवायला अजून लवकर आहे. काल निवडा, किंवा सकाळी 10 वाजल्यानंतर पुन्हा प्रयत्न करा.',
  'That photo is larger than 5 MB, which IndianOil’s page does not take. Send a smaller one.':
    'तो फोटो 5 MB पेक्षा मोठा आहे, आणि IndianOil चे पेज तो घेत नाही. लहान फोटो पाठवा.',
  'That file is not a picture. Send a photo of the drill.':
    'ती फाइल चित्र नाही. ड्रिलचा फोटो पाठवा.',
  'That file is not a JPEG, PNG or WebP picture. Send a photo of the drill.':
    'ती फाइल JPEG, PNG किंवा WebP चित्र नाही. ड्रिलचा फोटो पाठवा.',
  'A mock drill report is already open for this outlet.':
    'या पेट्रोल पंपासाठी मॉक ड्रिल रिपोर्ट आधीच उघडा आहे.',
  'There is no mock drill report open. Start one first.':
    'कोणताही मॉक ड्रिल रिपोर्ट उघडा नाही. आधी एक सुरू करा.',
  'There is no mock drill report open.': 'कोणताही मॉक ड्रिल रिपोर्ट उघडा नाही.',
  'It is being filed on IndianOil’s portal right now. Wait a minute.':
    'हे आत्ता IndianOil च्या पोर्टलवर भरले जात आहे. एक मिनिट थांबा.',
  'That report has already been sent. It cannot be changed now.':
    'तो रिपोर्ट आधीच पाठवला गेला आहे. आता तो बदलता येणार नाही.',
  "IndianOil already has a mock drill report waiting for the Field Officer's approval, so another cannot be filed yet. We are checking again; try in a few minutes.":
    'IndianOil कडे फील्ड ऑफिसरच्या मंजुरीसाठी मॉक ड्रिलचा रिपोर्ट आधीच थांबलेला आहे, त्यामुळे आता दुसरा भरता येणार नाही. आम्ही पुन्हा तपासत आहोत; थोड्या वेळाने पुन्हा प्रयत्न करा.',
  'The mock drill service is not switched on for this outlet.':
    'या पेट्रोल पंपासाठी मॉक ड्रिल सेवा सुरू केलेली नाही.',
  'The mock drill service is not attached to this outlet.':
    'मॉक ड्रिल सेवा या पेट्रोल पंपाला जोडलेली नाही.',
  'The mock drill service is paused for this outlet.':
    'या पेट्रोल पंपासाठी मॉक ड्रिल सेवा थांबवली आहे.',
  'No mock drill has been approved for this outlet yet. Start a new one.':
    'या पेट्रोल पंपासाठी अजून कोणतेही मॉक ड्रिल मंजूर झालेले नाही. नवीन सुरू करा.',
  'This report reuses the last drill. Choose “A new kind of drill” to pick another emergency.':
    'हा रिपोर्ट मागचेच ड्रिल पुन्हा वापरतो. दुसरी आपत्ती निवडण्यासाठी “नवीन प्रकारचे ड्रिल” निवडा.',
  'This report reuses the last drill’s photos. Choose “A new kind of drill” to send new ones.':
    'हा रिपोर्ट मागच्या ड्रिलचे फोटो पुन्हा वापरतो. नवीन फोटो पाठवण्यासाठी “नवीन प्रकारचे ड्रिल” निवडा.',
  'Pick which emergency you practised first.': 'आधी तुम्ही कोणत्या आपत्तीचा सराव केला ते निवडा.',
  'Send both photos of the drill first ({n} are needed).':
    'आधी ड्रिलचे दोन्ही फोटो पाठवा ({n} लागतात).',
  'Say which day you did the drill first (today or yesterday).':
    'आधी ड्रिल कोणत्या दिवशी केले ते सांगा (आज किंवा काल).',
  'The scenario and both photos are needed first.': 'आधी प्रसंग आणि दोन्ही फोटो लागतात.',
  'The approved drill is gone. Start a new one.': 'मंजूर झालेले ड्रिल आता नाही. नवीन सुरू करा.',
  'There is no step before this one.': 'याच्या आधीची पायरी नाही.',
  'That work permit is not here': 'तो वर्क परमिट येथे नाही',
  'MDG cannot issue work permits for this pump right now (the service is paused or the SDMS login is not working). Please issue it on SDMS yourself, or ask MDG’s team in this chat.':
    'MDG सध्या या पंपासाठी वर्क परमिट देऊ शकत नाही (सेवा थांबवली आहे किंवा SDMS लॉगिन चालत नाही). कृपया ते SDMS वर स्वतः द्या, किंवा या चॅटमध्ये MDG च्या टीमला विचारा.',
  'Finish the permit you are already filling in first.': 'आधी तुम्ही भरत असलेले परमिट पूर्ण करा.',
  'That answer did not work. Please try again.': 'तो उत्तर चालला नाही. कृपया पुन्हा प्रयत्न करा.',
  'No such file': 'अशी फाइल नाही',
  'No such complaint': 'अशी तक्रार नाही',
  'This one is not yours to answer': 'याचे उत्तर देणे तुमचे काम नाही',
  'That is not one of the choices': 'ही पर्यायांपैकी नाही',
  'Tell me what is still wrong': 'अजून काय चुकले आहे ते सांगा',
  'Pick one': 'एक निवडा',
  'That does not fit the question': 'हे प्रश्नाला जुळत नाही',
  'Pick one of the buttons': 'बटणांपैकी एक निवडा',
  'That is not in the summary': 'हे सारांशात नाही',
  'It is not on the portal yet': 'हे अजून पोर्टलवर नाही',
  'I could not read that day': 'तो दिवस मला वाचता आला नाही',
  'That day has not come yet': 'तो दिवस अजून आलेला नाही',
  '"{name}" cannot be left empty. Pick an answer.': '"{name}" रिकामे ठेवता येत नाही. उत्तर निवडा.',
  '"{name}" — pick a state from the list.': '"{name}" — यादीतून एक राज्य निवडा.',
  '"{name}" — pick one of the choices.': '"{name}" — पर्यायांपैकी एक निवडा.',
  '"{name}" — write an answer.': '"{name}" — उत्तर लिहा.',
  '"{name}" — please keep it to {max} letters or fewer.':
    '"{name}" — कृपया ते {max} अक्षरांपर्यंत ठेवा.',
  '"{name}" — write a number.': '"{name}" — संख्या लिहा.',
  '"{name}" — the number cannot be less than {min}.':
    '"{name}" — संख्या {min} पेक्षा कमी असू शकत नाही.',
  '"{name}" — the number cannot be more than {max}.':
    '"{name}" — संख्या {max} पेक्षा जास्त असू शकत नाही.',
  '"{name}" — answer yes or no.': '"{name}" — हो किंवा नाही असे उत्तर द्या.',
  '"{name}" — pick a real date.': '"{name}" — खरी तारीख निवडा.',
  '"{name}" cannot be answered here.': '"{name}" याचे उत्तर येथे देता येत नाही.',
  'One of these questions is not on the form any more. Please open the form again.':
    'यांपैकी एक प्रश्न आता फॉर्मवर नाही. कृपया फॉर्म पुन्हा उघडा.',
  '{0} tank gave no reading and is not counted':
    '{0} टाकीने रीडिंग दिले नाही आणि ती हिशोबात धरलेली नाही',
  '{0} tanks gave no reading and are not counted':
    '{0} टाक्यांनी रीडिंग दिले नाही आणि त्या हिशोबात धरलेल्या नाहीत',
  'Complaint filed, number {0}.': 'तक्रार नोंदवली आहे, क्रमांक {0}.',
  'Complaint filed.': 'तक्रार नोंदवली आहे.',
  'Complaint filed again, new number {0}.': 'तक्रार पुन्हा नोंदवली आहे, नवीन क्रमांक {0}.',
  'Complaint filed again.': 'तक्रार पुन्हा नोंदवली आहे.',
  'Complaint filed ({0})': 'तक्रार नोंदवली आहे ({0})',
  'Engineer {0} ({1}) is on it.': 'इंजिनिअर {0} ({1}) यावर काम करत आहेत.',
  'Engineer {0} is on it.': 'इंजिनिअर {0} यावर काम करत आहेत.',
  'He is expected within {0} hours.': 'ते {0} तासांच्या आत येणे अपेक्षित आहे.',
  "Your Dealer's Kavach bill was due on {0}.": 'तुमचे Dealer Kavach बिल {0} रोजी भरायचे होते.',
  'Tanker number now: {0} (was {1})': 'टँकर नंबर आता: {0} (आधी {1})',
  'Tanker number now: {0}': 'टँकर नंबर आता: {0}',
  'We have entered the acknowledgement for tanker {0} on your behalf. The vehicle condition is entered as {1}; we have not inspected the vehicle.':
    'आम्ही तुमच्या वतीने टँकर {0} ची पोच भरली आहे. वाहनाची स्थिती {1} अशी भरली आहे; आम्ही वाहनाची तपासणी केलेली नाही.',
  'We have entered the acknowledgement for tanker {0} ({1} invoices) on your behalf. The vehicle condition is entered as {2}; we have not inspected the vehicle.':
    'आम्ही तुमच्या वतीने टँकर {0} ({1} इन्व्हॉइस) ची पोच भरली आहे. वाहनाची स्थिती {2} अशी भरली आहे; आम्ही वाहनाची तपासणी केलेली नाही.',
  'We have entered the acknowledgement for tanker on your behalf. The vehicle condition is entered as {0}; we have not inspected the vehicle.':
    'आम्ही तुमच्या वतीने टँकरची पोच भरली आहे. वाहनाची स्थिती {0} अशी भरली आहे; आम्ही वाहनाची तपासणी केलेली नाही.',
  'We have entered the acknowledgement for tanker ({0} invoices) on your behalf. The vehicle condition is entered as {1}; we have not inspected the vehicle.':
    'आम्ही तुमच्या वतीने टँकरची ({0} इन्व्हॉइस) पोच भरली आहे. वाहनाची स्थिती {1} अशी भरली आहे; आम्ही वाहनाची तपासणी केलेली नाही.',
  'Please note: the portal shows a shortage. We have filed no claim; for a change, please speak to your IndianOil sales officer.':
    'कृपया लक्षात घ्या: पोर्टलवर तूट दिसत आहे. आम्ही कोणताही क्लेम भरलेला नाही; बदलासाठी कृपया तुमच्या IndianOil सेल्स ऑफिसरशी बोला.',
  "{0} DU OTP acknowledgements are pending on IndianOil's portal:":
    'IndianOil च्या पोर्टलवर {0} DU OTP पोच बाकी आहेत:',
  "A DU OTP acknowledgement is pending on IndianOil's portal:":
    'IndianOil च्या पोर्टलवर एक DU OTP पोच बाकी आहे:',
  '• DU {0}, nozzle {1} — {2}': '• DU {0}, नोझल {1} — {2}',
  'Tank {0}': 'टाकी {0}',
  '{0} total ({1} tanks)': 'एकूण {0} ({1} टाक्या)',
  'Read at {0}': '{0} वाजता वाचले',
  '{0} of {1} windows recorded': '{1} पैकी {0} वेळा नोंदवल्या',
  '{0} to {1}': '{0} ते {1}',
  '{0}evaporation & handling on sales ({1} L)': '{0}विक्रीवरील बाष्पीभवन आणि हाताळणी ({1} L)',
  'Stock at 6 AM, {0}': 'सकाळी 6 वाजताचा स्टॉक, {0}',
  'Tanker {0}': 'टँकर {0}',
  'Order on {0}': '{0} रोजी ऑर्डर',
  'Unload on {0}': '{0} रोजी उतरवणे',
  'Orders for the next {0} days': 'पुढील {0} दिवसांच्या ऑर्डर',
  'Deposit {0} before ordering': 'ऑर्डर देण्यापूर्वी {0} जमा करा',
  'Credit covers this tanker ({0} available)': 'क्रेडिट या टँकरसाठी पुरेसे आहे ({0} उपलब्ध)',
  '{0} of {1} · full list in the app': '{1} पैकी {0} · पूर्ण यादी ॲपमध्ये',
  'Showing the {0} most recent of {1} — the totals below cover all {1}':
    '{1} पैकी सर्वात अलीकडचे {0} दाखवत आहोत — खालील एकूण आकडे सर्व {1} चे आहेत',
  'Charged, of these {0}': 'आकारले, यापैकी {0}',
  'Paid to you, of these {0}': 'तुम्हाला दिलेले पेमेंट, यापैकी {0}',
  '{0} condition(s) could not be read from the portal — please check those directly.':
    '{0} स्थिती पोर्टलवरून वाचता आल्या नाहीत — कृपया त्या थेट तपासा.',
  'Short: {0} L': 'तूट: {0} L',
  '{0}: total short {1} L · claim short {2} L': '{0}: एकूण तूट {1} L · क्लेमची तूट {2} L',
  'and {0} more — see the app': 'आणि आणखी {0} — ॲपमध्ये पहा',
  '{0} items': '{0} बाबी',
  '{0} items pending': '{0} बाबी बाकी',
  '{0} acknowledgements': '{0} पोच',
  'Order {0} is cancelled on the portal.': 'ऑर्डर {0} पोर्टलवर रद्द झाली आहे.',
  'Your order is cancelled on the portal.': 'तुमची ऑर्डर पोर्टलवर रद्द झाली आहे.',
  'The portal did not cancel order {0}.': 'पोर्टलने ऑर्डर {0} रद्द केली नाही.',
  'The portal did not cancel your order.': 'पोर्टलने तुमची ऑर्डर रद्द केली नाही.',
  "Cancel was pressed for order {0}, but the portal's answer could not be read. We will check the order list and tell you.":
    'ऑर्डर {0} साठी रद्द करा दाबले गेले, पण पोर्टलचे उत्तर वाचता आले नाही. आम्ही ऑर्डरची यादी तपासू आणि तुम्हाला सांगू.',
  "Cancel was pressed for your order, but the portal's answer could not be read. We will check the order list and tell you.":
    'तुमच्या ऑर्डरसाठी रद्द करा दाबले गेले, पण पोर्टलचे उत्तर वाचता आले नाही. आम्ही ऑर्डरची यादी तपासू आणि तुम्हाला सांगू.',
  'Order {0} was not cancelled — the portal could not be reached within 30 minutes.':
    'ऑर्डर {0} रद्द झाली नाही — 30 मिनिटांत पोर्टलशी संपर्क होऊ शकला नाही.',
  'Your order was not cancelled — the portal could not be reached within 30 minutes.':
    'तुमची ऑर्डर रद्द झाली नाही — 30 मिनिटांत पोर्टलशी संपर्क होऊ शकला नाही.',
  "Order {0} is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    'ऑर्डर {0} आता IndianOil च्या ऑर्डर यादीत नाही, त्यामुळे रद्द करण्यासारखे काही उरलेले नाही. आम्ही काहीही बदललेले नाही.',
  "Your order is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    'तुमची ऑर्डर आता IndianOil च्या ऑर्डर यादीत नाही, त्यामुळे रद्द करण्यासारखे काही उरलेले नाही. आम्ही काहीही बदललेले नाही.',
  'Order {0} was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    'ऑर्डर {0} रद्द झाली नाही — पोर्टलने ती रद्द करण्याचा पर्याय दिला नाही, किंवा आम्हाला निवडता येईल असे कारण दिले नाही. काहीही बदललेले नाही.',
  'Your order was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    'तुमची ऑर्डर रद्द झाली नाही — पोर्टलने ती रद्द करण्याचा पर्याय दिला नाही, किंवा आम्हाला निवडता येईल असे कारण दिले नाही. काहीही बदललेले नाही.',
  'IndianOil has stopped your supply until it is submitted.':
    'ती सादर होईपर्यंत IndianOil ने तुमचा पुरवठा थांबवला आहे.',
  'It must be submitted soon, or IndianOil may stop your supply.':
    'ते लवकर सादर करावे लागेल, नाहीतर IndianOil तुमचा पुरवठा थांबवू शकते.',
  'We will submit it for you. Tap “Do it for me” below and send what it asks for.':
    'आम्ही ते तुमच्यासाठी सादर करू. खाली “माझ्यासाठी करून द्या” दाबा आणि ते जे मागते ते पाठवा.',
  'We have submitted the DU OTP acknowledgement to IndianOil:':
    'आम्ही IndianOil कडे DU OTP पोच सादर केली आहे:',
  'Add a nozzle man': 'नोझल मॅन जोडा',
  'Menu, then Staff': 'मेनू, मग कर्मचारी',
  'New person: name and role': 'नवीन व्यक्ती: नाव आणि भूमिका',
  'A 6-digit PIN, then Save': '6 अंकी PIN, मग सेव्ह करा',
  'Signing in on the pump phone': 'पंपाच्या फोनवर साइन इन करणे',
  'His own phone: send him the steps': 'त्याच्या स्वतःच्या फोनवर: त्याला स्टेप्स पाठवा',
  'On his phone: add it to the pump': 'त्याच्या फोनवर: पंपात जोडा',
  'Switch off one who leaves': 'सोडून जाणाऱ्याला बंद करा',
  'After switching off': 'स्विच ऑफ केल्यानंतर',
  'His name on every fill': 'प्रत्येक फिलवर त्याचे नाव',
  'the bill’s letterhead, and till what time a bill runs':
    'बिलाचे लेटरहेड आणि बिल किती वाजेपर्यंत चालते',
  'The two logos': 'दोन लोगो',
  'Name and numbers': 'नाव आणि नंबर',
  'Or a picture of the letterhead': 'किंवा लेटरहेडचा फोटो',
  'Till what time': 'किती वाजेपर्यंत',
  'The letterhead on the bill': 'बिलावरचे लेटरहेड',
  'the daily work (fills, lights, bills, payments)': 'रोजचे काम (फिल, लाइट्स, बिले, पेमेंट)',
  'At the nozzle': 'नोझलवर',
  'My fills today': 'आजचे माझे फिल',
  'The owner’s day': 'मालकाचा दिवस',
  'the green, red and amber card, and fixing a wrong fill':
    'हिरवे, लाल आणि पिवळे कार्ड, आणि चुकीचा फिल दुरुस्त करणे',
  'The green card': 'हिरवे कार्ड',
  'The red card': 'लाल कार्ड',
  'More than the credit left': 'उरलेल्या क्रेडिटपेक्षा जास्त',
  'A wrong fill': 'चुकीचा फिल',
  'a wrong or forgotten PIN (Pump app)': 'चुकीचा किंवा विसरलेला PIN (Pump ॲप)',
  'A wrong PIN': 'चुकीचा PIN',
  'The owner changes the PIN': 'मालक PIN बदलतात',
  'Try again': 'पुन्हा प्रयत्न करा',
  'Changing your own PIN': 'तुमचा स्वतःचा PIN बदलणे',
  'The primary owner’s PIN': 'मुख्य मालकाचा PIN',
  'join a pump with your own phone (which button?)':
    'स्वतःच्या फोनने पंपात सामील व्हा (कोणते बटण?)',
  'The right button': 'योग्य बटण',
  'The owner’s number': 'मालकाचा नंबर',
  'The code': 'कोड',
  'Your name, your PIN': 'तुमचे नाव, तुमचा PIN',
  'Tapped the wrong button?': 'चुकीचे बटण दाबले?',
  'Make an owner, or step down': 'मालक बनवा, किंवा पायउतार व्हा',
  'Menu, Staff, and Owner as the role': 'मेनू, कर्मचारी, आणि भूमिका म्हणून मालक',
  'The app explains first, then Yes': 'ॲप आधी समजावून सांगते, मग हो',
  'Make another owner a manager': 'दुसऱ्या मालकाला मॅनेजर बनवा',
  'After he becomes a manager': 'तो मॅनेजर झाल्यानंतर',
  'The primary owner hands over first': 'प्राथमिक मालक आधी जबाबदारी सोपवतो',
  'Make another owner the primary': 'दुसऱ्या मालकाला प्राथमिक मालक बनवा',
  'Your PIN, then their mobile': 'तुमचा PIN, मग त्यांचा मोबाइल',
  'The code from their WhatsApp': 'त्यांच्या WhatsApp वरचा कोड',
  'Now your own name, then Manager': 'आता तुमचे स्वतःचे नाव, मग मॅनेजर',
  'Step down to manager yourself': 'स्वतः मॅनेजर म्हणून पायउतार व्हा',
  'Only an owner decides': 'फक्त मालक ठरवतो',
  'give a new person a phone (for the owner)': 'नवीन व्यक्तीला फोन द्या (मालकासाठी)',
  'The Phones page': 'फोन पेज',
  'Confirm your number first': 'आधी तुमचा नंबर निश्चित करा',
  'Send it to the new person': 'नवीन व्यक्तीला पाठवा',
  'Who gets the code': 'कोड कोणाला मिळतो',
  'His first PIN': 'त्याचा पहिला PIN',
  'Switch a phone off': 'फोन बंद करा',
  'what is owed, asking for it, making a bill, recording a payment':
    'किती रक्कम बाकी आहे, ती मागणे, बिल बनवणे, पेमेंट नोंदवणे',
  'How much is owed': 'किती बाकी आहे',
  'Ask for the money': 'पैसे मागा',
  'Make the bill': 'बिल बनवा',
  'Money received': 'पैसे मिळाले',
  'the pump’s bank account (the bank and last four digits)':
    'पंपाचे बँक खाते (बँक आणि शेवटचे चार अंक)',
  Why: 'का',
  'Pick the bank': 'बँक निवडा',
  'The last four digits': 'शेवटचे चार अंक',
  Done: 'झाले',
  'the card machine, so card money counts on the right day':
    'कार्ड मशीन, म्हणजे कार्डचे पैसे योग्य दिवशी मोजले जातात',
  'Three things': 'तीन गोष्टी',
  'The night slip': 'रात्रीची स्लिप',
  'the morning account (online money and drawer cash)':
    'सकाळचा हिशोब (ऑनलाइन पैसे आणि ड्रॉवरमधील रोख)',
  'Setup finished': 'सेटअप पूर्ण झाला',
  'Yesterday’s online money': 'काल आलेले ऑनलाइन पैसे',
  'Cash in the drawer': 'गल्ल्यातील रोख',
  'Where it came from': 'कुठून आले',
  'Once a month': 'महिन्यातून एकदा',
  'what Online payments is, and is it safe': 'Online payments म्हणजे काय, आणि ते सुरक्षित आहे का',
  'Where to find it': 'कुठे सापडेल',
  'Is it safe?': 'सुरक्षित आहे का?',
  'What there is to do': 'काय करायचे आहे',
  Start: 'सुरू करा',
  'the bank statement every morning, by itself': 'दर सकाळी बँक स्टेटमेंट, आपोआप',
  'What it does': 'हे काय करते',
  'Your bank’s way': 'तुमच्या बँकेची पद्धत',
  'The bank’s own page': 'बँकेचे स्वतःचे पेज',
  Approval: 'मंजुरी',
  'Who it is for': 'कोणासाठी आहे',
  'Where the key is': 'की कुठे आहे',
  'Enter it here': 'इथे टाका',
  'The key is safe': 'किल्ली सुरक्षित आहे',
  'The check': 'तपासणी',
  'payment alerts on the counter phone': 'काउंटरवरच्या फोनवर पेमेंट अलर्ट',
  'Which phone': 'कोणता फोन',
  'Know this first': 'आधी हे जाणून घ्या',
  'What we read': 'आम्ही काय वाचतो',
  'Your PIN': 'तुमचा PIN',
  'The phone’s settings': 'फोनचे सेटिंग्ज',
  Battery: 'बॅटरी',
  'The one-rupee check': 'एक रुपयाची तपासणी',
  'who the primary owner is, and handing it on':
    'प्राथमिक मालक कोण आहे आणि तो दुसऱ्याला कसा द्यायचा',
  'Who the primary owner is': 'प्राथमिक मालक कोण आहे',
  'What does not change': 'काय बदलत नाही',
  'Hand it to another owner': 'दुसऱ्या मालकाला द्या',
  'the morning rate, and when there is no signal': 'सकाळचा दर, आणि सिग्नल नसताना',
  'The morning rate': 'सकाळचा दर',
  'Why the rate': 'दर का',
  'No signal': 'सिग्नल नाही',
  'Signal is back': 'सिग्नल परत आला',
  'start your pump (the first day)': 'तुमचा पेट्रोल पंप सुरू करा (पहिला दिवस)',
  'The first transporter': 'पहिला ट्रान्सपोर्टर',
  'A nozzle man and phones': 'नोझलवरचा माणूस आणि फोन',
  'new phone, forgotten PIN, or a second pump’s link':
    'नवीन फोन, विसरलेला PIN किंवा दुसऱ्या पंपाची लिंक',
  'A second pump’s link': 'दुसऱ्या पेट्रोल पंपाची लिंक',
  'Mobile and code': 'मोबाइल आणि कोड',
  'Forgot your PIN?': 'PIN विसरलात?',
  'You are in': 'तुम्ही आत आहात',
  'the pump’s link, the first time': 'पेट्रोल पंपाची लिंक, पहिल्यांदा',
  'Open the link': 'लिंक उघडा',
  'Confirm your mobile': 'तुमचा मोबाइल पक्का करा',
  'The pump’s terms': 'पंपाच्या अटी',
  'read your account, the bill and every fill': 'तुमचे खाते, बिल आणि प्रत्येक फिल वाचा',
  Home: 'होम',
  'The bill': 'बिल',
  'The account': 'खाते',
  'enter what a transporter already owes from before': 'ट्रान्सपोर्टरचे आधीपासूनचे बाकी पैसे भरा',
  'A new transporter': 'नवीन ट्रान्सपोर्टर',
  'Credit from before': 'आधीपासूनचे क्रेडिट',
  Added: 'जोडला',
  'A transporter added earlier': 'आधी जोडलेला ट्रान्सपोर्टर',
  'On the transporter’s phone': 'ट्रान्सपोर्टरच्या फोनवर',
  'add a manager and trucks': 'मॅनेजर आणि ट्रक जोडा',
  People: 'माणसे',
  'Name and role': 'नाव आणि भूमिका',
  'Send the link': 'लिंक पाठवा',
  'Switching someone off': 'कोणाला बंद करणे',
  Trucks: 'ट्रक',
  'Khata Kavach Transporter: sign yourself up, a pump adds you later':
    'Khata Kavach Transporter: स्वतः साइन अप करा, पेट्रोल पंप तुम्हाला नंतर जोडतो',
  'sign yourself up, a pump adds you later': 'स्वतः साइन अप करा, पेट्रोल पंप तुम्हाला नंतर जोडतो',
  'Your mobile': 'तुमचा मोबाइल',
  'Name and PIN': 'नाव आणि PIN',
  'Waiting for a pump': 'पेट्रोल पंपाची वाट पाहत आहे',
  'A pump adds you': 'पेट्रोल पंप तुम्हाला जोडतो',
  'a tour of the app': 'ॲपची सफर',
  'The first time': 'पहिल्यांदा',
  'The daily work': 'रोजचे काम',
  'Bills and the account': 'बिले आणि खाते',
  'What the bill is for, and the link': 'बिल कशासाठी आहे, आणि लिंक',
  'Open the link, approve once': 'लिंक उघडा, एकदा मंजूर करा',
  'The first month, then every month': 'पहिला महिना, मग दर महिन्याला',
  'The receipt and GST invoice in the app': 'पावती आणि GST इन्व्हॉइस ॲपमध्ये',
  'Stop autopay any time': 'ऑटोपे कधीही थांबवा',
  'No autopay: a one-time link': 'ऑटोपे नाही: एकदाच वापरायची लिंक',
  'Any question, ask in the chat': 'काही प्रश्न असेल तर चॅटमध्ये विचारा',
  'The nozzle sells': 'नोझल विकतो',
  'sold from a tank that reported empty': 'रिकामी असल्याचे दाखवणाऱ्या टाकीतून विक्री',
  'False "extra stock" alerts': 'खोटे "जास्तीचे स्टॉक" अलर्ट',
  'Nozzle mapped right': 'नोझल बरोबर जोडले',
  'Dead meter, live nozzle': 'मीटर बंद, नोझल चालू',
  'A dead gauge shows up on day one': 'बंद गेज पहिल्याच दिवशी दिसतो',
  Recap: 'थोडक्यात',
  'The invoice total': 'इन्व्हॉइसची एकूण रक्कम',
  'the landed cost of one litre': 'एका लिटरची पोहोच किंमत',
  'One litre, two losses': 'एक लिटर, दोन नुकसाने',
  'just one percent, in litres': 'फक्त एक टक्का, लिटरमध्ये',
  'One percent is not small': 'एक टक्का कमी नाही',
  'the day the count starts again': 'ज्या दिवशी मोजणी पुन्हा सुरू होते',
  'Starts at zero': 'शून्यापासून सुरू',
  'The gap: about 3,200 litres': 'फरक: सुमारे 3,200 लिटर',
  'The same fuel, counted twice': 'तेच इंधन, दोनदा मोजले',
  "Tonight's check": 'आज रात्रीची तपासणी',
  "Every day's total, reconciled": 'प्रत्येक दिवसाची बेरीज, जुळवून पाहिलेली',
  'By 10 am': 'सकाळी 10 पर्यंत',
  "o'clock, and all three are ready": 'वाजता, आणि तिन्ही तयार आहेत',
  'Dip and density': 'डिप आणि घनता',
  'Ten minutes daily': 'रोज दहा मिनिटे',
  'One pen, one sitting': 'एक पेन, एकाच बैठकीत',
  "The day's list, on your phone": 'दिवसाची यादी, तुमच्या फोनवर',
  'Decanting, done properly': 'डिकँटिंग, नीट पद्धतीने',
  'Dip and check': 'डिप आणि तपासणी',
  'Before a single drop comes out': 'एक थेंबही बाहेर येण्यापूर्वी',
  'The moment it is done, stow both back where they belong':
    'काम झाले की लगेच दोन्ही त्यांच्या जागी परत ठेवा',
  'Into the sample box': 'सॅम्पल बॉक्समध्ये',
  'Empty tanker, half a record': 'रिकामा टँकर, अर्धी नोंद',
  'Every tanker on record, without chasing anyone': 'प्रत्येक टँकरची नोंद, कोणाच्याही मागे न लागता',
  'filings, on six separate clocks': 'फायलिंग, सहा वेगवेगळ्या मुदतींवर',
  'Six filings, six clocks': 'सहा फायलिंग, सहा मुदती',
  'So watch the quarterly and yearly ones hardest':
    'म्हणून तिमाही आणि वार्षिक यांवर सर्वात जास्त लक्ष ठेवा',
  'A hole in the record': 'नोंदीतला एक खड्डा',
  'The whole list, one sheet': 'संपूर्ण यादी, एकाच शीटमध्ये',
  "Your outlet's own list, with your own dates on it":
    'तुमच्या पेट्रोल पंपाची स्वतःची यादी, तुमच्या स्वतःच्या तारखांसह',
  'Every product its own figure, every load its own':
    'प्रत्येक उत्पादनाचा स्वतःचा आकडा, प्रत्येक लोडचा स्वतःचा',
  'degrees — one yardstick for all': 'अंश — सर्वांसाठी एकच मापदंड',
  'The invoice figure': 'इन्व्हॉइसमधील आकडा',
  'On one product line': 'एका उत्पादन लाइनवर',
  'Calibrated instruments': 'कॅलिब्रेट केलेली उपकरणे',
  'Written up afterwards': 'नंतर लिहून ठेवलेले',
  'The invoice figure and your reading, side by side':
    'इन्व्हॉइसमधील आकडा आणि तुमचे रीडिंग, शेजारी शेजारी',
  'A settled tank': 'स्थिर झालेली टाकी',
  'over, in a single morning': 'पूर्ण, एकाच सकाळी',
  'The arithmetic of one closed day': 'एका बंद झालेल्या दिवसाचे गणित',
  'Two false lines': 'दोन चुकीच्या ओळी',
  "Every day's arithmetic, on your phone": 'रोजचे गणित, तुमच्या फोनवर',
  'Money in the account': 'खात्यातील पैसे',
  'days to deposit': 'जमा करण्यासाठी लागणारे दिवस',
  'These count as holidays': 'या सुट्ट्या म्हणून धरल्या जातात',
  'Credit taken': 'घेतलेले क्रेडिट',
  'Nobody reminds you': 'कोणीही आठवण करून देत नाही',
  'On your phone daily: how much, and by when': 'रोज तुमच्या फोनवर: किती आणि कधीपर्यंत',
  'Both arguments stop right here': 'दोन्ही वाद इथेच थांबतात',
  'points, for this one job': 'पॉइंट, याच एका कामासाठी',
  'Three jobs, one piece of paper': 'तीन कामे, एकच कागद',
  'Intact on every DU': 'प्रत्येक DU वर सुरक्षित',
  'You have it, but it is not shown': 'ते तुमच्याकडे आहे, पण दाखवले जात नाही',
  'The date, the seal check, and the proof': 'तारीख, सील तपासणी आणि पुरावा',
  'From one working pump’s own sheet': 'एका चालू पेट्रोल पंपाच्या स्वतःच्या शीटवरून',
  'Wipe the electrical panel': 'इलेक्ट्रिकल पॅनल पुसा',
  'To do it': 'हे करण्यासाठी',
  'condition that can stop supply': 'पुरवठा थांबवू शकणारी स्थिती',
  'The proof was never kept': 'पुरावा कधीच ठेवला गेला नाही',
  'When it was done, by whom, and where the proof is': 'ते कधी केले, कोणी केले आणि पुरावा कुठे आहे',
  'permissible on tank stock': 'टाकीच्या स्टॉकवर परवानगी असलेले',
  'From the old date': 'जुन्या तारखेपासून',
  'What Form SL.5(R) carries': 'Form SL.5(R) मध्ये काय असते',
  'The report’s day': 'रिपोर्टचा दिवस',
  'The date was never moved': 'तारीख कधीच बदलली गेली नाही',
  'New date, new dip, new readings — done for you':
    'नवी तारीख, नवा डिप, नवे रीडिंग — तुमच्यासाठी आम्ही करतो',
  'Invoice vs dip': 'इन्व्हॉइस विरुद्ध डिप',
  'On the invoice': 'इन्व्हॉइसवर',
  'the gap on that one load': 'त्या एका लोडमधील तफावत',
  'Pick one basis and keep it': 'एक आधार निवडा आणि तोच ठेवा',
  'Invoice litres in the book': 'रजिस्टरमधील इन्व्हॉइस लिटर',
  'Every load, one consistent basis': 'प्रत्येक लोड, एकच आधार',
  'What you assume': 'तुम्ही काय गृहीत धरता',
  'kinds of line on one account': 'एकाच खात्यावरील ओळींचे प्रकार',
  'Not fuel, still on the account': 'इंधन नाही, तरीही खात्यावर',
  'One name, a hundred and fifty fold difference': 'एकच नाव, दीडशे पटींचा फरक',
  'Mark the fuel bills': 'इंधनाची बिले चिन्हांकित करा',
  'You matched only two things': 'तुम्ही फक्त दोनच गोष्टी जुळवल्या',
  'Every line named, in your own language': 'प्रत्येक ओळीला नाव, तुमच्या स्वतःच्या भाषेत',
  'times a year': 'वर्षातून इतक्या वेळा',
  'Run the drill': 'ड्रिल करा',
  'Drill done, not filed': 'ड्रिल झाले, फाइल केले नाही',
  'A drill usually means': 'ड्रिल म्हणजे सहसा',
  'The indent will not open': 'इंडेंट उघडणार नाही',
  'On your phone, before the date arrives': 'तारीख येण्यापूर्वी, तुमच्या फोनवर',
  'variation is permitted': 'तफावत मान्य आहे',
  'Stock over': 'स्टॉक जास्त',
  'When the stock is short': 'स्टॉक कमी पडतो तेव्हा',
  'Measure the tank': 'टाकी मोजा',
  'Found out far too late': 'खूप उशिरा कळले',
  'Your daily variation, on your phone': 'तुमची रोजची तफावत, तुमच्या फोनवर',
  'Two numbers on the slip': 'स्लिपवरील दोन आकडे',
  'Today − yesterday': 'आज − काल',
  'Both are saying the same thing': 'दोन्ही एकच सांगत आहेत',
  'One digit, misread': 'एक अंक, चुकीचा वाचला',
  'Keep these three in mind': 'या तीन गोष्टी लक्षात ठेवा',
  'And today can never read lower than yesterday':
    'आणि आजचे रीडिंग कधीच कालच्यापेक्षा कमी असू शकत नाही',
  'A wrong digit caught before it is written down': 'चुकीचा अंक लिहिण्यापूर्वीच पकडला जातो',
  'Shift closed first': 'आधी शिफ्ट बंद करा',
  'Shift closed': 'शिफ्ट बंद झाली',
  'The signs to look for': 'पाहायची चिन्हे',
  'Correcting it day by day': 'दिवसेंदिवस दुरुस्त करणे',
  'Patched every day': 'रोज ठिगळ लावलेले',
  'The daily figures, and the reason one looks wrong':
    'रोजचे आकडे, आणि एखादा चुकीचा का दिसतो त्याचे कारण',
  'jobs, each written down by name': 'कामे, प्रत्येक नावानिशी लिहिलेले',
  'Seven groups': 'सात गट',
  'Job done': 'काम पूर्ण',
  'What sets the value': 'मूल्य कशावरून ठरते',
  'A third way: per vehicle, per tank, or per ₹1,000 of sales':
    'तिसरा मार्ग: प्रति वाहन, प्रति टाकी किंवा प्रत्येक ₹1,000 च्या विक्रीमागे',
  '“Other work” — which work?': '“इतर काम” — कोणते काम?',
  'The list, ready and yours to change': 'यादी तयार आहे, तुम्ही ती बदलू शकता',
  'Two allowances, not one': 'एक नाही, दोन भत्ते',
  'The gap between them is the variation': 'त्या दोघांमधील फरक म्हणजे तफावत',
  'allowed on the stock in the tank': 'टाकीतील स्टॉकवर परवानगी असलेले',
  'The evaporation and handling allowance': 'बाष्पीभवन आणि हाताळणी भत्ता',
  'When the second one applies': 'दुसरा भत्ता कधी लागू होतो',
  '4% of stock': 'स्टॉकच्या 4%',
  'The band is not the same both ways': 'मर्यादा दोन्ही बाजूंनी सारखी नाही',
  'Your daily variation, with the band already worked out': 'तुमची रोजची तफावत, मर्यादा आधीच काढून',
  'conditions, before every load': 'अटी, प्रत्येक लोडच्या आधी',
  'The seven': 'सात अटी',
  'Either way, it starts with something you can do today':
    'कसेही असले तरी, सुरुवात आज करता येईल अशा गोष्टीने होते',
  'One condition open': 'एक अट बाकी आहे',
  'You find out once it is late': 'उशीर झाल्यावरच तुम्हाला कळते',
  'Which condition is open, in plain words': 'कोणती अट बाकी आहे, सोप्या शब्दांत',
  'Which day is the tanker?': 'टँकर कोणत्या दिवसाचा?',
  'One tanker, two dates': 'एक टँकर, दोन तारखा',
  'Tanker emptied': 'टँकर रिकामा केला',
  'days, for a single tanker': 'दिवस, एका टँकरसाठी',
  'Count it on the day it was emptied': 'तो ज्या दिवशी रिकामा केला त्या दिवशी मोजा',
  'A different date each time': 'प्रत्येक वेळी वेगळी तारीख',
  'Every delivery, the same rule every time': 'प्रत्येक डिलिव्हरी, प्रत्येक वेळी तोच नियम',
  'Drawn into the measure': 'मापात घेतले',
  'Put back': 'परत ठेवले',
  'Four columns in the register': 'रजिस्टरमधील चार रकाने',
  'A shortage that was only test fuel': 'फक्त टेस्ट इंधनामुळे झालेली तूट',
  'Test fuel, kept in its own column': 'टेस्ट इंधन, त्याच्या वेगळ्या रकान्यात',
  'What has to be on show': 'काय दिसेल असे ठेवायला हवे',
  'papers that carry the most weight': 'सर्वात महत्त्वाची कागदपत्रे',
  'The list names both, separately': 'यादीत दोन्हींची नावे वेगवेगळी आहेत',
  'The sheets and the housekeeping': 'शीट आणि स्वच्छता',
  'Fill the sheets': 'शीट भरा',
  'Nobody rings you': 'तुम्हाला कोणी फोन करत नाही',
  'Every licence date, in one place': 'प्रत्येक परवान्याची तारीख, एकाच ठिकाणी',
  'Every tank, every day': 'प्रत्येक टाकी, रोज',
  'Paste on the rod': 'काठीवर पेस्ट लावा',
  'The tank dip': 'टाकीचे डिप',
  'You will not see it. It goes out anyway.': 'ते तुम्हाला दिसणार नाही. तरीही ते जाते.',
  'What goes into the register': 'रजिस्टरमध्ये काय लिहायचे',
  "Every tank's water dip, every single day": 'प्रत्येक टाकीचे पाण्याचे डिप, रोज, न चुकता',
  'windows of two hours each': 'प्रत्येकी दोन तासांच्या वेळा',
  'What one window records': 'एका वेळेत काय नोंदवायचे',
  'Water-finding paste': 'पाणी शोधणारी पेस्ट',
  'Inside the window': 'त्या वेळेत',
  'There is no undo': 'मागे घेता येत नाही',
  'Every window, in its own time': 'प्रत्येक वेळ, तिच्या स्वतःच्या वेळेत',
  'A short video': 'छोटा व्हिडिओ',
  'a photo': 'फोटो',
  'a video': 'व्हिडिओ',
  'a voice note': 'व्हॉइस नोट',
  'a document': 'कागदपत्र',
  'The portal answered in wording we could not read. Please check the portal yourself.':
    'पोर्टलने दिलेले उत्तर आम्हाला वाचता आले नाही. कृपया पोर्टल स्वतः तपासा.',
  'Place Servo mobil on the island': 'आयलंडवर Servo मोबिल ठेवा',
  'Display Servo mobil on island': 'आयलंडवर Servo मोबिल मांडा',
  'Remove Servo mobil from the island': 'आयलंडवरून Servo मोबिल काढा',
  'Store Servo mobil at night': 'रात्री Servo मोबिल आत ठेवा',
  'Sell Servo mobil (1 item)': 'Servo मोबिल विका (1 वस्तू)',
  'Sell Servo mobil': 'Servo मोबिल विका',
  'Send WhatsApp photos as required by MDG Services':
    'MDG Services च्या सांगण्यानुसार WhatsApp वर फोटो पाठवा',
  'Send WhatsApp photo to MDG': 'MDG ला WhatsApp वर फोटो पाठवा',
  'Tanker assigned — order {0}.': 'टँकर नेमला आहे — ऑर्डर {0}.',
  'Tanker assigned — your order.': 'टँकर नेमला आहे — तुमची ऑर्डर.',
  'A tanker had been assigned — order {0} (seen on the portal just now).':
    'टँकर नेमला गेला होता — ऑर्डर {0} (आत्ताच पोर्टलवर दिसले).',
  'A tanker had been assigned — your order (seen on the portal just now).':
    'टँकर नेमला गेला होता — तुमची ऑर्डर (आत्ताच पोर्टलवर दिसले).',
  '{0} tanker': '{0} टँकर',
  '{0} tankers': '{0} टँकर',
  'Filed {filed}.': '{filed} रोजी भरले.',
  'Your calibration subsidy claim for {en} needs a letter signed by you. We have made the letter for you — it is attached to this message.':
    '{en} साठीच्या तुमच्या कॅलिब्रेशन सबसिडी क्लेमसाठी तुम्ही सही केलेले पत्र लागते. आम्ही तुमच्यासाठी ते पत्र तयार केले आहे — ते या मेसेजसोबत जोडले आहे.',
  'Reminder — we are still waiting for your signed letter for the calibration claim ({en}).':
    'आठवण — कॅलिब्रेशन क्लेमसाठी ({en}) तुमच्या सही केलेल्या पत्राची आम्ही अजूनही वाट पाहत आहोत.',
  'Your order': 'तुमची ऑर्डर',
  '{0} thing left today': 'आज {0} काम बाकी आहे',
  '{0} things left today': 'आज {0} कामे बाकी आहेत',
  ' — {0} late': ' — {0} उशीर',
  'Valid till {expiresOn}.': '{expiresOn} पर्यंत वैध राहील.',
  'Please send {what} again. {reason}': 'कृपया {what} पुन्हा एकदा पाठवा. {reason}',
  'Short by: {rupees}': 'कमी रक्कम: {rupees}',
  'Filed {filed}. Next {next}.': '{filed} रोजी भरले आहे. पुढचे {next} रोजी.',
  'Started {start}': '{start} पासून सुरू झाले',
  'Filed {fmtDay}': '{fmtDay} रोजी भरले आहे',
  '{en}\nDownload the PDF from eMaaptaul, then tap “Choose file” below and pick that PDF. A photo of the paper cannot be used.':
    '{en}\neMaaptaul वरून PDF डाउनलोड करा, मग खाली “फाइल निवडा” दाबा आणि तीच PDF निवडा. कागदाचा फोटो वापरता येत नाही.',
  'Next check: {nextWords}': 'पुढची तपासणी: {nextWords}',
  'FY {financialYear}': 'आर्थिक वर्ष {financialYear}',
  'Filed, {fmtDay}': 'भरले आहे, {fmtDay}',
  'Before this: {fmtDay}': 'याआधी: {fmtDay}',
  'In {fmtSeconds} (expected {fmtSeconds2})': '{fmtSeconds} मध्ये (अपेक्षित {fmtSeconds2})',
  '+{more} more': 'आणखी +{more}',
  'Calibration subsidy claim {financialYear}: {fmtRs}':
    'कॅलिब्रेशन सबसिडी क्लेम {financialYear}: {fmtRs}',
  'Next: {nextDate}': 'पुढचे: {nextDate}',
  '…and {hidden} more.': '…आणि आणखी {hidden}.',
  '{no} is on the portal ({what}){status}; no tanker yet{checked}':
    '{no} पोर्टलवर आहे ({what}){status}; अजून टँकर नाही{checked}',
  'Your tanker plan is ready. {headlineSentences}':
    'तुमचा टँकर प्लॅन तयार आहे. {headlineSentences}',
  'Indian Oil portal': 'Indian Oil पोर्टल',
  'IndianOil will do it itself': 'IndianOil हे स्वतः करेल',
  'Welcome to Dealer Kavach': 'Dealer Kavach मध्ये स्वागत आहे',
  'Welcome to Kavach Shuruaat': 'Kavach Shuruaat मध्ये स्वागत आहे',
  'Enter your eMaaptaul login': 'तुमचे eMaaptaul लॉगिन टाका',
  'IndianOil declarations': 'IndianOil डिक्लेरेशन',
  'Kavach Shuruaat: looking after planners': 'Kavach Shuruaat: प्लॅनर्सची काळजी घेणे',
  'How Dealer Kavach works': 'Dealer Kavach कसे काम करते',
  'Getting started with Dealer Kavach': 'Dealer Kavach सुरू करणे',
  'Kavach photos': 'Kavach फोटो',
  'Khata Kavach: add a nozzle man': 'Khata Kavach: नोझल मॅन जोडा',
  'Khata Kavach: a wrong or forgotten PIN (Pump app)':
    'Khata Kavach: चुकीचा किंवा विसरलेला PIN (Pump ॲप)',
  'Khata Kavach Transporter: new phone, forgotten PIN, or a second pump’s link':
    'Khata Kavach Transporter: नवीन फोन, विसरलेला PIN किंवा दुसऱ्या पंपाची लिंक',
  'Khata Kavach Transporter: the pump’s link, the first time':
    'Khata Kavach Transporter: पंपाची लिंक, पहिल्यांदा',
  'Khata Kavach Transporter: read your account, the bill and every fill':
    'Khata Kavach Transporter: तुमचे खाते, बिल आणि प्रत्येक फिल वाचा',
  'Khata Kavach Transporter: add a manager and trucks':
    'Khata Kavach Transporter: मॅनेजर आणि ट्रक जोडा',
  'Khata Kavach Transporter: a tour of the app': 'Khata Kavach Transporter: ॲपची सफर',
  'Dealer Kavach: your code': 'Dealer Kavach: तुमचा कोड',
  'Your Dealer Kavach code': 'तुमचा Dealer Kavach कोड',
  'IndianOil contractor': 'IndianOil कंत्राटदार',
  'XtraMile diesel': 'XtraMile डिझेल',
  'IndianOil will do this itself': 'IndianOil हे स्वतः करेल',
  'The fee for Kavach Shuruaat has been removed': 'Kavach Shuruaat ची फी काढून टाकली आहे',
  'IndianOil says': 'IndianOil म्हणते',
  "IndianOil's own words": 'IndianOil चे स्वतःचे शब्द',
  'IndianOil portal': 'IndianOil पोर्टल',
  'IndianOil invoice': 'IndianOil इन्व्हॉइस',
  'IndianOil reference {ref}': 'IndianOil संदर्भ {ref}',
  'IndianOil reference ': 'IndianOil संदर्भ ',
  'Darpan reports': 'Darpan रिपोर्ट',
  'IndianOil\'s reason: "{reason}"': 'IndianOil चे कारण: "{reason}"',
  'IndianOil\'s reason: "{notExecutedReason}"': 'IndianOil चे कारण: "{notExecutedReason}"',
  'When the pump opens: Dealer Kavach': 'पंप सुरू होताना: Dealer Kavach',
  'The WhatsApp code, then his PIN': 'WhatsApp कोड, मग त्याचा PIN',
  'With a Paytm QR or soundbox at the pump, Paytm’s own list comes in even when the phone is off. MID and Merchant Key from Paytm for Business: Developer Settings, API Keys, Production; enter them, "Check and add", your PIN. The key only reads the list.':
    'पंपावर Paytm QR किंवा साउंडबॉक्स असेल तर फोन बंद असतानाही Paytm ची स्वतःची यादी येते. Paytm for Business मधून MID आणि Merchant Key घ्या: Developer Settings, API Keys, Production; ते टाका, "तपासा आणि जोडा", तुमचा PIN. ही की फक्त यादी वाचते.',
  'With MDG Services': 'MDG Services सोबत',
  'The lines that are not fuel': 'इंधन नसलेल्या ओळी',
  'Keep insulation mat in panel room': 'इन्सुलेशन मॅट पॅनल रूममध्ये ठेवा',
  'The last {n} {n2} on your account that were not fuel, not your deposit and not your card sales.':
    'तुमच्या खात्यावरील शेवटच्या {n} {n2}, ज्या इंधन, तुमची जमा रक्कम किंवा तुमची कार्ड विक्री नव्हत्या.',
  'The entries on your account {p} that were not fuel, not your deposit and not your card sales — {all} in all.':
    'तुमच्या खात्यावर {p} अशा नोंदी, ज्या इंधन, तुमची जमा रक्कम किंवा तुमची कार्ड विक्री नव्हत्या — एकूण {all}.',
  'Entry we do not know yet': 'आम्हाला अजून माहीत नसलेली नोंद',
  '{orderLabel} — the delivery date has passed, and the portal still says "ORDER NOT EXECUTED".':
    '{orderLabel} — डिलिव्हरीची तारीख निघून गेली आहे, आणि पोर्टलवर अजूनही "ORDER NOT EXECUTED" असे दिसते.',
  'A shortage that was never there': 'कधीच नसलेली तूट',
  'The insulation mat lies in front of the electrical panel. Photo shows the mat and the panel.':
    'इन्सुलेशन मॅट इलेक्ट्रिकल पॅनलसमोर असते. फोटोत मॅट आणि पॅनल दिसतात.',
  'HIGH SPEED DIESEL': 'हाय स्पीड डिझेल',
  'MOTOR SPIRIT': 'मोटर स्पिरिट',
  '1 ITEM NOT CLEAR': '1 आयटम स्पष्ट नाही',
  '{0} ITEMS NOT CLEAR': '{0} आयटम स्पष्ट नाहीत',
  '{name} has {points} points for {month}.': '{month} साठी {name} चे {points} पॉइंट आहेत.',
  'Your {paper} — valid till {expiry}.': 'तुमचे {paper} — {expiry} पर्यंत वैध.',
  'IndianOil holds {n} for you': 'IndianOil तुमच्यासाठी {n} ठेवते',
  'As of {when}': '{when} नुसार',
  '{a} to {b}': '{a} ते {b}',
  'Read from the IndianOil portal: {when}': 'IndianOil पोर्टलवरून घेतले: {when}',
  '{n} other entries: {money}': '{n} इतर नोंदी: {money}',
  '{kl} KL in all': 'एकूण {kl} KL',
  'Several logins use this mobile. Pick the one for your pump.':
    'या मोबाइलवर अनेक लॉगिन आहेत. तुमच्या पंपाचे निवडा.',
  'Add your portal logins': 'तुमचे पोर्टल लॉगिन जोडा',
  'Give your portal logins': 'तुमचे पोर्टल लॉगिन द्या',
  'What the bill is for, one link and one approval, then every month on the same date; the receipt and GST invoice in the app; stop autopay any time; if you are not happy, the first month comes back in full':
    'बिल कशासाठी आहे, एक लिंक आणि एक मंजुरी, मग दर महिन्याला त्याच तारखेला; पावती आणि GST इन्व्हॉइस ॲपमध्ये; ऑटोपे कधीही थांबवा; तुम्ही समाधानी नसाल तर पहिल्या महिन्याचे पैसे पूर्ण परत येतात',
  'The five setup steps in this chat: company, bill address, payment, logins, start. The bill arrives once the bill address is saved, and nothing waits for the payment: the logins step opens at once. Stuck? The team fills a step in with you on the phone.':
    'या चॅटमधील पाच सेटअप पायऱ्या: कंपनी, बिलाचा पत्ता, पेमेंट, लॉगिन, सुरुवात. बिलाचा पत्ता सेव्ह झाला की बिल येते, आणि कशालाच पेमेंटची वाट पाहावी लागत नाही: लॉगिन पायरी लगेच उघडते. अडकलात? टीम फोनवर तुमच्यासोबत पायरी भरते.',
  'Both portal logins': 'दोन्ही पोर्टल लॉगिन',
  'All logins in: the strip moves on': 'सर्व लॉगिन आले: पट्टी पुढे सरकते',
  'Step 4: Logins': 'पायरी 4: लॉगिन',
  'Five wrong PINs': 'पाच वेळा चुकीचा PIN',
  'Not happy: the first month back in full': 'समाधानी नसाल तर: पहिल्या महिन्याचे पूर्ण पैसे परत',
  '{n} day': '{n} दिवस',
  '{n} days': '{n} दिवस',
  '{n} nozzle': '{n} नोझल',
  '{n} nozzles': '{n} नोझल',
  '{n} point': '{n} पॉइंट',
  '{n} points': '{n} पॉइंट',
  '{n} min': '{n} मिनिट',
  '{n} s': '{n} सेकंद',
  'morning {time}': 'सकाळी {time}',
  'afternoon {time}': 'दुपारी {time}',
  'evening {time}': 'संध्याकाळी {time}',
  'night {time}': 'रात्री {time}',
  'for {fmtNozzles} ({each} each)': '{fmtNozzles} साठी (प्रत्येकी {each})',
  'Subsidy claim filed {fmtRs}, {fmtNozzles}': 'सबसिडी क्लेम भरला {fmtRs}, {fmtNozzles}',
  'Suggestion from the load plan ({planDay}){n2}: {linesText}':
    'लोड प्लॅननुसार सुचवलेले ({planDay}){n2}: {linesText}',
  'How many KL of {en}?': '{en} चे किती KL हवे आहेत?',
  'Please send the signed calibration claim letter ({en}) again. {reason}\n{en2}':
    'कृपया सही केलेले कॅलिब्रेशन क्लेम पत्र ({en}) पुन्हा पाठवा. {reason}\n{en2}',
  'Page from {portal}': '{portal} चे पेज',
  'A reminder — we have not received your last inspection report yet. Your stock variation sheet cannot be made without it, and your services start only after it.\n{en}\n{en2}':
    'एक आठवण — तुमचा शेवटचा निरीक्षण रिपोर्ट आम्हाला अजून मिळालेला नाही. त्याशिवाय तुमची स्टॉक व्हेरिएशन शीट बनवता येत नाही, आणि तुमच्या सेवा त्यानंतरच सुरू होतात.\n{en}\n{en2}',
  "To make your stock variation sheet we need your last inspection report — the paper the HPCL officer gave you after the pump's last inspection.\n{en}\n{en2}\nYour services start only after the report arrives.":
    'तुमची स्टॉक व्हेरिएशन शीट बनवण्यासाठी आम्हाला तुमचा शेवटचा निरीक्षण रिपोर्ट हवा आहे — पंपाच्या शेवटच्या निरीक्षणानंतर HPCL अधिकाऱ्याने तुम्हाला दिलेला कागद.\n{en}\n{en2}\nरिपोर्ट आल्यानंतरच तुमच्या सेवा सुरू होतात.',
  'That is: {fuels}': 'म्हणजे: {fuels}',
  ', for {when}': ', {when} साठी',
  'The earlier order{n1}{n2}: {linesText}': 'आधीची ऑर्डर{n1}{n2}: {linesText}',
  'A full tanker': 'पूर्ण टँकर',
  'Half a tanker': 'अर्धा टँकर',
  '{a} or {b}': '{a} किंवा {b}',
  '{no} has a tanker{n2} ({what}){checked}': '{no} साठी टँकर आहे{n2} ({what}){checked}',
  'We will keep trying until half an hour after your yes and tell you here. If it is urgent, you can place it on the portal yourself — then tell us here, so it is not placed twice.':
    'आम्ही तुमच्या हो नंतर अर्ध्या तासापर्यंत प्रयत्न करत राहू आणि तुम्हाला इथे सांगू. तातडीचे असेल तर तुम्ही स्वतः पोर्टलवर ऑर्डर लावू शकता — मग आम्हाला इथे सांगा, म्हणजे ती दोनदा लावली जाणार नाही.',
  'The last {0} entries on your account that were not fuel, not your deposit and not your card sales.':
    'तुमच्या खात्यावरील शेवटच्या {0} नोंदी, ज्या इंधन, तुमची जमा रक्कम किंवा तुमची कार्ड विक्री नव्हत्या.',
  'The last {0} entry on your account that were not fuel, not your deposit and not your card sales.':
    'तुमच्या खात्यावरील शेवटची {0} नोंद, जी इंधन, तुमची जमा रक्कम किंवा तुमची कार्ड विक्री नव्हती.',
  'Reference: {ref}.': 'संदर्भ: {ref}.',
  'Kavach: MDG noticed this on "{titleEn}":\n{note}':
    'Kavach: MDG च्या लक्षात आले, "{titleEn}" बाबत:\n{note}',
  'Order a tanker today': 'आज टँकर ऑर्डर करा',
  'Order {0} tankers today': 'आज {0} टँकर ऑर्डर करा',
  '{fuels} is running out': '{fuels} संपत आले आहे',
  '{fuels} are running out': '{fuels} संपत आले आहे',
  '{a} and {b}': '{a} आणि {b}',
  '{a}, {b} and {c}': '{a}, {b} आणि {c}',
  '{a}, {b}, {c} and {d}': '{a}, {b}, {c} आणि {d}',
  'the depot is closed on {days}': 'डेपो {days} रोजी बंद आहे',
  '{n1}, welcome to Kavach Shuruaat.\n\nAsk any question here about opening a petrol pump: land, distance rules, licences, dealer selection, building and commissioning. Answers come from the official rule books of the oil companies and the government. They are general guidance, not an approval: the oil company, PESO and the highway authority decide.\n\nA special sale is on: Kavach Shuruaat is free for a limited time. There is nothing to pay, and you can start asking now.':
    '{n1}, Kavach Shuruaat मध्ये तुमचे स्वागत आहे.\n\nपेट्रोल पंप सुरू करण्याबद्दल कोणताही प्रश्न इथे विचारा: जमीन, अंतराचे नियम, परवाने, डीलर निवड, बांधकाम आणि सुरू करणे. उत्तरे तेल कंपन्या आणि सरकारच्या अधिकृत नियमपुस्तिकांमधून येतात. हे सामान्य मार्गदर्शन आहे, मंजुरी नाही: तेल कंपनी, PESO आणि महामार्ग प्राधिकरण निर्णय घेतात.\n\nसध्या एक खास सेल सुरू आहे: Kavach Shuruaat मर्यादित काळासाठी मोफत आहे. काहीही भरायचे नाही, आणि तुम्ही आताच प्रश्न विचारायला सुरुवात करू शकता.',
  '{n1}, welcome to Kavach Shuruaat.\n\nAsk any question here about opening a petrol pump: land, distance rules, licences, dealer selection, building and commissioning. Answers come from the official rule books of the oil companies and the government. They are general guidance, not an approval: the oil company, PESO and the highway authority decide.\n\nThe plan is monthly, and it starts as soon as the first payment is done. The payment details have been sent to your WhatsApp and SMS.{en}':
    '{n1}, Kavach Shuruaat मध्ये तुमचे स्वागत आहे.\n\nपेट्रोल पंप सुरू करण्याबद्दल कोणताही प्रश्न इथे विचारा: जमीन, अंतराचे नियम, परवाने, डीलर निवड, बांधकाम आणि सुरू करणे. उत्तरे तेल कंपन्या आणि सरकारच्या अधिकृत नियमपुस्तिकांमधून येतात. हे सामान्य मार्गदर्शन आहे, मंजुरी नाही: तेल कंपनी, PESO आणि महामार्ग प्राधिकरण निर्णय घेतात.\n\nप्लॅन मासिक आहे, आणि पहिले पेमेंट झाल्यावर लगेच सुरू होतो. पेमेंटचे तपशील तुमच्या WhatsApp आणि SMS वर पाठवले आहेत.{en}',
  '{0} windows missed': '{0} वेळा चुकल्या',
  '{0} window missed': '{0} वेळ चुकली',
  'for {nozzlesIncluded} of {nozzleCount} nozzles ({each} each)':
    '{nozzleCount} पैकी {nozzlesIncluded} नोझलसाठी (प्रत्येकी {each})',
  '{fmtNum} rupees': '{fmtNum} रुपये',
  'People present {present}.': 'उपस्थित लोक {present}.',
  'Head count short {short}.': 'गणनेत {short} कमी.',
  'ran out {fmtDays} ago': '{fmtDays} पूर्वी संपले',
  'ends in {fmtDays}': '{fmtDays} नंतर संपते',
  '{name} of {vehicleReg} {when}.': '{vehicleReg} चे {name} {when}.',
  'Until {fmtDay}': '{fmtDay} पर्यंत',
  'and {more} more paper': 'आणि आणखी {more} कागदपत्र',
  'and {more} more papers': 'आणि आणखी {more} कागदपत्रे',
  'and {moreCount} more': 'आणि आणखी {moreCount}',
  'Tank Hisaab': 'टाकीचा हिशोब',
  'See tank hisaab': 'टाकीचा हिशोब पाहा',
  'The fuel adds up': 'तेलाचा हिशोब जुळतो',
  '{n} more than it should be': 'हिशोबापेक्षा {n} जास्त',
  'On this much sale, a loss of up to {n} is normal.': 'एवढ्या विक्रीवर {n} पर्यंत घट सामान्य आहे.',
  'Was in the tank': 'टाकीत होते',
  'Came by tanker': 'टँकरने आले',
  'Sold from the nozzles': 'नोझलमधून विकले',
  'Should be left': 'एवढे उरायला हवे होते',
  'Was left': 'एवढे उरले',
  'What is left in the tank matches the sum.': 'टाकीत उरलेले तेल हिशोबाशी जुळते.',
  'The tank has less fuel than it should.': 'टाकीत हिशोबापेक्षा कमी तेल आहे.',
  'The tank has more fuel than it should.': 'टाकीत हिशोबापेक्षा जास्त तेल आहे.',
  'Net difference': 'एकूण फरक',
  'Within normal loss (up to {n})': 'सामान्य घटीच्या आत ({n} पर्यंत)',
  'Normal loss is up to {n}': '{n} पर्यंत घट सामान्य असते',
  'This much extra is normal': 'एवढे जास्त असणे सामान्य आहे',
  'More than is normal': 'सामान्यपेक्षा जास्त आहे',
  'What was actually left?': 'खरे किती उरले?',
  'Should be left (calculated)': 'उरायला हवे होते (हिशोबाने)',
  'Actually left (dip)': 'खरे उरले (डिप)',
  Difference: 'फरक',
  'Your tanks': 'तुमच्या टाक्या',
  'Adds up': 'हिशोब जुळला',
  Extra: 'जास्त',
  '{n} tankers': '{n} टँकर',
  'Tankers and nozzles': 'टँकर आणि नोझल',
  'How Tank Hisaab works': 'टाकीचा हिशोब कसा होतो',
  'From one low point of the tank to the next': 'टाकीतले तेल कमी झाल्यापासून पुन्हा कमी होईपर्यंत',
  'Was in the tank + tanker invoices − nozzle sales':
    'टाकीत होते + टँकरचे इनव्हॉइस − नोझलची विक्री',
  'That is what should be left': 'एवढे तेल उरायला हवे',
  'We match it with the dip and show the difference': 'डिपशी जुळवून फरक दाखवतो',
  'Fuel used to test the nozzles is not counted as sold.': 'नोझल तपासणीचे तेल विक्रीत धरलेले नाही.',
  'Why it matters': 'हे का महत्त्वाचे आहे',
  'A tanker that is 50 to 100 litres short is easy to miss on a full tank, and it adds up over time. We match everything from IRAS daily, so you don’t have to.':
    'टँकर 50 ते 100 लिटर कमी आला तर भरलेल्या टाकीत कळत नाही, आणि हीच घट साठत जाते. आम्ही रोज IRAS वरून पूर्ण हिशोब जुळवतो, तुम्हाला काही करायचे नाही.',
  'Choose other dates': 'दुसरी तारीख निवडा',
  'Tank {tank}: its gauge is not giving a reading in IRAS, so its fuel cannot be matched.':
    'टाकी {tank}: हिचा गेज IRAS मध्ये रीडिंग देत नाही, म्हणून तेलाचा हिशोब जुळवता येत नाही.',
  'Tank {tank}: a tanker invoice is not entered in IRAS. Please enter it there and ask again.':
    'टाकी {tank}: एका टँकरचे इनव्हॉइस IRAS मध्ये भरलेले नाही. तिथे भरून पुन्हा विचारा.',
  'Tank {tank}: its newest figures in IRAS do not agree with each other, so we have not sent them.':
    'टाकी {tank}: IRAS मध्ये हिचे नवे आकडे एकमेकांशी जुळत नाहीत, म्हणून आम्ही पाठवले नाहीत.',
  'Tank {tank}: some of its latest sales may not have reached IRAS yet. Please ask again tomorrow.':
    'टाकी {tank}: हिची काही ताजी विक्री कदाचित अजून IRAS मध्ये पोहोचली नाही. उद्या पुन्हा विचारा.',
  'Tank {tank}: no result yet. It comes once the tank goes below {litres} L, is filled, and goes below it again.':
    'टाकी {tank}: अजून हिशोब झालेला नाही. टाकी {litres} L च्या खाली गेली, भरली आणि पुन्हा खाली गेली की होईल.',
  'This is the newest result, read from IRAS just now. A tank gets its next result when it runs low again.':
    'हा सर्वात नवा हिशोब आहे, आत्ताच IRAS पाहून केला. टाकी पुन्हा खाली झाली की तिचा पुढचा हिशोब होईल.',
  'We checked IRAS just now. There is no result to send yet.':
    'आम्ही आत्ताच IRAS पाहिले. पाठवण्यासारखा हिशोब अजून झालेला नाही.',
  'IRAS does not show a tank {tank} at your pump. Please check the tank number.':
    'IRAS मध्ये तुमच्या पंपावर टाकी {tank} दिसत नाही. टाकीचा नंबर एकदा पाहून घ्या.',
  'IRAS is not opening properly right now, so we could not match your tanks. Please ask again in 10-15 minutes.':
    'IRAS आत्ता नीट उघडत नाही, म्हणून टाकीचा हिशोब जुळवता आला नाही. 10-15 मिनिटांनी पुन्हा विचारा.',
  'IRAS did not accept your login, so we could not match your tanks. We will look into it and tell you here.':
    'IRAS ने तुमचे लॉगिन स्वीकारले नाही, म्हणून टाकीचा हिशोब जुळवता आला नाही. आम्ही पाहून इथेच सांगतो.',
  'We have already checked your tanks on IRAS many times today. Please ask again tomorrow.':
    'आज IRAS वर तुमच्या टाक्या खूप वेळा पाहिल्या आहेत. उद्या पुन्हा विचारा.',
  'We are still reading the past month of your pump from IRAS. Please ask again in an hour.':
    'आम्ही अजून IRAS वरून तुमच्या पंपाचा मागचा महिना वाचत आहोत. एका तासाने पुन्हा विचारा.',
  'Tankers in between': 'मधल्या काळात आलेले टँकर',
  'Sold from each nozzle': 'प्रत्येक नोझलची विक्री',
  'This fuel either came short in the tanker or was lost after that. Please take the dip before and after the next tanker is unloaded.':
    'हे तेल एकतर टँकरमध्ये कमी आले किंवा त्यानंतर कमी झाले. पुढचा टँकर रिकामा करण्याआधी आणि नंतर डिप नक्की घ्या.',
  'This happens when a nozzle gives less than its meter shows, or a tanker brought more. Please check the nozzles with the 5 litre measure.':
    'एखादे नोझल मीटरपेक्षा कमी तेल देत असेल, किंवा टँकरमध्ये जास्त तेल आले असेल तर असे होते. नोझल 5 लिटरच्या मापाने तपासून घ्या.',
  'Tank {t}: the fuel adds up': 'टाकी {t}: हिशोब जुळतो',
  'Tank {t}: {n} short': 'टाकी {t}: {n} कमी',
  'Tank {t}: {n} extra': 'टाकी {t}: {n} जास्त',
  'This is more than the normal loss. Please look at the report.':
    'ही सामान्य घटीपेक्षा जास्त आहे. रिपोर्ट पाहा.',
  'Please get the nozzles checked. The report has the details.':
    'नोझल तपासून घ्या. रिपोर्टमध्ये सगळी माहिती आहे.',
  'We checked tank {tank} ({fuel}). {litres} L is missing. Please look at the report.':
    'टाकी {tank} ({fuel}) चा हिशोब जुळवला आहे. {litres} लिटर तेल कमी आहे. रिपोर्ट पाहा.',
  'We checked tank {tank} ({fuel}). It has {litres} L more than it should. Please look at the report.':
    'टाकी {tank} ({fuel}) चा हिशोब जुळवला आहे. हिशोबापेक्षा {litres} लिटर तेल जास्त आहे. रिपोर्ट पाहा.',
  'We checked tank {tank} ({fuel}). The fuel adds up, nothing is short.':
    'टाकी {tank} ({fuel}) चा हिशोब जुळवला आहे. तेल पूर्ण आहे, काहीही कमी नाही.',
  'Please check the date once more': 'कृपया तारीख पुन्हा एकदा तपासा',
  'Please check the fuel once more': 'कृपया इंधन पुन्हा एकदा तपासा',
  'Please check the quantity once more': 'कृपया मात्रा पुन्हा एकदा तपासा',
  'Please check the tanker once more': 'कृपया टँकर पुन्हा एकदा तपासा',
  'Please check the split load once more': 'कृपया स्प्लिट लोड पुन्हा एकदा तपासा',
  'Please check the pump once more': 'कृपया पेट्रोल पंप पुन्हा एकदा तपासा',
  'Please check the order once more': 'कृपया ऑर्डर पुन्हा एकदा तपासा',
  'The last credit report ({when}) showed {left} left; this order is at least {cost} — it goes through only if the money is in':
    'शेवटच्या क्रेडिट रिपोर्टमध्ये ({when}) {left} उरले होते; ही ऑर्डर कमीत कमी {cost} ची आहे — पैसे जमा असतील तरच ती दिली जाईल',
  'Since the last credit report ({when}), orders worth {used} have been placed — about {left} is left; this order is at least {cost} — it goes through only if the money is in':
    'शेवटच्या क्रेडिट रिपोर्टनंतर ({when}) {used} च्या ऑर्डर दिल्या गेल्या आहेत — आता सुमारे {left} उरले आहेत; ही ऑर्डर कमीत कमी {cost} ची आहे — पैसे जमा असतील तरच ती दिली जाईल',
  'Credit lifted — try again': 'क्रेडिटवरील रोक हटली — पुन्हा प्रयत्न करा',
  'Money is in — try again': 'पैसे जमा झाले — पुन्हा प्रयत्न करा',
  'The portal did not take the order — IndianOil is holding your credit.':
    'पोर्टलने ऑर्डर घेतली नाही — IndianOil ने तुमचे क्रेडिट रोखून ठेवले आहे.',
  'Get the review done with your sales officer, then try again.':
    'तुमच्या सेल्स ऑफिसरकडून रिव्ह्यू करून घ्या, मग पुन्हा प्रयत्न करा.',
};
