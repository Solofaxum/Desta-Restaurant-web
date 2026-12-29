(()=>{
const panel=document.getElementById('chatWindow'),launch=document.getElementById('chatLaunch'),input=document.getElementById('chatInput'),log=document.getElementById('chatLog');
const official={label:'Visit official website',href:'https://destadallasethiopian.com/'},phone={label:'Call (214) 575-9004',href:'tel:+12145759004'},menu={label:'Explore the menu',href:'#menu'},directions={label:'Get directions',href:'https://www.google.com/maps/search/?api=1&query=12101+Greenville+Ave+Suite+105+Dallas+TX+75243'};
function msg(text,who='bot',links=[]){const el=document.createElement('div');el.className='chat-msg '+who;el.textContent=text;for(const link of links){const a=document.createElement('a');a.textContent=link.label;a.href=link.href;if(link.href.startsWith('https:')){a.target='_blank';a.rel='noopener'}if(link.href==='#menu')a.addEventListener('click',()=>open(false));el.appendChild(a)}log.appendChild(el);log.scrollTop=log.scrollHeight}
function open(on){panel.hidden=!on;launch.setAttribute('aria-expanded',String(on));launch.querySelector('span').textContent=on?tr('Close chat','ውይይቱን ዝጋ'):tr('Need help?','እርዳታ ይፈልጋሉ?');if(on){if(!log.children.length)msg(tr('Selam! Welcome to Desta. I can help with dishes, prices, ordering and restaurant information. What would you like to know?','ሰላም! እንኳን ወደ ደስታ በደህና መጡ። ስለ ምግቦች፣ ዋጋ፣ ትዕዛዝና ምግብ ቤቱ ልረዳዎት እችላለሁ። ምን ማወቅ ይፈልጋሉ?'));log.scrollTop=log.scrollHeight;input.focus({preventScroll:true})}else launch.focus({preventScroll:true})}
function answers(raw){
 const q=raw.toLowerCase().replace(/[’']/g,'').trim();
 const has=(r)=>r.test(q);
 const reply=(text,links=[])=>({text,links});
 const list=(rows,n=6)=>rows.slice(0,n).map(x=>x.name+' — '+money(x.price)).join('\n');
 if(has(/allerg|gluten|celiac|nut.free|dairy.free|halal|kosher|cross.contamin|pregnan/))return reply('Please call the restaurant to confirm ingredients, allergens and preparation practices before ordering. I cannot guarantee that any dish meets allergy or other dietary requirements.',[phone]);
 if(has(/hour|open|clos(e|ing)|location|address|direction|where|parking/))return reply('Desta is at 12101 Greenville Ave, Suite 105, Dallas, TX 75243. Please call for current opening hours and parking details.',[directions,phone]);
 if(has(/reserv|book|cater|party|event|table/))return reply('Please contact Desta directly to ask about reservations, parties, catering and availability.',[phone,official]);
 if(has(/order status|track|refund|cancel|complaint|human|manager|staff|contact|phone|call/))return reply('The restaurant team can help with your order or other requests. This demo does not have access to live orders or customer records.',[phone,official]);
 if(has(/order|pickup|pick up|deliver|payment|checkout|pay online/))return reply('Browse the menu and try the demo cart. For an actual pickup or delivery order, visit the official site or call Desta. This demo cannot accept orders or payments.',[menu,official,phone]);
 if(has(/vegetarian|vegan|plant.based|fasting|meatless/))return reply('Try these vegetarian menu options:\n'+list(items.filter(i=>i.category==='Vegetarian'))+'\nSample prices; confirm current ingredients and vegan preparation with the restaurant.',[menu,phone]);
 if(has(/cheap|budget|under|less than/)){const m=q.match(/(?:under|less than|budget(?: of)?)\s*\$?\s*(\d+(?:\.\d+)?)/);const cap=m?Number(m[1]):15;const rows=items.filter(i=>i.price<cap).sort((a,b)=>a.price-b.price);return reply(rows.length?'Here are sample menu prices below '+money(cap)+':\n'+list(rows)+'\nConfirm pricing with Desta.':'No demo menu items match that price limit. Ask about another budget.',[menu])}
 const matched=items.filter(i=>q.includes(i.name.toLowerCase())).sort((a,b)=>b.name.length-a.name.length);if(matched.length){const dish=matched[0];return reply(dish.name+' — '+money(dish.price)+' (sample price)\n'+dish.desc+'\nConfirm price and availability before ordering.',[menu,phone])}
 const cats=[[/breakfast|morning/,'Breakfast'],[/fish|seafood/,'Fish'],[/combo|platter|sharing/,'Combos'],[/meat|beef|lamb|chicken/,'Meat'],[/starter|appetizer|snack/,'Starters'],[/drink|beverage/,'Drinks']];for(const [pattern,category] of cats){if(has(pattern))return reply(category+' selections:\n'+list(items.filter(i=>i.category===category))+'\nSample prices; confirm with the restaurant.',[menu])}
 if(has(/popular|recommend|favorite|first time|best/))return reply('For a first visit, try a classic Doro Wot, Beef Tibs, Veggie Combo or Meat & Veggie Combo. A combination platter is a great way to explore several flavors. These are suggestions, not a verified bestseller ranking.',[menu]);
 if(has(/spic|mild|hot/))return reply('Many Ethiopian dishes use berbere spice. For milder choices, explore Atkilt Alicha and Alicha Kik, or ask whether a tibs dish can be made mild.',[menu,phone]);
 if(has(/menu|price|cost|food|dish/))return reply('Our demo menu has breakfast, meat dishes, vegetarian plates, fish, sharing platters, starters and drinks. Ask me for a category or specific food to see its sample price.',[menu]);
 if(has(/^(hi|hello|hey|selam|good morning)[!. ]*$/))return reply('Selam! How can I help you today? Ask me about the menu, ordering, or restaurant location.');
 if(has(/thank/))return reply('You are welcome! Enjoy exploring Desta’s menu.');
 return reply('I’m a menu and restaurant FAQ assistant, so I may not have that answer. You can ask about a specific dish, vegetarian options, ordering, hours or location. For anything else, please contact Desta.',[phone,official]);
}
function answersAm(raw){
const q=raw.toLowerCase(),has=r=>r.test(q),reply=(text,links=[])=>({text,links}),ls=rows=>rows.slice(0,7).map(i=>i.amName+' — '+money(i.price)).join('\n');
const note='\nይህ የሙከራ ዋጋ ነው፤ እባክዎ ከምግብ ቤቱ ያረጋግጡ።';
if(has(/አለርጂ|ግሉተን|allerg|gluten|halal|ንጥረ/))return reply('አለርጂን፣ የምግብ ንጥረ ነገሮችንና የአሰራር ሁኔታን ለማረጋገጥ ከምግብ ቤቱ ጋር ይገናኙ።',[phone]);
if(has(/ሰዓት|ሰአት|አድራሻ|የት|ቦታ|hour|location|address|where|direction/))return reply('ደስታ በ12101 Greenville Ave, Suite 105, Dallas, TX 75243 ይገኛል። የስራ ሰዓትን ለማረጋገጥ ይደውሉ።',[directions,phone]);
if(has(/ቦታ ማስያዝ|ዝግጅት|ፓርቲ|reserv|cater|party|event/))return reply('ለቦታ ማስያዝ፣ ለዝግጅቶችና ለምግብ አቅርቦት እባክዎ ወደ ደስታ ይደውሉ።',[phone,official]);
if(has(/ማዘዝ|ትዕዛዝ|ትእዛዝ|ክፍያ|ደውል|ስልክ|order|payment|delivery|pickup|contact|phone|refund/))return reply('ከምግብ ዝርዝሩ ይምረጡና የሙከራ ቅርጫቱን ይጠቀሙ። እውነተኛ ትዕዛዝና ክፍያ በዚህ ገጽ አይፈጸምም፤ ወደ ደስታ ይደውሉ ወይም ኦፊሴላዊ ድረ ገጹን ይጎብኙ።',[menu,phone,official]);
const matched=items.filter(i=>q.includes(i.amName)||q.includes(i.name.toLowerCase())).sort((a,b)=>b.amName.length-a.amName.length);if(matched.length){const i=matched[0];return reply(i.amName+' — '+money(i.price)+'\n'+i.amDesc+note,[menu,phone])}
if(has(/ጾም|ፆም|vegetarian|vegan|fasting/))return reply('የጾም ምግብ ምርጫዎች፦\n'+ls(items.filter(i=>i.category==='Vegetarian'))+note+' የአሰራር ዝርዝርንም ያረጋግጡ።',[menu,phone]);
if(has(/ተወዳጅ|ምክር|popular|recommend|best/))return reply('ዶሮ ወጥ፣ የበግ ጥብስ፣ የጾም በያይነትና ሥጋና የጾም በያይነት ይሞክሩ።',[menu]);
const cats=[[/ቁርስ|breakfast/,'Breakfast'],[/ዓሣ|አሳ|fish/,'Fish'],[/በያይነት|combo/,'Combos'],[/ሥጋ|ስጋ|meat/,'Meat'],[/መክሰስ|starter/,'Starters'],[/መጠጥ|መጠጦች|drink/,'Drinks']];for(const [pat,cat] of cats){if(has(pat))return reply(catAm[cat]+'፦\n'+ls(items.filter(i=>i.category===cat))+note,[menu])}
if(has(/ዋጋ|price|cost|ምግብ|menu/))return reply('ስለ ማንኛውም ምግብ ስሙን በመጻፍ ዋጋና ዝርዝር መረጃ ይጠይቁ።',[menu]);
if(has(/ሰላም|hello|^hi$/))return reply('ሰላም! እንዴት ልርዳዎት?');
if(has(/አመሰግናለሁ|thank/))return reply('እኛም እናመሰግናለን!');
return reply('እባክዎ ስለ ምግብ፣ ዋጋ፣ የጾም ምግብ፣ ትዕዛዝ ወይም አድራሻ ይጠይቁ። ለተጨማሪ መረጃ ወደ ደስታ ይደውሉ።',[phone,official]);
}
function send(q){q=q.trim();if(!q)return;msg(q,'customer');const useAm=am()||/[ሀ-፿]/.test(q);const r=useAm?answersAm(q):answers(q);if(useAm)r.links=r.links.map(l=>({...l,label:({"Visit official website":"ኦፊሴላዊ ድረ ገጽ","Call (214) 575-9004":"ይደውሉ (214) 575-9004","Explore the menu":"የምግብ ዝርዝር","Get directions":"አቅጣጫ ይመልከቱ"})[l.label]||l.label}));msg(r.text,'bot',r.links);input.value=''}
launch.addEventListener('click',()=>open(panel.hidden));document.getElementById('chatClose').addEventListener('click',()=>open(false));document.getElementById('chatForm').addEventListener('submit',e=>{e.preventDefault();send(input.value)});document.querySelectorAll('.chat-quick button').forEach(b=>b.addEventListener('click',()=>send(b.textContent)));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){open(false)}});document.getElementById('cartButton').addEventListener('click',()=>{if(!panel.hidden){panel.hidden=true;launch.setAttribute('aria-expanded','false');launch.querySelector('span').textContent=tr('Need help?','እርዳታ ይፈልጋሉ?')}});
})();
