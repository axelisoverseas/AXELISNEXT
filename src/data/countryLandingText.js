// Words and headline figures for the visa and scholarship pages added on
// 31 December 2026. The facts themselves live once, in src/data/countryQa/.
// If a figure changes there, change the headline figure here too.

/** [value, label] pairs for the visa page header and the /student-visa cards. */
export const VISA_TEXT = {
  'new-zealand': {
    keyFacts: [['From NZD 850', 'Fee Paying Student Visa'], ['NZD 20,000 a year', 'Living funds, plus tuition'], ['25 hours', 'Work a week in term'], ['Up to 3 years', "Post-study work after a master's (4 for Indian PhDs)"]],
    summary: 'The New Zealand Fee Paying Student Visa costs from NZD 850. You must show NZD 20,000 a year for living costs plus tuition, and 80% of applications are decided within 5 weeks. You can work up to 25 hours a week, and stay to work for up to 3 years after a master\'s.',
  },
  spain: {
    keyFacts: [['₹8,920', 'Study visa fee (Mumbai consulate)'], ['€600 a month', 'Funds for the student'], ['1 month', 'Legal decision time'], ['30 hours', 'Work a week while studying']],
    summary: 'The Spanish long-stay study visa costs ₹8,920 at the Mumbai consulate, plus the BLS service charge. You show €600 a month for yourself, €450 for the first family member and €300 for each one after. Apply at least 2 months before the course; you can work up to 30 hours a week.',
  },
  sweden: {
    keyFacts: [['SEK 1,500', 'Residence permit fee'], ['SEK 10,656 a month', 'Funds in your own name, 2026'], ['Within 3 months', '75% of recent decisions'], ['15 hours', 'Work a week, permits from 11 Jun 2026']],
    summary: 'A Swedish student residence permit costs SEK 1,500. You need SEK 10,656 a month in your own name for the whole permit period. Permits granted from 11 June 2026 limit bachelor\'s and master\'s students to 15 hours of work a week, and graduates can stay up to a year to look for work.',
  },
  denmark: {
    keyFacts: [['DKK 3,060', 'Study permit fee'], ['DKK 7,426 a month', 'Living funds, 2026'], ['2 to 3 months', 'Processing time'], ['90 hours', 'Work a month, full time in summer']],
    summary: 'A Danish study permit costs DKK 3,060 and normally takes 2 months. You show DKK 7,426 a month, or DKK 89,112 for a year, in your own account. You can work 90 hours a month from September to May and full time in summer. Post-study rules changed on 1 October 2026.',
  },
  norway: {
    keyFacts: [['NOK 5,400', 'Study permit fee (over 18)'], ['NOK 170,368 a year', 'Living funds, plus tuition'], ['20 hours', 'Work a week in term'], ['Up to 1 year', 'Job-seeker permit after graduating']],
    summary: 'A Norwegian study permit costs NOK 5,400. You show NOK 170,368 a year for living costs, held in a Norwegian bank or the university\'s deposit account, with tuition on top. You can work 20 hours a week in term and full time in holidays, then stay up to a year to look for work.',
  },
  poland: {
    keyFacts: [['₹21,120', 'D-type study visa fee'], ['PLN 1,010 a month', 'Living funds after rent, safer figure'], ['15 to 30 days', 'Decision time'], ['9 months', 'Permit to look for work after graduating']],
    summary: 'The Polish D-type study visa costs ₹21,120 and is decided in 15 days, or 30 if the consulate extends it. Plan on PLN 1,010 a month after rent, plus PLN 2,500 for the return journey. Students at a higher education institution can work without a work permit, and graduates can stay 9 months to look for a job.',
  },
  portugal: {
    keyFacts: [['€110', 'Study visa fee, about ₹11,900'], ['€970 a month', 'Minimum wage from 1 Jan 2027, the funds test'], ['60 days', 'Decision time in New Delhi'], ['₹3,384', 'VFS service charge']],
    summary: 'The Portuguese study visa costs €110, about ₹11,900, plus a VFS charge of about ₹3,384. Funds are measured against the national minimum wage, which is €970 a month from 1 January 2027. Allow 60 calendar days from the day your file reaches the embassy in New Delhi.',
  },
  malta: {
    keyFacts: [['€100', 'Standard visa fee (€150 next-day slot)'], ['75% of minimum wage', 'Funds for each month of study'], ['8 to 10 weeks', 'Time the university tells you to allow'], ['20 hours', 'Work a week, with a licence']],
    summary: 'A Maltese national visa for study costs €100, or €150 for a next-day appointment. Funds must reach at least 75% of the national minimum wage for each month, on top of tuition. The University of Malta tells students to allow 8 to 10 weeks. Work is capped at 20 hours a week and needs a licence.',
  },
  switzerland: {
    keyFacts: [['CHF 21,000', 'Own-account funds, Zurich (Basel CHF 24,000)'], ['CHF 50 to 100', 'Embassy visa fee'], ['Over 6 weeks', 'Cantonal decision, apply 3 months ahead'], ['15 hours', 'Work a week, after 6 months']],
    summary: 'For Switzerland the canton decides, so rules vary. Zurich asks for CHF 21,000 in your own account and Basel CHF 24,000. The embassy fee is about CHF 50 to 100, with cantonal permit fees on top. Apply 3 months ahead. Indian students can work 15 hours a week, normally only after 6 months.',
  },
  belgium: {
    keyFacts: [['€250', 'Long-stay D visa handling fee'], ['€1,062 a month', 'Living funds, 2026-27'], ['20 hours', 'Work a week in term'], ['12 months', 'Stay to look for work after graduating']],
    summary: 'The Belgian long-stay study visa has a handling fee of €250, plus ₹2,750 to VFS. An extra contribution fee to the Immigration Office may apply. The current living funds figure is €1,062 a month. You can work 20 hours a week in term and may stay up to 12 months after graduating to look for work.',
  },
  'czech-republic': {
    keyFacts: [['CZK 2,500', 'Visa or permit fee, ₹10,300'], ['60 to 90 days', 'Decision time, 120 in complex cases'], ['1,200', 'Study applications accepted in New Delhi for 2027'], ['9 months', 'Permit to look for work after graduating']],
    summary: 'A Czech long-term study visa costs CZK 2,500, or ₹10,300 at the New Delhi embassy. The embassy accepts 1,200 study applications for 2027 through fixed registration windows, so the appointment slot is the first thing to secure. Decisions usually take 60 to 90 days.',
  },
  hungary: {
    keyFacts: [['€110', 'Residence permit fee at a mission'], ['30 days', 'Usual decision time, per ELTE'], ['30 hours', 'Work a week in term'], ['90 days', 'Full-time work allowed a year, outside term']],
    summary: 'A Hungarian study residence permit costs €110 when you apply at a mission abroad, and Stipendium Hungaricum holders may be exempt. No fixed funds figure is published; you show enough to live on and return home. ELTE says a decision usually takes 30 days. You can work 30 hours a week in term.',
  },
  singapore: {
    title: 'Singapore Student Pass from India: Fees, Processing and Documents',
    keyFacts: [['S$45', "Student's Pass processing fee"], ['1 to 2 weeks', 'Processing time'], ['16 hours', 'Work a week at approved institutions'], ['1 year', 'Visit pass to look for work after graduating']],
    summary: 'A Singapore Student\'s Pass has a S$45 processing fee and is decided within 1 week, or 2 weeks if you need a visa. Students at approved institutions such as NUS and NTU can work 16 hours a week in term. Graduates can apply for a 1-year pass to look for work.',
  },
  'south-korea': {
    title: 'South Korea Student Visa from India: Fees, Work Rules and Documents',
    keyFacts: [['₹5,400', 'Single entry over 90 days, from 1 Aug 2026'], ['₹8,100', 'Multiple entry'], ['Up to 25 hours', "Weekday work, bachelor's, with Korean"], ['6 months', 'D-10 job-seeker visa, extendable']],
    summary: 'A Korean student visa costs ₹5,400 for a single entry of more than 90 days and ₹8,100 for multiple entry, from 1 August 2026. You can work only with permission, and the hours depend on your Korean level. Graduates can move to a D-10 job-seeker visa.',
  },
  malaysia: {
    keyFacts: [['RM 800 to 1,600', 'EMGS processing fee, plus 8% tax'], ['14 working days', 'EMGS target for a complete file'], ['3 months', 'Bank statements to show'], ['12 months', 'Graduate Pass for Indians']],
    summary: 'You apply for a Malaysian Student Pass through EMGS. Its fee is RM 800 for courses up to 6 months and RM 1,600 for up to 12, plus 8% tax and smaller charges. EMGS aims for 14 working days on a complete file. Indian graduates can apply for a 12-month Graduate Pass.',
  },
  japan: {
    title: 'Japan Student Visa from India: Fees, Work Rules and Documents',
    keyFacts: [['₹500', 'Visa fee for Indians, from 1 Apr 2026'], ['₹800', 'VFS service charge'], ['28 hours', 'Work a week, with permission'], ['6 + 6 months', 'Stay to job-hunt after graduating']],
    summary: 'Indians pay ₹500 for a Japanese student visa plus an ₹800 VFS charge. Your school first gets you a Certificate of Eligibility, and the visa is issued against it. You can work 28 hours a week with permission, and stay 6 months after graduating to job-hunt, renewable once.',
  },
  uae: {
    title: 'UAE and Dubai Student Visa from India: Fees, Processing and Documents',
    keyFacts: [['AED 200', 'Dubai residence permit, plus small charges'], ['AED 500', 'Extra if you apply inside the UAE'], ['About 48 hours', 'Dubai permit service time'], ['180 days', 'Stay after finishing, federal rule']],
    summary: 'A Dubai student residence permit costs AED 200 plus small charges, with AED 500 more if you apply from inside the country. The permit service takes about 48 hours. Medical test and insurance are extra. Your university normally sponsors the visa. Federal rules allow 180 days after you finish.',
  },
};

/** Opening paragraph of each scholarship page. */
export const SCHOLARSHIP_TEXT = {
  uk: 'Still open for the UK at the end of December 2026: Gates Cambridge (until 6 January 2027 for the later courses), the £36,000 Global Futures award at Manchester for undergraduates, and GREAT Scholarships of £10,000. The J N Tata loan scholarship opens on 4 January. Chevening, Commonwealth and Rhodes have closed for 2027 entry.',
  usa: 'For the USA, most full funding comes from universities, not government. MIT meets 100% of demonstrated need for any admitted undergraduate, whatever their citizenship. The J N Tata loan scholarship opens on 4 January 2027. The Fulbright-Nehru rounds listed here have closed.',
  canada: 'Canadian awards for Indian students are mostly automatic entrance scholarships. UBC gives CAD 10,000 to 25,000, and Toronto lists 274 scholarships for students from India. The full-ride Pearson award at Toronto has closed for September 2027. PhD students can compete for CAD 40,000 a year.',
  australia: 'UNSW takes 20% off tuition for Indian students every year of the course, assessed with your application. Research students can get fees and living support through the Research Training Program. Maitri, Sydney Scholars India and UNSW Scientia are closed for the current round.',
  germany: 'Public universities in most German states charge no tuition, so German scholarships are mainly living stipends. DAAD pays €992 a month to master\'s students. The Heinrich Böll round for students from abroad runs 15 January to 1 March 2027. The DAAD all-subjects round for 2027/28 has closed.',
  ireland: 'The Government of Ireland award pays €10,000 plus a full fee waiver for one year; its 2027 call is not out yet. National College of Ireland takes €3,000 to €5,000 off for Indian graduates. The J N Tata loan scholarship opens on 4 January 2027.',
  france: 'The Eiffel scholarship pays €1,200 a month for a master\'s and €2,000 for a PhD. Your French institution nominates you by 6 January 2027, and most schools stop taking names earlier. Raman-Charpak funds PhD research stays for Indians, and Sciences Po gives tuition grants of €3,000 to €13,000.',
  italy: 'Italy\'s 2026-27 rounds have all closed, so use this list to plan for the next ones. The government MAECI and Invest Your Talent awards each paid €10,800 and closed in March and May. Regional grants based on family income paid up to about €7,171 and closed between July and September.',
  japan: 'The MEXT scholarship from the Japanese government waives tuition and pays JPY 117,000 a month to undergraduates and JPY 143,000 to 145,000 to research students, with airfare. The Embassy in India takes applications in spring; the 2027 windows closed in May 2026. Students already in Japan can apply for JPY 48,000 a month.',
  uae: 'Khalifa University in Abu Dhabi pays full tuition for its top master\'s applicants, with flights and insurance. In Dubai, awards are tuition discounts: up to 50% of the first year at Manipal, AED 5,000 at Heriot-Watt until 9 January 2027, and case-by-case grants at Middlesex.',
  sweden: 'Two Swedish awards close early in 2027. The KTH India Scholarship pays two years of tuition plus a living allowance to one Indian student and closes on 15 January 2027. Chalmers takes applications until 1 February 2027. Lund\'s Global Scholarship usually opens in February.',
};

/** Which awards cover fees and living costs, and which are run by a government. By start of name. */
export const FULL = ['Chevening', 'Commonwealth', 'Rhodes', 'Gates Cambridge', 'MIT need', 'Lester B. Pearson', 'Government of Ireland', 'MEXT', 'Khalifa University Graduate', 'KTH India', 'Global Korea', 'Research Training Program', 'Swiss Government'];
export const GOVERNMENT = ['Chevening', 'Commonwealth', 'Fulbright', 'Canada Graduate', 'Research Training Program', 'Maitri', 'DAAD', 'Deutschlandstipendium', 'Government of Ireland', 'France Excellence', 'Raman-Charpak', 'MAECI', 'Invest Your Talent', 'MEXT', 'Monbukagakusho', 'Global Korea', 'New Zealand Excellence', 'Danish Government', 'Stipendium Hungaricum', 'Czech Government', 'Malaysia International', 'Swiss Government', 'Stefan Banach', 'NL Scholarship', 'Master Mind'];
