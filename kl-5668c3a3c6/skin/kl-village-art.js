/* Knight Lights - Lantern Village v1 art (Designer, 2026-12-04). Self-made inline SVG, no external assets.
   Village-wide <defs> (gradients) + two district scenes: Gate Lane (rook) and Chapel (bishop).
   Each lightable spot is a <g class="vo" data-spot="ID"> holding its dark and lit art; CSS shows the lit art
   when the spot is lit (data-lit="1"). Style choices: data-style="0|1" on the spot group. */
(function(g){
var DEFS='<svg width="0" height="0" style="position:absolute;width:0;height:0" aria-hidden="true" focusable="false"><defs>'
+'<linearGradient id="vgSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#08131C"/><stop offset=".6" stop-color="#0F2230"/><stop offset="1" stop-color="#17303A"/></linearGradient>'
+'<linearGradient id="vgBrass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6E431C"/><stop offset=".38" stop-color="#E2AC5E"/><stop offset=".7" stop-color="#B97C36"/><stop offset="1" stop-color="#6A3F1A"/></linearGradient>'
+'<radialGradient id="vgGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFE7A6" stop-opacity=".95"/><stop offset=".35" stop-color="#FFB54D" stop-opacity=".45"/><stop offset="1" stop-color="#FF9F2E" stop-opacity="0"/></radialGradient>'
+'<radialGradient id="vgGlass" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#FFF6D8"/><stop offset=".55" stop-color="#FFD27A"/><stop offset="1" stop-color="#E08A2E"/></radialGradient>'
+'<radialGradient id="vgMoon" cx="40%" cy="40%" r="60%"><stop offset="0" stop-color="#F4F1E0"/><stop offset="1" stop-color="#B9C6CC"/></radialGradient>'
+'<linearGradient id="vgStone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A4650"/><stop offset="1" stop-color="#232E36"/></linearGradient>'
+'<linearGradient id="vgStoneD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A343C"/><stop offset="1" stop-color="#18222A"/></linearGradient>'
+'<linearGradient id="vgRoof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A2E1E"/><stop offset="1" stop-color="#2A1A10"/></linearGradient>'
+'<linearGradient id="vgGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B2622"/><stop offset="1" stop-color="#171A1C"/></linearGradient>'
+'<linearGradient id="vgWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6B4528"/><stop offset="1" stop-color="#3A2416"/></linearGradient>'
+'<linearGradient id="vgWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16303E"/><stop offset="1" stop-color="#0B1C27"/></linearGradient>'
+'<radialGradient id="vgPool" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFC46A" stop-opacity=".55"/><stop offset="1" stop-color="#FF9F2E" stop-opacity="0"/></radialGradient>'
+'</defs></svg>';

// hanging / post lantern. (x,y) = top of the cap; s = scale (1 = 22px wide)
function lantern(x,y,s,style){
  s=s||1;
  var paper=style===1;
  var body=paper
   ? '<ellipse cx="0" cy="17" rx="10" ry="12" fill="url(#vgGlass)" stroke="#7A2E1C" stroke-width="1.2"/>'
     +'<path d="M-9.6 13 H9.6 M-10 17 H10 M-9.6 21 H9.6" stroke="#C9562E" stroke-width=".9" opacity=".8"/>'
     +'<rect x="-4.5" y="4.5" width="9" height="2.6" rx="1" fill="url(#vgBrass)"/><rect x="-4" y="28" width="8" height="2.4" rx="1" fill="url(#vgBrass)"/><path d="M0 30.4 V35" stroke="#E2AC5E" stroke-width="1.2"/><circle cx="0" cy="36" r="1.3" fill="#E2AC5E"/>'
   : '<path d="M-9 7 L0 1.5 L9 7 Z" fill="url(#vgBrass)" stroke="#3A2416" stroke-width="1"/>'
     +'<rect x="-10" y="7" width="20" height="2.6" rx="1" fill="url(#vgBrass)"/>'
     +'<rect x="-7.5" y="9.6" width="15" height="15" fill="url(#vgGlass)" stroke="#3A2416" stroke-width="1"/>'
     +'<path d="M-7.5 9.6 V24.6 M7.5 9.6 V24.6 M0 9.6 V24.6" stroke="#8A5422" stroke-width="1"/>'
     +'<rect x="-9.5" y="24.6" width="19" height="2.8" rx="1" fill="url(#vgBrass)"/>';
  var flame=paper?'<ellipse cx="0" cy="18" rx="3.2" ry="4.6" fill="#FFF3C8" opacity=".9"/>'
   :'<path d="M0 13.5 C2.6 16.5 3 19 2 21 C1.4 22.3 0 23 -0.1 23 C-0.2 23 -1.5 22.3 -2 21 C-3 19 -2.6 16.5 0 13.5 Z" fill="#FFF6DC"/>';
  return '<g transform="translate('+x+' '+y+') scale('+s+')">'
   +'<g class="vg-dark">'+(paper
      ?'<ellipse cx="0" cy="17" rx="10" ry="12" fill="#2A2A33" stroke="#141A20" stroke-width="1.2"/><rect x="-4.5" y="4.5" width="9" height="2.6" rx="1" fill="#4A3A2A"/><rect x="-4" y="28" width="8" height="2.4" rx="1" fill="#4A3A2A"/>'
      :'<path d="M-9 7 L0 1.5 L9 7 Z" fill="#4A3A2A" stroke="#141A20" stroke-width="1"/><rect x="-10" y="7" width="20" height="2.6" rx="1" fill="#4A3A2A"/><rect x="-7.5" y="9.6" width="15" height="15" fill="#1B2530" stroke="#141A20" stroke-width="1"/><rect x="-9.5" y="24.6" width="19" height="2.8" rx="1" fill="#4A3A2A"/>')
   +'</g>'
   +'<g class="vg-lit"><circle class="vg-halo" cx="0" cy="17" r="30" fill="url(#vgGlow)"/>'+body+flame+'</g>'
   +'</g>';
}
function post(x,top,bottom){var d='<rect x="'+(x-2)+'" y="'+top+'" width="4" height="'+(bottom-top)+'" rx="1.5"/>'
  +'<path d="M'+(x-6)+' '+bottom+' H'+(x+6)+' L'+(x+4.5)+' '+(bottom+3)+' H'+(x-4.5)+' Z"/>';
  return '<g class="vg-dark" fill="#2B3036" stroke="#141A20" stroke-width=".8">'+d+'</g><g class="vg-lit" fill="url(#vgBrass)" stroke="#2A1A10" stroke-width=".8">'+d+'</g>';}
function stars(list){return '<g fill="#E8EEF0">'+list.map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+p[2]+'" opacity="'+(p[3]||.7)+'"/>';}).join('')+'</g>';}
function moon(x,y,r){return '<g><circle cx="'+x+'" cy="'+y+'" r="'+(r*2.2)+'" fill="#CFE3EA" opacity=".08"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#vgMoon)"/><circle cx="'+(x-r*.35)+'" cy="'+(y-r*.2)+'" r="'+(r*.22)+'" fill="#A9B8BF" opacity=".45"/><circle cx="'+(x+r*.3)+'" cy="'+(y+r*.35)+'" r="'+(r*.15)+'" fill="#A9B8BF" opacity=".4"/></g>';}
function fireflies(list){return '<g class="vg-flies" fill="#FFE7A6">'+list.map(function(p,i){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+p[2]+'" style="animation-delay:'+(i*0.7)+'s"/>';}).join('')+'</g>';}
// spot wrapper
function vo(id,inner,extra){return '<g class="vo" data-spot="'+id+'"'+(extra||'')+'>'+inner+'</g>';}
function hit(x,y,r){return '<circle class="vhit" cx="'+x+'" cy="'+y+'" r="'+(r||24)+'"/>';}

// ---------------- Gate Lane (rook) ----------------
function gate(){
  var s='<svg class="vscene" viewBox="0 0 360 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gate Lane">';
  s+='<rect width="360" height="300" fill="url(#vgSky)"/>';
  s+=stars([[22,24,1],[48,58,0.8,.6],[70,18,1.1,.8],[118,34,0.8,.6],[150,14,1],[214,22,0.8,.6],[236,50,1,.7],[262,16,0.9],[338,44,1,.7],[300,62,0.7,.5],[96,80,0.7,.5]]);
  s+=moon(318,36,15);
  // far hills
  s+='<path d="M0 150 C40 128 80 136 120 146 C170 158 210 130 260 140 C300 148 330 136 360 142 V300 H0 Z" fill="#10202B"/>';
  // ground + cobble lane
  s+='<rect y="196" width="360" height="104" fill="url(#vgGround)"/>';
  s+='<path d="M150 300 L172 206 H206 L236 300 Z" fill="#3A312A" opacity=".85"/>';
  s+='<g stroke="#4A3E33" stroke-width="1" opacity=".7"><path d="M160 280 H226 M165 258 H220 M169 238 H214 M171 222 H210"/></g>';
  // rook's watchtower (left) - object
  s+=vo('g-tower','<g>'
    +'<rect x="8" y="84" width="74" height="150" fill="url(#vgStone)" stroke="#141C22" stroke-width="1.5"/>'
    +'<path d="M6 84 V68 H20 V78 H32 V68 H46 V78 H58 V68 H72 V78 H84 V68 V84 Z" fill="url(#vgStone)" stroke="#141C22" stroke-width="1.5"/>'
    +'<g stroke="#1B262D" stroke-width="1" opacity=".8"><path d="M8 110 H82 M8 136 H82 M8 162 H82 M8 188 H82 M30 84 V110 M56 110 V136 M24 136 V162 M60 162 V188 M40 188 V214"/></g>'
    +'<g class="vg-dark"><path d="M36 104 V92 A9 9 0 0 1 54 92 V104 Z" fill="#0E161D" stroke="#141C22" stroke-width="1.2"/><path d="M36 150 V138 A9 9 0 0 1 54 138 V150 Z" fill="#0E161D" stroke="#141C22" stroke-width="1.2"/></g>'
    +'<g class="vg-lit"><ellipse cx="45" cy="98" rx="30" ry="30" fill="url(#vgGlow)" opacity=".7"/>'
    +'<path d="M36 104 V92 A9 9 0 0 1 54 92 V104 Z" fill="url(#vgGlass)" stroke="#6E431C" stroke-width="1.2"/><path d="M36 150 V138 A9 9 0 0 1 54 138 V150 Z" fill="url(#vgGlass)" stroke="#6E431C" stroke-width="1.2"/></g>'
    // tower door
    +'<path d="M32 234 V206 A13 13 0 0 1 58 206 V234 Z" fill="#2A1A10" stroke="#141C22" stroke-width="1.2"/>'
    +'</g>');
  // tower flag (banner) - lights with tower
  s+=vo('g-tower','<g class="vg-lit"><path d="M45 68 V40" stroke="#8A5422" stroke-width="2"/><path d="M46 41 L68 47 L46 54 Z" fill="#C9562E" stroke="#3A2416" stroke-width="1"/></g><g class="vg-dark"><path d="M45 68 V40" stroke="#3A2E24" stroke-width="2"/><path d="M46 41 L68 47 L46 54 Z" fill="#2A2A30" stroke="#141A20" stroke-width="1"/></g>');
  // gate wall + arch (centre)
  s+='<rect x="92" y="128" width="200" height="84" fill="url(#vgStoneD)" stroke="#121A20" stroke-width="1.5"/>'
    +'<g stroke="#1B262D" stroke-width="1" opacity=".7"><path d="M92 150 H292 M92 172 H292 M92 194 H292 M120 128 V150 M160 150 V172 M250 128 V150 M226 172 V194 M110 172 V194"/></g>';
  // crenellations along gate wall
  s+='<path d="M92 128 V118 H104 V124 H118 V118 H132 V124 H146 V118 H160 V128 Z M224 128 V118 H238 V124 H252 V118 H266 V124 H280 V118 H292 V128 Z" fill="url(#vgStoneD)" stroke="#121A20" stroke-width="1.2"/>';
  // arch opening + gate object (doors warm up when lit)
  s+=vo('g-gate','<g>'
    +'<path d="M162 212 V160 A30 30 0 0 1 222 160 V212 Z" fill="#0B1218" stroke="#121A20" stroke-width="2"/>'
    +'<g class="vg-dark"><path d="M166 212 V162 A26 26 0 0 1 218 162 V212 Z" fill="url(#vgWood)" opacity=".55"/><path d="M192 140 V212 M166 176 H218 M166 196 H218" stroke="#1A100A" stroke-width="1.4" opacity=".8"/></g>'
    +'<g class="vg-lit"><path d="M166 212 V162 A26 26 0 0 1 218 162 V212 Z" fill="#7A4A22"/><ellipse cx="192" cy="188" rx="46" ry="44" fill="url(#vgGlow)" opacity=".55"/>'
    +'<path d="M192 140 V212 M166 176 H218 M166 196 H218" stroke="#3A200E" stroke-width="1.6"/>'
    +'<g fill="#E2AC5E"><circle cx="178" cy="186" r="1.8"/><circle cx="206" cy="186" r="1.8"/></g></g>'
    // arch keystone glow trim
    +'<path d="M158 212 V160 A34 34 0 0 1 226 160 V212" fill="none" stroke="#5A4632" stroke-width="3"/>'
    +'<rect x="186" y="122" width="12" height="10" rx="2" fill="#4A3A2C" stroke="#121A20" stroke-width="1"/>'
    +'</g>');
  // left gate lantern on a post
  s+=vo('g-lampL',post(126,146,236)+'<path class="vg-dark" d="M126 146 Q126 136 138 136" fill="none" stroke="#2B3036" stroke-width="2.4"/><path class="vg-lit" d="M126 146 Q126 136 138 136" fill="none" stroke="url(#vgBrass)" stroke-width="2.4"/>'
    +'<g class="st0">'+lantern(138,138,1,0)+'</g><g class="st1">'+lantern(138,136,1,1)+'</g>'
    +'<ellipse class="vg-pool" cx="138" cy="238" rx="34" ry="9" fill="url(#vgPool)"/>');
  // right gate lantern on a post
  s+=vo('g-lampR',post(258,146,236)+'<path class="vg-dark" d="M258 146 Q258 136 246 136" fill="none" stroke="#2B3036" stroke-width="2.4"/><path class="vg-lit" d="M258 146 Q258 136 246 136" fill="none" stroke="url(#vgBrass)" stroke-width="2.4"/>'
    +'<g class="st0">'+lantern(246,138,1,0)+'</g><g class="st1">'+lantern(246,136,1,1)+'</g>'
    +'<ellipse class="vg-pool" cx="246" cy="238" rx="34" ry="9" fill="url(#vgPool)"/>');
  // canal + bridge (right)
  s+='<path d="M292 212 H360 V300 H262 Z" fill="url(#vgWater)"/>';
  s+=vo('g-bridge','<g>'
    +'<path d="M276 262 Q326 222 372 262 L372 276 Q326 240 276 276 Z" fill="url(#vgStone)" stroke="#121A20" stroke-width="1.4"/>'
    +'<path d="M296 262 V276 M316 256 V270 M338 256 V270 M356 262 V276" stroke="#1B262D" stroke-width="1" opacity=".7"/>'
    +'<path d="M274 258 Q326 216 374 258" fill="none" stroke="#5A4632" stroke-width="2.5"/>'
    // little lanterns on the bridge rail
    +'<g transform="translate(300 222) scale(.62)">'+lantern(0,0,1,0)+'</g>'
    +'<g transform="translate(344 222) scale(.62)">'+lantern(0,0,1,0)+'</g>'
    +'<g class="vg-lit"><ellipse cx="322" cy="284" rx="40" ry="8" fill="#FFC46A" opacity=".25"/></g>'
    +'</g>');
  // cottages behind right (background, not a spot)
  s+='<g opacity=".9"><path d="M300 150 V120 L322 104 L344 120 V150 Z" fill="#1B2730" stroke="#121A20" stroke-width="1.2"/><path d="M296 122 L322 100 L348 122" fill="none" stroke="#2A1A10" stroke-width="4" stroke-linejoin="round"/>'
    +'<rect x="316" y="126" width="12" height="14" rx="1" fill="#0E161D"/></g>';
  // village sign (left foreground)
  s+=vo('g-sign','<g>'
    +'<rect x="52" y="236" width="4" height="44" fill="url(#vgWood)" stroke="#1A100A" stroke-width=".8"/>'
    +'<g class="vg-dark"><path d="M28 238 H84 L90 247 L84 256 H28 Z" fill="#2E2620" stroke="#141A20" stroke-width="1.2"/></g>'
    +'<g class="vg-lit"><ellipse cx="58" cy="247" rx="44" ry="22" fill="url(#vgGlow)" opacity=".6"/><path d="M28 238 H84 L90 247 L84 256 H28 Z" fill="url(#vgWood)" stroke="#1A100A" stroke-width="1.2"/>'
    +'<g transform="translate(57 238) scale(.42)">'+lantern(0,0,1,0)+'</g></g>'
    +'</g>');
  // cobblestone lanterns along the lane (foreground pair)
  s+=vo('g-cobble','<g>'
    +'<g transform="translate(146 262) scale(.78)">'+lantern(0,0,1,0)+'</g>'
    +'<g transform="translate(234 262) scale(.78)">'+lantern(0,0,1,0)+'</g>'
    +'<ellipse class="vg-pool" cx="146" cy="292" rx="26" ry="7" fill="url(#vgPool)"/><ellipse class="vg-pool" cx="234" cy="292" rx="26" ry="7" fill="url(#vgPool)"/>'
    +'</g>');
  s+=fireflies([[100,110,1.3],[200,96,1.1],[280,120,1.2],[66,200,1],[320,180,1.1]]);
  s+='</svg>';
  return s;
}

// ---------------- Chapel (bishop) ----------------
function chapel(){
  var s='<svg class="vscene" viewBox="0 0 360 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chapel">';
  s+='<rect width="360" height="300" fill="url(#vgSky)"/>';
  s+=stars([[18,30,1],[60,16,0.8,.6],[96,44,1,.8],[140,20,0.9],[300,18,1],[334,52,0.8,.6],[250,14,0.8,.5],[40,80,0.7,.5]]);
  s+=moon(40,40,14);
  s+='<path d="M0 170 C60 150 120 160 180 166 C240 172 300 150 360 160 V300 H0 Z" fill="#10202B"/>';
  s+='<rect y="236" width="360" height="64" fill="url(#vgGround)"/>';
  // bell tower (left side of chapel)
  s+=vo('g-bell','<g>'
    +'<rect x="62" y="70" width="52" height="170" fill="url(#vgStone)" stroke="#121A20" stroke-width="1.5"/>'
    +'<path d="M58 70 L88 26 L118 70 Z" fill="url(#vgRoof)" stroke="#121A20" stroke-width="1.5"/>'
    +'<path d="M88 26 V12 M82 17 H94" stroke="#8A7A5A" stroke-width="1.6"/>'
    +'<path d="M76 116 V94 A12 12 0 0 1 100 94 V116 Z" fill="#0B1218" stroke="#121A20" stroke-width="1.2"/>'
    +'<g class="vg-dark"><path d="M81 110 C81 100 84 96 88 96 C92 96 95 100 95 110 Z" fill="#232A30"/><rect x="80" y="110" width="16" height="2.4" fill="#232A30"/></g>'
    +'<g class="vg-lit"><ellipse cx="88" cy="104" rx="28" ry="28" fill="url(#vgGlow)" opacity=".7"/><path d="M81 110 C81 100 84 96 88 96 C92 96 95 100 95 110 Z" fill="url(#vgBrass)"/><rect x="80" y="110" width="16" height="2.4" fill="#C9934A"/><circle cx="88" cy="114" r="1.6" fill="#6E431C"/></g>'
    +'<g stroke="#1B262D" stroke-width="1" opacity=".7"><path d="M62 140 H114 M62 170 H114 M62 200 H114 M86 140 V170 M76 170 V200 M100 200 V236"/></g>'
    +'</g>');
  // chapel body
  s+='<path d="M114 240 V112 L206 52 L298 112 V240 Z" fill="url(#vgStone)" stroke="#121A20" stroke-width="1.6"/>'
    +'<path d="M106 116 L206 46 L306 116" fill="none" stroke="url(#vgRoof)" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>'
    +'<g stroke="#1B262D" stroke-width="1" opacity=".55"><path d="M114 150 H298 M114 180 H298 M114 210 H298 M150 150 V180 M250 150 V180 M130 210 V240 M270 180 V210"/></g>';
  // rose window (the Chapel's heart)
  s+=vo('g-rose','<g transform="translate(206 118)">'
    +'<g class="vg-lit"><circle r="50" fill="url(#vgGlow)" opacity=".75"/></g>'
    +'<circle r="34" fill="#0E161D" stroke="#5A4632" stroke-width="3"/>'
    +'<g class="vg-dark"><circle r="31" fill="#141E27"/>'
    +'<g fill="#1B2833" stroke="#0B1218" stroke-width="1"><path d="M0 0 L0 -30 A30 30 0 0 1 21 -21 Z"/><path d="M0 0 L21 -21 A30 30 0 0 1 30 0 Z"/><path d="M0 0 L30 0 A30 30 0 0 1 21 21 Z"/><path d="M0 0 L21 21 A30 30 0 0 1 0 30 Z"/><path d="M0 0 L0 30 A30 30 0 0 1 -21 21 Z"/><path d="M0 0 L-21 21 A30 30 0 0 1 -30 0 Z"/><path d="M0 0 L-30 0 A30 30 0 0 1 -21 -21 Z"/><path d="M0 0 L-21 -21 A30 30 0 0 1 0 -30 Z"/></g>'
    +'<circle r="8" fill="#1E2A34" stroke="#0B1218" stroke-width="1"/></g>'
    +'<g class="vg-lit">'
    +'<g stroke="#2A1A10" stroke-width="1"><path d="M0 0 L0 -30 A30 30 0 0 1 21 -21 Z" fill="#F6C35A"/><path d="M0 0 L21 -21 A30 30 0 0 1 30 0 Z" fill="#3FA7A0"/><path d="M0 0 L30 0 A30 30 0 0 1 21 21 Z" fill="#D9583C"/><path d="M0 0 L21 21 A30 30 0 0 1 0 30 Z" fill="#F2D98A"/>'
    +'<path d="M0 0 L0 30 A30 30 0 0 1 -21 21 Z" fill="#3E6FB8"/><path d="M0 0 L-21 21 A30 30 0 0 1 -30 0 Z" fill="#E08A2E"/><path d="M0 0 L-30 0 A30 30 0 0 1 -21 -21 Z" fill="#4FAE7A"/><path d="M0 0 L-21 -21 A30 30 0 0 1 0 -30 Z" fill="#C9562E"/></g>'
    +'<circle r="8" fill="#FFF1C9" stroke="#6E431C" stroke-width="1.2"/></g>'
    +'<g stroke="#5A4632" stroke-width="1.6"><path d="M0 -31 V31 M-31 0 H31 M-22 -22 L22 22 M22 -22 L-22 22"/></g>'
    +'</g>');
  // left stained window
  function stained(id,x,stylePair){
    return vo(id,'<g transform="translate('+x+' 0)">'
      +'<path d="M-15 214 V166 A15 15 0 0 1 15 166 V214 Z" fill="#0B1218" stroke="#5A4632" stroke-width="2.4"/>'
      +'<g class="vg-dark"><path d="M-12 211 V167 A12 12 0 0 1 12 167 V211 Z" fill="#141E27"/><path d="M0 156 V211 M-12 186 H12" stroke="#0B1218" stroke-width="1.2"/></g>'
      +'<g class="vg-lit"><ellipse cy="186" rx="36" ry="46" fill="url(#vgGlow)" opacity=".6"/>'
      +'<g class="st0"><path d="M-12 186 V167 A12 12 0 0 1 0 155 V186 Z" fill="#F6C35A"/><path d="M0 155 A12 12 0 0 1 12 167 V186 H0 Z" fill="#E08A2E"/><rect x="-12" y="186" width="12" height="25" fill="#D9583C"/><rect x="0" y="186" width="12" height="25" fill="#F2D98A"/></g>'
      +'<g class="st1"><path d="M-12 186 V167 A12 12 0 0 1 0 155 V186 Z" fill="#3FA7A0"/><path d="M0 155 A12 12 0 0 1 12 167 V186 H0 Z" fill="#3E6FB8"/><rect x="-12" y="186" width="12" height="25" fill="#4FAE7A"/><rect x="0" y="186" width="12" height="25" fill="#7FC7D9"/></g>'
      +'<path d="M0 156 V211 M-12 186 H12" stroke="#2A1A10" stroke-width="1.4"/></g>'
      +'</g>');
  }
  s+=stained('g-winL',152);
  s+=stained('g-winR',260);
  // door
  s+='<path d="M188 240 V206 A18 18 0 0 1 224 206 V240 Z" fill="url(#vgWood)" stroke="#1A100A" stroke-width="1.6"/><path d="M206 190 V240" stroke="#2A1A10" stroke-width="1.2"/><circle cx="214" cy="222" r="1.8" fill="#C9934A"/>';
  // door lantern above the door
  s+=vo('g-door','<g><path d="M206 176 V184" stroke="url(#vgBrass)" stroke-width="1.6"/>'
    +'<g class="st0">'+lantern(206,182,.72,0)+'</g><g class="st1">'+lantern(206,182,.72,1)+'</g></g>');
  // chapel path (foreground) with stepping stones that glow
  s+='<path d="M176 300 L196 240 H218 L244 300 Z" fill="#332C26" opacity=".9"/>';
  s+=vo('g-path','<g>'
    +'<g class="vg-dark"><ellipse cx="206" cy="262" rx="12" ry="4.5" fill="#2A2E32"/><ellipse cx="200" cy="280" rx="14" ry="5" fill="#2A2E32"/><ellipse cx="214" cy="296" rx="16" ry="5" fill="#2A2E32"/></g>'
    +'<g class="vg-lit"><ellipse cx="206" cy="262" rx="22" ry="9" fill="url(#vgPool)"/><ellipse cx="200" cy="280" rx="26" ry="10" fill="url(#vgPool)"/><ellipse cx="214" cy="296" rx="30" ry="10" fill="url(#vgPool)"/>'
    +'<ellipse cx="206" cy="262" rx="12" ry="4.5" fill="#7A6040"/><ellipse cx="200" cy="280" rx="14" ry="5" fill="#7A6040"/><ellipse cx="214" cy="296" rx="16" ry="5" fill="#7A6040"/></g>'
    +'<g transform="translate(166 244) scale(.66)">'+lantern(0,0,1,0)+'</g>'
    +'<g transform="translate(248 244) scale(.66)">'+lantern(0,0,1,0)+'</g>'
    +'</g>');
  // bishop's lantern: a tall standing lantern on a pedestal by the path (right foreground)
  s+=vo('g-bishop','<g>'
    +'<path d="M300 262 H330 L326 272 H304 Z" fill="url(#vgStone)" stroke="#121A20" stroke-width="1.2"/><rect x="306" y="246" width="18" height="17" fill="url(#vgStoneD)" stroke="#121A20" stroke-width="1"/>'
    +'<g transform="translate(315 206) scale(1.15)">'+lantern(0,0,1,0)+'</g>'
    +'<ellipse class="vg-pool" cx="315" cy="276" rx="34" ry="9" fill="url(#vgPool)"/>'
    +'</g>');
  s+=fireflies([[140,90,1.2],[320,110,1.1],[30,200,1],[240,40,0.9],[160,250,1]]);
  s+='</svg>';
  return s;
}
g.KLVillageArt={defs:DEFS,gate:gate,chapel:chapel};
})(typeof window!=="undefined"?window:globalThis);
