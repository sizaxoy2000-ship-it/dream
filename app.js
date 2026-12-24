const seedPosts = [
  {id:"p1",name:"سارة العتيبي",initial:"س",tone:"peach",handle:"sarah.creates",time:"منذ ٢ ساعة",text:"اليوم أنهيت أول تصميم لمشروعي الصغير! ✨ كنت أؤجل البداية كثيراً، لكن قررت أبدأ بخطوة بسيطة. ممتنة لكل شخص شجعني 🤍",art:"✿",caption:"كل بداية جميلة"},
  {id:"p2",name:"عمر الحربي",initial:"ع",tone:"lilac",handle:"omar.builds",time:"منذ ٤ ساعات",text:"ثلاثون دقيقة من التعلم كل يوم صنعت فرقاً حقيقياً. هذا الأسبوع أنهيت أول نموذج لتطبيقي! 🚀",art:"⌘",caption:"أول نموذج لي"},
  {id:"p3",name:"نور الهاشمي",initial:"ن",tone:"mint",handle:"noor.draws",time:"أمس",text:"تذكير لطيف: لا تقارن بدايتك بمنتصف رحلة شخص آخر. خذ وقتك واحتفل بخطواتك الصغيرة 🌱",art:"☼",caption:"ازهر على مهل"}
];
const seedGoals = [
  {id:"g1",icon:"✎",category:"تعلم ومهارات",title:"تعلم تصميم تجربة المستخدم",description:"رحلتي لإتقان أساسيات UX/UI",progress:65,steps:"٦ من ٩ خطوات",tone:"lavender"},
  {id:"g2",icon:"⌘",category:"مشروع شخصي",title:"إطلاق متجري الإلكتروني",description:"أحول شغفي بالأعمال اليدوية لمشروع",progress:35,steps:"٣ من ٨ خطوات",tone:"peach"},
  {id:"g3",icon:"◉",category:"صحة وعافية",title:"الجري لمسافة 5 كيلومترات",description:"أهتم بصحتي خطوة بخطوة",progress:80,steps:"٨ من ١٠ خطوات",tone:"mint"}
];
const conversations = [
  {id:"sarah",name:"سارة العتيبي",initial:"س",tone:"peach",time:"١٠:٤٢ ص",preview:"متحمسة أشوف مشروعك! ✨",messages:[{text:"أهلًا ليان! كيف ماشية رحلة التصميم؟",mine:false},{text:"الحمدلله، خلصت أول درس وبدأت أطبق على فكرتي 🌱",mine:true},{text:"متحمسة أشوف مشروعك! ✨",mine:false}]},
  {id:"omar",name:"عمر الحربي",initial:"ع",tone:"lilac",time:"أمس",preview:"شكراً على النصيحة 🙌",messages:[{text:"هل جربتِ منصة فيجما؟",mine:false},{text:"نعم، بدأت أتعلم عليها هذا الأسبوع.",mine:true},{text:"شكراً على النصيحة 🙌",mine:false}]},
  {id:"noor",name:"نور الهاشمي",initial:"ن",tone:"mint",time:"الثلاثاء",preview:"كلنا نبدأ من مكان ما 💚",messages:[{text:"رسوماتك جميلة يا نور!",mine:true},{text:"شكرًا لكِ! كلنا نبدأ من مكان ما 💚",mine:false}]},
  {id:"maryam",name:"مريم السالم",initial:"م",tone:"lilac",time:"الإثنين",preview:"نشوفك في لقاء المجتمع؟",messages:[{text:"نشوفك في لقاء المجتمع؟",mine:false}]}
];

const loadStored = (key, fallback) => {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : fallback;
  } catch {
    return fallback;
  }
};
let posts = loadStored("dream-posts", seedPosts);
let goals = loadStored("dream-goals", seedGoals);
let activeConversation = null;
let pendingImage = "";
let toastTimer;

const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const avatarHTML = (initial, tone, extra = "") => `<span class="avatar avatar-${escapeHTML(tone)} ${extra}">${escapeHTML(initial)}</span>`;
const showToast = message => {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
};
const persist = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    showToast("تعذر الحفظ، مساحة التخزين غير كافية.");
    return false;
  }
};

function renderPost(post) {
  const isLiked = Boolean(post.liked);
  const visual = post.image
    ? `<img class="post-visual" src="${post.image}" alt="صورة مرفقة بالمنشور">`
    : `<div class="post-visual art"><span>${escapeHTML(post.art || "✦")}</span><span class="art-caption">${escapeHTML(post.caption || "خطوة جديدة نحو الحلم")}</span></div>`;
  return `<article class="post-card" data-post-id="${escapeHTML(post.id)}">
    <div class="post-head">${avatarHTML(post.initial || "ل", post.tone || "me")}<div class="post-author"><b>${escapeHTML(post.name || "ليان أحمد")}</b><small>${escapeHTML(post.handle || "layan.dreams")} · ${escapeHTML(post.time || "الآن")}</small></div><button class="more-button" aria-label="خيارات المنشور">•••</button></div>
    <p class="post-text">${escapeHTML(post.text)}</p>${visual}
    <div class="post-meta"><button class="like-action ${isLiked?"liked":""}" aria-label="إعجاب"><span class="like-icon">${isLiked?"♥":"♡"}</span><span>${(post.likes || 0) + (isLiked?1:0)}</span></button><button class="comment-action"><span>◯</span><span>${post.comments || 0} تعليق</span></button><button class="save-action" aria-label="حفظ المنشور">♧</button></div>
  </article>`;
}
function renderFeed() {
  document.querySelector("#feed-list").innerHTML = posts.map(renderPost).join("");
  document.querySelector("#profile-post-count").textContent = String(posts.length + 12);
  document.querySelector("#profile-posts").innerHTML = posts.slice(0,6).map(post => `<div class="profile-post-thumb" title="${escapeHTML(post.text)}">${escapeHTML(post.art || "✦")}</div>`).join("");
}
function renderGoals() {
  document.querySelector("#goals-grid").innerHTML = goals.map(goal => `<article class="goal-card" data-goal-id="${escapeHTML(goal.id)}">
    <div class="goal-card-top"><span class="goal-category"><span>✦</span>${escapeHTML(goal.category)}</span><span class="goal-emoji">${escapeHTML(goal.icon)}</span></div>
    <h3>${escapeHTML(goal.title)}</h3><p>${escapeHTML(goal.description)}</p>
    <div class="goal-progress-row"><span>التقدم</span><b>${Number(goal.progress)}%</b></div><div class="progress-track"><span style="width:${Math.min(100,Math.max(0,Number(goal.progress)))}%"></span></div>
    <div class="goal-steps"><span>${escapeHTML(goal.steps || "٠ خطوات منجزة")}</span><button class="step-add" data-action="add-step">＋ أضف خطوة</button></div>
  </article>`).join("");
  const count = document.querySelector(".nav-count");
  if (count) count.textContent = String(goals.length);
}
function renderExplore() {
  const items = [
    ["☼","من فكرة إلى مشروع فني","شاركت سارة أول مجموعة من تصاميمها بعد أسابيع من التعلم.","س","peach"],
    ["⌘","خطوتي الأولى في البرمجة","عمر يوثق رحلته في بناء تطبيقه الأول من الصفر.","ع","lilac"],
    ["✿","الرسم عادة يومية","كيف جعلت نور من عشر دقائق يومياً مساحة للإبداع.","ن","mint"],
    ["↗","أول 5 كيلومترات","رحلة مريم نحو نمط حياة أكثر نشاطاً وحيوية.","م","lilac"],
    ["✈","حلمي بزيارة اليابان","خالد يشارك خطته للادخار والسفر خطوة بخطوة.","خ","peach"],
    ["▧","مساحة هادئة للقراءة","تحدي قراءة 12 كتاباً في هذا العام.","ي","mint"]
  ];
  document.querySelector("#discover-grid").innerHTML = items.map(item => `<article class="discover-card"><div class="discover-cover">${item[0]}</div><div class="discover-body"><h3>${item[1]}</h3><p>${item[2]}</p><div class="discover-person">${avatarHTML(item[3],item[4])}<span>${["سارة العتيبي","عمر الحربي","نور الهاشمي","مريم السالم","خالد فهد","يوسف علي"][items.indexOf(item)]}</span></div></div></article>`).join("");
}
function renderConversations(filter = "") {
  const filtered = conversations.filter(chat => chat.name.includes(filter));
  document.querySelector("#conversation-items").innerHTML = filtered.map(chat => `<button class="conversation-item ${activeConversation===chat.id?"selected":""}" data-chat-id="${chat.id}">${avatarHTML(chat.initial,chat.tone)}<span class="conversation-copy"><b>${chat.name}</b><small>${escapeHTML(chat.preview)}</small></span><small class="conversation-time">${chat.time}</small></button>`).join("");
}
function renderChat() {
  const chat = conversations.find(item => item.id === activeConversation);
  const panel = document.querySelector("#chat-window");
  if (!chat) {
    panel.innerHTML = `<div class="empty-chat"><span>✉</span><h3>مساحتك للحوار</h3><p>اختَر محادثة وابدأ الحديث عن أحلامكم.</p></div>`;
    return;
  }
  panel.innerHTML = `<div class="chat-header">${avatarHTML(chat.initial,chat.tone)}<span><b>${chat.name}</b><small>نشط الآن</small></span></div><div class="chat-messages">${chat.messages.map(msg=>`<div class="bubble ${msg.mine?"mine":""}">${escapeHTML(msg.text)}</div>`).join("")}</div><form class="chat-compose" id="chat-compose"><input name="message" placeholder="اكتب رسالة..." autocomplete="off" aria-label="اكتب رسالة"><button aria-label="إرسال">➤</button></form>`;
  panel.querySelector(".chat-messages").scrollTop = panel.querySelector(".chat-messages").scrollHeight;
}
function navigate(view) {
  document.querySelectorAll(".view").forEach(section => section.classList.toggle("active", section.id === `view-${view}`));
  document.querySelectorAll("[data-go]").forEach(button => button.classList.toggle("active", button.dataset.go === view));
  document.querySelector("#main-content").focus({preventScroll:true});
  window.scrollTo({top:0,behavior:"smooth"});
}
function openModal(kind) {
  const content = document.querySelector("#modal-content");
  pendingImage = "";
  if (kind === "new-post") {
    content.innerHTML = `<p class="eyebrow">شارك رحلتك مع المجتمع</p><h2 id="modal-title">لحظتك قد تلهم أحداً ✦</h2><p class="modal-intro">كل خطوة تستحق أن تُروى، مهما كانت بسيطة.</p><form id="post-form"><label class="form-label" for="post-text">ماذا تود أن تشارك؟</label><textarea class="form-textarea" id="post-text" name="text" maxlength="700" placeholder="اكتب عن حلمك أو إنجازك أو خطوة أسعدتك..." required></textarea><label class="form-label" for="post-image">أضف صورة (اختياري)</label><div class="upload-area">صورة من رحلتك<input id="post-image" type="file" accept="image/*"></div><div id="form-error" class="modal-error" aria-live="polite"></div><button class="button button-primary modal-submit">نشر اللحظة <span>✦</span></button></form>`;
    document.querySelector("#post-image").addEventListener("change", handleImage);
    document.querySelector("#post-form").addEventListener("submit", submitPost);
  } else if (kind === "new-goal") {
    content.innerHTML = `<p class="eyebrow">ابدأ بخطوة واضحة</p><h2 id="modal-title">ما الحلم الذي تود تحقيقه؟</h2><p class="modal-intro">حوّل أمنيتك إلى هدف صغير قابل للإنجاز.</p><form id="goal-form"><label class="form-label" for="goal-title">اسم الحلم</label><input class="form-input" id="goal-title" name="title" maxlength="70" placeholder="مثال: تعلم لغة جديدة" required><label class="form-label" for="goal-category">المجال</label><select class="form-select" id="goal-category" name="category"><option>تعلم ومهارات</option><option>فن وإبداع</option><option>صحة وعافية</option><option>مشروع شخصي</option><option>سفر وتجارب</option></select><label class="form-label" for="goal-description">خطوتي الأولى</label><input class="form-input" id="goal-description" name="description" maxlength="100" placeholder="ما أول شيء ستفعله؟"><button class="button button-primary modal-submit">أضف حلمي <span>✦</span></button></form>`;
    document.querySelector("#goal-form").addEventListener("submit", submitGoal);
  } else {
    content.innerHTML = `<p class="eyebrow">ملفك الشخصي</p><h2 id="modal-title">تعديل الملف الشخصي</h2><p class="modal-intro">حدّث نبذتك التعريفية.</p><form id="profile-form"><label class="form-label" for="profile-bio-input">نبذة عنك</label><textarea class="form-textarea" id="profile-bio-input" maxlength="180">أتعلم، أحلم، وأخطو كل يوم نحو نسخة أفضل مني. 🌱</textarea><button class="button button-primary modal-submit">حفظ التغييرات</button></form>`;
    document.querySelector("#profile-form").addEventListener("submit", event => {event.preventDefault();document.querySelector(".profile-bio").textContent=event.currentTarget.querySelector("textarea").value;closeModal();showToast("تم تحديث ملفك الشخصي");});
  }
  document.querySelector("#modal-backdrop").hidden = false;
  setTimeout(() => content.querySelector("input,textarea")?.focus(), 0);
}
function closeModal() { document.querySelector("#modal-backdrop").hidden = true; }
function handleImage(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {document.querySelector("#form-error").textContent="الرجاء اختيار ملف صورة.";return;}
  if (file.size > 8*1024*1024) {document.querySelector("#form-error").textContent="حجم الصورة كبير. اختر صورة أصغر من 8 ميغابايت.";event.target.value="";return;}
  const reader = new FileReader();
  reader.onload = () => {
    const image = new Image();
    image.onload = () => {
      const scale = Math.min(1,1000/Math.max(image.width,image.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(image.width*scale); canvas.height = Math.round(image.height*scale);
      canvas.getContext("2d").drawImage(image,0,0,canvas.width,canvas.height);
      pendingImage = canvas.toDataURL("image/jpeg",.76);
      document.querySelector("#form-error").textContent="تم إرفاق الصورة.";
    };
    image.src = reader.result;
  };
  reader.readAsDataURL(file);
}
function submitPost(event) {
  event.preventDefault();
  const text = new FormData(event.currentTarget).get("text").trim();
  if (!text) return;
  const post = {id:`p${Date.now()}`,name:"ليان أحمد",initial:"ل",tone:"me",handle:"layan.dreams",time:"الآن",text,image:pendingImage,art:"✦",likes:0,comments:0};
  posts.unshift(post);
  if (!persist("dream-posts",posts)) {posts.shift();return;}
  renderFeed(); closeModal(); navigate("home"); showToast("تم نشر لحظتك بنجاح ✦");
}
function submitGoal(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const title = String(form.get("title")).trim();
  const goal = {id:`g${Date.now()}`,icon:"✦",category:String(form.get("category")),title,description:String(form.get("description")).trim()||"خطوتي الأولى نحو هذا الحلم",progress:0,steps:"٠ خطوات منجزة"};
  goals.unshift(goal);
  if (!persist("dream-goals",goals)) {goals.shift();return;}
  renderGoals();closeModal();navigate("goals");showToast("أُضيف حلمك الجديد. كل التوفيق! ✨");
}
document.addEventListener("click", event => {
  const go = event.target.closest("[data-go]");
  if (go) {event.preventDefault();navigate(go.dataset.go);return;}
  const action = event.target.closest("[data-action]");
  if (action) {
    if (action.dataset.action==="new-post") openModal("new-post");
    if (action.dataset.action==="new-goal") openModal("new-goal");
    if (action.dataset.action==="close-modal") closeModal();
    if (action.dataset.action==="edit-profile") openModal("edit-profile");
    if (action.dataset.action==="add-step") {
      const card = action.closest(".goal-card"), goal = goals.find(item=>item.id===card.dataset.goalId);
      goal.progress=Math.min(100,goal.progress+10);
      const completed=Math.round(goal.progress/10);
      goal.steps=`${completed} خطوات منجزة`;
      if(persist("dream-goals",goals)){renderGoals();showToast("أحسنت! خطوة إضافية نحو حلمك 👏");}
    }
    return;
  }
  const like = event.target.closest(".like-action");
  if (like) {const post=posts.find(item=>item.id===like.closest(".post-card").dataset.postId);post.liked=!post.liked;if(persist("dream-posts",posts))renderFeed();return;}
  const comment = event.target.closest(".comment-action");
  if(comment){showToast("التعليقات ستتوفر قريباً.");return;}
  const save = event.target.closest(".save-action");
  if(save){save.textContent=save.textContent==="♧"?"♥":"♧";showToast("تم تحديث المحفوظات.");return;}
  const follow = event.target.closest(".follow-button");
  if(follow){follow.classList.toggle("following");follow.textContent=follow.classList.contains("following")?"✓":"＋";showToast(follow.classList.contains("following")?"بدأت بمتابعة هذا الشخص":"تم إلغاء المتابعة");return;}
  const story = event.target.closest("[data-story]");
  if(story)showToast(`لحظات ${story.dataset.story} ستتوفر قريباً.`);
  const chatButton = event.target.closest("[data-chat-id]");
  if(chatButton){activeConversation=chatButton.dataset.chatId;renderConversations(document.querySelector("#conversation-search").value);renderChat();}
});
document.querySelector("#feed-list").addEventListener("click",event=>{if(event.target.closest(".like-action"))return;});
document.addEventListener("submit", event => {
  if(event.target.id!=="chat-compose")return;
  event.preventDefault();
  const input=event.target.elements.message, text=input.value.trim();
  if(!text)return;
  const chat=conversations.find(item=>item.id===activeConversation);
  chat.messages.push({text,mine:true});chat.preview=text;chat.time="الآن";
  renderConversations(document.querySelector("#conversation-search").value);renderChat();
});
document.querySelector("#conversation-search").addEventListener("input",event=>renderConversations(event.target.value.trim()));
document.querySelector("#global-search").addEventListener("keydown",event=>{if(event.key==="Enter"&&event.currentTarget.value.trim()){navigate("explore");showToast("نتائج البحث ستتوفر قريباً.");}});
document.querySelectorAll(".chip").forEach(chip=>chip.addEventListener("click",()=>{document.querySelectorAll(".chip").forEach(item=>item.classList.remove("active"));chip.classList.add("active");}));
document.querySelectorAll(".feed-tab").forEach(tab=>tab.addEventListener("click",()=>{document.querySelectorAll(".feed-tab").forEach(item=>item.classList.remove("selected"));tab.classList.add("selected");}));
document.querySelector("#modal-backdrop").addEventListener("click",event=>{if(event.target.id==="modal-backdrop")closeModal();});
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeModal();if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){event.preventDefault();document.querySelector("#global-search").focus();}});

renderFeed();
renderGoals();
renderExplore();
renderConversations();
renderChat();
if("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("/sw.js").catch(error=>console.warn("Service worker registration failed",error));
