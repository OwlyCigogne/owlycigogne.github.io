/* Les dessins de la page. Contour sombre commun à toutes les applications. */
const N="#140c30",R="#ff5a3c",W="#fff6df",J="#ffb92e";
const K=`stroke="${N}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const p=(d,f)=>`<path d="${d}" fill="${f||"none"}" ${K}/>`;
const a=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const pattes=d=>`<path d="${d}" fill="none" stroke="${R}" stroke-width="7" stroke-linecap="round"/>`;
const oeil=(x,y)=>`<ellipse class="oeil" cx="${x}" cy="${y}" rx="5" ry="5" fill="${N}"/>`;

/* La cigogne. Debout : pattes en 0,0. En vol : milieu du corps en 0,0. */
const DEBOUT=pattes("M-14 -92V0M10 -92V0")+p("M50 -250L136 -226L52 -226z",R)
 +p("M12 -238Q12 -262 34 -262T57 -238Q57 -226 49 -208Q44 -184 50 -160Q62 -134 48 -112Q32 -86 -6 -86Q-58 -88 -100 -126Q-50 -130 -18 -154Q8 -172 13 -204z",W)
 +a("M-100 -126Q-50 -130 -24 -149Q8 -144 12 -124Q-16 -102 -62 -104Q-84 -113 -100 -126z",N)+oeil(39,-240);
const BALUCHON=p("M196 -22V36")+p("M196 38Q170 12 162 26Q166 46 196 42zM196 38Q222 12 230 26Q226 46 196 42z","#5fd0ff")+p("M196 38Q224 50 234 78Q238 110 196 111Q154 110 158 78Q168 50 196 38z","#5fd0ff")+a("M204 46Q221 56 229 79Q232 106 200 108Q222 84 204 46z","#2f95cc")+p("M188 52Q178 62 176 74");
const VOL=`<g class="patte">${pattes("M-60 12L-136 26")}</g><g class="patte">${pattes("M-60 12L-136 26")}</g>`+p("M126 -42L206 -22L128 -18z",R)
 +p("M-84 -2Q-30 -34 24 -30Q60 -30 84 -44Q92 -58 108 -58Q132 -58 132 -32Q130 -10 104 -10Q84 -8 62 10Q34 32 -6 30Q-46 28 -84 -2z",W)
 +`<g class="aile">`+p("M34 -14Q20 -84 -50 -134Q-74 -60 -22 -8Q6 8 34 -14z",W)+a("M-50 -134Q-74 -60 -22 -8Q-22 -70 -2 -92Q-22 -116 -50 -134z",N)+`</g>`+oeil(112,-37);

/* Les habitants : deux par maison, pieds en 0,0. Ils attendent derrière la porte et sortent quand on s'approche. */
const cube=(c,d)=>`<rect x="13" y="40" width="94" height="90" rx="20" fill="${c}" ${K}/>${d}`,rond=(x,y)=>`<circle cx="${x}" cy="${y}" r="12" fill="#fff" ${K}/><circle cx="${x+1}" cy="${y+2}" r="5.5"/>`,joues=y=>`<ellipse cx="26" cy="${y}" rx="7" ry="5" fill="${R}" opacity=".5"/><ellipse cx="94" cy="${y}" rx="7" ry="5" fill="${R}" opacity=".5"/>`;
const tour=cube("#4fb3ff",rond(41,74)+rond(79,74)+p("M48 97q12 12 24 0")+p("M34 46V10h12v10h8V10h12v10h8V10h12v36z",J)+p("M54 46V37q6-8 12 0v9z",N));
const champi=cube("#ff8fc0",p("M14 45Q16 4 60 4t46 41z",R)+`<g fill="#fff"><circle cx="40" cy="27" r="7"/><circle cx="68" cy="18" r="6"/><circle cx="86" cy="34" r="5"/></g>`+p("M30 79q11-16 22 0M68 79q11-16 22 0")+p("M45 95h30q-2 18-15 18T45 95z","#7a1730")+joues(94));
const bao=p("M12 102Q8 64 40 53Q50 47 52 38Q60 26 68 38Q70 47 80 53Q112 64 108 102Q107 130 80 130H40Q13 130 12 102z","#fff3d9")+`<path d="M52 41Q49 54 36 60M60 37V54M68 41Q71 54 84 60" fill="none" stroke="${N}" stroke-width="4" stroke-linecap="round"/><circle cx="40" cy="82" r="8"/><circle cx="80" cy="82" r="8"/>${joues(98)}${p("M46 96H74Q72 114 60 114T46 96z","#c8281c")}`;
const peche=p("M60 46Q30 26 13 64Q4 104 44 128Q60 134 76 128Q116 104 107 64Q90 26 60 46z","#ffa7b5")+p("M60 46Q66 54 62 62")+`<path d="M58 44Q54 30 62 20" fill="none" stroke="#6b3a1e" stroke-width="6" stroke-linecap="round"/>`+p("M61 36Q72 14 98 20Q90 42 61 36z","#6cc466")+p("M57 38Q44 18 22 26Q32 46 57 38z","#6cc466")+`<circle cx="40" cy="82" r="8"/>`+p("M71 84q9-12 18 0")+joues(98)+p("M47 96H73Q71 113 60 113T47 96z","#c8281c");
const COREE=(()=>{
const K5=`stroke="${N}" stroke-width="4.500" stroke-linejoin="round" stroke-linecap="round"`;
const P=(d,f="none",x="")=>`<path d="${d}" fill="${f}" ${K5} ${x}/>`,F=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const joue=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="6" ry="4" fill="#ff8e8e"/>`;
const yeux=(a,b,y,h,r=5.5)=>h==="ok"?P(`M${a-7} ${y+2}q7-10 14 0M${b-7} ${y+2}q7-10 14 0`):[a,b].map(x=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.2}" fill="${N}"/><circle cx="${x+2}" cy="${y-2.500}" r="2" fill="#fff"/>`).join("")+(h==="ko"?P(`M${a-7} ${y-9}l10-4M${b+7} ${y-9}l-10-4`):"");
const bouche=(x,y,h)=>h==="ok"?P(`M${x-8} ${y}H${x+8}Q${x+7} ${y+11} ${x} ${y+11}T${x-8} ${y}z`,"#8d2338"):h==="ko"?P(`M${x-6} ${y+6}q6-7 12 0`):P(`M${x-6} ${y+1}q6 6 12 0`);
return {
tigre:h=>P("M108 122Q136 118 128 88Q124 72 134 62","none",'style="stroke-width:16"')+`<path d="M108 122Q136 118 128 88Q124 72 134 62" fill="none" stroke="#f6a23c" stroke-width="8" stroke-linecap="round"/><path d="M123 106l8 4M124 88l8-2" ${K5}/>`
 +P("M42 88Q28 110 32 134H108Q112 110 98 88z","#f6a23c")+F("M56 96Q70 104 84 96Q90 114 84 131H56Q50 114 56 96z","#fff4e2")+P("M34 106l9 3M33 119l9 1M106 106l-9 3M107 119l-9 1")
 +P("M44 134Q42 120 54 120T66 134zM74 134Q74 120 86 120T96 134z","#fff4e2")
 +P("M24 44Q14 22 30 18T50 30zM116 44Q126 22 110 18T90 30z","#f6a23c")+F("M29 36Q24 26 31 24T41 30zM111 36Q116 26 109 24T99 30z","#ffb9b0")
 +P("M70 24Q122 24 122 64Q122 102 70 102T18 64Q18 24 70 24z","#f6a23c")+F("M70 70Q104 66 102 84Q96 99.500 70 99.500T38 84Q36 66 70 70z","#fff4e2")
 +P("M20 58l12 3M20 72l11 0M120 58l-12 3M120 72l-11 0M60 42h20M64 50h12")
 +(h==="ok"?yeux(48,92,62,h):[48,92].map(x=>`<circle cx="${x}" cy="62" r="11" fill="#ffe27a" ${K5}/><circle cx="${x+(h?0:4)}" cy="${h?65:61}" r="5" fill="${N}"/>`).join("")+(h?P("M37 48l12-5M103 48l-12-5"):""))
 +F("M62 72h16q-1 8-8 8t-8-8z",N)+(h==="ok"?P("M58 84H82Q80 96 70 96T58 84z","#8d2338"):h==="ko"?P("M62 91q8-7 16 0"):P("M56 82q7 8 14 0 7 8 14 0"))
 +`<g transform="rotate(-9 70 22)"><ellipse cx="70" cy="25" rx="54" ry="7" fill="#43365a" ${K5}/><path d="M55 24L59-1Q70-5 81-1L85 24Q70 29 55 24z" fill="#352749" ${K5}/><path d="M57 17Q70 22 83 17L84 22Q70 27 56 22z" fill="#7d6a90"/></g>`,
kimbap:h=>P("M50 118v16M78 118v16")+P(h==="ok"?"M20 70L8 52M112 74L130 56":"M20 82L8 94M114 84L128 96")
 +P("M62 22H86Q122 26 122 72T86 122H62z","#24463f")+P("M96 34Q110 46 112 66","none",'style="stroke:#5d8a7d;stroke-width:4"')
 +`<ellipse cx="62" cy="72" rx="46" ry="50" fill="#24463f" ${K5}/><ellipse cx="62" cy="72" rx="37" ry="41" fill="#fffdf6"/><g fill="#e6dccb"><ellipse cx="34" cy="58" rx="4" ry="2.300" transform="rotate(-60 34 58)"/><ellipse cx="90" cy="60" rx="4" ry="2.300" transform="rotate(60 90 60)"/><ellipse cx="46" cy="105" rx="4" ry="2.300" transform="rotate(20 46 105)"/><ellipse cx="78" cy="105" rx="4" ry="2.300" transform="rotate(-20 78 105)"/></g>
 <g ${K5} style="stroke-width:3"><path d="M43 42h14v13H43z" fill="#ffd23f"/><circle cx="65" cy="45" r="7" fill="#5bab5f"/><path d="M73 45h11v11H73z" fill="#ff8b3d"/><path d="M54 55h17v8H54z" fill="#ff9aa8"/></g>`+joue(36,88)+joue(88,88)+yeux(46,78,77,h)+bouche(62,87,h)};
})();
/* [taille, milieu, dessin] : d'abord à gauche de la porte, puis à droite */
const AMIS={chateau:[[.56,60,tour],[.56,60,champi]],pagode:[[.54,60,bao],[.52,60,peche]],hanok:[[.53,70,COREE.tigre("ok")],[.48,68,COREE.kimbap("ok")]]};
const ami=([t,m,d])=>`<g transform="scale(${t}) translate(${-m} ${m===60?-131:-136})">${d}</g>`;
/* La porte : la lumière, les habitants, les deux battants, puis les mêmes habitants une fois dehors. c : bord gauche, trou : forme de l'ouverture. */
function porte(nom,c,trou,battant){
 const duo=AMIS[nom].map(ami),g=q=>duo.map((d,i)=>`<g class="ami ${i?"d":"g"} ${q}"><g class="saut">${d}</g></g>`).join("");
 return p(trou,J)+g("dedans")+`<g class="battant" style="transform-origin:${c}px 0">${battant}</g><g transform="scale(-1 1)"><g class="battant" style="transform-origin:${c}px 0">${battant}</g></g>`+p(trou.replace(/z$/,""))+`@@`+g("dehors");
}
const poignee=`<circle cx="-10" cy="-50" r="5" fill="${J}" stroke="${N}" stroke-width="4"/>`;

const buisson=(x,t=1)=>`<g transform="translate(${x} 0) scale(${t})">${p("M-30 0Q-32 -42 0 -42T30 0z","#3f9c78")}</g>`;
const lanterne=x=>p(`M${x} -140V-124`)+`<rect x="${x-10}" y="-124" width="20" height="24" rx="10" fill="${J}" ${K}/>`;
/* la lanterne coréenne, rouge et bleue */
const cheong=x=>p(`M${x} -106V-92`)+p(`M${x-10} -80V-84Q${x-10} -92 ${x} -92T${x+10} -84V-80z`,"#4fb3ff")+p(`M${x-10} -80H${x+10}V-72Q${x+10} -64 ${x} -64T${x-10} -72z`,R);
/* ce qui est devant la maison passe avant les habitants sortis */
const sort=(porte,devant)=>porte.replace("@@",devant);
/* forme : une silhouette courbe, une zone sombre à plat dedans (comme l'aile de la cigogne), puis le contour */
const forme=(d,c,ombre,c2)=>a(d,c)+a(ombre,c2)+p(d);
const VANTAIL="#2b2054";
/* Les maisons : sol en y=0, milieu en x=0. [haut du toit, dessin, silhouette quand elle n'est pas prête] */
const MURS={
 chateau:"M-90 0Q-67 -70 -68 -150Q-70 -200 -88 -222V-264H-54V-242H-21V-264H21V-242H54V-264H88V-222Q70 -200 68 -150Q67 -70 90 0z",
 pagode:"M-76 0Q-64 -60 -66 -140H66Q64 -60 76 0z",
 hanok:"M-92 0Q-80 -56 -84 -124H84Q80 -56 92 0z",
};
const TOITS={
 bas:"M-118 -154Q-72 -152 -46 -204H46Q72 -152 118 -154Q72 -116 0 -116T-118 -154z",
 haut:"M-86 -264Q-50 -262 -30 -302H30Q50 -262 86 -264Q52 -234 0 -234T-86 -264z",
 hanok:"M-122 -142Q-82 -140 -56 -190H56Q82 -140 122 -142Q74 -100 0 -100T-122 -142z",
};
const MAISONS={
 chateau:[264,()=>p("M72 -264V-316")+p("M72 -318L124 -302L73 -290z",R)
  +forme(MURS.chateau,"#7a62da","M-90 0Q-67 -70 -68 -150Q-70 -200 -88 -222V-264H-54V-242H-44Q-30 -110 -56 0z","#4a379a")
  +p("M-9 -172V-188Q-9 -200 0 -200T9 -188V-172z",J)
  +sort(porte("chateau",-44,"M-44 0V-100Q-44 -144 0 -144T44 -100V0z",p("M0 0H-44V-100Q-44 -144 0 -144z",VANTAIL)+poignee),buisson(-96,.8)),MURS.chateau],
 pagode:[302,()=>p("M-40 -190V-244H40V-190z","#e2503f")+`<circle cy="-219" r="8" fill="${J}" ${K}/>`
  +forme(TOITS.haut,"#36a598","M-86 -264Q-52 -234 0 -234T86 -264Q48 -250 0 -250T-86 -264z","#1d5f62")
  +forme(MURS.pagode,"#e2503f","M-76 0Q-64 -60 -66 -140H-44V0z","#9c2a33")
  +sort(porte("pagode",-44,"M-44 0V-104H44V0z",p("M0 0H-44V-104H0z",VANTAIL)+poignee)+lanterne(-92)+lanterne(92)
  +forme(TOITS.bas,"#36a598","M-118 -154Q-72 -116 0 -116T118 -154Q66 -135 0 -135T-118 -154z","#1d5f62"),buisson(94,.7)),"M-76 0Q-64 -60 -66 -126Q-96 -134 -118 -154Q-72 -152 -46 -204H-40V-240Q-66 -246 -86 -264Q-50 -262 -30 -302H30Q50 -262 86 -264Q66 -246 40 -240V-204H46Q72 -152 118 -154Q96 -134 66 -126Q64 -60 76 0z"],
 hanok:[190,c=>forme(MURS.hanok,c||W,"M-92 0Q-80 -56 -84 -124H-44V0z","#dccaa8")
  +sort(porte("hanok",-44,"M-44 0V-88H44V0z",p("M0 0H-44V-88H0z",VANTAIL)+`<path d="M-34 -32V-76H-10V-32zM-22 -32V-76M-34 -54H-10" fill="none" stroke="${W}" stroke-width="4" stroke-linejoin="round"/>`)
  +cheong(-68)+cheong(68)+forme(TOITS.hanok,"#4b86ad","M-122 -142Q-74 -100 0 -100T122 -142Q68 -120 0 -120T-122 -142z","#2a4c6b"),""),"M-92 0Q-80 -56 -83 -116Q-104 -126 -122 -142Q-82 -140 -56 -190H56Q82 -140 122 -142Q104 -126 83 -116Q80 -56 92 0z"],
 cube:[116,c=>`<rect x="-54" y="-116" width="108" height="116" rx="20" fill="${c||"#ff8fc0"}" ${K}/><rect x="-34" y="-96" width="68" height="50" rx="8" fill="${N}"/>`,"M-54 0V-96Q-54 -116 -34 -116H34Q54 -116 54 -96V0"],
 maison:[200,c=>forme("M-80 0Q-68 -56 -72 -120H72Q68 -56 80 0z",W,"M-80 0Q-68 -56 -72 -120H-36V0z","#dccaa8")+p("M-24 0V-50Q-24 -74 0 -74T24 -50V0z",J)+p("M-108 -110Q-66 -124 -44 -200H44Q66 -124 108 -110Q60 -98 0 -98T-108 -110z",c||R),"M-80 0Q-68 -56 -72 -104L-108 -110Q-66 -124 -44 -200H44Q66 -124 108 -110L72 -104Q68 -56 80 0z"],
};
function maison(app){
 const [h,dessin,silhouette]=MAISONS[app.maison]||MAISONS.maison;
 return `<svg class="toit" viewBox="-115 ${-h} 230 ${h}" aria-hidden="true">`+(app.adresse?dessin(app.couleur):p(silhouette.replace(/z?$/,"z"),"#5a469f"))+`</svg>`;
}

/* Le logo : le point du « i » est la tête de la cigogne. Trois jeux de couleurs. */
const LOGOS={
 couleurs:["#ff6b4a",W,"#7be36a","#5fd0ff","#c98bff","#ff8fc0","#ffd84a"],
 plumage:[W,W,W,W,W,W,W],
 couchant:[R,W,J,"#ff8f6b","#5fd0ff",R,J],
};
function logo(nom="couleurs"){
 const L=[["C",30,-7],["\u0131",72,5],["g",116,-4],["o",171,6],["g",226,-5],["n",281,4],["e",335,-6]],C=LOGOS[nom];
 const tete=(f,bec)=>`<path d="M14 -87L60 -70L14 -66z" ${bec}/><circle cy="-76" r="17" ${f}/>`;
 const t=(dy,x)=>L.map(([c,X,r],i)=>`<g transform="translate(${X} ${(i%2?5:0)+dy}) rotate(${r})"><text ${x||`fill="${C[i]}"`}>${c}</text>${i==1?tete(x||`fill="${W}"`,x||`fill="${R}"`)+(x?"":`<circle cx="5" cy="-78" r="4" fill="${N}"/>`):""}</g>`).join("");
 const o=`fill="${N}" stroke="${N}" stroke-width="20" stroke-linejoin="round"`;
 return `<svg viewBox="-14 -104 394 148" aria-hidden="true" font-family="Lilita One" font-size="100" text-anchor="middle">${t(8,o)}${t(0,o)}${t(0)}</svg>`;
}
/* Les maisons au loin, dans le ciel du haut : mêmes formes que le village, en ombres */
const ombre=(nom,x,y,t)=>`<g transform="translate(${x} ${y}) scale(${t})"><path d="${MAISONS[nom][2]}" fill="#6a3688"/>`+(nom=="pagode"?a(TOITS.haut+TOITS.bas,"#5b2c7a"):nom=="hanok"?a(TOITS.hanok,"#5b2c7a"):a("M-90 0Q-67 -70 -68 -150Q-70 -200 -88 -222V-264H-54V-242H-44Q-30 -110 -56 0z","#5b2c7a"))+`<path d="M-11 ${nom=="chateau"?-120:-34}v-22a11 11 0 0 1 22 0v22z" fill="${J}"/></g>`;
const AU_LOIN=ombre("hanok",330,262,.62)+ombre("chateau",716,292,.68)+ombre("pagode",946,290,.56)+ombre("hanok",1300,262,.74);
