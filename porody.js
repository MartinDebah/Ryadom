/* Породы «Рядом». Строка: код;название;склад;цвета;рисунок шерсти;отличия от склада.
   Склад задаёт сложение, отличия поправляют его. Как это рисуется, см. risunok.js */
window.PORODY=(()=>{
const TYPE={ // leg лапы, dep грудь, len длина, tuck подтянутый живот, neck/nt шея, hs голова, mz/md морда, bulk костяк, sz рост
spitz:{leg:.95,dep:1.02,len:.98,tuck:.25,neck:.75,nt:1.2,hs:1.06,mz:.72,md:.88,bulk:1,sz:.9,ear:'prick',coat:'double',tail:'curl'},
shep:{leg:.96,dep:1,len:1.14,tuck:.35,neck:.95,nt:1.12,hs:.96,mz:.95,md:.9,bulk:1,sz:1,ear:'prick',coat:'double',tail:'sabre'},
coll:{leg:.95,dep:1,len:1.12,tuck:.35,neck:.95,nt:1.15,hs:.92,mz:.92,md:.8,bulk:.92,sz:.9,ear:'semi',coat:'long',tail:'plume'},
hound:{leg:.95,dep:1.02,len:1.1,tuck:.45,neck:.95,nt:1,hs:.98,mz:.92,md:1.08,bulk:1,sz:.88,ear:'long',coat:'smooth',tail:'up'},
sight:{leg:1.24,dep:.96,len:1.1,tuck:1.1,neck:1.25,nt:.72,hs:.78,mz:1.22,md:.68,bulk:.74,sz:1.08,ear:'rose',coat:'smooth',tail:'whip'},
bull:{leg:.62,dep:1.16,len:1.04,tuck:.25,neck:.5,nt:1.5,hs:1.34,mz:.3,md:1.35,bulk:1.4,sz:.68,ear:'rose',coat:'smooth',tail:'stub'},
mast:{leg:.92,dep:1.2,len:1.12,tuck:.25,neck:.7,nt:1.42,hs:1.18,mz:.56,md:1.36,bulk:1.35,sz:1.16,ear:'drop',coat:'smooth',tail:'sabre'},
staff:{leg:.84,dep:1.1,len:1.04,tuck:.5,neck:.75,nt:1.28,hs:1.14,mz:.6,md:1.16,bulk:1.18,sz:.8,ear:'rose',coat:'smooth',tail:'whip'},
terr:{leg:.86,dep:.95,len:1,tuck:.4,neck:.9,nt:1,hs:1.08,mz:.85,md:.85,bulk:.9,sz:.66,ear:'button',coat:'smooth',tail:'up'},
wire:{leg:.88,dep:.98,len:1,tuck:.3,neck:.9,nt:1.08,hs:1.06,mz:.92,md:1,bulk:1,sz:.7,ear:'button',coat:'wire',tail:'up'},
retr:{leg:.94,dep:1.08,len:1.1,tuck:.35,neck:.9,nt:1.15,hs:1.04,mz:.82,md:1.12,bulk:1.1,sz:1,ear:'drop',coat:'smooth',tail:'sabre'},
point:{leg:1.08,dep:1.02,len:1.05,tuck:.65,neck:1.05,nt:1,hs:.96,mz:1,md:1.05,bulk:.96,sz:1.04,ear:'drop',coat:'smooth',tail:'str'},
sett:{leg:1.04,dep:1.02,len:1.1,tuck:.6,neck:1.05,nt:1.02,hs:.94,mz:1.02,md:1,bulk:.95,sz:1.04,ear:'long',coat:'feather',tail:'plume'},
span:{leg:.78,dep:1.02,len:1.04,tuck:.35,neck:.9,nt:1.1,hs:1.08,mz:.8,md:1.1,bulk:1.02,sz:.74,ear:'long',coat:'feather',tail:'sabre'},
toy:{leg:.78,dep:.88,len:.98,tuck:.4,neck:.8,nt:.95,hs:1.42,mz:.46,md:.74,bulk:.8,sz:.48,ear:'drop',coat:'smooth',tail:'up'},
poo:{leg:1.02,dep:1,len:.96,tuck:.4,neck:1.05,nt:1.05,hs:1.02,mz:1,md:.8,bulk:.95,sz:.8,ear:'puff',coat:'curly',tail:'pom'},
dach:{leg:.36,dep:.92,len:1.55,tuck:.3,neck:.9,nt:1.05,hs:1.1,mz:1.05,md:.86,bulk:1,sz:.58,ear:'long',coat:'smooth',tail:'sabre'},
shag:{leg:.86,dep:1.08,len:1.06,tuck:0,neck:.7,nt:1.3,hs:1.14,mz:.62,md:1.15,bulk:1.15,sz:.9,ear:'drop',coat:'shaggy',tail:'plume'},
lsil:{leg:.6,dep:.94,len:1.1,tuck:0,neck:.8,nt:1.1,hs:1.34,mz:.46,md:.9,bulk:.95,sz:.54,ear:'drop',coat:'silk',tail:'over'}};
const C={w:'#F8F1E3',cr:'#EFDCB6',go:'#DDA558',re:'#C06A33',fo:'#D98A43',fa:'#DDB581',br:'#80502F',li:'#6D432D',bk:'#3A3534',gr:'#8E949A',bl:'#737F8D',si:'#C6C8C5',sa:'#A58A67',ap:'#E9B57F',ta:'#C78345',ma:'#8E3F25',pk:'#C79A8C',sl:'#59606C',ch:'#5A3827',sp:'#B79C73',ye:'#EBCB8B',lc:'#A996CF',mn:'#9CCBB3',ro:'#E3A0A8',sk:'#8DBBDD',le:'#F0D674',vi:'#6A5796',tl:'#3F8480',co:'#E58A72'};
const D=`
corgi;Вельш-корги пемброк;spitz;fo,w;bib;leg=.42,len=1.4,sz=.62,ear=bat,tail=stub,hs=1.16,mz=.78
corgik;Вельш-корги кардиган;spitz;sl,w,ta;tri;leg=.42,len=1.48,sz=.64,ear=bat,tail=plume,hs=1.14,mz=.8
taksa;Такса;dach;bk,ta;tan;
taksad;Такса длинношёрстная;dach;re,ma;ears;coat=feather,tail=plume
taksaj;Такса жесткошёрстная;dach;sa,sp;grey;coat=wire
beagle;Бигль;hound;ta,bk,w;hound;sz=.68,leg=.8
jack;Джек-рассел-терьер;terr;w,ta;head;leg=.74,sz=.56
parson;Парсон-рассел-терьер;terr;w,ta;head;leg=.98,sz=.64
pug;Мопс;bull;fa,bk;mask;sz=.54,leg=.66,ear=button,tail=curl,hs=1.36,mz=.2,bulk=1.05,wrk=1
lab;Лабрадор-ретривер;retr;ye;;tail=otter
gold;Золотистый ретривер;retr;go,cr;feat;coat=feather,tail=plume
flat;Прямошёрстный ретривер;retr;bk;;coat=feather,tail=plume,mz=.95
curlr;Курчавошёрстный ретривер;retr;li;;coat=curls,mz=.95
toller;Новошотландский ретривер;retr;fo,w;bib;coat=feather,tail=plume,sz=.84
chesa;Чесапик-бей-ретривер;retr;br;;coat=waves
gsd;Немецкая овчарка;shep;ta,bk;saddle;slope=1
gsdl;Восточноевропейская овчарка;shep;sa,bk;saddle;sz=1.08,leg=1.02
gsdw;Белая швейцарская овчарка;shep;w;;coat=long
malin;Малинуа;shep;ta,bk;mask;coat=smooth,leg=1.02,len=1.04
terv;Тервюрен;shep;ta,bk;mask;coat=long,len=1.04,tail=plume
gron;Грюнендаль;shep;bk;;coat=long,len=1.04,tail=plume
laken;Лакенуа;shep;fa,sa;grey;coat=wire,len=1.04
dutch;Голландская овчарка;shep;sa,bk;brind;coat=smooth,len=1.06
bully;Американский булли;staff;bl,w;bib;leg=.58,dep=1.24,hs=1.42,bulk=1.55,nt=1.6,sz=.72,mz=.44
bullyxl;Американский булли XL;staff;fa,w;bib;leg=.8,dep=1.22,hs=1.32,bulk=1.45,nt=1.5,sz=.94,mz=.5
amstaff;Американский стаффордширский терьер;staff;bl,w;bib;sz=.86
staff;Стаффордширский бультерьер;staff;re,w;bib;leg=.72,sz=.7,hs=1.22
pit;Американский питбультерьер;staff;br,w;bib;leg=.96,bulk=1.05,sz=.86
bulter;Бультерьер;staff;w,bk;eye;ear=prick,mz=1.06,md=1.2,egg=1,sz=.82
minibul;Миниатюрный бультерьер;staff;w,ta;eye;ear=prick,mz=1.02,md=1.2,egg=1,sz=.58,leg=.7
bulldog;Английский бульдог;bull;w,ta;pat;leg=.5,dep=1.26,hs=1.46,bulk=1.6,wrk=1
french;Французский бульдог;bull;fa,bk;mask;ear=bat,sz=.56,leg=.7,bulk=1.2
ambul;Американский бульдог;staff;w,br;pat;sz=1,hs=1.24,bulk=1.32
boston;Бостон-терьер;bull;bk,w;bib;ear=bat,leg=.88,bulk=.98,nt=1.05,sz=.6,dep=1
cane;Кане-корсо;mast;sl;;leg=1,tuck=.5
neap;Мастино наполетано;mast;bl;;wrk=1,md=1.6,hs=1.28
bulmas;Бульмастиф;mast;fa,bk;mask;
engmas;Английский мастиф;mast;fa,bk;mask;sz=1.3,wrk=1
bordo;Бордоский дог;mast;re,ma;mask;hs=1.32,wrk=1
tibmas;Тибетский мастиф;mast;bk,ta;tan;coat=long,tail=over,sz=1.2
spmas;Испанский мастиф;mast;fa,bk;mask;wrk=1,sz=1.28
dogo;Аргентинский дог;mast;w;;leg=1.02,tuck=.55,sz=1.06,bulk=1.15
presa;Канарский дог;mast;sa,bk;brind;
fila;Фила бразилейро;mast;fa,bk;mask;ear=long,wrk=1
tosa;Тоса-ину;mast;re,ma;mask;leg=1
boer;Бурбуль;mast;fa,bk;mask;sz=1.22
boxer;Боксёр;mast;ta,bk,w;boxer;leg=1.08,tuck=.7,sz=.98,bulk=1.05,mz=.38,nt=1.1,neck=1,tail=stub
dane;Немецкий дог;mast;fa,bk;mask;leg=1.24,tuck=.9,sz=1.42,bulk=1,neck=1.25,nt=1.02,mz=.9,md=1.25,hs=.94
danem;Немецкий дог мраморный;mast;w,bk;blot;leg=1.24,tuck=.9,sz=1.42,bulk=1,neck=1.25,nt=1.02,mz=.9,md=1.25,hs=.94
rott;Ротвейлер;mast;bk,ta;tan;sz=1.04,mz=.66,bulk=1.22
dober;Доберман;point;bk,ta;tan;leg=1.16,ear=crop,neck=1.2,tail=whip,mz=1.08,md=.88
doberb;Доберман коричневый;point;li,ta;tan;leg=1.16,ear=drop,neck=1.2,tail=whip,mz=1.08,md=.88
minpin;Цвергпинчер;toy;re;;ear=crop,leg=1.1,mz=.8,hs=1.15,tuck=.8,sz=.44
pinch;Немецкий пинчер;point;re;;ear=button,sz=.76
zwer;Цвергшнауцер;wire;gr,si;schn;sz=.56
mitt;Миттельшнауцер;wire;gr,si;schn;sz=.78,leg=.98
riz;Ризеншнауцер;wire;bk;;sz=1.1,leg=1.04
brt;Русский чёрный терьер;wire;bk;;sz=1.16,leg=1,bulk=1.25,coat=shaggy
aire;Эрдельтерьер;wire;ta,bk;saddle;sz=.94,leg=1.04
foxs;Фокстерьер гладкошёрстный;terr;w,bk;head;leg=1,mz=1
foxw;Фокстерьер жесткошёрстный;wire;w,ta;head;sz=.62,leg=1,mz=1
welsht;Вельштерьер;wire;ta,bk;saddle;sz=.62
lake;Лейкленд-терьер;wire;ta,bk;saddle;sz=.6
irisht;Ирландский терьер;wire;re;;sz=.74,leg=1.06
kerry;Керри-блю-терьер;wire;bl;;coat=curls,sz=.78,leg=1
wheat;Пшеничный терьер;wire;ap;;coat=shaggy,sz=.78
westie;Вест-хайленд-уайт-терьер;wire;w;;ear=prick,leg=.6,sz=.54,hs=1.3,mz=.6
scot;Скотчтерьер;wire;bk;;ear=prick,leg=.44,len=1.2,sz=.54,hs=1.2,mz=1.05
cairn;Керн-терьер;wire;sa,bk;grey;ear=prick,leg=.64,sz=.52,hs=1.22,mz=.6
norw;Норвич-терьер;wire;re;;ear=prick,leg=.6,sz=.48,hs=1.2,mz=.62
norf;Норфолк-терьер;wire;re;;leg=.6,sz=.48,hs=1.2,mz=.62
border;Бордер-терьер;wire;sa,bk;grey;leg=.9,sz=.58,mz=.62
sealy;Силихем-терьер;wire;w;;leg=.44,len=1.24,sz=.54
dandy;Денди-динмонт-терьер;wire;bl,si;schn;leg=.42,len=1.4,sz=.52,ear=long
skye;Скайтерьер;lsil;gr;;len=1.45,ear=wing,leg=.44,sz=.58
bedl;Бедлингтон-терьер;poo;si;;ear=long,sz=.68,mz=1,tuck=.9,tail=whip
manch;Манчестер-терьер;terr;bk,ta;tan;leg=1.05,mz=1,tuck=.8,tail=whip
austt;Австралийский терьер;wire;bl,ta;tan;ear=prick,leg=.58,len=1.15,sz=.5
silky;Шелковистый терьер;lsil;bl,ta;yorkie;ear=prick,mz=.6
yorkie;Йоркширский терьер;lsil;sl,ta;yorkie;ear=prick,sz=.42
biewer;Бивер-терьер;lsil;w,bk;pat;ear=prick,sz=.42
toyter;Русский той;toy;bk,ta;tan;ear=bat,leg=1.12,sz=.4
toylong;Русский той длинношёрстный;toy;re;;ear=wing,leg=1.12,sz=.4,coat=feather
czecht;Чешский терьер;wire;gr;;leg=.46,len=1.3,sz=.56,ear=drop
jagd;Ягдтерьер;terr;bk,ta;tan;coat=wire,sz=.66
husky;Сибирский хаски;spitz;sl,w;husky;leg=1.04,sz=.94,tail=sickle,eye=blue
malam;Аляскинский маламут;spitz;sl,w;husky;sz=1.12,bulk=1.2,dep=1.1,tail=over
samo;Самоедская собака;spitz;w;;coat=long,tail=over
klee;Аляскинский кли-кай;spitz;gr,w;husky;sz=.58,eye=blue
laikaw;Западносибирская лайка;spitz;sa,w;ura;leg=1.04
laikar;Русско-европейская лайка;spitz;bk,w;bib;sz=.88
laikae;Восточносибирская лайка;spitz;bk,ta;tan;sz=1
laikak;Карело-финская лайка;spitz;fo,cr;ura;sz=.72
laikan;Ненецкая оленегонная лайка;spitz;gr,w;ura;coat=long,sz=.76
laikay;Якутская лайка;spitz;w,sl;head;coat=long,sz=.92
laikas;Самоедская лайка;spitz;w;;sz=.86
akita;Акита-ину;spitz;fo,w;ura;sz=1.06,bulk=1.15,mz=.66
akitaam;Американская акита;spitz;sa,bk;mask;sz=1.14,bulk=1.25,hs=1.14
shiba;Сиба-ину;spitz;fo,w;ura;sz=.66,mz=.62
shibab;Сиба-ину чёрно-подпалая;spitz;bk,ta,w;tri;sz=.66,mz=.62
kai;Кай-кен;spitz;sa,bk;brind;sz=.8
hokk;Хоккайдо;spitz;w;;sz=.82
kishu;Кисю;spitz;w;;sz=.84,coat=smooth
shikoku;Сикоку;spitz;sa,cr;ura;sz=.84
jindo;Корейский чиндо;spitz;ye;;coat=smooth,sz=.86,tail=sickle
chow;Чау-чау;spitz;re;;coat=long,hs=1.24,mz=.4,md=1.25,sz=.84,bulk=1.3,tail=over,wrk=1,ear=tiny
euras;Евразиер;spitz;ta,bk;mask;coat=long,tail=over
pom;Померанский шпиц;spitz;fo,cr;feat;coat=puffy,sz=.42,hs=1.24,mz=.42,ear=tiny,leg=.78,tail=over
klein;Немецкий малый шпиц;spitz;w;;coat=puffy,sz=.54,mz=.56,ear=tiny,tail=over
wolfsp;Кеесхонд;spitz;gr,bk;mask;coat=puffy,sz=.78,ear=tiny,tail=over
japsp;Японский шпиц;spitz;w;;coat=puffy,sz=.58,tail=over
finsp;Финский шпиц;spitz;fo;;sz=.7
volp;Вольпино итальяно;spitz;w;;coat=puffy,sz=.5,tail=over,ear=tiny
schip;Шипперке;spitz;bk;;sz=.54,tail=stub
elk;Норвежский элкхунд;spitz;gr,bk;mask;sz=.82
lunde;Норвежский лундехунд;spitz;fo,w;bib;sz=.6,coat=smooth
buhund;Норвежский бухунд;spitz;ye;;sz=.74
iceland;Исландская собака;spitz;fo,w;bib;coat=long,sz=.74,tail=over
lapp;Финский лаппхунд;spitz;bk,ta,w;tri;coat=long,sz=.82,tail=over
greend;Гренландская собака;spitz;gr,w;husky;sz=1.02
canesk;Канадская эскимосская собака;spitz;w,sl;head;coat=long,sz=1.02
collie;Бордер-колли;coll;bk,w;bib;
colliem;Бордер-колли мраморный;coll;gr,sl,w;merle;eye=blue
rough;Колли длинношёрстный;coll;fo,w;bib;sz=1,mz=1.15,coat=mane
smoothc;Колли короткошёрстный;coll;fo,w;bib;sz=1,mz=1.15,coat=smooth,tail=sabre
sheltie;Шелти;coll;fo,w;bib;sz=.62,coat=mane,mz=.95
aussie;Австралийская овчарка;coll;gr,sl,w,ta;merle;tail=stub,ear=button,eye=blue
aussiem;Миниатюрная американская овчарка;coll;gr,sl,w,ta;merle;tail=stub,ear=button,sz=.66
kelpie;Австралийский келпи;shep;br;;coat=smooth,sz=.8
heeler;Австралийский хилер;shep;bl,sl,ta;heel;coat=smooth,sz=.78,bulk=1.15,leg=.86
koolie;Австралийский кули;shep;gr,sl,w;merle;coat=smooth,sz=.84
bearded;Бородатая колли;shag;gr,w;bib;leg=.94,sz=.86,ear=drop
bobtail;Бобтейл;shag;gr,w;half;sz=1.04,tail=stub
briard;Бриар;shag;ta;;sz=1.04,leg=1
beauce;Босерон;shep;bk,ta;tan;coat=smooth,ear=button,sz=1.08
picard;Пикардийская овчарка;shep;fa,sa;grey;coat=wire
pyrs;Пиренейская овчарка;shag;fa;;sz=.68
schap;Схапендус;shag;gr,w;bib;sz=.76
puli;Пули;shag;bk;;coat=cord,sz=.66,tail=over
komon;Комондор;shag;w;;coat=cord,sz=1.16
pumi;Пуми;wire;gr;;coat=curls,ear=semi,sz=.68
mudi;Муди;spitz;bk;;coat=waves,sz=.72,mz=.85
berga;Бергамская овчарка;shag;gr;;coat=cord,sz=.96
catal;Каталонская овчарка;shag;fa;;sz=.84
pons;Польская низинная овчарка;shag;w,gr;pat;sz=.76
podhal;Польская подгалянская овчарка;mast;w;;coat=long,tail=plume,md=1.1,mz=.72
marem;Мареммо-абруццкая овчарка;mast;w;;coat=long,tail=plume,md=1,mz=.76
kuvas;Кувас;mast;w;;coat=waves,tail=plume,md=1,mz=.8
pyr;Пиренейская горная собака;mast;w;;coat=long,tail=plume,sz=1.26,mz=.7
cao;Среднеазиатская овчарка (алабай);mast;w,ta;pat;ear=tiny2,coat=double,sz=1.24,tail=sabre
kavk;Кавказская овчарка;mast;gr,bk;mask;ear=tiny2,coat=long,sz=1.26,tail=over
yuzh;Южнорусская овчарка;shag;w;;sz=1.16,leg=1
mosc;Московская сторожевая;mast;w,re;bern;coat=long,sz=1.26
kangal;Кангал;mast;fa,bk;mask;leg=1.06,sz=1.24,md=1.15,tail=curl
akbash;Акбаш;mast;w;;leg=1.08,sz=1.18,md=1.05,tail=curl
sarpl;Шарпланинская овчарка;mast;gr;;coat=long,md=1.1,tail=plume
tornj;Торньяк;mast;w,bk;pat;coat=long,md=1,tail=over
karst;Крашская овчарка;mast;gr,bk;mask;coat=long,md=1.05,tail=plume
estre;Эштрельская овчарка;mast;fa,bk;mask;coat=long,md=1.1
bernard;Сенбернар;mast;w,re;bern;coat=long,sz=1.32,hs=1.22,md=1.5
bernese;Бернский зенненхунд;mast;bk,w,ta;tri;coat=long,tail=plume,md=1.1,mz=.72
gsm;Большой швейцарский зенненхунд;mast;bk,w,ta;tri;md=1.1,mz=.74
appen;Аппенцеллер зенненхунд;shep;bk,w,ta;tri;ear=button,tail=curl,coat=smooth,sz=.84
entle;Энтлебухер зенненхунд;shep;bk,w,ta;tri;ear=button,tail=stub,coat=smooth,sz=.72,leg=.72
newf;Ньюфаундленд;mast;bk;;coat=long,tail=plume,sz=1.24,md=1.3
newfb;Ландсир;mast;w,bk;pat;coat=long,tail=plume,sz=1.26,leg=1.02
leon;Леонбергер;mast;go,bk;mask;coat=mane,tail=plume,sz=1.24,md=1.15,mz=.74
hova;Ховаварт;retr;bk,ta;tan;coat=long,tail=plume,sz=1.02
poodle;Пудель большой;poo;bk;;sz=.98,leg=1.12
poodlem;Пудель малый;poo;w;;
poodlet;Пудель миниатюрный;poo;ap;;sz=.56,hs=1.14
poodley;Той-пудель;poo;re;;sz=.44,hs=1.24,mz=.8
bichon;Бишон фризе;lsil;w;;coat=curly,sz=.52,tail=over,ear=puff
malt;Мальтийская болонка;lsil;w;;sz=.44
bolon;Русская цветная болонка;lsil;ta,cr;feat;coat=curls,sz=.46
bologn;Болоньез;lsil;w;;coat=curls,sz=.5
havan;Гаванский бишон;lsil;cr,ta;pat;sz=.52
coton;Котон-де-тулеар;lsil;w,cr;head;sz=.52
lion;Малая львиная собака;lsil;cr;;coat=lion,sz=.58,leg=.84
odis;Одис;lsil;w;;coat=curls,sz=.62,leg=.76
shih;Ши-тцу;lsil;w,go;pat;mz=.24,sz=.52
lhasa;Лхаса апсо;lsil;go,cr;feat;sz=.54
tibter;Тибетский терьер;shag;w,gr;pat;sz=.7
tibsp;Тибетский спаниель;toy;go,cr;feat;coat=feather,len=1.16,leg=.62,tail=over,sz=.52
peke;Пекинес;lsil;go,bk;mask;mz=.12,leg=.42,coat=mane,sz=.5,hs=1.42
chin;Японский хин;toy;w,bk;part;mz=.14,coat=feather,tail=over,sz=.46
caval;Кавалер-кинг-чарльз-спаниель;span;w,re;part;sz=.56,mz=.5,hs=1.18
kingch;Кинг-чарльз-спаниель;span;bk,ta;tan;sz=.52,mz=.2,hs=1.26
papil;Папийон;toy;w,re;part;ear=wing,coat=feather,tail=over,sz=.46,mz=.56
phal;Фален;toy;w,bk;part;ear=long,coat=feather,tail=over,sz=.46,mz=.56
chihua;Чихуахуа;toy;fa,cr;ura;ear=bat,sz=.36,mz=.36,dome=1
chihual;Чихуахуа длинношёрстный;toy;re,cr;feat;ear=wing,sz=.37,mz=.36,coat=feather,tail=over,dome=1
affen;Аффенпинчер;wire;bk;;sz=.46,mz=.26,hs=1.3,coat=shaggy,ear=button
griff;Брюссельский гриффон;wire;re;;sz=.46,mz=.18,hs=1.32
brab;Пти-брабансон;bull;re,bk;mask;sz=.44,leg=.86,bulk=.85,nt=1,ear=button,tail=up
crest;Китайская хохлатая;toy;pk,w;crest;coat=hairless,ear=wing,leg=1.05,mz=.7,sz=.5
crestp;Китайская хохлатая паудер-пафф;lsil;w,gr;head;ear=wing,leg=.95,mz=.62,sz=.5
xolo;Ксолоитцкуинтли;point;sl;;ear=bat,coat=bare,sz=.8,tail=whip
peru;Перуанская голая собака;sight;sl;;ear=bat,coat=bare,sz=.92
amhair;Американский голый терьер;terr;pk,br;blot;ear=prick,coat=bare,sz=.6
dalm;Далматин;point;w,bk;spots;tail=whip
greyh;Грейхаунд;sight;bl;;
whip;Уиппет;sight;fa,w;bib;sz=.78
levr;Левретка;sight;gr;;sz=.52,hs=.92
borzoi;Русская псовая борзая;sight;w,go;pat;coat=feather,sz=1.24,mz=1.42,tail=plumed
horta;Хортая борзая;sight;bk,w;bib;sz=1.08
saluki;Салюки;sight;cr;;ear=longs,coat=feather,tail=plumed
afghan;Афганская борзая;sight;go,bk;mask;ear=longs,coat=silk,sz=1.12,tail=ring
azawakh;Азавак;sight;fa,w;bib;ear=drop,leg=1.34
sloughi;Слюги;sight;fa,bk;mask;ear=drop
galgo;Испанский гальго;sight;fa,bk;brind;
wolfh;Ирландский волкодав;sight;gr;;coat=wire,sz=1.46,bulk=.95,nt=.95,md=.85
deerh;Дирхаунд;sight;bl;;coat=wire,sz=1.3,bulk=.85
taigan;Тайган;sight;bk;;ear=longs,coat=feather,tail=ring
chart;Польский харт;sight;bk,ta;tan;sz=1.12,bulk=.85
phar;Фараонова собака;sight;re;;ear=bat,tuck=.8,mz=1,bulk=.82
cirneco;Чирнеко дель Этна;sight;ta;;ear=bat,sz=.78,mz=1
podenc;Поденко ибиценко;sight;w,re;pat;ear=bat,mz=1.05
podeng;Португальский поденго;terr;fa,w;bib;ear=bat,sz=.56,tail=sickle
basenji;Басенджи;spitz;re,w;bib;coat=smooth,sz=.68,leg=1.12,tail=curl,wrk=1,nt=.95,bulk=.85
rhod;Родезийский риджбек;point;ta;;ridge=1,sz=1.1,bulk=1.1
thair;Тайский риджбек;point;bl;;ridge=1,ear=prick,sz=.96
vizsla;Венгерская выжла;point;fo;;
vizslaw;Венгерская выжла жесткошёрстная;point;fo;;coat=wire
weim;Веймаранер;point;gr;;sz=1.08,eye=amber
kurz;Курцхаар;point;li,w;tick;tail=dock
draht;Дратхаар;point;li,w;tick;coat=wire,tail=dock
lang;Лангхаар;sett;li;;
pointer;Английский пойнтер;point;w,li;head;tail=whip
epanb;Бретонский эпаньоль;span;w,fo;head;leg=1.02,ear=drop,tail=stub
brittf;Французский бракк;point;w,li;tick;tail=dock
bracco;Итальянский бракк;point;w,fo;tick;ear=long,md=1.3
spin;Спиноне итальяно;point;w,ap;tick;coat=wire,md=1.25
kortha;Гриффон Кортальса;point;gr,li;tick;coat=wire
munst;Малый мюнстерлендер;sett;w,li;tick;sz=.86
munstb;Большой мюнстерлендер;sett;w,bk;tick;sz=.98
seti;Ирландский сеттер;sett;ma;;
setrw;Ирландский красно-белый сеттер;sett;w,ma;pat;
sete;Английский сеттер;sett;w,sl;belt;
setg;Шотландский сеттер (гордон);sett;bk,ta;tan;
cocker;Английский кокер-спаниель;span;go;;
cockera;Американский кокер-спаниель;span;cr;;sz=.66,dome=1,mz=.62,coat=silk
spring;Английский спрингер-спаниель;span;w,li;part;leg=.94,sz=.86
welshs;Вельш-спрингер-спаниель;span;w,re;part;leg=.9,sz=.82
russp;Русский охотничий спаниель;span;w,bk;part;leg=.84,sz=.76
clumb;Кламбер-спаниель;span;w,go;head;leg=.62,len=1.2,sz=.8,bulk=1.25,md=1.3
fields;Филд-спаниель;span;li;;len=1.16
sussex;Суссекс-спаниель;span;go,li;feat;leg=.6,len=1.2
irwat;Ирландский водяной спаниель;poo;li;;ear=long,tail=whip,sz=.96
portwat;Португальская водяная собака;poo;bk,w;bib;ear=drop,sz=.88,tail=plume
lagot;Лаготто романьоло;poo;w,br;head;ear=drop,sz=.74,mz=.7,tail=sabre
spwat;Испанская водяная собака;shag;br,w;bib;coat=cord,sz=.78
barbet;Барбет;shag;br;;coat=curls,sz=.92
basset;Бассет-хаунд;hound;w,ta,bk;houndp;leg=.36,len=1.45,sz=.72,hs=1.26,md=1.3,ear=xlong,bulk=1.4,wrk=1
blood;Бладхаунд;hound;ta,bk;saddle;sz=1.12,md=1.4,ear=xlong,wrk=1,nt=1.2
bassetf;Вандейский бассет-гриффон;hound;w,ap;pat;leg=.5,len=1.3,coat=wire,sz=.66
foxh;Английский фоксхаунд;hound;w,ta,bk;houndp;leg=1.04,sz=1
foxha;Американский фоксхаунд;hound;w,ta,bk;houndp;leg=1.1,sz=1
harr;Харриер;hound;ta,bk,w;hound;sz=.84
rusg;Русская гончая;hound;ta,bk;saddle;sz=.98,ear=drop
ruspg;Русская пегая гончая;hound;w,bk,ta;houndp;sz=.98,ear=drop
estg;Эстонская гончая;hound;bk,ta,w;hound;sz=.82
coon;Чёрно-подпалый кунхаунд;hound;bk,ta;tan;leg=1.1,sz=1.06
coonb;Голубой крапчатый кунхаунд;hound;w,sl;tick;leg=1.08,sz=1.02
coonr;Редбон-кунхаунд;hound;ma;;leg=1.08,sz=1.02
plott;Плотт-хаунд;hound;sa,bk;brind;leg=1.04,ear=drop
gascon;Голубая гасконская гончая;hound;w,sl;tick;ear=xlong,sz=1.02
slov;Словацкий копов;hound;bk,ta;tan;sz=.82
ogar;Польский огар;hound;ta,bk;saddle;sz=1
hanov;Ганноверская гончая;hound;ma,bk;mask;sz=.96
bavar;Баварская гончая;hound;re,bk;mask;sz=.84
drev;Древер;hound;ta,w;bib;leg=.46,len=1.35,sz=.62
otter;Оттерхаунд;hound;sa,bk;grey;coat=shaggy,sz=1.08
shar;Шарпей;mast;fa,bk;mask;ear=tiny2,sz=.84,mz=.6,md=1.55,hs=1.3,wrk=3,tail=curl
canaan;Ханаанская собака;spitz;ta,w;bib;coat=smooth,sz=.86
carol;Каролинская собака;spitz;ye;;coat=smooth,sz=.84,tail=sickle
dingo;Новогвинейская поющая собака;spitz;fo,w;bib;sz=.74,tail=plume
czwolf;Чехословацкий влчак;shep;gr,w;ura;leg=1.12,sz=1.08,eye=amber
saarl;Сарлосский влчак;shep;sa,cr;ura;leg=1.14,sz=1.1,eye=amber
tamas;Тамаскан;shep;gr,w;husky;sz=1.04,eye=amber
northi;Северная инуитская собака;shep;si,w;husky;sz=1.08,eye=amber
labrdl;Лабрадудль;shag;ap;;coat=curls,sz=.94
goldl;Голдендудль;shag;go;;coat=curls,sz=.94
cavap;Кавапу;lsil;ap;;coat=curls,sz=.54,leg=.76
cocka;Кокапу;lsil;br;;coat=curls,sz=.58,leg=.8
malti;Мальтипу;lsil;ap,w;feat;coat=curls,sz=.48,leg=.76
dvor;Дворняга рыжая;shep;fo,w;bib;ear=semi,sz=.82,tail=sickle,coat=smooth
dvorb;Дворняга чёрная;shep;bk,w;bib;ear=semi,sz=.84,tail=sickle
dvorp;Дворняга пятнистая;retr;w,br;pat;ear=button,sz=.84,tail=up
dvorg;Дворняга серая;shep;gr,cr;ura;ear=prick,sz=.86,tail=sickle
dvorl;Дворняга лохматая;shag;sa,cr;feat;sz=.76
metis;Метис маленький;terr;ta,w;bib;ear=semi,coat=wire,sz=.56,mz=.7
metisb;Метис крупный;mast;ta,bk;mask;ear=button,md=1.1,mz=.76,sz=1.06`;
const all={};
for(const r of D.trim().split('\n')){const[id,name,type,cols,mark,over]=r.split(';'),b={id,name,...TYPE[type],mark:mark||'',c:cols.split(',').map(k=>C[k])};
 for(const o of(over||'').split(',')){const[k,v]=o.split('=');if(k)b[k]=isNaN(+v)?v:+v}all[id]=b}
// ---------- Кланы: по ним решается, кто родится ----------
const CLAN={s:'Шпицы и лайки',o:'Пастухи',h:'Охотники',b:'Борзые',u:'Були',m:'Великаны',t:'Терьеры',y:'Крохи',k:'Кудрявые',l:'Коротколапые'},OF={spitz:'s',shep:'o',coll:'o',hound:'h',point:'h',sett:'h',retr:'h',span:'h',sight:'b',bull:'u',staff:'u',mast:'m',terr:'t',wire:'t',toy:'y',lsil:'y',poo:'k',shag:'k',dach:'l'};
for(const r of D.trim().split('\n')){const[id,,type]=r.split(';'),b=all[id];b.clan=b.leg<=.5&&!'uy'.includes(OF[type])?'l':OF[type]}
// ---------- Придуманные породы. код;название;сложение от двух складов;цвета;рисунок;отличия;рассказ. Код x+два клана, z — тайный рецепт ----------
const X=`
xso;Снежный Пастух;spitz+shep;w,sk;ura;coat=long,tail=plume,ear=prick,eye=blue;Пасёт сугробы и по одному приводит их домой.
xsh;Лисий Следопыт;spitz+hound;fo,w;bib;ear=bat,tail=plume,coat=double;Берёт след вчерашнего ужина даже через снегопад.
xsb;Полярная Стрела;spitz+sight;si,w;husky;tail=plumed,ear=prick,coat=feather,eye=blue;Прибегает раньше, чем её позвали.
xsu;Пухобуль;spitz+staff;ro,w;bib;coat=puffy,ear=tiny,tail=over,mz=.35,leg=.62;Сердится так мягко, что все идут его обнимать.
xsm;Облачный Медведь;spitz+mast;w,sk;feat;coat=puffy,ear=tiny,tail=over,sz=1.25,mz=.5;Когда он ложится спать, в городе туман.
xst;Колючий Лис;spitz+wire;co,cr;ura;coat=wire,ear=prick,tail=curl;Снаружи ёжик, внутри лисий план.
xsy;Зефирный Шпиц;spitz+toy;ro,w;feat;coat=puffy,ear=tiny,tail=over,sz=.4,mz=.36;Весит как облако, лает как звоночек.
xsk;Кудрявый Сугроб;spitz+poo;w,lc;feat;coat=curls,ear=tiny,tail=over,leg=.8;Зимой его находят только по носу.
xsl;Низкий Лис;spitz+dach;fo,w;ura;ear=bat,tail=plume,coat=double,leg=.4;Прячет хвост, но хвост всегда выдаёт.
xoh;Пастуший Нос;shep+hound;ta,sl,w;merle;ear=long,tail=sabre;Собирает стадо по запаху носков.
xob;Ветропас;coll+sight;sl,w;bib;coat=feather,tail=plumed,ear=semi;Пасёт ветер. Пока ни одного не упустил.
xou;Пастобуль;shep+staff;gr,sl,w;merle;ear=button,tail=stub,coat=smooth,eye=blue;Овцы слушаются, потому что он садится на дорогу.
xom;Горный Сторож;shep+mast;vi,cr;feat;coat=mane,ear=drop,tail=plume,sz=1.2;Охраняет горы. Горы до сих пор на месте.
xot;Бородатый Командир;shep+wire;bl,w;schn;coat=wire,ear=button,tail=sabre;Отдаёт приказы одной бровью.
xoy;Карманный Пастух;coll+toy;bk,w,ta;tri;coat=feather,ear=wing,tail=over,sz=.42;Пасёт хомяков и очень гордится.
xok;Овцепёс;shep+poo;cr,bk;mask;coat=curls,ear=drop,tail=pom,leg=.85;Работает под прикрытием: овцы думают, что он свой.
xol;Пастуший Батон;shep+dach;ta,bk;saddle;ear=prick,tail=sabre,coat=double,leg=.38;Длинный, чтобы охранять стадо сразу с двух сторон.
xhb;Гончий Ветер;hound+sight;ta,bk,w;hound;ear=long,tail=whip;Догоняет собственное эхо.
xhu;Нюхобуль;hound+bull;w,li;tick;ear=long,tail=stub,mz=.5,leg=.6;Храпит носом, которым нашёл бы клад.
xhm;Большой Нос;hound+mast;ma,bk;mask;ear=xlong,tail=sabre,wrk=1,md=1.5;Нос приходит в гости на минуту раньше хозяина.
xht;Норный Сыщик;hound+terr;w,ta;head;ear=drop,tail=up,sz=.6;Раскрыл дело о пропавшем тапке. Сам и спрятал.
xhy;Ушастая Кроха;hound+toy;go,cr;feat;ear=xlong,tail=over,coat=feather,sz=.44,mz=.5;На уши можно лечь, как на подушку.
xhk;Водяной Барашек;retr+poo;tl,w;bib;coat=curls,ear=long,tail=pom;После купания становится вдвое больше.
xhl;Длинный Нюх;hound+dach;w,sl;tick;ear=long,tail=up,leg=.38;Хвост ещё дома, а нос уже в парке.
xbu;Турбобуль;sight+staff;co,w;bib;leg=1.02,ear=rose,tail=whip,mz=.7,dep=1.1;Разгоняется за секунду, тормозит об диван.
xbm;Степной Титан;sight+mast;fa,bk;brind;tail=plumed,coat=feather,sz=1.4,leg=1.2,ear=drop;Одним шагом переходит двор.
xbt;Стрелохват;sight+wire;gr,bk;grey;coat=wire,ear=button,tail=whip;Ловит мяч до того, как его бросили.
xby;Карманная Ракета;sight+toy;sk,w;bib;ear=bat,tail=whip,sz=.44,leg=1.15;Помещается в карман, но не хочет.
xbk;Кудрявая Молния;sight+poo;le,w;feat;coat=curls,ear=longs,tail=pom,leg=1.18;Сверкает и пахнет шампунем.
xbl;Скоростная Сарделька;sight+dach;re,cr;ura;leg=.44,len=1.62,ear=rose,tail=whip,mz=1.2;Обгоняет всех на поворотах: её просто больше.
xum;Булозавр;staff+mast;tl,mn;feat;ear=rose,tail=sabre,wrk=2,hs=1.35,leg=.72;Учёные спорят, но он уже съел их записи.
xut;Бультерыч;staff+wire;bk,cr;schn;coat=wire,ear=button,tail=up;Ворчит по утрам, пока не выпьет водички.
xuy;Малыш Силач;staff+toy;lc,w;bib;sz=.46,hs=1.5,ear=rose,tail=up,leg=.6;Поднимает палку вдвое длиннее себя.
xuk;Плюшевый Буль;staff+poo;br,cr;feat;coat=curls,ear=puff,tail=stub,mz=.42,leg=.62;Его чаще других пытаются забрать с витрины.
xul;Буль-Табурет;staff+dach;fa,w;bib;leg=.34,ear=rose,tail=stub,mz=.45,hs=1.3;Очень устойчивый. На него ставят чай.
xmt;Усатый Великан;mast+wire;gr,si;schn;coat=wire,ear=button,tail=sabre,sz=1.24;Усы приходится стричь садовыми ножницами.
xmy;Карманный Медведь;mast+toy;br,cr;ura;coat=puffy,ear=tiny2,tail=stub,sz=.44,mz=.4;Рычит басом, спит в шапке.
xmk;Мамонтёнок;mast+shag;ma,br;feat;coat=shaggy,ear=drop,tail=plume,sz=1.25;Последний раз такого видели в ледниковый период.
xml;Диванный Мастиф;mast+dach;fa,bk;mask;leg=.34,ear=drop,tail=sabre,wrk=1,hs=1.3;Лёг один раз, и мебель больше не нужна.
xty;Вредная Искра;terr+toy;co,bk;mask;sz=.42,ear=prick,tail=up,coat=smooth;Маленькая, но выключателя нет.
xtk;Ёршик;wire+poo;mn,cr;feat;coat=curls,ear=semi,tail=up,sz=.6;Отлично чистит углы под кроватью.
xtl;Норный Экспресс;terr+dach;w,re;head;coat=wire,leg=.38,ear=button,tail=up;Следующая остановка: чужая грядка.
xyk;Одуванчик;toy+poo;le,w;feat;coat=puffy,ear=puff,tail=pom,sz=.4,mz=.4;Не дуйте на него, пожалуйста.
xyl;Сосисочка;toy+dach;ro,ma;ears;leg=.34,sz=.42,ear=long,tail=up,mz=.7;Целиком входит в булочку. Проверено.
xkl;Кудрявый Батон;poo+dach;ap,w;bib;coat=curls,leg=.36,ear=puff,tail=pom;Свежий, мягкий, просыпается к шести утра.
zchi;Чихуа Буль;toy+bull;bl,w;bib;ear=bat,sz=.42,hs=1.62,mz=.22,leg=.6,bulk=1.35,tail=stub,dome=1;Думает, что он огромный. Никто не решается спорить.
zode;Одесский Аристократ;lsil+sight;w,sk;part;coat=silk,ear=longs,tail=plumed,leg=1.15,sz=.86;Гуляет по Дерибасовской и здоровается первым.
zyin;Инь-Ян;spitz+shag;w,bk;half;coat=puffy,ear=tiny,tail=over,sz=.86;Одна половина хочет гулять, другая уже гуляет.
zdom;Домино;point+coll;w,bk;spots;coat=feather,ear=semi,tail=plume;Точки можно сосчитать, но каждый раз выходит по-разному.
zdog;Великая Кроха;mast+toy;go,bk;blot;leg=1.3,sz=1.3,ear=bat,hs=1.2,mz=.34,tail=up,tuck=.8;Дог снаружи, чихуахуа по характеру.`;
const NUM=['leg','dep','len','tuck','neck','nt','hs','mz','md','bulk','sz'];
for(const r of X.trim().split('\n')){const[id,name,ty,cols,mark,over,about]=r.split(';'),[p,q]=ty.split('+').map(t=>TYPE[t]),b={id,name,...p,mark,c:cols.split(',').map(k=>C[k]),mix:id[0]==='x'?id.slice(1):'?',about};for(const k of NUM)b[k]=+((p[k]+q[k])/2).toFixed(3);
 for(const o of over.split(',')){const[k,v]=o.split('=');b[k]=isNaN(+v)?v:+v}all[id]=b}
// Тайные рецепты: загадки для каталога
const HINT={zchi:'Самая маленькая и любой буль',zode:'Хозяйка Одессы и русская красавица с длинным носом',zyin:'Белая улыбка с севера и чёрный клубок верёвок',zdom:'Сто один повод и умный пастух',zdog:'Самый высокий и самая маленькая'};
window.KLANY=CLAN;window.TAINY=HINT;
// ---------- Магазин щенков ----------
window.LAVKA={pom:400,shiba:900,husky:1200,samo:1500,gsd:800,collie:900,aussie:1200,lab:500,beagle:500,cocker:600,dalm:1000,whip:700,borzoi:1800,french:700,bulter:900,bully:1000,bernese:1500,newf:1800,dane:2000,jack:400,westie:500,zwer:600,chihua:500,yorkie:600,odis:800,poodlet:700,puli:1600,taksa:400,corgi:800,basset:900};
return all})();
