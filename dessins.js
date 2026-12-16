/* Les dessins de la page. Contour sombre commun à toutes les applications. */
const N="#140c30",R="#ff5a3c",W="#fff6df",J="#ffb92e";
const K=`stroke="${N}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const p=(d,f)=>`<path d="${d}" fill="${f||"none"}" ${K}/>`;
const a=(d,f)=>`<path d="${d}" fill="${f}"/>`;
const pattes=d=>`<path d="${d}" fill="none" stroke="${R}" stroke-width="7" stroke-linecap="round"/>`;
const oeil=(x,y)=>`<circle cx="${x}" cy="${y}" r="5" fill="${N}"/>`;

/* La cigogne. Debout : pattes en 0,0. En vol : milieu du corps en 0,0. */
const DEBOUT=pattes("M-14 -92V0M10 -92V0")+p("M50 -250L136 -226L52 -226z",R)
 +p("M12 -238Q12 -262 34 -262T57 -238Q57 -226 49 -208Q44 -184 50 -160Q62 -134 48 -112Q32 -86 -6 -86Q-58 -88 -100 -126Q-50 -130 -18 -154Q8 -172 13 -204z",W)
 +a("M-100 -126Q-50 -130 -24 -149Q8 -144 12 -124Q-16 -102 -62 -104Q-84 -113 -100 -126z",N)+oeil(39,-240);
const BALUCHON=p("M196 -22V36")+p("M196 38Q170 12 162 26Q166 46 196 42zM196 38Q222 12 230 26Q226 46 196 42z","#5fd0ff")+p("M196 38Q224 50 234 78Q238 110 196 111Q154 110 158 78Q168 50 196 38z","#5fd0ff")+p("M188 52Q178 62 176 74M204 52Q214 62 216 74");
const VOL=pattes("M-60 12L-136 26")+p("M126 -42L206 -22L128 -18z",R)
 +p("M-84 -2Q-30 -34 24 -30Q60 -30 84 -44Q92 -58 108 -58Q132 -58 132 -32Q130 -10 104 -10Q84 -8 62 10Q34 32 -6 30Q-46 28 -84 -2z",W)
 +`<g class="aile">`+p("M34 -14Q20 -84 -50 -134Q-74 -60 -22 -8Q6 8 34 -14z",W)+a("M-50 -134Q-74 -60 -22 -8Q-22 -70 -2 -92Q-22 -116 -50 -134z",N)+`</g>`+oeil(112,-37);

/* Les habitants */
const tour=`<rect x="13" y="40" width="94" height="90" rx="20" fill="#4fb3ff" ${K}/><circle cx="41" cy="74" r="12" fill="#fff" ${K}/><circle cx="42" cy="76" r="5.5"/><circle cx="79" cy="74" r="12" fill="#fff" ${K}/><circle cx="80" cy="76" r="5.5"/>${p("M48 97q12 12 24 0")}${p("M34 46V10h12v10h8V10h12v10h8V10h12v36z",J)}`;
const bao=p("M12 102Q8 64 40 53Q50 47 52 38Q60 26 68 38Q70 47 80 53Q112 64 108 102Q107 130 80 130H40Q13 130 12 102z","#fff3d9")+`<path d="M52 41Q49 54 36 60M60 37V54M68 41Q71 54 84 60" fill="none" stroke="${N}" stroke-width="4" stroke-linecap="round"/><circle cx="40" cy="82" r="8"/><circle cx="80" cy="82" r="8"/>${p("M46 96H74Q72 114 60 114T46 96z","#c8281c")}`;
const habitant=d=>`<g transform="translate(-38 -86) scale(.64)">${d}</g>`;

/* Les maisons : sol en y=0, milieu en x=0. [haut du toit, dessin, silhouette quand elle n'est pas prête] */
const MAISONS={
 chateau:[264,()=>p("M-84 0V-220H-100V-264H-60V-244H-20V-264H20V-244H60V-264H100V-220H84V0z","#6b55c8")+p("M-44 0V-100Q-44 -144 0 -144T44 -100V0z",J)+habitant(tour),"M-84 0V-220H-100V-264H-60V-244H-20V-264H20V-244H60V-264H100V-220H84V0"],
 pagode:[280,()=>p("M-70 0V-140H70V0z","#d9493a")+p("M-104 -134L-60 -190H60L104 -134z","#2f8f86")+p("M-46 -190V-236H46V-190z","#d9493a")+p("M-76 -232L-38 -280H38L76 -232z","#2f8f86")+p("M-44 0V-110H44V0z",J)+habitant(bao),"M-70 0V-134H-104L-60 -190H-46V-232H-76L-38 -280H38L76 -232H46V-190H60L104 -134H70V0"],
 hanok:[150,c=>p("M-78 0V-92H78V0z",c||W)+p("M-112 -100Q-80 -108 -62 -150H62Q80 -108 112 -100Q60 -84 0 -84T-112 -100z","#3f6f8f")+p("M-24 0V-64H24V0z",J),"M-78 0V-88L-112 -100Q-80 -108 -62 -150H62Q80 -108 112 -100L78 -88V0"],
 cube:[116,c=>`<rect x="-54" y="-116" width="108" height="116" rx="20" fill="${c||"#ff8fc0"}" ${K}/><rect x="-34" y="-96" width="68" height="50" rx="8" fill="${N}"/>`,"M-54 0V-96Q-54 -116 -34 -116H34Q54 -116 54 -96V0"],
 maison:[200,c=>p("M-76 0V-112H76V0z",W)+p("M-104 -106L-50 -200H50L104 -106z",c||R)+p("M-24 0V-76H24V0z",J),"M-76 0V-106H-104L-50 -200H50L104 -106H76V0"],
};
function maison(app){
 const [h,dessin,silhouette]=MAISONS[app.maison]||MAISONS.maison;
 return `<svg class="toit" viewBox="-115 ${-h} 230 ${h}" aria-hidden="true">`+(app.adresse?dessin(app.couleur):`<path d="${silhouette}" fill="none" stroke="#8f7fc4" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 13"/>`)+`</svg>`;
}

/* Le logo */
function logo(){
 const L=[["C",30,"#ff6b4a",-7],["i",71,"#ffb92e",5],["g",113,"#7be36a",-4],["o",168,"#5fd0ff",6],["g",223,"#c98bff",-5],["n",278,"#ff8fc0",4],["e",332,"#ffd84a",-6]];
 const t=(dy,x)=>L.map(([c,X,f,r],i)=>`<text transform="translate(${X} ${(i%2?5:0)+dy}) rotate(${r})" ${x||`fill="${f}"`}>${c}</text>`).join("");
 const o=`fill="${N}" stroke="${N}" stroke-width="20" stroke-linejoin="round"`;
 return `<svg viewBox="-14 -92 390 136" aria-hidden="true" font-family="Lilita One" font-size="100" text-anchor="middle">${t(8,o)}${t(0,o)}${t(0)}</svg>`;
}
