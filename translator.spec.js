const { test, expect } = require('@playwright/test');
async function getSinhalaOutput(page, inputText) {
  await page.goto('https://www.swifttranslator.com/');
  await page.locator('textarea').first().fill(inputText);
  const outputArea = page.locator('div.bg-slate-50');
  await page.waitForFunction(
    (selector) => document.querySelector(selector).innerText.trim().length > 0,
    'div.bg-slate-50'
  );
  const result = await outputArea.innerText();
  return result.trim();
}


test('Pos_Fun_0001 - Simple daily sentence', async ({ page }) => {
  const input = 'mama heta paasal yanavaa.';
  const expected = 'මම හෙට පාසල් යනවා.';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('මම හෙට පාසල් යනවා');
  console.log(`Input: ${input} | Actual: ${actual}`);
});

test('Pos_Fun_0002 - compound sentence translation', async ({ page }) => {
  const input = 'api kaeema kaala iitapasse gedhara yamu.';
  const expected = 'අපි කෑම කාල ඊටපස්සෙ ගෙදර යමු';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('අපි කෑම කාල ඊටපස්සෙ ගෙදර යමු');
  console.log(`Input: ${input} | Actual: ${actual}`);
});

test('Pos_Fun_0003- request translation ', async ({ page }) => {
  const input = 'oyaage gedhara vaeda potha dhenna puLuvandha?';
  const expected = 'ඔයාගෙ ගෙදර වැඩ පොත දෙන්න පුළුවන්ද?';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('ඔයාගෙ ගෙදර වැඩ පොත දෙන්න පුළුවන්ද?');
  console.log(`Input: ${input} | Actual: ${actual}`);
});

test('Pos_Fun_0004- Question translation', async ({ page }) => {
  const input = 'mevara oba landanayata aavee bohoma kaalayakata pasuvadha?';
  const expected = 'මෙවර ඔබ ලන්ඩනයට ආවේ බොහොම කාලයකට පසුවද?';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('මෙවර ඔබ ලන්ඩනයට ආවේ බොහොම කාලයකට පසුවද?');
  console.log(`Input: ${input} | Actual: ${actual}`);
});

test('Pos_Fun_0005- Greeting', async ({ page }) => {
  const input = 'suba udhaeesanak mahathmayaa!';
  const expected = 'සුබ උදෑසනක් මහත්මයා!';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('සුබ උදෑසනක් මහත්මයා!');
  console.log(`Input: ${input} | Actual: ${actual}`);
});

test('Pos_Fun_0006- Command translation ', async ({ page }) => {
  const input = 'mahathvaruni,karunaakaralaa obage asun valin hidhaganna.';
  const expected = 'මහත්වරුනි,කරුනාකරලා ඔබගෙ අසුන් වලින් හිදගන්න.';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('මහත්වරුනි,කරුනාකරලා ඔබගෙ අසුන් වලින් හිදගන්න.');
  console.log(`Input: ${input} | Actual: ${actual}`);
});

test('Pos_Fun_0007- response for the Questions', async ({ page }) => {
  const input = 'aeththenma ov.';
  const expected = 'ඇත්තෙන්ම ඔව්.';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('ඇත්තෙන්ම ඔව්');
  console.log(`Input: ${input} | Actual: ${actual}`);
});

test('Pos_Fun_0008- compound sentense', async ({ page }) => {
  const input = 'oyaa geettuva lagata aavoth mata paarsal eka dhenna puluvan.';
  const expected = 'ඔයා ගේට්ටුව ලගට ආවොත් මට පාර්සල් එක දෙන්න පුලුවන්. ';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('ඔයා ගේට්ටුව ලගට ආවොත් මට පාර්සල් එක දෙන්න පුලුවන්.');
  console.log(`Input: ${input} | Actual: ${actual}`);
});

test('Pos_Fun_0009- positive sentense form', async ({ page }) => {
  const input = 'ov mahathmaya. mama eeka sathutin karannam.';
  const expected = 'ඔව් මහත්මය. මම ඒක සතුටින් කරන්නම්.';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('ඔව් මහත්මය. මම ඒක සතුටින් කරන්නම්.');
  console.log(`Input: ${input} | Actual: ${actual}`);
});

test('Pos_Fun_0010- negative sentense form', async ({ page }) => {
  const input = 'baehae, mata baee eeka karanna';
  const expected = 'බැහැ, මට බෑ ඒක කරන්න';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('බැහැ, මට බෑ ඒක කරන්න');
  console.log(`Input: ${input} | Actual: ${actual}`);
});

 test('Pos_Fun_0011- Informal phrasing ', async ({ page }) => {
  const input = 'eeyi,ooka meheta dhaapan';
  const expected = 'ඒයි,ඕක මෙහෙට දාපන්';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('ඒයි,ඕක මෙහෙට දාපන්');
  console.log(`Input: ${input} | Actual: ${actual}`);
 });

 test('Pos_Fun_0012- Converting request', async ({ page }) => {
  const input = 'obata haeki veevidha me pavulvala pasubhima gaena apita sampuurna vistharayak karanna mahathmayaa?';
  const expected = 'ඔබට හැකි වේවිද මෙ පවුල්වල පසුබ්හිම ගැන අපිට සම්පූර්න විස්තරයක් කරන්න මහත්මයා?';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('ඔබට හැකි වේවිද මෙ පවුල්වල පසුබ්හිම ගැන අපිට සම්පූර්න විස්තරයක් කරන්න මහත්මයා?');
  console.log(`Input: ${input} | Actual: ${actual}`);
 });

 test('Pos_Fun_0013- convert repeated word expressions', async ({ page }) => {
  const input = 'baayi baayi,heta hamuvemu.';
  const expected = 'බායි බායි,හෙට හමුවෙමු.';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('බායි බායි,හෙට හමුවෙමු.');
  console.log(`Input: ${input} | Actual: ${actual}`);
 });

 test('Pos_Fun_0014- converting sentence technical terms and  question', async ({ page }) => {
  const input = 'mata oyaage Facebook username eka kiyanna puluvandha?';
  const expected = 'මට ඔයාගෙ Facebook username එක කියන්න පුලුවන්ද?';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('මට ඔයාගෙ Facebook username එක කියන්න පුලුවන්ද?');
  console.log(`Input: ${input} | Actual: ${actual}`);
 });

 test('Pos_Fun_0015- Sentence with common english words', async ({ page }) => {
  const input = 'api heta udheema university aevilla project eka gena visthara kathaa karagamu.';
  const expected = 'අපි හෙට උදේම university ඇවිල්ල project එක ගෙන විස්තර කතා කරගමු.';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('අපි හෙට උදේම university ඇවිල්ල project එක ගෙන විස්තර කතා කරගමු.');
  console.log(`Input: ${input} | Actual: ${actual}`);
 });

 test('Pos_Fun_0016- English abbreviations and short forms ', async ({ page }) => {
  const input = 'mama oyaata SMS ekak evvaa.';
  const expected = 'මම ඔයාට SMS එකක් එව්වා.';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('මම ඔයාට SMS එකක් එව්වා.');
  console.log(`Input: ${input} | Actual: ${actual}`);
 });


 test('Pos_Fun_0017- converting sentence which includes currency', async ({ page }) => {
  const input = 'magee salary eka Rs.5000 kin vaedi velaa.';
  const expected = 'මගේ salary එක Rs.5000 කින් වැඩි වෙලා.';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('මගේ salary එක Rs.5000 කින් වැඩි වෙලා.');
  console.log(`Input: ${input} | Actual: ${actual}`);
 });

 test('Pos_Fun_0018- Sentence with date', async ({ page }) => {
  const input = 'ee 1890 vasare okthoombar maasaye aga Bhaagaye dhinayaki.';
  const expected = 'ඒ 1890 වසරෙ ඔක්තෝම්බර් මාසයෙ අග භාගයෙ දිනයකි.';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('ඒ 1890 වසරෙ ඔක්තෝම්බර් මාසයෙ අග භාගයෙ දිනයකි.');
  console.log(`Input: ${input} | Actual: ${actual}`);
 });

 test('Pos_Fun_0019-Slang and colloquial phrasing ', async ({ page }) => {
  const input = 'dheyiyo saakki!mata kaegaesuni.';
  const expected = 'දෙයියො සාක්කි!මට කැගැසුනි.';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('දෙයියො සාක්කි!මට කැගැසුනි.');
  console.log(`Input: ${input} | Actual: ${actual}`);
 });
 
 test('Pos_Fun_0020-sentences with multiple lines ', async ({ page }) => {
  const input = 'mama   cricket   sellam   karanna   yanavaa.';
  const expected = 'මම   cricket   සෙල්ලම්   කරන්න   යනවා.';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('මම   cricket   සෙල්ලම්   කරන්න   යනවා.');
  console.log(`Input: ${input} | Actual: ${actual}`);
 });

 test('Pos_Fun_0021-paragraph translation', async ({ page }) => {
  const input = 'paasal yana mulma dhavasa aadharaNiiya dhuu dharuvange jiivithaye sundhara sihivatanayak lesin sanituhan vanu dhaekiima apa paethuma yaeyii agaemathi harini amarasuuriya niveedhanayak nikuth karamin pavasayi.';
  const expected = 'පාසල් යන මුල්ම දවස ආදරණීය දූ දරුවන්ගෙ ජීවිතයෙ සුන්දර සිහිවටනයක් ලෙසින් සනිටුහන් වනු දැකීම අප පැතුම යැයී අගැමති හරිනි අමරසූරිය නිවේදනයක් නිකුත් කරමින් පවසයි.';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('පාසල් යන මුල්ම දවස ආදරණීය දූ දරුවන්ගෙ ජීවිතයෙ සුන්දර සිහිවටනයක් ලෙසින් සනිටුහන් වනු දැකීම අප පැතුම යැයී අගැමති හරිනි අමරසූරිය නිවේදනයක් නිකුත් කරමින් පවසයි.');
  console.log(`Input: ${input} | Actual: ${actual}`);
 });

 test('Pos_Fun_0022-future tense sentence ', async ({ page }) => {
  const input = 'api heta udheema gamata yanna pitath venavaa.';
  const expected = 'අපි හෙට උදේම ගමට යන්න පිටත් වෙනවා.';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('අපි හෙට උදේම ගමට යන්න පිටත් වෙනවා.');
  console.log(`Input: ${input} | Actual: ${actual}`);
 });

 
 test('Pos_Fun_0023-places and common english words', async ({ page }) => {
  const input = 'meeting eka thiyenne jaffna office ekee.';
  const expected = 'meeting එක තියෙන්නෙ jaffna office එකේ.';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('meeting එක තියෙන්නෙ jaffna office එකේ.');
  console.log(`Input: ${input} | Actual: ${actual}`);
 });

 test('Pos_Fun_0024-Sentence containing punctuation marks ', async ({ page }) => {
  const input = '"kisima virudhDhathvayak naee" mqq kivvaa.';
  const expected = '"කිසිම විරුද්ධත්වයක් නෑ" මං කිව්වා.';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('"කිසිම විරුද්ධත්වයක් නෑ" මං කිව්වා.');
  console.log(`Input: ${input} | Actual: ${actual}`);
 });

//Negative test cases

test('Neg_Fun_001-missing spacese sentence', async ({ page }) => {
  const input = 'mamapaasalyanavaa.';
  const expected = 'මම පාසල් යනවා';
  
  const actual = await getSinhalaOutput(page, input);
  
  expect(actual).toContain('මම පාසල් යනවා');
  console.log(`Input: ${input} | Actual: ${actual}`);
 });

test('Neg_Fun_002 - Random keyboard inputs', async ({ page }) => {
  const input = 'asdfghjkl';
  const actual = await getSinhalaOutput(page, input);
  expect(actual).toBe(input); 
  
  console.log(`Input: ${input} | Actual: ${actual}`);
});

test('Neg_Fun_003 - Translating URL input ', async ({ page }) => {
  const input = 'https://youtu.be/zQp3EJgWEBc?list=RDGMEM_6azG-gbwFIpRtH6PATXiQ';
  const actual = await getSinhalaOutput(page, input);
  expect(actual).toBe(input);
});

test('Neg_Fun_004 - Handling multiple spaces', async ({ page }) => {
  const input = 'mama     yanavaa';
  const actual = await getSinhalaOutput(page, input);
  expect(actual).toContain('මම යනවා');
});

test('Neg_Fun_005 - Uppercase Singlish sentence handling', async ({ page }) => {
  const input = 'API HETA HAWASA PANSAL YANAVA.';
  const actual = await getSinhalaOutput(page, input);
  expect(actual).toContain('අපි හෙට හවස පන්සල් යනවා.');
});

test('Neg_Fun_0006 - Converting Full English sentence', async ({ page }) => {
  const actual = await getSinhalaOutput(page, 'I am going home today');
  expect(actual).toBeTruthy();
});

test('Neg_Fun_0007 - Mixed Sinhala and Singlish sentence', async ({ page }) => {
  const actual = await getSinhalaOutput(page, 'මම iiye kolaBa giyaa.');
  expect(actual).toBeTruthy();
});

test('Neg_Fun_008 - Mixed-case Singlish compound sentence handling', async ({ page }) => {
  const input = 'Mamath AmmAth Gamee yanava.';
  const actual = await getSinhalaOutput(page, input);
  expect(actual).toContain('මමත් අම්මත් ගමේ යනව.');
});

test('Neg_Fun_009 -  English abbreviations and short forms', async ({ page }) => {
  const input = 'Mamath AmmAth Gamee yanava.';
  const actual = await getSinhalaOutput(page, input);
  expect(actual).toContain('මට facebook එකේ 5ක් followers ඉන්නව.');
});

test('Neg_Fun_010 - Leading and trailing spaces', async ({ page }) => {
  const input = '    api yanava    ';
  const actual = await getSinhalaOutput(page, input);
  expect(actual).toBe('අපි යනවා');
});

// UI Test Case
test('Pos_UI_0001 - Real-time Sinhala output updates automatically while typing', async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/');

  const inputBox = page.locator('textarea').first();
  const outputArea = page.locator('div.bg-slate-50');
  await inputBox.type('mama');
  await expect(outputArea).toContainText('මම');
  await inputBox.type(' dhaham paasal yanavaa.');
  await expect(outputArea).toContainText('දහම් පාසල් යනවා.');
  console.log('Pos_UI_0001 passed: Real-time Sinhala output update works correctly');
});


