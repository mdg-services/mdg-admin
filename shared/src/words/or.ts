/**
 * Words overlay for 'or': exact English text -> the text written for that language (ADR 0062).
 * Placeholders ({name}), numbers, links and codes stay exactly as in the English. Empty until written:
 * a gap reads English. Check with `npm run lang:check` in mdg-client (the backend also drops a bad line at boot: lib/installCheckedWords).
 */
export const words: Readonly<Record<string, string>> = {
  point: 'ପଏଣ୍ଟ',
  diesel: 'ଡିଜେଲ୍',
  petrol: 'ପେଟ୍ରୋଲ',
  "Filed by MDG's team on IndianOil's portal for you.":
    'ଆପଣଙ୍କ ପାଇଁ IndianOil ର ପୋର୍ଟାଲ୍‌ରେ MDG ଟିମ୍ ଦାଖଲ କରିଛି।',
  'Photo is not shown here': 'ଫଟୋ ଏଠାରେ ଦେଖାଯାଉନାହିଁ',
  'Photo did not open': 'ଫଟୋ ଖୋଲିଲା ନାହିଁ',
  'Open full screen': 'ପୂରା ସ୍କ୍ରିନ୍‌ରେ ଖୋଲନ୍ତୁ',
  'IndianOil says': 'IndianOil କହୁଛି',
  Copy: 'କପି କରନ୍ତୁ',
  Copied: 'କପି ହେଲା',
  'Press and hold to copy': 'କପି କରିବାକୁ ଦବାଇ ଧରି ରଖନ୍ତୁ',
  'Deposit by {day}': '{day} ସୁଦ୍ଧା ଜମା କରନ୍ତୁ',
  'Amount to deposit': 'ଜମା କରିବାକୁ ଥିବା ରାଶି',
  'Deposit today': 'ଆଜି ଜମା କରନ୍ତୁ',
  Overdue: 'ଦେବାର ତାରିଖ ପାର ହୋଇଛି',
  'Deadline passed': 'ଶେଷ ତାରିଖ ପାର ହୋଇଗଲା',
  'IndianOil holds your advance': 'IndianOil ପାଖରେ ଆପଣଙ୍କ ଆଡଭାନ୍ସ ଅଛି',
  'Nothing due': 'କିଛି ବାକି ନାହିଁ',
  'No dues': 'ବାକି ନାହିଁ',
  'Nothing is due on your IndianOil account.': 'ଆପଣଙ୍କ IndianOil ଆକାଉଣ୍ଟରେ କିଛି ବାକି ନାହିଁ ।',
  'Due today': 'ଆଜି ଦେବାକୁ ହେବ',
  'Due soon': 'ଶୀଘ୍ର ଦେବାକୁ ହେବ',
  'To deposit': 'ଜମା କରିବାକୁ',
  Advance: 'ଆଡଭାନ୍ସ',
  Settled: 'ମିଳେଇ ଦିଆଗଲା',
  'Deadline was {day}': 'ଶେଷ ତାରିଖ ଥିଲା {day}',
  'Deadline was about {day}': 'ଶେଷ ତାରିଖ ପ୍ରାୟ {day} ଥିଲା',
  '{d} overdue': '{d} ହେଲା ଦେବାର ତାରିଖ ପାର ହୋଇଛି',
  'At least {d} overdue': 'ଅତିକମରେ {d} ହେଲା ଦେବାର ତାରିଖ ପାର ହୋଇଛି',
  'Covers {n} missed deadlines': '{n} ଟି ଛାଡ଼ି ଯାଇଥିବା ଶେଷ ତାରିଖକୁ ଘେରେ',
  'Part of this: {n} is the oldest due, the rest is also overdue.':
    'ଏହାର ଏକ ଅଂଶ: {n} ସବୁଠାରୁ ପୁରୁଣା ବାକି, ଅନ୍ୟ ଅଂଶ ମଧ୍ୟ ଦେବାର ତାରିଖ ପାର ହୋଇଛି ।',
  'by {day}': '{day} ସୁଦ୍ଧା',
  'by about {day}': 'ପ୍ରାୟ {day} ସୁଦ୍ଧା',
  'last day today': 'ଆଜି ଶେଷ ଦିନ',
  'last day tomorrow': 'ଆସନ୍ତାକାଲି ଶେଷ ଦିନ',
  '{d} left': '{d} ବଳକା',
  'Position as of {day}, not today.': '{day} ସୁଦ୍ଧା ଅବସ୍ଥା, ଆଜିର ନୁହେଁ।',
  'Credit is locked': 'କ୍ରେଡିଟ୍ ଲକ୍ ହୋଇଛି',
  'Pay for each purchase before loading. Call your sales officer.':
    'ପ୍ରତ୍ୟେକ କିଣା ପାଇଁ ଲୋଡିଂ ପୂର୍ବରୁ ପେମେଣ୍ଟ କରନ୍ତୁ । ଆପଣଙ୍କ ସେଲ୍ସ ଅଫିସରଙ୍କୁ ଫୋନ୍ କରନ୍ତୁ ।',
  'The review date, {day}, passed {d} ago.': 'ସମୀକ୍ଷା ତାରିଖ {day} {d} ପୂର୍ବେ ପାର ହୋଇଗଲା।',
  Locked: 'ବନ୍ଦ',
  'This remaining amount cannot be used': 'ଏହି ବଳକା ରାଶି ବ୍ୟବହାର କରିହେବ ନାହିଁ',
  used: 'ବ୍ୟବହୃତ',
  'Used {p} percent of the limit': '{p} ପ୍ରତିଶତ ଲିମିଟ୍ ବ୍ୟବହାର ହୋଇଛି',
  'Credit is locked, the limit cannot be used': 'କ୍ରେଡିଟ୍ ଲକ୍ ହୋଇଛି, ଲିମିଟ୍ ବ୍ୟବହାର କରିହେବ ନାହିଁ',
  'Used {n}': 'ବ୍ୟବହୃତ {n}',
  'Left {n}': 'ବଳକା {n}',
  'The limit is nearly full': 'ଲିମିଟ୍ ପ୍ରାୟ ପୂରି ଯାଇଛି',
  Limit: 'ଲିମିଟ୍',
  Used: 'ବ୍ୟବହୃତ',
  Left: 'ବାକି',
  'Form of limit': 'ଲିମିଟ୍ ର ରୂପ',
  'Open purchases': 'ଖୋଲା କ୍ରୟ',
  'Bought {day}': '{day} ରେ କିଣାଯାଇଥିଲା',
  'deposit by {day}': '{day} ସୁଦ୍ଧା ଜମା କରନ୍ତୁ',
  'Credit review on {day} ({d})': '{day} ରେ କ୍ରେଡିଟ୍ ରିଭ୍ୟୁ ({d})',
  'Credit review is today': 'ଆଜି କ୍ରେଡିଟ୍ ରିଭ୍ୟୁ ଅଛି',
  'More details: exact amounts': 'ଅଧିକ ବିବରଣୀ: ଠିକ୍ ରାଶି',
  'Figures are up to {when}.': 'ହିସାବ {when} ପର୍ଯ୍ୟନ୍ତ।',
  'Later purchases and payments are not in it.': 'ପରେ ହୋଇଥିବା କ୍ରୟ ଓ ପେମେଣ୍ଟ ଏଥିରେ ନାହିଁ।',
  'Deposit it with IndianOil now.': 'ଏହାକୁ ଏବେ IndianOil ରେ ଜମା କରନ୍ତୁ ।',
  ' Credit is also locked.': ' କ୍ରେଡିଟ୍ ମଧ୍ୟ ଲକ୍ ହୋଇଛି ।',
  'The deposit deadline passed': 'ଜମା କରିବାର ଶେଷ ତାରିଖ ପାର ହୋଇଛି',
  '{n} to deposit by {day}': '{day} ସୁଦ୍ଧା {n} ଜମା କରିବାକୁ',
  '{n} to deposit': '{n} ଜମା କରିବାକୁ',
  '{n} to deposit today': 'ଆଜି {n} ଜମା କରିବାକୁ',
  '{n} overdue': '{n} ଦେବାର ତାରିଖ ପାର ହୋଇଛି',
  '{n}: deadline passed': '{n}: ଶେଷ ତାରିଖ ପାର ହୋଇଗଲା',
  'IndianOil holds {n} for you': 'IndianOil ଆପଣଙ୍କ ପାଇଁ {n} ରଖିଛି',
  'IndianOil holds it for you': 'IndianOil ଏହାକୁ ଆପଣଙ୍କ ପାଇଁ ରଖିଛି',
  'Limit left {n}': 'ବଳକା ଲିମିଟ୍ {n}',
  'Credit locked': 'କ୍ରେଡିଟ୍ ଲକ୍',
  'As of {day}': '{day} ଅନୁଯାୟୀ',
  'Position as of {when}': '{when} ସୁଦ୍ଧା ଅବସ୍ଥା',
  'From the IndianOil portal, via MDG.': 'IndianOil ପୋର୍ଟାଲ୍‌ରୁ, MDG ମାଧ୍ୟମରେ।',
  Sold: 'ବିକ୍ରି ହେଲା',
  'Stock this morning': 'ଆଜି ସକାଳର ଷ୍ଟକ୍',
  Received: 'ମିଳିଲା',
  'Not worked out yet': 'ଏପର୍ଯ୍ୟନ୍ତ ହିସାବ ହୋଇନାହିଁ',
  'Not enough weeks to compare yet': 'ତୁଳନା କରିବା ପାଇଁ ଏପର୍ଯ୍ୟନ୍ତ ଯଥେଷ୍ଟ ସପ୍ତାହ ନାହିଁ',
  'from the portal record': 'ପୋର୍ଟାଲ୍ ରେକର୍ଡରୁ',
  'entered by hand': 'ହାତରେ ଲେଖାଯାଇଛି',
  'worked out from the tank dip': 'ଟାଙ୍କ ଡିପ୍‌ରୁ ହିସାବ ହୋଇଛି',
  'by hand': 'ହାତରେ',
  'from dip': 'ଡିପ୍‌ରୁ',
  'This is a corrected copy. Use this one in place of the earlier copy.':
    'ଏହା ସଂଶୋଧିତ କପି। ପୂର୍ବ କପି ବଦଳରେ ଏହାକୁ ବ୍ୟବହାର କରନ୍ତୁ।',
  'Jump to a fuel': 'ଏକ ଇନ୍ଧନକୁ ଯାଆନ୍ତୁ',
  'Scroll sideways to see all columns': 'ସବୁ ସ୍ତମ୍ଭ ଦେଖିବାକୁ ପାର୍ଶ୍ୱକୁ ସ୍କ୍ରୋଲ୍ କରନ୍ତୁ',
  Dip: 'ଡିପ୍',
  'Opening stock': 'ଆରମ୍ଭ ଷ୍ଟକ୍',
  'Total stock': 'ମୋଟ ଷ୍ଟକ୍',
  Testing: 'ଟେଷ୍ଟିଂ',
  Sales: 'ବିକ୍ରି',
  'This month': 'ଏହି ମାସ',
  Remarks: 'ମନ୍ତବ୍ୟ',
  'Report day': 'ରିପୋର୍ଟର ଦିନ',
  'Open day': 'ଖୋଲା ଦିନ',
  'New month': 'ନୂଆ ମାସ',
  'Sales for the open day are worked out on the next reading.':
    'ଖୋଲା ଦିନର ବିକ୍ରି ପରବର୍ତ୍ତୀ ରିଡିଂରେ ହିସାବ ହେବ।',
  'More details': 'ଅଧିକ ବିବରଣୀ',
  'Received: "by hand" means someone typed it in. "from dip" means we worked it out from the tank dip. Anything else is from the portal record.':
    'ମିଳିଲା: "ହାତରେ" ମାନେ କେହି ଟାଇପ୍ କରିଛି। "ଡିପ୍‌ରୁ" ମାନେ ଆମେ ଟାଙ୍କ ଡିପ୍‌ରୁ ହିସାବ କରିଛୁ। ଅନ୍ୟ ସବୁ ପୋର୍ଟାଲ୍ ରେକର୍ଡରୁ।',
  'T4 means tank 4.': 'T4 ମାନେ ଟାଙ୍କ 4।',
  'Remarks are shown as they were typed.': 'ମନ୍ତବ୍ୟ ଯେପରି ଟାଇପ୍ ହୋଇଛି ସେହିପରି ଦେଖାଯାଏ।',
  'Retired nozzles (meter stopped)': 'ବନ୍ଦ ନଜଲ୍ (ମିଟର୍ ବନ୍ଦ ହୋଇଛି)',
  'as of': 'ସୁଦ୍ଧା',
  'Water dip': 'ପାଣି ଡିପ୍',
  Receipt: 'ରସିଦ',
  'Opening meter reading': 'ଆରମ୍ଭ ମିଟର୍ ରିଡିଂ',
  'Cumulative sales': 'ମୋଟ ବିକ୍ରି',
  Today: 'ଆଜି',
  'XP95 petrol': 'XP95 ପେଟ୍ରୋଲ',
  'XG diesel': 'XG ଡିଜେଲ୍',
  Short: 'କମ୍',
  Over: 'ବେଶି',
  'Within limit': 'ଲିମିଟ୍ ଭିତରେ',
  'Not counted yet': 'ଏପର୍ଯ୍ୟନ୍ତ ଗଣାଯାଇନାହିଁ',
  'Counting starts after the inspection': 'ପରିଦର୍ଶନ ପରେ ଗଣତି ଆରମ୍ଭ ହୁଏ',
  'This day is before the first inspection, so there is no stock variation to judge. The figures are for information.':
    'ଏହି ଦିନଟି ପ୍ରଥମ ପରିଦର୍ଶନ ପୂର୍ବର, ତେଣୁ ବିଚାର କରିବାକୁ କୌଣସି ଷ୍ଟକ୍ ଭାରିଏସନ୍ ନାହିଁ । ଏହି ଅଙ୍କଗୁଡ଼ିକ କେବଳ ଜାଣିବା ପାଇଁ ।',
  'You may be asked to explain': 'ଆପଣଙ୍କୁ ବୁଝାଇବାକୁ କୁହାଯାଇପାରେ',
  'Sales can be stopped': 'ବିକ୍ରି ବନ୍ଦ କରାଯାଇପାରେ',
  Variation: 'ଭାରିଏସନ୍',
  'Permissible variation': 'ଅନୁମତି ଥିବା ଭାରିଏସନ୍',
  'Beyond the limit': 'ଲିମିଟ୍ ବାହାରେ',
  'The evaporation allowance counts only when stock is short.':
    'ବାଷ୍ପୀକରଣ ଭତ୍ତା କେବଳ ଷ୍ଟକ୍ କମ୍ ଥିଲେ ଗଣାଯାଏ।',
  'How we worked this out': 'ଆମେ ଏହା କେମିତି ବାହାର କଲୁ',
  'Meter sales': 'ମିଟର ବିକ୍ରି',
  'Sales after testing': 'ଟେଷ୍ଟିଂ ପରେ ବିକ୍ରି',
  'Total stock (book)': 'ମୋଟ ଷ୍ଟକ୍ (ବହି)',
  'Stock by dip': 'ଡିପ୍ ଅନୁସାରେ ଷ୍ଟକ୍',
  'Sales by dip': 'ଡିପ୍ ଅନୁସାରେ ବିକ୍ରି',
  'This is a corrected copy.': 'ଏହା ଏକ ସଂଶୋଧିତ କପି ।',
  'Daily sales sheet': 'ଦୈନିକ ବିକ୍ରି ସିଟ୍',
  'MDG guideline {GUIDELINE_REF}': 'MDG ନିର୍ଦ୍ଦେଶିକା {GUIDELINE_REF}',
  'E-calibration': 'ଇ-କ୍ୟାଲିବ୍ରେସନ୍',
  'Pulsar repair': 'ପଲସାର ମରାମତି',
  'Part replaced': 'ପାର୍ଟ ବଦଳାଗଲା',
  'Other reason': 'ଅନ୍ୟ କାରଣ',
  'Supply may stop if this waits': 'ଏହା ପଡ଼ି ରହିଲେ ସପ୍ଲାଇ ବନ୍ଦ ହୋଇପାରେ',
  'We are checking the supply': 'ଆମେ ସପ୍ଲାଇ ଯାଞ୍ଚ କରୁଛୁ',
  Submitted: 'ଦାଖଲ ହୋଇଛି',
  'A dispenser was opened or re-checked. IndianOil wants a paper from you.':
    'ଗୋଟିଏ ଡିସ୍ପେନ୍ସର ଖୋଲାଯାଇଥିଲା କିମ୍ବା ପୁଣି ଯାଞ୍ଚ ହୋଇଥିଲା । IndianOil ଆପଣଙ୍କଠାରୁ ଗୋଟିଏ କାଗଜ ଚାହୁଁଛି ।',
  'We submitted this to IndianOil{n1}. Nothing to do.':
    'ଆମେ ଏହା IndianOil{n1} କୁ ଦାଖଲ କରିଛୁ । କିଛି କରିବାକୁ ନାହିଁ ।',
  '1 dispenser': '1 ଡିସ୍ପେନ୍ସର',
  '{n} dispensers': '{n} ଡିସ୍ପେନ୍ସର',
  'Serial {s}': 'ସିରିଆଲ୍ {s}',
  Nozzles: 'ନଜଲ୍',
  'Nozzle {n}': 'ନଜଲ୍ {n}',
  'Date: {d}': 'ତାରିଖ: {d}',
  'and 1 more dispenser': 'ଏବଂ ଆଉ 1 ଡିସ୍ପେନ୍ସର',
  'and {n} more dispensers': 'ଏବଂ ଆଉ {n} ଡିସ୍ପେନ୍ସର',
  '1 more entry is in the chat': 'ଆଉ 1 ଏଣ୍ଟ୍ରି ଚାଟ୍ ରେ ଅଛି',
  '{n} more entries are in the chat': 'ଆଉ {n} ଏଣ୍ଟ୍ରି ଚାଟ୍ ରେ ଅଛି',
  'What we need from you': "ଆପଣଙ୍କଠାରୁ ଆମକୁ କ'ଣ ଦରକାର",
  'Why it was opened': 'ଏହା କାହିଁକି ଖୋଲାଯାଇଥିଲା',
  'Service report': 'ସର୍ଭିସ୍ ରିପୋର୍ଟ',
  'A PDF or a photo is fine.': 'PDF କିମ୍ବା ଫଟୋ ଚଳିବ ।',
  'Papers sent': 'କାଗଜପତ୍ର ପଠାଯାଇଛି',
  Sent: 'ପଠାଯାଇଛି',
  'Not sent': 'ପଠାଯାଇନାହିଁ',
  'Another paper': 'ଆଉ ଏକ କାଗଜ',
  Reason: 'କାରଣ',
  'VC number: {n}': 'VC ନମ୍ବର: {n}',
  'Calibration date: {d}': 'କ୍ୟାଲିବ୍ରେସନ୍ ତାରିଖ: {d}',
  "IndianOil's own words": 'IndianOil ର ନିଜ କଥା',
  'Read from the portal {when}': 'ପୋର୍ଟାଲ୍ ରୁ ପଢ଼ାଯାଇଛି {when}',
  'Submitted {when}': 'ଦାଖଲ ହୋଇଛି {when}',
  'This message has no list of dispensers.': 'ଏହି ମେସେଜ୍ ରେ ଡିସ୍ପେନ୍ସରର ତାଲିକା ନାହିଁ ।',
  'Supply is stopped: {n} {n2} a paper': 'ସପ୍ଲାଇ ବନ୍ଦ ଅଛି: {n} {n2} ଗୋଟିଏ କାଗଜ',
  '{n} {n2} a paper from you': 'ଆପଣଙ୍କଠାରୁ {n} {n2} ଗୋଟିଏ କାଗଜ',
  'DU OTP filed: {n} {n2}': 'DU OTP ଦାଖଲ ହୋଇଛି: {n} {n2}',
  'A dispenser paper is needed': 'ଡିସ୍ପେନ୍ସର କାଗଜ ଦରକାର',
  'DU OTP filed': 'DU OTP ଦାଖଲ ହୋଇଛି',
  'Open the DU OTP work': 'DU OTP କାମ ଖୋଲନ୍ତୁ',
  'Order now': 'ଏବେ ଅର୍ଡର କରନ୍ତୁ',
  'Order today': 'ଆଜି ଅର୍ଡର କରନ୍ତୁ',
  'No order today': 'ଆଜି ଅର୍ଡର ନାହିଁ',
  'Order a tanker now.': 'ଏବେ ଗୋଟିଏ ଟ୍ୟାଙ୍କର ଅର୍ଡର କରନ୍ତୁ ।',
  'Order a tanker today.': 'ଆଜି ଗୋଟିଏ ଟ୍ୟାଙ୍କର ଅର୍ଡର କରନ୍ତୁ ।',
  'No order needed today.': 'ଆଜି ଅର୍ଡର ଦରକାର ନାହିଁ ।',
  'What to order': "କ'ଣ ଅର୍ଡର କରିବେ",
  'Stock and days left': 'ଷ୍ଟକ୍ ଓ ବାକି ଦିନ',
  'not enough days of sales yet': 'ଏପର୍ଯ୍ୟନ୍ତ ଯଥେଷ୍ଟ ଦିନର ବିକ୍ରି ନାହିଁ',
  'At the minimum': 'ସର୍ବନିମ୍ନରେ',
  'Next 4 days': 'ପରବର୍ତ୍ତୀ 4 ଦିନ',
  'Copy all order lines': 'ସବୁ ଅର୍ଡର ଲାଇନ୍ କପି କରନ୍ତୁ',
  'On the way': 'ବାଟରେ ଅଛି',
  'Not a full tanker': 'ପୂରା ଟ୍ୟାଙ୍କର ନୁହେଁ',
  'No tanker is planned yet.': 'ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ଟ୍ୟାଙ୍କର ଯୋଜନା ହୋଇନାହିଁ ।',
  'Credit is enough': 'କ୍ରେଡିଟ୍ ଯଥେଷ୍ଟ ଅଛି',
  '"About" means the tank size or the invoice litres are an estimate. The plan is made from the morning reading.':
    '"ପ୍ରାୟ" ମାନେ ଟାଙ୍କ ସାଇଜ୍ କିମ୍ବା ଇନଭଏସ୍ ଲିଟର ଅନୁମାନ । ସକାଳର ରିଡିଂରୁ ପ୍ଲାନ୍ ତିଆରି ହୁଏ ।',
  Chamber: 'ଚେମ୍ବର',
  Litres: 'ଲିଟର',
  You: 'ଆପଣ',
  'Your vendor': 'ଆପଣଙ୍କ ଭେଣ୍ଡର',
  'Your sales officer': 'ଆପଣଙ୍କ ସେଲ୍ସ ଅଫିସର',
  'Automation data has not reached the portal': 'ଅଟୋମେସନ୍ ଡାଟା ପୋର୍ଟାଲ୍ କୁ ପହଞ୍ଚିନାହିଁ',
  'Automation data is reaching the portal': 'ଅଟୋମେସନ୍ ଡାଟା ପୋର୍ଟାଲ୍ କୁ ପହଞ୍ଚୁଛି',
  'Get the automation link at the pump working again. Your vendor fixes this.':
    'ପମ୍ପରେ ଅଟୋମେସନ୍ ଲିଙ୍କ୍ ପୁଣି ଠିକ୍ କରାନ୍ତୁ । ଆପଣଙ୍କ ଭେଣ୍ଡର ଏହା ଠିକ୍ କରିବେ ।',
  'An OTP approval is waiting': 'ଏକ OTP ଅନୁମୋଦନ ଅପେକ୍ଷାରେ ଅଛି',
  'No OTP pending': 'କୌଣସି OTP ବାକି ନାହିଁ',
  'Do the DU OTP for the dispenser. We can do it for you.':
    'ଡିସ୍ପେନ୍ସର ପାଇଁ DU OTP କରନ୍ତୁ। ଆମେ ଆପଣଙ୍କ ପାଇଁ କରିଦେଇପାରିବୁ।',
  'A block is set in SDMS-DAR': 'SDMS-DAR ରେ ବ୍ଲକ୍ ଲାଗିଛି',
  'No block in SDMS-DAR': 'SDMS-DAR ରେ ବ୍ଲକ୍ ନାହିଁ',
  'Talk to your sales officer. The block is set on their side.':
    'ଆପଣଙ୍କ ସେଲ୍ସ ଅଫିସରଙ୍କ ସହ କଥା ହୁଅନ୍ତୁ । ବ୍ଲକ୍ ସେମାନଙ୍କ ପକ୍ଷରୁ ଲାଗିଛି ।',
  'No machine or tank data for 24 hours': '24 ଘଣ୍ଟା ଧରି ମେସିନ୍ କିମ୍ବା ଟାଙ୍କ ଡାଟା ନାହିଁ',
  'Machine and tank data is reaching the portal': 'ମେସିନ୍ ଓ ଟାଙ୍କ ଡାଟା ପୋର୍ଟାଲ୍ କୁ ପହଞ୍ଚୁଛି',
  'Check that every dispenser and tank is reporting again. Ask your vendor.':
    'ପ୍ରତ୍ୟେକ ଡିସ୍ପେନ୍ସର ଓ ଟାଙ୍କ ପୁଣି ରିପୋର୍ଟ କରୁଛି, ଏହା ଯାଞ୍ଚ କରନ୍ତୁ । ଆପଣଙ୍କ ଭେଣ୍ଡରଙ୍କୁ ପଚାରନ୍ତୁ ।',
  'The quarterly mock drill has not been done': 'ତ୍ରୈମାସିକ ମକ୍ ଡ୍ରିଲ୍ ହୋଇନାହିଁ',
  'The quarterly mock drill is done': 'ତ୍ରୈମାସିକ ମକ୍ ଡ୍ରିଲ୍ ହୋଇଯାଇଛି',
  'Do the mock drill and file the declaration on the portal.':
    'ମକ୍ ଡ୍ରିଲ୍ କରନ୍ତୁ ଏବଂ ପୋର୍ଟାଲ୍ ରେ ଘୋଷଣାପତ୍ର ଦାଖଲ କରନ୍ତୁ।',
  'Open the mock drill work': 'ମକ୍ ଡ୍ରିଲ୍ କାମ ଖୋଲନ୍ତୁ',
  'Electrical audit points are still open': 'ଇଲେକ୍ଟ୍ରିକାଲ୍ ଅଡିଟ୍ ର କିଛି ପଏଣ୍ଟ ଏବେ ବି ଖୋଲା ଅଛି',
  'Electrical audit points are closed': 'ଇଲେକ୍ଟ୍ରିକାଲ୍ ଅଡିଟ୍ ର ପଏଣ୍ଟ ବନ୍ଦ ହୋଇଯାଇଛି',
  'Close the audit points and send the proof. We will file it.':
    'ଅଡିଟ୍ ପଏଣ୍ଟ ବନ୍ଦ କରନ୍ତୁ ଓ ପ୍ରମାଣ ପଠାନ୍ତୁ । ଆମେ ଏହାକୁ ଦାଖଲ କରିବୁ ।',
  'Ask MDG to file it': 'MDG କୁ ଏହା ଦାଖଲ କରିବାକୁ କୁହନ୍ତୁ',
  'The pump is not on automation': 'ପମ୍ପ ଅଟୋମେସନ୍ ରେ ନାହିଁ',
  'The pump is on automation': 'ପମ୍ପ ଅଟୋମେସନ୍ ରେ ଅଛି',
  'Put the pump back on automation. Ask your vendor.':
    'ପମ୍ପକୁ ପୁଣି ଅଟୋମେସନ୍ ରେ ରଖନ୍ତୁ । ଆପଣଙ୍କ ଭେଣ୍ଡରଙ୍କୁ ପଚାରନ୍ତୁ ।',
  'Your fuel lifting is stopped.': 'ଆପଣଙ୍କ ତେଲ ଉଠାଣ ବନ୍ଦ ହୋଇଛି ।',
  'The stop stays until the work below is done.': 'ତଳେ ଥିବା କାମ ନହେବା ପର୍ଯ୍ୟନ୍ତ ଏହି ବନ୍ଦ ରହିବ ।',
  'Nothing is listed below, but IndianOil still shows a stop. Talk to your sales officer.':
    'ତଳେ କିଛି ଦେଖାଯାଉନାହିଁ, କିନ୍ତୁ IndianOil ଏବେ ବି ବନ୍ଦ ଦେଖାଉଛି । ଆପଣଙ୍କ ସେଲ୍ସ ଅଫିସରଙ୍କ ସହ କଥା ହୁଅନ୍ତୁ ।',
  '{n} {n2} pending. Any one can stop your fuel.':
    '{n} {n2} ବାକି ଅଛି । ଯେକୌଣସି ଗୋଟିଏ ଆପଣଙ୍କ ତେଲ ବନ୍ଦ କରିପାରେ ।',
  'All clear. Your pump can lift fuel.': 'ସବୁ ଠିକ୍ ଅଛି । ଆପଣଙ୍କ ପେଟ୍ରୋଲ ପମ୍ପ ତେଲ ଉଠାଇପାରିବ ।',
  'We could not read the supply status. Please check the portal.':
    'ଆମେ ସପ୍ଲାଇ ସ୍ଥିତି ପଢ଼ିପାରିଲୁ ନାହିଁ । ଦୟାକରି ପୋର୍ଟାଲ୍ ଯାଞ୍ଚ କରନ୍ତୁ ।',
  'Work pending': 'କାମ ବାକି',
  'Could not read': 'ପଢ଼ିହେଲା ନାହିଁ',
  'Any one of these left undone is enough for IndianOil to stop your fuel.':
    'ଏଥିରୁ ଯେକୌଣସି ଗୋଟିଏ ନକରାଯାଇ ରହିଲେ IndianOil ଆପଣଙ୍କ ତେଲ ବନ୍ଦ କରିବା ପାଇଁ ଏତିକି ଯଥେଷ୍ଟ ।',
  'Every condition': 'ସବୁ ସର୍ତ୍ତ',
  'Who fixes it: {who}': 'କିଏ ଠିକ୍ କରିବ: {who}',
  'On the portal: {term}': 'ପୋର୍ଟାଲ୍ ରେ: {term}',
  "The portal's own words": 'ପୋର୍ଟାଲ୍ ର ନିଜ ଭାଷାରେ',
  'We could not read this one. Please check the portal.':
    'ଆମେ ଏହାକୁ ପଢ଼ିପାରିଲୁ ନାହିଁ । ଦୟାକରି ପୋର୍ଟାଲ୍ ଯାଞ୍ଚ କରନ୍ତୁ ।',
  Fine: 'ଠିକ୍ ଅଛି',
  'Part of the list could not be read.': 'ତାଲିକାର କିଛି ଅଂଶ ପଢ଼ିହେଲା ନାହିଁ ।',
  'We could not read {n} {n2}. Please check the portal.':
    'ଆମେ {n} {n2} ପଢ଼ିପାରିଲୁ ନାହିଁ । ଦୟାକରି ପୋର୍ଟାଲ୍ ଯାଞ୍ଚ କରନ୍ତୁ ।',
  'The last check could not finish. This list is from the last good check{n1}.':
    'ଶେଷ ଯାଞ୍ଚ ପୂରା ହୋଇପାରିଲା ନାହିଁ । ଏହି ତାଲିକା ଶେଷ ଭଲ ଯାଞ୍ଚରୁ ଆସିଛି{n1} ।',
  'Checked {when}': '{when} ଯାଞ୍ଚ ହୋଇଛି',
  'Fuel lifting stopped': 'ତେଲ ଉଠାଣ ବନ୍ଦ',
  '1 item pending': '1 ଟି ବିଷୟ ବାକି',
  '{n} items pending': '{n} ଟି ବିଷୟ ବାକି',
  Unclear: 'ସ୍ପଷ୍ଟ ନୁହେଁ',
  'Supply has stopped': 'ସପ୍ଲାଇ ବନ୍ଦ ହୋଇଯାଇଛି',
  'IndianOil has stopped fuel lifting. Here is what to do.':
    'IndianOil ତେଲ ଉଠାଣ ବନ୍ଦ କରିଛି । କଣ କରିବେ ତାହା ଏଠାରେ ଅଛି ।',
  '1 supply item is pending': '1 ଟି ସପ୍ଲାଇ ବିଷୟ ବାକି ଅଛି',
  '{n} supply items are pending': '{n} ଟି ସପ୍ଲାଇ ବିଷୟ ବାକି ଅଛି',
  'Any one can stop your fuel. Take a look.': 'ଯେକୌଣସି ଗୋଟିଏ ଆପଣଙ୍କ ତେଲ ବନ୍ଦ କରିପାରେ । ଦେଖନ୍ତୁ ।',
  'Supply status is unclear': 'ସପ୍ଲାଇ ସ୍ଥିତି ସ୍ପଷ୍ଟ ନୁହେଁ',
  'Please check the IndianOil portal yourself.': 'ଦୟାକରି ନିଜେ IndianOil ପୋର୍ଟାଲ୍ ଯାଞ୍ଚ କରନ୍ତୁ ।',
  Reading: 'ରିଡିଂ',
  'Reading time not known': 'ରିଡିଂର ସମୟ ଜଣା ନାହିଁ',
  'This reading is old. Stock now may be different.': 'ଏହି ରିଡିଂ ପୁରୁଣା । ଏବେ ଷ୍ଟକ୍ ଅଲଗା ହୋଇପାରେ ।',
  'Stock reading is old': 'ଷ୍ଟକ୍ ରିଡିଂ ପୁରୁଣା',
  "This tank's gauge is not sending a reading": 'ଏହି ଟାଙ୍କର ଗେଜ୍ ରିଡିଂ ପଠାଉନାହିଁ',
  'Size not known': 'ଆକାର ଜଣା ନାହିଁ',
  'Size is an estimate': 'ଆକାର ଏକ ଅନୁମାନ',
  Low: 'କମ୍',
  "Stock means fuel without water. IndianOil's tank gauge reads every 30 minutes. We fetched this reading when you asked.":
    'ଷ୍ଟକ୍ ମାନେ ପାଣି ବିନା ଇନ୍ଧନ । IndianOil ର ଟାଙ୍କ ଗେଜ୍ ପ୍ରତି 30 ମିନିଟରେ ପଢ଼େ । ଆପଣ ପଚାରିବା ବେଳେ ଆମେ ଏହି ରିଡିଂ ଆଣିଛୁ ।',
  'Ask again': 'ପୁଣି ପଚାରନ୍ତୁ',
  'How much stock is there now?': 'ଏବେ କେତେ ଷ୍ଟକ୍ ଅଛି?',
  'Asked. The new reading will come in your chat.': 'ପଚରାଗଲା । ନୂଆ ରିଡିଂ ଆପଣଙ୍କ ଚାଟ୍ ରେ ଆସିବ ।',
  'Newest reading possible at {clock}': 'ସବୁଠୁ ନୂଆ ରିଡିଂ {clock} ରେ ମିଳିପାରିବ',
  'Tanker {v} has come. Write the density below in your register.':
    'ଟ୍ୟାଙ୍କର {v} ଆସିଛି । ତଳେ ଥିବା ଘନତା ଆପଣଙ୍କ ରେଜିଷ୍ଟର ରେ ଲେଖନ୍ତୁ ।',
  'A tanker has come. Write the density below in your register.':
    'ଗୋଟିଏ ଟ୍ୟାଙ୍କର ଆସିଛି । ତଳେ ଥିବା ଘନତା ଆପଣଙ୍କ ରେଜିଷ୍ଟର ରେ ଲେଖନ୍ତୁ ।',
  'We could not read a density on this invoice. Please look at the IndianOil invoice.':
    'ଏହି ଇନଭଏସ୍ ରେ ଆମେ ଘନତା ପଢ଼ିପାରିଲୁ ନାହିଁ। ଦୟାକରି IndianOil ଇନଭଏସ୍ ଦେଖନ୍ତୁ।',
  'Tanker number is not on the invoice': 'ଇନଭଏସ୍ ରେ ଟ୍ୟାଙ୍କର ନମ୍ବର ନାହିଁ',
  'Write this in your register': 'ଏହାକୁ ଆପଣଙ୍କ ରେଜିଷ୍ଟର ରେ ଲେଖନ୍ତୁ',
  Density: 'ଘନତା',
  'Copy all': 'ସବୁ କପି କରନ୍ତୁ',
  'Copy density': 'ଘନତା କପି କରନ୍ତୁ',
  'Could not copy. Press and hold the number to copy it.':
    'କପି ହେଲା ନାହିଁ । କପି କରିବାକୁ ନମ୍ବରକୁ ଦବାଇ ଧରନ୍ତୁ ।',
  'From the IndianOil invoice. We check nothing here.':
    'IndianOil ଇନଭଏସ୍ ରୁ। ଆମେ ଏଠାରେ କିଛି ଯାଞ୍ଚ କରୁନାହୁଁ।',
  '{n} more lines on the invoice': 'ଇନଭଏସ୍ ରେ ଆଉ {n} ଟି ଲାଇନ୍',
  '1 more line on the invoice': 'ଇନଭଏସ୍ ରେ ଆଉ 1 ଟି ଲାଇନ୍',
  'From the IndianOil invoice.': 'IndianOil ଇନଭଏସ୍ ରୁ।',
  'Tanker number not recorded': 'ଟ୍ୟାଙ୍କର ନମ୍ବର ଲେଖାଯାଇ ନାହିଁ',
  "We marked this tanker as received on IndianOil's portal for you.":
    'ଆମେ ଆପଣଙ୍କ ପାଇଁ ଏହି ଟ୍ୟାଙ୍କରକୁ IndianOil ର ପୋର୍ଟାଲ୍ ରେ ପହଞ୍ଚିଲା ବୋଲି ଚିହ୍ନଟ କରିଛୁ ।',
  'The portal shows {n} short.': 'ପୋର୍ଟାଲ୍ ରେ {n} କମ୍ ପଡ଼ିଛି ବୋଲି ଦେଖାଉଛି ।',
  'The portal shows this tanker came short.': 'ପୋର୍ଟାଲ୍ ରେ ଏହି ଟ୍ୟାଙ୍କର କମ୍ ଆସିଥିବା ଦେଖାଉଛି ।',
  "We marked this tanker as received. We could not read the portal's shortage figure, so please check the portal.":
    'ଆମେ ଏହି ଟ୍ୟାଙ୍କରକୁ ପାଇଲା ବୋଲି ଚିହ୍ନିତ କରିଛୁ। ପୋର୍ଟାଲ୍ ର ଘାଟ ସଂଖ୍ୟା ଆମେ ପଢ଼ିପାରିଲୁ ନାହିଁ, ତେଣୁ ଦୟାକରି ପୋର୍ଟାଲ୍ ଯାଞ୍ଚ କରନ୍ତୁ।',
  Entered: 'ଲେଖାଯାଇଛି',
  'Condition entered': 'ସର୍ତ୍ତ ଲେଖାଯାଇଛି',
  'Short {n}': '{n} କମ୍ ପଡ଼ିଛି',
  'See the portal': 'ପୋର୍ଟାଲ୍ ଦେଖନ୍ତୁ',
  "We could not read the portal's shortage figure. Check the portal.":
    'ପୋର୍ଟାଲ୍ ର ଘାଟ ସଂଖ୍ୟା ଆମେ ପଢ଼ିପାରିଲୁ ନାହିଁ। ପୋର୍ଟାଲ୍ ଯାଞ୍ଚ କରନ୍ତୁ।',
  'total short {total}, claim short {claim}': 'ମୋଟ କମ୍ {total}, ଦାବି କମ୍ {claim}',
  'Speak to your IndianOil sales officer': 'ଆପଣଙ୍କ IndianOil ସେଲ୍ସ ଅଫିସରଙ୍କ ସହ କଥା ହୁଅନ୍ତୁ',
  RECEIVED: 'ପହଞ୍ଚିଛି',
  'SHORT {n}': '{n} କମ୍ ପଡ଼ିଛି',
  SHORT: 'କମ୍ ପଡ଼ିଛି',
  "Received: the tanker is marked as received on IndianOil's portal":
    'ପହଞ୍ଚିଛି: ଟ୍ୟାଙ୍କର IndianOil ର ପୋର୍ଟାଲ୍ ରେ ପହଞ୍ଚିଲା ବୋଲି ଚିହ୍ନଟ ହୋଇଛି',
  'Short: the portal shows litres short': 'କମ୍: ପୋର୍ଟାଲ୍ ରେ ଲିଟର କମ୍ ଦେଖାଉଛି',
  "MDG's team entered this for you.": 'MDG ଟିମ୍ ଆପଣଙ୍କ ପାଇଁ ଏହା ଲେଖିଛି ।',
  'Tanker came short by {n}': 'ଟ୍ୟାଙ୍କର {n} କମ୍ ଆସିଛି',
  'Tanker came short': 'ଟ୍ୟାଙ୍କର କମ୍ ଆସିଛି',
  'Speak to your IndianOil sales officer.': 'ଆପଣଙ୍କ IndianOil ସେଲ୍ସ ଅଫିସରଙ୍କ ସହ କଥା ହୁଅନ୍ତୁ ।',
  'Tanker receipt: check the shortage on the portal':
    'ଟ୍ୟାଙ୍କର ପ୍ରାପ୍ତି: ପୋର୍ଟାଲ୍ ରେ ଘାଟ ଯାଞ୍ଚ କରନ୍ତୁ',
  'We could not read the shortage figure. We are looking too.':
    'ଆମେ ଘାଟ ସଂଖ୍ୟା ପଢ଼ିପାରିଲୁ ନାହିଁ। ଆମେ ମଧ୍ୟ ଦେଖୁଛୁ।',
  'Tanker {v}: received, no shortage': 'ଟ୍ୟାଙ୍କର {v}: ପ୍ରାପ୍ତ ହୋଇଛି, ଘାଟ ନାହିଁ',
  'Tanker {v}: {n} short': 'ଟ୍ୟାଙ୍କର {v}: {n} କମ୍ ପଡ଼ିଛି',
  'Tanker {v}: check the portal for shortage': 'ଟ୍ୟାଙ୍କର {v}: ଘାଟ ପାଇଁ ପୋର୍ଟାଲ୍ ଯାଞ୍ଚ କରନ୍ତୁ',
  'Tanker receipt (acknowledged on the IndianOil portal)':
    'ଟ୍ୟାଙ୍କର ପ୍ରାପ୍ତି (IndianOil ପୋର୍ଟାଲ୍ ରେ ସ୍ୱୀକୃତ)',
  "MDG's team entered this at the dealer's word. MDG did not inspect the vehicle and filed no claim.":
    'MDG ଟିମ୍ ଡିଲରଙ୍କ କଥା ଅନୁସାରେ ଏହା ଲେଖିଛି । MDG ଗାଡ଼ି ଯାଞ୍ଚ କରିନାହିଁ ଏବଂ କୌଣସି ଦାବି ଦାଖଲ କରିନାହିଁ ।',
  Open: 'ଖୋଲା',
  'All {n} water checks are done.': 'ସମସ୍ତ {n} ପାଣି ଯାଞ୍ଚ ହୋଇସାରିଛି ।',
  'Water was checked in {done} of {total} windows.':
    '{total} ମଧ୍ୟରୁ {done} ସମୟ ଖଣ୍ଡରେ ପାଣି ଯାଞ୍ଚ ହୋଇଛି ।',
  'So far {done} of {total}. The day is not over.':
    'ଏପର୍ଯ୍ୟନ୍ତ {total} ମଧ୍ୟରୁ {done} । ଦିନ ଶେଷ ହୋଇନାହିଁ ।',
  'The list of checks for this day is empty.': 'ଏହି ଦିନ ପାଇଁ ଯାଞ୍ଚ ତାଲିକା ଖାଲି ଅଛି ।',
  '1 window closed before it was recorded. A window can only be recorded in its own time, so it cannot be done now. You do not need to do anything. We are looking at why.':
    '1 ଟି ୱିଣ୍ଡୋ ରେକର୍ଡ ହେବା ପୂର୍ବରୁ ବନ୍ଦ ହୋଇଗଲା। ଏକ ୱିଣ୍ଡୋ କେବଳ ନିଜ ସମୟରେ ରେକର୍ଡ ହୋଇପାରେ, ତେଣୁ ଏବେ ତାହା କରାଯାଇପାରିବ ନାହିଁ। ଆପଣଙ୍କୁ କିଛି କରିବାକୁ ପଡ଼ିବ ନାହିଁ। କାହିଁକି ହେଲା ଆମେ ଦେଖୁଛୁ।',
  '{n} windows closed before they were recorded. A window can only be recorded in its own time, so it cannot be done now. You do not need to do anything. We are looking at why.':
    '{n} ଟି ୱିଣ୍ଡୋ ରେକର୍ଡ ହେବା ପୂର୍ବରୁ ବନ୍ଦ ହୋଇଗଲା। ଏକ ୱିଣ୍ଡୋ କେବଳ ନିଜ ସମୟରେ ରେକର୍ଡ ହୋଇପାରେ, ତେଣୁ ଏବେ ତାହା କରାଯାଇପାରିବ ନାହିଁ। ଆପଣଙ୍କୁ କିଛି କରିବାକୁ ପଡ଼ିବ ନାହିଁ। କାହିଁକି ହେଲା ଆମେ ଦେଖୁଛୁ।',
  'This is not final. It can change until the day ends.':
    'ଏହା ଶେଷ ନୁହେଁ । ଦିନ ଶେଷ ନହେବା ପର୍ଯ୍ୟନ୍ତ ଏହା ବଦଳିପାରେ ।',
  '{n} {n2} recorded by your own staff, the rest by our service.':
    '{n} {n2} ଆପଣଙ୍କ ନିଜ କର୍ମଚାରୀମାନେ ଲେଖିଛନ୍ତି, ବାକି ସବୁ ଆମ ସେବା ଲେଖିଛି ।',
  'Last checked {when}': 'ଶେଷ ଯାଞ୍ଚ {when}',
  'Pump hours {from} to {to}': 'ପମ୍ପ ସମୟ {from} ରୁ {to}',
  'Pump open round the clock': 'ପମ୍ପ ଦିନରାତି ଖୋଲା',
  'Pump hours are not on the portal': 'ପମ୍ପ ସମୟ ପୋର୍ଟାଲରେ ନାହିଁ',
  'Time windows of the day': 'ଦିନର ସମୟ ଅବଧି',
  "IndianOil's names for these windows": 'ଏହି ସମୟ ଅବଧିଗୁଡ଼ିକ ପାଇଁ IndianOil ର ନାମଗୁଡ଼ିକ',
  'These are the names on the portal.': 'ଏଗୁଡ଼ିକ ପୋର୍ଟାଲରେ ଥିବା ନାମ।',
  'so far': 'ଏପର୍ଯ୍ୟନ୍ତ',
  'done, {n} missed': 'ହୋଇଛି, {n} ଛୁଟିଛି',
  '1 water check was missed': '1 ଟି ପାଣି ଯାଞ୍ଚ ଛୁଟିଛି',
  '{n} water checks were missed': '{n} ଟି ପାଣି ଯାଞ୍ଚ ଛୁଟିଛି',
  'It cannot be recorded now. You do not need to do anything.':
    'ଏବେ ଏହା ରେକର୍ଡ କରାଯାଇପାରିବ ନାହିଁ। ଆପଣଙ୍କୁ କିଛି କରିବାକୁ ପଡ଼ିବ ନାହିଁ।',
  'Check windows': 'ଯାଞ୍ଚ ସମୟ ଅବଧି',
  '1 missed': '1 ଟି ଛୁଟିଛି',
  '{n} missed': '{n} ଟି ଛୁଟିଛି',
  'Daily sales (DSR)': 'ଦୈନିକ ବିକ୍ରି (DSR)',
  'See sales report': 'ବିକ୍ରି ରିପୋର୍ଟ ଦେଖନ୍ତୁ',
  'Stock variation': 'ଷ୍ଟକ୍ ଭେରିଏସନ୍',
  'See stock variation': 'ଷ୍ଟକ୍ ଭେରିଏସନ୍ ଦେଖନ୍ତୁ',
  'Tank stock': 'ଟାଙ୍କ ଷ୍ଟକ୍',
  'See tank stock': 'ଟାଙ୍କ ଷ୍ଟକ୍ ଦେଖନ୍ତୁ',
  'Next tanker plan': 'ପରବର୍ତ୍ତୀ ଟ୍ୟାଙ୍କର ଯୋଜନା',
  'See next tanker plan': 'ପରବର୍ତ୍ତୀ ଟ୍ୟାଙ୍କର ଯୋଜନା ଦେଖନ୍ତୁ',
  'Tanker density': 'ଟ୍ୟାଙ୍କର ଘନତା',
  'See tanker density': 'ଟ୍ୟାଙ୍କର ଘନତା ଦେଖନ୍ତୁ',
  'Tanker receipt': 'ଟ୍ୟାଙ୍କର ରସିଦ',
  'See tanker receipt': 'ଟ୍ୟାଙ୍କର ରସିଦ ଦେଖନ୍ତୁ',
  'Fuel order': 'ଇନ୍ଧନ ଅର୍ଡର',
  'See fuel order': 'ଇନ୍ଧନ ଅର୍ଡର ଦେଖନ୍ତୁ',
  'Credit & DOD': 'କ୍ରେଡିଟ୍ ଓ DOD',
  'See Credit & DOD': 'କ୍ରେଡିଟ୍ ଓ DOD ଦେଖନ୍ତୁ',
  'Other ledger entries': 'ଅନ୍ୟ ଲେଜର ଏଣ୍ଟ୍ରି',
  'See other ledger entries': 'ଅନ୍ୟ ଲେଜର ଏଣ୍ଟ୍ରି ଦେଖନ୍ତୁ',
  'Calibration subsidy': 'କ୍ୟାଲିବ୍ରେସନ୍ ସବସିଡି',
  'See calibration subsidy': 'କ୍ୟାଲିବ୍ରେସନ୍ ସବସିଡି ଦେଖନ୍ତୁ',
  'Water checks': 'ପାଣି ଯାଞ୍ଚ',
  'See water checks': 'ପାଣି ଯାଞ୍ଚ ଦେଖନ୍ତୁ',
  'Supply status': 'ସପ୍ଲାଇ ସ୍ଥିତି',
  'See supply status': 'ସପ୍ଲାଇ ସ୍ଥିତି ଦେଖନ୍ତୁ',
  'See DU OTP': 'DU OTP ଦେଖନ୍ତୁ',
  'Declaration filed': 'ଘୋଷଣାପତ୍ର ଦାଖଲ ହୋଇଛି',
  'See declaration filed': 'ଦାଖଲ ହୋଇଥିବା ଘୋଷଣାପତ୍ର ଦେଖନ୍ତୁ',
  'Mock drill': 'ମକ୍ ଡ୍ରିଲ୍',
  'See mock drill': 'ମକ୍ ଡ୍ରିଲ୍ ଦେଖନ୍ତୁ',
  'Electrical audit': 'ଇଲେକ୍ଟ୍ରିକାଲ୍ ଅଡିଟ୍',
  'See electrical audit': 'ଇଲେକ୍ଟ୍ରିକାଲ୍ ଅଡିଟ୍ ଦେଖନ୍ତୁ',
  'Papers running out': 'କାଗଜପତ୍ର ଶେଷ ହେବାକୁ ଯାଉଛି',
  'See papers running out': 'ଶେଷ ହେବାକୁ ଯାଉଥିବା କାଗଜପତ୍ର ଦେଖନ୍ତୁ',
  'News from MDG': 'MDG ର ଖବର',
  'Open news from MDG': 'MDG ର ଖବର ଖୋଲନ୍ତୁ',
  'Sales & stock': 'ବିକ୍ରି ଓ ଷ୍ଟକ୍',
  Tanker: 'ଟ୍ୟାଙ୍କର',
  Money: 'ଟଙ୍କାପଇସା',
  'Water & supply': 'ପାଣି ଓ ସପ୍ଲାଇ',
  'Papers & filings': 'କାଗଜପତ୍ର ଓ ଫାଇଲିଂ',
  All: 'ସବୁ',
  Problem: 'ସମସ୍ୟା',
  'We are on it': 'ଆମେ ଦେଖୁଛୁ',
  'All fine': 'ସବୁ ଠିକ୍ ଅଛି',
  Info: 'ସୂଚନା',
  Water: 'ପାଣି',
  Stock: 'ଷ୍ଟକ୍',
  'What to do': "କ'ଣ କରିବେ",
  'Supply is stopped': 'ସପ୍ଲାଇ ବନ୍ଦ ଅଛି',
  'On the portal': 'ପୋର୍ଟାଲରେ',
  'Calibration certificate': 'କ୍ୟାଲିବ୍ରେସନ୍ ସାର୍ଟିଫିକେଟ୍',
  'A short remark': 'ଗୋଟିଏ ଛୋଟ ମନ୍ତବ୍ୟ',
  'Tanker number': 'ଟ୍ୟାଙ୍କର ନମ୍ବର',
  Fuel: 'ଇନ୍ଧନ',
  'Days left': 'ବାକି ଦିନ',
  'No order': 'ଅର୍ଡର ନାହିଁ',
  'Depot closed': 'ଡିପୋ ବନ୍ଦ',
  Empty: 'ଖାଲି',
  'All clear': 'ସବୁ ଠିକ୍',
  'No reading': 'ରିଡିଂ ନାହିଁ',
  Quantity: 'ପରିମାଣ',
  'IndianOil invoice': 'IndianOil ଇନଭଏସ୍',
  'Invoice number': 'ଇନଭଏସ୍ ନମ୍ବର',
  'No shortage': 'ଘାଟ ନାହିଁ',
  'MDG did not inspect the vehicle and filed no claim.':
    'MDG ଗାଡ଼ି ପରିଦର୍ଶନ କରିନାହିଁ ଏବଂ କୌଣସି ଦାବି ଦାଖଲ କରିନାହିଁ।',
  'For any change, speak to your IndianOil sales officer.':
    'ଯେକୌଣସି ବଦଳ ପାଇଁ ଆପଣଙ୍କ IndianOil ସେଲ୍ସ ଅଫିସରଙ୍କ ସହ କଥା ହୁଅନ୍ତୁ।',
  Missed: 'ଛୁଟିଛି',
  'to do': 'କରିବାକୁ ଅଛି',
  'outstanding and late': 'ବାକି ଏବଂ ଡେରି ହୋଇଛି',
  'MDG asked for it again': 'MDG ଏହାକୁ ପୁଣି ମାଗିଛି',
  'MDG is checking it': 'MDG ଏହାକୁ ଯାଞ୍ଚ କରୁଛି',
  "Our DSR starts on {en}, so sales from the 1st to {en2} are not in the month's total. Fill in this month's total sales up to {en3} (in litres) from your register, and the report will show the full month.":
    'ଆମ DSR {en} ରୁ ଆରମ୍ଭ ହୁଏ, ତେଣୁ 1 ତାରିଖରୁ {en2} ପର୍ଯ୍ୟନ୍ତ ବିକ୍ରି ମାସର ମୋଟରେ ନାହିଁ। ଆପଣଙ୍କ ରେଜିଷ୍ଟରରୁ {en3} ପର୍ଯ୍ୟନ୍ତ ଏହି ମାସର ମୋଟ ବିକ୍ରି (ଲିଟରରେ) ଭରନ୍ତୁ, ରିପୋର୍ଟରେ ପୂରା ମାସ ଦେଖାଯିବ।',
  '{labelEn}: {litres} L looks far too high for your daily sales up to {en}. Please check your register once.':
    '{labelEn}: {en} ପର୍ଯ୍ୟନ୍ତ ଆପଣଙ୍କ ଦୈନିକ ବିକ୍ରି ତୁଳନାରେ {litres} L ବହୁତ ଅଧିକ ଲାଗୁଛି। ଦୟାକରି ଥରେ ଆପଣଙ୍କ ରେଜିଷ୍ଟର ଯାଞ୍ଚ କରନ୍ତୁ।',
  '{labelEn}: {litres} L looks far too low for your daily sales up to {en}. Please check your register once.':
    '{labelEn}: {en} ପର୍ଯ୍ୟନ୍ତ ଆପଣଙ୍କ ଦୈନିକ ବିକ୍ରି ତୁଳନାରେ {litres} L ବହୁତ କମ୍ ଲାଗୁଛି। ଦୟାକରି ଥରେ ଆପଣଙ୍କ ରେଜିଷ୍ଟର ଯାଞ୍ଚ କରନ୍ତୁ।',
  'We corrected the DSR for {en}. Please use this one, not the earlier copy.':
    'ଆମେ {en} ର DSR ସଂଶୋଧନ କରିଛୁ। ଦୟାକରି ଏହାକୁ ବ୍ୟବହାର କରନ୍ତୁ, ପୂର୍ବ କପି ନୁହେଁ।',
  'The DSR for {en} is ready. Stock variation is within the limit.':
    '{en} ର DSR ପ୍ରସ୍ତୁତ ଅଛି। ଷ୍ଟକ୍ ଭେରିଏସନ୍ ସୀମା ଭିତରେ ଅଛି।',
  'The DSR for {en} is ready. Stock variation is over the limit, please take a look.':
    '{en} ର DSR ପ୍ରସ୍ତୁତ ଅଛି। ଷ୍ଟକ୍ ଭେରିଏସନ୍ ସୀମା ଉପରେ ଅଛି, ଦୟାକରି ଦେଖନ୍ତୁ।',
  'Here are the daily sales for {en}.': '{en} ର ଦୈନିକ ବିକ୍ରି ଏଠାରେ ଅଛି।',
  'A DU OTP acknowledgement is pending and IndianOil has stopped your supply. Tap “Do it for me” below and we will do the rest.':
    'ଏକ DU OTP ସ୍ୱୀକୃତି ବାକି ଅଛି ଏବଂ IndianOil ଆପଣଙ୍କ ସପ୍ଲାଇ ବନ୍ଦ କରିଦେଇଛି। ତଳେ “ମୋ ପାଇଁ କରିଦିଅନ୍ତୁ” ଦବାନ୍ତୁ, ବାକି ସବୁ ଆମେ କରିବୁ।',
  'A DU OTP acknowledgement is pending. Tap “Do it for me” below and we will do the rest.':
    'ଏକ DU OTP ସ୍ୱୀକୃତି ବାକି ଅଛି। ତଳେ “ମୋ ପାଇଁ କରିଦିଅନ୍ତୁ” ଦବାନ୍ତୁ, ବାକି ସବୁ ଆମେ କରିବୁ।',
  'A DU OTP acknowledgement is pending': 'ଏକ DU OTP ସ୍ୱୀକୃତି ବାକି ଅଛି',
  'A DU OTP acknowledgement is pending and supply is stopped. We can submit it for you.':
    'ଏକ DU OTP ସ୍ୱୀକୃତି ବାକି ଅଛି ଏବଂ ସପ୍ଲାଇ ବନ୍ଦ ଅଛି। ଆମେ ଆପଣଙ୍କ ପାଇଁ ଦାଖଲ କରିଦେଇପାରିବୁ।',
  "A DU OTP acknowledgement is pending on IndianOil's portal. We can submit it for you.":
    'IndianOil ର ପୋର୍ଟାଲ୍ ରେ ଏକ DU OTP ସ୍ୱୀକୃତି ବାକି ଅଛି। ଆମେ ଆପଣଙ୍କ ପାଇଁ ଦାଖଲ କରିଦେଇପାରିବୁ।',
  'We submitted the DU OTP acknowledgement': 'ଆମେ DU OTP ସ୍ୱୀକୃତି ଦାଖଲ କରିଛୁ',
  'We submitted your DU OTP acknowledgement to IndianOil':
    'ଆମେ ଆପଣଙ୍କ DU OTP ସ୍ୱୀକୃତି IndianOil କୁ ଦାଖଲ କରିଛୁ',
  'Your tanker plan is ready. {headlineSentences}':
    'ଆପଣଙ୍କ ଟ୍ୟାଙ୍କର ଯୋଜନା ପ୍ରସ୍ତୁତ ଅଛି। {headlineSentences}',
  'Your {names} login is not working': 'ଆପଣଙ୍କ {names} ଲଗଇନ୍ କାମ କରୁନାହିଁ',
  'Enter your {names} login': 'ଆପଣଙ୍କ {names} ଲଗଇନ୍ ଦିଅନ୍ତୁ',
  '• Invoice {named}: acknowledged': '• ଇନଭଏସ୍ {named}: ସ୍ୱୀକୃତ',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded and the rest were missed. Please open the report to see which.':
    '{en} ର ପାଣି ଯାଞ୍ଚ ରିପୋର୍ଟ ପ୍ରସ୍ତୁତ। {totalSlots} ଟି ସମୟ ଅବଧିରୁ {recordedSlots} ଟି ରେକର୍ଡ ହୋଇଛି, ବାକି ଛୁଟିଛି। କେଉଁଗୁଡ଼ିକ ଦେଖିବାକୁ ଦୟାକରି ରିପୋର୍ଟ ଖୋଲନ୍ତୁ।',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows recorded so far.':
    '{en} ର ପାଣି ଯାଞ୍ଚ ରିପୋର୍ଟ ପ୍ରସ୍ତୁତ। ଏପର୍ଯ୍ୟନ୍ତ {totalSlots} ଟି ସମୟ ଅବଧିରୁ {recordedSlots} ଟି ରେକର୍ଡ ହୋଇଛି।',
  'The water check report for {en} is ready. {recordedSlots} of {totalSlots} windows were recorded.':
    '{en} ର ପାଣି ଯାଞ୍ଚ ରିପୋର୍ଟ ପ୍ରସ୍ତୁତ। {totalSlots} ଟି ସମୟ ଅବଧିରୁ {recordedSlots} ଟି ରେକର୍ଡ ହୋଇଛି।',
  'Enter your eMaaptaul login': 'ଆପଣଙ୍କ eMaaptaul ଲଗଇନ୍ ଦିଅନ୍ତୁ',
  'What it was': "ଏହା କ'ଣ ଥିଲା",
  Amount: 'ଟଙ୍କାର ପରିମାଣ',
  'simple English': 'ସରଳ ଇଂରାଜୀ',
  'We have our own tanker': 'ଆମର ନିଜର ଟ୍ୟାଙ୍କର ଅଛି',
  'Hired tanker': 'ଭଡ଼ା ଟ୍ୟାଙ୍କର',
  'Our own tanker': 'ଆମର ନିଜ ଟ୍ୟାଙ୍କର',
  Yes: 'ହଁ',
  'Yes, one more': 'ହଁ, ଆଉ ଗୋଟିଏ',
  'No, that is enough': 'ନା, ଏତିକି ଯଥେଷ୍ଟ',
  'One more': 'ଆଉ ଗୋଟିଏ',
  'Cancel one, place new': 'ଗୋଟିଏ ବାତିଲ୍ କରି ନୂଆ ଦିଅନ୍ତୁ',
  'That is enough': 'ଏତିକି ଯଥେଷ୍ଟ',
  'Sorry, I did not quite get that. Please pick one below:':
    'କ୍ଷମା କରନ୍ତୁ, ମୁଁ ଠିକ୍ ବୁଝିପାରିଲି ନାହିଁ । ଦୟାକରି ତଳୁ ଗୋଟିଏ ବାଛନ୍ତୁ:',
  "Okay — we're placing your order on IndianOil's portal now. We'll tell you here what the portal says. To stop it, write \"stop\" now.":
    'ଠିକ୍ ଅଛି — ଆମେ ଏବେ IndianOil ର ପୋର୍ଟାଲରେ ଆପଣଙ୍କ ଅର୍ଡର ଦେଉଛୁ । ପୋର୍ଟାଲ କ\'ଣ କହୁଛି ତାହା ଆମେ ଏଠାରେ ଜଣାଇବୁ । ଏହାକୁ ବନ୍ଦ କରିବାକୁ ଏବେ "stop" ଲେଖନ୍ତୁ ।',
  "Okay — we're cancelling the order on IndianOil's portal now. We'll tell you here what the portal says.":
    "ଠିକ୍ ଅଛି — ଆମେ ଏବେ IndianOil ର ପୋର୍ଟାଲରେ ଅର୍ଡର ବାତିଲ୍ କରୁଛୁ । ପୋର୍ଟାଲ କ'ଣ କହୁଛି ତାହା ଆମେ ଏଠାରେ ଜଣାଇବୁ ।",
  'To place this as one more load, reply "yes, one more". If not, reply "no".':
    'ଏହାକୁ ଆଉ ଗୋଟିଏ ଲୋଡ୍ ଭାବେ ଦେବାକୁ, "yes, one more" ଲେଖନ୍ତୁ । ନହେଲେ "no" ଲେଖନ୍ତୁ ।',
  "We'll check this and reply right here.": 'ଆମେ ଏହା ଯାଞ୍ଚ କରିବୁ ଏବଂ ଏଠାରେ ହିଁ ଉତ୍ତର ଦେବୁ ।',
  "We're a little busy right now. Everything you've asked has reached us — we'll reply right here.":
    'ଆମେ ଏବେ ଟିକେ ବ୍ୟସ୍ତ ଅଛୁ । ଆପଣ ଯାହା ପଚାରିଛନ୍ତି ସବୁ ଆମ ପାଖରେ ପହଞ୍ଚିଛି — ଆମେ ଏଠାରେ ହିଁ ଉତ୍ତର ଦେବୁ ।',
  "We've sent the Daily Sales Report for {date}. The button on our message opens it.":
    'ଆମେ {date} ର Daily Sales Report ପଠାଇଛୁ । ଆମ ମେସେଜ୍ ର ବଟନ୍ ଏହାକୁ ଖୋଲେ ।',
  'The report for {date} is ready and we are checking it. We will send it here once that is done.':
    '{date} ର ରିପୋର୍ଟ ପ୍ରସ୍ତୁତ ହୋଇଛି ଏବଂ ଆମେ ଏହାକୁ ଯାଞ୍ଚ କରୁଛୁ । ଏହା ଶେଷ ହେଲେ ଆମେ ଏଠାରେ ପଠାଇବୁ ।',
  "The report for {date} isn't ready yet. We're looking into it.":
    '{date} ର ରିପୋର୍ଟ ଏପର୍ଯ୍ୟନ୍ତ ପ୍ରସ୍ତୁତ ହୋଇନାହିଁ । ଆମେ ଏହାକୁ ଦେଖୁଛୁ ।',
  'The report for {date} is being corrected. We will send the corrected one here as soon as it is done.':
    '{date} ର ରିପୋର୍ଟକୁ ସଂଶୋଧନ କରାଯାଉଛି । ଏହା ଶେଷ ହେବା ମାତ୍ରେ ଆମେ ସଂଶୋଧିତ ରିପୋର୍ଟ ଏଠାରେ ପଠାଇବୁ ।',
  "The report for {date} isn't ready yet. The newest one we have is for {have}, and we've already sent it — the button on our message opens it.":
    '{date} ର ରିପୋର୍ଟ ଏପର୍ଯ୍ୟନ୍ତ ପ୍ରସ୍ତୁତ ହୋଇନାହିଁ । ଆମ ପାଖରେ ଥିବା ସବୁଠାରୁ ନୂଆ ରିପୋର୍ଟ {have} ର, ଏବଂ ତାହା ଆମେ ପୂର୍ବରୁ ପଠାଇସାରିଛୁ — ଆମ ମେସେଜ୍ ର ବଟନ୍ ଏହାକୁ ଖୋଲେ ।',
  "The report for {date} isn't ready yet. The most recent one we have is for {have}, and we are checking that one.":
    '{date} ର ରିପୋର୍ଟ ଏପର୍ଯ୍ୟନ୍ତ ପ୍ରସ୍ତୁତ ହୋଇନାହିଁ । ଆମ ପାଖରେ ଥିବା ସବୁଠାରୁ ନୂଆ ରିପୋର୍ଟ {have} ର, ଏବଂ ଆମେ ସେହିଟିକୁ ଯାଞ୍ଚ କରୁଛୁ ।',
  "We don't have anything recorded for {date} yet. We're looking into it.":
    '{date} ପାଇଁ ଆମ ପାଖରେ ଏପର୍ଯ୍ୟନ୍ତ କିଛି ରେକର୍ଡ ହୋଇନାହିଁ । ଆମେ ଏହାକୁ ଯାଞ୍ଚ କରୁଛୁ ।',
  "Your {field} is not on our file yet. Tell us and we'll add it.":
    'ଆପଣଙ୍କ {field} ଆମ ଫାଇଲରେ ଏପର୍ଯ୍ୟନ୍ତ ନାହିଁ । ଆମକୁ କହନ୍ତୁ, ଆମେ ଯୋଡ଼ିଦେବୁ ।',
  'These outlet details are on our file: {items}. Tell us which one you need.':
    'ଏହି ପେଟ୍ରୋଲ ପମ୍ପ ବିବରଣୀ ଆମ ଫାଇଲରେ ଅଛି: {items} । ଆପଣଙ୍କୁ କେଉଁଟି ଦରକାର ତାହା ଆମକୁ କହନ୍ତୁ ।',
  'No outlet details are recorded with us yet.':
    'ଆମ ପାଖରେ ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ପେଟ୍ରୋଲ ପମ୍ପ ବିବରଣୀ ରେକର୍ଡ ହୋଇନାହିଁ ।',
  'These are still left: {items}. The full list, and where to send the photos, is under the Kavach button at the bottom.':
    'ଏଗୁଡ଼ିକ ଏପର୍ଯ୍ୟନ୍ତ ବାକି ଅଛି: {items} । ପୂରା ତାଲିକା, ଏବଂ ଫଟୋ କେଉଁଠି ପଠାଇବେ, ତାହା ତଳେ ଥିବା Kavach ବଟନ୍ ତଳେ ଅଛି ।',
  "There's nothing left on your side right now. What MDG is still checking shows under the Kavach button at the bottom.":
    'ଏବେ ଆପଣଙ୍କ ପକ୍ଷରୁ କିଛି ବାକି ନାହିଁ । MDG ଏପର୍ଯ୍ୟନ୍ତ ଯାହା ଯାଞ୍ଚ କରୁଛି ତାହା ତଳେ ଥିବା Kavach ବଟନ୍ ତଳେ ଦେଖାଯାଏ ।',
  'We need these papers from you: {items}': 'ଆମକୁ ଆପଣଙ୍କଠାରୁ ଏହି କାଗଜପତ୍ର ଦରକାର: {items}',
  'These papers of yours are on our file: {items}': 'ଆପଣଙ୍କର ଏହି କାଗଜପତ୍ର ଆମ ଫାଇଲରେ ଅଛି: {items}',
  'None of your papers are on our file yet.': 'ଆପଣଙ୍କର କୌଣସି କାଗଜପତ୍ର ଏପର୍ଯ୍ୟନ୍ତ ଆମ ଫାଇଲରେ ନାହିଁ ।',
  'Your {paper} is on our file. No validity date is recorded against it.':
    'ଆପଣଙ୍କ {paper} ଆମ ଫାଇଲରେ ଅଛି । ଏହାର କୌଣସି ବୈଧତା ତାରିଖ ରେକର୍ଡ ହୋଇନାହିଁ ।',
  "We'll check the rest and reply right here.": 'ଆମେ ବାକି ଯାଞ୍ଚ କରିବୁ ଏବଂ ଏଠାରେ ହିଁ ଉତ୍ତର ଦେବୁ ।',
  "Nothing is waiting on you right now — what's left is on our side.":
    'ଏବେ ଆପଣଙ୍କ ପାଇଁ କିଛି ଅପେକ୍ଷା କରି ନାହିଁ — ଯାହା ବାକି ଅଛି ତାହା ଆମ ପକ୍ଷରେ ଅଛି ।',
  'We need these from you: {items}': 'ଆମକୁ ଆପଣଙ୍କଠାରୁ ଏଗୁଡ଼ିକ ଦରକାର: {items}',
  'Nothing is pending from your side. These are with us and we are looking at them: {items}':
    'ଆପଣଙ୍କ ପକ୍ଷରୁ କିଛି ବାକି ନାହିଁ । ଏଗୁଡ଼ିକ ଆମ ପାଖରେ ଅଛି ଏବଂ ଆମେ ଦେଖୁଛୁ: {items}',
  "That figure isn't one we can give out over chat. We'll look into it and reply right here.":
    'ସେହି ଅଙ୍କ ଆମେ ଚାଟ୍ ରେ ଦେଇପାରିବୁ ନାହିଁ । ଆମେ ଏହାକୁ ଦେଖିବୁ ଏବଂ ଏଠାରେ ହିଁ ଉତ୍ତର ଦେବୁ ।',
  "Right — we'll take this up and reply right here.":
    'ଠିକ୍ ଅଛି — ଆମେ ଏହାକୁ ହାତକୁ ନେବୁ ଏବଂ ଏଠାରେ ହିଁ ଉତ୍ତର ଦେବୁ ।',
  "Got what you sent. We'll take a look and reply right here.":
    'ଆପଣ ଯାହା ପଠାଇଲେ ତାହା ପାଇଲୁ । ଆମେ ଦେଖିବୁ ଏବଂ ଏଠାରେ ହିଁ ଉତ୍ତର ଦେବୁ ।',
  "We couldn't make out this voice note. Please record it again, or type your question here.":
    'ଆମେ ଏହି ଭଏସ୍ ନୋଟ୍ ବୁଝିପାରିଲୁ ନାହିଁ । ଦୟାକରି ଏହାକୁ ପୁଣି ରେକର୍ଡ କରନ୍ତୁ, ନହେଲେ ଆପଣଙ୍କ ପ୍ରଶ୍ନ ଏଠାରେ ଲେଖନ୍ତୁ ।',
  'This voice note is too long for us. Please send a shorter one, or type your question here.':
    'ଏହି ଭଏସ୍ ନୋଟ୍ ଆମ ପାଇଁ ବହୁତ ଲମ୍ବା । ଦୟାକରି ଛୋଟ ଗୋଟିଏ ପଠାନ୍ତୁ, ନହେଲେ ଆପଣଙ୍କ ପ୍ରଶ୍ନ ଏଠାରେ ଲେଖନ୍ତୁ ।',
  "We couldn't make out this voice note. We'll look into it — or you can type it here.":
    'ଆମେ ଏହି ଭଏସ୍ ନୋଟ୍ ବୁଝିପାରିଲୁ ନାହିଁ । ଆମେ ଏହାକୁ ଦେଖିବୁ — ନହେଲେ ଆପଣ ଏଠାରେ ଲେଖିପାରିବେ ।',
  "This one needs a proper look from us — we'll reply right here.":
    'ଏହାକୁ ଆମକୁ ଭଲ ଭାବେ ଦେଖିବାକୁ ପଡ଼ିବ — ଆମେ ଏଠାରେ ହିଁ ଉତ୍ତର ଦେବୁ ।',
  "We want to be sure before we answer this — we'll check and reply right here.":
    'ଏହାର ଉତ୍ତର ଦେବା ପୂର୍ବରୁ ଆମେ ନିଶ୍ଚିତ ହେବାକୁ ଚାହୁଁଛୁ — ଆମେ ଯାଞ୍ଚ କରି ଏଠାରେ ହିଁ ଉତ୍ତର ଦେବୁ ।',
  'We will see this in the morning and reply right here.':
    'ଆମେ ଏହାକୁ ସକାଳେ ଦେଖିବୁ ଏବଂ ଏଠାରେ ହିଁ ଉତ୍ତର ଦେବୁ ।',
  "We couldn't make this out, so we're taking a look at your messages. We'll reply here.":
    'ଆମେ ଏହା ବୁଝିପାରିଲୁ ନାହିଁ, ତେଣୁ ଆପଣଙ୍କ ମେସେଜ୍ ଗୁଡ଼ିକୁ ଦେଖୁଛୁ । ଆମେ ଏଠାରେ ଉତ୍ତର ଦେବୁ ।',
  "We can only look at your own pump's records. If this is about another outlet, tell us right here.":
    'ଆମେ କେବଳ ଆପଣଙ୍କ ନିଜ ପେଟ୍ରୋଲ ପମ୍ପର ରେକର୍ଡ ଦେଖିପାରିବୁ । ଏହା ଅନ୍ୟ ପେଟ୍ରୋଲ ପମ୍ପ ବିଷୟରେ ହେଲେ, ଆମକୁ ଏଠାରେ ହିଁ କହନ୍ତୁ ।',
  "Tell us the name and we'll check it for you.": 'ଆମକୁ ନାମ କହନ୍ତୁ, ଆମେ ଆପଣଙ୍କ ପାଇଁ ଯାଞ୍ଚ କରିବୁ ।',
  "Got the density register page for {date} and it's on the record. We'll take a look.":
    '{date} ର ଘନତା ରେଜିଷ୍ଟର ପୃଷ୍ଠା ପାଇଲୁ ଏବଂ ଏହା ରେକର୍ଡରେ ଅଛି । ଆମେ ଦେଖିବୁ ।',
  "Got the photo, we have it. Nothing is pending from your side right now, but we'll still take a look at it.":
    'ଫଟୋ ପାଇଲୁ, ଆମ ପାଖରେ ଅଛି । ଏବେ ଆପଣଙ୍କ ପକ୍ଷରୁ କିଛି ବାକି ନାହିଁ, ତଥାପି ଆମେ ଏହାକୁ ଦେଖିବୁ ।',
  "Got the photo, we'll look at it. But your order isn't complete yet — please answer our question above, here.":
    'ଫଟୋ ପାଇଲୁ, ଆମେ ଦେଖିବୁ । କିନ୍ତୁ ଆପଣଙ୍କ ଅର୍ଡର ଏପର୍ଯ୍ୟନ୍ତ ସମ୍ପୂର୍ଣ୍ଣ ହୋଇନାହିଁ — ଦୟାକରି ଆମର ଉପରେ ଥିବା ପ୍ରଶ୍ନର ଉତ୍ତର ଏଠାରେ ଦିଅନ୍ତୁ ।',
  "Got the photo, we'll look at it. But your order isn't complete yet — pick your answer to our question below, or type it here.":
    'ଫଟୋ ପାଇଲୁ, ଆମେ ଦେଖିବୁ । କିନ୍ତୁ ଆପଣଙ୍କ ଅର୍ଡର ଏପର୍ଯ୍ୟନ୍ତ ସମ୍ପୂର୍ଣ୍ଣ ହୋଇନାହିଁ — ଆମର ତଳେ ଥିବା ପ୍ରଶ୍ନର ଉତ୍ତର ବାଛନ୍ତୁ, ନହେଲେ ଏଠାରେ ଲେଖନ୍ତୁ ।',
  "Got the photo, we have it, but we couldn't add it to the register for that day. We'll sort it out.":
    'ଫଟୋ ପାଇଲୁ, ଆମ ପାଖରେ ଅଛି, କିନ୍ତୁ ଆମେ ଏହାକୁ ସେହି ଦିନର ରେଜିଷ୍ଟରରେ ଯୋଡ଼ିପାରିଲୁ ନାହିଁ । ଆମେ ଏହାକୁ ଠିକ୍ କରିବୁ ।',
  and: 'ଏବଂ',
  'Your Kavach Shuruaat plan is not active yet. It starts as soon as the payment is done, and until then there are no answers here. The payment details were sent to your WhatsApp and SMS.':
    'ଆପଣଙ୍କ Kavach Shuruaat ପ୍ଲାନ୍ ଏପର୍ଯ୍ୟନ୍ତ ଚାଲୁ ହୋଇନାହିଁ । ପେମେଣ୍ଟ ହେବା ମାତ୍ରେ ଏହା ଆରମ୍ଭ ହେବ, ଏବଂ ସେ ପର୍ଯ୍ୟନ୍ତ ଏଠାରେ କୌଣସି ଉତ୍ତର ମିଳିବ ନାହିଁ । ପେମେଣ୍ଟ ବିବରଣୀ ଆପଣଙ୍କ WhatsApp ଓ SMS କୁ ପଠାଯାଇଛି ।',
  'Your Kavach Shuruaat plan is not active right now. Sorry, we could not send the payment details just now.':
    'ଆପଣଙ୍କ Kavach Shuruaat ପ୍ଲାନ୍ ଏବେ ଚାଲୁ ନାହିଁ । କ୍ଷମା କରନ୍ତୁ, ଆମେ ଏବେ ପେମେଣ୍ଟ ବିବରଣୀ ପଠାଇ ପାରିଲୁ ନାହିଁ ।',
  ' In a little while, tap the button in the app that sends the payment details again.':
    ' କିଛି ସମୟ ପରେ, ଆପ୍ ରେ ଥିବା ପେମେଣ୍ଟ ବିବରଣୀ ପୁଣି ପଠାଇବା ବଟନ୍ ଦବାନ୍ତୁ ।',
  ' Whenever you want to start again, write anything here or tap "Get the payment details again" in the app, and the payment details will come to your WhatsApp and SMS again.':
    ' ଆପଣ ଯେତେବେଳେ ପୁଣି ଆରମ୍ଭ କରିବାକୁ ଚାହିଁବେ, ଏଠାରେ କିଛି ଲେଖନ୍ତୁ କିମ୍ବା ଆପ୍ ରେ "ପେମେଣ୍ଟ ବିବରଣୀ ପୁଣି ପାଆନ୍ତୁ" ଦବାନ୍ତୁ, ପେମେଣ୍ଟ ବିବରଣୀ ଆପଣଙ୍କ WhatsApp ଓ SMS କୁ ପୁଣି ଆସିବ ।',
  ' To start again, tap "Get the payment details again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' ପୁଣି ଆରମ୍ଭ କରିବାକୁ, ଆପ୍ ରେ "ପେମେଣ୍ଟ ବିବରଣୀ ପୁଣି ପାଆନ୍ତୁ" ଦବାନ୍ତୁ, ପେମେଣ୍ଟ ବିବରଣୀ ଆପଣଙ୍କ WhatsApp ଓ SMS କୁ ଆସିବ ।',
  'Your Kavach Shuruaat plan has ended, so there are no answers here for now.':
    'ଆପଣଙ୍କ Kavach Shuruaat ପ୍ଲାନ୍ ଶେଷ ହୋଇଯାଇଛି, ତେଣୁ ଏବେ ଏଠାରେ କୌଣସି ଉତ୍ତର ମିଳିବ ନାହିଁ ।',
  ' To start it again, tap "Start again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' ଏହାକୁ ପୁଣି ଆରମ୍ଭ କରିବାକୁ, ଆପ୍ ରେ "ପୁଣି ଆରମ୍ଭ କରନ୍ତୁ" ଦବାନ୍ତୁ, ପେମେଣ୍ଟ ବିବରଣୀ ଆପଣଙ୍କ WhatsApp ଓ SMS କୁ ଆସିବ ।',
  'Your Kavach Shuruaat plan is not running, so there are no answers here for now.':
    'ଆପଣଙ୍କ Kavach Shuruaat ପ୍ଲାନ୍ ଚାଲୁ ନାହିଁ, ତେଣୁ ଏବେ ଏଠାରେ କୌଣସି ଉତ୍ତର ମିଳିବ ନାହିଁ ।',
  ' To start it, tap "Start again" in the app, and the payment details will come to your WhatsApp and SMS.':
    ' ଏହାକୁ ଆରମ୍ଭ କରିବାକୁ, ଆପ୍ ରେ "ପୁଣି ଆରମ୍ଭ କରନ୍ତୁ" ଦବାନ୍ତୁ, ପେମେଣ୍ଟ ବିବରଣୀ ଆପଣଙ୍କ WhatsApp ଓ SMS କୁ ଆସିବ ।',
  "I can't read photos or files. Please type your question.":
    'ମୁଁ ଫଟୋ କିମ୍ବା ଫାଇଲ୍ ପଢ଼ିପାରେ ନାହିଁ । ଦୟାକରି ଆପଣଙ୍କ ପ୍ରଶ୍ନ ଲେଖନ୍ତୁ ।',
  "I couldn't make out the voice note. Please type the question or record it again.":
    'ମୁଁ ଭଏସ୍ ନୋଟ୍ ବୁଝିପାରିଲି ନାହିଁ । ଦୟାକରି ପ୍ରଶ୍ନ ଲେଖନ୍ତୁ, ନହେଲେ ପୁଣି ରେକର୍ଡ କରନ୍ତୁ ।',
  'I answer questions about opening and running a petrol pump. Please ask yours.':
    'ମୁଁ ପେଟ୍ରୋଲ ପମ୍ପ ଖୋଲିବା ଏବଂ ଚଲାଇବା ବିଷୟରେ ପ୍ରଶ୍ନର ଉତ୍ତର ଦିଏ । ଦୟାକରି ଆପଣଙ୍କ ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ ।',
  "Sorry, I couldn't put the answer together just now. Please ask again in a little while.":
    'କ୍ଷମା କରନ୍ତୁ, ମୁଁ ଏବେ ଉତ୍ତର ପ୍ରସ୍ତୁତ କରିପାରିଲି ନାହିଁ । ଦୟାକରି କିଛି ସମୟ ପରେ ପୁଣି ପଚାରନ୍ତୁ ।',
  'We have finished this.': 'ଆମେ ଏହା ଶେଷ କରିଛୁ ।',
  'Sorry, this is taking a little longer. We are on it and will tell you here soon.':
    'କ୍ଷମା କରନ୍ତୁ, ଏଥିରେ ଟିକେ ଅଧିକ ସମୟ ଲାଗୁଛି । ଆମେ ଏଥିରେ ଲାଗିଛୁ ଏବଂ ଶୀଘ୍ର ଏଠାରେ ଜଣାଇବୁ ।',
  'We could not start this just now and will look into it. Please try again later, or tell us here.':
    'ଆମେ ଏବେ ଏହାକୁ ଆରମ୍ଭ କରିପାରିଲୁ ନାହିଁ ଏବଂ ଏହାକୁ ଦେଖିବୁ । ଦୟାକରି ପରେ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ, ନହେଲେ ଆମକୁ ଏଠାରେ କହନ୍ତୁ ।',
  'The website has locked this login. We will help you open it.':
    'ୱେବସାଇଟ୍ ଏହି ଲଗଇନ୍ ଲକ୍ କରିଦେଇଛି । ଆମେ ଏହାକୁ ଖୋଲିବାରେ ଆପଣଙ୍କୁ ସାହାଯ୍ୟ କରିବୁ ।',
  'The password could not be reset this time. Please try again, or tell us here.':
    'ଏଥର ପାସୱାର୍ଡ ରିସେଟ୍ ହୋଇପାରିଲା ନାହିଁ । ଦୟାକରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ, କିମ୍ବା ଏଠାରେ ଆମକୁ କୁହନ୍ତୁ ।',
  'We need your eMaaptaul login': 'ଆମକୁ ଆପଣଙ୍କ eMaaptaul ଲଗଇନ୍ ଦରକାର',
  'We need your eMaaptaul login for the calibration claim':
    'ଆମକୁ କ୍ୟାଲିବ୍ରେସନ୍ ଦାବି ପାଇଁ ଆପଣଙ୍କ eMaaptaul ଲଗଇନ୍ ଦରକାର',
  'We already have one for this and are checking it.':
    'ଏଥିପାଇଁ ଆମ ପାଖରେ ପୂର୍ବରୁ ଗୋଟିଏ ଅଛି ଏବଂ ଆମେ ଏହାକୁ ଯାଞ୍ଚ କରୁଛୁ ।',
  'We could not record this photo. We will look at it.':
    'ଆମେ ଏହି ଫଟୋ ରେକର୍ଡ କରିପାରିଲୁ ନାହିଁ । ଆମେ ଏହାକୁ ଦେଖିବୁ ।',
  'Your credit and DOD report is ready. We are checking it once and will send it here shortly.':
    'ଆପଣଙ୍କ କ୍ରେଡିଟ୍ ଓ DOD ରିପୋର୍ଟ ତିଆରି ହୋଇଛି । ଆମେ ଏହାକୁ ଥରେ ଯାଞ୍ଚ କରୁଛୁ ଏବଂ ଶୀଘ୍ର ଏଠାରେ ପଠାଇବୁ ।',
  "We couldn't make your credit and DOD report just now. We're looking into it.":
    'ଆମେ ଏବେ ଆପଣଙ୍କ କ୍ରେଡିଟ୍ ଓ DOD ରିପୋର୍ଟ ତିଆରି କରିପାରିଲୁ ନାହିଁ । ଆମେ ଏହାକୁ ଯାଞ୍ଚ କରୁଛୁ ।',
  'The IndianOil portal shows no dues for you.':
    'IndianOil ପୋର୍ଟାଲ ଆପଣଙ୍କ ପାଇଁ କିଛି ବାକି ଦେଖାଉନାହିଁ ।',
  'We filed the safety declaration.': 'ଆମେ ସୁରକ୍ଷା ଡିକ୍ଲାରେସନ୍ ଦାଖଲ କରିଛୁ ।',
  "We filed today's safety declaration.": 'ଆମେ ଆଜିର ସୁରକ୍ଷା ଡିକ୍ଲାରେସନ୍ ଦାଖଲ କରିଛୁ ।',
  "We filed this week's washroom declaration.": 'ଆମେ ଏହି ସପ୍ତାହର ୱାଶରୁମ୍ ଡିକ୍ଲାରେସନ୍ ଦାଖଲ କରିଛୁ ।',
  'We filed the washroom declaration.': 'ଆମେ ୱାଶରୁମ୍ ଡିକ୍ଲାରେସନ୍ ଦାଖଲ କରିଛୁ ।',
  "The washroom declaration is already on IndianOil's portal.":
    'ୱାଶରୁମ୍ ଡିକ୍ଲାରେସନ୍ ପୂର୍ବରୁ IndianOil ର ପୋର୍ଟାଲରେ ଅଛି ।',
  'We filed your washroom declaration': 'ଆମେ ଆପଣଙ୍କ ୱାଶରୁମ୍ ଡିକ୍ଲାରେସନ୍ ଦାଖଲ କରିଛୁ',
  'Please send the 2 washroom photos': 'ଦୟାକରି 2 ଟି ୱାଶରୁମ୍ ଫଟୋ ପଠାନ୍ତୁ',
  'We need 2 washroom photos': 'ଆମକୁ 2 ଟି ୱାଶରୁମ୍ ଫଟୋ ଦରକାର',
  'The photos have already been sent. We are filing the declaration.':
    'ଫଟୋଗୁଡ଼ିକ ପୂର୍ବରୁ ପଠାଯାଇସାରିଛି । ଆମେ ଡିକ୍ଲାରେସନ୍ ଦାଖଲ କରୁଛୁ ।',
  'We could not file the last declaration and we are looking into it. Nothing is needed from you yet.':
    'ଆମେ ଶେଷ ଡିକ୍ଲାରେସନ୍ ଦାଖଲ କରିପାରିଲୁ ନାହିଁ ଏବଂ ଏହାକୁ ଯାଞ୍ଚ କରୁଛୁ । ଏବେ ଆପଣଙ୍କଠାରୁ କିଛି ଦରକାର ନାହିଁ ।',
  "We could not file it on IndianOil's portal. We are looking into it.":
    'ଆମେ ଏହାକୁ IndianOil ର ପୋର୍ଟାଲରେ ଫାଇଲ୍ କରିପାରିଲୁ ନାହିଁ । ଆମେ ଏହାକୁ ଦେଖୁଛୁ ।',
  'We have sent the document you asked for in your chat.':
    'ଆପଣ ମାଗିଥିବା ଡକ୍ୟୁମେଣ୍ଟ ଆମେ ଆପଣଙ୍କ ଚାଟ୍ ରେ ପଠାଇଛୁ ।',
  "This month's earlier sales": 'ଏହି ମାସର ଆଗରୁ ହୋଇଥିବା ବିକ୍ରି',
  'The month has changed — the total now covers the whole month, so there is nothing to fill here.':
    'ମାସ ବଦଳିଛି — ମୋଟ ରାଶି ଏବେ ପୂରା ମାସକୁ ଧରୁଛି, ତେଣୁ ଏଠାରେ ଭରିବାକୁ କିଛି ନାହିଁ ।',
  'Yes, this is right': 'ହଁ, ଏହା ଠିକ୍',
  "This month's total does not include the days before our first report. Please fill in that figure from your register below.":
    'ଏହି ମାସର ମୋଟ ରାଶିରେ ଆମ ପ୍ରଥମ ରିପୋର୍ଟ ପୂର୍ବର ଦିନଗୁଡ଼ିକ ଅନ୍ତର୍ଭୁକ୍ତ ନୁହେଁ । ଦୟାକରି ତଳେ ଆପଣଙ୍କ ରେଜିଷ୍ଟରରୁ ସେହି ଅଙ୍କ ଭରନ୍ତୁ ।',
  "Fill in this month's earlier sales": 'ଏହି ମାସର ଆଗରୁ ହୋଇଥିବା ବିକ୍ରି ଭରନ୍ତୁ',
  'The SDMS portal did not accept your login, so the electrical audit compliance could not be done. Nothing was submitted on the portal. We are looking into it and will tell you here.':
    'SDMS ପୋର୍ଟାଲ ଆପଣଙ୍କ ଲଗଇନ୍ ଗ୍ରହଣ କରିନାହିଁ, ତେଣୁ ଇଲେକ୍ଟ୍ରିକାଲ୍ ଅଡିଟ୍ କମ୍ପ୍ଲାଏନ୍ସ ହୋଇପାରିଲା ନାହିଁ । ପୋର୍ଟାଲରେ କିଛି ଦାଖଲ ହୋଇନାହିଁ । ଆମେ ଏହାକୁ ଯାଞ୍ଚ କରୁଛୁ ଏବଂ ଏଠାରେ ଆପଣଙ୍କୁ ଜଣାଇବୁ ।',
  'The electrical audit compliance could not be done just now. Nothing was submitted on the portal. We are looking into it and will tell you here.':
    'ବିଦ୍ୟୁତ୍ ଅଡିଟ୍ ଅନୁପାଳନ ଏବେ କରାଯାଇପାରିଲା ନାହିଁ । ପୋର୍ଟାଲରେ କିଛି ଦାଖଲ ହୋଇନାହିଁ । ଆମେ ଏହାକୁ ଦେଖୁଛୁ ଏବଂ ଏଠାରେ ଜଣାଇବୁ ।',
  'The electrical audit compliance stopped part-way: some points were saved, but the submit is not confirmed. We will check the portal and tell you here.':
    'ବିଦ୍ୟୁତ୍ ଅଡିଟ୍ ଅନୁପାଳନ ମଝିରେ ବନ୍ଦ ହୋଇଗଲା: କିଛି ବିନ୍ଦୁ ସେଭ୍ ହୋଇଛି, କିନ୍ତୁ ଦାଖଲ ନିଶ୍ଚିତ ହୋଇନାହିଁ । ଆମେ ପୋର୍ଟାଲ ଯାଞ୍ଚ କରି ଏଠାରେ ଜଣାଇବୁ ।',
  'The electrical audit compliance has been run several times today already. We are looking into it and will reply here.':
    'ଆଜି ଇଲେକ୍ଟ୍ରିକାଲ୍ ଅଡିଟ୍ ଅନୁପାଳନ ଅନେକ ଥର ଚାଲିସାରିଛି । ଆମେ ଏହାକୁ ଦେଖୁଛୁ ଏବଂ ଏଠାରେ ଉତ୍ତର ଦେବୁ ।',
  'The portal still shows some points as open. We will check and tell you here.':
    'ପୋର୍ଟାଲ୍ ରେ ଏବେ ବି କିଛି ପଏଣ୍ଟ ଖୋଲା ଦେଖାଉଛି । ଆମେ ଯାଞ୍ଚ କରି ଏଠାରେ ଆପଣଙ୍କୁ କହିବୁ ।',
  'Tanker changed': 'ଟ୍ୟାଙ୍କର ବଦଳିଛି',
  'Tanker details': 'ଟ୍ୟାଙ୍କର ବିବରଣୀ',
  'Tanker was assigned': 'ଟ୍ୟାଙ୍କର ଦିଆଯାଇଛି',
  'Tanker assigned': 'ଟ୍ୟାଙ୍କର ଦିଆଗଲା',
  'Order number': 'ଅର୍ଡର ନମ୍ବର',
  Shipment: 'ଚାଲାଣ',
  Delivery: 'ଡେଲିଭରି',
  'Seen on the portal just now.': 'ଏବେ ପୋର୍ଟାଲ୍ ରେ ଦେଖାଗଲା ।',
  "we do not have the pump's SDMS login": 'ପେଟ୍ରୋଲ ପମ୍ପର SDMS ଲଗଇନ୍ ଆମ ପାଖରେ ନାହିଁ',
  'fuel ordering is paused for this pump on our side':
    'ଆମ ପକ୍ଷରୁ ଏହି ପେଟ୍ରୋଲ ପମ୍ପ ପାଇଁ ଇନ୍ଧନ ଅର୍ଡର ଅସ୍ଥାୟୀ ଭାବରେ ବନ୍ଦ ଅଛି',
  'placing orders through us is not switched on for this pump yet':
    'ଆମ ମାଧ୍ୟମରେ ଅର୍ଡର ଦେବା ଏହି ପେଟ୍ରୋଲ ପମ୍ପ ପାଇଁ ଏପର୍ଯ୍ୟନ୍ତ ଚାଲୁ କରାଯାଇ ନାହିଁ',
  'ordering through us is not set up for this pump':
    'ଆମ ମାଧ୍ୟମରେ ଅର୍ଡର ଦେବା ଏହି ପେଟ୍ରୋଲ ପମ୍ପ ପାଇଁ ସେଟ୍ ଅପ୍ ହୋଇ ନାହିଁ',
  'we have paused placing orders for now': 'ଆମେ ଏବେ ପାଇଁ ଅର୍ଡର ଦେବା ଅସ୍ଥାୟୀ ଭାବରେ ବନ୍ଦ କରିଛୁ',
  'You can place it on the portal yourself, or tell us here.':
    'ଆପଣ ନିଜେ ପୋର୍ଟାଲ୍ ରେ ଏହାକୁ ଦେଇପାରିବେ, ଅଥବା ଏଠାରେ ଆମକୁ କହନ୍ତୁ ।',
  'The portal removes an unexecuted order from the list once it is cancelled or withdrawn — it does not show it as "Cancelled". If you still need fuel for that day, ask for a new order.':
    'ଏକ ନ ଚାଲିଥିବା ଅର୍ଡର ବାତିଲ୍ କିମ୍ବା ଫେରାଇ ନିଆଗଲେ ପୋର୍ଟାଲ୍ ତାକୁ ତାଲିକାରୁ ହଟାଇ ଦିଏ — ସେଠାରେ ତାହା "ବାତିଲ୍" ଭାବରେ ଦେଖାଯାଏ ନାହିଁ । ସେହି ଦିନ ପାଇଁ ଆପଣଙ୍କୁ ଏବେ ବି ଇନ୍ଧନ ଦରକାର ହେଲେ, ନୂଆ ଅର୍ଡର ମାଗନ୍ତୁ ।',
  "the portal's list of cancel reasons had none that we could pick on your behalf":
    'ପୋର୍ଟାଲ୍ ର ବାତିଲ୍ କାରଣ ତାଲିକାରେ ଆପଣଙ୍କ ପକ୍ଷରୁ ଆମେ ବାଛିପାରିବା ଭଳି କିଛି ନଥିଲା',
  "We'll look into it and tell you here. If you need to, you can also cancel it on the portal yourself.":
    'ଆମେ ଏହାକୁ ଦେଖିବୁ ଏବଂ ଏଠାରେ ଆପଣଙ୍କୁ କହିବୁ । ଦରକାର ହେଲେ, ଆପଣ ନିଜେ ମଧ୍ୟ ପୋର୍ଟାଲ୍ ରେ ଏହାକୁ ବାତିଲ୍ କରିପାରିବେ ।',
  "this order is no longer on the portal's list — it may already be gone":
    'ଏହି ଅର୍ଡର ଆଉ ପୋର୍ଟାଲ୍ ର ତାଲିକାରେ ନାହିଁ — ଏହା ଆଗରୁ ଚାଲିଯାଇଥାଇପାରେ',
  "We'll check the portal and tell you here.": 'ଆମେ ପୋର୍ଟାଲ୍ ଯାଞ୍ଚ କରି ଏଠାରେ ଆପଣଙ୍କୁ କହିବୁ ।',
  'If you want both, nothing to do. If one is a mistake, tell us — we never cancel anything by ourselves.':
    'ଯଦି ଆପଣ ଦୁଇଟିଯାକ ଚାହୁଁଛନ୍ତି, କିଛି କରିବାକୁ ପଡ଼ିବ ନାହିଁ । ଯଦି ଗୋଟିଏ ଭୁଲ ହୋଇଛି, ଆମକୁ କୁହନ୍ତୁ — ଆମେ ନିଜେ କେବେ କିଛି ବାତିଲ୍ କରୁ ନାହୁଁ ।',
  "The pump's SDMS password is not working, so we cannot look at your open orders on the portal — you will not hear about tankers for now.":
    'ପେଟ୍ରୋଲ ପମ୍ପର SDMS ପାସୱାର୍ଡ କାମ କରୁନାହିଁ, ତେଣୁ ଆମେ ପୋର୍ଟାଲରେ ଆପଣଙ୍କ ଚାଲିଥିବା ଅର୍ଡର ଦେଖିପାରୁନାହୁଁ — ଏବେ ଟ୍ୟାଙ୍କର ବିଷୟରେ ଆପଣଙ୍କୁ ଖବର ମିଳିବ ନାହିଁ ।',
  'Checking the fuel orders is paused for this pump on our side, so you will not hear about tankers for now.':
    'ଆମ ପକ୍ଷରୁ ଏହି ପେଟ୍ରୋଲ ପମ୍ପ ପାଇଁ ଇନ୍ଧନ ଅର୍ଡର ଯାଞ୍ଚ ସାମୟିକ ଭାବେ ବନ୍ଦ ଅଛି, ତେଣୁ ଏବେ ଟ୍ୟାଙ୍କର ବିଷୟରେ ଆପଣଙ୍କୁ ଖବର ମିଳିବ ନାହିଁ ।',
  'Meanwhile you can check the portal yourself, or tell us here.':
    'ଏହି ମଧ୍ୟରେ ଆପଣ ନିଜେ ପୋର୍ଟାଲ୍ ଯାଞ୍ଚ କରିପାରିବେ, ଅଥବା ଏଠାରେ ଆମକୁ କହନ୍ତୁ ।',
  'The photo is not clear': 'ଫଟୋ ସ୍ପଷ୍ଟ ନୁହେଁ',
  'It is the wrong page': 'ଏହା ଭୁଲ ପୃଷ୍ଠା',
  "The numbers don't match": 'ଅଙ୍କଗୁଡ଼ିକ ମେଳ ଖାଉନାହିଁ',
  'It is not updated for today': 'ଏହା ଆଜି ପାଇଁ ଅପଡେଟ୍ ହୋଇ ନାହିଁ',
  'Kavach: please send again': 'Kavach: ଦୟାକରି ପୁଣି ପଠାନ୍ତୁ',
  'Kavach: a note from MDG': 'Kavach: MDG ଟିମ୍ ର ଏକ ଟିପ୍ପଣୀ',
  'That complaint is already being filed again. Check the summary above and say yes there.':
    'ସେହି ଅଭିଯୋଗ ଆଗରୁ ପୁଣି ଦାଖଲ ହେଉଛି । ଉପରେ ଥିବା ସାରାଂଶ ଦେଖନ୍ତୁ ଏବଂ ସେଠାରେ ହଁ କହନ୍ତୁ ।',
  'That question is closed now. Please look at the box above.':
    'ସେହି ପ୍ରଶ୍ନ ଏବେ ବନ୍ଦ ହୋଇଯାଇଛି । ଦୟାକରି ଉପରେ ଥିବା ବାକ୍ସ ଦେଖନ୍ତୁ ।',
  'Your yes came too late, so nothing was filed. Tell me again if you still want it.':
    'ଆପଣଙ୍କ ହଁ ସମୟ ପାର ହେବା ପରେ ଆସିଲା, ତେଣୁ କିଛି ଦାଖଲ ହୋଇ ନାହିଁ । ଆପଣ ଏବେ ବି ଚାହିଁଲେ ମତେ ପୁଣି କହନ୍ତୁ ।',
  'There was no answer in 30 minutes, so nothing was filed. Tell me again if you still want it.':
    '30 ମିନିଟ୍ ମଧ୍ୟରେ କୌଣସି ଉତ୍ତର ଆସିଲା ନାହିଁ, ତେଣୁ କିଛି ଦାଖଲ ହୋଇ ନାହିଁ । ଆପଣ ଏବେ ବି ଚାହିଁଲେ ମତେ ପୁଣି କହନ୍ତୁ ।',
  Petrol: 'ପେଟ୍ରୋଲ',
  Diesel: 'ଡିଜେଲ୍',
  'XP petrol': 'XP ପେଟ୍ରୋଲ',
  Dispenser: 'ଡିସ୍ପେନ୍ସର',
  Complaint: 'ଅଭିଯୋଗ',
  'Goes to': 'ଯାଏ',
  'Which machine': 'କେଉଁ ମେସିନ୍',
  'E-mail to the card machine company': 'କାର୍ଡ ମେସିନ୍ କମ୍ପାନୀକୁ ଇ-ମେଲ୍',
  'Nozzles not working': 'ନଜଲ୍ ଚାଲୁନାହିଁ',
  'Product dip': 'ପ୍ରୋଡକ୍ଟ ଡିପ୍',
  'Sales stopped': 'ବିକ୍ରି ବନ୍ଦ ହୋଇଛି',
  Fuels: 'ଇନ୍ଧନ',
  'Dispensers closed': 'ଡିସ୍ପେନ୍ସର ବନ୍ଦ',
  'Nozzles closed': 'ନଜଲ୍ ବନ୍ଦ',
  'You said': 'ଆପଣ କହିଲେ',
  'If there is a leak or fire risk right now, stop sales first.':
    'ଏବେ ଯଦି ଲିକ୍ କିମ୍ବା ନିଆଁ ଲାଗିବାର ଭୟ ଅଛି, ପ୍ରଥମେ ବିକ୍ରି ବନ୍ଦ କରନ୍ତୁ ।',
  'Is this right? Shall I file it? Write "yes" or tap the button.':
    'ଏହା ଠିକ୍ ଅଛି କି? ମୁଁ ଦାଖଲ କରିବି କି? "ହଁ" ଲେଖନ୍ତୁ କିମ୍ବା ବଟନ୍ ଦବାନ୍ତୁ ।',
  'I will tell you as soon as an engineer is on it.':
    'ଜଣେ ଇଞ୍ଜିନିୟର ଏହା ଉପରେ କାମ ଆରମ୍ଭ କରିବା ମାତ୍ରେ ମୁଁ ଆପଣଙ୍କୁ କହିବି ।',
  'This complaint is already filed': 'ଏହି ଅଭିଯୋଗ ଆଗରୁ ଦାଖଲ ହୋଇସାରିଛି',
  'Our team is looking into it.': 'ଆମ ଟିମ୍ ଏହାକୁ ଦେଖୁଛି ।',
  'The complaint could not be filed': 'ଅଭିଯୋଗ ଦାଖଲ କରାଯାଇପାରିଲା ନାହିଁ',
  'An engineer is on it.': 'ଜଣେ ଇଞ୍ଜିନିୟର ଏହା ଉପରେ କାମ କରୁଛନ୍ତି ।',
  'An engineer is on it': 'ଜଣେ ଇଞ୍ଜିନିୟର ଏହା ଉପରେ କାମ କରୁଛନ୍ତି',
  'Is it working now? If it is still not working, tap "No, still not working" and I will reopen it.':
    'ଏବେ ଏହା ଚାଲୁଛି କି? ଯଦି ଏବେ ବି ଚାଲୁନାହିଁ, ତେବେ "ନା, ଏବେ ବି ଚାଲୁନାହିଁ" ଦବାନ୍ତୁ, ମୁଁ ଏହାକୁ ପୁଣି ଖୋଲିବି ।',
  'Is it working now?': 'ଏବେ ଏହା ଚାଲୁଛି କି?',
  'If there is no answer IndianOil may close it by itself.':
    'ଯଦି କୌଣସି ଉତ୍ତର ଆସେ ନାହିଁ, ତେବେ IndianOil ନିଜେ ଏହାକୁ ବନ୍ଦ କରିଦେଇପାରେ ।',
  'Complaint closed': 'ଅଭିଯୋଗ ବନ୍ଦ ହୋଇଛି',
  'The complaint has been re-opened.': 'ଅଭିଯୋଗ ପୁଣି ଖୋଲାଯାଇଛି ।',
  'The engineer will come again.': 'ଇଞ୍ଜିନିୟର ପୁଣି ଆସିବେ ।',
  'Complaint re-opened': 'ଅଭିଯୋଗ ପୁଣି ଖୋଲାଗଲା',
  'Complaint sent back': 'ଅଭିଯୋଗ ଫେରାଇ ପଠାଗଲା',
  'IndianOil will do this work itself.': 'IndianOil ନିଜେ ଏହି କାମ କରିବ ।',
  'I will keep you posted.': 'ମୁଁ ଆପଣଙ୍କୁ ଖବର ଦେଉଥିବି ।',
  'IndianOil will do it itself': 'IndianOil ନିଜେ କରିବ',
  "IndianOil's system closed this complaint.": 'IndianOil ର ସିଷ୍ଟମ୍ ଏହି ଅଭିଯୋଗ ବନ୍ଦ କରିଦେଲା ।',
  'Tell me if the problem is still there.': 'ସମସ୍ୟା ଏବେ ବି ଥିଲେ ମତେ କହନ୍ତୁ ।',
  'Complaint closed by the system': 'ସିଷ୍ଟମ୍ ଅଭିଯୋଗ ବନ୍ଦ କରିଦେଲା',
  'Done, we are taking it up now.': 'ହୋଇଗଲା, ଆମେ ଏବେ ଏହାକୁ ହାତକୁ ନେଉଛୁ ।',
  'We already know about this one.': 'ଏହି ବିଷୟରେ ଆମେ ଆଗରୁ ଜାଣିଛୁ ।',
  'That did not go through just now. Please try again in a little while.':
    'ତାହା ଏବେ ହୋଇପାରିଲା ନାହିଁ । ଦୟାକରି କିଛି ସମୟ ପରେ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ ।',
  'I have e-mailed the card machine company a reminder. You are in copy.':
    'ମୁଁ କାର୍ଡ ମେସିନ୍ କମ୍ପାନୀକୁ ଏକ ରିମାଇଣ୍ଡର ଇ-ମେଲ୍ କରିଛି । ଆପଣ କପିରେ ଅଛନ୍ତି ।',
  "I do not have the card machine company's address right now.":
    'ମୋ ପାଖରେ ଏବେ କାର୍ଡ ମେସିନ୍ କମ୍ପାନୀର ଠିକଣା ନାହିଁ ।',
  'I cannot send this e-mail right now. You can send it yourself.':
    'ମୁଁ ଏବେ ଏହି ଇମେଲ୍ ପଠାଇପାରୁନାହିଁ । ଆପଣ ନିଜେ ପଠାଇପାରିବେ ।',
  'Noted that you reminded the card machine company. I will keep following it.':
    'ଆପଣ କାର୍ଡ ମେସିନ୍ କମ୍ପାନୀକୁ ମନେ ପକାଇଲେ ବୋଲି ଲେଖି ରଖିଲି । ମୁଁ ଏହାକୁ ଅନୁସରଣ କରୁଥିବି ।',
  'Test run: the form was filled and checked, all correct, but not sent to IndianOil yet':
    'ଟେଷ୍ଟ ରନ୍: ଫର୍ମ ଭରାଗଲା ଏବଂ ଯାଞ୍ଚ ହେଲା, ସବୁ ଠିକ୍ ଅଛି, କିନ୍ତୁ ଏପର୍ଯ୍ୟନ୍ତ IndianOil କୁ ପଠାଯାଇ ନାହିଁ',
  'What is the problem with?': 'ସମସ୍ୟା କେଉଁ ବିଷୟରେ?',
  'Which card machine?': 'କେଉଁ କାର୍ଡ ମେସିନ୍?',
  'Which dispenser?': 'କେଉଁ ଡିସ୍ପେନ୍ସର?',
  'Which tank?': 'କେଉଁ ଟାଙ୍କ?',
  'What is the product dip in the tank? Measure with the dip rod and tell me (in mm).':
    'ଟାଙ୍କରେ ପ୍ରଡକ୍ଟ ଡିପ୍ କେତେ ଅଛି? ଡିପ୍ ରଡ୍ ଦ୍ୱାରା ମାପି ମୋତେ କହନ୍ତୁ (mm ରେ)।',
  'And the water dip? (in mm, 0 if there is no water)': 'ଆଉ ପାଣି ଡିପ୍? (mm ରେ, ପାଣି ନଥିଲେ 0)',
  'How many nozzles does that dispenser have in all? (write the number)':
    'ସେହି ଡିସ୍ପେନ୍ସରରେ ମୋଟ କେତୋଟି ନଜଲ୍ ଅଛି? (ସଂଖ୍ୟା ଲେଖନ୍ତୁ)',
  'How many nozzles are not working?': 'କେତୋଟି ନଜଲ୍ କାମ କରୁନାହିଁ?',
  'Has this stopped sales?': 'ଏହା ଦ୍ୱାରା ବିକ୍ରି ବନ୍ଦ ହୋଇଯାଇଛି କି?',
  'Which fuel is not being sold? (pick one or more)':
    'କେଉଁ ଇନ୍ଧନ ବିକ୍ରି ହେଉନାହିଁ? (ଗୋଟିଏ କିମ୍ବା ଅଧିକ ବାଛନ୍ତୁ)',
  'How many dispensers are closed?': 'କେତୋଟି ଡିସ୍ପେନ୍ସର ବନ୍ଦ ଅଛି?',
  'Send it for me': 'ମୋ ପାଇଁ ପଠାଇ ଦିଅନ୍ତୁ',
  'Your e-mail is copied in': 'ଆପଣଙ୍କ ଇ-ମେଲ୍ କପିରେ ଅଛି',
  "I'll send it myself": 'ମୁଁ ନିଜେ ପଠାଇବି',
  'I write the mail, you just send it': 'ମେଲ୍ ମୁଁ ଲେଖିବି, ଆପଣ କେବଳ ପଠାନ୍ତୁ',
  'Our e-mail may already have gone: the mail server did not answer. You are in copy, so check your inbox first. If it is not there, send it yourself; I will write it for you.':
    'ଆମ ଇ-ମେଲ୍ ବୋଧହୁଏ ଚାଲିଯାଇଥାଇପାରେ: ମେଲ୍ ସର୍ଭର ଉତ୍ତର ଦେଲା ନାହିଁ । ଆପଣ କପିରେ ଅଛନ୍ତି, ତେଣୁ ପ୍ରଥମେ ଆପଣଙ୍କ ଇନବକ୍ସ ଦେଖନ୍ତୁ । ସେଠାରେ ନଥିଲେ, ନିଜେ ପଠାନ୍ତୁ; ମୁଁ ଆପଣଙ୍କ ପାଇଁ ଲେଖି ଦେବି ।',
  'We could not send the e-mail just now. You can send it yourself; I will write it for you.':
    'ଆମେ ଏବେ ଇ-ମେଲ୍ ପଠାଇ ପାରିଲୁ ନାହିଁ । ଆପଣ ନିଜେ ପଠାଇ ପାରିବେ; ମୁଁ ଆପଣଙ୍କ ପାଇଁ ଲେଖି ଦେବି ।',
  'IndianOil asks that the card machine company gets an e-mail about this first. How should it be sent?':
    'IndianOil କହୁଛି ଯେ ଏ ବିଷୟରେ ପ୍ରଥମେ କାର୍ଡ ମେସିନ୍ କମ୍ପାନୀକୁ ଇ-ମେଲ୍ ଯିବା ଦରକାର । ଏହାକୁ କିପରି ପଠାଯିବ?',
  'The full e-mail is below. Once you have sent it, tell me: have you sent it?':
    'ପୂରା ଇ-ମେଲ୍ ତଳେ ଅଛି । ପଠାଇ ସାରିବା ପରେ ମୋତେ କହନ୍ତୁ: ଆପଣ ପଠାଇ ଦେଇଛନ୍ତି କି?',
  'Yes, sent today': 'ହଁ, ଆଜି ପଠାଇଛି',
  'Yes, on another day': 'ହଁ, ଅନ୍ୟ ଦିନ ପଠାଇଛି',
  'Which day did you send it?': 'ଆପଣ କେଉଁ ଦିନ ପଠାଇଥିଲେ?',
  Yesterday: 'ଗତକାଲି',
  'How many nozzles are closed in all?': 'ମୋଟ କେତୋଟି ନଜଲ୍ ବନ୍ଦ ଅଛି?',
  'What should change?': "କ'ଣ ବଦଳାଇବାକୁ ହେବ?",
  'Add something': 'କିଛି ଯୋଡ଼ନ୍ତୁ',
  'What should I add? Write it here.': "ମୁଁ କ'ଣ ଯୋଡ଼ିବି? ଏଠାରେ ଲେଖନ୍ତୁ ।",
  'What is still wrong?': "ଏବେ ବି କ'ଣ ଠିକ୍ ନାହିଁ?",
  'Same problem again': 'ସେହି ସମସ୍ୟା ପୁଣି ହେଉଛି',
  'Better, but not fully fixed': 'ଭଲ ହୋଇଛି, କିନ୍ତୁ ପୂରା ଠିକ୍ ହୋଇନାହିଁ',
  'No engineer came': 'କୌଣସି ଇଞ୍ଜିନିୟର ଆସିଲେ ନାହିଁ',
  'File a new one anyway': 'ତଥାପି ନୂଆ ଫାଇଲ୍ କରନ୍ତୁ',
  'Leave it': 'ଛାଡ଼ି ଦିଅନ୍ତୁ',
  'Yes, reopen it': 'ହଁ, ପୁଣି ଖୋଲନ୍ତୁ',
  'I will file the same complaint again, with the same details':
    'ମୁଁ ସମାନ ବିବରଣୀ ସହ ସେହି ଅଭିଯୋଗ ପୁଣି ଫାଇଲ୍ କରିବି',
  'IndianOil will be told it is not fixed': 'IndianOil କୁ ଜଣାଇ ଦିଆଯିବ ଯେ ଏହା ଠିକ୍ ହୋଇନାହିଁ',
  'No, leave it': 'ନା, ଛାଡ଼ି ଦିଅନ୍ତୁ',
  'Remind the card-machine company': 'କାର୍ଡ ମେସିନ୍ କମ୍ପାନୀକୁ ମନେ ପକାଇ ଦିଅନ୍ତୁ',
  'Tell us': 'ଆମକୁ କହନ୍ତୁ',
  "I'll wait": 'ମୁଁ ଅପେକ୍ଷା କରିବି',
  'Our reminder e-mail may already have gone: the mail server did not answer. You are in copy, so check your inbox first. If it is not there, send it yourself; I will write it for you.':
    'ଆମର ମନେ ପକାଇବା ଇ-ମେଲ୍ ବୋଧହୁଏ ଚାଲିଯାଇଥାଇପାରେ: ମେଲ୍ ସର୍ଭର ଉତ୍ତର ଦେଲା ନାହିଁ । ଆପଣ କପିରେ ଅଛନ୍ତି, ତେଣୁ ପ୍ରଥମେ ଆପଣଙ୍କ ଇନବକ୍ସ ଦେଖନ୍ତୁ । ସେଠାରେ ନଥିଲେ, ନିଜେ ପଠାନ୍ତୁ; ମୁଁ ଆପଣଙ୍କ ପାଇଁ ଲେଖି ଦେବି ।',
  'We could not send the reminder e-mail just now. You can send it yourself; I will write it for you.':
    'ଆମେ ଏବେ ମନେ ପକାଇବା ଇ-ମେଲ୍ ପଠାଇ ପାରିଲୁ ନାହିଁ । ଆପଣ ନିଜେ ପଠାଇ ପାରିବେ; ମୁଁ ଆପଣଙ୍କ ପାଇଁ ଲେଖି ଦେବି ।',
  'How should the reminder e-mail to the card machine company be sent?':
    'କାର୍ଡ ମେସିନ୍ କମ୍ପାନୀକୁ ମନେ ପକାଇବା ଇ-ମେଲ୍ କିପରି ପଠାଯିବ?',
  'The reminder e-mail is below. Once you have sent it, tell me: have you sent it?':
    'ମନେ ପକାଇବା ଇ-ମେଲ୍ ତଳେ ଅଛି । ପଠାଇ ସାରିବା ପରେ ମୋତେ କହନ୍ତୁ: ଆପଣ ପଠାଇ ଦେଇଛନ୍ତି କି?',
  'Yes, I sent it': 'ହଁ, ମୁଁ ପଠାଇଛି',
  'Not now': 'ଏବେ ନୁହେଁ',
  'Checking your machines…': 'ଆପଣଙ୍କ ମେସିନ୍ ଗୁଡ଼ିକୁ ଯାଞ୍ଚ କରୁଛୁ…',
  'What is wrong?': "କ'ଣ ସମସ୍ୟା ଅଛି?",
  'Something else': 'ଅନ୍ୟ କିଛି',
  'Attach a photo of a cancelled cheque': 'ବାତିଲ୍ ଚେକ୍ ର ଫଟୋ ଯୋଡ଼ନ୍ତୁ',
  'Attach a screenshot or photo of the missing transaction':
    'ଛୁଟି ଯାଇଥିବା ଟ୍ରାଞ୍ଜାକସନ୍ ର ସ୍କ୍ରିନସଟ୍ କିମ୍ବା ଫଟୋ ଯୋଡ଼ନ୍ତୁ',
  ' To get the bill again, tap "Send again" on the bill strip at the top.':
    ' ବିଲ୍ ପୁଣି ପାଇବାକୁ, ଉପରେ ଥିବା ବିଲ୍ ପଟିରେ "ପୁଣି ପଠାନ୍ତୁ" ଦବାନ୍ତୁ ।',
  'Good news: the fee for Kavach Shuruaat has been removed, and you can use our services. It is a special sale for a limited time, so ask your questions here as you like. There is nothing to pay.':
    'ଖୁସି ଖବର: Kavach Shuruaat ର ଫି ହଟାଯାଇଛି, ଏବଂ ଆପଣ ଆମର ସେବା ବ୍ୟବହାର କରିପାରିବେ । ଏହା ସୀମିତ ସମୟ ପାଇଁ ଏକ ବିଶେଷ ସେଲ୍, ତେଣୁ ଏଠାରେ ଆପଣଙ୍କ ପ୍ରଶ୍ନ ଯେତେ ଇଚ୍ଛା ପଚାରନ୍ତୁ । ଦେବାକୁ କିଛି ନାହିଁ ।',
  'The fee for Kavach Shuruaat has been removed': 'Kavach Shuruaat ର ଫି ହଟାଯାଇଛି',
  ' If it has not reached you, you can ask for it again from the app.':
    ' ଯଦି ଏହା ଆପଣଙ୍କ ପାଖରେ ପହଞ୍ଚି ନାହିଁ, ଆପଣ ଆପ୍ ରୁ ପୁଣି ମାଗି ପାରିବେ ।',
  'Welcome to Kavach Shuruaat': 'Kavach Shuruaat କୁ ସ୍ୱାଗତ',
  "Your new IRAS password is set on IndianOil's website and we have saved it. Your reports will start coming in again shortly.":
    'ଆପଣଙ୍କ ନୂଆ IRAS ପାସୱାର୍ଡ IndianOil ର ୱେବସାଇଟରେ ସେଟ୍ ହୋଇଯାଇଛି ଏବଂ ଆମେ ଏହାକୁ ସେଭ୍ କରିଛୁ । ଆପଣଙ୍କ ରିପୋର୍ଟ ଶୀଘ୍ର ପୁଣି ଆସିବା ଆରମ୍ଭ ହେବ ।',
  "We have saved your new IRAS password. IndianOil's website did not clearly confirm the change — it will be checked the next time your reports run, and if it doesn't work, tap Forgot password again.":
    'ଆମେ ଆପଣଙ୍କ ନୂଆ IRAS ପାସୱାର୍ଡ ସେଭ୍ କରିଛୁ । IndianOil ର ୱେବସାଇଟ ଏହି ବଦଳକୁ ସ୍ପଷ୍ଟ ଭାବେ ନିଶ୍ଚିତ କଲା ନାହିଁ — ଆପଣଙ୍କ ରିପୋର୍ଟ ଆସନ୍ତା ଥର ଚାଲିଲେ ଏହା ଯାଞ୍ଚ ହେବ, ଆଉ ଯଦି ଏହା କାମ ନକରେ, ପୁଣି ପାସୱାର୍ଡ ଭୁଲିଗଲେ ଦବାନ୍ତୁ ।',
  "Your new Old SDMS password is set on IndianOil's website and we have saved it.":
    'ଆପଣଙ୍କ ନୂଆ Old SDMS ପାସୱାର୍ଡ IndianOil ର ୱେବସାଇଟରେ ସେଟ୍ ହୋଇଯାଇଛି ଏବଂ ଆମେ ଏହାକୁ ସେଭ୍ କରିଛୁ ।',
  "We have saved your new Old SDMS password. IndianOil's website did not clearly confirm the change — if it doesn't work, tap Forgot password again.":
    'ଆମେ ଆପଣଙ୍କ ନୂଆ Old SDMS ପାସୱାର୍ଡ ସେଭ୍ କରିଛୁ । IndianOil ର ୱେବସାଇଟ ଏହି ବଦଳକୁ ସ୍ପଷ୍ଟ ଭାବେ ନିଶ୍ଚିତ କଲା ନାହିଁ — ଯଦି ଏହା କାମ ନକରେ, ପୁଣି ପାସୱାର୍ଡ ଭୁଲିଗଲେ ଦବାନ୍ତୁ ।',
  "Your new SDMS password is set on IndianOil's website and we have saved it. Your services will run again shortly.":
    'ଆପଣଙ୍କ ନୂଆ SDMS ପାସୱାର୍ଡ IndianOil ର ୱେବସାଇଟରେ ସେଟ୍ ହୋଇଯାଇଛି ଏବଂ ଆମେ ଏହାକୁ ସେଭ୍ କରିଛୁ । ଆପଣଙ୍କ ସେବାଗୁଡ଼ିକ ଶୀଘ୍ର ପୁଣି ଚାଲିବ ।',
  "We have saved your new SDMS password. IndianOil's website did not confirm the change, so it will be checked the next time your services run.":
    'ଆମେ ଆପଣଙ୍କ ନୂଆ SDMS ପାସୱାର୍ଡ ସେଭ୍ କରିଛୁ । IndianOil ର ୱେବସାଇଟ ଏହି ବଦଳକୁ ନିଶ୍ଚିତ କଲା ନାହିଁ, ତେଣୁ ଆପଣଙ୍କ ସେବାଗୁଡ଼ିକ ଆସନ୍ତା ଥର ଚାଲିଲେ ଏହା ଯାଞ୍ଚ ହେବ ।',
  'We saved your new IRAS password': 'ଆମେ ଆପଣଙ୍କ ନୂଆ IRAS ପାସୱାର୍ଡ ସେଭ୍ କରିଛୁ',
  "IndianOil's website did not accept that user ID for a reset. Type your IRAS user ID in the box, then tap Forgot password again.":
    'IndianOil ର ୱେବସାଇଟ ରିସେଟ୍ ପାଇଁ ସେହି ୟୁଜର୍ ID ଗ୍ରହଣ କଲା ନାହିଁ । ବକ୍ସରେ ଆପଣଙ୍କ IRAS ୟୁଜର୍ ID ଲେଖନ୍ତୁ, ତାପରେ ପୁଣି ପାସୱାର୍ଡ ଭୁଲିଗଲେ ଦବାନ୍ତୁ ।',
  'IndianOil has no mobile number on record for this IRAS login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.':
    'IndianOil ପାଖରେ ଏହି IRAS ଲଗଇନ୍ ପାଇଁ କୌଣସି ମୋବାଇଲ୍ ନମ୍ବର ରେକର୍ଡରେ ନାହିଁ, ତେଣୁ OTP ପଠାଯାଇପାରିଲା ନାହିଁ । ଆପଣଙ୍କ IndianOil ସେଲ୍ସ ଅଫିସରଙ୍କୁ ଏହା ଯୋଡ଼ିବାକୁ କୁହନ୍ତୁ, ତାପରେ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ । ଆମକୁ ମଧ୍ୟ ଜଣାଯାଇଛି ।',
  'IndianOil has no mobile number on record for this login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.':
    'IndianOil ପାଖରେ ଏହି ଲଗଇନ୍ ପାଇଁ କୌଣସି ମୋବାଇଲ୍ ନମ୍ବର ରେକର୍ଡରେ ନାହିଁ, ତେଣୁ OTP ପଠାଯାଇପାରିଲା ନାହିଁ । ଆପଣଙ୍କ IndianOil ସେଲ୍ସ ଅଫିସରଙ୍କୁ ଏହା ଯୋଡ଼ିବାକୁ କୁହନ୍ତୁ, ତାପରେ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ । ଆମକୁ ମଧ୍ୟ ଜଣାଯାଇଛି ।',
  "IndianOil has no mobile number on record for this outlet's SDMS login, so no OTP could be sent. Ask your IndianOil sales officer to add it, then try again. We have been told too.":
    'IndianOil ପାଖରେ ଏହି ପେଟ୍ରୋଲ ପମ୍ପର SDMS ଲଗଇନ୍ ପାଇଁ କୌଣସି ମୋବାଇଲ୍ ନମ୍ବର ରେକର୍ଡରେ ନାହିଁ, ତେଣୁ OTP ପଠାଯାଇପାରିଲା ନାହିଁ । ଆପଣଙ୍କ IndianOil ସେଲ୍ସ ଅଫିସରଙ୍କୁ ଏହା ଯୋଡ଼ିବାକୁ କୁହନ୍ତୁ, ତାପରେ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ । ଆମକୁ ମଧ୍ୟ ଜଣାଯାଇଛି ।',
  "IndianOil's website did not accept this outlet's SAP code for a reset. We have been told and will sort it out.":
    'IndianOil ର ୱେବସାଇଟ୍ ରିସେଟ୍ ପାଇଁ ଏହି ପେଟ୍ରୋଲ ପମ୍ପର SAP କୋଡ୍ ଗ୍ରହଣ କଲା ନାହିଁ । ଆମକୁ ଜଣାଇ ଦିଆଯାଇଛି ଏବଂ ଆମେ ଏହାକୁ ଠିକ୍ କରିବୁ ।',
  "IRAS isn't opening properly right now, so we couldn't see your stock. We're looking into it. Please ask again in 10-15 minutes.":
    'IRAS ଏବେ ଠିକ୍ ଭାବରେ ଖୋଲୁନାହିଁ, ତେଣୁ ଆମେ ଆପଣଙ୍କ ଷ୍ଟକ୍ ଦେଖି ପାରିଲୁ ନାହିଁ । ଆମେ ଏହାର ତଦନ୍ତ କରୁଛୁ । ଦୟାକରି 10-15 ମିନିଟ୍ ପରେ ପୁଣି ପଚାରନ୍ତୁ ।',
  "IRAS didn't accept your login, so we couldn't see your stock. We'll look into it and tell you here.":
    'IRAS ଆପଣଙ୍କ ଲଗଇନ୍ ଗ୍ରହଣ କଲା ନାହିଁ, ତେଣୁ ଆମେ ଆପଣଙ୍କ ଷ୍ଟକ୍ ଦେଖିପାରିଲୁ ନାହିଁ । ଆମେ ଏହାକୁ ଯାଞ୍ଚ କରିବୁ ଏବଂ ଏଠାରେ ଆପଣଙ୍କୁ ଜଣାଇବୁ ।',
  'IRAS has no reading of your tanks in the last 24 hours. It looks like the pump’s automation (FCC) is not sending data to IRAS. We are looking into it.':
    'ଗତ 24 ଘଣ୍ଟାରେ IRAS ରେ ଆପଣଙ୍କ ଟାଙ୍କର କୌଣସି ରିଡିଂ ନାହିଁ । ଲାଗୁଛି ପମ୍ପର ଅଟୋମେସନ୍ (FCC) IRAS କୁ ଡାଟା ପଠାଉନାହିଁ । ଆମେ ଏହାର ତଦନ୍ତ କରୁଛୁ ।',
  "We've already checked your stock on the portal many times today, so we can't check again today. Please ask again tomorrow.":
    'ଆଜି ଆମେ ପୋର୍ଟାଲରେ ଆପଣଙ୍କ ଷ୍ଟକ୍ ଅନେକ ଥର ଯାଞ୍ଚ କରିସାରିଛୁ, ତେଣୁ ଆଜି ଆଉ ଯାଞ୍ଚ କରିପାରିବୁ ନାହିଁ । ଦୟାକରି ଆସନ୍ତାକାଲି ପୁଣି ପଚାରନ୍ତୁ ।',
  'Here is the stock in your tanks, as IRAS showed it at {t}:':
    'ଆପଣଙ୍କ ଟାଙ୍କରେ ଥିବା ଷ୍ଟକ୍ ଏହିପରି, IRAS {t} ରେ ଯେପରି ଦେଖାଇଥିଲା:',
  'Tanker paper expired': 'ଟ୍ୟାଙ୍କର କାଗଜ ମିଆଦ ପୂରିଛି',
  'Tanker papers running out': 'ଟ୍ୟାଙ୍କର କାଗଜପତ୍ର ଶେଷ ହେବାକୁ ଯାଉଛି',
  'Please get it renewed soon. Once the new date is on IndianOil Partners, we see it the next day.':
    'ଦୟାକରି ଶୀଘ୍ର ନବୀକରଣ କରାନ୍ତୁ । IndianOil Partners ରେ ନୂଆ ତାରିଖ ଆସିଗଲେ, ଆମେ ପରଦିନ ଦେଖିପାରୁ ।',
  'Please renew in time. Once the new date is on IndianOil Partners, we see it the next day.':
    'ଦୟାକରି ସମୟ ଥାଉଁଥାଉଁ ନବୀକରଣ କରାନ୍ତୁ । IndianOil Partners ରେ ନୂଆ ତାରିଖ ଆସିଗଲେ, ଆମେ ପରଦିନ ଦେଖିପାରୁ ।',
  'A DU OTP acknowledgement is waiting': 'ଏକ DU OTP ସ୍ୱୀକୃତି ଅପେକ୍ଷାରେ ଅଛି',
  'Send the mock drill report': 'ମକ୍ ଡ୍ରିଲ୍ ରିପୋର୍ଟ ପଠାନ୍ତୁ',
  'Send 2 washroom photos': '2ଟି ୱାଶ୍ରୁମ୍ ଫଟୋ ପଠାନ୍ତୁ',
  'Fill in your pump details': 'ଆପଣଙ୍କ ପେଟ୍ରୋଲ ପମ୍ପର ବିବରଣୀ ଭରନ୍ତୁ',
  'Confirm your fuel order': 'ଆପଣଙ୍କ ଫ୍ୟୁଏଲ୍ ଅର୍ଡର ନିଶ୍ଚିତ କରନ୍ତୁ',
  'Reply “yes” in the chat': 'ଚାଟ୍ ରେ “ହଁ” ଲେଖି ଉତ୍ତର ଦିଅନ୍ତୁ',
  'MDG needs a photo from you': 'MDG କୁ ଆପଣଙ୍କଠାରୁ ଏକ ଫଟୋ ଦରକାର',
  'Sign the letter and send it back': 'ଚିଠିରେ ସହି କରି ଫେରାଇ ପଠାନ୍ତୁ',
  'Choose your oil company': 'ଆପଣଙ୍କ ତେଲ କମ୍ପାନୀ ବାଛନ୍ତୁ',
  'Fill in your billing details': 'ଆପଣଙ୍କ ବିଲିଂ ବିବରଣୀ ଭରନ୍ତୁ',
  'See your bill': 'ଆପଣଙ୍କ ବିଲ୍ ଦେଖନ୍ତୁ',
  'One step of your setup is waiting for you': 'ଆପଣଙ୍କ ସେଟଅପ୍ ର ଗୋଟିଏ ସ୍ଟେପ୍ ଆପଣଙ୍କ ଅପେକ୍ଷାରେ ଅଛି',
  'We could not fill the challan (TT Acknowledgement) on the IndianOil portal just now. We are looking into it and will tell you here.':
    'ଆମେ ଏବେ IndianOil ପୋର୍ଟାଲରେ ଚାଲାନ (TT Acknowledgement) ଭରି ପାରିଲୁ ନାହିଁ । ଆମେ ଏହାର ତଦନ୍ତ କରୁଛୁ ଏବଂ ଏଠାରେ ଆପଣଙ୍କୁ ଜଣାଇବୁ ।',
  '{v} — we have filled the challan (TT Acknowledgement), with the vehicle condition entered as Excellent. The receipt for each tanker is coming here in the chat.':
    '{v} — ଆମେ ଚାଲାନ (TT Acknowledgement) ଭରି ଦେଇଛୁ, ଗାଡ଼ିର ଅବସ୍ଥା Excellent ଭାବେ ଲେଖା ହୋଇଛି । ପ୍ରତ୍ୟେକ ଟ୍ୟାଙ୍କରର ରସିଦ ଏହି ଚାଟ୍ ରେ ଆସୁଛି ।',
  '{v} — we could not fill this challan yet. We are looking into it and will tell you here.':
    '{v} — ଆମେ ଏହି ଚାଲାନ ଏପର୍ଯ୍ୟନ୍ତ ଭରି ପାରିଲୁ ନାହିଁ । ଆମେ ଏହାର ତଦନ୍ତ କରୁଛୁ ଏବଂ ଏଠାରେ ଆପଣଙ୍କୁ ଜଣାଇବୁ ।',
  'We could not fill the other challans yet. We are looking into it and will tell you here.':
    'ଆମେ ଅନ୍ୟ ଚାଲାନ ଗୁଡ଼ିକ ଏପର୍ଯ୍ୟନ୍ତ ଭରି ପାରିଲୁ ନାହିଁ । ଆମେ ଏହାର ତଦନ୍ତ କରୁଛୁ ଏବଂ ଏଠାରେ ଆପଣଙ୍କୁ ଜଣାଇବୁ ।',
  'Work permit': 'ୱାର୍କ ପର୍ମିଟ୍',
  'Here is a short video for each of your services, and sentences you can use to ask in this chat. Watch one to get a ✓.':
    'ଆପଣଙ୍କ ପ୍ରତ୍ୟେକ ସେବା ପାଇଁ ଏଠାରେ ଗୋଟିଏ ଛୋଟ ଭିଡିଓ ଅଛି, ଏବଂ ଏହି ଚାଟ୍ ରେ ପଚାରିବା ପାଇଁ ବ୍ୟବହାର କରିପାରିବା ଭଳି ବାକ୍ୟ ଅଛି । ଗୋଟିଏ ଦେଖନ୍ତୁ, ✓ ପାଇବେ ।',
  'Your videos': 'ଆପଣଙ୍କ ଭିଡିଓ',
  '{0} tank gave no reading and is not counted': '{0} ଟାଙ୍କ କୌଣସି ରିଡିଂ ଦେଇ ନାହିଁ ଏବଂ ଗଣାଯାଇ ନାହିଁ',
  '{0} tanks gave no reading and are not counted':
    '{0} ଟାଙ୍କ କୌଣସି ରିଡିଂ ଦେଇ ନାହାନ୍ତି ଏବଂ ଗଣାଯାଇ ନାହିଁ',
  'Deadline passed {0} day ago — payment may not be posted yet':
    'ଶେଷ ତାରିଖ {0} ଦିନ ପୂର୍ବେ ପାର ହୋଇଛି — ପେମେଣ୍ଟ ହୁଏତ ଏପର୍ଯ୍ୟନ୍ତ ପୋଷ୍ଟ ହୋଇନାହିଁ',
  'Deadline passed {0} days ago — payment may not be posted yet':
    'ଶେଷ ତାରିଖ {0} ଦିନ ପୂର୍ବେ ପାର ହୋଇଛି — ପେମେଣ୍ଟ ହୁଏତ ଏପର୍ଯ୍ୟନ୍ତ ପୋଷ୍ଟ ହୋଇନାହିଁ',
  'Deadline passed at least {0} day ago — payment may not be posted yet':
    'ଶେଷ ତାରିଖ ଅତିକମରେ {0} ଦିନ ପୂର୍ବେ ପାର ହୋଇଛି — ପେମେଣ୍ଟ ହୁଏତ ଏପର୍ଯ୍ୟନ୍ତ ପୋଷ୍ଟ ହୋଇନାହିଁ',
  'Deadline passed at least {0} days ago — payment may not be posted yet':
    'ଶେଷ ତାରିଖ ଅତିକମରେ {0} ଦିନ ପୂର୍ବେ ପାର ହୋଇଛି — ପେମେଣ୍ଟ ହୁଏତ ଏପର୍ଯ୍ୟନ୍ତ ପୋଷ୍ଟ ହୋଇନାହିଁ',
  'Overdue by {0} day — deposit now': '{0} ଦିନ ଦେଇ ଯାଇଛି — ଏବେ ଜମା କରନ୍ତୁ',
  'Overdue by {0} days — deposit now': '{0} ଦିନ ଦେଇ ଯାଇଛି — ଏବେ ଜମା କରନ୍ତୁ',
  'Overdue by at least {0} day — deposit now': 'ଅତିକମରେ {0} ଦିନ ଦେଇ ଯାଇଛି — ଏବେ ଜମା କରନ୍ତୁ',
  'Overdue by at least {0} days — deposit now': 'ଅତିକମରେ {0} ଦିନ ଦେଇ ଯାଇଛି — ଏବେ ଜମା କରନ୍ତୁ',
  'Overdue by {0} day': '{0} ଦିନ ଦେଇ ଯାଇଛି',
  'Overdue by {0} days': '{0} ଦିନ ଦେଇ ଯାଇଛି',
  'Complaint filed, number {0}.': 'ଅଭିଯୋଗ ଦାଖଲ ହୋଇଛି, ନମ୍ବର {0} ।',
  'Complaint filed.': 'ଅଭିଯୋଗ ଦାଖଲ ହୋଇଛି ।',
  'Complaint filed again, new number {0}.': 'ଅଭିଯୋଗ ପୁଣି ଦାଖଲ ହୋଇଛି, ନୂଆ ନମ୍ବର {0} ।',
  'Complaint filed again.': 'ଅଭିଯୋଗ ପୁଣି ଦାଖଲ ହୋଇଛି ।',
  'Complaint filed ({0})': 'ଅଭିଯୋଗ ଦାଖଲ ହୋଇଛି ({0})',
  'Complaint filed': 'ଅଭିଯୋଗ ଦାଖଲ ହୋଇଛି',
  'Engineer {0} ({1}) is on it.': 'ଇଞ୍ଜିନିୟର {0} ({1}) ଏହା ଦେଖୁଛନ୍ତି ।',
  'Engineer {0} is on it.': 'ଇଞ୍ଜିନିୟର {0} ଏହା ଦେଖୁଛନ୍ତି ।',
  'He is expected within {0} hours.': 'ସେ {0} ଘଣ୍ଟା ମଧ୍ୟରେ ଆସିବେ ବୋଲି ଆଶା କରାଯାଉଛି ।',
  "Your Dealer's Kavach bill was due on {0}.": 'ଆପଣଙ୍କ Dealer Kavach ବିଲ୍ {0} ରେ ଦେବାକୁ ଥିଲା ।',
  'Tanker number now: {0} (was {1})': 'ଟ୍ୟାଙ୍କର ନମ୍ବର ଏବେ: {0} (ପୂର୍ବରୁ {1} ଥିଲା)',
  'Tanker number now: {0}': 'ଟ୍ୟାଙ୍କର ନମ୍ବର ଏବେ: {0}',
  'Please note: the portal shows a shortage. We have filed no claim; for a change, please speak to your IndianOil sales officer.':
    'ଦୟାକରି ଧ୍ୟାନ ଦିଅନ୍ତୁ: ପୋର୍ଟାଲ୍ ରେ ଘାଟି ଦେଖାଯାଉଛି । ଆମେ କୌଣସି କ୍ଲେମ୍ ଦାଖଲ କରିନାହୁଁ; ବଦଳାଇବା ପାଇଁ ଦୟାକରି ଆପଣଙ୍କ IndianOil ସେଲ୍ସ ଅଫିସରଙ୍କ ସହ କଥା ହୁଅନ୍ତୁ ।',
  "{0} DU OTP acknowledgements are pending on IndianOil's portal:":
    'IndianOil ର ପୋର୍ଟାଲ୍ ରେ {0} ଟି DU OTP ସ୍ୱୀକୃତି ବାକି ଅଛି:',
  "A DU OTP acknowledgement is pending on IndianOil's portal:":
    'IndianOil ର ପୋର୍ଟାଲ୍ ରେ ଗୋଟିଏ DU OTP ସ୍ୱୀକୃତି ବାକି ଅଛି:',
  '• DU {0}, nozzle {1} — {2}': '• DU {0}, ନଜଲ୍ {1} — {2}',
  'Please send the mock drill photos again. {reason}':
    'ଦୟାକରି ମକ୍ ଡ୍ରିଲ୍ ଫଟୋ ପୁଣି ପଠାନ୍ତୁ । {reason}',
  '{amt} was due by {en}. Already paid? The portal can take 1–2 days.':
    '{amt} {en} ସୁଦ୍ଧା ଦେବାକୁ ଥିଲା । ଆଗରୁ ଦେଇସାରିଛନ୍ତି କି? ପୋର୍ଟାଲ୍ ରେ ଦେଖାଯିବାକୁ 1–2 ଦିନ ଲାଗିପାରେ ।',
  'The IndianOil portal shows {amt} overdue, the deadline was {en}. Please deposit it now.':
    'IndianOil ପୋର୍ଟାଲ୍ ରେ {amt} ଦେଇ ଯାଇଥିବା ଦେଖାଯାଉଛି, ଶେଷ ତାରିଖ {en} ଥିଲା । ଦୟାକରି ଏବେ ଜମା କରନ୍ତୁ ।',
  'Your credit is locked, the review date {en} has passed. Please talk to your sales officer.':
    'ଆପଣଙ୍କ କ୍ରେଡିଟ୍ ଲକ୍ ହୋଇଛି, ରିଭ୍ୟୁ ତାରିଖ {en} ପାର ହୋଇଛି । ଦୟାକରି ଆପଣଙ୍କ ସେଲ୍ସ ଅଫିସରଙ୍କ ସହ କଥା ହୁଅନ୍ତୁ ।',
  'The IndianOil portal shows {amt} due by about {en}. Please deposit it by then.':
    'IndianOil ପୋର୍ଟାଲ୍ ରେ {amt} ପ୍ରାୟ {en} ସୁଦ୍ଧା ଦେବାକୁ ଥିବା ଦେଖାଯାଉଛି । ଦୟାକରି ସେତେବେଳକୁ ଜମା କରନ୍ତୁ ।',
  'The IndianOil portal shows {amt} due by {en}. Please deposit it by then.':
    'IndianOil ପୋର୍ଟାଲ୍ ରେ {amt} {en} ସୁଦ୍ଧା ଦେବାକୁ ଥିବା ଦେଖାଯାଉଛି । ଦୟାକରି ସେତେବେଳକୁ ଜମା କରନ୍ତୁ ।',
  ' (position on {en})': ' ({en} ରେ ଅବସ୍ଥା)',
  'We need a document. Please send: {en}.': 'ଆମକୁ ଗୋଟିଏ କାଗଜ ଦରକାର । ଦୟାକରି ପଠାନ୍ତୁ: {en} ।',
  'Still waiting for: {en}.': 'ଏବେ ବି ଅପେକ୍ଷା କରୁଛୁ: {en} ।',
  '{en} has been checked by our team. Thank you.': '{en} ଆମ ଟିମ୍ ଯାଞ୍ଚ କରିଛି । ଧନ୍ୟବାଦ ।',
  'We have received: {en}.': 'ଆମେ ପାଇଛୁ: {en} ।',
  'Please send {en} again.': 'ଦୟାକରି {en} ପୁଣି ପଠାନ୍ତୁ ।',
  'We have the density for tanker {truck}.': 'ଟ୍ୟାଙ୍କର {truck} ପାଇଁ ଆମ ପାଖରେ ଘନତା ଅଛି ।',
  '{amount} will be taken by autopay on {when}. Nothing to do.':
    '{when} ରେ ଅଟୋପେ ଦ୍ୱାରା {amount} କଟାଯିବ । କିଛି କରିବାକୁ ପଡ଼ିବ ନାହିଁ ।',
  '{now} taken for the first month. {amount} from {from}, then every month. Nothing to do.':
    "ପ୍ରଥମ ମାସ ପାଇଁ {now} କଟାଗଲା । {from} ରୁ {amount}, ତା'ପରେ ପ୍ରତି ମାସ । କିଛି କରିବାକୁ ପଡ଼ିବ ନାହିଁ ।",
  'Got your {name} login, thank you. We will use it for the work we asked for.':
    'ଆପଣଙ୍କ {name} ଲଗଇନ୍ ମିଳିଲା, ଧନ୍ୟବାଦ । ଆମେ ଯେଉଁ କାମ ପାଇଁ ମାଗିଥିଲୁ ସେଥିପାଇଁ ଏହାକୁ ବ୍ୟବହାର କରିବୁ ।',
  "Got your {name} login, thank you. We will use it to do your services' work.":
    'ଆପଣଙ୍କ {name} ଲଗଇନ୍ ମିଳିଲା, ଧନ୍ୟବାଦ । ଆପଣଙ୍କ ସେବାଗୁଡ଼ିକର କାମ କରିବା ପାଇଁ ଆମେ ଏହାକୁ ବ୍ୟବହାର କରିବୁ ।',
  'We got your {name} login': 'ଆମକୁ ଆପଣଙ୍କ {name} ଲଗଇନ୍ ମିଳିଲା',
  'We entered your {name} login for you.': 'ଆମେ ଆପଣଙ୍କ ପାଇଁ ଆପଣଙ୍କ {name} ଲଗଇନ୍ ଭର୍ତ୍ତି କରିଦେଇଛୁ ।',
  'We entered your {name} login': 'ଆମେ ଆପଣଙ୍କ {name} ଲଗଇନ୍ ଭର୍ତ୍ତି କରିଛୁ',
  'We tried your {name} login and it works.':
    'ଆମେ ଆପଣଙ୍କ {name} ଲଗଇନ୍ ଚେଷ୍ଟା କରି ଦେଖିଲୁ ଏବଂ ଏହା କାମ କରୁଛି ।',
  'Your {name} login works': 'ଆପଣଙ୍କ {name} ଲଗଇନ୍ କାମ କରୁଛି',
  'IndianOil has sent a new {name} password to your registered mobile or email. Enter it in the login box when it arrives.':
    'IndianOil ଆପଣଙ୍କ ରେଜିଷ୍ଟର୍ଡ ମୋବାଇଲ୍ କିମ୍ବା ଇମେଲ୍ କୁ ଏକ ନୂଆ {name} ପାସୱାର୍ଡ ପଠାଇଛି । ଆସିଲେ ଲଗଇନ୍ ବକ୍ସରେ ଏହାକୁ ଲେଖନ୍ତୁ ।',
  'We have asked IndianOil for a new {name} password. If it reaches your registered mobile or email, enter it in the login box.':
    'ଆମେ IndianOil ଠାରୁ ଏକ ନୂଆ {name} ପାସୱାର୍ଡ ମାଗିଛୁ । ଯଦି ଏହା ଆପଣଙ୍କ ରେଜିଷ୍ଟର୍ଡ ମୋବାଇଲ୍ କିମ୍ବା ଇମେଲ୍ କୁ ଆସେ, ତେବେ ଲଗଇନ୍ ବକ୍ସରେ ଏହାକୁ ଲେଖନ୍ତୁ ।',
  'We could not reset your {name} password just now. Please try again from the login box in a while.':
    'ଆମେ ଏବେ ଆପଣଙ୍କ {name} ପାସୱାର୍ଡ ରିସେଟ୍ କରିପାରିଲୁ ନାହିଁ । ଦୟାକରି କିଛି ସମୟ ପରେ ଲଗଇନ୍ ବକ୍ସରୁ ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ ।',
  'A new {name} password was sent': 'ଏକ ନୂଆ {name} ପାସୱାର୍ଡ ପଠାଯାଇଛି',
  'We asked IndianOil for a new {name} password':
    'ଆମେ IndianOil ଠାରୁ ଏକ ନୂଆ {name} ପାସୱାର୍ଡ ମାଗିଲୁ',
  '{name} password was not reset': '{name} ପାସୱାର୍ଡ ରିସେଟ୍ ହୋଇନାହିଁ',
  'Please add your {slash} login': 'ଦୟାକରି ଆପଣଙ୍କ {slash} ଲଗଇନ୍ ଯୋଡ଼ନ୍ତୁ',
  'We need your {slash} login': 'ଆମକୁ ଆପଣଙ୍କ {slash} ଲଗଇନ୍ ଦରକାର',
  'Payment received, thank you. Your Kavach Shuruaat plan is active until {day}. Ask your first question now.':
    'ପେମେଣ୍ଟ ମିଳିଲା, ଧନ୍ୟବାଦ । ଆପଣଙ୍କ Kavach Shuruaat ପ୍ଲାନ୍ {day} ପର୍ଯ୍ୟନ୍ତ ଚାଲୁ ଅଛି । ଏବେ ଆପଣଙ୍କ ପ୍ରଥମ ପ୍ରଶ୍ନ ପଚାରନ୍ତୁ ।',
  'Signed letter: {reason}': 'ସ୍ବାକ୍ଷର ହୋଇଥିବା ଚିଠି: {reason}',
  'We submitted your calibration claim, {total}':
    'ଆମେ ଆପଣଙ୍କ କ୍ୟାଲିବ୍ରେସନ୍ କ୍ଲେମ୍ ଦାଖଲ କରିଛୁ, {total}',
  'The {amount} autopay did not go through. Please check your bank balance. It will be tried again in the next few days.':
    '{amount} ର ଅଟୋପେ ସଫଳ ହେଲା ନାହିଁ । ଦୟାକରି ଆପଣଙ୍କ ବ୍ୟାଙ୍କ ବାଲାନ୍ସ ଯାଞ୍ଚ କରନ୍ତୁ । ଆଗାମୀ କିଛି ଦିନରେ ପୁଣି ଚେଷ୍ଟା କରାଯିବ ।',
  'Your first month of {amount} has been refunded.': 'ଆପଣଙ୍କ ପ୍ରଥମ ମାସର {amount} ଫେରାଇ ଦିଆଯାଇଛି ।',
  '{amount} will be taken each month by itself. Nothing to do.':
    '{amount} ପ୍ରତି ମାସ ନିଜେ ନିଜେ କଟାଯିବ । କିଛି କରିବାକୁ ପଡ଼ିବ ନାହିଁ ।',
  '{0}% used': '{0}% ବ୍ୟବହାର ହୋଇଛି',
  '{0}% left': '{0}% ବାକି ଅଛି',
  'Tank {0}': 'ଟାଙ୍କ {0}',
  '{0} total ({1} tanks)': 'ମୋଟ {0} ({1} ଟାଙ୍କ)',
  'Read at {0}': '{0} ରେ ପଢ଼ାଗଲା',
  '{0} of {1} windows recorded': '{1} ରୁ {0} ଟି ୱିଣ୍ଡୋ ରେକର୍ଡ ହୋଇଛି',
  '{0} to {1}': '{0} ରୁ {1}',
  'PRODUCT : {1}': 'ପ୍ରଡକ୍ଟ : {1}',
  '{0} of tank stock ({1} L)': 'ଟାଙ୍କ ଷ୍ଟକ୍ ର {0} ({1} L)',
  '{0}evaporation & handling on sales ({1} L)': '{0}ବାଷ୍ପୀକରଣ ଓ ସମ୍ଭାଳିବା, ବିକ୍ରି ଉପରେ ({1} L)',
  'Guideline {0} — {1} of tank stock plus the evaporation/handling allowance on sales':
    'ନିର୍ଦ୍ଦେଶିକା {0} — ଟାଙ୍କ ଷ୍ଟକ୍ ର {1} ସହିତ ବିକ୍ରି ଉପରେ ବାଷ୍ପୀକରଣ/ସମ୍ଭାଳିବା ଭତ୍ତା',
  'MDG GUIDELINE {0}': 'MDG ନିର୍ଦ୍ଦେଶିକା {0}',
  'Total receipt from {0}': '{0} ରୁ ମୋଟ ପ୍ରାପ୍ତି',
  'Total test from {0}': '{0} ରୁ ମୋଟ ପରୀକ୍ଷା',
  '+ sales before {0}': '+ {0} ପୂର୍ବର ବିକ୍ରି',
  'Stock at 6 AM, {0}': 'ସକାଳ 6 ଟାରେ ଷ୍ଟକ୍, {0}',
  'Tanker {0}': 'ଟ୍ୟାଙ୍କର {0}',
  'Order on {0}': '{0} ରେ ଅର୍ଡର',
  'Unload on {0}': '{0} ରେ ଖାଲି କରିବା',
  'Orders for the next {0} days': 'ଆଗାମୀ {0} ଦିନର ଅର୍ଡର',
  'Deposit {0} before ordering': 'ଅର୍ଡର କରିବା ପୂର୍ବରୁ {0} ଜମା କରନ୍ତୁ',
  'Credit covers this tanker ({0} available)': 'କ୍ରେଡିଟ୍ ଏହି ଟ୍ୟାଙ୍କର ପାଇଁ ଯଥେଷ୍ଟ ({0} ଉପଲବ୍ଧ)',
  '{0} of {1} · full list in the app': '{1} ମଧ୍ୟରୁ {0} · ପୂରା ତାଲିକା ଆପ୍ ରେ',
  'Showing the {0} most recent of {1} — the totals below cover all {1}':
    '{1} ମଧ୍ୟରୁ ସବୁଠାରୁ ନୂଆ {0} ଦେଖାଯାଉଛି — ତଳେ ଥିବା ମୋଟ ସମସ୍ତ {1} କୁ ଧରିଛି',
  'Charged, of these {0}': 'ଚାର୍ଜ ହୋଇଛି, ଏଥିମଧ୍ୟରୁ {0}',
  'Paid to you, of these {0}': 'ଆପଣଙ୍କୁ ଦିଆଯାଇଛି, ଏଥିମଧ୍ୟରୁ {0}',
  '{0} condition(s) could not be read from the portal — please check those directly.':
    '{0} ଟି ସର୍ତ୍ତ ପୋର୍ଟାଲରୁ ପଢ଼ାଯାଇପାରିଲା ନାହିଁ — ଦୟାକରି ସେଗୁଡ଼ିକୁ ସିଧାସଳଖ ଯାଞ୍ଚ କରନ୍ତୁ ।',
  'Short: {0} L': 'କମ୍: {0} L',
  '{0}: total short {1} L · claim short {2} L': '{0}: ମୋଟ ଘାଟି {1} ଲିଟର · କ୍ଲେମ୍ ଘାଟି {2} ଲିଟର',
  'and {0} more — see the app': 'ଏବଂ ଆହୁରି {0} — ଆପ୍ ରେ ଦେଖନ୍ତୁ',
  '{0} day ago': '{0} ଦିନ ପୂର୍ବେ',
  '{0} days ago': '{0} ଦିନ ପୂର୍ବେ',
  'SOLD {0}': 'ବିକ୍ରି {0}',
  'RECEIVED {0}': 'ଗ୍ରହଣ {0}',
  '1 item': '1 ଟି ଜିନିଷ',
  '{0} items': '{0} ଟି ଜିନିଷ',
  '{0} items pending': '{0} ଟି ଜିନିଷ ବାକି ଅଛି',
  '1 ITEM NOT CLEAR': '1 ଟି ଜିନିଷ ସ୍ପଷ୍ଟ ନୁହେଁ',
  '{0} ITEMS NOT CLEAR': '{0} ଟି ଜିନିଷ ସ୍ପଷ୍ଟ ନୁହେଁ',
  '1 acknowledgement': '1 ଟି ଅଭିସ୍ବୀକୃତି',
  '{0} acknowledgements': '{0} ଟି ଅଭିସ୍ବୀକୃତି',
  "Please note: IRAS's last reading is from {w}. No newer reading has come from the pump's automation since, so the stock now may differ.":
    'ଦୟାକରି ଧ୍ୟାନ ଦିଅନ୍ତୁ: IRAS ର ଶେଷ ରିଡିଂ {w} ର । ତା ପରେ ପେଟ୍ରୋଲ ପମ୍ପର ଅଟୋମେସନ୍ ରୁ କୌଣସି ନୂଆ ରିଡିଂ ଆସିନାହିଁ, ତେଣୁ ଏବେର ଷ୍ଟକ୍ ଭିନ୍ନ ହୋଇପାରେ ।',
  'Filed every {everyDays} days': 'ପ୍ରତି {everyDays} ଦିନରେ ଦାଖଲ ହୁଏ',
  'Order {0} is cancelled on the portal.': 'ଅର୍ଡର {0} ପୋର୍ଟାଲ୍ ରେ ବାତିଲ୍ ହୋଇଛି ।',
  'Your order is cancelled on the portal.': 'ଆପଣଙ୍କ ଅର୍ଡର ପୋର୍ଟାଲ୍ ରେ ବାତିଲ୍ ହୋଇଛି ।',
  'The portal did not cancel order {0}.': 'ପୋର୍ଟାଲ୍ ଅର୍ଡର {0} ବାତିଲ୍ କରିଲା ନାହିଁ ।',
  'The portal did not cancel your order.': 'ପୋର୍ଟାଲ୍ ଆପଣଙ୍କ ଅର୍ଡର ବାତିଲ୍ କରିଲା ନାହିଁ ।',
  "Cancel was pressed for order {0}, but the portal's answer could not be read. We will check the order list and tell you.":
    'ଅର୍ଡର {0} ପାଇଁ ବାତିଲ୍ ଦବାଯାଇଥିଲା, କିନ୍ତୁ ପୋର୍ଟାଲର ଉତ୍ତର ପଢ଼ାଯାଇପାରିଲା ନାହିଁ । ଆମେ ଅର୍ଡର ତାଲିକା ଯାଞ୍ଚ କରି ଆପଣଙ୍କୁ ଜଣାଇବୁ ।',
  "Cancel was pressed for your order, but the portal's answer could not be read. We will check the order list and tell you.":
    'ଆପଣଙ୍କ ଅର୍ଡର ପାଇଁ ବାତିଲ୍ ଦବାଯାଇଥିଲା, କିନ୍ତୁ ପୋର୍ଟାଲର ଉତ୍ତର ପଢ଼ାଯାଇପାରିଲା ନାହିଁ । ଆମେ ଅର୍ଡର ତାଲିକା ଯାଞ୍ଚ କରି ଆପଣଙ୍କୁ ଜଣାଇବୁ ।',
  'Order {0} was not cancelled — the portal could not be reached within 30 minutes.':
    'ଅର୍ଡର {0} ବାତିଲ୍ ହୋଇନାହିଁ — 30 ମିନିଟ୍ ଭିତରେ ପୋର୍ଟାଲ୍ ସହ ସଂଯୋଗ ହୋଇପାରିଲା ନାହିଁ ।',
  'Your order was not cancelled — the portal could not be reached within 30 minutes.':
    'ଆପଣଙ୍କ ଅର୍ଡର ବାତିଲ୍ ହୋଇନାହିଁ — 30 ମିନିଟ୍ ଭିତରେ ପୋର୍ଟାଲ୍ ସହ ସଂଯୋଗ ହୋଇପାରିଲା ନାହିଁ ।',
  "Order {0} is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    'ଅର୍ଡର {0} ଆଉ IndianOil ର ଅର୍ଡର ତାଲିକାରେ ନାହିଁ, ତେଣୁ ବାତିଲ୍ କରିବାକୁ କିଛି ନାହିଁ । ଆମେ କିଛି ବଦଳାଇନାହୁଁ ।',
  "Your order is no longer on IndianOil's order list, so there is nothing left to cancel. We changed nothing.":
    'ଆପଣଙ୍କ ଅର୍ଡର ଆଉ IndianOil ର ଅର୍ଡର ତାଲିକାରେ ନାହିଁ, ତେଣୁ ବାତିଲ୍ କରିବାକୁ କିଛି ନାହିଁ । ଆମେ କିଛି ବଦଳାଇନାହୁଁ ।',
  'Order {0} was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    'ଅର୍ଡର {0} ବାତିଲ୍ ହୋଇନାହିଁ — ପୋର୍ଟାଲ୍ ଏହାକୁ ବାତିଲ୍ କରିବାର ବିକଳ୍ପ ଦେଖାଇଲା ନାହିଁ, କିମ୍ବା ଆମେ ବାଛିପାରିବା ଭଳି କୌଣସି କାରଣ ଦେଲା ନାହିଁ । କିଛି ବଦଳିନାହିଁ ।',
  'Your order was not cancelled — the portal did not offer to cancel it, or offered no reason we could pick. Nothing changed.':
    'ଆପଣଙ୍କ ଅର୍ଡର ବାତିଲ୍ ହୋଇନାହିଁ — ପୋର୍ଟାଲ୍ ଏହାକୁ ବାତିଲ୍ କରିବାର ବିକଳ୍ପ ଦେଖାଇଲା ନାହିଁ, କିମ୍ବା ଆମେ ବାଛିପାରିବା ଭଳି କୌଣସି କାରଣ ଦେଲା ନାହିଁ । କିଛି ବଦଳିନାହିଁ ।',
  'The portal said: "{text}"': 'ପୋର୍ଟାଲ୍ କହିଲା: "{text}"',
  'Tanker number: *{tt}*': 'ଟ୍ୟାଙ୍କର ନମ୍ବର: *{tt}*',
  'Shipment: {ship}': 'ସିପମେଣ୍ଟ: {ship}',
  'Delivery asked for: {dateWords}': 'ଡେଲିଭରି ମାଗାଯାଇଛି: {dateWords}',
  'Short by: {rupees}': 'ଏତିକି କମ୍ ଅଛି: {rupees}',
  'Checked the portal just now ({istClock}):': 'ଏବେ ପୋର୍ଟାଲ୍ ଯାଞ୍ଚ କଲୁ ({istClock}):',
  'Next check: {nextWords}': 'ପରବର୍ତ୍ତୀ ଯାଞ୍ଚ: {nextWords}',
  'It was tanker {oldTt} before.': 'ପୂର୍ବରୁ ଏହା ଟ୍ୟାଙ୍କର {oldTt} ଥିଲା ।',
  'Tanker assigned: {tt}': 'ଟ୍ୟାଙ୍କର ଦିଆଯାଇଛି: {tt}',
  'Tanker assigned — order {0}.': 'ଟ୍ୟାଙ୍କର ଦିଆଯାଇଛି — ଅର୍ଡର {0} ।',
  'Tanker assigned — your order.': 'ଟ୍ୟାଙ୍କର ଦିଆଯାଇଛି — ଆପଣଙ୍କ ଅର୍ଡର ।',
  'A tanker had been assigned — order {0} (seen on the portal just now).':
    'ଗୋଟିଏ ଟ୍ୟାଙ୍କର ଦିଆଯାଇଥିଲା — ଅର୍ଡର {0} (ଏବେ ପୋର୍ଟାଲରେ ଦେଖାଗଲା) ।',
  'A tanker had been assigned — your order (seen on the portal just now).':
    'ଗୋଟିଏ ଟ୍ୟାଙ୍କର ଦିଆଯାଇଥିଲା — ଆପଣଙ୍କ ଅର୍ଡର (ଏବେ ପୋର୍ଟାଲରେ ଦେଖାଗଲା) ।',
  '{fuel}: {k} KL is more than the tanks hold in all ({k2} KL)':
    '{fuel}: {k} KL ସମସ୍ତ ଟାଙ୍କର ମୋଟ ଧାରଣ କ୍ଷମତାଠାରୁ ଅଧିକ ({k2} KL)',
  '{fuel}: there will be room for about {k} KL that day (from the {asOf} load plan); the order is {k2} KL':
    '{fuel}: ସେଦିନ ପ୍ରାୟ {k} KL ପାଇଁ ଜାଗା ରହିବ ({asOf} ର ଲୋଡ୍ ପ୍ଲାନ୍ ଅନୁସାରେ); ଅର୍ଡର {k2} KL',
  '{fuel}: {k} KL is well above the largest order of the last 2 months ({k2} KL)':
    '{fuel}: {k} KL ଗତ 2 ମାସର ସବୁଠାରୁ ବଡ଼ ଅର୍ଡରଠାରୁ ବହୁତ ଅଧିକ ({k2} KL)',
  '{k} KL in all is under your usual tanker ({k2} KL) — the plant may refuse it':
    'ମୋଟ {k} KL ଆପଣଙ୍କ ସାଧାରଣ ଟ୍ୟାଙ୍କରଠାରୁ କମ୍ ({k2} KL) — ପ୍ଲାଣ୍ଟ ଏହାକୁ ମନା କରିପାରେ',
  "Your tanker's chambers ({ch} KL) will not be filled whole — please check the quantities":
    'ଆପଣଙ୍କ ଟ୍ୟାଙ୍କରର ଚେମ୍ବର ({ch} KL) ପୂରା ଭରାଯିବ ନାହିଁ — ଦୟାକରି ପରିମାଣ ଯାଞ୍ଚ କରନ୍ତୁ',
  'The depot is closed on {day} — the load may leave on the next open day':
    '{day} ରେ ଡିପୋ ବନ୍ଦ ଅଛି — ଲୋଡ୍ ପରବର୍ତ୍ତୀ ଖୋଲା ଦିନରେ ଯାଇପାରେ',
  'The portal has been failing since {at} — placing it may take longer':
    '{at} ଠାରୁ ପୋର୍ଟାଲ୍ ଚାଲୁନାହିଁ — ଏହାକୁ ଦେବାକୁ ଅଧିକ ସମୟ ଲାଗିପାରେ',
  'Order number {no}': 'ଅର୍ଡର ନମ୍ବର {no}',
  'Your tanker: {ch} KL': 'ଆପଣଙ୍କ ଟ୍ୟାଙ୍କର: {ch} KL',
  'The portal did not take the order — the account is {en} short.':
    'ପୋର୍ଟାଲ୍ ଅର୍ଡର ନେଲା ନାହିଁ — ଆକାଉଣ୍ଟରେ {en} କମ୍ ଅଛି ।',
  "The portal did not take the order — the depot's tanker is bigger than {kl} KL.":
    'ପୋର୍ଟାଲ୍ ଅର୍ଡର ନେଲା ନାହିଁ — ଡିପୋର ଟ୍ୟାଙ୍କର {kl} KL ଠାରୁ ବଡ଼ ଅଛି ।',
  'The portal said: "{said}"': 'ପୋର୍ଟାଲ୍ କହିଲା: "{said}"',
  'Your calibration subsidy claim for {en} needs a letter signed by you. We have made the letter for you — it is attached to this message.':
    '{en} ପାଇଁ ଆପଣଙ୍କ କ୍ୟାଲିବ୍ରେସନ୍ ସବସିଡି ଦାବିରେ ଆପଣଙ୍କ ସହି କରା ଏକ ଚିଠି ଦରକାର । ଆମେ ଆପଣଙ୍କ ପାଇଁ ଚିଠି ତିଆରି କରିଦେଇଛୁ — ଏହା ଏହି ମେସେଜ୍ ସହିତ ଯୋଡ଼ାଯାଇଛି ।',
  'Reminder — we are still waiting for your signed letter for the calibration claim ({en}).':
    'ମନେ ପକାଇଦେଉଛୁ — କ୍ୟାଲିବ୍ରେସନ୍ ଦାବି ({en}) ପାଇଁ ଆମେ ଏବେ ବି ଆପଣଙ୍କ ସହି କରା ଚିଠିର ଅପେକ୍ଷାରେ ଅଛୁ ।',
  'Please sign the calibration claim letter ({en}) and send it back':
    'ଦୟାକରି କ୍ୟାଲିବ୍ରେସନ୍ ଦାବି ଚିଠିରେ ({en}) ସହି କରି ଏହାକୁ ଫେରାଇ ପଠାନ୍ତୁ',
  'Print the calibration claim letter ({en}), sign it and send it back.':
    'କ୍ୟାଲିବ୍ରେସନ୍ ଦାବି ଚିଠି ({en}) ପ୍ରିଣ୍ଟ୍ କରନ୍ତୁ, ସେଥିରେ ସହି କରି ଏହାକୁ ଫେରାଇ ପଠାନ୍ତୁ ।',
  'Still waiting for the signed calibration claim letter ({en}).':
    'ସହି କରା କ୍ୟାଲିବ୍ରେସନ୍ ଦାବି ଚିଠି ({en}) ପାଇଁ ଏବେ ବି ଅପେକ୍ଷା କରୁଛୁ ।',
  'Calibration certificate ({en})': 'କ୍ୟାଲିବ୍ରେସନ୍ ସାର୍ଟିଫିକେଟ୍ ({en})',
  'Calibration fee receipt ({en})': 'କ୍ୟାଲିବ୍ରେସନ୍ ଫି ରସିଦ ({en})',
  'An OTP was sent to {mobileMasked}. Type it here within 2 minutes.':
    '{mobileMasked} କୁ ଏକ OTP ପଠାଯାଇଛି । 2 ମିନିଟ୍ ଭିତରେ ଏହାକୁ ଏଠାରେ ଲେଖନ୍ତୁ ।',
  'Enter the new {en} password in the box below — it is never shown in the chat.':
    'ତଳେ ଥିବା ବାକ୍ସରେ ନୂଆ {en} ପାସୱାର୍ଡ ଲେଖନ୍ତୁ — ଏହା ଚାଟ୍ ଭିତରେ କେବେ ଦେଖାଯାଏ ନାହିଁ ।',
  "{en} Also fill your {en2} login (IndianOil's Business Login) — we need it for a piece of work.":
    '{en} ଆପଣଙ୍କ {en2} ଲଗଇନ୍ (IndianOil ର Business Login) ମଧ୍ୟ ଭରନ୍ତୁ — ଆମକୁ ଏକ କାମ ପାଇଁ ଏହା ଦରକାର ।',
  'We need your {en} login (IndianOil\'s Business Login) for a piece of work on your outlet. Fill it in the box below — it is never shown in the chat. Don\'t remember the password? Tap "Forgot password?" — an OTP will come to the registered mobile.':
    'ଆପଣଙ୍କ ପେଟ୍ରୋଲ ପମ୍ପର ଏକ କାମ ପାଇଁ ଆମକୁ ଆପଣଙ୍କ {en} ଲଗଇନ୍ (IndianOil ର Business Login) ଦରକାର । ତଳେ ଥିବା ବାକ୍ସରେ ଏହାକୁ ଭରନ୍ତୁ — ଏହା ଚାଟ୍ ଭିତରେ କେବେ ଦେଖାଯାଏ ନାହିଁ । ପାସୱାର୍ଡ ମନେ ନାହିଁ କି? "Forgot password?" ଦବାନ୍ତୁ — ରେଜିଷ୍ଟର୍ ହୋଇଥିବା ମୋବାଇଲ୍ ନମ୍ବରକୁ ଏକ OTP ଆସିବ ।',
  'Your old {en} password no longer works — it may have been changed. Enter the new one in the box below.':
    'ଆପଣଙ୍କ ପୁରୁଣା {en} ପାସୱାର୍ଡ ଆଉ କାମ କରୁନାହିଁ — ଏହା ବଦଳାଯାଇଥାଇପାରେ । ତଳେ ଥିବା ବାକ୍ସରେ ନୂଆଟି ଲେଖନ୍ତୁ ।',
  'To run your services we need your {en} login. Fill it in the box below — it is never shown in the chat.':
    'ଆପଣଙ୍କ ସେବା ଚଲାଇବା ପାଇଁ ଆମକୁ ଆପଣଙ୍କ {en} ଲଗଇନ୍ ଦରକାର । ତଳେ ଥିବା ବାକ୍ସରେ ଏହାକୁ ଭରନ୍ତୁ — ଏହା ଚାଟ୍ ଭିତରେ କେବେ ଦେଖାଯାଏ ନାହିଁ ।',
  'Your {name} login did not work. Please check the ID and password and enter them again.':
    'ଆପଣଙ୍କ {name} ଲଗଇନ୍ କାମ କଲା ନାହିଁ । ଦୟାକରି ଆଇଡି ଓ ପାସୱାର୍ଡ ଯାଞ୍ଚ କରି ପୁଣି ଲେଖନ୍ତୁ ।',
  'Your {name} login did not work': 'ଆପଣଙ୍କ {name} ଲଗଇନ୍ କାମ କଲା ନାହିଁ',
  'IndianOil did not recognise that {name} user ID. Check the ID (your vendor SAP code) in the login box and try again.':
    'IndianOil ଏହି {name} ୟୁଜର୍ ଆଇଡି ଚିହ୍ନିଲା ନାହିଁ । ଲଗଇନ୍ ବାକ୍ସରେ ଆଇଡି (ଆପଣଙ୍କ ଭେଣ୍ଡର SAP କୋଡ୍) ଯାଞ୍ଚ କରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ ।',
  'We need this from you: {w}.': 'ଆମକୁ ଆପଣଙ୍କଠାରୁ ଏହା ଦରକାର: {w} ।',
  'Reminder — we are still waiting for: {w}.':
    'ମନେପକାଇ ଦେଉଛୁ — ଆମେ ଏବେ ବି ଏହା ଅପେକ୍ଷା କରିଛୁ: {w} ।',
  'Please send this again: {w}.': 'ଦୟାକରି ଏହାକୁ ପୁଣି ପଠାନ୍ତୁ: {w} ।',
  '{en}: {left}. Please send the new one.': '{en}: {left} । ଦୟାକରି ନୂଆଟି ପଠାନ୍ତୁ ।',
  'We have received {what}, thank you.': 'ଆମେ {what} ପାଇଛୁ, ଧନ୍ୟବାଦ ।',
  'We already have {en}’s page.': 'ଆମ ପାଖରେ {en} ର ପୃଷ୍ଠା ପୂର୍ବରୁ ଅଛି ।',
  'Complaint ready: {en}': 'ଅଭିଯୋଗ ପ୍ରସ୍ତୁତ: {en}',
  'Now: {en}. I am following that one.': 'ଏବେ: {en} । ମୁଁ ସେହିଟିକୁ ଅନୁସରଣ କରୁଛି ।',
  'The engineer says "{en}" is fixed.': 'ଇଞ୍ଜିନିୟର କହୁଛନ୍ତି "{en}" ଠିକ୍ ହୋଇଯାଇଛି ।',
  'A reminder: is "{en}" working now?': 'ମନେପକାଇ ଦେଉଛୁ: "{en}" ଏବେ ଚାଲୁଛି କି?',
  'Complaint{n1} has not moved': 'ଅଭିଯୋଗ{n1} ଆଗକୁ ବଢ଼ିନାହିଁ',
  'Complaint closed ({en})': 'ଅଭିଯୋଗ ବନ୍ଦ ହୋଇଛି ({en})',
  ' {eta} hours promised.': ' {eta} ଘଣ୍ଟା ପ୍ରତିଶ୍ରୁତି ଦିଆଯାଇଛି ।',
  'Already filed, number {number}': 'ପୂର୍ବରୁ ଦାଖଲ ହୋଇସାରିଛି, ନମ୍ବର {number}',
  'Complaint{num} ({en}) has not moved for {days} days. IndianOil still shows it as: {en2}.':
    'ଅଭିଯୋଗ{num} ({en}) {days} ଦିନ ହେଲା ଆଗକୁ ବଢ଼ିନାହିଁ । IndianOil ଏହାକୁ ଏବେ ବି ଏହିପରି ଦେଖାଉଛି: {en2} ।',
  "{name}'s SDMS validity ended on {till}.": '{name} ଙ୍କ SDMS ର ବୈଧତା {till} ରେ ଶେଷ ହୋଇଛି ।',
  'Permit {n} is issued — valid till {till}. The PDF is below; show it to the engineer.':
    'ପର୍ମିଟ୍ {n} ଜାରି ହୋଇଛି — {till} ପର୍ଯ୍ୟନ୍ତ ବୈଧ । PDF ତଳେ ଅଛି; ଏହାକୁ ଇଞ୍ଜିନିୟରଙ୍କୁ ଦେଖାନ୍ତୁ ।',
  'Permit {n} is closed.': 'ପର୍ମିଟ୍ {n} ବନ୍ଦ ହୋଇଛି ।',
  "Permit {n}'s time is over. Tell us when the work is done and we'll close it.":
    'ପର୍ମିଟ୍ {n} ର ସମୟ ଶେଷ ହୋଇଯାଇଛି । କାମ ସରିଲେ ଆମକୁ କହନ୍ତୁ, ଆମେ ଏହାକୁ ବନ୍ଦ କରିଦେବୁ ।',
  'Permit {number} issued': 'ପର୍ମିଟ୍ {number} ଜାରି ହୋଇଛି',
  'No action needed — stock is within the allowed limit':
    'କିଛି କରିବାକୁ ପଡ଼ିବ ନାହିଁ — ଷ୍ଟକ୍ ଅନୁମତି ଥିବା ଲିମିଟ୍ ଭିତରେ ଅଛି',
  'Top up ≈ {1} L from the DU into the underground tank':
    'DU ରୁ ଭୂତଳ ଟାଙ୍କକୁ ≈ {1} L ଟପ୍ ଅପ୍ କରନ୍ତୁ',
  'Account for ≈ {1} L (show testing / draw off) before the next decant':
    'ପରବର୍ତ୍ତୀ ଡେକାଣ୍ଟ ପୂର୍ବରୁ ≈ {1} L ର ହିସାବ ଦିଅନ୍ତୁ (ଟେଷ୍ଟିଂ ଦେଖାଇବା / ବାହାର କରିବା)',
  "This month's total counts from {0}; sales before that are not in it. Send your own figure in the chat and the full total will show.":
    "{0} ଠାରୁ ଏହି ମାସର ମୋଟ ଗଣାଯାଇଛି; ତା'ପୂର୍ବର ବିକ୍ରି ଏଥିରେ ନାହିଁ । ଆପଣଙ୍କ ନିଜ ହିସାବ ଚାଟ୍ ରେ ପଠାନ୍ତୁ, ତେବେ ପୂରା ମୋଟ ଦେଖାଯିବ ।",
  '{0} tanker': '{0} ଟ୍ୟାଙ୍କର',
  '{0} tankers': '{0} ଟ୍ୟାଙ୍କର',
  'On the way: about {l} {n2}, billed {d}': 'ରାସ୍ତାରେ ଅଛି: ପ୍ରାୟ {l} {n2}, {d} ବିଲ୍ ହୋଇଛି',
  'On the way: {l} {n2}, invoiced {d}': 'ରାସ୍ତାରେ ଅଛି: {l} {n2}, {d} ଇନଭଏସ୍ ହୋଇଛି',
  "The safety declaration for {d} is filed on IndianOil's portal.":
    '{d} ପାଇଁ ସୁରକ୍ଷା ଘୋଷଣା IndianOil ର ପୋର୍ଟାଲ୍ ରେ ଦାଖଲ ହୋଇଛି ।',
  "The washroom declaration for {d} is filed on IndianOil's portal.":
    '{d} ପାଇଁ ୱାଶରୁମ୍ ଘୋଷଣା IndianOil ର ପୋର୍ଟାଲ୍ ରେ ଦାଖଲ ହୋଇଛି ।',
  'It was for {forDay}. It went in on {filed}.':
    'ଏହା {forDay} ପାଇଁ ଥିଲା । ଏହା {filed} ରେ ଦାଖଲ ହେଲା ।',
  'Filed every {days} days.': 'ପ୍ରତି {days} ଦିନରେ ଦାଖଲ ହୁଏ ।',
  'Filed {filed}. Next {next}.': '{filed} ରେ ଦାଖଲ ହେଲା । ପରବର୍ତ୍ତୀ {next} ।',
  'Filed {filed}.': '{filed} ରେ ଦାଖଲ ହେଲା ।',
  'Already on the portal, {fmtDay}': 'ପୋର୍ଟାଲ୍ ରେ ପୂର୍ବରୁ ଅଛି, {fmtDay}',
  'Filed, {fmtDay}': 'ଦାଖଲ ହୋଇଛି, {fmtDay}',
  'Before this: {fmtDay}': 'ଏହାପୂର୍ବରୁ: {fmtDay}',
  '{n} was already on the portal, {d}': '{n} ପୋର୍ଟାଲ୍ ରେ ପୂର୍ବରୁ ଥିଲା, {d}',
  '{n} filed, {d}': '{n} ଦାଖଲ ହେଲା, {d}',
  'Step {n1}': 'ପର୍ଯ୍ୟାୟ {n1}',
  'In {fmtSeconds} (expected {fmtSeconds2})': '{fmtSeconds} ରେ (ଆଶା କରାଯାଉଥିଲା {fmtSeconds2})',
  'Started {start}': '{start} ରେ ଆରମ୍ଭ ହେଲା',
  'All clear {fmtClock}': '{fmtClock} ରେ ସବୁ ଠିକ୍',
  'Level {level} drill': 'ସ୍ତର {level} ଡ୍ରିଲ୍',
  "Waiting for IndianOil's officer (as of {day})": 'IndianOil ର ଅଫିସରଙ୍କ ଅପେକ୍ଷାରେ ({day} ଅନୁଯାୟୀ)',
  "Filed {day}. The approval is IndianOil's.": '{day} ରେ ଦାଖଲ ହେଲା । ଅନୁମୋଦନ IndianOil ର ଅଟେ ।',
  'Days counted from {fmtDay}': '{fmtDay} ରୁ ଦିନ ଗଣାଯାଇଛି',
  'Papers running out (as of {fmtDay})': 'କାଗଜପତ୍ର ସରି ଆସୁଛି ({fmtDay} ଅନୁଯାୟୀ)',
  '+{more} more': '+{more} ଅଧିକ',
  'We filed your calibration subsidy claim for {fy}.':
    'ଆମେ {fy} ପାଇଁ ଆପଣଙ୍କ କ୍ୟାଲିବ୍ରେସନ୍ ସବସିଡି ଦାବି ଦାଖଲ କରିଛୁ ।',
  'Calibration subsidy claim {financialYear}: {fmtRs}':
    'କ୍ୟାଲିବ୍ରେସନ୍ ସବସିଡି ଦାବି {financialYear}: {fmtRs}',
  'Filed {fmtDay}': '{fmtDay} ରେ ଦାଖଲ ହେଲା',
  'Audit {no}': 'ଅଡିଟ୍ {no}',
  'Play the video: {title}': 'ଭିଡିଓ ଚଲାନ୍ତୁ: {title}',
  'For outlets with {name}': '{name} ଥିବା ପେଟ୍ରୋଲ ପମ୍ପ ପାଇଁ',
  'Sent {when}': '{when} ରେ ପଠାଗଲା',
  'We received {amount} for {title}. Thank you.': 'ଆମେ {title} ପାଇଁ {amount} ପାଇଛୁ । ଧନ୍ୟବାଦ ।',
  'Your payment date for {title} is now {shortDay}.':
    '{title} ପାଇଁ ଆପଣଙ୍କ ପେମେଣ୍ଟ ତାରିଖ ଏବେ {shortDay} ହୋଇଛି ।',
  'Nothing more will be taken automatically. Dealer Kavach works till {till}.':
    'ଆଉ କିଛି ନିଜେ ନିଜେ କଟାଯିବ ନାହିଁ । Dealer Kavach {till} ପର୍ଯ୍ୟନ୍ତ ଚାଲିବ ।',
  'Next: {nextDate}': 'ପରବର୍ତ୍ତୀ: {nextDate}',
  '…and {hidden} more.': '…ଏବଂ ଆଉ {hidden} ଟି ।',
  'Order {no}': 'ଅର୍ଡର {no}',
  'This order': 'ଏହି ଅର୍ଡର',
  ' — as checked at {seen}': ' — {seen} ରେ ଯାଞ୍ଚ ଅନୁସାରେ',
  'There is no open order.': 'କୌଣସି ଖୋଲା ଅର୍ଡର ନାହିଁ ।',
  '{no} was sent to the portal but its answer could not be read ({what}) — the order list is being checked; please do not place it again meanwhile':
    '{no} ପୋର୍ଟାଲ୍ କୁ ପଠାଯାଇଥିଲା, କିନ୍ତୁ ପୋର୍ଟାଲ୍ ର ଉତ୍ତର ପଢ଼ାଯାଇପାରିଲା ନାହିଁ ({what}) — ଅର୍ଡର ତାଲିକା ଯାଞ୍ଚ ହେଉଛି; ଏହି ମଧ୍ୟରେ ଦୟାକରି ଏହାକୁ ପୁଣି ଅର୍ଡର ନକରନ୍ତୁ',
  '{no} is being placed on the portal now ({what}) — the answer comes here in a few minutes':
    '{no} ଏବେ ପୋର୍ଟାଲ୍ ରେ ଦିଆଯାଉଛି ({what}) — ଉତ୍ତର କିଛି ମିନିଟ୍ ମଧ୍ୟରେ ଏଠାକୁ ଆସିବ',
  '{no} is on the portal ({what}){status}; no tanker yet{checked}':
    '{no} ପୋର୍ଟାଲ୍ ରେ ଅଛି ({what}){status}; ଏପର୍ଯ୍ୟନ୍ତ ଟ୍ୟାଙ୍କର ନାହିଁ{checked}',
  'The portal did not accept this order ({what}){n2}':
    'ପୋର୍ଟାଲ୍ ଏହି ଅର୍ଡର ଗ୍ରହଣ କଲା ନାହିଁ ({what}){n2}',
  '{no} is cancelled ({what})': '{no} ବାତିଲ୍ ହୋଇଛି ({what})',
  '{orderLabel} is not executed by IndianOil yet.':
    '{orderLabel} କୁ IndianOil ଏବେ ପର୍ଯ୍ୟନ୍ତ ଏକ୍ସିକ୍ୟୁଟ୍ କରିନାହିଁ ।',
  '{orderLabel} — delivery is today, but no tanker was assigned by the 3 pm check.':
    '{orderLabel} — ଆଜି ଡେଲିଭରି ଅଛି, କିନ୍ତୁ ଅପରାହ୍ଣ 3 ଟା ଯାଞ୍ଚ ବେଳକୁ କୌଣସି ଟ୍ୟାଙ୍କର ଦିଆଯାଇ ନଥିଲା ।',
  'The tanker on {orderLabel} has changed.': '{orderLabel} ର ଟ୍ୟାଙ୍କର ବଦଳିଛି ।',
  'More details are in for the tanker on {orderLabel}.':
    '{orderLabel} ର ଟ୍ୟାଙ୍କର ବିଷୟରେ ଅଧିକ ବିବରଣୀ ଆସିଛି ।',
  'Status on the portal: "{status}"': 'ପୋର୍ଟାଲ୍ ରେ ଅବସ୍ଥା: "{status}"',
  'Your order': 'ଆପଣଙ୍କ ଅର୍ଡର',
  ' for {code}': ' {code} ପାଇଁ',
  'Credit and DOD{n1}, position as of {asOfDate}.':
    'କ୍ରେଡିଟ୍ ଓ DOD{n1}, {asOfDate} ସୁଦ୍ଧା ଅବସ୍ଥା ।',
  'Credit and DOD{n1}, as on the IndianOil portal on {asOfDate}.':
    'କ୍ରେଡିଟ୍ ଓ DOD{n1}, {asOfDate} ରେ IndianOil ପୋର୍ଟାଲ୍ ରେ ଯେପରି ଥିଲା ।',
  'Credit and DOD update{n1}.': 'କ୍ରେଡିଟ୍ ଓ DOD ଅପଡେଟ୍{n1} ।',
  'The deposit date has passed: {amt} was due on {since}.':
    'ଜମା କରିବାର ତାରିଖ ପାର ହୋଇଛି: {since} ରେ {amt} ଦେବାକୁ ଥିଲା ।',
  'at least {0} day': 'ଅତି କମରେ {0} ଦିନ',
  'at least {0} days': 'ଅତି କମରେ {0} ଦିନ',
  '{0} day': '{0} ଦିନ',
  '{0} days': '{0} ଦିନ',
  '{amt} is overdue. The deadline was {since} ({days} ago).':
    '{amt} ଦେବାର ତାରିଖ ପାର ହୋଇଯାଇଛି । ଶେଷ ତାରିଖ ଥିଲା {since} ({days} ଆଗେ) ।',
  'This covers {n} missed deadlines.': 'ଏଥିରେ {n} ଟି ଛାଡ଼ିଯାଇଥିବା ଶେଷ ତାରିଖ ଅଛି ।',
  'by approx. {d}': 'ପ୍ରାୟ {d} ସୁଦ୍ଧା',
  'by {d}': '{d} ସୁଦ୍ଧା',
  '{amt} is due, {by}.': '{amt} ଦେବାକୁ ହେବ, {by} ।',
  'Your credit is locked, the review date {on} has passed.':
    'ଆପଣଙ୍କ କ୍ରେଡିଟ୍ ଲକ୍ ହୋଇଛି, କ୍ରେଡିଟ୍ ରିଭ୍ୟୁ ତାରିଖ {on} ପାର ହୋଇଯାଇଛି ।',
  ', locked': ', ଲକ୍ ହୋଇଛି',
  locked: 'ଲକ୍ ହୋଇଛି',
  'Out of your {cur} limit, {av} is used and {free} is available{form}.':
    'ଆପଣଙ୍କ {cur} ଲିମିଟ୍ ମଧ୍ୟରୁ {av} ବ୍ୟବହାର ହୋଇଛି ଓ {free} ଉପଲବ୍ଧ ଅଛି{form} ।',
  'No order needed today — next order on {shortDate}':
    'ଆଜି କୌଣସି ଅର୍ଡର ଦରକାର ନାହିଁ — ପରବର୍ତ୍ତୀ ଅର୍ଡର {shortDate} ରେ',
  'No order needed in the next {horizonDays} days':
    'ପରବର୍ତ୍ତୀ {horizonDays} ଦିନରେ କୌଣସି ଅର୍ଡର ଦରକାର ନାହିଁ',
  'FY {financialYear}': 'ଆର୍ଥିକ ବର୍ଷ {financialYear}',
  '{0} thing left today': 'ଆଜି {0} ଟି କାମ ବାକି',
  '{0} things left today': 'ଆଜି {0} ଟି କାମ ବାକି',
  ' — {0} late': ' — {0} ଡେରି',
  'Reminder — for your calibration subsidy claim ({en}) we are still waiting for {en2}.':
    'ମନେ ପକାଇଦେଉଛୁ — ଆପଣଙ୍କ କ୍ୟାଲିବ୍ରେସନ ସବସିଡି ଦାବି ({en}) ପାଇଁ ଆମେ ଏବେ ବି {en2} ଅପେକ୍ଷା କରିଛୁ ।',
  'For your calibration subsidy claim ({en}), we need {en2}.':
    'ଆପଣଙ୍କ କ୍ୟାଲିବ୍ରେସନ ସବସିଡି ଦାବି ({en}) ପାଇଁ ଆମକୁ {en2} ଦରକାର ।',
  '{en}\nDownload the PDF from eMaaptaul, then tap “Choose file” below and pick that PDF. A photo of the paper cannot be used.':
    "{en}\neMaaptaul ରୁ PDF ଡାଉନଲୋଡ୍ କରନ୍ତୁ, ତା'ପରେ ତଳେ “Choose file” ଦବାନ୍ତୁ ଏବଂ ସେହି PDF ବାଛନ୍ତୁ । କାଗଜର ଫଟୋ ବ୍ୟବହାର କରିହେବ ନାହିଁ ।",
  "We have submitted your calibration subsidy claim for {en} on IndianOil's portal: {nozzleCount} nozzles, {total}.{n4}":
    'ଆମେ IndianOil ର ପୋର୍ଟାଲରେ {en} ପାଇଁ ଆପଣଙ୍କ କ୍ୟାଲିବ୍ରେସନ ସବସିଡି ଦାବି ଦାଖଲ କରିଛୁ: {nozzleCount} ନଜଲ୍, {total} ।{n4}',
  'Dispenser {label}': 'ଡିସ୍ପେନ୍ସର {label}',
  'Tank {no}': 'ଟାଙ୍କ {no}',
  'Card machine {s}': 'କାର୍ଡ ମେସିନ୍ {s}',
  'We sent it on {en}': 'ଆମେ ଏହାକୁ {en} ରେ ପଠାଇଥିଲୁ',
  'Sent by you on {en}': 'ଆପଣ {en} ରେ ପଠାଇଥିଲେ',
  'Tap “Send photo” below.': 'ତଳେ “Send photo” ଦବାନ୍ତୁ ।',
  'Tap “Send photo” below, or choose a file.':
    'ତଳେ “Send photo” ଦବାନ୍ତୁ, କିମ୍ବା ଏକ ଫାଇଲ୍ ବାଛନ୍ତୁ ।',
  'Please send {what} again. {reason}': 'ଦୟାକରି {what} ପୁଣି ପଠାନ୍ତୁ । {reason}',
  'Waiting for the DSR of {label}.': '{label} ର DSR ପାଇଁ ଅପେକ୍ଷା କରୁଛୁ ।',
  'The DSR of {label} is being made again.': '{label} ର DSR ପୁଣି ତିଆରି ହେଉଛି ।',
  'The DSR of {label} is being checked.': '{label} ର DSR ଯାଞ୍ଚ ହେଉଛି ।',
  'The DSR of {label} has no figures yet.': '{label} ର DSR ରେ ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ହିସାବ ନାହିଁ ।',
  'All products within the limit on {label}.': '{label} ରେ ସମସ୍ତ ପ୍ରୋଡକ୍ଟ ଲିମିଟ୍ ଭିତରେ ଅଛି ।',
  'Register page of {label} received.': '{label} ର ରେଜିଷ୍ଟର ପୃଷ୍ଠା ପାଇଲୁ ।',
  'Waiting for the register page photo of {label}.':
    '{label} ର ରେଜିଷ୍ଟର ପୃଷ୍ଠାର ଫଟୋ ପାଇଁ ଅପେକ୍ଷା କରୁଛୁ ।',
  'Your {en} expiry date is not filled in yet.':
    'ଆପଣଙ୍କ {en} ର ମିଆଦ ତାରିଖ ଏପର୍ଯ୍ୟନ୍ତ ଭରାଯାଇ ନାହିଁ ।',
  'Your {en} expiry date could not be read.': 'ଆପଣଙ୍କ {en} ର ଶେଷ ତାରିଖ ପଢ଼ି ହେଲା ନାହିଁ ।',
  'Your {en} ran out on {expiresOn}. Renew it.':
    'ଆପଣଙ୍କ {en} {expiresOn} ରେ ଶେଷ ହୋଇଗଲା । ଏହାକୁ ନବୀକରଣ କରନ୍ତୁ ।',
  'Valid till {expiresOn}.': '{expiresOn} ପର୍ଯ୍ୟନ୍ତ ବୈଧ ।',
  'No mock drill has been filed yet.': 'ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ମକ୍ ଡ୍ରିଲ୍ ଦାଖଲ ହୋଇନାହିଁ ।',
  'The last mock drill is too old. A new one is due.':
    'ଶେଷ ମକ୍ ଡ୍ରିଲ୍ ବହୁତ ପୁରୁଣା ହୋଇଯାଇଛି । ନୂଆ ଗୋଟିଏ ଦେବାର ସମୟ ହୋଇଛି ।',
  'Mock drill filed on {istDateKey}.': 'ମକ୍ ଡ୍ରିଲ୍ {istDateKey} ରେ ଦାଖଲ ହୋଇଛି ।',
  'The safety declaration of {label} is not filed yet.':
    '{label} ର ସୁରକ୍ଷା ଘୋଷଣାପତ୍ର ଏପର୍ଯ୍ୟନ୍ତ ଦାଖଲ ହୋଇ ନାହିଁ ।',
  'Safety declaration of {label} filed.': '{label} ର ସୁରକ୍ଷା ଘୋଷଣାପତ୍ର ଦାଖଲ ହୋଇଛି ।',
  'The safety declaration of {label} did not go through. MDG is looking at it.':
    '{label} ର ସୁରକ୍ଷା ଘୋଷଣାପତ୍ର ଦାଖଲ ହୋଇପାରିଲା ନାହିଁ । MDG ଏହାକୁ ଯାଞ୍ଚ କରୁଛି ।',
  ' — IndianOil: "{reason}"': ' — IndianOil ର ଉତ୍ତର: "{reason}"',
  'Give your portal logins': 'ଆପଣଙ୍କ ପୋର୍ଟାଲ ଲଗଇନ୍‌ଗୁଡ଼ିକ ଦିଅନ୍ତୁ',
  "Got the photo. Several things are waiting — {items} — so we can't be sure which one it's for. Tap “Send photo” on our message for the one it's for. We'll look at it too.":
    'ଫଟୋ ପାଇଲୁ । ଅନେକ ଜିନିଷ ଅପେକ୍ଷା କରିଛି — {items} — ତେଣୁ ଏହା କେଉଁଟି ପାଇଁ ତାହା ଆମେ ନିଶ୍ଚିତ ହୋଇପାରୁନାହୁଁ । ଯେଉଁଟି ପାଇଁ ଏହା, ଆମ ମେସେଜ୍ ରେ ଥିବା “Send photo” ଦବାନ୍ତୁ । ଆମେ ମଧ୍ୟ ଏହାକୁ ଦେଖିବୁ ।',
  ' If you cannot find them, tap "Send the payment details again" in the app.':
    ' ଯଦି ଆପଣ ଏହାକୁ ଖୋଜି ପାଉ ନାହାଁନ୍ତି, ଆପ୍ ରେ "ପେମେଣ୍ଟ ବିବରଣୀ ପୁଣି ପଠାନ୍ତୁ" ଦବାନ୍ତୁ ।',
  'Your Kavach Shuruaat plan is paused because the payment did not come.':
    'ପେମେଣ୍ଟ ନ ଆସିବାରୁ ଆପଣଙ୍କ Kavach Shuruaat ପ୍ଲାନ୍ ସାମୟିକ ଭାବେ ବନ୍ଦ ଅଛି ।',
  'We are not waiting for washroom photos from this outlet right now.':
    'ଆମେ ଏବେ ଏହି ପେଟ୍ରୋଲ ପମ୍ପରୁ ୱାଶରୁମ୍ ଫଟୋ ପାଇଁ ଅପେକ୍ଷା କରୁନାହୁଁ ।',
  'this fuel is on a contract at your pump; we do not order contract fuels':
    'ଏହି ଇନ୍ଧନ ଆପଣଙ୍କ ପେଟ୍ରୋଲ ପମ୍ପରେ କଣ୍ଟ୍ରାକ୍ଟରେ ଅଛି; ଆମେ କଣ୍ଟ୍ରାକ୍ଟ ଇନ୍ଧନ ଅର୍ଡର କରୁ ନାହୁଁ',
  'Not fixed, so it was filed again': 'ଠିକ୍ ହୋଇନଥିଲା, ତେଣୁ ପୁଣି ଫାଇଲ୍ କରାଗଲା',
  'We have entered the acknowledgement for tanker {0} on your behalf. The vehicle condition is entered as {1}; we have not inspected the vehicle.':
    'ଆମେ ଆପଣଙ୍କ ତରଫରୁ ଟ୍ୟାଙ୍କର {0} ପାଇଁ ସ୍ୱୀକୃତି ଲେଖିଛୁ । ଗାଡ଼ିର ଅବସ୍ଥା {1} ବୋଲି ଲେଖାଯାଇଛି; ଆମେ ଗାଡ଼ି ଯାଞ୍ଚ କରିନାହୁଁ ।',
  'We have entered the acknowledgement for tanker {0} ({1} invoices) on your behalf. The vehicle condition is entered as {2}; we have not inspected the vehicle.':
    'ଆମେ ଆପଣଙ୍କ ତରଫରୁ ଟ୍ୟାଙ୍କର {0} ({1} ଇନଭଏସ୍) ପାଇଁ ସ୍ୱୀକୃତି ଲେଖିଛୁ । ଗାଡ଼ିର ଅବସ୍ଥା {2} ବୋଲି ଲେଖାଯାଇଛି; ଆମେ ଗାଡ଼ି ଯାଞ୍ଚ କରିନାହୁଁ ।',
  'We have entered the acknowledgement for tanker on your behalf. The vehicle condition is entered as {0}; we have not inspected the vehicle.':
    'ଆମେ ଆପଣଙ୍କ ତରଫରୁ ଟ୍ୟାଙ୍କର ପାଇଁ ସ୍ୱୀକୃତି ଲେଖିଛୁ । ଗାଡ଼ିର ଅବସ୍ଥା {0} ବୋଲି ଲେଖାଯାଇଛି; ଆମେ ଗାଡ଼ି ଯାଞ୍ଚ କରିନାହୁଁ ।',
  'We have entered the acknowledgement for tanker ({0} invoices) on your behalf. The vehicle condition is entered as {1}; we have not inspected the vehicle.':
    'ଆମେ ଆପଣଙ୍କ ତରଫରୁ ଟ୍ୟାଙ୍କର ({0} ଇନଭଏସ୍) ପାଇଁ ସ୍ୱୀକୃତି ଲେଖିଛୁ । ଗାଡ଼ିର ଅବସ୍ଥା {1} ବୋଲି ଲେଖାଯାଇଛି; ଆମେ ଗାଡ଼ି ଯାଞ୍ଚ କରିନାହୁଁ ।',
  '{no} is closed on the portal{status} — we did not cancel it ({what}){checked}':
    '{no} ପୋର୍ଟାଲରେ ବନ୍ଦ ହୋଇଯାଇଛି{status} — ଆମେ ଏହାକୁ ବାତିଲ୍ କରିନାହୁଁ ({what}){checked}',
  '{orderLabel} was closed on the portal — we did not cancel it.':
    '{orderLabel} ପୋର୍ଟାଲରେ ବନ୍ଦ ହୋଇଯାଇଛି — ଆମେ ଏହାକୁ ବାତିଲ୍ କରିନାହୁଁ ।',
  'Your payment may not be posted yet.': 'ଆପଣଙ୍କ ପେମେଣ୍ଟ ଏପର୍ଯ୍ୟନ୍ତ ହିସାବରେ ଯୋଡ଼ା ହୋଇ ନ ଥାଇପାରେ ।',
  'Payment may not be posted': 'ପେମେଣ୍ଟ ହିସାବରେ ଯୋଡ଼ା ହୋଇ ନ ଥାଇପାରେ',
  '{n} day': '{n} ଦିନ',
  '{n} days': '{n} ଦିନ',
  '{n} nozzle': '{n} ନଜଲ୍',
  '{n} nozzles': '{n} ନଜଲ୍',
  '{n} point': '{n} ପଏଣ୍ଟ',
  '{n} points': '{n} ପଏଣ୍ଟ',
  '{n} min': '{n} ମିନିଟ୍',
  '{n} s': '{n} ସେକେଣ୍ଡ',
  'morning {time}': 'ସକାଳ {time}',
  'afternoon {time}': 'ଅପରାହ୍ନ {time}',
  'evening {time}': 'ସନ୍ଧ୍ୟା {time}',
  'night {time}': 'ରାତି {time}',
  'for {fmtNozzles} ({each} each)': '{fmtNozzles} ପାଇଁ (ପ୍ରତ୍ୟେକ {each})',
  'Subsidy claim filed {fmtRs}, {fmtNozzles}': 'ସବସିଡି ଦାବି ଦାଖଲ ହୋଇଛି {fmtRs}, {fmtNozzles}',
  'Tank Hisaab': 'ଟାଙ୍କର ହିସାବ',
  'See tank hisaab': 'ଟାଙ୍କର ହିସାବ ଦେଖନ୍ତୁ',
  'The fuel adds up': 'ତେଲର ହିସାବ ଠିକ୍ ଅଛି',
  '{n} more than it should be': 'ହିସାବଠାରୁ {n} ଅଧିକ',
  'On this much sale, a loss of up to {n} is normal.': 'ଏତିକି ବିକ୍ରିରେ {n} ପର୍ଯ୍ୟନ୍ତ କମିବା ସାଧାରଣ କଥା।',
  'Was in the tank': 'ଟାଙ୍କରେ ଥିଲା',
  'Came by tanker': 'ଟ୍ୟାଙ୍କରରେ ଆସିଲା',
  'Sold from the nozzles': 'ନଜଲରୁ ବିକ୍ରି ହେଲା',
  'Should be left': 'ଏତିକି ବଳିବା କଥା',
  'Was left': 'ଏତିକି ବଳିଲା',
  'What is left in the tank matches the sum.': 'ଟାଙ୍କରେ ଯାହା ବଳିଛି ତାହା ହିସାବ ସହ ମିଳୁଛି।',
  'The tank has less fuel than it should.': 'ଟାଙ୍କରେ ହିସାବଠାରୁ କମ୍ ତେଲ ଅଛି।',
  'The tank has more fuel than it should.': 'ଟାଙ୍କରେ ହିସାବଠାରୁ ଅଧିକ ତେଲ ଅଛି।',
  'Net difference': 'ମୋଟ ଫରକ',
  'Within normal loss (up to {n})': 'ସାଧାରଣ କମ୍ ଭିତରେ ({n} ପର୍ଯ୍ୟନ୍ତ)',
  'Normal loss is up to {n}': '{n} ପର୍ଯ୍ୟନ୍ତ କମିବା ସାଧାରଣ କଥା',
  'This much extra is normal': 'ଏତିକି ଅଧିକ ରହିବା ସାଧାରଣ କଥା',
  'More than is normal': 'ସାଧାରଣଠାରୁ ଅଧିକ',
  'What was actually left?': 'ପ୍ରକୃତରେ କେତେ ବଳିଲା?',
  'Should be left (calculated)': 'ବଳିବା କଥା (ହିସାବରୁ)',
  'Actually left (dip)': 'ପ୍ରକୃତରେ ବଳିଲା (ଡିପ୍)',
  Difference: 'ଫରକ',
  'Your tanks': 'ଆପଣଙ୍କ ଟାଙ୍କ',
  'Adds up': 'ହିସାବ ଠିକ୍',
  Extra: 'ଅଧିକ',
  '{n} tankers': '{n}ଟି ଟ୍ୟାଙ୍କର',
  'Tankers and nozzles': 'ଟ୍ୟାଙ୍କର ଏବଂ ନଜଲ',
  'How Tank Hisaab works': 'ଟାଙ୍କର ହିସାବ କିପରି ହୁଏ',
  'From one low point of the tank to the next': 'ଟାଙ୍କରେ ତେଲ କମିବାଠାରୁ ପୁଣି କମିବା ପର୍ଯ୍ୟନ୍ତ',
  'Was in the tank + tanker invoices − nozzle sales': 'ଟାଙ୍କରେ ଥିଲା + ଟ୍ୟାଙ୍କର ଇନଭଏସ − ନଜଲ ବିକ୍ରି',
  'That is what should be left': 'ଏତିକି ତେଲ ବଳିବା କଥା',
  'We match it with the dip and show the difference': 'ଡିପ୍ ସହ ମିଳାଇ ଫରକ ଦେଖାଉ',
  'Fuel used to test the nozzles is not counted as sold.': 'ନଜଲ ପରୀକ୍ଷାର ତେଲ ବିକ୍ରିରେ ଗଣାଯାଇନାହିଁ।',
  'Why it matters': 'ଏହା କାହିଁକି ଜରୁରୀ',
  'A tanker that is 50 to 100 litres short is easy to miss on a full tank, and it adds up over time. We match everything from IRAS daily, so you don’t have to.':
    'ଟ୍ୟାଙ୍କର 50 ରୁ 100 ଲିଟର କମ୍ ଆସିଲେ ଭର୍ତ୍ତି ଟାଙ୍କରେ ଜଣାପଡ଼େ ନାହିଁ, ଆଉ ଏହି କମ୍ ଜମି ଚାଲେ। ଆମେ ପ୍ରତିଦିନ IRAS ରୁ ପୂରା ହିସାବ ମିଳାଉ, ଆପଣଙ୍କୁ କିଛି କରିବାକୁ ପଡ଼ିବ ନାହିଁ।',
  'Choose other dates': 'ଅନ୍ୟ ତାରିଖ ବାଛନ୍ତୁ',
  'Tank {tank}: its gauge is not giving a reading in IRAS, so its fuel cannot be matched.':
    'ଟାଙ୍କ {tank}: ଏହାର ଗେଜ IRAS ରେ ରିଡିଂ ଦେଉନାହିଁ, ତେଣୁ ତେଲର ହିସାବ ମିଳାଇ ହେଉନାହିଁ।',
  'Tank {tank}: a tanker invoice is not entered in IRAS. Please enter it there and ask again.':
    'ଟାଙ୍କ {tank}: ଗୋଟିଏ ଟ୍ୟାଙ୍କରର ଇନଭଏସ IRAS ରେ ଭରାଯାଇନାହିଁ। ସେଠାରେ ଭରି ପୁଣି ପଚାରନ୍ତୁ।',
  'Tank {tank}: its newest figures in IRAS do not agree with each other, so we have not sent them.':
    'ଟାଙ୍କ {tank}: IRAS ରେ ଏହାର ନୂଆ ହିସାବ ପରସ୍ପର ସହ ମିଳୁନାହିଁ, ତେଣୁ ଆମେ ପଠାଇନାହୁଁ।',
  'Tank {tank}: some of its latest sales may not have reached IRAS yet. Please ask again tomorrow.':
    'ଟାଙ୍କ {tank}: ଏହାର କିଛି ନୂଆ ବିକ୍ରି ହୁଏତ ଏପର୍ଯ୍ୟନ୍ତ IRAS ରେ ପହଞ୍ଚିନାହିଁ। କାଲି ପୁଣି ପଚାରନ୍ତୁ।',
  'Tank {tank}: no result yet. It comes once the tank goes below {litres} L, is filled, and goes below it again.':
    'ଟାଙ୍କ {tank}: ଏପର୍ଯ୍ୟନ୍ତ ହିସାବ ହୋଇନାହିଁ। ଟାଙ୍କ {litres} L ରୁ ତଳକୁ ଗଲେ, ଭରାଗଲେ ଓ ପୁଣି ତଳକୁ ଗଲେ ହେବ।',
  'This is the newest result, read from IRAS just now. A tank gets its next result when it runs low again.':
    'ଏହା ସବୁଠାରୁ ନୂଆ ହିସାବ, ଏବେ IRAS ଦେଖି କରାଯାଇଛି। ଟାଙ୍କରେ ତେଲ ପୁଣି କମିଲେ ପରବର୍ତ୍ତୀ ହିସାବ ହେବ।',
  'We checked IRAS just now. There is no result to send yet.':
    'ଆମେ ଏବେ IRAS ଦେଖିଲୁ। ପଠାଇବା ଭଳି ହିସାବ ଏପର୍ଯ୍ୟନ୍ତ ହୋଇନାହିଁ।',
  'IRAS does not show a tank {tank} at your pump. Please check the tank number.':
    'IRAS ରେ ଆପଣଙ୍କ ପମ୍ପରେ ଟାଙ୍କ {tank} ଦେଖାଯାଉନାହିଁ। ଟାଙ୍କ ନମ୍ବର ଥରେ ଦେଖି ନିଅନ୍ତୁ।',
  'IRAS is not opening properly right now, so we could not match your tanks. Please ask again in 10-15 minutes.':
    'IRAS ଏବେ ଠିକ୍ ଭାବେ ଖୋଲୁନାହିଁ, ତେଣୁ ଟାଙ୍କର ହିସାବ ମିଳାଇ ପାରିଲୁ ନାହିଁ। 10-15 ମିନିଟ ପରେ ପୁଣି ପଚାରନ୍ତୁ।',
  'IRAS did not accept your login, so we could not match your tanks. We will look into it and tell you here.':
    'IRAS ଆପଣଙ୍କ ଲଗଇନ ଗ୍ରହଣ କଲା ନାହିଁ, ତେଣୁ ଟାଙ୍କର ହିସାବ ମିଳାଇ ପାରିଲୁ ନାହିଁ। ଆମେ ଦେଖି ଏଠାରେ ଜଣାଇବୁ।',
  'We have already checked your tanks on IRAS many times today. Please ask again tomorrow.':
    'ଆଜି IRAS ରେ ଆପଣଙ୍କ ଟାଙ୍କ ବହୁତ ଥର ଦେଖାଯାଇଛି। କାଲି ପୁଣି ପଚାରନ୍ତୁ।',
  'We are still reading the past month of your pump from IRAS. Please ask again in an hour.':
    'ଆମେ ଏବେ ବି IRAS ରୁ ଆପଣଙ୍କ ପମ୍ପର ଗତ ମାସ ପଢ଼ୁଛୁ। ଏକ ଘଣ୍ଟା ପରେ ପୁଣି ପଚାରନ୍ତୁ।',
  'Tankers in between': 'ମଝିରେ ଆସିଥିବା ଟ୍ୟାଙ୍କର',
  'Sold from each nozzle': 'ପ୍ରତ୍ୟେକ ନଜଲର ବିକ୍ରି',
  'This fuel either came short in the tanker or was lost after that. Please take the dip before and after the next tanker is unloaded.':
    'ଏହି ତେଲ ହୁଏତ ଟ୍ୟାଙ୍କରରେ କମ୍ ଆସିଛି, ନହେଲେ ତା\'ପରେ କମିଛି। ପରବର୍ତ୍ତୀ ଟ୍ୟାଙ୍କର ଖାଲି ହେବା ପୂର୍ବରୁ ଏବଂ ପରେ ଦୟାକରି ଡିପ୍ ନିଅନ୍ତୁ।',
  'This happens when a nozzle gives less than its meter shows, or a tanker brought more. Please check the nozzles with the 5 litre measure.':
    'କୌଣସି ନଜଲ୍ ମିଟରଠାରୁ କମ୍ ତେଲ ଦେଉଥିଲେ, କିମ୍ବା ଟ୍ୟାଙ୍କରରେ ଅଧିକ ତେଲ ଆସିଥିଲେ ଏପରି ହୁଏ। ଦୟାକରି 5 ଲିଟର ମାପରେ ନଜଲ୍ ଯାଞ୍ଚ କରନ୍ତୁ।',
  'Tank {t}: the fuel adds up': 'ଟାଙ୍କ {t}: ହିସାବ ଠିକ୍ ଅଛି',
  'Tank {t}: {n} short': 'ଟାଙ୍କ {t}: {n} କମ୍',
  'Tank {t}: {n} extra': 'ଟାଙ୍କ {t}: {n} ଅଧିକ',
  'This is more than the normal loss. Please look at the report.':
    'ଏହା ସାଧାରଣ କମିବାଠାରୁ ଅଧିକ। ଦୟାକରି ରିପୋର୍ଟ ଦେଖନ୍ତୁ।',
  'Please get the nozzles checked. The report has the details.':
    'ଦୟାକରି ନଜଲ୍ ଯାଞ୍ଚ କରାନ୍ତୁ। ରିପୋର୍ଟରେ ସବୁ ବିବରଣୀ ଅଛି।',
  'We checked tank {tank} ({fuel}). {litres} L is missing. Please look at the report.':
    'ଟାଙ୍କ {tank} ({fuel}) ର ହିସାବ ମିଳାଇଛୁ। {litres} ଲିଟର ତେଲ କମ୍ ଅଛି। ଦୟାକରି ରିପୋର୍ଟ ଦେଖନ୍ତୁ।',
  'We checked tank {tank} ({fuel}). It has {litres} L more than it should. Please look at the report.':
    'ଟାଙ୍କ {tank} ({fuel}) ର ହିସାବ ମିଳାଇଛୁ। ହିସାବଠାରୁ {litres} ଲିଟର ତେଲ ଅଧିକ ଅଛି। ଦୟାକରି ରିପୋର୍ଟ ଦେଖନ୍ତୁ।',
  'We checked tank {tank} ({fuel}). The fuel adds up, nothing is short.':
    'ଟାଙ୍କ {tank} ({fuel}) ର ହିସାବ ମିଳାଇଛୁ। ତେଲ ପୂରା ଅଛି, କିଛି କମ୍ ନାହିଁ।',
  'Tank {n}': 'ଟାଙ୍କ {n}',
};
