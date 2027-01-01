/* Draft translations: please ask a native Sinhala and Tamil speaker to check them before launch. */
var L={si:{n_find:"Z-ලකුණු සෙවුම",n_course:"පාඨමාලා",n_ai:"AI මඟපෙන්වීම",
h_sub:"උසස් පෙළ ධාරා, විශ්වවිද්‍යාල පාඨමාලා, ඩිප්ලෝමා, NVQ, පෞද්ගලික උපාධි සහ තවත් බොහෝ දේ සරල වචනවලින් එක තැනකින් බලන්න.",
f_title:"Z-ලකුණු සීමා සෙවුම",f_sub:"පසුගිය වසරේ UGC සීමා අගයන් අනුව ඔබට ඇතුළත් විය හැකි පාඨමාලා බලන්න.",f_stream:"උසස් පෙළ ධාරාව",f_dist:"දිස්ත්‍රික්කය",f_z:"ඔබේ Z ලකුණ",f_go:"පාඨමාලා පෙන්වන්න",
c_title:"පාඨමාලා ගවේෂකය",a_title:"අප ගැන සහ රහස්‍යතාව"},
ta:{n_find:"Z-ஸ்கோர் தேடல்",n_course:"பாடநெறிகள்",n_ai:"AI வழிகாட்டி",
h_sub:"உயர்தரப் பிரிவுகள், பல்கலைக்கழகப் பாடநெறிகள், டிப்ளோமா, NVQ, தனியார் பட்டங்கள் மற்றும் பலவற்றை எளிய சொற்களில் ஒரே இடத்தில் அறியுங்கள்.",
f_title:"Z-ஸ்கோர் வெட்டுப்புள்ளி தேடல்",f_sub:"கடந்த ஆண்டின் UGC வெட்டுப்புள்ளிகளின்படி நீங்கள் சேரக்கூடிய பாடநெறிகளைப் பாருங்கள்.",f_stream:"உயர்தரப் பிரிவு",f_dist:"மாவட்டம்",f_z:"உங்கள் Z-ஸ்கோர்",f_go:"பாடநெறிகளைக் காட்டு",
c_title:"பாடநெறி தேடல்",a_title:"எங்களைப் பற்றி மற்றும் தனியுரிமை"}};
function setLang(l){document.querySelectorAll("[data-i]").forEach(function(e){if(!e.dataset.en)e.dataset.en=e.innerHTML;e.innerHTML=(L[l]&&L[l][e.dataset.i])||e.dataset.en});document.documentElement.lang=l;
document.querySelectorAll(".lg button").forEach(function(b){b.classList.toggle("on",b.dataset.l===l)});try{localStorage.setItem("fwl",l)}catch(e){}}
document.querySelectorAll(".lg button").forEach(function(b){b.onclick=function(){setLang(b.dataset.l)}});
try{var sv=localStorage.getItem("fwl");if(sv&&sv!=="en")setLang(sv)}catch(e){}
