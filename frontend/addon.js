// // ============================================================
// //  AgriFresh ADDON.JS  — New Features (non-destructive)
// //  Features:
// //   1. Chat Widget (AI-powered farm/shopkeeper chat)
// //   2. Wishlist Modal Page
// //   3. Cancel Order with Reason (Flipkart-style options)
// //   4. Refund / Return Modal
// //   5. Language Switcher (actually applies translations)
// // ============================================================

// // ─────────────────────────────────────────────────────────────
// // 1. LANGUAGE SYSTEM — replaces broken setLanguage behaviour
// // ─────────────────────────────────────────────────────────────

// const TRANSLATIONS = {
//     en: {
//         marketplaceTitle: "AgriFresh Market - Premium Agricultural Products",
//         searchPlaceholder: "Search produce, organics...",
//         allProducts: "All Products",
//         vegetables: "Vegetables",
//         fruits: "Fruits",
//         exotics: "Exotics & Premium",
//         organic: "Organic",
//         hydroponic: "Hydroponic",
//         leafy: "Leafy Vegetables",
//         herbs: "Herbs",
//         cart: "Your Cart",
//         totalAmount: "Total Amount",
//         checkout: "Proceed to Checkout",
//         myOrders: "My Orders",
//         wishlist: "My Wishlist",
//         settings: "Settings",
//         logout: "Logout",
//         addToCart: "Add to Cart",
//         freshDeals: "🏷️ Daily Discount Offers",
//         chatTitle: "Chat with Farm / Shopkeeper",
//         chatPlaceholder: "Ask about product quality, price, delivery...",
//         cancelReasonTitle: "Why are you cancelling?",
//         refundTitle: "Request Refund / Return",
//     },
//     hi: {
//         marketplaceTitle: "एग्रीफ्रेश मार्केट - प्रीमियम कृषि उत्पाद",
//         searchPlaceholder: "उत्पाद, जैविक खोजें...",
//         allProducts: "सभी उत्पाद",
//         vegetables: "सब्ज़ियाँ",
//         fruits: "फल",
//         exotics: "विशेष और प्रीमियम",
//         organic: "जैविक",
//         hydroponic: "हाइड्रोपोनिक",
//         leafy: "पत्तेदार सब्ज़ियाँ",
//         herbs: "जड़ी-बूटियाँ",
//         cart: "आपकी टोकरी",
//         totalAmount: "कुल राशि",
//         checkout: "चेकआउट करें",
//         myOrders: "मेरे ऑर्डर",
//         wishlist: "मेरी इच्छा सूची",
//         settings: "सेटिंग्स",
//         logout: "लॉग आउट",
//         addToCart: "टोकरी में डालें",
//         freshDeals: "🏷️ दैनिक छूट ऑफर",
//         chatTitle: "खेत / दुकानदार से बात करें",
//         chatPlaceholder: "गुणवत्ता, कीमत, डिलीवरी के बारे में पूछें...",
//         cancelReasonTitle: "आप रद्द क्यों कर रहे हैं?",
//         refundTitle: "रिफंड / वापसी अनुरोध",
//     },
//     mr: {
//         marketplaceTitle: "एग्रीफ्रेश मार्केट - प्रीमियम कृषी उत्पादने",
//         searchPlaceholder: "उत्पादने, सेंद्रिय शोधा...",
//         allProducts: "सर्व उत्पादने",
//         vegetables: "भाज्या",
//         fruits: "फळे",
//         exotics: "विशेष व प्रीमियम",
//         organic: "सेंद्रिय",
//         hydroponic: "हायड्रोपोनिक",
//         leafy: "पालेभाज्या",
//         herbs: "औषधी वनस्पती",
//         cart: "तुमची टोपली",
//         totalAmount: "एकूण रक्कम",
//         checkout: "चेकआउट करा",
//         myOrders: "माझे ऑर्डर",
//         wishlist: "माझी इच्छा यादी",
//         settings: "सेटिंग्ज",
//         logout: "लॉग आउट",
//         addToCart: "टोपलीत टाका",
//         freshDeals: "🏷️ दैनंदिन सवलत ऑफर",
//         chatTitle: "शेतकरी / दुकानदाराशी बोला",
//         chatPlaceholder: "दर्जा, किंमत, डिलिव्हरीबद्दल विचारा...",
//         cancelReasonTitle: "तुम्ही रद्द का करत आहात?",
//         refundTitle: "परतावा / परत अनुरोध",
//     },
//     gu: {
//         marketplaceTitle: "એગ્રીફ્રેશ માર્કેટ - પ્રીમિયમ કૃષિ ઉત્પાદનો",
//         searchPlaceholder: "ઉત્પાદન, ઓર્ગેનિક શોધો...",
//         allProducts: "બધા ઉત્પાદનો",
//         vegetables: "શાકભાજી",
//         fruits: "ફળ",
//         exotics: "વિશેષ અને પ્રીમિયમ",
//         organic: "ઓર્ગેનિક",
//         hydroponic: "હાઇડ્રોપોનિક",
//         leafy: "પાનવાળી શાકભાજી",
//         herbs: "ઔષધિ",
//         cart: "તમારી ટોપલી",
//         totalAmount: "કુલ રકમ",
//         checkout: "ચેકઆઉટ કરો",
//         myOrders: "મારા ઓર્ડર",
//         wishlist: "મારી ઇચ્છા સૂચિ",
//         settings: "સેટિંગ્સ",
//         logout: "લૉગ આઉટ",
//         addToCart: "ટોપલીમાં ઉમેરો",
//         freshDeals: "🏷️ દૈનિક ડિસ્કાઉન્ટ ઓફર",
//         chatTitle: "ખેડૂત / દુકાનદાર સાથે વાત કરો",
//         chatPlaceholder: "ગુણવત્તા, ભાવ, ડિલિવરી વિશે પૂછો...",
//         cancelReasonTitle: "તમે રદ્દ કેમ કરો છો?",
//         refundTitle: "રિફંડ / પરત વિનંતી",
//     },
//     ta: {
//         marketplaceTitle: "அக்ரிஃப்ரெஷ் சந்தை - பிரீமியம் விவசாய பொருட்கள்",
//         searchPlaceholder: "தயாரிப்புகள், இயற்கை தேடுங்கள்...",
//         allProducts: "அனைத்து பொருட்கள்",
//         vegetables: "காய்கறிகள்",
//         fruits: "பழங்கள்",
//         exotics: "சிறப்பு மற்றும் பிரீமியம்",
//         organic: "இயற்கை",
//         hydroponic: "ஹைட்ரோபோனிக்",
//         leafy: "கீரை வகைகள்",
//         herbs: "மூலிகைகள்",
//         cart: "உங்கள் கூடை",
//         totalAmount: "மொத்த தொகை",
//         checkout: "செக்அவுட் செய்யுங்கள்",
//         myOrders: "என் ஆர்டர்கள்",
//         wishlist: "என் விருப்பப் பட்டியல்",
//         settings: "அமைப்புகள்",
//         logout: "வெளியேறு",
//         addToCart: "கூடையில் சேர்",
//         freshDeals: "🏷️ தினசரி தள்ளுபடி சலுகைகள்",
//         chatTitle: "விவசாயி / கடைக்காரருடன் பேசுங்கள்",
//         chatPlaceholder: "தரம், விலை, டெலிவரி பற்றி கேளுங்கள்...",
//         cancelReasonTitle: "நீங்கள் ஏன் ரத்து செய்கிறீர்கள்?",
//         refundTitle: "திரும்ப செலுத்துதல் / திரும்ப வாங்குதல் கோரிக்கை",
//     },
//     te: { allProducts: "అన్ని ఉత్పత్తులు", vegetables: "కూరగాయలు", fruits: "పండ్లు", cart: "మీ బుట్ట", myOrders: "నా ఆర్డర్లు", wishlist: "నా కోరిక జాబితా", settings: "సెట్టింగ్‌లు", logout: "లాగ్ అవుట్", chatTitle: "రైతు / దుకాణదారుతో మాట్లాడండి", cancelReasonTitle: "మీరు ఎందుకు రద్దు చేస్తున్నారు?", refundTitle: "రీఫండ్ / రిటర్న్ అభ్యర్థన" },
//     kn: { allProducts: "ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳು", vegetables: "ತರಕಾರಿಗಳು", fruits: "ಹಣ್ಣುಗಳು", cart: "ನಿಮ್ಮ ಬುಟ್ಟಿ", myOrders: "ನನ್ನ ಆದೇಶಗಳು", wishlist: "ನನ್ನ ಇಚ್ಛಾ ಪಟ್ಟಿ", settings: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು", logout: "ಲಾಗ್ ಔಟ್", chatTitle: "ರೈತ / ಅಂಗಡಿಯವರೊಂದಿಗೆ ಮಾತನಾಡಿ", cancelReasonTitle: "ನೀವು ರದ್ದು ಮಾಡಲು ಏಕೆ?", refundTitle: "ಮರುಪಾವತಿ / ವಾಪಸಾತಿ ವಿನಂತಿ" },
//     bn: { allProducts: "সমস্ত পণ্য", vegetables: "সবজি", fruits: "ফল", cart: "আপনার ঝুড়ি", myOrders: "আমার অর্ডার", wishlist: "আমার ইচ্ছা তালিকা", settings: "সেটিংস", logout: "লগ আউট", chatTitle: "কৃষক / দোকানদারের সাথে কথা বলুন", cancelReasonTitle: "আপনি কেন বাতিল করছেন?", refundTitle: "রিফান্ড / রিটার্ন অনুরোধ" },
// };

// let currentLanguage = 'en';

// // ── Reliable language patch ──────────────────────────────────
// // script.js declares  setLanguage(code, el)  as a plain function.
// // We must wait until the DOM + script.js are fully loaded, then
// // replace window.setLanguage so every lang-option click goes
// // through our version first.
// function _patchSetLanguage() {
//     // Keep a reference to the original (saves highlight + localStorage)
//     const _orig = window.setLanguage;
//     window.setLanguage = function(code, el) {
//         if (typeof _orig === 'function') _orig(code, el);
//         currentLanguage = code;
//         applyLanguage(code);
//     };

//     // Also re-wire every .lang-option element so that inline onclick
//     // attributes (which call the old reference) are replaced with
//     // a fresh addEventListener pointing at the new window.setLanguage.
//     document.querySelectorAll('.lang-option').forEach(function(el) {
//         // Extract code from the existing onclick string, e.g. setLanguage('hi', this)
//         const match = (el.getAttribute('onclick') || '').match(/setLanguage\('([^']+)'/);
//         if (!match) return;
//         const code = match[1];
//         el.removeAttribute('onclick');
//         el.addEventListener('click', function() {
//             window.setLanguage(code, el);
//         });
//     });
// }

// function applyLanguage(code) {
//     const t = TRANSLATIONS[code] || TRANSLATIONS['en'];

//     // Page title
//     if (t.marketplaceTitle) document.title = t.marketplaceTitle;

//     // Search bar
//     const searchBar = document.getElementById('searchBar');
//     if (searchBar && t.searchPlaceholder) searchBar.placeholder = t.searchPlaceholder;

//     // Category buttons
//     const catBtns = document.querySelectorAll('.category-btn');
//     const catMap = [t.allProducts, t.vegetables, t.fruits, t.exotics, t.organic, t.hydroponic, t.leafy, t.herbs];
//     catBtns.forEach((btn, i) => { if (catMap[i]) btn.textContent = catMap[i]; });

//     // Cart header
//     const cartHeader = document.querySelector('.cart-header h2');
//     if (cartHeader && t.cart) cartHeader.innerHTML = `<i class="ri-shopping-cart-full-line"></i> ${t.cart}`;

//     // Total amount label
//     const totalLabel = document.querySelector('.cart-summary span:first-child');
//     if (totalLabel && t.totalAmount) totalLabel.textContent = t.totalAmount;

//     // Checkout button
//     const checkoutBtn = document.querySelector('.checkout-btn');
//     if (checkoutBtn && t.checkout) checkoutBtn.innerHTML = `${t.checkout} <i class="ri-arrow-right-line"></i>`;

//     // Fresh deals section
//     const freshHeader = document.querySelector('.section-header h2');
//     if (freshHeader && t.freshDeals) freshHeader.textContent = t.freshDeals;

//     // Sidebar items
//     const sidebarItems = document.querySelectorAll('.sidebar-item span');
//     const sidebarMap = ['Marketplace', t.myOrders, t.cart, 'Account', 'Profile', t.settings, 'Dashboard', 'Manage'];
//     sidebarItems.forEach((span, i) => { if (sidebarMap[i]) span.textContent = sidebarMap[i]; });

//     // Chat widget title
//     const chatTitle = document.getElementById('addonChatTitle');
//     if (chatTitle && t.chatTitle) chatTitle.textContent = t.chatTitle;

//     const chatInput = document.getElementById('addonChatInput');
//     if (chatInput && t.chatPlaceholder) chatInput.placeholder = t.chatPlaceholder;

//     // Show toast only on manual selection (not on page load)
//     if (typeof showToast === 'function' && !applyLanguage._silent) showToast(`Language changed! 🌐`, 'success');
// }
// applyLanguage._silent = false;



// // ─────────────────────────────────────────────────────────────
// // 2. CANCEL ORDER WITH REASONS (Flipkart-style)
// // ─────────────────────────────────────────────────────────────

// const CANCEL_REASONS = [
//     { id: 'change_mind',   label: '🤔 Changed my mind' },
//     { id: 'wrong_item',    label: '📦 Ordered by mistake / wrong item' },
//     { id: 'better_price',  label: '💰 Found a better price elsewhere' },
//     { id: 'delay',         label: '⏰ Delivery is taking too long' },
//     { id: 'quality',       label: '🌿 Concerned about quality/freshness' },
//     { id: 'duplicate',     label: '📋 Duplicate order placed' },
//     { id: 'other',         label: '✏️ Other reason' },
// ];

// // Override cancelOrder from script.js
// window.cancelOrder = function(id) {
//     openCancelReasonModal(id);
// };

// function openCancelReasonModal(orderId) {
//     const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS['en'];

//     // Remove existing modal if any
//     const existing = document.getElementById('cancelReasonModal');
//     if (existing) existing.remove();

//     const modal = document.createElement('div');
//     modal.id = 'cancelReasonModal';
//     modal.className = 'modal active';
//     modal.innerHTML = `
//         <div class="modal-content" style="max-width:480px; padding:0; overflow:hidden; border-radius:var(--radius-lg);">
//             <button class="modal-close" onclick="closeCancelModal()"><i class="ri-close-line"></i></button>
//             <div style="background:linear-gradient(135deg,#b71c1c,#e53935); padding:22px 24px; color:white;">
//                 <div style="display:flex;align-items:center;gap:12px;">
//                     <div style="width:44px;height:44px;background:rgba(255,255,255,0.2);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.4rem;">
//                         <i class="ri-close-circle-line"></i>
//                     </div>
//                     <div>
//                         <h2 style="color:white;margin:0;font-size:1.1rem;">${t.cancelReasonTitle || 'Why are you cancelling?'}</h2>
//                         <p style="color:rgba(255,255,255,0.8);margin:3px 0 0;font-size:0.82rem;">Order #${orderId}</p>
//                     </div>
//                 </div>
//             </div>
//             <div style="padding:20px 24px;">
//                 <div style="display:flex;flex-direction:column;gap:10px;" id="cancelReasonsGrid">
//                     ${CANCEL_REASONS.map(r => `
//                         <label style="display:flex;align-items:center;gap:12px;padding:12px 14px;border:2px solid var(--border-color);border-radius:var(--radius-md);cursor:pointer;font-weight:500;font-size:0.9rem;transition:all 0.2s;"
//                             onmouseover="this.style.borderColor='var(--danger-color)';this.style.background='#fff5f5';"
//                             onmouseout="checkCancelRadioStyle()">
//                             <input type="radio" name="cancelReason" value="${r.id}" style="accent-color:#e53935;width:18px;height:18px;">
//                             ${r.label}
//                         </label>
//                     `).join('')}
//                 </div>
//                 <div id="cancelOtherBox" style="display:none;margin-top:12px;">
//                     <textarea id="cancelOtherText" placeholder="Please describe your reason..." style="width:100%;padding:10px;border:1.5px solid var(--border-color);border-radius:var(--radius-md);resize:none;height:80px;font-size:0.9rem;"></textarea>
//                 </div>
//             </div>
//             <div style="padding:0 24px 20px;display:flex;gap:10px;">
//                 <button onclick="closeCancelModal()" style="flex:1;padding:11px;border:1.5px solid var(--border-color);background:var(--background-color);color:var(--text-secondary);border-radius:var(--radius-md);font-weight:600;cursor:pointer;">
//                     Keep Order
//                 </button>
//                 <button onclick="confirmCancelOrder('${orderId}')" style="flex:2;padding:11px;background:#e53935;color:white;border:none;border-radius:var(--radius-md);font-weight:700;cursor:pointer;font-size:0.95rem;">
//                     <i class="ri-close-circle-line"></i> Confirm Cancellation
//                 </button>
//             </div>
//         </div>
//     `;

//     document.body.appendChild(modal);
//     document.getElementById('overlay').classList.add('active');

//     // Show textarea when "Other" is selected
//     document.querySelectorAll('input[name="cancelReason"]').forEach(radio => {
//         radio.addEventListener('change', function() {
//             document.getElementById('cancelOtherBox').style.display = this.value === 'other' ? 'block' : 'none';
//             checkCancelRadioStyle();
//         });
//     });
// }

// function checkCancelRadioStyle() {
//     document.querySelectorAll('#cancelReasonsGrid label').forEach(label => {
//         const radio = label.querySelector('input[type="radio"]');
//         if (radio && radio.checked) {
//             label.style.borderColor = '#e53935';
//             label.style.background = '#fff5f5';
//         } else {
//             label.style.borderColor = 'var(--border-color)';
//             label.style.background = '';
//         }
//     });
// }

// function closeCancelModal() {
//     const modal = document.getElementById('cancelReasonModal');
//     if (modal) modal.remove();
//     document.getElementById('overlay').classList.remove('active');
// }

// function confirmCancelOrder(orderId) {
//     const selected = document.querySelector('input[name="cancelReason"]:checked');
//     if (!selected) {
//         if (typeof showToast === 'function') showToast('Please select a cancellation reason', 'error');
//         return;
//     }

//     const reason = selected.value === 'other'
//         ? (document.getElementById('cancelOtherText').value || 'Other')
//         : CANCEL_REASONS.find(r => r.id === selected.value)?.label || selected.value;

//     // Apply to order
//     if (typeof currentUser !== 'undefined' && currentUser) {
//         const order = currentUser.orders.find(o => o.id === orderId);
//         if (order) {
//             order.status = 'Cancelled';
//             order.cancelReason = reason;
//             if (typeof saveAuth === 'function') saveAuth();
//             if (typeof openOrderHistory === 'function') openOrderHistory();
//             if (typeof showToast === 'function') showToast('Order cancelled: ' + reason.replace(/^[^ ]+ /, ''), 'info');
//         }
//     }

//     closeCancelModal();
// }


// // ─────────────────────────────────────────────────────────────
// // 3. REFUND / RETURN MODAL — enhanced UI
// // ─────────────────────────────────────────────────────────────

// const REFUND_REASONS = [
//     { id: 'damaged',   label: '💔 Item was damaged on arrival' },
//     { id: 'wrong',     label: '🔄 Wrong item delivered' },
//     { id: 'stale',     label: '🥀 Product was not fresh / stale' },
//     { id: 'missing',   label: '📦 Item was missing from order' },
//     { id: 'quality',   label: '⚠️ Quality was not as described' },
//     { id: 'other',     label: '✏️ Other reason' },
// ];

// // Override requestRefund from script.js
// window.requestRefund = function(id) {
//     openRefundModal(id, 'refund');
// };

// // Override requestReplacement from script.js
// window.requestReplacement = function(id) {
//     openRefundModal(id, 'replacement');
// };

// function openRefundModal(orderId, type) {
//     const isRefund = type === 'refund';
//     const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS['en'];

//     const existing = document.getElementById('refundReturnModal');
//     if (existing) existing.remove();

//     const modal = document.createElement('div');
//     modal.id = 'refundReturnModal';
//     modal.className = 'modal active';
//     modal.innerHTML = `
//         <div class="modal-content" style="max-width:500px;padding:0;overflow:hidden;border-radius:var(--radius-lg);">
//             <button class="modal-close" onclick="closeRefundModal()"><i class="ri-close-line"></i></button>
//             <div style="background:linear-gradient(135deg,${isRefund ? '#1565c0,#1e88e5' : '#2e7d32,#43a047'});padding:22px 24px;color:white;">
//                 <div style="display:flex;align-items:center;gap:12px;">
//                     <div style="width:44px;height:44px;background:rgba(255,255,255,0.2);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.4rem;">
//                         <i class="${isRefund ? 'ri-refund-2-line' : 'ri-repeat-line'}"></i>
//                     </div>
//                     <div>
//                         <h2 style="color:white;margin:0;font-size:1.1rem;">${isRefund ? 'Request Refund' : 'Request Replacement'}</h2>
//                         <p style="color:rgba(255,255,255,0.8);margin:3px 0 0;font-size:0.82rem;">Order #${orderId}</p>
//                     </div>
//                 </div>
//             </div>

//             <!-- Info Banner -->
//             <div style="background:${isRefund ? '#e3f2fd' : '#e8f5e9'};padding:12px 20px;border-bottom:1px solid var(--border-color);display:flex;gap:10px;align-items:center;">
//                 <i class="ri-information-line" style="font-size:1.2rem;color:${isRefund ? '#1565c0' : '#2e7d32'};flex-shrink:0;"></i>
//                 <span style="font-size:0.82rem;color:var(--text-primary);">
//                     ${isRefund
//                         ? 'Refunds are processed within <strong>3–5 business days</strong> to your original payment method.'
//                         : 'Replacement will be dispatched within <strong>24–48 hours</strong> after approval.'}
//                 </span>
//             </div>

//             <div style="padding:20px 24px;">
//                 <div style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-secondary);margin-bottom:12px;">
//                     Select Reason
//                 </div>
//                 <div style="display:flex;flex-direction:column;gap:8px;" id="refundReasonsGrid">
//                     ${REFUND_REASONS.map(r => `
//                         <label style="display:flex;align-items:center;gap:12px;padding:11px 14px;border:2px solid var(--border-color);border-radius:var(--radius-md);cursor:pointer;font-weight:500;font-size:0.88rem;transition:all 0.2s;"
//                             onmouseover="this.style.borderColor='${isRefund ? '#1565c0' : '#2e7d32'}'"
//                             onmouseout="checkRefundRadioStyle('${isRefund ? '#1565c0' : '#2e7d32'}')">
//                             <input type="radio" name="refundReason" value="${r.id}" style="accent-color:${isRefund ? '#1565c0' : '#2e7d32'};width:18px;height:18px;">
//                             ${r.label}
//                         </label>
//                     `).join('')}
//                 </div>

//                 <div id="refundOtherBox" style="display:none;margin-top:12px;">
//                     <textarea id="refundOtherText" placeholder="Please describe the issue in detail..." style="width:100%;padding:10px;border:1.5px solid var(--border-color);border-radius:var(--radius-md);resize:none;height:80px;font-size:0.9rem;"></textarea>
//                 </div>

//                 ${isRefund ? `
//                 <div style="margin-top:16px;">
//                     <div style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--text-secondary);margin-bottom:10px;">Refund To</div>
//                     <select style="width:100%;padding:10px;border-radius:var(--radius-md);border:1.5px solid var(--border-color);font-size:0.9rem;" id="refundMethod">
//                         <option value="original">Original Payment Method</option>
//                         <option value="wallet">AgriFresh Wallet (Instant)</option>
//                         <option value="upi">UPI ID</option>
//                         <option value="bank">Bank Account</option>
//                     </select>
//                 </div>` : ''}
//             </div>

//             <div style="padding:0 24px 20px;display:flex;gap:10px;">
//                 <button onclick="closeRefundModal()" style="flex:1;padding:11px;border:1.5px solid var(--border-color);background:var(--background-color);color:var(--text-secondary);border-radius:var(--radius-md);font-weight:600;cursor:pointer;">
//                     Cancel
//                 </button>
//                 <button onclick="confirmRefundRequest('${orderId}','${type}')" style="flex:2;padding:11px;background:${isRefund ? '#1565c0' : '#2e7d32'};color:white;border:none;border-radius:var(--radius-md);font-weight:700;cursor:pointer;font-size:0.95rem;">
//                     <i class="${isRefund ? 'ri-refund-2-line' : 'ri-repeat-line'}"></i> Submit Request
//                 </button>
//             </div>
//         </div>
//     `;

//     document.body.appendChild(modal);
//     document.getElementById('overlay').classList.add('active');

//     document.querySelectorAll('input[name="refundReason"]').forEach(radio => {
//         radio.addEventListener('change', function() {
//             document.getElementById('refundOtherBox').style.display = this.value === 'other' ? 'block' : 'none';
//             checkRefundRadioStyle(type === 'refund' ? '#1565c0' : '#2e7d32');
//         });
//     });
// }

// function checkRefundRadioStyle(color) {
//     document.querySelectorAll('#refundReasonsGrid label').forEach(label => {
//         const radio = label.querySelector('input[type="radio"]');
//         if (radio && radio.checked) {
//             label.style.borderColor = color;
//             label.style.background = color === '#1565c0' ? '#e3f2fd' : '#e8f5e9';
//         } else {
//             label.style.borderColor = 'var(--border-color)';
//             label.style.background = '';
//         }
//     });
// }

// function closeRefundModal() {
//     const modal = document.getElementById('refundReturnModal');
//     if (modal) modal.remove();
//     document.getElementById('overlay').classList.remove('active');
// }

// function confirmRefundRequest(orderId, type) {
//     const selected = document.querySelector('input[name="refundReason"]:checked');
//     if (!selected) {
//         if (typeof showToast === 'function') showToast('Please select a reason', 'error');
//         return;
//     }

//     const reason = selected.value === 'other'
//         ? (document.getElementById('refundOtherText').value || 'Other')
//         : REFUND_REASONS.find(r => r.id === selected.value)?.label || selected.value;

//     if (typeof currentUser !== 'undefined' && currentUser) {
//         const order = currentUser.orders.find(o => o.id === orderId);
//         if (order) {
//             order.status = type === 'refund' ? 'Refund Requested' : 'Replacement Requested';
//             order.refundReason = reason;
//             if (type === 'refund') {
//                 const method = document.getElementById('refundMethod');
//                 order.refundMethod = method ? method.value : 'original';
//             }
//             if (typeof saveAuth === 'function') saveAuth();
//             if (typeof openOrderHistory === 'function') openOrderHistory();
//         }
//     }

//     closeRefundModal();
//     if (typeof showToast === 'function') {
//         showToast(
//             type === 'refund'
//                 ? '✅ Refund requested! Processing in 3–5 business days.'
//                 : '✅ Replacement requested! Will be dispatched in 24–48 hrs.',
//             'success'
//         );
//     }
// }


// // ─────────────────────────────────────────────────────────────
// // 4. WISHLIST MODAL PAGE
// // ─────────────────────────────────────────────────────────────

// function openWishlistModal() {
//     const existing = document.getElementById('wishlistModal');
//     if (existing) existing.remove();

//     const wishlisted = (typeof products !== 'undefined' && typeof wishlist !== 'undefined')
//         ? products.filter(p => wishlist.includes(p.id))
//         : [];

//     const modal = document.createElement('div');
//     modal.id = 'wishlistModal';
//     modal.className = 'modal active';
//     modal.innerHTML = `
//         <div class="modal-content" style="max-width:min(95vw,750px);padding:0;overflow:hidden;border-radius:var(--radius-lg);max-height:95vh;display:flex;flex-direction:column;">
//             <button class="modal-close" onclick="closeWishlistModal()"><i class="ri-close-line"></i></button>

//             <div style="background:linear-gradient(135deg,#880e4f,#ad1457);padding:22px 24px;color:white;flex-shrink:0;">
//                 <div style="display:flex;align-items:center;gap:12px;">
//                     <div style="width:46px;height:46px;background:rgba(255,255,255,0.2);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.5rem;">
//                         <i class="ri-heart-fill"></i>
//                     </div>
//                     <div>
//                         <h2 style="color:white;margin:0;font-size:1.2rem;">My Wishlist</h2>
//                         <p style="color:rgba(255,255,255,0.8);margin:3px 0 0;font-size:0.82rem;">${wishlisted.length} item${wishlisted.length !== 1 ? 's' : ''} saved</p>
//                     </div>
//                 </div>
//             </div>

//             <div style="padding:16px 24px 24px;overflow-y:auto;flex:1;" id="wishlistItemsContainer">
//                 ${wishlisted.length === 0 ? `
//                     <div style="text-align:center;padding:50px 20px;">
//                         <i class="ri-heart-line" style="font-size:4rem;color:var(--border-color);display:block;margin-bottom:16px;"></i>
//                         <h3 style="color:var(--text-primary);">Your wishlist is empty</h3>
//                         <p style="color:var(--text-secondary);font-size:0.9rem;">Tap the ❤️ on any product to save it here.</p>
//                     </div>
//                 ` : wishlisted.map(p => {
//                     const discountedPrice = p.discountPercent > 0 ? Math.round(p.price / (1 - p.discountPercent / 100)) : null;
//                     return `
//                     <div class="order-card" style="display:flex;gap:14px;padding:14px 16px;align-items:center;margin-bottom:12px;" id="wl-${p.id}">
//                         <img src="${p.img}" alt="${p.name}"
//                             style="width:80px;height:80px;border-radius:var(--radius-md);object-fit:cover;flex-shrink:0;"
//                             onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=200&q=60'">
//                         <div style="flex:1;min-width:0;">
//                             <div style="font-weight:700;font-size:0.95rem;color:var(--text-primary);margin-bottom:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p.name}</div>
//                             <div style="font-size:0.78rem;color:var(--text-secondary);margin-bottom:6px;"><i class="ri-store-2-line"></i> ${p.farmerName} · ${p.location}</div>
//                             <div style="display:flex;align-items:center;gap:8px;">
//                                 <span style="font-size:1.05rem;font-weight:700;color:var(--primary-dark);">₹${p.price}</span>
//                                 ${discountedPrice ? `<span style="font-size:0.8rem;color:var(--text-secondary);text-decoration:line-through;">₹${discountedPrice}</span>` : ''}
//                                 ${p.discountPercent > 0 ? `<span style="font-size:0.75rem;background:#dcfce7;color:#166534;padding:2px 6px;border-radius:4px;font-weight:700;">${p.discountPercent}% OFF</span>` : ''}
//                             </div>
//                         </div>
//                         <div style="display:flex;flex-direction:column;gap:8px;flex-shrink:0;">
//                             <button onclick="addToCartFromWishlist(${p.id})" style="padding:8px 14px;background:var(--primary-color);color:white;border:none;border-radius:var(--radius-sm);font-size:0.82rem;font-weight:600;cursor:pointer;white-space:nowrap;">
//                                 <i class="ri-shopping-cart-2-line"></i> Add
//                             </button>
//                             <button onclick="removeFromWishlistModal(${p.id})" style="padding:7px 14px;border:1.5px solid #ffcdd2;background:#fff5f5;color:#e53935;border-radius:var(--radius-sm);font-size:0.82rem;font-weight:600;cursor:pointer;">
//                                 <i class="ri-heart-line"></i> Remove
//                             </button>
//                         </div>
//                     </div>`;
//                 }).join('')}
//             </div>

//             ${wishlisted.length > 0 ? `
//             <div style="padding:14px 24px;border-top:1px solid var(--border-color);display:flex;gap:10px;flex-shrink:0;">
//                 <button onclick="addAllWishlistToCart()" style="flex:1;padding:12px;background:var(--primary-color);color:white;border:none;border-radius:var(--radius-md);font-weight:700;cursor:pointer;">
//                     <i class="ri-shopping-cart-2-line"></i> Add All to Cart
//                 </button>
//                 <button onclick="clearWishlist()" style="padding:12px 16px;border:1.5px solid var(--danger-color);background:#fff5f5;color:var(--danger-color);border-radius:var(--radius-md);font-weight:700;cursor:pointer;">
//                     <i class="ri-delete-bin-line"></i> Clear All
//                 </button>
//             </div>` : ''}
//         </div>
//     `;

//     document.body.appendChild(modal);
//     document.getElementById('overlay').classList.add('active');
// }

// function closeWishlistModal() {
//     const modal = document.getElementById('wishlistModal');
//     if (modal) modal.remove();
//     document.getElementById('overlay').classList.remove('active');
// }

// function addToCartFromWishlist(id) {
//     if (typeof addToCart === 'function') addToCart(id);
// }

// function removeFromWishlistModal(id) {
//     const idx = wishlist.indexOf(id);
//     if (idx > -1) {
//         wishlist.splice(idx, 1);
//         localStorage.setItem('agri_wishlist', JSON.stringify(wishlist));
//     }
//     // Remove card from modal
//     const card = document.getElementById('wl-' + id);
//     if (card) {
//         card.style.opacity = '0';
//         card.style.transform = 'translateX(20px)';
//         card.style.transition = 'all 0.3s ease';
//         setTimeout(() => { card.remove(); refreshWishlistCount(); }, 300);
//     }
//     if (typeof showToast === 'function') showToast('Removed from wishlist', 'info');
// }

// function refreshWishlistCount() {
//     const count = wishlist.length;
//     const header = document.querySelector('#wishlistModal p');
//     if (header) header.textContent = `${count} item${count !== 1 ? 's' : ''} saved`;
//     const badge = document.getElementById('addonWishlistBadge');
//     if (badge) badge.textContent = count > 0 ? count : '';
// }

// function addAllWishlistToCart() {
//     if (typeof wishlist === 'undefined' || typeof addToCart !== 'function') return;
//     wishlist.forEach(id => addToCart(id));
//     closeWishlistModal();
//     if (typeof showToast === 'function') showToast(`All wishlist items added to cart!`, 'success');
// }

// function clearWishlist() {
//     if (typeof wishlist !== 'undefined') {
//         wishlist.length = 0;
//         localStorage.setItem('agri_wishlist', JSON.stringify([]));
//     }
//     closeWishlistModal();
//     if (typeof showToast === 'function') showToast('Wishlist cleared', 'info');
// }


// // ─────────────────────────────────────────────────────────────
// // 5. CHAT WIDGET — AI-powered farm/shopkeeper chat
// // ─────────────────────────────────────────────────────────────

// let chatOpen = false;
// let chatHistory = [];
// let currentChatProduct = null;

// const CHAT_SYSTEM_PROMPT = `You are a friendly and knowledgeable AgriFresh farm assistant and shopkeeper helper. 
// You help customers with:
// - Product quality, freshness, and organic certifications
// - Pricing, discounts, and bulk deals
// - Delivery options, timelines, and availability
// - Farming practices and how produce is grown
// - Comparing products and making recommendations
// - Return/refund policies

// You represent AgriFresh Market, which connects farmers directly with buyers in India.
// Keep responses concise (2-4 sentences), warm, and practical. Use ₹ for prices. 
// If a specific product context is provided, use it to give personalised answers.
// Respond in the same language as the user if possible.`;

// function injectChatWidget() {
//     if (document.getElementById('addonChatWidget')) return;

//     const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS['en'];

//     const widget = document.createElement('div');
//     widget.id = 'addonChatWidget';
//     widget.innerHTML = `
//         <!-- Floating Bubble -->
//         <button id="addonChatBubble" onclick="toggleChat()" title="Chat with Farm / Shopkeeper"
//             style="position:fixed;bottom:24px;right:24px;z-index:2000;width:60px;height:60px;border-radius:50%;background:linear-gradient(135deg,#2e7d32,#43a047);border:none;color:white;font-size:1.6rem;cursor:pointer;box-shadow:0 4px 20px rgba(46,125,50,0.4);display:flex;align-items:center;justify-content:center;transition:all 0.3s ease;">
//             <i class="ri-customer-service-2-line"></i>
//             <span id="addonChatBadge" style="position:absolute;top:-2px;right:-2px;background:#e53935;color:white;font-size:0.65rem;font-weight:700;padding:2px 5px;border-radius:10px;display:none;"></span>
//         </button>

//         <!-- Chat Panel -->
//         <div id="addonChatPanel" style="display:none;position:fixed;bottom:95px;right:20px;z-index:1999;width:min(370px,95vw);background:var(--surface-color);border-radius:20px;box-shadow:0 8px 40px rgba(0,0,0,0.18);overflow:hidden;flex-direction:column;border:1px solid var(--border-color);">

//             <!-- Header -->
//             <div style="background:linear-gradient(135deg,#1b5e20,#2e7d32);padding:16px 18px;display:flex;align-items:center;gap:12px;">
//                 <div style="width:42px;height:42px;background:rgba(255,255,255,0.2);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.3rem;flex-shrink:0;">
//                     🌾
//                 </div>
//                 <div style="flex:1;">
//                     <div id="addonChatTitle" style="color:white;font-weight:700;font-size:0.95rem;">${t.chatTitle || 'Chat with Farm / Shopkeeper'}</div>
//                     <div style="color:rgba(255,255,255,0.75);font-size:0.75rem;display:flex;align-items:center;gap:5px;">
//                         <span style="width:7px;height:7px;background:#69f0ae;border-radius:50%;display:inline-block;"></span>
//                         Online · Typically replies instantly
//                     </div>
//                 </div>
//                 <button onclick="toggleChat()" style="background:rgba(255,255,255,0.15);border:none;color:white;width:30px;height:30px;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:1rem;">
//                     <i class="ri-close-line"></i>
//                 </button>
//             </div>

//             <!-- Product Context Bar -->
//             <div id="addonChatContextBar" style="display:none;background:#f0faf0;border-bottom:1px solid var(--border-color);padding:8px 14px;font-size:0.8rem;color:var(--primary-dark);display:flex;align-items:center;gap:8px;">
//                 <i class="ri-leaf-line"></i>
//                 <span id="addonChatContextText">Asking about: <strong>General</strong></span>
//                 <button onclick="clearChatContext()" style="margin-left:auto;background:none;border:none;cursor:pointer;color:var(--text-secondary);font-size:0.75rem;">✕ Clear</button>
//             </div>

//             <!-- Quick Prompts -->
//             <div id="addonQuickPrompts" style="padding:10px 12px;border-bottom:1px solid var(--border-color);display:flex;gap:6px;flex-wrap:wrap;background:var(--background-color);">
//                 <button onclick="sendQuickPrompt('Is this product fresh today?')" class="addon-quick-btn">🌿 Freshness?</button>
//                 <button onclick="sendQuickPrompt('Do you offer bulk discounts?')" class="addon-quick-btn">💰 Bulk deal?</button>
//                 <button onclick="sendQuickPrompt('What is the expected delivery time?')" class="addon-quick-btn">🚚 Delivery?</button>
//                 <button onclick="sendQuickPrompt('Is this organically grown?')" class="addon-quick-btn">🌱 Organic?</button>
//                 <button onclick="sendQuickPrompt('What is your return policy?')" class="addon-quick-btn">↩️ Returns?</button>
//             </div>

//             <!-- Messages -->
//             <div id="addonChatMessages" style="padding:14px;overflow-y:auto;max-height:300px;display:flex;flex-direction:column;gap:10px;background:var(--background-color);">
//                 <div class="addon-bot-msg" style="background:var(--surface-color);border:1px solid var(--border-color);padding:10px 13px;border-radius:14px 14px 14px 4px;font-size:0.87rem;line-height:1.5;color:var(--text-primary);max-width:88%;align-self:flex-start;">
//                     👋 Hello! I'm your AgriFresh assistant. Ask me anything about our products, quality, pricing, or delivery. I'm here to help! 🌾
//                 </div>
//             </div>

//             <!-- Input -->
//             <div style="padding:12px 14px;border-top:1px solid var(--border-color);display:flex;gap:8px;align-items:flex-end;background:var(--surface-color);">
//                 <textarea id="addonChatInput" placeholder="${t.chatPlaceholder || 'Ask about quality, price, delivery...'}"
//                     style="flex:1;border:1.5px solid var(--border-color);border-radius:12px;padding:9px 12px;font-size:0.87rem;resize:none;height:40px;max-height:100px;line-height:1.4;background:var(--background-color);color:var(--text-primary);font-family:inherit;transition:border 0.2s;"
//                     onkeydown="handleChatKeydown(event)"
//                     oninput="this.style.height='40px';this.style.height=Math.min(this.scrollHeight,100)+'px';this.style.borderColor='var(--primary-color)';"
//                     onblur="this.style.borderColor='var(--border-color)';"></textarea>
//                 <button onclick="sendChatMessage()" id="addonSendBtn"
//                     style="width:40px;height:40px;background:var(--primary-color);border:none;border-radius:50%;color:white;font-size:1.1rem;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:background 0.2s;"
//                     onmouseover="this.style.background='var(--primary-dark)'" onmouseout="this.style.background='var(--primary-color)'">
//                     <i class="ri-send-plane-fill"></i>
//                 </button>
//             </div>
//         </div>
//     `;

//     document.body.appendChild(widget);

//     // Inject quick button styles
//     const style = document.createElement('style');
//     style.textContent = `
//         .addon-quick-btn {
//             padding: 5px 10px;
//             font-size: 0.75rem;
//             background: var(--surface-color);
//             border: 1px solid var(--border-color);
//             border-radius: 20px;
//             cursor: pointer;
//             color: var(--text-primary);
//             font-weight: 500;
//             white-space: nowrap;
//             transition: all 0.2s;
//         }
//         .addon-quick-btn:hover {
//             background: #f0faf0;
//             border-color: var(--primary-color);
//             color: var(--primary-color);
//         }
//         .addon-user-msg {
//             background: var(--primary-color);
//             color: white;
//             padding: 10px 13px;
//             border-radius: 14px 14px 4px 14px;
//             font-size: 0.87rem;
//             line-height: 1.5;
//             max-width: 88%;
//             align-self: flex-end;
//             word-break: break-word;
//         }
//         .addon-bot-msg {
//             background: var(--surface-color);
//             border: 1px solid var(--border-color);
//             padding: 10px 13px;
//             border-radius: 14px 14px 14px 4px;
//             font-size: 0.87rem;
//             line-height: 1.5;
//             color: var(--text-primary);
//             max-width: 88%;
//             align-self: flex-start;
//             word-break: break-word;
//         }
//         .addon-typing {
//             display: flex;
//             gap: 4px;
//             align-items: center;
//             padding: 10px 14px;
//         }
//         .addon-typing span {
//             width: 7px; height: 7px;
//             background: var(--text-secondary);
//             border-radius: 50%;
//             animation: addonBounce 1.2s infinite;
//         }
//         .addon-typing span:nth-child(2) { animation-delay: 0.2s; }
//         .addon-typing span:nth-child(3) { animation-delay: 0.4s; }
//         @keyframes addonBounce {
//             0%, 80%, 100% { transform: translateY(0); opacity:0.4; }
//             40% { transform: translateY(-8px); opacity:1; }
//         }
//         #addonChatPanel { display: none; flex-direction: column; }
//         #addonChatPanel.open { display: flex !important; }
//     `;
//     document.head.appendChild(style);
// }

// function toggleChat() {
//     const panel = document.getElementById('addonChatPanel');
//     if (!panel) return;
//     chatOpen = !chatOpen;
//     if (chatOpen) {
//         panel.classList.add('open');
//         const badge = document.getElementById('addonChatBadge');
//         if (badge) badge.style.display = 'none';
//         setTimeout(() => {
//             const input = document.getElementById('addonChatInput');
//             if (input) input.focus();
//         }, 100);
//     } else {
//         panel.classList.remove('open');
//     }
// }

// function handleChatKeydown(e) {
//     if (e.key === 'Enter' && !e.shiftKey) {
//         e.preventDefault();
//         sendChatMessage();
//     }
// }

// function sendQuickPrompt(text) {
//     const input = document.getElementById('addonChatInput');
//     if (input) input.value = text;
//     sendChatMessage();
//     // Hide quick prompts after use
//     const qp = document.getElementById('addonQuickPrompts');
//     if (qp) qp.style.display = 'none';
// }

// async function sendChatMessage() {
//     const input = document.getElementById('addonChatInput');
//     const messagesEl = document.getElementById('addonChatMessages');
//     if (!input || !messagesEl) return;

//     const userText = input.value.trim();
//     if (!userText) return;

//     input.value = '';
//     input.style.height = '40px';

//     // Add user message
//     const userDiv = document.createElement('div');
//     userDiv.className = 'addon-user-msg';
//     userDiv.textContent = userText;
//     messagesEl.appendChild(userDiv);
//     messagesEl.scrollTop = messagesEl.scrollHeight;

//     // Add typing indicator
//     const typingDiv = document.createElement('div');
//     typingDiv.className = 'addon-bot-msg addon-typing';
//     typingDiv.innerHTML = '<span></span><span></span><span></span>';
//     messagesEl.appendChild(typingDiv);
//     messagesEl.scrollTop = messagesEl.scrollHeight;

//     // Build context
//     let productContext = '';
//     if (currentChatProduct) {
//         productContext = `\n\nCurrent product context: ${currentChatProduct.name} by ${currentChatProduct.farmerName} from ${currentChatProduct.location}. Price: ₹${currentChatProduct.price} per ${currentChatProduct.unit}. ${currentChatProduct.isOrganic ? 'Organic certified.' : ''} Rating: ${currentChatProduct.rating}/5.`;
//     }

//     // Push to history
//     chatHistory.push({ role: 'user', content: userText });
//     if (chatHistory.length > 20) chatHistory = chatHistory.slice(-20);

//     try {
//         const response = await fetch('https://api.anthropic.com/v1/messages', {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({
//                 model: 'claude-sonnet-4-20250514',
//                 max_tokens: 300,
//                 system: CHAT_SYSTEM_PROMPT + productContext,
//                 messages: chatHistory,
//             })
//         });

//         const data = await response.json();
//         const botText = data.content?.[0]?.text || "I'm having trouble connecting right now. Please try again shortly!";

//         chatHistory.push({ role: 'assistant', content: botText });

//         typingDiv.remove();

//         const botDiv = document.createElement('div');
//         botDiv.className = 'addon-bot-msg';
//         botDiv.innerHTML = botText.replace(/\n/g, '<br>');
//         messagesEl.appendChild(botDiv);
//         messagesEl.scrollTop = messagesEl.scrollHeight;

//     } catch (err) {
//         typingDiv.remove();
//         const errDiv = document.createElement('div');
//         errDiv.className = 'addon-bot-msg';
//         errDiv.textContent = '⚠️ Could not reach assistant. Please check your connection.';
//         messagesEl.appendChild(errDiv);
//         messagesEl.scrollTop = messagesEl.scrollHeight;
//     }
// }

// function setChatProductContext(product) {
//     currentChatProduct = product;
//     const bar = document.getElementById('addonChatContextBar');
//     const text = document.getElementById('addonChatContextText');
//     if (bar && text) {
//         text.innerHTML = `Asking about: <strong>${product.name}</strong>`;
//         bar.style.display = 'flex';
//     }
// }

// function clearChatContext() {
//     currentChatProduct = null;
//     const bar = document.getElementById('addonChatContextBar');
//     if (bar) bar.style.display = 'none';
// }


// // ─────────────────────────────────────────────────────────────
// // 6. INJECT WISHLIST BUTTON INTO NAV + SIDEBAR
// // ─────────────────────────────────────────────────────────────

// function injectWishlistNav() {
//     // Add to navbar nav-actions (before cart btn)
//     const cartBtn = document.querySelector('.nav-actions .cart-btn');
//     if (cartBtn && !document.getElementById('addonWishlistNavBtn')) {
//         const btn = document.createElement('button');
//         btn.id = 'addonWishlistNavBtn';
//         btn.className = 'btn-icon';
//         btn.title = 'My Wishlist';
//         btn.onclick = openWishlistModal;
//         btn.innerHTML = `
//             <i class="ri-heart-3-line"></i>
//             <span id="addonWishlistBadge" style="position:absolute;top:-4px;right:-4px;background:#e53935;color:white;font-size:0.65rem;font-weight:700;padding:2px 5px;border-radius:10px;min-width:18px;text-align:center;display:none;"></span>
//         `;
//         btn.style.position = 'relative';
//         cartBtn.parentElement.insertBefore(btn, cartBtn);
//     }

//     // Add to sidebar nav
//     const sidebarNav = document.querySelector('.sidebar-nav');
//     const cartSidebarItem = sidebarNav?.querySelector('[onclick*="toggleCart"]');
//     if (cartSidebarItem && !document.getElementById('addonWishlistSidebarItem')) {
//         const item = document.createElement('a');
//         item.id = 'addonWishlistSidebarItem';
//         item.href = '#';
//         item.className = 'sidebar-item';
//         item.onclick = () => { if (typeof closeSidebarNav === 'function') closeSidebarNav(); openWishlistModal(); };
//         item.innerHTML = `<i class="ri-heart-3-line"></i> <span>Wishlist</span>`;
//         cartSidebarItem.insertAdjacentElement('afterend', item);
//     }

//     updateWishlistBadge();
// }

// function updateWishlistBadge() {
//     const badge = document.getElementById('addonWishlistBadge');
//     if (!badge) return;
//     const count = (typeof wishlist !== 'undefined') ? wishlist.length : 0;
//     badge.textContent = count;
//     badge.style.display = count > 0 ? 'block' : 'none';
// }

// // Patch toggleWishlist to keep badge updated
// (function() {
//     const _orig = window.toggleWishlist;
//     window.toggleWishlist = function(id, element) {
//         if (_orig) _orig(id, element);
//         updateWishlistBadge();
//     };
// })();


// // ─────────────────────────────────────────────────────────────
// // 7. "CHAT WITH SELLER" BUTTON ON PRODUCT DETAILS MODAL
// // ─────────────────────────────────────────────────────────────

// function injectChatButtonOnProductModal() {
//     // Patch openProductDetails to also set chat context
//     const _origOpenPD = window.openProductDetails;
//     window.openProductDetails = function(id, event) {
//         if (_origOpenPD) _origOpenPD(id, event);
//         const p = (typeof products !== 'undefined') ? products.find(x => x.id === id) : null;
//         if (p) setChatProductContext(p);

//         // Inject "Chat with Seller" button if not already there
//         setTimeout(() => {
//             const pdModal = document.getElementById('productDetailsModal');
//             if (pdModal && !pdModal.querySelector('#addonChatSellerBtn')) {
//                 const addBtn = pdModal.querySelector('#pdAddBtn');
//                 if (addBtn) {
//                     const chatBtn = document.createElement('button');
//                     chatBtn.id = 'addonChatSellerBtn';
//                     chatBtn.className = 'btn-icon';
//                     chatBtn.title = 'Chat with Seller';
//                     chatBtn.style.cssText = 'border:1px solid var(--primary-color);width:50px;height:50px;border-radius:var(--radius-md);color:var(--primary-color);background:var(--surface-color);font-size:1.2rem;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;';
//                     chatBtn.innerHTML = '<i class="ri-customer-service-2-line"></i>';
//                     chatBtn.onclick = (e) => {
//                         e.stopPropagation();
//                         if (typeof closeAllModals === 'function') closeAllModals();
//                         toggleChat();
//                     };
//                     addBtn.parentElement.insertBefore(chatBtn, addBtn);
//                 }
//             }
//         }, 100);
//     };
// }


// // ─────────────────────────────────────────────────────────────
// // 8. INIT — run everything after DOM loads
// // ─────────────────────────────────────────────────────────────

// function addonInit() {
//     // Patch language FIRST — must run after script.js has defined setLanguage
//     _patchSetLanguage();

//     injectChatWidget();
//     injectWishlistNav();
//     injectChatButtonOnProductModal();

//     // Re-apply saved language on every load (so it persists across refreshes)
//     const s = JSON.parse(localStorage.getItem('appSettings') || '{}');
//     if (s.language) {
//         currentLanguage = s.language;
//         applyLanguage._silent = true;   // suppress toast on auto-load
//         applyLanguage(s.language);
//         applyLanguage._silent = false;
//     }
// }

// if (document.readyState === 'loading') {
//     document.addEventListener('DOMContentLoaded', addonInit);
// } else {
//     addonInit();
// }