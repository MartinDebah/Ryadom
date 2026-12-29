/* Внешний вид игры «Захват»: собаки, костюмы, цвета, узоры, следы.
   Художнику: меняйте только этот файл. Собака рисуется на поле 0…100, голова занимает примерно 13…87 по ширине и 8…85 по высоте.
   Костюм состоит из слоёв: back (за головой), front (поверх головы), over (поверх всего), fur (своя шерсть), eyes (свои глаза). */
{
const FUR=[['#C98B4E','#7A4A24','#FFF4E6'],['#3B3F45','#24272B','#D9A566'],['#B9B4AA','#8E887C','#FFFFFF'],['#F1E6D2','#D8C29C','#FFFFFF'],['#6B432A','#472A19','#D8B08C'],['#E39A54','#C67A35','#FFFFFF']];
const O='#16211B',ln=`stroke="${O}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"`;
const EYES=`<circle cx="37" cy="46" r="4.6" fill="${O}"/><circle cx="63" cy="46" r="4.6" fill="${O}"/><circle cx="38.600" cy="44.300" r="1.500" fill="#fff"/><circle cx="64.600" cy="44.300" r="1.500" fill="#fff"/>`;
const SUIT={
pirate:{name:'Пират',back:`<path d="M10 112C10 90 28 81 50 81C72 81 90 90 90 112Z" fill="#F6F1E4" ${ln}/><path d="M13 97Q50 84 87 97L89 105Q50 92 11 105Z" fill="#D8362F"/><path d="M27 84Q50 98 73 84L70 93Q50 104 30 93Z" fill="#D8362F" ${ln}/>`,
front:`<path d="M22 36Q50 26 79 40" fill="none" stroke="${O}" stroke-width="3"/><path d="M54 40Q64 34 73 42Q74 54 63 55Q53 53 54 40Z" fill="${O}"/>
<path d="M4 27C14 27 20 21 25 9C32 -6 68 -6 75 9C80 21 86 27 96 27C88 38 70 33 50 33C30 33 12 38 4 27Z" fill="#26303A" ${ln}/><path d="M9 29C28 33 34 27 50 27C66 27 72 33 91 29" fill="none" stroke="#FFC83D" stroke-width="3" stroke-linecap="round"/>
<g fill="#FFF8EA"><path d="M39 8L61 18" stroke="#FFF8EA" stroke-width="4"/><path d="M61 8L39 18" stroke="#FFF8EA" stroke-width="4"/><circle cx="38" cy="6" r="2.8"/><circle cx="36.500" cy="9.500" r="2.800"/><circle cx="62" cy="6" r="2.800"/><circle cx="63.500" cy="9.500" r="2.800"/><circle cx="38" cy="20" r="2.800"/><circle cx="36.500" cy="16.500" r="2.800"/><circle cx="62" cy="20" r="2.800"/><circle cx="63.500" cy="16.500" r="2.800"/></g>`},
dino:{name:'Динозавр',back:`<path d="M8 112C8 92 22 78 50 78C78 78 92 92 92 112Z" fill="#4FB862" ${ln}/><path d="M34 112Q36 92 50 90Q64 92 66 112Z" fill="#D9F2A8"/>
<g fill="#FF8A3D" ${ln}><path d="M8 34L-4 24L15 18Z"/><path d="M19 15L15 0L33 5Z"/><path d="M40 2L50 -12L60 2Z"/><path d="M67 5L85 0L81 15Z"/><path d="M85 18L104 24L92 34Z"/></g>
<path d="M50 -2C82 -2 98 20 95 48C93 74 74 92 50 92C26 92 7 74 5 48C2 20 18 -2 50 -2Z" fill="#4FB862" ${ln}/><circle cx="33" cy="9" r="3.500" fill="#2F8B45"/><circle cx="70" cy="10" r="4.500" fill="#2F8B45"/><circle cx="12" cy="62" r="3.500" fill="#2F8B45"/><circle cx="88" cy="60" r="3" fill="#2F8B45"/>`,
front:`<g fill="#fff" stroke="${O}" stroke-width="1.800" stroke-linejoin="round"><path d="M27 17L31 27L38 14Z"/><path d="M38 14L44 25L50 13Z"/><path d="M50 13L56 25L62 14Z"/><path d="M62 14L69 27L73 17Z"/></g><path d="M24 18Q50 8 76 18" fill="none" stroke="#2F8B45" stroke-width="4" stroke-linecap="round"/>`},
astro:{name:'Космонавт',back:`<path d="M6 112C6 92 22 82 50 82C78 82 94 92 94 112Z" fill="#EEF2F5" ${ln}/><rect x="58" y="98" width="20" height="14" rx="3" fill="#38B6FF" ${ln}/><circle cx="28" cy="104" r="5" fill="#FF6B2C" ${ln}/><rect x="0" y="36" width="12" height="26" rx="5" fill="#FF6B2C" ${ln}/><rect x="88" y="36" width="12" height="26" rx="5" fill="#FF6B2C" ${ln}/><circle cx="50" cy="46" r="46" fill="#1E3A56"/>`,
over:`<circle cx="50" cy="46" r="46" fill="#9BDCFF" fill-opacity=".16"/><circle cx="50" cy="46" r="46" fill="none" stroke="${O}" stroke-width="9"/><circle cx="50" cy="46" r="46" fill="none" stroke="#EEF2F5" stroke-width="5.500"/><path d="M15 38Q20 18 38 11" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/><circle cx="14" cy="49" r="2.600" fill="#fff" opacity=".9"/><path d="M18 86Q50 102 82 86L84 94Q50 110 16 94Z" fill="#FF6B2C" ${ln}/>`},
alien:{name:'Инопланетянин',fur:['#7FE36B','#3FA653','#D3FBB4'],back:`<g fill="none" stroke="#3FA653" stroke-width="4.500" stroke-linecap="round"><path d="M42 24Q40 4 26 -3"/><path d="M58 24Q60 4 74 -3"/></g><circle cx="25" cy="-4" r="7" fill="#FF5CD6" ${ln}/><circle cx="75" cy="-4" r="7" fill="#FF5CD6" ${ln}/><circle cx="23" cy="-6" r="2" fill="#fff"/><circle cx="73" cy="-6" r="2" fill="#fff"/><path d="M12 112C12 92 28 80 50 80C72 80 88 92 88 112Z" fill="#6B3FD4" ${ln}/><path d="M50 112L38 88L50 94L62 88Z" fill="#FFC83D" ${ln}/>`,
eyes:`<g fill="${O}"><path d="M24 41Q36 33 45 50Q32 60 24 41Z"/><path d="M76 41Q64 33 55 50Q68 60 76 41Z"/></g><circle cx="33" cy="44" r="3" fill="#fff"/><circle cx="66" cy="44" r="3" fill="#fff"/><circle cx="38" cy="49" r="1.500" fill="#FF5CD6"/><circle cx="62" cy="49" r="1.500" fill="#FF5CD6"/><ellipse cx="50" cy="30" rx="6.500" ry="7.500" fill="#fff" ${ln}/><circle cx="50" cy="31" r="3.600" fill="#6B3FD4"/><circle cx="51.200" cy="29.800" r="1.200" fill="#fff"/>`,
front:`<circle cx="30" cy="62" r="2.200" fill="#3FA653"/><circle cx="70" cy="62" r="2.200" fill="#3FA653"/><circle cx="28" cy="33" r="2.600" fill="#3FA653"/><circle cx="72" cy="33" r="2.600" fill="#3FA653"/>`}
};
// a, b — граница (переход от одного цвета к другому), f — тёмная заливка
const COLOR={moon:{name:'Луна',a:'#FFFFFF',b:'#AEBBD6',f:'#3E4658'},lava:{name:'Лава',a:'#FFB02E',b:'#FF2D1F',f:'#5E0F07'},aurora:{name:'Сияние',a:'#3BFFB0',b:'#A45CFF',f:'#123F4A'},sunset:{name:'Закат',a:'#FFC46B',b:'#FF4FA0',f:'#5C1F3F'},space:{name:'Космос',a:'#7C5CFF',b:'#FF5CD6',f:'#120B2E'}};
// плитка 48 на 48, рисуется цветом границы
const PATTERN={
paws:{name:'Лапки',draw(c){for(const[x,y,r]of[[13,14,-.3],[37,38,.3]]){c.save();c.translate(x,y);c.rotate(r);paw(c,1);c.restore()}}},
bones:{name:'Косточки',draw(c){for(const[x,y,r]of[[13,13,-.6],[37,37,.6]]){c.save();c.translate(x,y);c.rotate(r);bon(c,1);c.restore()}}},
tiger:{name:'Тигр',draw(c){c.lineWidth=7;c.lineCap='butt';c.beginPath();for(const d of[-48,-24,0,24,48]){c.moveTo(d-6,54);c.lineTo(d+54,-6)}c.stroke()}},
crops:{name:'Круги на полях',draw(c){c.lineWidth=2.6;for(const r of[5,11,17]){c.beginPath();c.arc(24,24,r,0,7);c.stroke()}for(const[x,y]of[[2,2],[46,2],[2,46],[46,46]]){c.beginPath();c.arc(x,y,3,0,7);c.fill()}}}};
const paw=(c,s)=>{c.beginPath();c.ellipse(0,3.5*s,5*s,4.2*s,0,0,7);for(const[x,y]of[[-6,-2],[-2.2,-5.5],[2.2,-5.5],[6,-2]]){c.moveTo(x*s+2*s,y*s);c.ellipse(x*s,y*s,2*s,2.6*s,0,0,7)}c.fill()};
const bon=(c,s)=>{c.beginPath();c.rect(-7*s,-2*s,14*s,4*s);for(const x of[-7,7])for(const y of[-2.6,2.6]){c.moveTo(x*s+3.4*s,y*s);c.arc(x*s,y*s,3.4*s,0,7)}c.fill('nonzero')};
const star=(c,r)=>{c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?r*.36:r;c.lineTo(Math.sin(a)*q,-Math.cos(a)*q)}c.closePath();c.fill()};
// каждые step пикселей пути: at(c, угол, номер, цвет)
const TRAIL={
steps:{name:'Лапки',step:15,at(c,a,i,col){c.rotate(a+Math.PI/2);c.translate(i%2?6:-6,0);c.fillStyle='#0B1A14';paw(c,1.35);c.fillStyle=col;paw(c,1.05)}},
stars:{name:'Звёзды',step:17,line:.35,at(c,a,i,col){c.translate(0,i%2?5:-5);c.rotate(i);c.shadowColor=col;c.shadowBlur=8;c.fillStyle=i%3?'#FFF6C9':col;star(c,i%3?8:11)}},
rainbow:{name:'Радуга',bands:['#FF4B4B','#FFA62E','#FFE94A','#46DB6B','#3FA9FF','#A565FF']}};
const dog=(fur,ears,suit)=>{const s=SUIT[suit]||{},[f,e,m]=s.fur||FUR[fur]||FUR[0],up=ears===1;
return `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="-10 -16 120 120">${s.back||''}${up?`<path d="M27 40L24 8Q38 12 47 26ZM73 40L76 8Q62 12 53 26Z" fill="${e}"/>`:''}<path d="M50 20C69 20 77 34 76 50C75 70 64 84 50 84C36 84 25 70 24 50C23 34 31 20 50 20Z" fill="${f}"/><path d="M50 22C54 30 55 42 58 50C68 54 68 78 50 79C32 78 32 54 42 50C45 42 46 30 50 22Z" fill="${m}"/>${up?'':`<path d="M36 22C22 20 13 32 14 50C15 63 24 66 27 56C29 46 30 34 36 22ZM64 22C78 20 87 32 86 50C85 63 76 66 73 56C71 46 70 34 64 22Z" fill="${e}"/>`}${s.eyes||EYES}<path d="M43 57Q50 53 57 57Q56 64 50 65Q44 64 43 57Z" fill="${O}"/><path d="M50 65V69M50 69Q45 75 40 71M50 69Q55 75 60 71" fill="none" stroke="${O}" stroke-width="2.200" stroke-linecap="round"/>${s.front||''}${s.over||''}</svg>`};
window.ART={dog,suit:SUIT,color:COLOR,pattern:PATTERN,trail:TRAIL};
}
