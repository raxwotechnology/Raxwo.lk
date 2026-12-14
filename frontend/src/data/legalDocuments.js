const p = (text) => ({ type: 'p', text });
const ul = (...items) => ({ type: 'ul', items });
const ol = (...items) => ({ type: 'ol', items });

export const legalDocuments = {
  privacy: {
    en: {
      title: 'Privacy Policy',
      badge: 'Legal Information',
      heroIcon: 'shield',
      heading: ['Privacy', 'Policy'],
      description: 'Learn how we collect, use, and protect your personal information.',
      introduction: [p('At www.raxwo.lk, we are committed to protecting the privacy and security of our customers’ personal information. This Privacy Policy outlines how we collect, use, and safeguard your information when you visit or make a purchase on our website. By using our website, you consent to the practices described in this policy.')],
      sections: [
        {
          title: 'Information We Collect', icon: 'database', blocks: [
            p('When you visit our website, we may collect certain information about you, including:'),
            ul(
              'Personal identification information (such as your name, email address, and phone number) provided voluntarily by you during the registration or checkout process.',
              'Payment and billing information necessary to process your orders, including credit card details, which are securely handled by trusted third-party payment processors.',
              'Browsing information, such as your IP address, browser type, and device information, collected automatically using cookies and similar technologies.',
            ),
          ],
        },
        {
          title: 'Use of Information', icon: 'target', blocks: [
            p('We may use the collected information for the following purposes:'),
            ul(
              'To process and fulfill your orders, including shipping and delivery.',
              'To communicate with you regarding your purchases, provide customer support, and respond to inquiries or requests.',
              'To personalize your shopping experience and present relevant product recommendations and promotions.',
              'To improve our website, products, and services based on your feedback and browsing patterns.',
              'To detect and prevent fraud, unauthorized activities, and abuse of our website.',
            ),
          ],
        },
        {
          title: 'Information Sharing', icon: 'users', blocks: [
            p('We respect your privacy and do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except in the following circumstances:'),
            ul(
              'Trusted service providers: We may share your information with third-party service providers who assist us in operating our website, processing payments, and delivering products. These providers are contractually obligated to handle your data securely and confidentially.',
              'Legal requirements: We may disclose your information if required to do so by law or in response to valid legal requests or orders.',
            ),
          ],
        },
        {
          title: 'Data Security', icon: 'shield', blocks: [
            p('We implement industry-standard security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. However, please be aware that no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.'),
          ],
        },
        {
          title: 'Cookies and Tracking Technologies', icon: 'cookie', blocks: [
            p('We use cookies and similar technologies to enhance your browsing experience, analyze website traffic, and gather information about your preferences and interactions with our website. You have the option to disable cookies through your browser settings, but this may limit certain features and functionality of our website.'),
          ],
        },
        {
          title: 'Changes to the Privacy Policy', icon: 'bell', blocks: [
            p('We reserve the right to update or modify this Privacy Policy at any time. Any changes will be posted on this page with a revised “last updated” date. We encourage you to review this Privacy Policy periodically to stay informed about how we collect, use, and protect your information.'),
          ],
        },
        {
          title: 'Contact Us', icon: 'phone', blocks: [
            p('If you have any questions, concerns, or requests regarding our Privacy Policy or the handling of your personal information, please contact us using the information provided on our website.'),
          ],
        },
      ],
    },
    si: {
      title: 'පෞද්ගලිකත්ව ප්‍රතිපත්තිය',
      badge: 'නීතිමය තොරතුරු',
      heroIcon: 'shield',
      heading: ['පෞද්ගලිකත්ව', 'ප්‍රතිපත්තිය'],
      description: 'අපි ඔබේ පෞද්ගලික තොරතුරු රැස් කරන, භාවිත කරන සහ ආරක්ෂා කරන ආකාරය දැනගන්න.',
      introduction: [p('www.raxwo.lk හිදී, අපගේ පාරිභෝගිකයන්ගේ පෞද්ගලික තොරතුරුවල රහස්‍යභාවය සහ ආරක්ෂාව රැකීමට අපි කැපවී සිටිමු. ඔබ අපගේ වෙබ් අඩවියට පිවිසෙන විට හෝ එහි මිලදී ගැනීමක් කරන විට ඔබේ තොරතුරු රැස් කරන, භාවිත කරන සහ ආරක්ෂා කරන ආකාරය මෙම පෞද්ගලිකත්ව ප්‍රතිපත්තියෙන් පැහැදිලි කෙරේ. අපගේ වෙබ් අඩවිය භාවිත කිරීමෙන්, මෙම ප්‍රතිපත්තියේ විස්තර කර ඇති ක්‍රියාපටිපාටිවලට ඔබ එකඟ වේ.')],
      sections: [
        {
          title: 'අප රැස් කරන තොරතුරු', icon: 'database', blocks: [
            p('ඔබ අපගේ වෙබ් අඩවියට පිවිසෙන විට, පහත තොරතුරු ඇතුළුව ඔබ පිළිබඳ යම් තොරතුරු අපට රැස් කළ හැකිය:'),
            ul(
              'ලියාපදිංචි වීමේදී හෝ ඇණවුම අවසන් කිරීමේදී ඔබ ස්වේච්ඡාවෙන් ලබා දෙන නම, විද්‍යුත් තැපැල් ලිපිනය සහ දුරකථන අංකය වැනි පෞද්ගලික හඳුනාගැනීමේ තොරතුරු.',
              'ඔබේ ඇණවුම් සැකසීමට අවශ්‍ය ගෙවීම් සහ බිල්පත් තොරතුරු, විශ්වාසනීය තෙවන පාර්ශ්වීය ගෙවීම් සැකසුම්කරුවන් විසින් ආරක්ෂිතව හසුරුවන ක්‍රෙඩිට් කාඩ්පත් විස්තර ද ඇතුළුව.',
              'කුකීස් සහ සමාන තාක්ෂණයන් භාවිතයෙන් ස්වයංක්‍රීයව රැස් කරන ඔබේ IP ලිපිනය, බ්‍රවුසර වර්ගය සහ උපාංග තොරතුරු වැනි වෙබ් පිරික්සුම් තොරතුරු.',
            ),
          ],
        },
        {
          title: 'තොරතුරු භාවිතය', icon: 'target', blocks: [
            p('රැස් කරන ලද තොරතුරු පහත අරමුණු සඳහා අපට භාවිත කළ හැකිය:'),
            ul(
              'නැව්ගත කිරීම සහ බෙදාහැරීම ඇතුළුව ඔබේ ඇණවුම් සැකසීමට සහ ඉටු කිරීමට.',
              'ඔබේ මිලදී ගැනීම් සම්බන්ධයෙන් ඔබ සමඟ සන්නිවේදනය කිරීමට, පාරිභෝගික සහාය ලබා දීමට සහ විමසීම් හෝ ඉල්ලීම්වලට ප්‍රතිචාර දැක්වීමට.',
              'ඔබේ සාප්පු සවාරි අත්දැකීම ඔබට ගැළපෙන ලෙස සකස් කිරීමට සහ අදාළ නිෂ්පාදන නිර්දේශ හා ප්‍රවර්ධන ඉදිරිපත් කිරීමට.',
              'ඔබේ ප්‍රතිචාර සහ වෙබ් පිරික්සුම් රටා මත පදනම්ව අපගේ වෙබ් අඩවිය, නිෂ්පාදන සහ සේවා වැඩිදියුණු කිරීමට.',
              'අපගේ වෙබ් අඩවියේ වංචා, අනවසර ක්‍රියාකාරකම් සහ අයුතු භාවිතය හඳුනාගෙන වැළැක්වීමට.',
            ),
          ],
        },
        {
          title: 'තොරතුරු බෙදාගැනීම', icon: 'users', blocks: [
            p('අපි ඔබේ පෞද්ගලිකත්වයට ගරු කරමු. පහත අවස්ථා හැර, ඔබේ කැමැත්ත නොමැතිව ඔබේ පෞද්ගලික තොරතුරු තෙවන පාර්ශ්වයන්ට විකිණීම, හුවමාරු කිරීම හෝ වෙනත් ආකාරයකින් පවරා දීම අපි නොකරමු:'),
            ul(
              'විශ්වාසනීය සේවා සපයන්නන්: අපගේ වෙබ් අඩවිය පවත්වාගෙන යාම, ගෙවීම් සැකසීම සහ නිෂ්පාදන බෙදාහැරීම සඳහා සහාය වන තෙවන පාර්ශ්වීය සේවා සපයන්නන් සමඟ ඔබේ තොරතුරු අපට බෙදාගත හැකිය. ඔබේ දත්ත ආරක්ෂිතව සහ රහසිගතව හැසිරවීමට මෙම සපයන්නන් ගිවිසුම්ගතව බැඳී සිටිති.',
              'නීතිමය අවශ්‍යතා: නීතියෙන් අවශ්‍ය නම් හෝ වලංගු නීතිමය ඉල්ලීම් හෝ නියෝගවලට ප්‍රතිචාර වශයෙන් ඔබේ තොරතුරු අපට හෙළි කළ හැකිය.',
            ),
          ],
        },
        {
          title: 'දත්ත ආරක්ෂාව', icon: 'shield', blocks: [
            p('ඔබේ පෞද්ගලික තොරතුරු අනවසර ප්‍රවේශය, වෙනස් කිරීම, හෙළි කිරීම හෝ විනාශ කිරීමෙන් ආරක්ෂා කිරීමට අපි කර්මාන්ත ප්‍රමිතියට අනුකූල ආරක්ෂක පියවර ක්‍රියාත්මක කරමු. කෙසේ වෙතත්, අන්තර්ජාලය හරහා තොරතුරු සම්ප්‍රේෂණය කිරීමේ හෝ ඉලෙක්ට්‍රොනිකව ගබඩා කිරීමේ කිසිදු ක්‍රමයක් 100%ක් ආරක්ෂිත නොවන බවත්, සම්පූර්ණ ආරක්ෂාව සහතික කිරීමට අපට නොහැකි බවත් කරුණාවෙන් සලකන්න.'),
          ],
        },
        {
          title: 'කුකීස් සහ ලුහුබැඳීමේ තාක්ෂණයන්', icon: 'cookie', blocks: [
            p('ඔබේ වෙබ් පිරික්සුම් අත්දැකීම වැඩිදියුණු කිරීමට, වෙබ් අඩවියේ ගමනාගමනය විශ්ලේෂණය කිරීමට සහ අපගේ වෙබ් අඩවිය සමඟ ඔබේ මනාප හා අන්තර්ක්‍රියා පිළිබඳ තොරතුරු රැස් කිරීමට අපි කුකීස් සහ සමාන තාක්ෂණයන් භාවිත කරමු. ඔබේ බ්‍රවුසර සැකසුම් හරහා කුකීස් අක්‍රිය කිරීමට ඔබට හැකිය; එහෙත් එසේ කිරීමෙන් අපගේ වෙබ් අඩවියේ ඇතැම් විශේෂාංග හා ක්‍රියාකාරීත්වය සීමා විය හැකිය.'),
          ],
        },
        {
          title: 'පෞද්ගලිකත්ව ප්‍රතිපත්තියේ වෙනස්කම්', icon: 'bell', blocks: [
            p('ඕනෑම අවස්ථාවක මෙම පෞද්ගලිකත්ව ප්‍රතිපත්තිය යාවත්කාලීන කිරීමට හෝ වෙනස් කිරීමට අපි අයිතිය රඳවා ගනිමු. ඕනෑම වෙනසක් සංශෝධිත “අවසන් වරට යාවත්කාලීන කළ” දිනයක් සමඟ මෙම පිටුවේ පළ කරනු ලැබේ. අපි ඔබේ තොරතුරු රැස් කරන, භාවිත කරන සහ ආරක්ෂා කරන ආකාරය පිළිබඳව දැනුවත් වී සිටීමට මෙම ප්‍රතිපත්තිය වරින් වර පරීක්ෂා කරන ලෙස අපි ඔබට උනන්දු කරමු.'),
          ],
        },
        {
          title: 'අප අමතන්න', icon: 'phone', blocks: [
            p('අපගේ පෞද්ගලිකත්ව ප්‍රතිපත්තිය හෝ ඔබේ පෞද්ගලික තොරතුරු හැසිරවීම පිළිබඳව ඔබට ප්‍රශ්න, ගැටලු හෝ ඉල්ලීම් තිබේ නම්, අපගේ වෙබ් අඩවියේ ලබා දී ඇති තොරතුරු භාවිත කර අප අමතන්න.'),
          ],
        },
      ],
    },
  },
  terms: {
    en: {
      title: 'Terms & Conditions',
      badge: 'Legal Information',
      heroIcon: 'fileText',
      heading: ['Terms &', 'Conditions'],
      description: 'Understand the terms that govern your use of our website, products, and services.',
      introductionTitle: 'Introduction',
      introduction: [p('Welcome to www.raxwo.lk. These Terms and Conditions govern your use of our website and the purchase and sale of products from our platform. By accessing and using our website, you agree to comply with these terms. Please read them carefully before proceeding with any transactions.')],
      sections: [
        {
          title: 'Use of the Website', icon: 'globe', blocks: [ol(
            'You must be at least 4 years old to use our website or make purchases.',
            'You are responsible for maintaining the confidentiality of your account information, including your username and password.',
            'You agree to provide accurate and current information during the registration and checkout process.',
            'You may not use our website for any unlawful or unauthorized purposes.',
          )],
        },
        {
          title: 'Product Information and Pricing', icon: 'creditCard', blocks: [ol(
            'We strive to provide accurate product descriptions, images, and pricing information. However, we do not guarantee the accuracy or completeness of such information.',
            'Prices are subject to change without notice. Any promotions or discounts are valid for a limited time and may be subject to additional terms and conditions.',
          )],
        },
        {
          title: 'Orders and Payments', icon: 'fileText', blocks: [ol(
            'By placing an order on our website, you are making an offer to purchase the selected products.',
            'We reserve the right to refuse or cancel any order for any reason, including but not limited to product availability, errors in pricing or product information, or suspected fraudulent activity.',
            'You agree to provide valid and up-to-date payment information and authorize us to charge the total order amount, including applicable taxes and shipping fees, to your chosen payment method.',
            'We use trusted third-party payment processors to handle your payment information securely. We do not store or have access to your full payment details.',
          )],
        },
        {
          title: 'Shipping and Delivery', icon: 'truck', blocks: [ol(
            'We will make reasonable efforts to ensure timely shipping and delivery of your orders.',
            'Shipping and delivery times provided are estimates and may vary based on your location and other factors.',
          )],
        },
        {
          title: 'Returns and Refunds', icon: 'returns', blocks: [ol(
            'Our Returns and Refund Policy governs the process and conditions for returning products and seeking refunds. Please refer to the policy provided on our website for more information.',
          )],
        },
        {
          title: 'Intellectual Property', icon: 'package', blocks: [ol(
            'All content and materials on our website, including but not limited to text, images, logos, and graphics, are protected by intellectual property rights and are the property of www.raxwo.lk or its licensors.',
            'You may not use, reproduce, distribute, or modify any content from our website without our prior written consent.',
          )],
        },
        {
          title: 'Limitation of Liability', icon: 'scale', blocks: [ol(
            'In no event shall www.raxwo.lk, its directors, employees, or affiliates be liable for any direct, indirect, incidental, special, or consequential damages arising out of or in connection with your use of our website or the purchase and use of our products.',
            'We make no warranties or representations, express or implied, regarding the quality, accuracy, or suitability of the products offered on our website.',
          )],
        },
        {
          title: 'Amendments and Termination', icon: 'bell', blocks: [
            p('We reserve the right to modify, update, or terminate these Terms and Conditions at any time without prior notice. It is your responsibility to review these terms periodically for any changes.'),
          ],
        },
      ],
    },
    si: {
      title: 'නියම සහ කොන්දේසි',
      badge: 'නීතිමය තොරතුරු',
      heroIcon: 'fileText',
      heading: ['නියම සහ', 'කොන්දේසි'],
      description: 'අපගේ වෙබ් අඩවිය, නිෂ්පාදන සහ සේවා භාවිතයට අදාළ නියමයන් දැනගන්න.',
      introductionTitle: 'හැඳින්වීම',
      introduction: [p('www.raxwo.lk වෙත සාදරයෙන් පිළිගනිමු. මෙම නියම සහ කොන්දේසි අපගේ වෙබ් අඩවිය භාවිත කිරීම සහ අපගේ වේදිකාවෙන් නිෂ්පාදන මිලදී ගැනීම හා විකිණීම පාලනය කරයි. අපගේ වෙබ් අඩවියට පිවිස එය භාවිත කිරීමෙන්, මෙම නියමයන්ට අනුකූල වීමට ඔබ එකඟ වේ. කිසියම් ගනුදෙනුවකට පෙර කරුණාකර ඒවා ප්‍රවේශමෙන් කියවන්න.')],
      sections: [
        {
          title: 'වෙබ් අඩවිය භාවිතය', icon: 'globe', blocks: [ol(
            'අපගේ වෙබ් අඩවිය භාවිත කිරීමට හෝ මිලදී ගැනීම් කිරීමට ඔබ අවම වශයෙන් වයස අවුරුදු 4ක් විය යුතුය.',
            'ඔබේ පරිශීලක නාමය සහ මුරපදය ඇතුළු ගිණුම් තොරතුරුවල රහස්‍යභාවය පවත්වා ගැනීම ඔබේ වගකීම වේ.',
            'ලියාපදිංචි වීමේදී සහ ඇණවුම අවසන් කිරීමේදී නිවැරදි හා යාවත්කාලීන තොරතුරු ලබා දීමට ඔබ එකඟ වේ.',
            'නීතිවිරෝධී හෝ අවසර නොලත් කිසිදු අරමුණක් සඳහා අපගේ වෙබ් අඩවිය භාවිත කිරීමට ඔබට අවසර නැත.',
          )],
        },
        {
          title: 'නිෂ්පාදන තොරතුරු සහ මිල ගණන්', icon: 'creditCard', blocks: [ol(
            'නිවැරදි නිෂ්පාදන විස්තර, රූප සහ මිල තොරතුරු ලබා දීමට අපි උත්සාහ කරමු. කෙසේ වෙතත්, එම තොරතුරුවල නිවැරදිතාව හෝ සම්පූර්ණත්වය අපි සහතික නොකරමු.',
            'පූර්ව දැනුම්දීමකින් තොරව මිල ගණන් වෙනස් විය හැකිය. ඕනෑම ප්‍රවර්ධනයක් හෝ වට්ටමක් සීමිත කාලයකට වලංගු වන අතර අමතර නියම හා කොන්දේසිවලට යටත් විය හැකිය.',
          )],
        },
        {
          title: 'ඇණවුම් සහ ගෙවීම්', icon: 'fileText', blocks: [ol(
            'අපගේ වෙබ් අඩවියෙන් ඇණවුමක් කිරීමෙන්, තෝරාගත් නිෂ්පාදන මිලදී ගැනීමට ඔබ යෝජනාවක් ඉදිරිපත් කරයි.',
            'නිෂ්පාදන ලබාගත හැකි බව, මිල හෝ නිෂ්පාදන තොරතුරුවල දෝෂ, හෝ වංචනික ක්‍රියාකාරකම් පිළිබඳ සැකය ඇතුළු, නමුත් ඒවාට සීමා නොවන, ඕනෑම හේතුවක් මත ඇණවුමක් ප්‍රතික්ෂේප කිරීමට හෝ අවලංගු කිරීමට අපි අයිතිය රඳවා ගනිමු.',
            'වලංගු හා යාවත්කාලීන ගෙවීම් තොරතුරු ලබා දීමටත්, අදාළ බදු සහ නැව්ගත කිරීමේ ගාස්තු ඇතුළු සම්පූර්ණ ඇණවුම් මුදල ඔබ තෝරාගත් ගෙවීම් ක්‍රමයෙන් අය කිරීමට අපට අවසර දීමටත් ඔබ එකඟ වේ.',
            'ඔබේ ගෙවීම් තොරතුරු ආරක්ෂිතව හැසිරවීමට අපි විශ්වාසනීය තෙවන පාර්ශ්වීය ගෙවීම් සැකසුම්කරුවන් භාවිත කරමු. ඔබේ සම්පූර්ණ ගෙවීම් විස්තර අපි ගබඩා නොකරන අතර ඒවාට අපට ප්‍රවේශය ද නැත.',
          )],
        },
        {
          title: 'නැව්ගත කිරීම සහ බෙදාහැරීම', icon: 'truck', blocks: [ol(
            'ඔබේ ඇණවුම් නියමිත වේලාවට නැව්ගත කිරීමට සහ බෙදාහැරීමට අපි සාධාරණ උත්සාහයක් දරමු.',
            'සපයනු ලබන නැව්ගත කිරීමේ සහ බෙදාහැරීමේ කාලයන් ඇස්තමේන්තු පමණක් වන අතර ඔබේ ස්ථානය සහ වෙනත් සාධක අනුව වෙනස් විය හැකිය.',
          )],
        },
        {
          title: 'ආපසු ලබාදීම් සහ මුදල් ආපසු ගෙවීම්', icon: 'returns', blocks: [ol(
            'නිෂ්පාදන ආපසු ලබාදීමේ සහ මුදල් ආපසු ඉල්ලීමේ ක්‍රියාවලිය හා කොන්දේසි අපගේ ආපසු ලබාදීම් සහ මුදල් ආපසු ගෙවීමේ ප්‍රතිපත්තිය මඟින් පාලනය වේ. වැඩිදුර තොරතුරු සඳහා කරුණාකර අපගේ වෙබ් අඩවියේ සපයා ඇති එම ප්‍රතිපත්තිය බලන්න.',
          )],
        },
        {
          title: 'බුද්ධිමය දේපළ', icon: 'package', blocks: [ol(
            'අපගේ වෙබ් අඩවියේ ඇති පෙළ, රූප, ලාංඡන සහ ග්‍රැෆික්ස් ඇතුළු, නමුත් ඒවාට සීමා නොවන, සියලු අන්තර්ගතය හා ද්‍රව්‍ය බුද්ධිමය දේපළ අයිතිවාසිකම් මඟින් ආරක්ෂා වන අතර ඒවා www.raxwo.lk හෝ එහි බලපත්‍රලාභීන්ගේ දේපළ වේ.',
            'අපගේ පූර්ව ලිඛිත අවසරයකින් තොරව අපගේ වෙබ් අඩවියේ කිසිදු අන්තර්ගතයක් භාවිත කිරීමට, ප්‍රතිනිෂ්පාදනය කිරීමට, බෙදාහැරීමට හෝ වෙනස් කිරීමට ඔබට අවසර නැත.',
          )],
        },
        {
          title: 'වගකීම් සීමාව', icon: 'scale', blocks: [ol(
            'අපගේ වෙබ් අඩවිය භාවිත කිරීම හෝ අපගේ නිෂ්පාදන මිලදී ගැනීම හා භාවිත කිරීම හේතුවෙන් හෝ ඒවා සම්බන්ධයෙන් ඇතිවන කිසිදු සෘජු, වක්‍ර, අහඹු, විශේෂ හෝ ප්‍රතිවිපාකමය හානියක් සඳහා www.raxwo.lk, එහි අධ්‍යක්ෂවරුන්, සේවකයන් හෝ අනුබද්ධිත ආයතන කිසිදු අවස්ථාවක වගකිව යුතු නොවේ.',
            'අපගේ වෙබ් අඩවියේ ඉදිරිපත් කරන නිෂ්පාදනවල ගුණාත්මකභාවය, නිවැරදිතාව හෝ යෝග්‍යතාව සම්බන්ධයෙන් ප්‍රකාශිත හෝ ගම්‍ය කිසිදු වගකීමක් හෝ ප්‍රකාශයක් අපි ලබා නොදෙමු.',
          )],
        },
        {
          title: 'සංශෝධන සහ අවසන් කිරීම', icon: 'bell', blocks: [
            p('පූර්ව දැනුම්දීමකින් තොරව ඕනෑම අවස්ථාවක මෙම නියම සහ කොන්දේසි වෙනස් කිරීමට, යාවත්කාලීන කිරීමට හෝ අවසන් කිරීමට අපි අයිතිය රඳවා ගනිමු. ඕනෑම වෙනස්කමක් සඳහා මෙම නියමයන් වරින් වර පරීක්ෂා කිරීම ඔබේ වගකීම වේ.'),
          ],
        },
      ],
    },
  },
};
