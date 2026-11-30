/* Knight Lights sound effects + generative music (pass A, 2026-11-30, Designer; pass B: moved to skin/, king + mixed modes, guarded first-tap unlock).
   Self-made with the Web Audio API: no audio files, no samples, no third-party assets, $0.
   - Nothing is created on load. The AudioContext is created (or resumed) only inside the first user gesture (pointerup / keydown / click).
   - Every public call is wrapped in try/catch: no AudioContext, a throwing context or a blocked resume = the game plays silently.
   - Effects bus ~0.17, music bus ~0.07 (clearly under the effects). Every effect is shorter than 1.2 s.
   - Music: "Lantern Night" - a slow music-box pluck wandering a pentatonic scale (seeded random walk, long rests) over a warm
     pad that moves through I-vi-IV-V every 8-16 bars, low-passed, with a delay/feedback echo. Lookahead scheduler (one timer,
     ~120 ms tick, 0.6 s ahead), pad voices persist and glide, so CPU stays light. Queen chapter = brighter mode, higher register;
     King chapter = same pentatonic a fourth lower and a touch sparser (cosy); mixed boards = pentatonic + major 7th, a tone higher
     (a little curious). Each mode changes only the note pool / register / density; tempo, pad and mix stay the same (pass B).
   Port note: the Android/iOS build needs native equivalents (see PORT-NOTES "Sound"). */
(function(g){"use strict";
var SFX_GAIN=0.17,MUSIC_GAIN=0.07,DUCK=0.25,BPM=66,STEP=60/BPM/2,LOOK=0.6,TICK=120;
// chapter -> mode. base = R/B/N. Q = brighter (lydian-tinted pentatonic, a fifth higher). K = lower + sparser. M = pent + maj7, a tone up. dens = note chance per step.
var MODES={base:{root:62,scale:[0,2,4,7,9],bright:0},Q:{root:69,scale:[0,2,4,6,7,9,11],bright:1},K:{root:57,scale:[0,2,4,7,9],bright:0,dens:0.38},M:{root:64,scale:[0,2,4,7,9,11],bright:0,dens:0.45}};
var CHORDS={I:[0,4,7],vi:[-3,0,4],IV:[-7,-3,0],V:[-5,-1,2]};
var NEXT={I:["vi","IV","V","IV"],vi:["IV","IV","V","I"],IV:["V","I","I","vi"],V:["I","I","vi","IV"]};
var A={ctx:null,created:0,sfx:true,music:true,unlocked:false,hidden:false,chapter:"R",running:false,errors:0,
  _timer:null,_pad:null,_next:0,_bar:0,_chord:"I",_chordLeft:8,_deg:7,_rest:4,_phrase:0,_rng:null,_noise:null,_duckUntil:0};
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function seed(){var s=(g.KL_AUDIO_SEED!=null)?g.KL_AUDIO_SEED:((Date.now()^(Math.random()*4294967296))>>>0);A._rng=mulberry(s);}
function rnd(){if(!A._rng)seed();return A._rng();}
function pick(a){return a[Math.floor(rnd()*a.length)];}
function mtof(m){return 440*Math.pow(2,(m-69)/12);}
function mode(){return MODES[A.chapter]||MODES.base;}
function safe(fn){return function(){try{return fn.apply(null,arguments);}catch(e){A.errors++;return undefined;}};}
function Ctor(){return g.AudioContext||g.webkitAudioContext||null;}
function ensure(){if(A.ctx)return A.ctx;var C=Ctor();if(!C)return null;var c=new C();A.created++;A.ctx=c;
  A.sfxBus=c.createGain();A.sfxBus.gain.value=SFX_GAIN;A.sfxBus.connect(c.destination);
  A.musIn=c.createGain();A.musIn.gain.value=1;
  A.lp=c.createBiquadFilter();A.lp.type="lowpass";A.lp.frequency.value=2200;A.lp.Q.value=0.4;
  A.musOut=c.createGain();A.musOut.gain.value=0.0001;
  A.dl=c.createDelay(2);A.dl.delayTime.value=STEP*3;A.fb=c.createGain();A.fb.gain.value=0.34;
  A.dlp=c.createBiquadFilter();A.dlp.type="lowpass";A.dlp.frequency.value=1500;A.wet=c.createGain();A.wet.gain.value=0.42;
  A.musIn.connect(A.lp);A.lp.connect(A.musOut);A.lp.connect(A.dl);A.dl.connect(A.dlp);A.dlp.connect(A.fb);A.fb.connect(A.dl);A.dlp.connect(A.wet);A.wet.connect(A.musOut);
  A.musOut.connect(c.destination);return c;}
// one enveloped oscillator; returns end time
function voice(dest,type,f,t0,dur,peak,o){o=o||{};var c=A.ctx,os=c.createOscillator(),ga=c.createGain();os.type=type;os.frequency.setValueAtTime(f,t0);
  if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,t0+(o.glide||dur*0.6));if(o.detune)os.detune.value=o.detune;
  var att=o.att||0.006;ga.gain.setValueAtTime(0.0001,t0);ga.gain.exponentialRampToValueAtTime(peak,t0+att);ga.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
  os.connect(ga);if(o.filter){var fl=c.createBiquadFilter();fl.type=o.filter[0];fl.frequency.value=o.filter[1];fl.Q.value=o.filter[2]||0.7;ga.connect(fl);fl.connect(dest);}else ga.connect(dest);
  os.start(t0);os.stop(t0+dur+0.05);return t0+dur;}
function noise(dest,t0,dur,peak,bp){var c=A.ctx;if(!A._noise){var n=Math.floor(c.sampleRate*0.2),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0),r=mulberry(7);for(var i=0;i<n;i++)d[i]=r()*2-1;A._noise=b;}
  var s=c.createBufferSource(),ga=c.createGain(),f=c.createBiquadFilter();s.buffer=A._noise;f.type="bandpass";f.frequency.value=bp;f.Q.value=2.5;
  ga.gain.setValueAtTime(0.0001,t0);ga.gain.exponentialRampToValueAtTime(peak,t0+0.003);ga.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
  s.connect(f);f.connect(ga);ga.connect(dest);s.start(t0);s.stop(t0+dur+0.02);return t0+dur;}
var PENT=[0,2,4,7,9,12,14,16,19,21];
// effects: each returns its length in seconds (all < 1.2 s). Played only after unlock, only when sfx is on.
var FX={
 place:function(t){noise(A.sfxBus,t,0.06,0.5,1100);return voice(A.sfxBus,"sine",320,t,0.11,0.45,{to:210,glide:0.07});},            // soft wooden tap
 remove:function(t){voice(A.sfxBus,"sine",1568,t+0.012,0.32,0.07);return voice(A.sfxBus,"sine",1046.5,t,0.48,0.2);},             // gentle chime
 clash:function(t){voice(A.sfxBus,"triangle",58,t,0.22,0.22,{filter:["lowpass",260]});return voice(A.sfxBus,"sine",120,t,0.3,0.42,{to:68,glide:0.18,filter:["lowpass",380]});}, // low muted thud
 clue:function(t,i){var f=mtof(74+PENT[Math.min(i||0,PENT.length-1)]);voice(A.sfxBus,"sine",f*2,t+0.03,0.4,0.05,{att:0.03});
   return voice(A.sfxBus,"triangle",f,t,0.62,0.2,{to:f*1.06,glide:0.14,att:0.02,filter:["lowpass",3200]});},                         // soft rising lantern tone
 win:function(t){var m=mode().root,notes=[m-12,m-8,m-5,m,m+4],end=t;notes.forEach(function(n,i){end=Math.max(end,voice(A.sfxBus,i%2?"sine":"triangle",mtof(n),t+i*0.045,1.05-i*0.03,0.16,{att:0.04,filter:["lowpass",2600]}));});
   duck(t,1.15);return end-t;}                                                                                                 // warm chord ~1 s
};
function play(name,arg,delay){if(!A.sfx||!A.ctx||A.hidden||A.ctx.state!=="running"&&A.ctx.state!=="suspended")return 0;var f=FX[name];if(!f)return 0;var t=A.ctx.currentTime+0.01+Math.max(0,Math.min(0.5,delay||0));A.last=name;A.plays=(A.plays||0)+1;return f(t,arg);}
function duck(t,len){if(!A.ctx||!A.musOut)return;var g0=A.musOut.gain;A._duckUntil=t+len;if(!A.running)return;
  g0.cancelScheduledValues(t);g0.setTargetAtTime(MUSIC_GAIN*DUCK,t,0.03);g0.setTargetAtTime(MUSIC_GAIN,t+len,0.45);}
// ---- music ----
function padStart(t){var c=A.ctx,p={osc:[],gain:c.createGain(),f:c.createBiquadFilter(),lfo:c.createOscillator(),lg:c.createGain()};
  p.f.type="lowpass";p.f.frequency.value=650;p.f.Q.value=0.6;p.gain.gain.setValueAtTime(0.0001,t);p.gain.gain.exponentialRampToValueAtTime(0.32,t+3);
  p.lfo.frequency.value=0.045;p.lg.gain.value=220;p.lfo.connect(p.lg);p.lg.connect(p.f.frequency);p.lfo.start(t);
  for(var i=0;i<3;i++){for(var k=0;k<2;k++){var o=c.createOscillator(),og=c.createGain();o.type=k?"sawtooth":"triangle";o.detune.value=k?(i%2?7:-7):0;og.gain.value=k?0.05:0.16;o.connect(og);og.connect(p.f);o.start(t);p.osc.push(o);}}
  p.f.connect(p.gain);p.gain.connect(A.musIn);A._pad=p;padChord(t,0.05);}
function padChord(t,tc){var p=A._pad;if(!p)return;var m=mode().root-12,ch=CHORDS[A._chord];for(var i=0;i<p.osc.length;i++){p.osc[i].frequency.setTargetAtTime(mtof(m+ch[Math.floor(i/2)]),t,tc==null?1.4:tc);}}
function padStop(t){var p=A._pad;if(!p)return;A._pad=null;p.gain.gain.cancelScheduledValues(t);p.gain.gain.setTargetAtTime(0.0001,t,0.2);var end=t+1.2;p.osc.forEach(function(o){o.stop(end);});p.lfo.stop(end);}
function pluck(t,midi,vel){var f=mtof(midi),b=mode().bright;voice(A.musIn,"sine",f,t,1.7,0.2*vel,{att:0.004});voice(A.musIn,"sine",f*2.005,t,0.7,0.06*vel*(1+b),{att:0.003});return t;}
function step(t){var M=mode(),sc=M.scale,n=sc.length;
  if(A._bar%8===0&&A._bar>0){if(--A._chordLeft<=0){A._chord=pick(NEXT[A._chord]);A._chordLeft=1+Math.floor(rnd()*2);padChord(t);}} // a chord lasts 8-16 bars (1-2 x 8)
  A._bar=(A._bar+1)%8; // 8 eighth-steps = one bar of 4 beats
  if(A._rest>0){A._rest--;return;}
  if(rnd()<(M.dens||0.45)){ // play a note: seeded random walk on the scale, pulled back to the middle, chord tones on the downbeat
    var r=rnd(),d=r<0.18?-2:r<0.45?-1:r<0.55?0:r<0.82?1:2;A._deg=Math.max(0,Math.min(2*n,A._deg+d+(A._deg>n+3?-1:A._deg<n-3?1:0)));
    var oct=Math.floor(A._deg/n),midi=M.root+12*oct+sc[A._deg%n];
    if(A._bar===1){var ch=CHORDS[A._chord].map(function(x){return((x%12)+12)%12;}),pc=((midi-M.root)%12+12)%12,best=midi,bd=99;
      for(var k=-2;k<=2;k++){var q=((pc+k)%12+12)%12;if(ch.indexOf(q)>=0&&Math.abs(k)<bd){bd=Math.abs(k);best=midi+k;}}midi=best;}
    pluck(t+(rnd()-0.5)*0.02,midi,0.6+rnd()*0.4);
    if(++A._phrase>=2+Math.floor(rnd()*3)){A._phrase=0;A._rest=4+Math.floor(rnd()*10);} // phrase of 2-4 notes, then 2-7 beats of rest
  }}
function tick(){A._timer=null;if(!A.running||!A.ctx)return;try{var c=A.ctx;if(c.state==="running"){while(A._next<c.currentTime+LOOK){step(A._next);A._next+=STEP;}}
  }catch(e){A.errors++;}A._timer=setTimeout(tick,TICK);}
function startMusic(){if(A.running||!A.music||A.hidden||!A.unlocked||!A.ctx)return;var c=A.ctx,t=c.currentTime;A.running=true;
  A.musOut.gain.cancelScheduledValues(t);A.musOut.gain.setValueAtTime(Math.max(0.0001,A.musOut.gain.value),t);A.musOut.gain.exponentialRampToValueAtTime(MUSIC_GAIN,t+2.5); // short fade-in
  if(!A._pad)padStart(t);A._next=t+0.15;A._rest=4;tick();}
function stopMusic(){A.running=false;if(A._timer){clearTimeout(A._timer);A._timer=null;}if(!A.ctx)return;var t=A.ctx.currentTime;
  A.musOut.gain.cancelScheduledValues(t);A.musOut.gain.setTargetAtTime(0.0001,t,0.15);padStop(t);}
function unlock(){if(A.hidden)return;var c=ensure();if(!c)return;A.unlocked=true;var go=function(){try{startMusic();}catch(e){A.errors++;}};
  if(c.state!=="running"&&c.resume){var p=c.resume();if(p&&p.then)p.then(go,function(){});else go();}else go();}
// first-tap unlock: guarded like every other entry point (a blocked / throwing AudioContext must never surface as an uncaught error)
var onGesture=safe(function(){unlock();});
var api={
 unlock:safe(unlock),play:safe(play),
 setSfx:safe(function(on){A.sfx=!!on;}),
 setMusic:safe(function(on){A.music=!!on;if(!A.music)stopMusic();else if(A.unlocked)unlock();}),
 setChapter:safe(function(t){var was=mode();A.chapter=t||"R";if(mode()!==was&&A._pad&&A.ctx)padChord(A.ctx.currentTime,0.8);}),
 duck:safe(function(len){if(A.ctx)duck(A.ctx.currentTime,len||1.1);}),
 visibility:safe(function(hidden){A.hidden=!!hidden;if(hidden){stopMusic();if(A.ctx&&A.ctx.suspend&&A.ctx.state==="running")A.ctx.suspend();}
   else if(A.unlocked)unlock();}),
 state:function(){return{last:A.last||null,plays:A.plays||0,ctx:!!A.ctx,created:A.created,ctxState:A.ctx?A.ctx.state:null,sfx:A.sfx,music:A.music,running:A.running,timer:!!A._timer,unlocked:A.unlocked,hidden:A.hidden,chapter:A.chapter,errors:A.errors,pad:!!A._pad};},
 MUSIC_GAIN:MUSIC_GAIN,SFX_GAIN:SFX_GAIN,MODES:MODES
};
g.KLAudio=api;
try{if(g.document){["pointerup","keydown","click","touchend"].forEach(function(ev){g.document.addEventListener(ev,onGesture,true);});
  g.document.addEventListener("visibilitychange",function(){api.visibility(g.document.visibilityState==="hidden");});}}catch(e){A.errors++;}
})(typeof window!=="undefined"?window:globalThis);
