// Newtonian mechanics, by the sections of OpenStax University Physics Volume 1, chapters 1 to 6.
// Every answer is typed (no multiple choice). Generated problems change their numbers on each retake.
// Numeric answers are accepted within about 1%, so a value rounded to three significant figures passes.
// The final exam's problems appear in no quiz. Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
// Shared helpers for the physics courses (copied into each course file's block).
const g=9.8,GS=' Use <i>g</i> = 9.8 m/s².';
// A number as shown: three significant figures, powers of ten for very large or small values, real minus signs.
const S=(x,p=3)=>{if(!isFinite(x))return String(x);if(x===0)return'0';const a=Math.abs(x);let s;
  if(a>=1e5||a<1e-3){const[m,e]=x.toExponential(p-1).split('e');s=String(+m)+' × 10<sup>'+(+e)+'</sup>'}else s=String(+x.toPrecision(p));return s.replace(/-/g,'−')};
// Answer keys: a number accepted within 1% (so three significant figures pass), an angle in degrees within half a degree,
// a list within 1% of its largest entry, an exact list, words.
const K=(v,r=.01)=>({n:v,tol:Math.abs(v)*r||1e-9,show:S(v)});
const A=v=>({n:v,tol:.5,show:S(v)+'°'});
const L=(a,r=.01)=>(a=a.map(x=>Math.abs(x)<1e-9*Math.max(...a.map(Math.abs))?0:x),{l:a,tol:Math.max(...a.map(Math.abs))*r||1e-9,show:a.map(x=>S(x)).join(', ')});
const LI=a=>({l:a,show:a.map(x=>S(x)).join(', ')});
const W=(...w)=>({w});
const D=(a,b,d=1)=>+(a+Math.random()*(b-a)).toFixed(d);
const pk=a=>a[R(0,a.length-1)];
const N=x=>String(x).replace(/-/g,'−');
const nz=(a,b)=>{let v=0;while(!v)v=R(a,b);return v};
const rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI,ang=(y,x)=>{const d=deg(Math.atan2(y,x));return d<0?d+360:d};
const sci=(m,e)=>e?`${m} × 10<sup>${N(e)}</sup>`:String(m);
const vec=c=>'('+c.map(N).join(', ')+')';
// Terms joined with their signs: T([[3,'<i>t</i>'],[-2,'<i>t</i>²']]) is 3t − 2t². A coefficient of ±1 is left unwritten before a letter.
const T=a=>a.filter(x=>x[0]).map(([c,s],i)=>{const m=Math.abs(c),b=(m===1&&s?'':S(m))+s;return i?(c<0?' − ':' + ')+b:(c<0?'−':'')+b}).join('')||'0';
const nz2=(a,b)=>{let v=0;while(Math.abs(v)<2)v=R(a,b);return v};
// ---- Chapters 1 and 2 ----
SECS.push(
{id:'1.1',t:'The scope and scale of physics',
q:[
['orders of magnitude','The diameter of a hydrogen atom is about 10<sup>−10</sup> m and the diameter of the observable universe is about 10<sup>26</sup> m. How many orders of magnitude (powers of ten) separate the two?',K(36),'26 − (−10) = 36. Physics works across this whole range of lengths.'],
['orders of magnitude','The Earth\'s mass is 5.97 × 10<sup>24</sup> kg and a person\'s is 70 kg. By how many orders of magnitude is the Earth heavier? Round log<sub>10</sub> of the ratio to the nearest whole number.',K(23),'5.97 × 10<sup>24</sup>/70 = 8.53 × 10<sup>22</sup>, and log<sub>10</sub> of that is 22.93, which rounds to 23.']],
g:[
['orders of magnitude','Order of magnitude',()=>{const m=pk([1.2,1.5,2,2.4,5,6,7.5,8,9]),e=nz(-12,12),v=m*10**e,n=Math.round(Math.log10(v));
  return{q:`A length is ${m} × 10<sup>${N(e)}</sup> m. What is its order of magnitude? Give the whole number <i>n</i> nearest to log<sub>10</sub> of the length in metres, so that 10<sup><i>n</i></sup> m is the nearest power of ten on a logarithmic scale.`,a:K(n),
  ex:`log<sub>10</sub>(${m} × 10<sup>${N(e)}</sup>) = ${N(e)} + log<sub>10</sub> ${m} = ${S(Math.log10(v),4)}, which rounds to ${N(n)}.${m>=5?' A mantissa above √10 ≈ 3.16 rounds up to the next power.':''}`}}],
['orders of magnitude','Comparing scales',()=>{let a,b,e1,e2,r;do{a=pk([1.5,2,3,4,6,8]);b=pk([1.5,2,3,4,6,8]);e1=R(-3,9);e2=e1-R(2,12);r=Math.log10(a*10**e1/(b*10**e2))}while(Math.abs(r-Math.round(r))>.4);
  const q=pk([['time','s','lasts'],['mass','kg','weighs'],['length','m','measures']]);
  return{q:`One ${q[0]} is ${sci(a,e1)} ${q[1]} and another is ${sci(b,e2)} ${q[1]}. By how many orders of magnitude is the first larger? Round log<sub>10</sub> of their ratio to the nearest whole number.`,a:K(Math.round(r)),
  ex:`The ratio is ${S(a*10**e1/(b*10**e2))}, and log<sub>10</sub> of it is ${S(r,4)}, which rounds to ${Math.round(r)}.`}}],
['orders of magnitude,unit conversion','Light travel time',()=>{const d=pk([['from the Moon to the Earth',3.84e8],['from the Sun to the Earth',1.5e11],['across a 100 m running track',100],['from New York to Los Angeles',3.9e6],['from Neptune to the Sun',4.5e12],['across the Milky Way',9.5e20]]);
  return{q:`Light travels at 3.00 × 10<sup>8</sup> m/s. The distance ${d[0]} is about ${S(d[1])} m. How long does light take to cover it, in seconds?`,a:K(d[1]/3e8),
  ex:`t = d/c = ${S(d[1])}/(3.00 × 10<sup>8</sup>) = ${S(d[1]/3e8)} s.`}}]]},

{id:'1.2',t:'Units and standards',
q:[
['si units','How many base units does the International System of Units (SI) have?',K(7),'Metre, kilogram, second, ampere, kelvin, mole and candela. Every other SI unit is built from these.'],
['si units','Since 2019 the metre has been defined by fixing the exact value of which constant? Give its name.',W('speed of light','the speed of light','speed of light in vacuum','speed of light in a vacuum','the speed of light in vacuum','the speed of light in a vacuum','c'),'The second is fixed by a caesium transition, and the metre is the distance light travels in vacuum in 1/299 792 458 of a second.'],
['si units','Since 2019 the kilogram has been defined by fixing the exact value of which constant? Give its name.',W('planck constant','the planck constant','planck\'s constant','plancks constant','h'),'The old platinum–iridium cylinder in Paris was retired; the kilogram now follows from h, the metre and the second.']],
g:[
['metric prefixes,si units','Prefix to base unit',()=>{const p=pk([['k',3],['M',6],['G',9],['c',-2],['m',-3],['µ',-6]]),u=pk([['m','metres'],['s','seconds'],['N','newtons'],['J','joules'],['W','watts']]);
  const p2=p[0]==='c'&&u[0]!=='m'?['m',-3]:p,v=D(1.1,9.9,1);
  return{q:`Express ${v} ${p2[0]}${u[0]} in ${u[1]} (${u[0]}).`,a:K(v*10**p2[1]),ex:`${p2[0]} means 10<sup>${N(p2[1])}</sup>, so ${v} ${p2[0]}${u[0]} = ${v} × 10<sup>${N(p2[1])}</sup> ${u[0]} = ${S(v*10**p2[1])} ${u[0]}.`}}],
['metric prefixes','Prefix to prefix',()=>{const P=[['G',9],['M',6],['k',3],['m',-3],['µ',-6],['n',-9]];let a=pk(P),b=pk(P);while(a===b||a[1]-b[1]<-6)b=pk(P);const u=pk(['m','s','g']),v=R(2,950);
  return{q:`Convert ${v} ${a[0]}${u} to ${b[0]}${u}.`,a:K(v*10**(a[1]-b[1])),ex:`1 ${a[0]}${u} = 10<sup>${N(a[1]-b[1])}</sup> ${b[0]}${u}, so ${v} ${a[0]}${u} = ${S(v*10**(a[1]-b[1]))} ${b[0]}${u}.`}}]]},

{id:'1.3',t:'Unit conversion',
q:[
['unit conversion','A car travels at 60.0 miles per hour. Using 1 mile = 1609 m, find its speed in m/s.',K(60*1609/3600),'60.0 × 1609 m per 3600 s = 26.8 m/s. Multiply by conversion factors equal to 1, so the unwanted units cancel.']],
g:[
['unit conversion','Kilometres per hour to metres per second',()=>{const v=R(18,140);return{q:`A train moves at ${v} km/h. What is its speed in m/s?`,a:K(v/3.6),ex:`${v} km/h × (1000 m/1 km) × (1 h/3600 s) = ${v}/3.6 = ${S(v/3.6)} m/s.`}}],
['unit conversion','Metres per second to kilometres per hour',()=>{const v=D(1.5,45,1);return{q:`A sprinter's top speed is ${v} m/s. What is it in km/h?`,a:K(v*3.6),ex:`${v} m/s × 3600 s/h ÷ 1000 m/km = ${v} × 3.6 = ${S(v*3.6)} km/h.`}}],
['unit conversion','Area conversion',()=>{const t=R(0,1),v=t?R(15,950):D(0.2,9.5,2);return t?{q:`A sheet has an area of ${v} cm². What is its area in m²?`,a:K(v*1e-4),ex:`1 cm = 10<sup>−2</sup> m, so 1 cm² = 10<sup>−4</sup> m². ${v} cm² = ${S(v*1e-4)} m².`}
  :{q:`A table top has an area of ${v} m². What is its area in cm²?`,a:K(v*1e4),ex:`1 m² = (100 cm)² = 10<sup>4</sup> cm², so ${v} m² = ${S(v*1e4)} cm².`}}],
['unit conversion','Volume conversion',()=>{const t=R(0,1),v=t?D(0.5,95,1):R(20,900);return t?{q:`A tank holds ${v} litres. What is its volume in m³? (1 L = 1000 cm³.)`,a:K(v*1e-3),ex:`1 L = 1000 cm³ = 10<sup>−3</sup> m³, so ${v} L = ${S(v*1e-3)} m³.`}
  :{q:`A cup holds ${v} cm³. What is its volume in m³?`,a:K(v*1e-6),ex:`1 cm³ = (10<sup>−2</sup> m)³ = 10<sup>−6</sup> m³, so ${v} cm³ = ${S(v*1e-6)} m³.`}}],
['unit conversion,density','Density conversion',()=>{const v=D(0.6,19.3,2);return{q:`A metal has a density of ${v} g/cm³. What is its density in kg/m³?`,a:K(v*1000),ex:`1 g/cm³ = 10<sup>−3</sup> kg/10<sup>−6</sup> m³ = 1000 kg/m³, so ${v} g/cm³ = ${S(v*1000)} kg/m³.`}}]]},

{id:'1.4',t:'Dimensional analysis',
q:[
['dimensional analysis','The period <i>T</i> of a simple pendulum depends only on its length <i>L</i> and on <i>g</i>: <i>T</i> = <i>C</i> <i>L</i><sup><i>a</i></sup> <i>g</i><sup><i>b</i></sup>, where <i>C</i> is a pure number. Find <i>a</i> and <i>b</i>, separated by commas.',LI([0.5,-0.5]),'Dimensions: T = L<sup>a</sup>(L T<sup>−2</sup>)<sup>b</sup>. Matching T: −2b = 1, so b = −1/2. Matching L: a + b = 0, so a = 1/2. Indeed T = 2π√(L/g).'],
['dimensional analysis','The speed of a wave on a string depends on the tension <i>F</i> (a force) and the mass per unit length μ: <i>v</i> = <i>C</i> <i>F</i><sup><i>a</i></sup> μ<sup><i>b</i></sup>, where <i>C</i> is a pure number. Find <i>a</i> and <i>b</i>, separated by commas.',LI([0.5,-0.5]),'L T<sup>−1</sup> = (M L T<sup>−2</sup>)<sup>a</sup>(M L<sup>−1</sup>)<sup>b</sup>. T: −2a = −1, so a = 1/2. M: a + b = 0, so b = −1/2. L: a − b = 1 checks.'],
['dimensional analysis','In Newton\'s law of gravitation, <i>F</i> = <i>G m</i><sub>1</sub><i>m</i><sub>2</sub>/<i>r</i><sup>2</sup>. Give the exponents of M, L and T in the dimension of <i>G</i>, in that order, separated by commas.',LI([-1,3,-2]),'G = F r²/(m₁m₂) has dimension (M L T<sup>−2</sup>)(L<sup>2</sup>)/M<sup>2</sup> = M<sup>−1</sup> L<sup>3</sup> T<sup>−2</sup>.'],
['dimensional analysis','The drag force on a car is <i>F</i> = ½<i>C</i>ρ<i>A</i><i>v</i><sup><i>n</i></sup>, where the drag coefficient <i>C</i> has no dimension, ρ is the air density, <i>A</i> an area and <i>v</i> the speed. What must <i>n</i> be?',K(2),'ρAv<sup>n</sup> has dimension M L<sup>−3</sup> · L<sup>2</sup> · L<sup>n</sup>T<sup>−n</sup> = M L<sup>n−1</sup> T<sup>−n</sup>. A force is M L T<sup>−2</sup>, so n = 2.']],
g:[
['dimensional analysis','Dimensions of a quantity',()=>{const q=pk([['force',[1,1,-2]],['energy',[1,2,-2]],['power',[1,2,-3]],['pressure',[1,-1,-2]],['momentum',[1,1,-1]],['density',[1,-3,0]],['acceleration',[0,1,-2]],['angular momentum',[1,2,-1]],['torque',[1,2,-2]],['a spring constant',[1,0,-2]],['frequency',[0,0,-1]],['moment of inertia',[1,2,0]]]);
  return{q:`Give the exponents of M (mass), L (length) and T (time) in the dimension of ${q[0]}, in that order, separated by commas. (Speed, L T<sup>−1</sup>, would be 0, 1, −1.)`,a:LI(q[1]),
  ex:`The dimension of ${q[0]} is ${['M','L','T'].map((s,i)=>q[1][i]?s+(q[1][i]===1?'':'<sup>'+N(q[1][i])+'</sup>'):'').filter(Boolean).join(' ')}. Build it from its definition: for example force = mass × acceleration, energy = force × distance, power = energy/time.`}}],
['dimensional analysis','Dimension of a coefficient',()=>{const n=R(2,5),t=R(0,1);
  return{q:`In the equation ${t?'<i>x</i>':'<i>v</i>'} = <i>A</i> <i>t</i><sup>${n}</sup>, ${t?'<i>x</i> is a position':'<i>v</i> is a velocity'} and <i>t</i> a time. Give the exponents of L and T in the dimension of <i>A</i>, in that order, separated by commas.`,a:LI(t?[1,-n]:[1,-1-n]),
  ex:`A = ${t?'x':'v'}/t<sup>${n}</sup> has dimension ${t?'L':'L T<sup>−1</sup>'}/T<sup>${n}</sup> = L T<sup>${N(t?-n:-1-n)}</sup>.`}}]]},

{id:'1.5',t:'Estimates and Fermi calculations',
q:[
['estimation,orders of magnitude','Estimate the number of seconds in an 80-year life, taking a year as 365 days. Give the whole number <i>n</i> nearest to log<sub>10</sub> of your estimate.',K(9),'80 × 365 × 24 × 3600 = 2.52 × 10<sup>9</sup> s, and log<sub>10</sub> of that is 9.40, so n = 9.']],
g:[
['estimation','Heartbeats in a lifetime',()=>{const r=R(60,80),y=R(60,90),v=r*60*24*365*y;return{q:`A heart beats ${r} times a minute for ${y} years. How many beats is that? Take a year as 365 days.`,a:K(v),ex:`${r} × 60 × 24 × 365 × ${y} = ${S(v)} beats.`}}],
['estimation,unit conversion','Water used by a city',()=>{const n=D(1.2,9.8,1),v=R(100,400),w=n*1e6*v*1e-3*365;return{q:`A city of ${n} million people uses ${v} litres of water per person per day. Estimate the volume used in a year of 365 days, in m³.`,a:K(w),ex:`${n} × 10<sup>6</sup> × ${v} L × 365 = ${S(n*1e6*v*365)} L, and 1 L = 10<sup>−3</sup> m³, so ${S(w)} m³.`}}],
['estimation,density','Mass of air in a room',()=>{const a=R(3,8),b=R(3,6),h=D(2.4,3.2,1),m=a*b*h*1.2;return{q:`A room is ${a} m by ${b} m by ${h} m high. The density of air is 1.2 kg/m³. What is the mass of the air in it, in kg?`,a:K(m),ex:`Volume ${a} × ${b} × ${h} = ${S(a*b*h)} m³; mass = 1.2 × ${S(a*b*h)} = ${S(m)} kg.`}}],
['estimation','Walking around the Earth',()=>{const v=D(1,1.6,1),d=2*Math.PI*6.37e6/v/86400;return{q:`The Earth's radius is 6.37 × 10<sup>6</sup> m. Walking without stopping at ${v} m/s, how many days would it take to walk once around the equator?`,a:K(d),ex:`Circumference 2π × 6.37 × 10<sup>6</sup> = 4.00 × 10<sup>7</sup> m. Time = ${S(2*Math.PI*6.37e6/v)} s ÷ 86 400 s/day = ${S(d)} days.`}}]]},

{id:'1.6',t:'Significant figures',
q:[
['significant figures','How many significant figures does 6.020 × 10<sup>23</sup> have?',K(4),'All the digits of the mantissa 6.020 count, including the final zero after the decimal point.']],
g:[
['significant figures','Counting significant figures',()=>{const x=pk([['0.00450',3],['1.0070',5],['30.0',3],['0.08',1],['1200.0',5],['105',3],['0.0700',3],['2.000',4],['9.8',2],['100.5',4],['4.50 × 10<sup>3</sup>',3],['0.000305',3]]);
  return{q:`How many significant figures does the measurement ${x[0]} m have?`,a:K(x[1]),ex:`Leading zeros only place the decimal point and do not count; zeros between digits count; trailing zeros after a decimal point count. So ${x[0]} has ${x[1]}.`}}],
['significant figures','Multiplying measurements',()=>{let a,b,p;do{a=R(100,999)/100;b=R(11,99)/10;p=a*b}while(p>=9.5&&p<10||p>=95);const sa=a.toFixed(2),sb=b.toFixed(1),r=+p.toPrecision(2);
  return{q:`A rectangle measures ${sa} m by ${sb} m. Give its area in m², rounded to the correct number of significant figures.`,a:{n:r,tol:1e-9,show:String(r)},ex:`${sa} × ${sb} = ${+p.toFixed(4)}. A product keeps as many significant figures as the least precise factor, ${sb} with two, so ${r} m².`}}],
['significant figures','Adding measurements',()=>{let a,b,c,s;do{a=R(1000,2999);b=R(10,99);c=R(100,999);s=a*10+b*100+c}while(s%100===50);
  const r=Math.round(s/100)/10;return{q:`Add ${(a/100).toFixed(2)} m, ${(b/10).toFixed(1)} m and ${(c/1000).toFixed(3)} m. Give the sum in metres, rounded correctly.`,a:{n:r,tol:1e-9,show:r.toFixed(1)},
  ex:`The exact sum is ${(s/1000).toFixed(3)} m. A sum keeps the decimal places of the least precise term, ${(b/10).toFixed(1)} with one, so ${r.toFixed(1)} m.`}}],
['significant figures,uncertainty','Percent uncertainty',()=>{const x=D(10,99,1),d=D(0.1,0.9,1);return{q:`A length is measured as ${x} ± ${d} cm. What is the percent uncertainty?`,a:K(100*d/x),ex:`(${d}/${x}) × 100% = ${S(100*d/x)}%.`}}]]},

{id:'2.1',t:'Scalars and vectors',
q:[
['vectors,vector addition','Vector <b>A</b> is 6.0 m along +<i>x</i> and vector <b>B</b> is 4.0 m along −<i>x</i>. Find the <i>x</i>-component of <b>A</b> − <b>B</b>, in m.',K(10),'B = −4.0 m along x, so A − B = 6.0 − (−4.0) = 10 m. Subtracting a vector adds its opposite.']],
g:[
['vectors,displacement','Distance and displacement',()=>{const a=R(10,90);let b=R(5,90);while(b===a)b=R(5,90);return{q:`A dog walks ${a} m east and then ${b} m west. Give the distance it walked and the magnitude of its displacement, in m, separated by commas.`,a:LI([a+b,Math.abs(a-b)]),
  ex:`Distance adds path lengths: ${a} + ${b} = ${a+b} m. Displacement is final minus initial position: ${a} − ${b} = ${N(a-b)}, magnitude ${Math.abs(a-b)} m ${a>b?'east':'west'}.`}}],
['vectors,displacement','Perpendicular displacements',()=>{const a=R(3,40),b=R(3,40);return{q:`A hiker walks ${a} m east and then ${b} m north. What is the magnitude of the hiker's displacement, in m?`,a:K(Math.hypot(a,b)),ex:`The legs are perpendicular, so |D| = √(${a}² + ${b}²) = ${S(Math.hypot(a,b))} m.`}}],
['vectors','Negative of a vector',()=>{const a=R(2,20),k=R(2,4),t=R(0,359);return{q:`Vector <b>A</b> has magnitude ${a} and direction ${t}°, measured counterclockwise from the +<i>x</i>-axis. Give the magnitude of −${k}<b>A</b> and its direction in degrees from 0 to 360, separated by commas.`,a:LI([k*a,(t+180)%360]),
  ex:`Multiplying by −${k} scales the length by ${k} (${k*a}) and reverses the direction: ${t}° + 180° = ${(t+180)%360}°${t+180>=360?' after taking away 360°':''}.`}}],
['vectors,vector addition','Range of a vector sum',()=>{const a=R(2,30);let b=R(2,30);while(b===a)b=R(2,30);return{q:`Two vectors have magnitudes ${a} and ${b}, in any directions. Give the largest and the smallest possible magnitude of their sum, separated by commas.`,a:LI([a+b,Math.abs(a-b)]),
  ex:`Parallel vectors give the largest sum, ${a} + ${b} = ${a+b}; antiparallel give the smallest, |${a} − ${b}| = ${Math.abs(a-b)}.`}}]]},

{id:'2.2',t:'Coordinate systems and components of a vector',
q:[
['vector components,unit vectors','Give the <i>x</i>- and <i>y</i>-components of the unit vector pointing 30° below the +<i>x</i>-axis, separated by commas.',L([Math.sqrt(3)/2,-0.5]),'Its direction angle is −30°, so the components are cos(−30°) = 0.866 and sin(−30°) = −0.5.']],
g:[
['vector components','Components from magnitude and direction',()=>{const a=R(5,50),t=R(0,359);return{q:`A vector has magnitude ${a} and direction ${t}°, measured counterclockwise from the +<i>x</i>-axis. Give its <i>x</i>- and <i>y</i>-components, separated by commas.`,a:L([a*Math.cos(rad(t)),a*Math.sin(rad(t))]),
  ex:`A<sub>x</sub> = ${a} cos ${t}° = ${S(a*Math.cos(rad(t)))}, A<sub>y</sub> = ${a} sin ${t}° = ${S(a*Math.sin(rad(t)))}.`}}],
['vector components','Magnitude from components',()=>{const x=nz(-20,20),y=nz(-20,20);return{q:`A vector has components <i>A<sub>x</sub></i> = ${N(x)} and <i>A<sub>y</sub></i> = ${N(y)}. Find its magnitude.`,a:K(Math.hypot(x,y)),ex:`|A| = √(${N(x)}² + ${N(y)}²) = √${x*x+y*y} = ${S(Math.hypot(x,y))}.`}}],
['vector components,polar coordinates','Direction from components',()=>{const x=nz(-20,20),y=nz(-20,20),d=ang(y,x);return{q:`A vector has components <i>A<sub>x</sub></i> = ${N(x)} and <i>A<sub>y</sub></i> = ${N(y)}. Find its direction angle, in degrees from 0 to 360, measured counterclockwise from the +<i>x</i>-axis.`,a:A(d),
  ex:`tan θ = ${N(y)}/${N(x)}. The vector is in quadrant ${x>0?(y>0?'I':'IV'):(y>0?'II':'III')}, so θ = ${S(d,4)}°${x<0?' (the calculator\'s arctan is off by 180° here)':''}.`}}],
['vector components','Magnitude in three dimensions',()=>{const c=[nz(-9,9),nz(-9,9),nz(-9,9)];return{q:`Find the magnitude of the vector <b>A</b> = ${vec(c)}, given by its <i>x</i>-, <i>y</i>- and <i>z</i>-components.`,a:K(Math.hypot(...c)),ex:`|A| = √(${c.map(x=>(x<0?'('+N(x)+')':x)+'²').join(' + ')}) = √${c.reduce((s,x)=>s+x*x,0)} = ${S(Math.hypot(...c))}.`}}],
['vector components,direction angles','Angle with the z-axis',()=>{const c=[nz(-9,9),nz(-9,9),nz(-9,9)],m=Math.hypot(...c),d=deg(Math.acos(c[2]/m));return{q:`Find the angle, in degrees, between the vector ${vec(c)} and the +<i>z</i>-axis.`,a:A(d),ex:`cos θ = A<sub>z</sub>/|A| = ${N(c[2])}/${S(m)}, so θ = ${S(d,4)}°.`}}]]},

{id:'2.3',t:'Algebra of vectors',
q:[],
g:[
['vector addition','Combining vectors by components',()=>{const a=[nz(-6,6),nz(-6,6),nz(-6,6)],b=[nz(-6,6),nz(-6,6),nz(-6,6)],p=nz(-3,3),q=nz(-3,3),r=a.map((x,i)=>p*x+q*b[i]);
  return{q:`<b>A</b> = ${vec(a)} and <b>B</b> = ${vec(b)}. Give the components of ${N(p)}<b>A</b> ${q<0?'−':'+'} ${Math.abs(q)}<b>B</b>, separated by commas.`,a:LI(r),ex:`Combine component by component: (${r.map((x,i)=>`(${N(p)})(${N(a[i])}) ${q<0?'−':'+'} ${Math.abs(q)}(${N(b[i])})`).join(', ')}) = ${vec(r)}.`}}],
['vector addition','Magnitude of a difference',()=>{const a=[nz(-9,9),nz(-9,9)],b=[nz(-6,6),nz(-6,6)],r=[a[0]-2*b[0],a[1]-2*b[1]];return{q:`<b>A</b> = ${vec(a)} and <b>B</b> = ${vec(b)}. Find the magnitude of <b>A</b> − 2<b>B</b>.`,a:K(Math.hypot(...r)),ex:`A − 2B = ${vec(r)}, so its magnitude is √(${r[0]*r[0]} + ${r[1]*r[1]}) = ${S(Math.hypot(...r))}.`}}],
['vector addition,vector components','Adding displacements',()=>{const d1=R(2,15),d2=R(2,15),t1=R(0,359);let t2=R(0,359);while(Math.abs(t2-t1)%180<10)t2=R(0,359);const x=d1*Math.cos(rad(t1))+d2*Math.cos(rad(t2)),y=d1*Math.sin(rad(t1))+d2*Math.sin(rad(t2));
  return{q:`A drone flies ${d1} km in direction ${t1}° and then ${d2} km in direction ${t2}° (angles counterclockwise from east). How far is it from its start, in km?`,a:K(Math.hypot(x,y)),ex:`Add components: x = ${S(x)}, y = ${S(y)} km, so the distance is √(x² + y²) = ${S(Math.hypot(x,y))} km.`}}],
['vector addition,vector components','Direction of a resultant',()=>{const d1=R(2,15),d2=R(2,15),t1=R(0,359);let t2=R(0,359);while(Math.abs(t2-t1)%180<10)t2=R(0,359);const x=d1*Math.cos(rad(t1))+d2*Math.cos(rad(t2)),y=d1*Math.sin(rad(t1))+d2*Math.sin(rad(t2));
  return{q:`Two forces act at a point: ${d1} N in direction ${t1}° and ${d2} N in direction ${t2}° (angles counterclockwise from the +<i>x</i>-axis). Give the direction of their sum in degrees from 0 to 360.`,a:A(ang(y,x)),ex:`Sum of components: x = ${S(x)}, y = ${S(y)} N. The direction angle, in the right quadrant, is ${S(ang(y,x),4)}°.`}}],
['unit vectors','Unit vector',()=>{const c=[nz(-9,9),nz(-9,9),nz(-9,9)],m=Math.hypot(...c);return{q:`Give the components of the unit vector in the direction of ${vec(c)}, separated by commas.`,a:L(c.map(x=>x/m)),ex:`Divide by the magnitude √${c.reduce((s,x)=>s+x*x,0)} = ${S(m)}: (${c.map(x=>S(x/m)).join(', ')}).`}}],
['vector addition','Balancing vector',()=>{const a=[nz(-9,9),nz(-9,9),nz(-9,9)],b=[nz(-9,9),nz(-9,9),nz(-9,9)],c=a.map((x,i)=>-x-b[i]);return{q:`<b>A</b> = ${vec(a)} and <b>B</b> = ${vec(b)}. Find <b>C</b> so that <b>A</b> + <b>B</b> + <b>C</b> = 0. Give its components separated by commas.`,a:LI(c),ex:`C = −(A + B) = ${vec(c)}.`}}]]},

{id:'2.4',t:'Products of vectors',
q:[
['vector product,unit vectors','Give the components of <i>ĵ</i> × <i>î</i>, separated by commas.',LI([0,0,-1]),'î × ĵ = k̂, and the vector product changes sign when the order is swapped, so ĵ × î = −k̂ = (0, 0, −1).']],
g:[
['scalar product','Scalar product from components',()=>{const a=[nz(-9,9),nz(-9,9),nz(-9,9)],b=[nz(-9,9),nz(-9,9),nz(-9,9)],d=a.reduce((s,x,i)=>s+x*b[i],0);return{q:`Find <b>A</b> · <b>B</b> for <b>A</b> = ${vec(a)} and <b>B</b> = ${vec(b)}.`,a:K(d),ex:`A · B = ${a.map((x,i)=>`(${N(x)})(${N(b[i])})`).join(' + ')} = ${N(d)}.`}}],
['scalar product,angle between vectors','Angle between two vectors',()=>{const a=[nz(-9,9),nz(-9,9),nz(-9,9)],b=[nz(-9,9),nz(-9,9),nz(-9,9)],d=a.reduce((s,x,i)=>s+x*b[i],0),t=deg(Math.acos(Math.max(-1,Math.min(1,d/Math.hypot(...a)/Math.hypot(...b)))));
  return{q:`Find the angle, in degrees, between <b>A</b> = ${vec(a)} and <b>B</b> = ${vec(b)}.`,a:A(t),ex:`cos φ = A·B/(|A||B|) = ${N(d)}/(${S(Math.hypot(...a))} × ${S(Math.hypot(...b))}), so φ = ${S(t,4)}°.`}}],
['vector product','Vector product from components',()=>{const a=[nz(-6,6),nz(-6,6),nz(-6,6)],b=[nz(-6,6),nz(-6,6),nz(-6,6)],c=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  return{q:`Find <b>A</b> × <b>B</b> for <b>A</b> = ${vec(a)} and <b>B</b> = ${vec(b)}. Give its components separated by commas.`,a:LI(c),ex:`(A<sub>y</sub>B<sub>z</sub> − A<sub>z</sub>B<sub>y</sub>, A<sub>z</sub>B<sub>x</sub> − A<sub>x</sub>B<sub>z</sub>, A<sub>x</sub>B<sub>y</sub> − A<sub>y</sub>B<sub>x</sub>) = ${vec(c)}.`}}],
['vector product','Magnitude of a vector product',()=>{const a=R(2,15),b=R(2,15),t=R(10,170);return{q:`Vectors of magnitudes ${a} and ${b} make an angle of ${t}°. Find the magnitude of their vector product.`,a:K(a*b*Math.sin(rad(t))),ex:`|A × B| = AB sin φ = ${a} × ${b} × sin ${t}° = ${S(a*b*Math.sin(rad(t)))}.`}}],
['scalar product,vector components','Component along another vector',()=>{const a=[nz(-9,9),nz(-9,9)],b=[nz(-9,9),nz(-9,9)],d=a[0]*b[0]+a[1]*b[1];return{q:`Find the scalar component of <b>A</b> = ${vec(a)} along the direction of <b>B</b> = ${vec(b)}.`,a:K(d/Math.hypot(...b)),ex:`A · B/|B| = ${N(d)}/${S(Math.hypot(...b))} = ${S(d/Math.hypot(...b))}.`}}]]});
// ---- Chapters 3 and 4 ----
SECS.push(
{id:'3.1',t:'Position, displacement, and average velocity',
q:[
['average velocity,average speed','A swimmer swims 50 m down a pool and 50 m back to the start in 64 s. Give the swimmer\'s average speed and average velocity for the whole swim, in m/s, separated by commas.',L([100/64,0]),'Average speed is distance over time, 100/64 = 1.56 m/s. Average velocity is displacement over time, and the displacement is 0.']],
g:[
['average velocity,displacement','Average velocity from positions',()=>{const x1=R(-50,50);let x2=R(-50,50);while(x2===x1)x2=R(-50,50);const t1=D(0,5,1),t2=+(t1+D(1,10,1)).toFixed(1),v=(x2-x1)/(t2-t1);
  return{q:`A runner is at <i>x</i> = ${N(x1)} m at <i>t</i> = ${t1} s and at <i>x</i> = ${N(x2)} m at <i>t</i> = ${t2} s. Find the runner's average velocity in m/s.`,a:K(v),ex:`v̄ = Δx/Δt = (${N(x2)} − ${x1<0?'('+N(x1)+')':x1})/(${t2} − ${t1}) = ${S(v)} m/s. The sign gives the direction.`}}],
['average speed','Average speed of a round trip',()=>{const d=R(10,90),v1=R(30,110);let v2=R(30,110);while(v2===v1)v2=R(30,110);const v=2*v1*v2/(v1+v2);
  return{q:`A car drives ${d} km to a town at ${v1} km/h and comes back the same way at ${v2} km/h. What is its average speed for the round trip, in km/h?`,a:K(v),ex:`Total time ${d}/${v1} + ${d}/${v2} = ${S(d/v1+d/v2)} h for ${2*d} km, so ${S(v)} km/h. Not the mean of the two speeds: more time is spent at the slower one.`}}],
['average velocity','Average velocity over two legs',()=>{const v1=R(2,30),t1=R(5,60),v2=R(2,30),t2=R(5,60),v=(v1*t1+v2*t2)/(t1+t2);
  return{q:`A cyclist rides in a straight line at ${v1} m/s for ${t1} s, then at ${v2} m/s in the same direction for ${t2} s. Find the average velocity in m/s.`,a:K(v),ex:`Displacement ${v1*t1} + ${v2*t2} = ${v1*t1+v2*t2} m over ${t1+t2} s gives ${S(v)} m/s.`}}],
['displacement','Net displacement along a line',()=>{const a=R(5,60),b=R(5,60),c=R(5,60);return{q:`A lift goes up ${a} m, down ${b} m, and up ${c} m. Taking up as positive, what is its displacement, in m?`,a:K(a-b+c),ex:`Δy = ${a} − ${b} + ${c} = ${N(a-b+c)} m.`}}],
['average velocity,position functions','Average velocity from a position function',()=>{const b=R(2,20),c=R(1,5),x0=R(-10,10),t1=R(0,3),t2=t1+R(1,4),p=MATH.poly([-c,b,x0],'t');
  return{q:`A particle's position is <i>x</i>(<i>t</i>) = ${p.s} m, with <i>t</i> in seconds. Find its average velocity from <i>t</i> = ${t1} s to <i>t</i> = ${t2} s, in m/s.`,a:K(b-c*(t1+t2)),ex:`x(${t2}) − x(${t1}) = ${N(b*t2-c*t2*t2-(b*t1-c*t1*t1))} m over ${t2-t1} s, so ${N(b-c*(t1+t2))} m/s.`}}]]},

{id:'3.2',t:'Instantaneous velocity and speed',
q:[
['instantaneous velocity,position functions','A particle\'s position is <i>x</i>(<i>t</i>) = 5.0<i>e</i><sup>−<i>t</i></sup> m, with <i>t</i> in seconds. Find its velocity at <i>t</i> = 1.0 s, in m/s.',K(-5*Math.exp(-1)),'v = dx/dt = −5.0e<sup>−t</sup>, and at t = 1.0 s that is −5.0/e = −1.84 m/s.']],
g:[
['instantaneous velocity,position functions','Velocity from a cubic position',()=>{const a=nz(-3,3),b=R(-6,6),c=R(-9,9),d=R(-9,9),t=R(1,4),p=MATH.poly([a,b,c,d],'t'),v=3*a*t*t+2*b*t+c;
  return{q:`<i>x</i>(<i>t</i>) = ${p.s} m, with <i>t</i> in seconds. Find the velocity at <i>t</i> = ${t} s, in m/s.`,a:K(v),ex:`v(t) = ${MATH.poly([3*a,2*b,c],'t').s}, so v(${t}) = ${N(v)} m/s.`}}],
['instantaneous velocity,turning points','When the velocity is zero',()=>{const a=R(1,6),b=R(2,30),c=R(-10,10),p=MATH.poly([-a,b,c],'t');
  return{q:`A ball rolls up a ramp and back with position <i>x</i>(<i>t</i>) = ${p.s} m, with <i>t</i> in seconds. At what time, in s, is it momentarily at rest?`,a:K(b/(2*a)),ex:`v = ${b} − ${2*a}t = 0 at t = ${b}/${2*a} = ${S(b/(2*a))} s.`}}],
['instantaneous speed','Speed at an instant',()=>{const b=R(2,9),c=R(10,90),t=R(1,5),p=MATH.poly([-b,0,c],'t');
  return{q:`<i>x</i>(<i>t</i>) = ${p.s} m, with <i>t</i> in seconds. What is the particle's speed at <i>t</i> = ${t} s, in m/s?`,a:K(2*b*t),ex:`v = −${2*b}t = ${N(-2*b*t)} m/s at t = ${t} s; speed is its magnitude, ${2*b*t} m/s.`}}],
['instantaneous velocity,average speed','Distance with a turning point',()=>{const b=R(4,20),c=R(1,4),tp=b/(2*c),T=Math.ceil(tp)+R(1,3),p=MATH.poly([-c,b,0],'t'),xp=b*tp-c*tp*tp,xT=b*T-c*T*T,d=2*xp-xT;
  return{q:`<i>x</i>(<i>t</i>) = ${p.s} m, with <i>t</i> in seconds. Find the total distance travelled from <i>t</i> = 0 to <i>t</i> = ${T} s, in m.`,a:K(d),
  ex:`v = ${b} − ${2*c}t is zero at t = ${S(tp)} s, where x = ${S(xp)} m. It then turns back and ends at x(${T}) = ${S(xT)} m. Distance = ${S(xp)} + (${S(xp)} − ${S(xT)}) = ${S(d)} m.`}}]]},

{id:'3.3',t:'Average and instantaneous acceleration',
q:[
['acceleration,average acceleration','A car\'s velocity changes from −8.0 m/s to −3.0 m/s in 2.0 s (it is moving in the negative direction and slowing). Find its average acceleration in m/s².',K(2.5),'ā = Δv/Δt = (−3.0 − (−8.0))/2.0 = +2.5 m/s². Slowing down in the negative direction means a positive acceleration.']],
g:[
['average acceleration','Average acceleration',()=>{const v1=R(-30,30);let v2=R(-30,30);while(v2===v1)v2=R(-30,30);const t=D(0.5,9.5,1);return{q:`An object's velocity changes from ${N(v1)} m/s to ${N(v2)} m/s in ${t} s. Find its average acceleration in m/s².`,a:K((v2-v1)/t),ex:`ā = (${N(v2)} − ${N(v1)})/${t} = ${S((v2-v1)/t)} m/s².`}}],
['acceleration,velocity functions','Acceleration from velocity',()=>{const a=nz(-3,3),b=R(-6,6),c=R(-9,9),t=R(1,4),p=MATH.poly([a,b,c,R(-9,9)],'t');
  return{q:`<i>v</i>(<i>t</i>) = ${p.s} m/s, with <i>t</i> in seconds. Find the acceleration at <i>t</i> = ${t} s, in m/s².`,a:K(3*a*t*t+2*b*t+c),ex:`a(t) = dv/dt = ${MATH.poly([3*a,2*b,c],'t').s}, so a(${t}) = ${N(3*a*t*t+2*b*t+c)} m/s².`}}],
['acceleration,position functions','Acceleration from position',()=>{const a=nz(-2,2),b=R(-4,4),c=R(-6,6),t=R(0,3),p=MATH.poly([a,b,c,R(-9,9),R(-9,9)],'t'),v=12*a*t*t+6*b*t+2*c;
  return{q:`<i>x</i>(<i>t</i>) = ${p.s} m, with <i>t</i> in seconds. Find the acceleration at <i>t</i> = ${t} s, in m/s².`,a:K(v),ex:`Differentiate twice: a(t) = ${MATH.poly([12*a,6*b,2*c],'t').s}, so a(${t}) = ${N(v)} m/s².`}}],
['average acceleration,unit conversion','Braking from km/h',()=>{const v=R(30,130),t=D(1.5,9.5,1);return{q:`A car braking from ${v} km/h stops in ${t} s. What is the magnitude of its average acceleration, in m/s²?`,a:K(v/3.6/t),ex:`${v} km/h = ${S(v/3.6)} m/s; ${S(v/3.6)}/${t} = ${S(v/3.6/t)} m/s².`}}]]},

{id:'3.4',t:'Motion with constant acceleration',
q:[],
g:[
['constant acceleration','Final velocity',()=>{const v0=R(-10,20),a=nz(-6,6),t=R(1,12);return{q:`An object with initial velocity ${N(v0)} m/s has a constant acceleration of ${N(a)} m/s². What is its velocity after ${t} s, in m/s?`,a:K(v0+a*t),ex:`v = v₀ + at = ${N(v0)} + (${N(a)})(${t}) = ${N(v0+a*t)} m/s.`}}],
['constant acceleration,kinematics','Displacement at constant acceleration',()=>{const v0=R(0,20),a=D(0.5,6,1),t=R(2,12),x=v0*t+a*t*t/2;return{q:`A car moving at ${v0} m/s accelerates at ${a} m/s² for ${t} s. How far does it travel in that time, in m?`,a:K(x),ex:`x = v₀t + ½at² = ${v0}(${t}) + ½(${a})(${t})² = ${S(x)} m.`}}],
['constant acceleration,kinematics','Speed after a distance',()=>{const v0=R(0,15),a=D(0.5,5,1),d=R(10,200),v=Math.sqrt(v0*v0+2*a*d);return{q:`A motorbike at ${v0} m/s accelerates at ${a} m/s² over ${d} m. What is its speed at the end, in m/s?`,a:K(v),ex:`v² = v₀² + 2ad = ${v0*v0} + 2(${a})(${d}) = ${S(v*v)}, so v = ${S(v)} m/s.`}}],
['stopping distance,constant acceleration','Stopping distance',()=>{const v=R(8,35),a=D(3,9,1);return{q:`A car at ${v} m/s brakes with a constant deceleration of ${a} m/s². How far does it travel before stopping, in m?`,a:K(v*v/(2*a)),ex:`0 = v² − 2ad, so d = v²/(2a) = ${v*v}/${S(2*a)} = ${S(v*v/(2*a))} m.`}}],
['constant acceleration,two-body problems','Catching up',()=>{const v=R(10,30),a=D(1,5,1);return{q:`A truck passes a parked car at a steady ${v} m/s. At that moment the car starts from rest with acceleration ${a} m/s². How long, in s, until the car catches the truck?`,a:K(2*v/a),ex:`Equal positions: ½at² = vt, so t = 2v/a = ${2*v}/${a} = ${S(2*v/a)} s.`}}],
['constant acceleration,kinematics','Time from rest over a distance',()=>{const d=R(20,400),a=D(0.5,6,1);return{q:`A sled starts from rest and accelerates at ${a} m/s². How long does it take to cover ${d} m, in s?`,a:K(Math.sqrt(2*d/a)),ex:`d = ½at², so t = √(2d/a) = √(${2*d}/${a}) = ${S(Math.sqrt(2*d/a))} s.`}}]]},

{id:'3.5',t:'Free fall',
q:[
['free fall,acceleration','A ball is thrown straight up. Taking up as positive, give its velocity (in m/s) and its acceleration (in m/s²) at the top of its flight, separated by commas.'+GS,L([0,-9.8]),'At the top the velocity is zero for an instant, but gravity still acts, so the acceleration is −9.8 m/s² throughout. If it were zero there, the ball would hang in the air.','nmc-bt4b4i']],
g:[
['free fall,kinematics','Free fall',()=>{const t=D(1,6,1);return{q:`A stone falls from rest for ${t} s. How far does it fall, in metres? Ignore air resistance.${GS}`,a:K(g*t*t/2),ex:`d = ½gt² = ½(9.8)(${t})² = ${S(g*t*t/2)} m.`}}],
['free fall,maximum height','Maximum height',()=>{const v=R(5,40);return{q:`A ball is thrown straight up at ${v} m/s. How high above the launch point does it rise, in m?${GS}`,a:K(v*v/(2*g)),ex:`At the top v = 0: 0 = v₀² − 2gh, so h = v₀²/(2g) = ${v*v}/19.6 = ${S(v*v/(2*g))} m.`}}],
['free fall','Time to return',()=>{const v=R(5,40);return{q:`A ball is thrown straight up at ${v} m/s. How long, in s, until it comes back to the launch point?${GS}`,a:K(2*v/g),ex:`y = v₀t − ½gt² = 0 at t = 2v₀/g = ${2*v}/9.8 = ${S(2*v/g)} s.`}}],
['free fall,kinematics','Impact speed',()=>{const h=R(2,120);return{q:`A wrench is dropped from rest from a height of ${h} m. How fast is it moving when it hits the ground, in m/s?${GS}`,a:K(Math.sqrt(2*g*h)),ex:`v² = 2gh = 2(9.8)(${h}), so v = ${S(Math.sqrt(2*g*h))} m/s.`}}],
['free fall,quadratic equations','Thrown down from a height',()=>{const h=R(10,100),v=R(2,15),t=(-v+Math.sqrt(v*v+2*g*h))/g;return{q:`A ball is thrown straight down at ${v} m/s from a height of ${h} m. How long, in s, until it hits the ground?${GS}`,a:K(t),
  ex:`Taking down as positive, ${h} = ${v}t + 4.9t². The positive root of 4.9t² + ${v}t − ${h} = 0 is t = (−${v} + √(${v*v} + 4·4.9·${h}))/9.8 = ${S(t)} s.`}}]]},

{id:'3.6',t:'Finding velocity and displacement from acceleration',
q:[
['integrating acceleration','A particle has acceleration <i>a</i>(<i>t</i>) = 6<i>t</i> m/s² and velocity 2 m/s at <i>t</i> = 0, with <i>t</i> in seconds. Give its velocity <i>v</i>(<i>t</i>) in m/s.',{e:'3t^2+2',v:'t',show:'3<i>t</i><sup>2</sup> + 2'},'v(t) = v(0) + ∫₀ᵗ 6s ds = 2 + 3t².']],
g:[
['integrating acceleration','Velocity from a linear acceleration',()=>{const c=R(1,6),v0=R(-5,10),t=R(1,6);return{q:`A particle's acceleration is <i>a</i>(<i>t</i>) = ${c}<i>t</i> m/s², with <i>t</i> in seconds, and its velocity at <i>t</i> = 0 is ${N(v0)} m/s. Find its velocity at <i>t</i> = ${t} s, in m/s.`,a:K(v0+c*t*t/2),ex:`v(t) = ${N(v0)} + ${S(c/2)}t², so v(${t}) = ${S(v0+c*t*t/2)} m/s.`}}],
['integrating acceleration,integrating velocity','Position from a varying acceleration',()=>{const A=R(4,20),B=pk([1,3,4,5]),T=R(1,5),x=A*T*T/2-B*T**3/6;return{q:`A car starts from rest at <i>x</i> = 0 with acceleration <i>a</i>(<i>t</i>) = (${A} − ${B}<i>t</i>) m/s², with <i>t</i> in seconds. Find its position at <i>t</i> = ${T} s, in m.`,a:K(x),
  ex:`v(t) = ${A}t − ${S(B/2)}t², and x(t) = ${S(A/2)}t² − ${S(B/6)}t³, so x(${T}) = ${S(x)} m.`}}],
['integrating velocity','Displacement from a velocity function',()=>{const a=nz(-3,3),b=R(-6,6),c=R(-9,9),t1=R(0,2),t2=t1+R(1,3),p=MATH.poly([a,b,c],'t'),F=t=>a*t**3/3+b*t*t/2+c*t;
  return{q:`<i>v</i>(<i>t</i>) = ${p.s} m/s, with <i>t</i> in seconds. Find the displacement from <i>t</i> = ${t1} s to <i>t</i> = ${t2} s, in m.`,a:K(+(F(t2)-F(t1)).toFixed(9)),ex:`Δx = ∫ v dt from ${t1} to ${t2}. An antiderivative is F(t) = ${S(a/3)}t³ ${b<0?'−':'+'} ${S(Math.abs(b/2))}t² ${c<0?'−':'+'} ${Math.abs(c)}t, and F(${t2}) − F(${t1}) = ${S(F(t2)-F(t1))} m.`}}],
['integrating acceleration','Time to reach a speed',()=>{const k=R(2,6),V=R(5,60),t=Math.cbrt(3*V/k);return{q:`Starting from rest, a rocket sled has acceleration <i>a</i>(<i>t</i>) = ${k}<i>t</i>² m/s², with <i>t</i> in seconds. At what time, in s, does its speed reach ${V} m/s?`,a:K(t),ex:`v(t) = ${k}t³/3 = ${V}, so t = (3 × ${V}/${k})<sup>1/3</sup> = ${S(t)} s.`}}]]},

{id:'4.1',t:'Displacement and velocity vectors',
q:[
['velocity vectors,position functions','A particle\'s position is <b>r</b>(<i>t</i>) = 2.0<i>t</i> <i>î</i> + 3.0<i>t</i>² <i>ĵ</i> − 1.0<i>t</i>³ <i>k̂</i> m, with <i>t</i> in seconds. Give its velocity components at <i>t</i> = 1.0 s, in m/s, separated by commas.',LI([2,6,-3]),'v = dr/dt = 2.0 î + 6.0t ĵ − 3.0t² k̂, which at t = 1.0 s is (2.0, 6.0, −3.0) m/s.']],
g:[
['velocity vectors,position functions','Velocity vector from position',()=>{const a=nz2(-5,5),b=nz2(-5,5),t=R(1,4);return{q:`<b>r</b>(<i>t</i>) = ${T([[a,'<i>t</i>² <i>î</i>'],[b,'<i>t</i>³ <i>ĵ</i>']])} m, with <i>t</i> in seconds. Give the velocity components at <i>t</i> = ${t} s, in m/s, separated by commas.`,a:LI([2*a*t,3*b*t*t]),ex:`v = ${T([[2*a,'t î'],[3*b,'t² ĵ']])}, so at t = ${t} s, (${N(2*a*t)}, ${N(3*b*t*t)}) m/s.`}}],
['displacement,vector components','Displacement between two positions',()=>{const p=[R(-9,9),R(-9,9),R(-9,9)],q=[R(-9,9),R(-9,9),R(-9,9)],d=q.map((x,i)=>x-p[i]);if(!d.some(x=>x))q[0]++,d[0]++;
  return{q:`A bird flies from the point ${vec(p)} m to the point ${vec(q)} m. What is the magnitude of its displacement, in m?`,a:K(Math.hypot(...d)),ex:`Δr = ${vec(d)} m, magnitude √(${d.map(x=>x*x).join(' + ')}) = ${S(Math.hypot(...d))} m.`}}],
['average velocity,velocity vectors','Average velocity vector',()=>{const p=[R(-20,20),R(-20,20)],q=[R(-20,20),R(-20,20)],t=R(2,10),v=[(q[0]-p[0])/t,(q[1]-p[1])/t];
  return{q:`A boat is at ${vec(p)} m at one moment and at ${vec(q)} m ${t} s later. Give the components of its average velocity, in m/s, separated by commas.`,a:L(v.some(x=>x)?v:[0,0]),ex:`v̄ = Δr/Δt = (${N(q[0]-p[0])}, ${N(q[1]-p[1])})/${t} = (${v.map(x=>S(x)).join(', ')}) m/s.`}}],
['speed,velocity vectors','Speed from a position function',()=>{const p=nz2(-6,6),q=nz2(-4,4),t=R(1,4),s=Math.hypot(p,2*q*t);return{q:`<b>r</b>(<i>t</i>) = ${T([[p,'<i>t</i> <i>î</i>'],[q,'<i>t</i>² <i>ĵ</i>'],[5,' <i>k̂</i>']])} m, with <i>t</i> in seconds. What is the speed at <i>t</i> = ${t} s, in m/s?`,a:K(s),ex:`v = ${T([[p,' î'],[2*q,'t ĵ']])}, which at t = ${t} s has magnitude √(${p*p} + ${(2*q*t)**2}) = ${S(s)} m/s.`}}]]},

{id:'4.2',t:'Acceleration vector',
q:[
['acceleration vectors,circular motion','A particle moves on <b>r</b>(<i>t</i>) = 2.0 cos(3.0<i>t</i>) <i>î</i> + 2.0 sin(3.0<i>t</i>) <i>ĵ</i> m, with <i>t</i> in seconds. What is the magnitude of its acceleration, in m/s²?',K(18),'a = d²r/dt² = −9.0 r, so |a| = 9.0 × 2.0 = 18 m/s², pointing to the centre.']],
g:[
['acceleration vectors,position functions','Acceleration vector from position',()=>{const a=nz2(-4,4),b=nz2(-6,6),t=R(1,4);return{q:`<b>r</b>(<i>t</i>) = ${T([[a,'<i>t</i>³ <i>î</i>'],[b,'<i>t</i>² <i>ĵ</i>']])} m, with <i>t</i> in seconds. Give the acceleration components at <i>t</i> = ${t} s, in m/s², separated by commas.`,a:LI([6*a*t,2*b]),ex:`a = d²r/dt² = ${T([[6*a,'t î'],[2*b,' ĵ']])}, so (${N(6*a*t)}, ${N(2*b)}) m/s² at t = ${t} s.`}}],
['average acceleration,acceleration vectors','Average acceleration vector',()=>{const v1=[R(-15,15),R(-15,15)],v2=[R(-15,15),R(-15,15)],t=R(2,8),d=[v2[0]-v1[0],v2[1]-v1[1]];if(!d[0]&&!d[1])v2[0]++,d[0]++;
  return{q:`A puck's velocity changes from ${vec(v1)} m/s to ${vec(v2)} m/s in ${t} s. What is the magnitude of its average acceleration, in m/s²?`,a:K(Math.hypot(...d)/t),ex:`Δv = ${vec(d)} m/s, |Δv| = ${S(Math.hypot(...d))} m/s, divided by ${t} s gives ${S(Math.hypot(...d)/t)} m/s².`}}],
['acceleration vectors,velocity functions','Acceleration magnitude from velocity',()=>{const p=nz2(-4,4),q=nz2(-9,9),t=R(1,4),a=Math.hypot(2*p*t,q);return{q:`<b>v</b>(<i>t</i>) = ${T([[p,'<i>t</i>² <i>î</i>'],[q,'<i>t</i> <i>ĵ</i>']])} m/s, with <i>t</i> in seconds. What is the magnitude of the acceleration at <i>t</i> = ${t} s, in m/s²?`,a:K(a),ex:`a = ${T([[2*p,'t î'],[q,' ĵ']])}; at t = ${t} s, |a| = √(${(2*p*t)**2} + ${q*q}) = ${S(a)} m/s².`}}],
['constant acceleration,acceleration vectors','Velocity under a constant acceleration vector',()=>{const v=[R(-10,10),R(-10,10)],a=[nz(-4,4),nz(-4,4)],t=R(1,6);return{q:`A probe has initial velocity ${vec(v)} m/s and constant acceleration ${vec(a)} m/s². Give its velocity components after ${t} s, in m/s, separated by commas.`,a:LI([v[0]+a[0]*t,v[1]+a[1]*t]),ex:`v = v₀ + at, component by component: (${N(v[0]+a[0]*t)}, ${N(v[1]+a[1]*t)}) m/s.`}}]]},

{id:'4.3',t:'Projectile motion',
q:[
['projectile motion,range','At what launch angle, in degrees above the horizontal, is the range on level ground greatest, ignoring air resistance?',A(45),'R = v₀² sin 2θ/g is greatest when sin 2θ = 1, at θ = 45°.']],
g:[
['projectile motion,free fall','Horizontal launch: time of flight',()=>{const h=R(2,80),v=R(2,25);return{q:`A ball rolls off a ${h} m high cliff at ${v} m/s horizontally. How long is it in the air, in s?${GS}`,a:K(Math.sqrt(2*h/g)),ex:`The vertical motion is free fall from rest, independent of the horizontal speed: t = √(2h/g) = √(${2*h}/9.8) = ${S(Math.sqrt(2*h/g))} s.`}}],
['projectile motion','Horizontal launch: range',()=>{const h=R(2,80),v=R(2,25),t=Math.sqrt(2*h/g);return{q:`A package is pushed horizontally at ${v} m/s off a platform ${h} m above the ground. How far from the platform's edge does it land, measured horizontally, in m?${GS}`,a:K(v*t),ex:`Fall time √(2h/g) = ${S(t)} s; horizontal distance = ${v} × ${S(t)} = ${S(v*t)} m.`}}],
['projectile motion,maximum height','Maximum height of a projectile',()=>{const v=R(10,40),t=R(15,80);return{q:`A ball is kicked at ${v} m/s at ${t}° above the horizontal. What is its maximum height above the launch point, in m?${GS}`,a:K((v*Math.sin(rad(t)))**2/(2*g)),ex:`Vertical launch speed ${v} sin ${t}° = ${S(v*Math.sin(rad(t)))} m/s; h = (v₀ sin θ)²/(2g) = ${S((v*Math.sin(rad(t)))**2/(2*g))} m.`}}],
['projectile motion,range','Range on level ground',()=>{const v=R(10,40),t=R(10,80);return{q:`A golf ball leaves level ground at ${v} m/s at ${t}° above the horizontal. How far away does it land, in m?${GS}`,a:K(v*v*Math.sin(rad(2*t))/g),ex:`R = v₀² sin 2θ/g = ${v*v} × sin ${2*t}°/9.8 = ${S(v*v*Math.sin(rad(2*t))/g)} m.`}}],
['projectile motion','Time of flight on level ground',()=>{const v=R(10,40),t=R(10,80);return{q:`A stone is thrown at ${v} m/s at ${t}° above the horizontal and lands at the height it was thrown from. How long is it in the air, in s?${GS}`,a:K(2*v*Math.sin(rad(t))/g),ex:`y = v₀ sin θ t − ½gt² = 0 at t = 2v₀ sin θ/g = ${S(2*v*Math.sin(rad(t))/g)} s.`}}],
['projectile motion,impact speed','Impact speed of a horizontal launch',()=>{const h=R(2,80),v=R(2,25);return{q:`A ball is thrown horizontally at ${v} m/s from a roof ${h} m above the ground. How fast is it moving when it lands, in m/s?${GS}`,a:K(Math.sqrt(v*v+2*g*h)),ex:`Horizontal speed stays ${v} m/s; vertical speed at the ground is √(2gh) = ${S(Math.sqrt(2*g*h))} m/s. Combined: √(${v*v} + ${S(2*g*h)}) = ${S(Math.sqrt(v*v+2*g*h))} m/s.`}}]]},

{id:'4.4',t:'Uniform circular motion',
q:[
['circular motion,centripetal acceleration','A car rounds a bend at constant speed. What is the angle, in degrees, between its velocity and its acceleration?',A(90),'Its velocity changes direction, so it accelerates, and in uniform circular motion that acceleration points to the centre of the bend, at right angles to the velocity. Friction supplies the force.','nmc-t99lg0'],
['centripetal acceleration','The Earth turns once a day (86 400 s) and its radius at the equator is 6.37 × 10<sup>6</sup> m. What is the centripetal acceleration of a point on the equator, in m/s²?',K(4*Math.PI**2*6.37e6/86400**2),'a = 4π²r/T² = 4π² × 6.37 × 10<sup>6</sup>/86 400² = 0.0337 m/s², about 0.3% of g.']],
g:[
['centripetal acceleration','Centripetal acceleration',()=>{const v=R(2,40),r=R(5,200);return{q:`A car drives at ${v} m/s around a circular track of radius ${r} m. What is its centripetal acceleration, in m/s²?`,a:K(v*v/r),ex:`a = v²/r = ${v*v}/${r} = ${S(v*v/r)} m/s².`}}],
['centripetal acceleration,period','Centripetal acceleration from the period',()=>{const r=D(0.2,5,1),T=D(0.5,10,1);return{q:`A stone on a string moves in a horizontal circle of radius ${r} m, making one revolution every ${T} s. What is its centripetal acceleration, in m/s²?`,a:K(4*Math.PI**2*r/T**2),ex:`v = 2πr/T = ${S(2*Math.PI*r/T)} m/s, so a = v²/r = 4π²r/T² = ${S(4*Math.PI**2*r/T**2)} m/s².`}}],
['circular motion,period','Speed from revolutions per minute',()=>{const n=R(10,3000),r=R(5,60);return{q:`A fan blade's tip is ${r} cm from the axis and turns at ${n} revolutions per minute. How fast is the tip moving, in m/s?`,a:K(2*Math.PI*r/100*n/60),ex:`Each revolution covers 2π × ${r/100} m, and there are ${n}/60 revolutions per second: v = ${S(2*Math.PI*r/100*n/60)} m/s.`}}],
['centripetal acceleration,circular motion','Centrifuge',()=>{const r=R(5,25),k=R(100,5000)*10,w=Math.sqrt(k*g/(r/100)),rpm=w*60/(2*Math.PI);
  return{q:`A centrifuge holds a sample ${r} cm from its axis. How many revolutions per minute give the sample a centripetal acceleration of ${k} times <i>g</i>?${GS}`,a:K(rpm),ex:`a = ω²r, so ω = √(${k} × 9.8/${r/100}) = ${S(w)} rad/s, and ${S(w)} × 60/(2π) = ${S(rpm)} rev/min.`}}]]},

{id:'4.5',t:'Relative motion in one and two dimensions',
q:[],
g:[
['relative velocity','Walking on a train',()=>{const v=R(10,40),u=D(0.5,2.5,1),f=R(0,1);return{q:`A train moves east at ${v} m/s. A passenger walks ${f?'toward the front':'toward the back'} of the train at ${u} m/s relative to the train. Taking east as positive, what is the passenger's velocity relative to the ground, in m/s?`,a:K(f?v+u:v-u),ex:`v<sub>PG</sub> = v<sub>PT</sub> + v<sub>TG</sub> = ${f?'':'−'}${u} + ${v} = ${S(f?v+u:v-u)} m/s.`}}],
['relative velocity','Crossing a river: speed',()=>{const b=D(1.5,6,1),c=D(0.5,3,1);return{q:`A boat heads straight across a river at ${b} m/s relative to the water. The current flows at ${c} m/s. What is the boat's speed relative to the shore, in m/s?`,a:K(Math.hypot(b,c)),ex:`The two velocities are perpendicular: √(${b}² + ${c}²) = ${S(Math.hypot(b,c))} m/s.`}}],
['relative velocity','Crossing a river: drift',()=>{const w=R(20,300),b=D(1.5,6,1),c=D(0.5,3,1);return{q:`A river is ${w} m wide and flows at ${c} m/s. A swimmer heads straight across at ${b} m/s relative to the water. How far downstream, in m, do they land?`,a:K(w*c/b),ex:`Crossing time ${w}/${b} = ${S(w/b)} s; drift = ${c} × ${S(w/b)} = ${S(w*c/b)} m.`}}],
['relative velocity,vector components','Heading upstream',()=>{const b=D(2,8,1),c=D(0.5,+(b-0.5).toFixed(1),1);return{q:`A boat moves at ${b} m/s relative to the water, in a river flowing at ${c} m/s. At what angle upstream from straight across, in degrees, must it head to travel straight across?`,a:A(deg(Math.asin(c/b))),ex:`The upstream component must cancel the current: ${b} sin θ = ${c}, so θ = arcsin(${c}/${b}) = ${S(deg(Math.asin(c/b)),4)}°.`}}],
['relative velocity','Crosswind',()=>{const v=R(150,250),w=R(10,60);return{q:`A plane flies at ${v} km/h relative to the air, heading north, while a wind blows toward the east at ${w} km/h. What is its speed relative to the ground, in km/h?`,a:K(Math.hypot(v,w)),ex:`v<sub>ground</sub> = v<sub>air</sub> + v<sub>wind</sub>, at right angles: √(${v}² + ${w}²) = ${S(Math.hypot(v,w))} km/h.`}}]]});
// ---- Chapters 5 and 6 ----
SECS.push(
{id:'5.1',t:'Forces',
q:[
['force vectors,si units','The newton is a derived unit. Give the exponents of kg, m and s in 1 N, in that order, separated by commas.',LI([1,1,-2]),'F = ma, so 1 N = 1 kg·m/s² = kg<sup>1</sup> m<sup>1</sup> s<sup>−2</sup>.']],
g:[
['net force,force vectors','Two perpendicular forces',()=>{const a=R(3,60),b=R(3,60);return{q:`Two people pull a crate, one with ${a} N due east and one with ${b} N due north. What is the magnitude of the net force, in N?`,a:K(Math.hypot(a,b)),ex:`The forces are perpendicular: √(${a}² + ${b}²) = ${S(Math.hypot(a,b))} N.`}}],
['net force,force vectors','Two forces at an angle',()=>{const a=R(5,60),b=R(5,60),p=R(10,170),F=Math.sqrt(a*a+b*b+2*a*b*Math.cos(rad(p)));return{q:`Forces of ${a} N and ${b} N act on a point, with an angle of ${p}° between their directions. What is the magnitude of their sum, in N?`,a:K(F),ex:`Put the first along x: the sum is (${a} + ${b} cos ${p}°, ${b} sin ${p}°), with magnitude √(a² + b² + 2ab cos φ) = ${S(F)} N.`}}],
['net force,vector components','Net force from components',()=>{const f=[[nz(-20,20),nz(-20,20)],[nz(-20,20),nz(-20,20)],[nz(-20,20),nz(-20,20)]],s=[f[0][0]+f[1][0]+f[2][0],f[0][1]+f[1][1]+f[2][1]];
  return{q:`Three forces act on a ring: ${f.map(x=>vec(x)+' N').join(', ')}, given as (<i>x</i>, <i>y</i>) components. Give the components of the net force, in N, separated by commas.`,a:LI(s),ex:`Add the x-components and the y-components separately: ${vec(s)} N.`}}],
['net force,equilibrium','Third force for balance',()=>{const a=[nz(-30,30),nz(-30,30)],b=[nz(-30,30),nz(-30,30)],c=[-a[0]-b[0],-a[1]-b[1]];if(!c[0]&&!c[1])a[0]++,c[0]--;
  return{q:`Two forces act on a knot: ${vec(a)} N and ${vec(b)} N, given as (<i>x</i>, <i>y</i>) components. What is the magnitude, in N, of the third force that keeps the knot at rest?`,a:K(Math.hypot(...c)),ex:`The third force is −(F₁ + F₂) = ${vec(c)} N, of magnitude ${S(Math.hypot(...c))} N.`}}]]},

{id:'5.2',t:'Newton\'s first law',
q:[
['first law,inertia','A puck slides across frictionless ice at a constant velocity of 3.0 m/s. What is the net force on it, in N?',K(0),'Constant velocity means zero acceleration, so the net force is zero. No force is needed to keep it moving.','nmc-xoc2p'],
['first law,apparent weight','A 60 kg person stands on a scale in a lift moving up at a constant 2.0 m/s. What does the scale read, in N?'+GS,K(60*9.8),'Constant velocity means equilibrium, just as at rest: N = mg = 60 × 9.8 = 588 N.']],
g:[
['first law,friction','Pulled at constant velocity',()=>{const F=R(10,120),t=R(10,60);return{q:`A sled is pulled at constant velocity by a rope with tension ${F} N at ${t}° above the horizontal. What is the friction force on the sled, in N?`,a:K(F*Math.cos(rad(t))),ex:`Constant velocity, so the horizontal forces balance: f = F cos θ = ${F} cos ${t}° = ${S(F*Math.cos(rad(t)))} N.`}}],
['first law,tension','Sign on two ropes',()=>{const m=R(2,40),t=R(10,70);return{q:`A ${m} kg sign hangs at rest from two ropes, each making ${t}° with the horizontal, symmetrically. What is the tension in each rope, in N?${GS}`,a:K(m*g/(2*Math.sin(rad(t)))),ex:`The vertical parts hold the weight: 2T sin ${t}° = ${m} × 9.8, so T = ${S(m*g/(2*Math.sin(rad(t))))} N.`}}],
['first law,equilibrium','Pushed sideways',()=>{const m=D(0.5,10,1),F=R(2,60);return{q:`A ${m} kg lamp hangs from a cord. A steady horizontal push of ${F} N holds it at rest to one side. What angle, in degrees, does the cord make with the vertical?${GS}`,a:A(deg(Math.atan(F/(m*g)))),ex:`T sin θ = F and T cos θ = mg, so tan θ = ${F}/(${m} × 9.8) and θ = ${S(deg(Math.atan(F/(m*g))),4)}°.`}}]]},

{id:'5.3',t:'Newton\'s second law',
q:[
['second law,momentum','A body\'s momentum is <i>p</i>(<i>t</i>) = 3.0<i>t</i>² + 2.0 kg·m/s, with <i>t</i> in seconds. What net force acts on it at <i>t</i> = 2.0 s, in N?',K(12),'The general form of the second law is F = dp/dt = 6.0t, which is 12 N at t = 2.0 s.']],
g:[
['second law,net force','Net force',()=>{const m=R(2,12),a=R(2,8),f=R(3,15);return{q:`A ${m} kg box is pushed with ${m*a+f} N against ${f} N of friction. Find its acceleration in m/s².`,a:K(a),ex:`Net force ${m*a+f} − ${f} = ${m*a} N divided by ${m} kg = ${a} m/s².`}},'nmc-gv0trej'],
['second law','Force for a change of velocity',()=>{const m=R(500,2000),v0=R(0,15),v=v0+R(5,20),t=R(3,15);return{q:`What constant net force, in N, takes a ${m} kg car from ${v0} m/s to ${v} m/s in ${t} s?`,a:K(m*(v-v0)/t),ex:`a = (${v} − ${v0})/${t} = ${S((v-v0)/t)} m/s², and F = ma = ${S(m*(v-v0)/t)} N.`}}],
['second law,net force','Acceleration from two perpendicular forces',()=>{const m=R(2,30),a=R(5,80),b=R(5,80);return{q:`A ${m} kg cart on a frictionless floor is pulled by ${a} N along +<i>x</i> and ${b} N along +<i>y</i>. What is the magnitude of its acceleration, in m/s²?`,a:K(Math.hypot(a,b)/m),ex:`Net force √(${a}² + ${b}²) = ${S(Math.hypot(a,b))} N, so a = ${S(Math.hypot(a,b))}/${m} = ${S(Math.hypot(a,b)/m)} m/s².`}}],
['second law,force vectors','Acceleration vector from a force',()=>{const m=R(2,10),f=[nz(-30,30),nz(-30,30),nz(-30,30)];return{q:`A net force ${vec(f)} N, given by its <i>x</i>-, <i>y</i>- and <i>z</i>-components, acts on a ${m} kg drone. Give the components of its acceleration, in m/s², separated by commas.`,a:L(f.map(x=>x/m)),ex:`a = F/m component by component: (${f.map(x=>S(x/m)).join(', ')}) m/s².`}}],
['second law,mass','Mass from force and acceleration',()=>{const F=R(5,500),a=D(0.5,9.5,1);return{q:`A net force of ${F} N gives an object an acceleration of ${a} m/s². What is its mass, in kg?`,a:K(F/a),ex:`m = F/a = ${F}/${a} = ${S(F/a)} kg.`}}]]},

{id:'5.4',t:'Mass and weight',
q:[
['apparent weight,free fall','A person stands on a bathroom scale in a lift whose cable has snapped, so the lift is in free fall. What does the scale read, in N?',K(0),'Person and scale fall together with acceleration g, so the scale need not push at all: N = m(g − g) = 0. This is weightlessness.']],
g:[
['weight','Weight on Earth',()=>{const m=D(0.2,120,1);return{q:`What is the weight, in N, of a ${m} kg object at the Earth's surface?${GS}`,a:K(m*g),ex:`w = mg = ${m} × 9.8 = ${S(m*g)} N.`}}],
['weight,mass','Weight on the Moon',()=>{const m=R(5,150);return{q:`On the Moon <i>g</i> = 1.62 m/s². What is the weight there, in N, of a ${m} kg astronaut?`,a:K(m*1.62),ex:`Mass does not change; w = m g<sub>Moon</sub> = ${m} × 1.62 = ${S(m*1.62)} N.`}}],
['weight,mass','Mass from weight elsewhere',()=>{const gp=pk([3.71,8.87,24.8,11.2,10.4]),W=R(50,2000);return{q:`On a planet where <i>g</i> = ${gp} m/s², a probe weighs ${W} N. What is its mass, in kg?`,a:K(W/gp),ex:`m = w/g = ${W}/${gp} = ${S(W/gp)} kg, the same mass it has anywhere.`}}],
['apparent weight,second law','Apparent weight in a lift',()=>{const m=R(40,110),a=D(0.5,4,1),u=R(0,1);return{q:`A ${m} kg person stands on a scale in a lift that is accelerating ${u?'upward':'downward'} at ${a} m/s². What does the scale read, in N?${GS}`,a:K(m*(g+(u?a:-a))),ex:`N − mg = m a with a = ${u?'+':'−'}${a}, so N = ${m}(9.8 ${u?'+':'−'} ${a}) = ${S(m*(g+(u?a:-a)))} N.`}}]]},

{id:'5.5',t:'Newton\'s third law',
q:[
['third law,force pairs','The Earth pulls on an apple with a force of 1.96 N. With what force, in N, does the apple pull on the Earth?',K(1.96),'The pair to "Earth pulls apple" is "apple pulls Earth": the same kind of force, equal in size and opposite in direction, acting on the other body.','nmc-ypm7nw'],
['third law,second law','A horse pulls a 300 kg cart with a horizontal force of 1200 N, and horse and cart accelerate together at 1.0 m/s². The horse\'s mass is 500 kg. What horizontal force does the ground exert on the horse, in N?',K(1700),'By the third law the cart pulls back on the horse with 1200 N. For the horse: f − 1200 = 500 × 1.0, so f = 1700 N. The pair forces act on different bodies, so they never cancel on one of them.']],
g:[
['third law,connected bodies','Contact force between pushed blocks',()=>{const F=R(10,100),a=R(1,10),b=R(1,10);return{q:`On a frictionless floor, a push of ${F} N on block A (${a} kg) shoves it against block B (${b} kg). What force, in N, does A exert on B?`,a:K(F*b/(a+b)),ex:`Together a = ${F}/${a+b} = ${S(F/(a+b))} m/s². B needs F = ${b} × that = ${S(F*b/(a+b))} N, and A exerts it (B pushes back on A equally).`}}],
['third law,second law','Skaters pushing apart',()=>{const m1=R(40,90),m2=R(40,90),a1=D(0.5,3,1);return{q:`Two skaters push off each other. The ${m1} kg skater accelerates at ${a1} m/s². What is the acceleration, in m/s², of the ${m2} kg skater?`,a:K(m1*a1/m2),ex:`The forces on them are a third-law pair, equal in size: ${m1} × ${a1} = ${m2} × a₂, so a₂ = ${S(m1*a1/m2)} m/s².`}}],
['third law,second law','Earth\'s recoil',()=>{const m=D(0.1,9.9,1);return{q:`A ${m} kg ball falls toward the Earth, whose mass is 5.97 × 10<sup>24</sup> kg. The Earth accelerates toward the ball too. What is the ratio of the ball's acceleration to the Earth's?`,a:K(5.97e24/m),ex:`The ball and the Earth pull on each other with equal forces F (a third-law pair), so a<sub>ball</sub>/a<sub>Earth</sub> = (F/${m})/(F/5.97 × 10<sup>24</sup>) = 5.97 × 10<sup>24</sup>/${m} = ${S(5.97e24/m)}.`}}]]},

{id:'5.6',t:'Common forces',
q:[],
g:[
['spring force,hooke law','Hanging spring stretch',()=>{const m=D(0.1,5,1),k=R(20,800);return{q:`A ${m} kg mass hangs at rest from a spring with constant ${k} N/m. How far is the spring stretched, in m?${GS}`,a:K(m*g/k),ex:`kx = mg, so x = ${m} × 9.8/${k} = ${S(m*g/k)} m.`}}],
['spring force,hooke law','Spring constant',()=>{const F=R(2,200),x=D(0.5,20,1);return{q:`A force of ${F} N stretches a spring by ${x} cm. What is its spring constant, in N/m?`,a:K(F/(x/100)),ex:`k = F/x = ${F}/${S(x/100)} m = ${S(F/(x/100))} N/m.`}}],
['normal force,inclines','Normal force on an incline',()=>{const m=R(1,50),t=R(5,60);return{q:`A ${m} kg box rests on a ramp inclined at ${t}°. What is the normal force on it, in N?${GS}`,a:K(m*g*Math.cos(rad(t))),ex:`Perpendicular to the ramp only gravity's component balances N: N = mg cos θ = ${S(m*g*Math.cos(rad(t)))} N.`}}],
['normal force','Normal force with a downward push',()=>{const m=R(5,60),F=R(10,200),t=R(10,60);return{q:`A ${m} kg crate on a level floor is pushed with ${F} N directed ${t}° below the horizontal. What is the normal force from the floor, in N?${GS}`,a:K(m*g+F*Math.sin(rad(t))),ex:`Vertically: N = mg + F sin θ = ${S(m*g)} + ${S(F*Math.sin(rad(t)))} = ${S(m*g+F*Math.sin(rad(t)))} N.`}}],
['tension,second law','Tension when lifting',()=>{const m=R(10,500),a=D(0.2,4,1);return{q:`A crane lifts a ${m} kg load with an upward acceleration of ${a} m/s². What is the tension in the cable, in N?${GS}`,a:K(m*(g+a)),ex:`T − mg = ma, so T = ${m}(9.8 + ${a}) = ${S(m*(g+a))} N.`}}],
['inclines,weight','Weight component along an incline',()=>{const m=R(1,80),t=R(5,60);return{q:`A ${m} kg skier stands on a ${t}° slope. What is the component of the skier's weight along the slope, in N?${GS}`,a:K(m*g*Math.sin(rad(t))),ex:`mg sin θ = ${m} × 9.8 × sin ${t}° = ${S(m*g*Math.sin(rad(t)))} N.`}}]]},

{id:'5.7',t:'Drawing free-body diagrams',
q:[
['free-body diagrams,friction','A block slides down a rough incline. How many forces appear on its free-body diagram?',K(3),'Weight, the normal force from the incline, and kinetic friction up the slope. "The force of motion" is not a force.'],
['free-body diagrams,third law','One book rests on top of another on a table. How many forces act on the bottom book?',K(3),'Its weight, the table pushing up, and the top book pushing down. The top book\'s weight acts on the top book, not on the bottom one.']],
g:[
['free-body diagrams,friction','Held against a wall',()=>{const m=D(0.5,9.9,1),F=R(30,200);return{q:`A ${m} kg block is held at rest against a vertical wall by a horizontal push of ${F} N. Give the friction force and the normal force on the block, in N, separated by commas.${GS}`,a:L([m*g,F]),ex:`Vertically, static friction holds up the weight: f = mg = ${S(m*g)} N. Horizontally, N = F = ${F} N.`}}],
['free-body diagrams,tension','Picture on two strings',()=>{const W=R(10,100),a=R(20,70),b=R(20,70),s=Math.sin(rad(a+b));return{q:`A ${W} N picture hangs from two strings. The left string makes ${a}° with the horizontal and the right string ${b}°. Give the tensions in the left and right strings, in N, separated by commas.`,a:L([W*Math.cos(rad(b))/s,W*Math.cos(rad(a))/s]),
  ex:`Horizontal: T₁ cos ${a}° = T₂ cos ${b}°. Vertical: T₁ sin ${a}° + T₂ sin ${b}° = ${W}. Solving, T₁ = W cos ${b}°/sin(${a+b}°) = ${S(W*Math.cos(rad(b))/s)} N and T₂ = W cos ${a}°/sin(${a+b}°) = ${S(W*Math.cos(rad(a))/s)} N.`}}],
['free-body diagrams,inclines','Box held on a frictionless incline',()=>{const m=R(2,40),t=R(10,60);return{q:`A ${m} kg box is held at rest on a frictionless ${t}° incline by a rope parallel to the incline. Give the tension and the normal force, in N, separated by commas.${GS}`,a:L([m*g*Math.sin(rad(t)),m*g*Math.cos(rad(t))]),ex:`Along the slope T = mg sin θ = ${S(m*g*Math.sin(rad(t)))} N; across it N = mg cos θ = ${S(m*g*Math.cos(rad(t)))} N.`}}]]},

{id:'6.1',t:'Solving problems with Newton\'s laws',
q:[],
g:[
['connected bodies,atwood machine','Atwood machine: acceleration',()=>{const a=R(2,20);let b=R(2,20);while(b===a)b=R(2,20);return{q:`Masses of ${a} kg and ${b} kg hang from the ends of a light string over a frictionless pulley. What is the magnitude of their acceleration, in m/s²?${GS}`,a:K(Math.abs(a-b)*g/(a+b)),ex:`Net driving force (${Math.max(a,b)} − ${Math.min(a,b)})g on a total mass ${a+b} kg: a = ${S(Math.abs(a-b)*g/(a+b))} m/s².`}}],
['connected bodies,tension','Atwood machine: tension',()=>{const a=R(2,20);let b=R(2,20);while(b===a)b=R(2,20);return{q:`An Atwood machine has masses of ${a} kg and ${b} kg on a light string over a frictionless pulley. What is the tension in the string, in N?${GS}`,a:K(2*a*b*g/(a+b)),ex:`a = (m₁ − m₂)g/(m₁ + m₂); then T = m₂(g + a) = 2m₁m₂g/(m₁ + m₂) = ${S(2*a*b*g/(a+b))} N.`}}],
['connected bodies','Table and hanging mass',()=>{const a=R(1,20),b=R(1,10);return{q:`A ${a} kg block on a frictionless table is tied by a string over a pulley at the edge to a hanging ${b} kg mass. What is the acceleration, in m/s²?${GS}`,a:K(b*g/(a+b)),ex:`Only the hanging weight drives both: a = m₂g/(m₁ + m₂) = ${b} × 9.8/${a+b} = ${S(b*g/(a+b))} m/s².`}}],
['inclines,second law','Frictionless incline',()=>{const t=R(5,70);return{q:`A block slides down a frictionless ramp inclined at ${t}°. What is its acceleration, in m/s²?${GS}`,a:K(g*Math.sin(rad(t))),ex:`Only mg sin θ acts along the ramp, so a = g sin ${t}° = ${S(g*Math.sin(rad(t)))} m/s², whatever the mass.`}}],
['connected bodies,tension','Towing two blocks',()=>{const F=R(10,120),a=R(1,15),b=R(1,15);return{q:`On a frictionless floor, a ${F} N horizontal pull acts on block A (${a} kg), which tows block B (${b} kg) behind it by a light string. What is the tension in the string, in N?`,a:K(F*b/(a+b)),ex:`Both accelerate at ${F}/${a+b} = ${S(F/(a+b))} m/s²; the string alone pulls B, so T = ${b} × that = ${S(F*b/(a+b))} N.`}}],
['inclines,constant acceleration','Sliding down a frictionless incline',()=>{const Ln=R(2,30),t=R(10,60);return{q:`A crate starts from rest at the top of a frictionless ramp ${Ln} m long, inclined at ${t}°. How long does it take to reach the bottom, in s?${GS}`,a:K(Math.sqrt(2*Ln/(g*Math.sin(rad(t))))),ex:`a = g sin θ = ${S(g*Math.sin(rad(t)))} m/s², and L = ½at², so t = √(2L/a) = ${S(Math.sqrt(2*Ln/(g*Math.sin(rad(t)))))} s.`}}]]},

{id:'6.2',t:'Friction',
q:[],
g:[
['friction,stopping distance','Sliding to a stop',()=>{const v=R(2,30),mu=D(0.1,0.9,2);return{q:`A box slides across a floor at ${v} m/s and slows only by kinetic friction, with μ<sub>k</sub> = ${mu}. How far does it slide, in m?${GS}`,a:K(v*v/(2*mu*g)),ex:`Friction gives a deceleration μ<sub>k</sub>g = ${S(mu*g)} m/s², so d = v²/(2μ<sub>k</sub>g) = ${S(v*v/(2*mu*g))} m.`}}],
['friction,static friction','Starting to slide',()=>{const m=R(2,80),mu=D(0.2,0.9,2);return{q:`A ${m} kg crate rests on a level floor with μ<sub>s</sub> = ${mu}. What is the smallest horizontal push, in N, that starts it moving?${GS}`,a:K(mu*m*g),ex:`It moves once the push exceeds the maximum static friction μ<sub>s</sub>N = ${mu} × ${m} × 9.8 = ${S(mu*m*g)} N.`}}],
['static friction,inclines','Angle of repose',()=>{const t=R(10,50);return{q:`A coin on a book starts to slide when the book is tilted to ${t}°. What is the coefficient of static friction between them?`,a:K(Math.tan(rad(t))),ex:`At the point of slipping mg sin θ = μ<sub>s</sub> mg cos θ, so μ<sub>s</sub> = tan ${t}° = ${S(Math.tan(rad(t)))}.`}}],
['friction,second law','Pulling on a rough floor',()=>{const m=R(2,30),mu=D(0.1,0.6,2),F=Math.ceil(mu*m*g)+R(5,60);return{q:`A ${F} N horizontal force pulls a ${m} kg box across a floor with μ<sub>k</sub> = ${mu}. What is the box's acceleration, in m/s²?${GS}`,a:K((F-mu*m*g)/m),ex:`Friction μ<sub>k</sub>mg = ${S(mu*m*g)} N; a = (${F} − ${S(mu*m*g)})/${m} = ${S((F-mu*m*g)/m)} m/s².`}}],
['friction,inclines','Sliding down a rough incline',()=>{let t,mu;do{t=R(20,60);mu=D(0.1,0.6,2)}while(Math.tan(rad(t))<mu+0.1);return{q:`A sled slides down a ${t}° slope with μ<sub>k</sub> = ${mu}. What is its acceleration, in m/s²?${GS}`,a:K(g*(Math.sin(rad(t))-mu*Math.cos(rad(t)))),ex:`a = g(sin θ − μ<sub>k</sub> cos θ) = 9.8(${S(Math.sin(rad(t)))} − ${mu} × ${S(Math.cos(rad(t)))}) = ${S(g*(Math.sin(rad(t))-mu*Math.cos(rad(t))))} m/s².`}}],
['friction,normal force','Pulling at an angle at constant speed',()=>{const m=R(5,60),mu=D(0.1,0.7,2),t=R(10,50),F=mu*m*g/(Math.cos(rad(t))+mu*Math.sin(rad(t)));return{q:`A ${m} kg trunk is dragged at constant speed across a floor (μ<sub>k</sub> = ${mu}) by a rope at ${t}° above the horizontal. What is the tension in the rope, in N?${GS}`,a:K(F),
  ex:`N = mg − F sin θ, and F cos θ = μ<sub>k</sub>N. So F = μ<sub>k</sub>mg/(cos θ + μ<sub>k</sub> sin θ) = ${S(F)} N.`}}]]},

{id:'6.3',t:'Centripetal force',
q:[],
g:[
['centripetal force,static friction','Flat curve speed limit',()=>{const mu=D(0.2,1,2),r=R(20,300);return{q:`A car takes a flat curve of radius ${r} m. The coefficient of static friction between tyres and road is ${mu}. What is the greatest speed, in m/s, at which it can take the curve?${GS}`,a:K(Math.sqrt(mu*g*r)),ex:`Friction supplies the centripetal force: mv²/r ≤ μ<sub>s</sub>mg, so v ≤ √(μ<sub>s</sub>gr) = ${S(Math.sqrt(mu*g*r))} m/s.`}}],
['centripetal force,banked curves','Banked curve',()=>{const r=R(50,500),t=R(5,40);return{q:`A curve of radius ${r} m is banked at ${t}°. At what speed, in m/s, can a car take it with no friction at all?${GS}`,a:K(Math.sqrt(r*g*Math.tan(rad(t)))),ex:`N cos θ = mg and N sin θ = mv²/r, so tan θ = v²/(rg) and v = √(rg tan θ) = ${S(Math.sqrt(r*g*Math.tan(rad(t))))} m/s.`}}],
['centripetal force,tension','String on a table',()=>{const m=D(0.1,3,1),v=D(1,12,1),r=D(0.3,3,1);return{q:`A ${m} kg puck on a frictionless table moves in a circle of radius ${r} m at ${v} m/s, held by a string to a peg at the centre. What is the tension in the string, in N?`,a:K(m*v*v/r),ex:`T = mv²/r = ${m} × ${v}²/${r} = ${S(m*v*v/r)} N.`}}],
['centripetal force,vertical circles','Top of a loop',()=>{const r=D(2,30,1);return{q:`A roller coaster car goes over the inside top of a vertical loop of radius ${r} m. What is the least speed, in m/s, at which it stays on the track there?${GS}`,a:K(Math.sqrt(g*r)),ex:`At the least speed the track pushes with zero force and gravity alone supplies mv²/r: v = √(gr) = ${S(Math.sqrt(g*r))} m/s.`}}],
['centripetal force,vertical circles','Bottom of a swing',()=>{const m=R(15,80),v=D(1,8,1),Ln=D(1.5,5,1);return{q:`A ${m} kg child on a swing with ${Ln} m chains passes the lowest point at ${v} m/s. What is the total tension in the chains there, in N?${GS}`,a:K(m*g+m*v*v/Ln),ex:`T − mg = mv²/L, so T = ${m}(9.8 + ${v}²/${Ln}) = ${S(m*g+m*v*v/Ln)} N.`}}],
['centripetal force,period','Conical pendulum',()=>{const Ln=D(0.3,3,1),t=R(10,70);return{q:`A ball on a string of length ${Ln} m swings in a horizontal circle, the string making ${t}° with the vertical. What is the period of its motion, in s?${GS}`,a:K(2*Math.PI*Math.sqrt(Ln*Math.cos(rad(t))/g)),
  ex:`T cos θ = mg and T sin θ = mω²(L sin θ), so ω² = g/(L cos θ) and the period is 2π√(L cos θ/g) = ${S(2*Math.PI*Math.sqrt(Ln*Math.cos(rad(t))/g))} s.`}}]]},

{id:'6.4',t:'Drag force and terminal speed',
q:[],
g:[
['terminal speed,drag','Terminal speed',()=>{const m=R(50,100),C=D(0.6,1.2,1),Ar=D(0.3,0.9,1);return{q:`A ${m} kg skydiver has drag coefficient ${C} and frontal area ${Ar} m², falling through air of density 1.2 kg/m³. What is the terminal speed, in m/s? Use <i>F</i><sub>D</sub> = ½<i>C</i>ρ<i>Av</i>².${GS}`,a:K(Math.sqrt(2*m*g/(1.2*C*Ar))),ex:`At terminal speed drag equals weight: ½CρAv² = mg, so v = √(2mg/(CρA)) = ${S(Math.sqrt(2*m*g/(1.2*C*Ar)))} m/s.`}}],
['drag','Drag force',()=>{const C=D(0.2,1.2,1),Ar=D(0.5,3,1),v=R(5,40);return{q:`A car has drag coefficient ${C} and frontal area ${Ar} m². What drag force acts on it at ${v} m/s in air of density 1.2 kg/m³, in N? Use <i>F</i><sub>D</sub> = ½<i>C</i>ρ<i>Av</i>².`,a:K(C*1.2*Ar*v*v/2),ex:`F<sub>D</sub> = ½ × ${C} × 1.2 × ${Ar} × ${v}² = ${S(C*1.2*Ar*v*v/2)} N.`}}],
['drag,viscosity','Stokes\' law',()=>{const eta=pk([0.001,0.0015,0.1,0.5,1.5]),r=D(0.5,5,1),v=D(0.5,9,1),F=6*Math.PI*eta*(r/1000)*(v/100);return{q:`A small sphere of radius ${r} mm moves slowly at ${v} cm/s through a fluid of viscosity ${eta} Pa·s. Using Stokes' law, <i>F</i><sub>s</sub> = 6π<i>rηv</i>, what is the drag force, in N?`,a:K(F),ex:`F = 6π × ${S(r/1000)} m × ${eta} Pa·s × ${S(v/100)} m/s = ${S(F)} N.`}}],
['drag','Drag at a higher speed',()=>{const k=pk([1.5,2,2.5,3,4,5]);return{q:`A car's speed is multiplied by ${k}. At these speeds the drag force is proportional to <i>v</i>². By what factor does the drag force grow?`,a:K(k*k),ex:`F ∝ v², so the factor is ${k}² = ${S(k*k)}.`}}],
['terminal speed,drag','Acceleration before terminal speed',()=>{const vt=R(20,70),v=R(5,vt-3);return{q:`A falling object's terminal speed is ${vt} m/s, and drag on it is proportional to <i>v</i>². What is its downward acceleration when it falls at ${v} m/s, in m/s²?${GS}`,a:K(g*(1-v*v/(vt*vt))),ex:`Drag is mg(v/v<sub>T</sub>)², since it equals mg at v<sub>T</sub>. So a = g(1 − v²/v<sub>T</sub>²) = 9.8(1 − ${v*v}/${vt*vt}) = ${S(g*(1-v*v/(vt*vt)))} m/s².`}}]]});
// ---- Final exam: problems that appear in no quiz ----
const FIN={q:[
['dimensional analysis','The period <i>T</i> of a circular orbit depends on <i>G</i>, the central mass <i>M</i> and the radius <i>r</i>: <i>T</i> = <i>C</i> <i>G</i><sup><i>a</i></sup> <i>M</i><sup><i>b</i></sup> <i>r</i><sup><i>c</i></sup>, where <i>C</i> is a pure number. Find <i>a</i>, <i>b</i> and <i>c</i>, separated by commas. (<i>G</i> has dimension M<sup>−1</sup> L<sup>3</sup> T<sup>−2</sup>.)',LI([-0.5,-0.5,1.5]),'T<sup>1</sup> = M<sup>−a+b</sup> L<sup>3a+c</sup> T<sup>−2a</sup>. Time: −2a = 1, so a = −1/2. Mass: b = a = −1/2. Length: c = −3a = 3/2. So T ∝ √(r³/(GM)), Kepler\'s third law.'],
['kinematics,constant acceleration','A particle starts from rest with constant acceleration <i>a</i>. Give its speed after it has moved a distance <i>d</i>, in terms of <i>a</i> and <i>d</i>.',{e:'sqrt(2*a*d)',v:'a,d',d:[0.5,3],show:'√(2<i>ad</i>)'},'v² = v₀² + 2ad with v₀ = 0.'],
['range,projectile motion','A projectile is launched from level ground at speed <i>v</i> and 30° above the horizontal. Give its range in terms of <i>v</i> and <i>g</i>, ignoring air resistance.',{e:'sqrt(3)*v^2/(2*g)',v:'v,g',d:[1,3],show:'√3 <i>v</i><sup>2</sup>/(2<i>g</i>)'},'R = v² sin 2θ/g = v² sin 60°/g = (√3/2)v²/g.'],
['third law,force pairs','When you push on a wall, the wall pushes back on you with a force equal in size and opposite in direction. Which of Newton\'s laws says so? Give its number (first, second or third).',W('third','3','3rd','third law','the third law','newton s third law','newtons third law','newton\'s third law'),'The third law: forces come in pairs acting on two different bodies.'],
['friction,inclines','A block slides down a rough incline of angle θ at constant speed. Give the coefficient of kinetic friction in terms of θ.',{e:'tan(θ)',v:'θ',d:[0.1,1.2],show:'tan θ'},'Constant speed means no net force along the slope: mg sin θ = μ<sub>k</sub> mg cos θ, so μ<sub>k</sub> = tan θ.'],
['vector product,scalar product','For two vectors of magnitudes <i>a</i> and <i>b</i>, simplify |<b>A</b> × <b>B</b>|² + (<b>A</b> · <b>B</b>)². Give an expression in <i>a</i> and <i>b</i>.',{e:'a^2*b^2',v:'a,b',show:'<i>a</i><sup>2</sup><i>b</i><sup>2</sup>'},'a²b² sin²φ + a²b² cos²φ = a²b², whatever the angle φ between them.']],
g:[
['unit conversion,acceleration','Exam: acceleration in km/h per second',()=>{const v=R(2,30);return{q:`A sports car gains ${v} km/h of speed every second. What is its acceleration in m/s²?`,a:K(v/3.6),ex:`${v} km/h = ${v}/3.6 = ${S(v/3.6)} m/s, gained each second: ${S(v/3.6)} m/s².`}}],
['significant figures,density','Exam: density with significant figures',()=>{let m,V,d;do{m=R(100,999)/10;V=R(11,99)/10;d=m/V}while(d>=9.5&&d<10||d>=95);const r=+d.toPrecision(2);
  return{q:`A stone's mass is measured as ${m.toFixed(1)} g and its volume as ${V.toFixed(1)} cm³. Give its density in g/cm³, rounded to the correct number of significant figures.`,a:{n:r,tol:1e-9,show:String(r)},ex:`${m.toFixed(1)}/${V.toFixed(1)} = ${+d.toFixed(4)}. A quotient keeps the significant figures of its least precise factor, ${V.toFixed(1)} with two, so ${r} g/cm³.`}}],
['estimation,unit conversion','Exam: rain on a roof',()=>{const A=R(40,300),r=R(2,60);return{q:`During a storm ${r} mm of rain falls on a flat roof of area ${A} m². How many litres of water land on the roof?`,a:K(A*r),ex:`Volume = area × depth = ${A} m² × ${S(r/1000)} m = ${S(A*r/1000)} m³ = ${S(A*r)} L.`}}],
['scalar product,vector components','Exam: making two vectors perpendicular',()=>{const a=[nz(-6,6),nz(-6,6)],b=[nz(-6,6),nz(-6,6),nz(-6,6)],c=-(a[0]*b[0]+a[1]*b[1])/b[2];
  return{q:`For what value of <i>c</i> is <b>A</b> = (${N(a[0])}, ${N(a[1])}, <i>c</i>) perpendicular to <b>B</b> = ${vec(b)}?`,a:K(c),ex:`Perpendicular means A · B = 0: ${T([[a[0]*b[0]+a[1]*b[1],''],[b[2],'c']])} = 0, so c = ${S(c)}.`}}],
['vector product','Exam: area of a parallelogram',()=>{const a=[nz(-6,6),nz(-6,6),R(-6,6)],b=[nz(-6,6),nz(-6,6),R(-6,6)],c=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];if(!c.some(x=>x))a[2]++,c[0]=a[1]*b[2]-a[2]*b[1],c[1]=a[2]*b[0]-a[0]*b[2];
  return{q:`Find the area of the parallelogram whose sides are the vectors ${vec(a)} m and ${vec(b)} m, in m².`,a:K(Math.hypot(...c)),ex:`The area is |A × B|. A × B = ${vec(c)}, of magnitude ${S(Math.hypot(...c))} m².`}}],
['vector addition,vector components','Exam: the missing displacement',()=>{let a,t,c,u,x,y;do{a=R(3,15);t=R(0,359);c=R(3,15);u=R(0,359);x=c*Math.cos(rad(u))-a*Math.cos(rad(t));y=c*Math.sin(rad(u))-a*Math.sin(rad(t))}while(Math.hypot(x,y)<1);
  return{q:`A hiker walks ${a} km in direction ${t}° and then makes a second straight walk, ending ${c} km from the start in direction ${u}° (angles counterclockwise from east). How long was the second walk, in km?`,a:K(Math.hypot(x,y)),ex:`B = C − A = (${S(x)}, ${S(y)}) km, of length ${S(Math.hypot(x,y))} km.`}}],
['stopping distance,constant acceleration','Exam: reaction and braking',()=>{const v=R(10,35),tr=D(0.5,1.5,1),a=D(4,9,1);return{q:`A driver moving at ${v} m/s sees a hazard, takes ${tr} s to react, and then brakes at ${a} m/s². How far does the car travel from the moment the hazard is seen until it stops, in m?`,a:K(v*tr+v*v/(2*a)),ex:`During the reaction the car keeps ${v} m/s: ${S(v*tr)} m. Braking: v²/(2a) = ${S(v*v/(2*a))} m. Total ${S(v*tr+v*v/(2*a))} m.`}}],
['free fall,quadratic equations','Exam: thrown up from a cliff',()=>{const h=R(10,80),v=R(3,20),t=(v+Math.sqrt(v*v+2*g*h))/g;return{q:`A stone is thrown straight up at ${v} m/s from the edge of a cliff ${h} m above the sea. How long after the throw does it hit the water, in s?${GS}`,a:K(t),
  ex:`Taking up as positive with origin at the edge: −${h} = ${v}t − 4.9t². The positive root of 4.9t² − ${v}t − ${h} = 0 is t = (${v} + √(${v*v} + 4·4.9·${h}))/9.8 = ${S(t)} s.`}}],
['integrating velocity,turning points','Exam: distance until a stop',()=>{const c=R(4,40),k=R(1,5),ts=Math.sqrt(c/k),x=c*ts-k*ts**3/3;return{q:`A boat's velocity is <i>v</i>(<i>t</i>) = ${c} − ${k}<i>t</i>² m/s, with <i>t</i> in seconds, from <i>t</i> = 0 until it first comes to rest. How far does it travel in that time, in m?`,a:K(x),ex:`v = 0 at t = √(${c}/${k}) = ${S(ts)} s. Distance = ∫₀ (${c} − ${k}t²) dt = ${c}t − ${S(k/3)}t³ at that time = ${S(x)} m.`}}],
['constant acceleration,kinematics','Exam: the next interval from rest',()=>{const d=R(2,40),t=R(1,6),k=R(2,3);return{q:`A cart starting from rest with constant acceleration covers ${d} m in its first ${t} s. How far does it go in the next ${(k-1)*t} s, in m?`,a:K(d*(k*k-1)),ex:`Distance from rest grows as t²: after ${k*t} s it has gone ${k}² × ${d} = ${k*k*d} m, so ${k*k*d} − ${d} = ${d*(k*k-1)} m in the next ${(k-1)*t} s.`}}],
['projectile motion,quadratic equations','Exam: launched from a height',()=>{const h=R(5,40),v=R(8,30),t0=R(15,60),vx=v*Math.cos(rad(t0)),vy=v*Math.sin(rad(t0)),T=(vy+Math.sqrt(vy*vy+2*g*h))/g;
  return{q:`A ball is thrown at ${v} m/s, ${t0}° above the horizontal, from the top of a building ${h} m high. How far from the base of the building does it land, in m?${GS}`,a:K(vx*T),ex:`v<sub>x</sub> = ${S(vx)}, v<sub>y</sub> = ${S(vy)} m/s. It lands when −${h} = ${S(vy)}t − 4.9t², at t = ${S(T)} s, so x = ${S(vx)} × ${S(T)} = ${S(vx*T)} m.`}}],
['projectile motion','Exam: height at a wall',()=>{let v,t0,x,vx,vy,tt,y;do{v=R(12,30);t0=R(20,60);x=R(5,40);vx=v*Math.cos(rad(t0));vy=v*Math.sin(rad(t0));tt=x/vx;y=vy*tt-g*tt*tt/2}while(y<0.5);
  return{q:`A ball is kicked from the ground at ${v} m/s, ${t0}° above the horizontal, toward a wall ${x} m away. How high up the wall does it hit, in m?${GS}`,a:K(y),ex:`It reaches the wall at t = ${x}/(${v} cos ${t0}°) = ${S(tt)} s, when y = ${S(vy)}t − 4.9t² = ${S(y)} m.`}}],
['centripetal acceleration,period','Exam: spin rate from acceleration',()=>{const r=D(0.2,3,1),a=R(5,400);return{q:`A point ${r} m from the axis of a spinning drum has a centripetal acceleration of ${a} m/s². How many revolutions per minute does the drum make?`,a:K(Math.sqrt(a/r)*60/(2*Math.PI)),ex:`a = ω²r gives ω = √(${a}/${r}) = ${S(Math.sqrt(a/r))} rad/s, which is ${S(Math.sqrt(a/r)*60/(2*Math.PI))} rev/min.`}}],
['relative velocity','Exam: rain on a car window',()=>{const vr=R(4,12),vc=R(5,30);return{q:`Rain falls straight down at ${vr} m/s. A car drives at ${vc} m/s. At what angle from the vertical, in degrees, do the raindrops fall as seen from the car?`,a:A(deg(Math.atan(vc/vr))),ex:`Relative to the car the rain has a horizontal velocity ${vc} m/s backward and ${vr} m/s down: tan θ = ${vc}/${vr}, θ = ${S(deg(Math.atan(vc/vr)),4)}°.`}}],
['apparent weight,second law','Exam: a lift from a scale reading',()=>{const m=R(40,100),a=nz(-4,4)*0.5,Nn=+(m*(g+a)).toFixed(1);return{q:`A ${m} kg passenger's scale reads ${Nn} N in a moving lift. Taking up as positive, what is the lift's acceleration, in m/s²?${GS}`,a:K(Nn/m-g),ex:`N − mg = ma, so a = N/m − g = ${Nn}/${m} − 9.8 = ${S(Nn/m-g)} m/s². The sign shows the direction.`}}],
['connected bodies,third law','Exam: a row of three blocks',()=>{const F=R(12,120),m=[R(1,8),R(1,8),R(1,8)];return{q:`Three blocks of ${m[0]} kg, ${m[1]} kg and ${m[2]} kg sit in a row on a frictionless floor. A ${F} N push on the first block moves all three. What force, in N, does the second block exert on the third?`,a:K(F*m[2]/(m[0]+m[1]+m[2])),ex:`a = ${F}/${m[0]+m[1]+m[2]} = ${S(F/(m[0]+m[1]+m[2]))} m/s², and the third block needs ${m[2]} × a = ${S(F*m[2]/(m[0]+m[1]+m[2]))} N.`}}],
['spring force,inclines','Exam: spring on a slope',()=>{const m=D(0.5,8,1),k=R(50,600),t=R(10,60);return{q:`A ${m} kg block rests on a frictionless ${t}° incline, held by a spring of constant ${k} N/m lying along the incline. How far is the spring stretched, in m?${GS}`,a:K(m*g*Math.sin(rad(t))/k),ex:`Along the slope kx = mg sin θ, so x = ${m} × 9.8 × sin ${t}°/${k} = ${S(m*g*Math.sin(rad(t))/k)} m.`}}],
['second law,velocity functions','Exam: force from a velocity function',()=>{const m=R(2,20),a=nz(-3,3),b=R(-6,6),t=R(1,4),p=MATH.poly([a,b,R(-9,9)],'t');return{q:`A ${m} kg body moves along a line with velocity <i>v</i>(<i>t</i>) = ${p.s} m/s, with <i>t</i> in seconds. What net force acts on it at <i>t</i> = ${t} s, in N?`,a:K(m*(2*a*t+b)),ex:`a(t) = ${MATH.poly([2*a,b],'t').s} = ${N(2*a*t+b)} m/s² at t = ${t} s, and F = ma = ${N(m*(2*a*t+b))} N.`}}],
['friction,inclines','Exam: pushing up a rough slope',()=>{const m=R(5,60),t=R(10,45),mu=D(0.1,0.6,2);return{q:`A ${m} kg crate is pushed up a ${t}° ramp at constant speed by a force parallel to the ramp. The coefficient of kinetic friction is ${mu}. How large is the push, in N?${GS}`,a:K(m*g*(Math.sin(rad(t))+mu*Math.cos(rad(t)))),ex:`Both gravity's component and friction point down the slope: F = mg(sin θ + μ<sub>k</sub> cos θ) = ${S(m*g*(Math.sin(rad(t))+mu*Math.cos(rad(t))))} N.`}}],
['connected bodies,friction','Exam: hanging mass and a rough table',()=>{let a,b,mu;do{a=R(2,20);b=R(1,10);mu=D(0.1,0.5,2)}while(b-mu*a<0.5);return{q:`A ${a} kg block on a table (μ<sub>k</sub> = ${mu}) is tied by a string over a pulley at the edge to a hanging ${b} kg mass, and they move. What is their acceleration, in m/s²?${GS}`,a:K((b-mu*a)*g/(a+b)),ex:`Driving force m₂g − μ<sub>k</sub>m₁g = ${S((b-mu*a)*g)} N on ${a+b} kg: a = ${S((b-mu*a)*g/(a+b))} m/s².`}}],
['banked curves,static friction','Exam: banked curve with friction',()=>{const r=R(50,300),t=R(5,30),mu=D(0.1,0.5,2),s=Math.sin(rad(t)),c=Math.cos(rad(t)),v=Math.sqrt(r*g*(s+mu*c)/(c-mu*s));
  return{q:`A curve of radius ${r} m is banked at ${t}°, and μ<sub>s</sub> = ${mu} between tyres and road. What is the greatest speed, in m/s, at which a car can take it without sliding up the bank?${GS}`,a:K(v),
  ex:`At the limit friction acts down the bank: N cos θ − f sin θ = mg and N sin θ + f cos θ = mv²/r with f = μ<sub>s</sub>N. So v² = rg(sin θ + μ cos θ)/(cos θ − μ sin θ), and v = ${S(v)} m/s.`}}],
['vertical circles,tension','Exam: tension at the top of a vertical circle',()=>{let m,r,v;do{m=D(0.2,3,1);r=D(0.4,2,1);v=D(2,10,1)}while(v*v/r<g+1);return{q:`A ${m} kg ball on a string whirls in a vertical circle of radius ${r} m, moving at ${v} m/s at the top. What is the tension in the string there, in N?${GS}`,a:K(m*v*v/r-m*g),ex:`At the top both tension and weight point to the centre: T + mg = mv²/r, so T = ${m}(${v}²/${r} − 9.8) = ${S(m*v*v/r-m*g)} N.`}}],
['terminal speed,drag','Exam: heavier ball, same shape',()=>{const k=pk([2,3,4,9,16,0.5,0.25]);return{q:`Balls A and B have the same size and shape, but A has ${k} times the mass of B. Drag is proportional to <i>v</i>². What is the ratio of A's terminal speed to B's?`,a:K(Math.sqrt(k)),ex:`At terminal speed mg = bv², so v<sub>T</sub> ∝ √m and the ratio is √${k} = ${S(Math.sqrt(k))}.`}}],
['static friction,centripetal force','Exam: friction needed on a flat curve',()=>{let v,r;do{v=R(8,30);r=R(30,300)}while(v*v/(r*g)>1.1);return{q:`What is the least coefficient of static friction that lets a car take a flat curve of radius ${r} m at ${v} m/s?${GS}`,a:K(v*v/(r*g)),ex:`μ<sub>s</sub>mg ≥ mv²/r, so μ<sub>s</sub> ≥ v²/(rg) = ${v*v}/(${r} × 9.8) = ${S(v*v/(r*g))}.`}}]]};
course('nmc',{fresh:1,chs:{1:'Units and measurement',2:'Vectors',3:'Motion along a straight line',4:'Motion in two and three dimensions',5:'Newton\'s laws of motion',6:'Applications of Newton\'s laws'},secs:SECS,fin:FIN});}
