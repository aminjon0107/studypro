const courses=[
{icon:"Py",cover:"c1",title:"Python dasturlash asoslari",cat:"Dasturlash",time:"6 hafta",rate:"4.9",desc:"Python sintaksisi, o‘zgaruvchilar va amaliy dasturlar yaratish."},
{icon:"UI",cover:"c2",title:"UI/UX dizayn",cat:"Dizayn",time:"5 hafta",rate:"4.8",desc:"Foydalanuvchi uchun qulay interfeys va dizayn tamoyillari."},
{icon:"HTML",cover:"c3",title:"HTML va CSS",cat:"Dasturlash",time:"3 hafta",rate:"4.9",desc:"Moslashuvchan va chiroyli veb-sahifalar yaratishni o‘rganing."},
{icon:"EN",cover:"c4",title:"Ingliz tili: muloqot",cat:"Til",time:"8 hafta",rate:"4.7",desc:"Kundalik suhbat, lug‘at va tinglab tushunish ko‘nikmalari."},
{icon:"BUS",cover:"c5",title:"Biznes asoslari",cat:"Biznes",time:"4 hafta",rate:"4.8",desc:"Biznes g‘oyasi, mijozlar va rejalashtirish asoslari."},
{icon:"JS",cover:"c6",title:"JavaScript amaliyoti",cat:"Dasturlash",time:"5 hafta",rate:"4.9",desc:"Veb-sahifalarga interaktivlik va foydali funksiyalar qo‘shing."}
];
const list=document.querySelector("#course-list"),search=document.querySelector("#search"),empty=document.querySelector("#empty"),filters=document.querySelector("#filters"),toast=document.querySelector("#toast");
let category="Barchasi",timer;
function render(){const q=search.value.trim().toLowerCase();const found=courses.filter(c=>(category==="Barchasi"||c.cat===category)&&(`${c.title} ${c.desc} ${c.cat}`.toLowerCase().includes(q)));list.innerHTML=found.map(c=>`<article class="course"><div class="cover ${c.cover}">${c.icon}</div><div class="course-meta"><span>${c.cat}</span><span>★ ${c.rate}</span></div><h3>${c.title}</h3><p>${c.desc}</p><div class="course-foot"><span>Boshlang‘ich · ${c.time}</span><button data-title="${c.title}">Tanlash ↗</button></div></article>`).join("");empty.hidden=found.length>0}
filters.addEventListener("click",e=>{const b=e.target.closest("button[data-cat]");if(!b)return;category=b.dataset.cat;filters.querySelectorAll("button").forEach(x=>x.classList.toggle("chosen",x===b));render()});
search.addEventListener("input",render);
list.addEventListener("click",e=>{const b=e.target.closest("button[data-title]");if(!b)return;toast.textContent=`“${b.dataset.title}” tanlandi. Ro‘yxatdan o‘tish keyingi bosqichda qo‘shiladi.`;toast.classList.add("show");clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove("show"),2600)});
document.querySelector("#menu-toggle").addEventListener("click",()=>document.querySelector("#nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector("#nav").classList.remove("open")));
render();