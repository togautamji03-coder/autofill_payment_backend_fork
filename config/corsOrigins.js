// CORS allowlist. Add each real Chrome Extension ID below.
// Format: 'chrome-extension://YOUR_REAL_EXTENSION_ID'
// Replace the example values; do not leave placeholders as real origins.
const extensionOrigins = [
     'chrome-extension://bcdbapldibhhhpmobclnkajohljfamaf',
     'chrome-extension://mhmmkocfhhpbiollkidalblgbaigbhhi',
     'chrome-extension://cniecekdljiiheddfplpbobgcjnljmio',
     'chrome-extension://ghoingfphefgbndokhfoebhakdklhpcg',
     'chrome-extension://keikjeebmgnfcdjhidblkoghopbfkjmm',
     'chrome-extension://hggojcglehjbdmkejikmdecknimhifpe',
     'chrome-extension://pcgammhjhdfkcofkggmiicjpdgaddgdh',
     'chrome-extension://mladhlaeaapcahffehglpkbbnchffchb',
     'chrome-extension://dgpkljflhlakoagajkoppldfidlhifmg',
     'chrome-extension://nlmiljemmgdhfljbfikdmpkkbkagindk',
     'chrome-extension://hggojcglehjbdmkejikmdecknimhifpe',
     'chrome-extension://efgpeoakgfeihohljdeghppjicieldbg',
     
     'chrome-extension://gpacehanggodblkohadikpojdlkfmodk',
     'chrome-extension://fhdddmpfikcimnjnflenphenmenbijjl',
     'chrome-extension://amgedpghaiiijabeckjhnmjilndjlcdp',
    'chrome-extension://jbmloopjeidmogobaiplblmoohigfafl',
    'chrome-extension://fcchkhljgcmefihopiecfgknnhjnfogj',
    'chrome-extension://lhghfoiipdnmiocphdedmafdgbooipbn',
    'chrome-extension://kbdoffljfmfbgmlnplfljnjbloangbpc',
    'chrome-extension://pilkgjlhagjnimphinnaclailoogihlk',
    'chrome-extension://ibldaoocedohbpmhdgojibokhanfgelm',
  // 'chrome-extension://PASTE_EXTENSION_ID_18',
  // 'chrome-extension://PASTE_EXTENSION_ID_19',
  // 'chrome-extension://PASTE_EXTENSION_ID_20',
];

// Dashboard origin is needed for browser requests from the web dashboard.
const webOrigins = [
  'https://autofil.netlify.app',
];

module.exports = [...new Set([...webOrigins, ...extensionOrigins])];
