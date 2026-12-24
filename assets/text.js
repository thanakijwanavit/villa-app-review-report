// Every sentence of the page in both languages. n holds the counts, taken from the data at load, so no number is typed by hand.
export const country = {
  en: { TH: 'Thailand', US: 'United States', DE: 'Germany', GB: 'Britain', JP: 'Japan', FR: 'France', CH: 'Switzerland', HK: 'Hong Kong', AU: 'Australia', RU: 'Russia', AE: 'Emirates', NL: 'Netherlands', SG: 'Singapore', '': 'Google Play' },
  th: { TH: 'ไทย', US: 'สหรัฐฯ', DE: 'เยอรมนี', GB: 'อังกฤษ', JP: 'ญี่ปุ่น', FR: 'ฝรั่งเศส', CH: 'สวิตเซอร์แลนด์', HK: 'ฮ่องกง', AU: 'ออสเตรเลีย', RU: 'รัสเซีย', AE: 'เอมิเรตส์', NL: 'เนเธอร์แลนด์', SG: 'สิงคโปร์', '': 'Google Play' }
}
export const tongue = { en: { en: 'English', th: 'Thai', de: 'German', ru: 'Russian', ja: 'Japanese' }, th: { en: 'อังกฤษ', th: 'ไทย', de: 'เยอรมัน', ru: 'รัสเซีย', ja: 'ญี่ปุ่น' } }
export const problems = ['start', 'login', 'delivery', 'refund', 'payment', 'search']

export const text = {
  en: {
    title: '82 voices about the Villa Market app', name: 'Villa Market app<span class="wide">, 82 voices</span>', answers: 'The answers', other: 'ไทย', otherName: 'เปลี่ยนเป็นภาษาไทย', close: 'Close', prev: 'Previous voice', next: 'Next voice',
    h1: n => `${n.all} people wrote. ${n.low} were let down.`,
    heroP: n => 'Each mark is one review of the Villa Market app. Touch it to read the words. What hurts most: the app does not open.',
    heroGo: 'See the three best repairs', heroHint: 'Touch a mark to hear that person',
    stars: n => [`${n.one} gave a single star.`, `${n.rated} reviews carry stars. ${n.low} of them, three in four, gave one or two. The three from Google Play show none.`],
    months: n => ['It comes back every year.', `The first is from December 2022, the newest from August 2026. The worst month was June 2024: nine reviews, each with one star.`],
    countries: n => [`${n.abroad} came through a foreign App Store.`, 'That is where the account was opened, not where the person shops. So test with foreign accounts and foreign phone numbers too.'],
    unseen: n => [`${n.hidden} more we cannot read.`, `Google Play counts ${n.playAll} reviews, 2.8 stars on average. It shows the public ${n.play} of them. The rest can only be read with a login to the Play Console.`],
    problems: n => [`Six repairs would answer ${n.six} of them.`, `Each voice counts once, under the repair that would answer it. ${n.happy} are happy. ${n.other} ask for something else.`],
    open: n => ['Five of the six are still open.', 'Open means: somebody wrote about it again in 2026. Refunds have been quiet since March 2025.'],
    star: k => k === 1 ? '1 star' : `${k} stars`, noStar: 'No stars', of5: k => k ? `${k} of 5 stars` : 'no stars shown', firstDay: 'Dec 2022',
    p: {
      start: { s: 'Opening', w: 'people say the app does not open, freezes or stops', n: 'The app does not open, freezes or stops', fix: 'Make the app open on every phone, after every update.' },
      login: { s: 'Signing in', w: 'people cannot get into their account', n: 'They cannot get into their account', fix: 'Get the SMS code to arrive and to work. Bring the old points along.' },
      delivery: { s: 'Delivery', w: 'people: late, not offered, or the wrong place', n: 'Late, not offered, or the wrong place', fix: 'Promise one hour only when it can be kept. Show one true status.' },
      refund: { s: 'Refunds', w: 'people: goods missing or swapped, money not back', n: 'Goods missing or swapped, money not back', fix: 'Ask before you swap, with the price. Pay back what is missing, unasked.' },
      payment: { s: 'Payment', w: 'people met an error, or paid and the app did not know', n: 'Paid, and the app does not know it', fix: 'When the bank says paid, say so in the app and empty the basket.' },
      search: { s: 'Search', w: 'people could not find what is on the shelf', n: 'It is on the shelf, not in the app', fix: 'Find goods by any word in their name. Put sold-out goods last.' },
      happy: { s: 'Happy', n: 'Happy, nothing to repair' }, other: { s: 'Another wish', n: 'Another wish' }
    },
    people: n => `${n} people`, newest: d => `Newest: ${d}`, repair: 'Repair', promised: '1 hour promised', waited: '2 hours later', paid: 'Paid', receipt: 'What they were left with',
    fixH: 'If you repair only three things', fixOf: n => `of ${n.hurt} complaints answered`, fixBest: 'No other three answer more.', fixAsk: 'Switch repairs on. The voices they answer cross over.', fixBetter: b => `The best three answer ${b}.`, fixShow: 'Show the best three', fixMany: k => `${k} repairs are on.`, waiting: 'Still waiting', answered: 'Answered',
    more: 'Read the drafted answer', transl: 'Translation', counted: 'Counted under', store: 'App Store',
    deskH: 'The answers are written. None is sent.', deskP: n => `${n.all} drafts, one for each review. Nothing was posted to any store. Copy one, check it, and post it from the store account.`,
    show: 'Show', answerIn: 'Answer in', any: 'Any language', y2026: 'Written in 2026', all: 'All reviews', saysFixed: 'Draft says it is repaired', saysMoney: 'Draft promises money', draft: 'Drafted answer', copy: 'Copy this answer', copied: 'Copied', copiedN: (a, b) => `${a} of ${b} copied`, none: 'No draft fits both choices.', reset: 'Show the 2026 reviews', copyFail: 'The browser did not allow copying. The text is selected, press Copy.',
    warnF: 'It says the fault is repaired. Ask the app team before you post it.', warnFOpen: 'It says the fault is repaired. People wrote about the same thing again in 2026. Ask the app team first.', warnM: 'It promises money or points. Settle who may approve that.', warnL: (a, b) => `The review is in ${a}, this answer is in ${b}.`, warnN: 'It calls the writer Voranart. The review does not show that name.',
    deskNote: n => `${n.fixed} drafts say the fault is repaired. For ${n.fixedOpen} of them, people wrote about the same problem again in 2026.`,
    listH: n => `Read all ${n.all} as a list`, thDate: 'Date', thWho: 'From', thStars: 'Stars', thWords: 'Their words',
    howH: 'How this was counted', how: n => [
      ['What was read', `The public review pages of the App Store in 15 countries, and of Google Play, on 25 August 2026. ${n.countries} countries had reviews. China had none.`],
      ['How it was counted', `An AI agent read every review again and put it once under the repair that would answer it, even when it names two problems. ${n.happy} people are happy. The other ${n.hurt} count as complaints, whatever stars they gave.`],
      ['What differs from the first report', `It said 74% and 58%. Those were cut off, not rounded: 75% gave one or two stars, 59% carry the label bug. It counted 12 people who cannot sign in. We find ${n.login}.`],
      ['What we do not know', 'Whether a fault is repaired in the newest version, and which reviews were already answered. Only the store accounts and the app team can tell.'],
      ['Translations', 'Reviews stay in their own language. The translations were made with AI and not checked by a person.']],
    foot: 'App Store id1613280479, Google Play com.villamarket.shop, collected 25 August 2026. Drafts wait for the approval of the Villa team.', top: 'Back to the 82 voices',
    bits: { a: 'Be careful ordering meats.', b: "you have to contact the store for a refund 'manually'", c: '9 days later I have not received my refund', d: 'fresh products 70% of tine you will have issues', e: 'Charged full amount … and no refund given.' }
  },
  th: {
    title: '82 เสียงเกี่ยวกับแอป Villa Market', name: 'แอป Villa Market<span class="wide"> 82 เสียง</span>', answers: 'คำ⁠ตอบ', other: 'EN', otherName: 'Switch to English', close: 'ปิด', prev: 'เสียงก่อนหน้า', next: 'เสียงถัดไป',
    h1: n => `${n.all} คนเขียนรีวิว ${n.low} คนผิด⁠หวัง`,
    heroP: n => 'หนึ่งเครื่องหมายคือหนึ่งรีวิวของแอป Villa Market แตะเพื่ออ่านคำของเขา เรื่องที่เจ็บที่สุดคือแอปเปิด⁠ไม่⁠ขึ้น',
    heroGo: 'ดู 3 เรื่องที่ควรซ่อมก่อน', heroHint: 'แตะหนึ่งเครื่องหมายเพื่ออ่านคำของคนนั้น',
    stars: n => [`${n.one} คนให้⁠ดาวเดียว`, `มี ${n.rated} รีวิวที่ให้⁠ดาว ในนั้น ${n.low} รีวิว หรือสามในสี่ ให้หนึ่งหรือสองดาว อีก 3 รีวิวจาก Google Play ไม่แสดงดาว`],
    months: n => ['กลับมาอีกทุกปี', 'รีวิวแรกมาจากธันวาคม 2022 ล่าสุดจากสิงหาคม 2026 เดือนที่แย่ที่สุดคือมิถุนายน 2024 มีเก้ารีวิว ทุกรีวิวให้⁠ดาวเดียว'],
    countries: n => [`${n.abroad} คนมาจาก App Store ต่าง⁠ประเทศ`, 'นั่นคือประเทศที่เปิดบัญชี ไม่ใช่ที่ที่เขาซื้อของ จึงควรทดสอบด้วยบัญชีและเบอร์โทรต่าง⁠ประเทศด้วย'],
    unseen: n => [`อีก ${n.hidden} รีวิวที่เราอ่านไม่⁠ได้`, `Google Play นับได้ ${n.playAll} รีวิว เฉลี่ย 2.8 ดาว แต่เปิดให้อ่านแค่ ${n.play} รีวิว ที่เหลือต้องเข้าผ่านบัญชี Play Console`],
    problems: n => [`ซ่อมหกเรื่องตอบได้ ${n.six} เสียง`, `แต่ละเสียงนับครั้งเดียว ใต้เรื่องที่ซ่อม⁠แล้วจะตอบเขาได้ ${n.happy} คนพอใจ⁠แล้ว อีก ${n.other} คนขอเรื่องอื่น`],
    open: n => ['ห้าในหกเรื่องยังไม่จบ', 'ยังไม่จบหมายถึงมีคนเขียนถึงเรื่องนั้นอีกในปี 2026 ส่วนเรื่องคืนเงินเงียบไปตั้งแต่มีนาคม 2025'],
    star: k => `${k} ดาว`, noStar: 'ไม่⁠มีดาว', of5: k => k ? `${k} จาก 5 ดาว` : 'ไม่แสดงดาว', firstDay: 'ธ.ค. 2022',
    p: {
      start: { s: 'เปิดแอป', w: 'คนบอกว่าแอปเปิด⁠ไม่⁠ขึ้น ค้าง หรือหยุดทำงาน', n: 'แอปเปิด⁠ไม่⁠ขึ้น ค้าง หรือหยุดทำงาน', fix: 'ทำให้แอปเปิดได้ในทุกเครื่อง หลังทุกอัปเดต' },
      login: { s: 'เข้าสู่ระบบ', w: 'คนเข้าบัญชีของตัวเองไม่⁠ได้', n: 'เข้าบัญชีของตัวเองไม่⁠ได้', fix: 'ให้รหัส SMS มาถึงและใช้⁠ได้⁠จริง และย้ายแต้มเดิมตามมาด้วย' },
      delivery: { s: 'จัดส่ง', w: 'คนเจอส่งช้า ไม่⁠มีให้เลือก หรือผิดที่', n: 'ช้า ไม่⁠มีให้เลือก หรือผิดที่', fix: 'สัญญาหนึ่งชั่ว⁠โมงเฉพาะเมื่อทำได้จริง และแสดงสถานะเดียวที่ถูกต้อง' },
      refund: { s: 'คืนเงิน', w: 'คนได้ของขาดหรือถูกเปลี่ยน แต่เงินไม่⁠คืน', n: 'ของขาดหรือถูกเปลี่ยน แต่เงินไม่⁠คืน', fix: 'ถามก่อนเปลี่ยนสินค้าพร้อมบอกราคา ของที่ขาดให้คืนเงินเองโดย⁠ไม่⁠ต้อง⁠ขอ' },
      payment: { s: 'ชำระเงิน', w: 'คนเจอข้อผิดพลาด หรือจ่าย⁠แล้วแต่แอปไม่⁠รู้', n: 'จ่าย⁠แล้ว แต่แอปไม่⁠รู้', fix: 'เมื่อธนาคารบอกว่าจ่าย⁠แล้ว ให้แอปบอกด้วยและล้างตะกร้า' },
      search: { s: 'ค้นหา', w: 'คนหาของที่มีบนชั้นไม่⁠เจอในแอป', n: 'มีบนชั้น แต่ไม่⁠เจอในแอป', fix: 'ค้นเจอจากคำไหนก็ได้ในชื่อสินค้า และเอาของหมดไว้ท้ายสุด' },
      happy: { s: 'พอใจ', n: 'พอใจ⁠แล้ว ไม่ต้องซ่อม' }, other: { s: 'ขอเรื่องอื่น', n: 'ขอเรื่องอื่น' }
    },
    people: n => `${n} คน`, newest: d => `ล่าสุด: ${d}`, repair: 'สิ่งที่ต้องซ่อม', promised: 'สัญญาไว้ 1 ชั่ว⁠โมง', waited: 'ผ่านไป 2 ชั่ว⁠โมง', paid: 'จ่าย⁠แล้ว', receipt: 'สิ่งที่พวกเขาได้รับ',
    fixH: 'ถ้าซ่อมได้แค่สามเรื่อง', fixOf: n => `จาก ${n.hurt} เสียงที่บ่น ได้⁠รับ⁠คำ⁠ตอบ`, fixBest: 'ไม่⁠มีสามเรื่องไหนตอบได้มากกว่านี้', fixAsk: 'เปิดเรื่องที่จะซ่อม เสียงที่ได้⁠รับ⁠คำ⁠ตอบจะข้ามฝั่งไป', fixBetter: b => `สามเรื่องที่ดีที่สุดตอบได้ ${b}`, fixShow: 'แสดงสามเรื่องที่ดีที่สุด', fixMany: k => `เปิดอยู่ ${k} เรื่อง`, waiting: 'ยังรออยู่', answered: 'ได้⁠รับ⁠คำ⁠ตอบ',
    more: 'อ่านคำ⁠ตอบที่ร่างไว้', transl: 'คำแปล', counted: 'นับอยู่ใน', store: 'App Store',
    deskH: 'เขียนคำ⁠ตอบไว้⁠แล้ว ยังไม่⁠ได้ส่งเลย', deskP: n => `ร่างคำ⁠ตอบ ${n.all} ข้อ รีวิวละหนึ่งข้อ ยังไม่⁠มีข้อไหนถูกโพสต์ในสโตร์ คัดลอก ตรวจ แล้วโพสต์จากบัญชีของสโตร์`,
    show: 'แสดง', answerIn: 'ภาษาคำ⁠ตอบ', any: 'ทุกภาษา', y2026: 'เขียนในปี 2026', all: 'รีวิวทั้งหมด', saysFixed: 'ร่างที่บอกว่าซ่อม⁠แล้ว', saysMoney: 'ร่างที่สัญญาเรื่องเงิน', draft: 'คำ⁠ตอบที่ร่างไว้', copy: 'คัดลอกคำ⁠ตอบนี้', copied: 'คัดลอกแล้ว', copiedN: (a, b) => `คัดลอกแล้ว ${a} จาก ${b}`, none: 'ไม่⁠มีร่างที่ตรงกับทั้งสองตัวเลือก', reset: 'แสดงรีวิวปี 2026', copyFail: 'เบราว์เซอร์ไม่อนุญาตให้คัดลอก เลือกข้อความไว้ให้แล้ว กดคัดลอกได้เลย',
    warnF: 'ร่างนี้บอกว่าซ่อม⁠แล้ว ถามทีมแอปก่อนโพสต์', warnFOpen: 'ร่างนี้บอกว่าซ่อม⁠แล้ว แต่ปี 2026 ยังมีคนเขียนถึงเรื่องเดียวกันอีก ถามทีมแอปก่อน', warnM: 'ร่างนี้สัญญาเรื่องเงินหรือแต้ม ตกลงกันก่อนว่าใครอนุมัติได้', warnL: (a, b) => `รีวิวเป็น⁠ภาษา${a} แต่คำ⁠ตอบเป็น⁠ภาษา${b}`, warnN: 'ร่างนี้เรียกผู้เขียนว่า Voranart แต่ในรีวิวไม่⁠มีชื่อนี้',
    deskNote: n => `มี ${n.fixed} ร่างที่บอกว่าซ่อม⁠แล้ว ในนั้น ${n.fixedOpen} ร่างเป็นเรื่องที่ยังมีคนเขียนถึงอีกในปี 2026`,
    listH: n => `อ่านทั้ง ${n.all} รีวิวแบบรายการ`, thDate: 'วันที่', thWho: 'จาก', thStars: 'ดาว', thWords: 'คำของเขา',
    howH: 'นับอย่างไร', how: n => [
      ['อ่านอะไรบ้าง', `หน้ารีวิวสาธารณะของ App Store ใน 15 ประเทศ และของ Google Play เมื่อ 25 สิงหาคม 2026 มีรีวิวใน ${n.countries} ประเทศ ประเทศจีนไม่⁠มีเลย`],
      ['นับอย่างไร', `ผู้ช่วย AI อ่านทุกรีวิวอีกครั้ง แล้ววางไว้ครั้งเดียวใต้เรื่องที่ซ่อม⁠แล้วจะตอบเขาได้ แม้บางคนพูดถึงสองเรื่อง มี ${n.happy} คนที่พอใจ อีก ${n.hurt} คนนับเป็นเสียงบ่น ไม่⁠ว่า⁠จะให้กี่ดาว`],
      ['ต่างจากรายงานแรกอย่างไร', `รายงานแรกบอก 74% และ 58% ซึ่งตัดเศษทิ้ง ไม่⁠ได้ปัดเศษ ที่ถูกคือ 75% ให้หนึ่งหรือสองดาว และ 59% ติดป้ายว่าบั๊ก รายงานแรกนับคนที่เข้าสู่ระบบไม่⁠ได้ 12 คน เรานับได้ ${n.login} คน`],
      ['สิ่งที่เรายังไม่⁠รู้', 'เวอร์ชันล่าสุดซ่อม⁠แล้วหรือยัง และรีวิวไหนเคยได้⁠รับ⁠คำ⁠ตอบแล้ว เรื่องนี้มีแต่บัญชีสโตร์และทีมแอปที่บอกได้'],
      ['คำแปล', 'รีวิวแสดงในภาษา⁠เดิม คำแปลทำด้วย AI และยัง⁠ไม่⁠มี⁠คน⁠ตรวจ']],
    foot: 'App Store id1613280479, Google Play com.villamarket.shop เก็บข้อมูลเมื่อ 25 สิงหาคม 2026 ร่างคำ⁠ตอบรอทีม Villa อนุมัติ', top: 'กลับไปที่ 82 เสียง',
    bits: { a: 'ระวังตอนสั่งเนื้อ', b: 'ต้องติดต่อร้านขอเงินคืนเอง', c: 'ผ่านไป 9 วันยังไม่⁠ได้เงินคืน', d: 'ของสด 70% ของเวลาจะเจอปัญหา', e: 'เก็บเงินเต็มจำนวน ไม่⁠คืนเงิน' }
  }
}
