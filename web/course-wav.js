// Oscillations, waves and light, by the sections of OpenStax University Physics Volume 1, chapters 15 to 17,
// and Volume 3, chapters 1 to 4 (ids L1.1 ... for the light chapters of Volume 3).
// Each section has a quiz of 5 to 10 typed problems; the final exam's problems appear in no quiz.
// Numerical answers pass within 1%, so 3 significant figures are enough.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
const M=x=>String(x).replace(/-/g,'−');
// v to d significant figures, as shown
const sg=(v,d=3)=>M(+(Math.abs(v)<1e-10?0:+v).toPrecision(d));
// a numerical answer: passes within 1%
const K=(v,d=3)=>(v=Math.abs(v)<1e-10?0:v,{n:v,tol:Math.abs(v)*.01+1e-9,show:sg(v,d)});
const pk=a=>a[R(0,a.length-1)];
const PI=Math.PI,sq=Math.sqrt,sin=Math.sin,cos=Math.cos,tan=Math.tan;
const rad=x=>x*PI/180,deg=x=>x*180/PI,asind=x=>deg(Math.asin(x)),acosd=x=>deg(Math.acos(x)),atand=x=>deg(Math.atan(x));
const lg=Math.log10;
// a small or large number in scientific notation
const sci=(v,d=3)=>{const e=Math.floor(Math.log10(Math.abs(v)));return`${M(+(v/10**e).toPrecision(d))} × 10<sup>${M(e)}</sup>`};
// ---- Volume 1, chapter 15: Oscillations ----
SECS.push(
{id:'15.1',t:'Simple harmonic motion',
q:[
['simple harmonic motion,period and frequency','An ideal mass–spring oscillator has a period of 0.80 s when its amplitude is 5.0 cm. What is its period, in seconds, when its amplitude is 10 cm?',K(.8),'The period T = 2π√(m/k) contains no amplitude. A larger swing means a larger restoring force, so the block covers the longer path in the same time.','wav-k7bany'],
['simple harmonic motion','A block on a spring moves as <i>x</i>(<i>t</i>) = (0.20 m) cos(5.0<i>t</i> + π/3), with <i>t</i> in seconds. What is its maximum speed, in m/s?',K(1),'v(t) = −Aω sin(ωt + φ), so the maximum speed is Aω = 0.20 × 5.0 = 1.0 m/s. The phase constant only shifts when it happens.'],
['spring constant,period and frequency','A 0.50 kg block hung from a spring stretches it by 4.9 cm at equilibrium. What is the period of its vertical oscillations, in seconds? Use <i>g</i> = 9.8 m/s².',K(2*PI*sq(.5/(.5*9.8/.049))),'At equilibrium kx = mg, so k = 0.50 × 9.8/0.049 = 100 N/m. Then T = 2π√(m/k) = 2π√(0.005) ≈ 0.444 s. (Gravity only moves the centre of the motion.)']],
g:[
['simple harmonic motion,period and frequency','Period of a mass on a spring',()=>{const m=R(1,20)/10,k=R(5,80)*10,T=2*PI*sq(m/k);
  return{q:`A ${m} kg block on a spring with <i>k</i> = ${k} N/m oscillates on a frictionless table. What is its period, in seconds?`,a:K(T),ex:`T = 2π√(m/k) = 2π√(${m}/${k}) = ${sg(T)} s.`}}],
['simple harmonic motion,acceleration','Maximum acceleration',()=>{const A=R(2,15),f=R(2,16)/2,a=(2*PI*f)**2*A/100;
  return{q:`An oscillator has amplitude ${A} cm and frequency ${f} Hz. What is the magnitude of its maximum acceleration, in m/s²?`,a:K(a),ex:`a<sub>max</sub> = ω²A with ω = 2πf = ${sg(2*PI*f)} rad/s: ${sg(2*PI*f)}² × ${A/100} m = ${sg(a)} m/s².`}}],
['simple harmonic motion','Position at a later time',()=>{const A=R(5,20),T=R(2,8),t=R(1,19)/10,x=A*cos(2*PI*t/T);
  return{q:`A block on a spring is pulled to <i>x</i> = +${A} cm and released from rest at <i>t</i> = 0. Its period is ${T} s. Where is it, in cm, at <i>t</i> = ${t} s? (Negative means the other side of equilibrium.)`,a:K(x),ex:`x(t) = A cos(2πt/T) = ${A} cos(2π × ${t}/${T}) = ${sg(x)} cm. (Use radians.)`}}]]},

{id:'15.2',t:'Energy in simple harmonic motion',
q:[
['small oscillations,shm energy','A 2.0 kg particle moves along the <i>x</i>-axis in the potential <i>U</i>(<i>x</i>) = 3<i>x</i><sup>4</sup> − 12<i>x</i><sup>2</sup> (<i>U</i> in joules, <i>x</i> in metres). It has a stable equilibrium at <i>x</i> = √2 m. What is the angular frequency, in rad/s, of small oscillations about that point?',K(sq((36*2-24)/2)),'Near a minimum x₀, the Taylor series gives U ≈ U(x₀) + ½U″(x₀)(x − x₀)², since U′(x₀) = 0. That is a spring with k = U″(x₀) = 36x₀² − 24 = 48 N/m, so ω = √(48/2.0) ≈ 4.90 rad/s.','wav-43krkl'],
['shm energy','A 0.40 kg block on a spring with <i>k</i> = 160 N/m oscillates with amplitude 0.10 m. How fast, in m/s, is it moving when it is 0.060 m from equilibrium?',K(sq(160/.4)*sq(.01-.0036)),'Energy: ½mv² + ½kx² = ½kA², so v = √(k/m)·√(A² − x²) = 20 × √(0.0100 − 0.0036) = 20 × 0.080 = 1.6 m/s.'],
['shm energy','At what displacement, as a fraction <i>x</i>/<i>A</i> of the amplitude, are the kinetic and potential energies of a harmonic oscillator equal? Give the positive value.',K(1/sq(2)),'½kx² = ½ · ½kA² gives x² = A²/2, so x/A = 1/√2 ≈ 0.707.']],
g:[
['shm energy,spring constant','Total energy of an oscillator',()=>{const k=R(2,40)*10,A=R(2,20),E=.5*k*(A/100)**2;
  return{q:`A spring with <i>k</i> = ${k} N/m oscillates with amplitude ${A} cm. What is the total mechanical energy, in joules?`,a:K(E),ex:`E = ½kA² = ½ × ${k} × ${A/100}² = ${sg(E)} J.`}}],
['shm energy','Maximum speed from energy',()=>{const m=R(2,20)/10,k=R(2,40)*10,A=R(3,20),v=A/100*sq(k/m);
  return{q:`A ${m} kg block on a spring with <i>k</i> = ${k} N/m oscillates with amplitude ${A} cm. What is its maximum speed, in m/s?`,a:K(v),ex:`At equilibrium all the energy is kinetic: ½mv² = ½kA², so v = A√(k/m) = ${A/100} × √(${k}/${m}) = ${sg(v)} m/s.`}}],
['shm energy','Share of energy that is kinetic',()=>{const A=R(5,20),x=R(1,A-1),p=100*(1-(x/A)**2);
  return{q:`An oscillator has amplitude ${A} cm. What percentage of its energy is kinetic when its displacement is ${x} cm?`,a:K(p),ex:`The potential share is (x/A)² = (${x}/${A})², so the kinetic share is 1 − ${sg((x/A)**2,4)} = ${sg(p)}%.`}}]]},

{id:'15.3',t:'Comparing simple harmonic motion and circular motion',
q:[
['shm and circular motion','A peg on the rim of a turntable of radius 0.15 m turns at 45 rev/min. Its shadow on a wall moves in simple harmonic motion. What is the shadow\'s maximum speed, in m/s?',K(.15*45*2*PI/60),'The shadow is the projection of the circular motion: amplitude A = r and ω = 45 × 2π/60 = 4.71 rad/s. Its maximum speed equals the peg\'s speed, rω ≈ 0.707 m/s.'],
['shm and circular motion,acceleration','A point moves around a circle of radius 0.20 m at constant speed, once every 2.0 s. Its projection on the <i>x</i>-axis moves in SHM. What is the projection\'s maximum acceleration, in m/s²?',K(.2*PI**2),'ω = 2π/T = π rad/s. The centripetal acceleration rω² is the largest the projection ever has: 0.20 × π² ≈ 1.97 m/s².'],
['shm and circular motion','A reference point moves counterclockwise on a circle of radius 0.10 m at ω = 2.0 rad/s, starting on the positive <i>x</i>-axis at <i>t</i> = 0. What is the <i>x</i>-component of its velocity, in m/s, at <i>t</i> = 0.50 s?',K(-.1*2*sin(1)),'x(t) = A cos ωt, so v<sub>x</sub> = −Aω sin ωt = −0.10 × 2.0 × sin(1.0) ≈ −0.168 m/s.']],
g:[
['shm and circular motion','Shadow of a turntable peg',()=>{const r=R(5,30),n=pk([33,45,60,78,90,120]),v=r/100*n*2*PI/60;
  return{q:`A peg ${r} cm from the centre of a turntable spinning at ${n} rev/min casts a shadow on a wall. What is the shadow's maximum speed, in m/s?`,a:K(v),ex:`ω = ${n} × 2π/60 = ${sg(n*2*PI/60)} rad/s, and the shadow's maximum speed is rω = ${r/100} × ${sg(n*2*PI/60)} = ${sg(v)} m/s.`}}],
['phase constant,shm and circular motion','Phase constant from the start',()=>{const A=R(4,20);let x=R(1-A,A-1);if(!x)x=1;const p=Math.acos(x/A);
  return{q:`An oscillator moves as <i>x</i>(<i>t</i>) = <i>A</i> cos(ω<i>t</i> + φ) with <i>A</i> = ${A} cm. At <i>t</i> = 0 it is at <i>x</i> = ${M(x)} cm, moving toward negative <i>x</i>. Find φ in radians, between 0 and π.`,a:K(p),ex:`cos φ = ${M(x)}/${A}, and v(0) = −Aω sin φ < 0 needs sin φ > 0, so φ = arccos(${M(x)}/${A}) = ${sg(p)} rad, the angle of the reference point on its circle.`}}],
['shm and circular motion,period and frequency','Time to reach a position',()=>{const A=R(4,20),T=R(2,9);let x=R(1-A,A-1);if(!x)x=-1;const t=T/(2*PI)*Math.acos(x/A);
  return{q:`An oscillator with amplitude ${A} cm and period ${T} s is released from rest at <i>x</i> = +${A} cm. How long, in seconds, until it first reaches <i>x</i> = ${M(x)} cm?`,a:K(t),ex:`The reference point must turn through θ = arccos(${M(x)}/${A}) = ${sg(Math.acos(x/A))} rad at ω = 2π/${T}, which takes θT/(2π) = ${sg(t)} s.`}}]]},

{id:'15.4',t:'Pendulums',
q:[
['pendulums,period and frequency','A simple pendulum has a period of 2.00 s where <i>g</i> = 9.80 m/s². What is its length, in metres?',K(9.8*4/(4*PI*PI)),'T = 2π√(L/g), so L = gT²/(4π²) = 9.80 × 4.00/39.48 ≈ 0.993 m.'],
['physical pendulum,pendulums','A uniform rod 1.20 m long swings about a pivot at one end. What is its period for small oscillations, in seconds? Use <i>g</i> = 9.80 m/s².',K(2*PI*sq(2*1.2/(3*9.8))),'A physical pendulum has T = 2π√(I/(mgd)). Here I = mL²/3 and d = L/2, so T = 2π√(2L/(3g)) = 2π√(2.40/29.4) ≈ 1.80 s.'],
['pendulums','A pendulum has a period of 1.00 s on Earth (<i>g</i> = 9.80 m/s²). What is its period, in seconds, on the Moon, where <i>g</i> = 1.62 m/s²?',K(sq(9.8/1.62)),'T ∝ 1/√g, so T<sub>Moon</sub> = 1.00 s × √(9.80/1.62) ≈ 2.46 s.'],
['torsion pendulum,pendulums','A disk with moment of inertia 2.0 × 10<sup>−3</sup> kg·m² hangs from a wire of torsion constant 0.080 N·m/rad and twists back and forth. What is its period, in seconds?',K(2*PI*sq(.002/.08)),'The restoring torque is −κθ, so T = 2π√(I/κ) = 2π√(0.025) ≈ 0.993 s.']],
g:[
['pendulums,period and frequency','Period of a simple pendulum',()=>{const L=R(2,30)/10,T=2*PI*sq(L/9.8);
  return{q:`A simple pendulum ${L} m long swings with a small amplitude. What is its period, in seconds? Use <i>g</i> = 9.8 m/s².`,a:K(T),ex:`T = 2π√(L/g) = 2π√(${L}/9.8) = ${sg(T)} s.`}}],
['pendulums','Length for a given period',()=>{const T=R(5,40)/10,L=9.8*T*T/(4*PI*PI);
  return{q:`How long, in metres, must a simple pendulum be to have a period of ${T} s? Use <i>g</i> = 9.8 m/s².`,a:K(L),ex:`L = gT²/(4π²) = 9.8 × ${T}²/(4π²) = ${sg(L)} m.`}}],
['physical pendulum','Hoop on a nail',()=>{const r=R(10,80),T=2*PI*sq(2*r/100/9.8);
  return{q:`A thin hoop of radius ${r} cm hangs on a nail through its rim and swings in its own plane. What is its period for small oscillations, in seconds? Use <i>g</i> = 9.8 m/s².`,a:K(T),ex:`About the rim, I = mr² + mr² = 2mr² (parallel axis) and d = r, so T = 2π√(2r/g) = 2π√(${2*r/100}/9.8) = ${sg(T)} s.`}}]]},

{id:'15.5',t:'Damped oscillations',
q:[
['damping','A 0.50 kg mass on a spring with <i>k</i> = 200 N/m has damping constant <i>b</i> = 2.0 kg/s. What is the angular frequency of its damped oscillation, in rad/s?',K(sq(200/.5-(2/(2*.5))**2),4),'ω = √(k/m − (b/2m)²) = √(400 − 4) ≈ 19.9 rad/s, just below the undamped 20 rad/s.'],
['damping,critical damping','For a 0.50 kg mass on a spring with <i>k</i> = 200 N/m, what damping constant <i>b</i>, in kg/s, makes the motion critically damped?',K(2*sq(.5*200)),'Critical damping is b = 2√(mk) = 2√100 = 20 kg/s, where the damped ω reaches zero.'],
['damping','The amplitude of a lightly damped oscillator falls as <i>e</i><sup>−<i>bt</i>/2<i>m</i></sup> and halves in 10 s. Find <i>b</i>/(2<i>m</i>), in s<sup>−1</sup>.',K(Math.log(2)/10),'e<sup>−10β</sup> = 1/2 gives β = ln 2/10 ≈ 0.0693 s<sup>−1</sup>.']],
g:[
['damping','Amplitude after a while',()=>{const A=R(5,20),b=R(1,9)/10,m=R(1,5),t=R(2,20),x=A*Math.exp(-b*t/(2*m));
  return{q:`A ${m} kg oscillator with damping constant ${b} kg/s starts with amplitude ${A} cm. What is its amplitude, in cm, after ${t} s?`,a:K(x),ex:`A(t) = A₀e<sup>−bt/2m</sup> = ${A} × e<sup>−${sg(b*t/(2*m),4)}</sup> = ${sg(x)} cm.`}}],
['critical damping,damping','Critical damping constant',()=>{const m=R(1,20)/10,k=R(10,200),b=2*sq(m*k);
  return{q:`What damping constant, in kg/s, makes a ${m} kg mass on a spring with <i>k</i> = ${k} N/m critically damped?`,a:K(b),ex:`b = 2√(mk) = 2√(${m} × ${k}) = ${sg(b)} kg/s.`}}],
['damping','Damped angular frequency',()=>{const m=R(2,10)/10,k=R(20,200),b=+(R(1,9)/10*2*sq(m*k)).toFixed(2),w=sq(k/m-(b/(2*m))**2);
  return{q:`A ${m} kg mass on a spring with <i>k</i> = ${k} N/m has damping constant <i>b</i> = ${b} kg/s. What is the angular frequency of its oscillation, in rad/s?`,a:K(w),ex:`ω = √(k/m − (b/2m)²) = √(${sg(k/m,5)} − ${sg((b/(2*m))**2,5)}) = ${sg(w)} rad/s.`}}]]},

{id:'15.6',t:'Forced oscillations',
q:[
['resonance,pendulums','A child on a swing 2.5 m long is pushed in rhythm. At what driving frequency, in Hz, is the response largest? Use <i>g</i> = 9.8 m/s² and assume little damping.',K(sq(9.8/2.5)/(2*PI)),'With light damping, resonance is at the natural frequency f = (1/2π)√(g/L) = (1/2π)√3.92 ≈ 0.315 Hz.'],
['forced oscillations,resonance','A driven oscillator has <i>m</i> = 1.0 kg, <i>k</i> = 100 N/m and <i>b</i> = 2.0 kg/s, and is driven by a force of amplitude 5.0 N at 10 rad/s. What is its steady-state amplitude, in metres?',K(5/sq((100-100)**2+(2*10)**2)),'A = F₀/√((k − mω²)² + b²ω²). At ω = √(k/m) = 10 rad/s the first term vanishes, so A = 5.0/(2.0 × 10) = 0.25 m.'],
['forced oscillations','The same oscillator (<i>m</i> = 1.0 kg, <i>k</i> = 100 N/m, <i>b</i> = 2.0 kg/s, force amplitude 5.0 N) is now driven at 5.0 rad/s. What is its steady-state amplitude, in metres?',K(5/sq((100-25)**2+(2*5)**2)),'A = 5.0/√((100 − 25)² + (2.0 × 5.0)²) = 5.0/√5725 ≈ 0.0661 m, about a quarter of the resonant amplitude.']],
g:[
['forced oscillations','Amplitude of a driven oscillator',()=>{const m=R(1,5),k=R(2,20)*10,b=R(1,10)/2,F=R(1,10),w=R(1,15),A=100*F/sq((k-m*w*w)**2+(b*w)**2);
  return{q:`A ${m} kg mass on a spring with <i>k</i> = ${k} N/m and damping constant ${b} kg/s is driven by a force of amplitude ${F} N at ${w} rad/s. What is its steady-state amplitude, in cm?`,a:K(A),ex:`A = F₀/√((k − mω²)² + b²ω²) = ${F}/√(${M(k-m*w*w)}² + ${b*w}²) m = ${sg(A)} cm.`}}],
['quality factor,resonance','Quality factor',()=>{const m=R(1,5),k=R(20,500),b=R(1,20)/10,Q=sq(k/m)*m/b;
  return{q:`A ${m} kg mass on a spring with <i>k</i> = ${k} N/m has damping constant ${b} kg/s. What is its quality factor <i>Q</i> = ω₀<i>m</i>/<i>b</i>?`,a:K(Q),ex:`ω₀ = √(k/m) = ${sg(sq(k/m))} rad/s, so Q = ω₀m/b = ${sg(Q)}. A large Q means a sharp, tall resonance peak.`}}]]});
// ---- Volume 1, chapter 16: Waves ----
SECS.push(
{id:'16.1',t:'Traveling waves',
q:[
['wave kinematics','Wave crests pass an anchored boat every 3.0 s, and the crests are 12 m apart. How fast, in m/s, are the waves moving?',K(4),'In one period a crest moves one wavelength: v = λ/T = 12/3.0 = 4.0 m/s.'],
['wave kinematics,wavelength','Sound travels at 343 m/s in air. What is the wavelength, in metres, of a 440 Hz tone?',K(343/440),'λ = v/f = 343/440 ≈ 0.780 m.'],
['transverse waves','A transverse wave of amplitude 2.0 cm travels along a string. How far, in cm, does one point of the string move during one full period?',K(8),'Each point goes up and down, not along the string: from the middle to the top, down to the bottom and back, which is 4A = 8.0 cm. The wave itself moves one wavelength.']],
g:[
['wave kinematics,period and frequency','Wave speed',()=>{let f=R(2,20)*10,l=R(1,9)/2;return{q:`A wave has frequency ${f} Hz and wavelength ${l} m. Find its speed in m/s.`,a:f*l,ex:`v = fλ = ${f} × ${l} = ${f*l} m/s.`}}],
['wave kinematics','Speed from crest spacing',()=>{const L=R(2,40),T=R(2,12)/2,v=L/T;
  return{q:`Water-wave crests are ${L} m apart and pass a pier post every ${T} s. What is the wave speed, in m/s?`,a:K(v),ex:`v = λ/T = ${L}/${T} = ${sg(v)} m/s.`}}],
['wavelength,wave kinematics','Frequency from wavelength',()=>{const l=R(10,300),f=343/(l/100);
  return{q:`A sound wave in air (343 m/s) has wavelength ${l} cm. What is its frequency, in Hz?`,a:K(f),ex:`f = v/λ = 343/${l/100} = ${sg(f)} Hz.`}}]]},

{id:'16.2',t:'Mathematics of waves',
q:[
['wave functions,wave kinematics','A wave on a string is <i>y</i>(<i>x</i>, <i>t</i>) = (0.030 m) sin(2.0<i>x</i> − 6.0<i>t</i>), with <i>x</i> in metres and <i>t</i> in seconds. What is its speed, in m/s?',K(3),'For sin(kx − ωt), v = ω/k = 6.0/2.0 = 3.0 m/s.'],
['wave functions,wavelength','A wave on a string is <i>y</i>(<i>x</i>, <i>t</i>) = (0.020 m) sin(5.0<i>x</i> − 40<i>t</i>), with <i>x</i> in metres and <i>t</i> in seconds. What is its wavelength, in metres?',K(2*PI/5),'λ = 2π/k = 2π/5.0 ≈ 1.26 m.'],
['wave functions','A wave on a string is <i>y</i>(<i>x</i>, <i>t</i>) = (0.050 m) sin(4.0<i>x</i> + 12<i>t</i>). What is the maximum transverse speed of a point on the string, in m/s?',K(.6),'∂y/∂t = (0.050)(12) cos(4.0x + 12t), so the maximum is Aω = 0.60 m/s. That is not the wave speed (3.0 m/s).'],
['wave functions,wave kinematics','A wave is <i>y</i>(<i>x</i>, <i>t</i>) = (0.050 m) sin(4.0<i>x</i> + 12<i>t</i>), with <i>x</i> in metres and <i>t</i> in seconds. Give its velocity in m/s, with a sign: positive if it travels toward +<i>x</i>, negative toward −<i>x</i>.',K(-3),'kx + ωt is constant when x = −(ω/k)t + const, so the wave moves toward −x at ω/k = 3.0 m/s: −3.0 m/s.']],
g:[
['wave functions','Wave number',()=>{const l=R(2,40)/10,k=2*PI/l;
  return{q:`A sinusoidal wave has wavelength ${l} m. What is its wave number <i>k</i>, in rad/m?`,a:K(k),ex:`k = 2π/λ = 2π/${l} = ${sg(k)} rad/m.`}}],
['wave functions,wave kinematics','Speed from the wave function',()=>{const k=R(3,20)/2,w=R(2,80),v=w/k;
  return{q:`A wave is <i>y</i>(<i>x</i>, <i>t</i>) = <i>A</i> sin(${k}<i>x</i> − ${w}<i>t</i>), with <i>x</i> in metres and <i>t</i> in seconds. What is its speed, in m/s?`,a:K(v),ex:`v = ω/k = ${w}/${k} = ${sg(v)} m/s.`}}],
['wave functions','Transverse velocity at a point',()=>{const A=R(1,9),k=R(2,6),w=R(2,20),x=R(1,9)/10,t=R(1,9)/10,v=-A*w*cos(k*x-w*t);
  return{q:`A wave on a string is <i>y</i>(<i>x</i>, <i>t</i>) = (${A} cm) sin(${k}<i>x</i> − ${w}<i>t</i>), with <i>x</i> in metres and <i>t</i> in seconds. What is the transverse velocity, in cm/s, of the point at <i>x</i> = ${x} m at <i>t</i> = ${t} s?`,a:K(v),ex:`v<sub>y</sub> = ∂y/∂t = −${A*w} cos(${k}x − ${w}t) cm/s. At this point the phase is ${sg(k*x-w*t,4)} rad, so v<sub>y</sub> = ${sg(v)} cm/s.`}}]]},

{id:'16.3',t:'Wave speed on a stretched string',
q:[
['string wave speed','A string 2.0 m long with mass 8.0 g is under a tension of 50 N. What is the speed of waves on it, in m/s?',K(sq(50/(.008/2))),'μ = 0.0080 kg/2.0 m = 0.0040 kg/m, and v = √(F<sub>T</sub>/μ) = √12 500 ≈ 112 m/s.'],
['string wave speed,tension','By what factor must the tension in a string be multiplied to double the speed of waves on it?',K(4),'v ∝ √F<sub>T</sub>, so doubling v takes four times the tension.'],
['string wave speed','A steel wire of density 7800 kg/m³ and diameter 1.0 mm is under a tension of 100 N. What is the wave speed on it, in m/s?',K(sq(100/(7800*PI*.0005**2))),'μ = ρπr² = 7800 × π × (0.00050)² ≈ 6.13 × 10<sup>−3</sup> kg/m, so v = √(100/0.00613) ≈ 128 m/s.']],
g:[
['string wave speed','Speed on a string',()=>{const T=R(5,200),u=R(1,40)/2,v=sq(T/(u/1000));
  return{q:`A string has linear mass density ${u} g/m and tension ${T} N. What is the wave speed on it, in m/s?`,a:K(v),ex:`v = √(F<sub>T</sub>/μ) = √(${T}/${u/1000}) = ${sg(v)} m/s.`}}],
['tension,string wave speed','Tension for a wave speed',()=>{const m=R(2,30),L=R(5,30)/10,v=R(5,40)*10,T=m/1000/L*v*v;
  return{q:`A string of mass ${m} g and length ${L} m should carry waves at ${v} m/s. What tension, in newtons, is needed?`,a:K(T),ex:`μ = ${m/1000}/${L} kg/m and F<sub>T</sub> = μv² = ${sg(T)} N.`}}],
['string wave speed','Pulse travel time',()=>{const L=R(5,50)/10,m=R(2,40),T=R(10,300),t=L/sq(T/(m/1000/L))*1000;
  return{q:`A rope ${L} m long with mass ${m} g is under a tension of ${T} N. How long, in milliseconds, does a pulse take to travel its length?`,a:K(t),ex:`μ = ${sg(m/1000/L,4)} kg/m, v = √(${T}/μ) = ${sg(sq(T/(m/1000/L)),4)} m/s, and t = L/v = ${sg(t)} ms.`}}]]},

{id:'16.4',t:'Energy and power of a wave',
q:[
['wave power','A string with μ = 0.010 kg/m under a tension of 100 N carries a sinusoidal wave of amplitude 5.0 mm and frequency 60 Hz. What average power does the wave carry, in watts?',K(.5*.01*(2*PI*60)**2*.005**2*sq(100/.01)),'v = √(100/0.010) = 100 m/s and ω = 2π × 60 = 377 rad/s. P = ½μω²A²v = ½ × 0.010 × 377² × (0.0050)² × 100 ≈ 1.78 W.'],
['wave power','The amplitude of a wave on a string is doubled and its frequency is kept the same. By what factor does the power it carries change?',K(4),'P ∝ ω²A², so doubling A multiplies P by 4.'],
['wave power','A wave on a string has its frequency tripled and its amplitude halved, on the same string at the same tension. By what factor does its power change?',K(9/4),'P ∝ ω²A²: 3² × (1/2)² = 9/4 = 2.25.'],
['wave intensity','The intensity of waves 2.0 m from a small source that sends energy equally in all directions is 8.0 W/m². What is the intensity at 4.0 m, in W/m²?',K(2),'The power spreads over 4πr², so I ∝ 1/r². Twice as far gives a quarter: 2.0 W/m².']],
g:[
['wave power','Power carried by a string wave',()=>{const u=R(2,20),T=R(20,200),A=R(1,10),f=R(10,120),P=.5*u/1000*(2*PI*f)**2*(A/1000)**2*sq(T/(u/1000));
  return{q:`A string with linear density ${u} g/m under ${T} N of tension carries a sinusoidal wave of amplitude ${A} mm and frequency ${f} Hz. What average power does it carry, in watts?`,a:K(P),ex:`v = √(F<sub>T</sub>/μ) = ${sg(sq(T/(u/1000)),4)} m/s and ω = 2πf = ${sg(2*PI*f,4)} rad/s. P = ½μω²A²v = ${sg(P)} W.`}}],
['wave intensity','Intensity of a point source',()=>{const P=R(1,100),r=R(2,30)/2,I=P/(4*PI*r*r);
  return{q:`A source radiates ${P} W of wave power equally in all directions. What is the intensity, in W/m², at ${r} m from it?`,a:K(I),ex:`I = P/(4πr²) = ${P}/(4π × ${r}²) = ${sg(I)} W/m².`}}]]},

{id:'16.5',t:'Interference of waves',
q:[
['superposition,interference','Two identical sinusoidal waves of amplitude 3.0 cm travel the same way along a string, with a phase difference of π/2. What is the amplitude of the resulting wave, in cm?',K(6*cos(PI/4)),'y₁ + y₂ = 2A cos(φ/2) sin(kx − ωt + φ/2), so the amplitude is 2 × 3.0 × cos(π/4) ≈ 4.24 cm.'],
['interference','Two waves of equal amplitude <i>A</i> combine into a wave of amplitude <i>A</i>. What is their phase difference, in radians, between 0 and π?',K(2*PI/3),'2A cos(φ/2) = A gives cos(φ/2) = 1/2, so φ/2 = π/3 and φ = 2π/3 ≈ 2.09 rad.'],
['interference,superposition','The waves <i>y</i>₁ = (2.0 cm) sin(<i>kx</i> − ω<i>t</i>) and <i>y</i>₂ = (2.0 cm) sin(<i>kx</i> − ω<i>t</i> + π) travel together on a string. What is the amplitude of their sum, in cm?',K(0),'They are exactly out of phase, so they cancel everywhere: complete destructive interference.']],
g:[
['interference,superposition','Resultant amplitude',()=>{const A=R(1,10),p=R(1,17)*10,Ar=2*A*Math.abs(cos(rad(p)/2));
  return{q:`Two sinusoidal waves, each of amplitude ${A} mm and the same frequency, travel the same way along a string with a phase difference of ${p}°. What is the amplitude of their sum, in mm?`,a:K(Ar),ex:`A<sub>R</sub> = 2A cos(φ/2) = ${2*A} cos(${p/2}°) = ${sg(Ar)} mm.`}}],
['interference','Phase difference for a given amplitude',()=>{const A=R(2,10),Ar=R(1,2*A-1),p=2*acosd(Ar/(2*A));
  return{q:`Two waves, each of amplitude ${A} mm, combine into a wave of amplitude ${Ar} mm. What is their phase difference, in degrees, between 0° and 180°?`,a:K(p),ex:`2A cos(φ/2) = A<sub>R</sub> gives cos(φ/2) = ${Ar}/${2*A}, so φ = 2 arccos(${sg(Ar/(2*A),4)}) = ${sg(p)}°.`}}]]},

{id:'16.6',t:'Standing waves and resonance',
q:[
['standing waves,harmonics','A guitar string 0.65 m long, fixed at both ends, carries waves at 286 m/s. What is its fundamental frequency, in Hz?',K(286/1.3),'The fundamental fits half a wavelength: λ = 2L = 1.30 m, so f = v/λ = 220 Hz.'],
['harmonics','The third harmonic of a string fixed at both ends is 450 Hz. What is its fundamental frequency, in Hz?',K(150),'The harmonics of such a string are whole multiples of the fundamental: f₃ = 3f₁, so f₁ = 150 Hz.'],
['standing waves','A standing wave has wavelength 0.80 m. How far apart, in metres, are adjacent nodes?',K(.4),'Nodes are half a wavelength apart: 0.40 m.']],
g:[
['harmonics,string wave speed','A harmonic of a string',()=>{const L=R(3,15)/10,T=R(20,200),u=R(1,20),n=R(1,5),f=n/(2*L)*sq(T/(u/1000));
  return{q:`A string ${L} m long, fixed at both ends, has linear density ${u} g/m and tension ${T} N. What is the frequency of its harmonic number ${n}, in Hz?`,a:K(f),ex:`v = √(F<sub>T</sub>/μ) = ${sg(sq(T/(u/1000)),4)} m/s and f<sub>n</sub> = nv/(2L) = ${n} × ${sg(sq(T/(u/1000)),4)}/${2*L} = ${sg(f)} Hz.`}}],
['tension,standing waves','Tension to tune a string',()=>{const L=R(3,10)/10,u=R(1,10),f=R(10,50)*10,T=u/1000*(2*L*f)**2;
  return{q:`A string ${L} m long with linear density ${u} g/m is fixed at both ends. What tension, in newtons, gives it a fundamental of ${f} Hz?`,a:K(T),ex:`The fundamental needs v = 2Lf = ${2*L*f} m/s, so F<sub>T</sub> = μv² = ${u/1000} × ${2*L*f}² = ${sg(T)} N.`}}],
['standing waves,harmonics','Wave speed from two resonances',()=>{const L=R(4,20)/10,f1=R(4,30)*5,n=R(2,6),v=2*L*f1;
  return{q:`A string ${L} m long, fixed at both ends, resonates at ${n*f1} Hz and ${(n+1)*f1} Hz and at no frequency in between. What is the speed of waves on it, in m/s?`,a:K(v),ex:`Neighbouring harmonics differ by the fundamental, f₁ = ${f1} Hz. Then v = 2Lf₁ = ${sg(v)} m/s.`}}]]});
// ---- Volume 1, chapter 17: Sound ----
SECS.push(
{id:'17.1',t:'Sound waves',
q:[
['sound waves,wavelength','People hear roughly from 20 Hz to 20 000 Hz. With sound at 343 m/s, what is the longest audible wavelength, in metres?',K(343/20),'The longest wavelength goes with the lowest frequency: λ = 343/20 ≈ 17.2 m.'],
['sound waves,wavelength','Medical ultrasound at 2.0 MHz travels through soft tissue at 1540 m/s. What is its wavelength, in mm?',K(1540/2e6*1000),'λ = v/f = 1540/(2.0 × 10<sup>6</sup>) m = 0.77 mm, small enough to show fine detail.'],
['sound waves,pressure waves','In a sound wave the air displacement is <i>s</i> = <i>s</i><sub>max</sub> cos(<i>kx</i> − ω<i>t</i>). What is the pressure variation, in Pa, at a point where the displacement is at its maximum at that moment?',K(0),'The pressure variation is ΔP = ΔP<sub>max</sub> sin(kx − ωt), a quarter cycle out of step with the displacement. Where s is at its peak the air on both sides is displaced equally, so it is neither squeezed nor spread: ΔP = 0.']],
g:[
['sound waves,wavelength','Wavelength of a tone',()=>{const f=R(3,80)*25,l=343/f*100;
  return{q:`What is the wavelength, in cm, of a ${f} Hz tone in air, where sound travels at 343 m/s?`,a:K(l),ex:`λ = v/f = 343/${f} m = ${sg(l)} cm.`}}],
['sound waves','Distance from an echo',()=>{const t=R(2,40)/10,d=343*t/2;
  return{q:`You clap and hear the echo from a cliff ${t} s later. Sound travels at 343 m/s. How far away, in metres, is the cliff?`,a:K(d),ex:`The sound goes there and back: 2d = vt, so d = 343 × ${t}/2 = ${sg(d)} m.`}}],
['sound waves,wavelength','Wavelength in water',()=>{const f=R(2,40)*50,l=1480/f;
  return{q:`A ${f} Hz sound wave travels through water at 1480 m/s. What is its wavelength, in metres?`,a:K(l),ex:`λ = v/f = 1480/${f} = ${sg(l)} m, over four times its wavelength in air at the same frequency.`}}]]},

{id:'17.2',t:'Speed of sound',
q:[
['speed of sound,temperature','Using <i>v</i> = (331 m/s)√(<i>T</i>/273 K), what is the speed of sound in air at 35 °C, in m/s?',K(331*sq(308/273)),'T = 35 + 273 = 308 K, so v = 331 × √(308/273) ≈ 352 m/s.'],
['speed of sound','Water has bulk modulus 2.2 × 10<sup>9</sup> Pa and density 1000 kg/m³. What is the speed of sound in water, in m/s?',K(sq(2.2e9/1000)),'v = √(B/ρ) = √(2.2 × 10<sup>6</sup>) ≈ 1480 m/s.'],
['speed of sound,temperature','For an ideal gas, <i>v</i> = √(γ<i>RT</i>/<i>M</i>). What is the speed of sound, in m/s, in helium at 300 K? Use γ = 5/3, <i>R</i> = 8.31 J/(mol·K) and <i>M</i> = 0.0040 kg/mol.',K(sq(5/3*8.31*300/.004)),'v = √((5/3)(8.31)(300)/0.0040) ≈ 1020 m/s, about three times the speed in air, because helium atoms are so light.']],
g:[
['speed of sound,temperature','Speed at a temperature',()=>{const T=R(-30,45),v=331*sq((T+273)/273);
  return{q:`Using <i>v</i> = (331 m/s)√(<i>T</i>/273 K), what is the speed of sound in air at ${M(T)} °C, in m/s?`,a:K(v,4),ex:`T = ${T} + 273 = ${T+273} K, so v = 331√(${T+273}/273) = ${sg(v,4)} m/s.`}}],
['speed of sound','Distance to lightning',()=>{const T=R(0,35),t=R(10,150)/10,d=331*sq((T+273)/273)*t/1000;
  return{q:`On a ${T} °C day you hear thunder ${t} s after the lightning flash. Using <i>v</i> = (331 m/s)√(<i>T</i>/273 K) for sound (and treating the light as instant), how far away was the strike, in km?`,a:K(d),ex:`v = 331√(${T+273}/273) = ${sg(d*1000/t,4)} m/s, so d = vt = ${sg(d)} km.`}}],
['speed of sound','Speed from bulk modulus',()=>{const B=R(5,300)/10,r=R(5,20)*100,v=sq(B*1e9/r);
  return{q:`A liquid has bulk modulus ${B} × 10<sup>9</sup> Pa and density ${r} kg/m³. What is the speed of sound in it, in m/s?`,a:K(v),ex:`v = √(B/ρ) = √(${B} × 10<sup>9</sup>/${r}) = ${sg(v)} m/s.`}}]]},

{id:'17.3',t:'Sound intensity',
q:[
['decibels,sound intensity','A sound has intensity 1.0 × 10<sup>−5</sup> W/m². What is its level in decibels? Take <i>I</i>₀ = 10<sup>−12</sup> W/m².',K(70),'β = 10 log₁₀(I/I₀) = 10 log₁₀(10<sup>7</sup>) = 70 dB.'],
['decibels','By how many decibels does the sound level rise when the intensity is multiplied by 50?',K(10*lg(50)),'Δβ = 10 log₁₀ 50 ≈ 17.0 dB.'],
['decibels,sound intensity','A small source emits 0.20 W of sound equally in all directions. What is the sound level, in dB, 10 m away? Take <i>I</i>₀ = 10<sup>−12</sup> W/m².',K(10*lg(.2/(4*PI*100)/1e-12)),'I = 0.20/(4π × 10²) ≈ 1.59 × 10<sup>−4</sup> W/m², so β = 10 log₁₀(1.59 × 10<sup>8</sup>) ≈ 82.0 dB.'],
['sound intensity,pressure waves','The intensity of a sound wave is <i>I</i> = Δ<i>p</i><sub>max</sub>²/(2ρ<i>v</i>). For a pressure amplitude of 0.10 Pa in air with ρ = 1.2 kg/m³ and <i>v</i> = 343 m/s, what is the intensity, in μW/m²?',K(.01/(2*1.2*343)*1e6),'I = 0.10²/(2 × 1.2 × 343) ≈ 1.21 × 10<sup>−5</sup> W/m² = 12.1 μW/m².']],
g:[
['decibels,sound intensity','Decibels from intensity',()=>{const m=R(11,99)/10,e=R(3,9),b=10*lg(m*10**-e/1e-12);
  return{q:`What is the sound level, in dB, of a sound of intensity ${m} × 10<sup>−${e}</sup> W/m²? Take <i>I</i>₀ = 10<sup>−12</sup> W/m².`,a:K(b),ex:`β = 10 log₁₀(${m} × 10<sup>${12-e}</sup>) = ${sg(b)} dB.`}}],
['decibels','Intensity ratio from levels',()=>{const b1=R(30,70),b2=b1+R(1,30),r=10**((b2-b1)/10);
  return{q:`One sound is ${b1} dB and another is ${b2} dB. How many times more intense is the louder one?`,a:K(r),ex:`I₂/I₁ = 10<sup>(β₂ − β₁)/10</sup> = 10<sup>${(b2-b1)/10}</sup> = ${sg(r)}.`}}],
['decibels,sound intensity','Level farther away',()=>{const b=R(60,110),r1=R(1,10),r2=r1*R(2,10)+R(0,5),b2=b-20*lg(r2/r1);
  return{q:`A point source gives a sound level of ${b} dB at ${r1} m. Ignoring absorption, what is the level, in dB, at ${r2} m?`,a:K(b2),ex:`I ∝ 1/r², so the level drops by 10 log₁₀((r₂/r₁)²) = 20 log₁₀(${r2}/${r1}) = ${sg(20*lg(r2/r1))} dB, to ${sg(b2)} dB.`}}]]},

{id:'17.4',t:'Normal modes of a standing sound wave',
q:[
['pipe resonance','A pipe open at both ends is 0.50 m long. What is its fundamental frequency, in Hz, with sound at 343 m/s?',K(343),'An open pipe has antinodes at both ends, so λ₁ = 2L = 1.00 m and f₁ = 343 Hz.'],
['pipe resonance','A pipe closed at one end is 0.50 m long. What is its fundamental frequency, in Hz, with sound at 343 m/s?',K(171.5),'The closed end is a node and the open end an antinode, so λ₁ = 4L = 2.00 m and f₁ = 171.5 Hz.'],
['pipe resonance,harmonics','A pipe closed at one end has fundamental 100 Hz. What is the next frequency, in Hz, at which it resonates?',K(300),'A pipe closed at one end has only odd harmonics: 100, 300, 500 Hz, ….']],
g:[
['pipe resonance,harmonics','Harmonic of an open pipe',()=>{const L=R(20,200),n=R(1,5),f=n*343/(2*L/100);
  return{q:`A pipe ${L} cm long is open at both ends. What is the frequency of its harmonic number ${n}, in Hz? Sound travels at 343 m/s.`,a:K(f),ex:`f<sub>n</sub> = nv/(2L) = ${n} × 343/${2*L/100} = ${sg(f)} Hz.`}}],
['pipe resonance,harmonics','Harmonic of a closed pipe',()=>{const L=R(20,200),n=pk([1,3,5,7]),f=n*343/(4*L/100);
  return{q:`A pipe ${L} cm long is closed at one end. What is the frequency of its harmonic number ${n}, in Hz? Sound travels at 343 m/s.`,a:K(f),ex:`Only odd harmonics occur, f<sub>n</sub> = nv/(4L) = ${n} × 343/${4*L/100} = ${sg(f)} Hz.`}}],
['pipe resonance','Resonance tube',()=>{const f=pk([256,288,320,341,384,426,440,480,512]),L=343/(4*f)*100;
  return{q:`A ${f} Hz tuning fork is held over a tube of air closed at the bottom by water. What is the shortest air column, in cm, that resonates? Sound travels at 343 m/s.`,a:K(L),ex:`The shortest column holds a quarter wavelength: L = v/(4f) = 343/${4*f} m = ${sg(L)} cm.`}}]]},

{id:'17.5',t:'Sources of musical sound',
q:[
['musical instruments,pipe resonance','A flute behaves like a pipe open at both ends. How long, in cm, must it be for its fundamental to be 262 Hz? Sound travels at 343 m/s.',K(343/(2*262)*100),'f₁ = v/(2L), so L = 343/(2 × 262) m ≈ 65.5 cm.'],
['musical instruments,pipe resonance','A clarinet behaves like a pipe closed at one end. If its air column is 0.60 m long, what is its lowest note, in Hz? Sound travels at 343 m/s.',K(343/2.4),'f₁ = v/(4L) = 343/2.40 ≈ 143 Hz.'],
['harmonics,musical instruments','A pipe resonates at 150 Hz, 250 Hz and 350 Hz, and at no frequencies in between. What is its fundamental frequency, in Hz?',K(50),'Neighbours differ by 100 Hz, but 150, 250, 350 are 3, 5, 7 times 50 Hz: odd harmonics only, so it is closed at one end with f₁ = 50 Hz.']],
g:[
['harmonics,musical instruments','Fundamental from two resonances',()=>{const c=R(0,1),f1=R(4,40)*5,n=c?pk([3,5,7]):R(2,6),a=n*f1,b=(c?n+2:n+1)*f1;
  return{q:`A pipe ${c?'closed at one end':'open at both ends'} resonates at ${a} Hz and ${b} Hz, and at no frequency in between. What is its fundamental frequency, in Hz?`,a:K(f1),ex:c?`A pipe closed at one end has odd harmonics only, which differ by 2f₁: f₁ = (${b} − ${a})/2 = ${f1} Hz.`:`An open pipe has every harmonic, which differ by f₁: f₁ = ${b} − ${a} = ${f1} Hz.`}}],
['harmonics,pipe resonance','Overtone of a pipe',()=>{const c=R(0,1),k=R(1,3),L=R(30,150),h=c?2*k+1:k+1,f=h*343/((c?4:2)*L/100);
  return{q:`A pipe ${L} cm long is ${c?'closed at one end':'open at both ends'}. What is the frequency of its ${['first','second','third'][k-1]} overtone, in Hz? Sound travels at 343 m/s.`,a:K(f),ex:`The overtones are the resonances above the fundamental. ${c?'With odd harmonics only':'With every harmonic'}, the ${['first','second','third'][k-1]} overtone is harmonic ${h}: f = ${h} × 343/${(c?4:2)*L/100} = ${sg(f)} Hz.`}}]]},

{id:'17.6',t:'Beats',
q:[
['beats','Tuning forks of 440 Hz and 444 Hz sound together. What is the beat frequency, in Hz?',K(4),'f<sub>beat</sub> = |f₁ − f₂| = 4 Hz.'],
['beats','A piano string sounded with a 440 Hz fork gives 3 beats per second. Tightening the string slightly (which raises its pitch) reduces the beats to 2 per second. What was the string\'s original frequency, in Hz?',K(437),'It was 437 or 443 Hz. Raising the pitch brought it closer to 440, so it was below: 437 Hz.'],
['beats,superposition','Tones of 256 Hz and 260 Hz sound together. The sum is heard as one tone whose loudness wavers. What is the frequency of that tone, in Hz?',K(258),'cos a + cos b = 2 cos((a − b)/2) cos((a + b)/2): the tone is at the average, 258 Hz, inside an envelope that gives 4 beats per second.']],
g:[
['beats','Beat frequency',()=>{const f=R(200,600),d=R(1,9)*(R(0,1)?1:-1);
  return{q:`Two tones of ${f} Hz and ${f+d} Hz sound together. What is the beat frequency, in Hz?`,a:K(Math.abs(d)),ex:`f<sub>beat</sub> = |${f} − ${f+d}| = ${Math.abs(d)} Hz.`}}],
['beats,string wave speed','Beats after retuning a string',()=>{const f=R(20,60)*10,T=R(50,100),T2=T+R(1,9)*(R(0,1)?1:-1),b=f*Math.abs(sq(T2/T)-1);
  return{q:`Two identical strings both sound ${f} Hz at a tension of ${T} N. One is retuned to a tension of ${T2} N. What beat frequency, in Hz, do they now give?`,a:K(b),ex:`f ∝ √F<sub>T</sub>, so the retuned string sounds ${f}√(${T2}/${T}) = ${sg(f*sq(T2/T),5)} Hz, and the beat frequency is ${sg(b)} Hz.`}}],
['beats','Time between loudness peaks',()=>{const f=R(300,500),d=R(1,20)/2,t=1/d;
  return{q:`Tones of ${f} Hz and ${f+d} Hz sound together. How long, in seconds, is it from one loudness peak to the next?`,a:K(t),ex:`The beat frequency is ${d} Hz, so the peaks come every 1/${d} = ${sg(t)} s.`}}]]},

{id:'17.7',t:'The Doppler effect',
q:[
['doppler effect','An ambulance siren of 800 Hz approaches you at 30 m/s. What frequency do you hear, in Hz? Sound travels at 343 m/s.',K(800*343/313),'f<sub>o</sub> = f<sub>s</sub> v/(v − v<sub>s</sub>) = 800 × 343/313 ≈ 877 Hz.'],
['doppler effect','The same 800 Hz siren moves away from you at 30 m/s. What frequency do you hear, in Hz? Sound travels at 343 m/s.',K(800*343/373),'f<sub>o</sub> = f<sub>s</sub> v/(v + v<sub>s</sub>) = 800 × 343/373 ≈ 736 Hz.'],
['doppler effect','You drive at 25 m/s toward a parked car sounding a 500 Hz horn. What frequency do you hear, in Hz? Sound travels at 343 m/s.',K(500*368/343),'A moving observer meets more crests per second: f<sub>o</sub> = f<sub>s</sub>(v + v<sub>o</sub>)/v = 500 × 368/343 ≈ 536 Hz.']],
g:[
['doppler effect','Moving source',()=>{const f=R(20,100)*10,v=R(5,60),ap=R(0,1),o=f*343/(343+(ap?-v:v));
  return{q:`A source of ${f} Hz moves ${ap?'toward':'away from'} a still listener at ${v} m/s. What frequency does the listener hear, in Hz? Sound travels at 343 m/s.`,a:K(o,4),ex:`f<sub>o</sub> = f<sub>s</sub> v/(v ${ap?'−':'+'} v<sub>s</sub>) = ${f} × 343/${343+(ap?-v:v)} = ${sg(o,4)} Hz.`}}],
['doppler effect','Moving listener',()=>{const f=R(20,100)*10,v=R(5,60),ap=R(0,1),o=f*(343+(ap?v:-v))/343;
  return{q:`A listener moves ${ap?'toward':'away from'} a still ${f} Hz source at ${v} m/s. What frequency does the listener hear, in Hz? Sound travels at 343 m/s.`,a:K(o,4),ex:`f<sub>o</sub> = f<sub>s</sub>(v ${ap?'+':'−'} v<sub>o</sub>)/v = ${f} × ${343+(ap?v:-v)}/343 = ${sg(o,4)} Hz.`}}],
['doppler effect,speed of sound','Speed from the change in pitch',()=>{const f=R(30,90)*10,vs=R(10,50),fa=+(f*343/(343-vs)).toFixed(1),fr=+(f*343/(343+vs)).toFixed(1),u=343*(fa-fr)/(fa+fr);
  return{q:`A train's horn sounds ${fa} Hz as it approaches you and ${fr} Hz after it passes. Sound travels at 343 m/s. How fast is the train moving, in m/s?`,a:K(u),ex:`f<sub>a</sub>/f<sub>r</sub> = (v + v<sub>s</sub>)/(v − v<sub>s</sub>), so v<sub>s</sub> = v(f<sub>a</sub> − f<sub>r</sub>)/(f<sub>a</sub> + f<sub>r</sub>) = 343 × ${sg(fa-fr,4)}/${sg(fa+fr,5)} = ${sg(u)} m/s. The horn's own frequency cancels.`}}]]},

{id:'17.8',t:'Shock waves',
q:[
['shock waves','A jet flies at Mach 2.0. What is the half-angle of its shock cone, in degrees?',K(30),'sin θ = v/v<sub>s</sub> = 1/2.0, so θ = 30°.'],
['shock waves','A plane flying at Mach 1.5 at an altitude of 5000 m passes directly overhead. How many seconds later do you hear its sonic boom? Take sound at 343 m/s everywhere.',K(5000/tan(Math.asin(1/1.5))/(1.5*343)),'sin θ = 1/1.5 gives θ = 41.8°. The cone reaches you when the plane is a horizontal distance h/tan θ = 5590 m past, which takes 5590/(1.5 × 343) ≈ 10.9 s.'],
['shock waves','The shock cone of a bullet has a half-angle of 40°. What is the bullet\'s Mach number?',K(1/sin(rad(40))),'sin θ = 1/Mach, so Mach = 1/sin 40° ≈ 1.56.']],
g:[
['shock waves','Mach cone angle',()=>{const m=R(11,40)/10,t=asind(1/m);
  return{q:`An aircraft flies at Mach ${m}. What is the half-angle of its shock cone, in degrees?`,a:K(t),ex:`sin θ = 1/${m}, so θ = ${sg(t)}°.`}}],
['shock waves,speed of sound','Speed from the cone angle',()=>{const t=R(15,70),v=343/sin(rad(t));
  return{q:`A projectile's shock cone has a half-angle of ${t}°. Sound travels at 343 m/s. How fast is the projectile, in m/s?`,a:K(v),ex:`sin θ = v/v<sub>s</sub>, so v<sub>s</sub> = 343/sin ${t}° = ${sg(v)} m/s.`}}],
['shock waves','Delay of a sonic boom',()=>{const h=R(2,15)*1000,m=R(11,30)/10,t=h/tan(Math.asin(1/m))/(m*343);
  return{q:`A plane at Mach ${m} passes directly overhead at an altitude of ${h} m. How many seconds later do you hear the boom? Take sound at 343 m/s everywhere.`,a:K(t),ex:`θ = arcsin(1/${m}) = ${sg(asind(1/m))}°. The boom arrives when the plane is h/tan θ = ${sg(h/tan(Math.asin(1/m)),4)} m past, after ${sg(t)} s.`}}]]});
// ---- Volume 3, chapter 1: The nature of light ----
SECS.push(
{id:'L1.1',t:'The propagation of light',
q:[
['speed of light','The Sun is 1.50 × 10<sup>11</sup> m from Earth. How many minutes does its light take to reach us? Use <i>c</i> = 3.00 × 10<sup>8</sup> m/s.',K(1.5e11/3e8/60),'t = d/c = 500 s ≈ 8.33 min.'],
['index of refraction,speed of light','Diamond has index of refraction 2.42. What is the speed of light in diamond, in units of 10<sup>8</sup> m/s? Use <i>c</i> = 3.00 × 10<sup>8</sup> m/s.',K(3/2.42),'v = c/n = 3.00/2.42 ≈ 1.24 × 10<sup>8</sup> m/s.'],
['speed of light,index of refraction','How long, in nanoseconds, does light take to cross 1.00 m of glass with <i>n</i> = 1.50? Use <i>c</i> = 3.00 × 10<sup>8</sup> m/s.',K(5),'v = c/n = 2.00 × 10<sup>8</sup> m/s, so t = 1.00/(2.00 × 10<sup>8</sup>) s = 5.00 ns.']],
g:[
['index of refraction,speed of light','Speed in a medium',()=>{const n=R(101,250)/100,v=3/n;
  return{q:`A transparent material has index of refraction ${n}. What is the speed of light in it, in units of 10<sup>8</sup> m/s? Use <i>c</i> = 3.00 × 10<sup>8</sup> m/s.`,a:K(v),ex:`v = c/n = 3.00/${n} = ${sg(v)} × 10<sup>8</sup> m/s.`}}],
['index of refraction','Index from a speed',()=>{const v=R(120,290)/100,n=3/v;
  return{q:`Light travels at ${v} × 10<sup>8</sup> m/s in a certain plastic. What is the plastic's index of refraction? Use <i>c</i> = 3.00 × 10<sup>8</sup> m/s.`,a:K(n),ex:`n = c/v = 3.00/${v} = ${sg(n)}.`}}],
['speed of light,index of refraction','Delay in a slab',()=>{const L=R(5,200),n=R(130,180)/100,t=(n-1)*L/100/3e8*1e9;
  return{q:`Two light pulses start together. One crosses ${L} cm of glass with <i>n</i> = ${n}, the other the same distance of vacuum. How much later, in nanoseconds, does the first arrive? Use <i>c</i> = 3.00 × 10<sup>8</sup> m/s.`,a:K(t),ex:`The times are nL/c and L/c, so the delay is (n − 1)L/c = ${sg(n-1)} × ${L/100}/(3.00 × 10<sup>8</sup>) s = ${sg(t)} ns.`}}]]},

{id:'L1.2',t:'The law of reflection',
q:[
['reflection','A ray strikes a mirror with an angle of incidence of 35°. What is the angle, in degrees, between the incident and reflected rays?',K(70),'Both rays make 35° with the normal, on opposite sides, so they are 70° apart.'],
['reflection,plane mirrors','Two plane mirrors meet at 90°. A ray in the plane perpendicular to both reflects off each in turn. Through what angle, in degrees, has its direction turned?',K(180),'Each reflection reverses one component of the direction. Reversing both components sends the ray straight back, a turn of 180°, whatever the angle of incidence: a corner reflector.'],
['reflection','A mirror turns through 10° while the incident ray stays fixed. Through how many degrees does the reflected ray turn?',K(20),'The normal turns 10°, so the angle of incidence changes by 10° and the angle between the rays by 2 × 10° = 20°.']],
g:[
['reflection','Angle from the mirror surface',()=>{const a=R(5,85),r=90-a;
  return{q:`A ray makes an angle of ${a}° with the surface of a flat mirror. What is the angle of reflection, measured from the normal, in degrees?`,a:K(r),ex:`Angles are measured from the normal: θ<sub>i</sub> = 90° − ${a}° = ${r}°, and θ<sub>r</sub> = θ<sub>i</sub>.`}}],
['reflection,plane mirrors','Deviation by two mirrors',()=>{const p=R(4,17)*5,dv=2*p;
  return{q:`Two plane mirrors meet at an angle of ${p}°. A ray in the plane perpendicular to both reflects once off each. What is the angle, in degrees (between 0° and 180°), between the direction of the incoming ray and the direction of the outgoing ray?`,a:K(dv),ex:`Two reflections in mirrors at angle α rotate any direction by 2α, whatever the angle of incidence. Here 2 × ${p}° = ${dv}°. (At 90° the ray comes straight back.)`}}]]},

{id:'L1.3',t:'Refraction',
q:[
['refraction,frequency','Red light of frequency 4.6 × 10<sup>14</sup> Hz in air enters glass with <i>n</i> = 1.5. What is its frequency in the glass, in units of 10<sup>14</sup> Hz?',K(4.6),'The frequency does not change: crests arrive at the surface and leave it at the same rate. The speed and the wavelength both fall by the factor n.','wav-1eoq8wg'],
['snell\'s law,refraction','Light passes from air into water (<i>n</i> = 1.33) at an angle of incidence of 40°. What is the angle of refraction, in degrees?',K(asind(sin(rad(40))/1.33)),'sin θ₂ = sin 40°/1.33 = 0.483, so θ₂ ≈ 28.9°: bent toward the normal.'],
['refraction,wavelength','Light of wavelength 600 nm in vacuum enters glass with <i>n</i> = 1.50. What is its wavelength in the glass, in nm?',K(400),'λ<sub>n</sub> = λ/n = 600/1.50 = 400 nm.']],
g:[
['snell\'s law,refraction','Angle of refraction',()=>{const a=[[1,'air'],[1.33,'water'],[1.5,'glass']],i=R(0,1),n1=a[i][0],n2=pk([1.33,1.5,1.52,1.65,2.42].filter(x=>x>n1)),t=R(10,80),r=asind(n1*sin(rad(t))/n2);
  return{q:`Light goes from ${a[i][1]} (<i>n</i> = ${n1}) into a material with <i>n</i> = ${n2}, at an angle of incidence of ${t}°. What is the angle of refraction, in degrees?`,a:K(r),ex:`n₁ sin θ₁ = n₂ sin θ₂: sin θ₂ = ${n1} × sin ${t}°/${n2} = ${sg(n1*sin(rad(t))/n2,4)}, so θ₂ = ${sg(r)}°.`}}],
['snell\'s law,index of refraction','Index from two angles',()=>{const n=R(120,200)/100,t=R(20,70),r=+asind(sin(rad(t))/n).toFixed(1),nn=sin(rad(t))/sin(rad(r));
  return{q:`A ray in air strikes a transparent block at ${t}° to the normal and is refracted to ${r}°. What is the block's index of refraction?`,a:K(nn),ex:`n = sin θ₁/sin θ₂ = sin ${t}°/sin ${r}° = ${sg(nn)}.`}}],
['refraction,wavelength','Wavelength in a medium',()=>{const l=R(40,70)*10,n=R(130,170)/100,w=l/n;
  return{q:`Light of vacuum wavelength ${l} nm travels in a medium with <i>n</i> = ${n}. What is its wavelength there, in nm?`,a:K(w),ex:`The frequency stays, the speed falls by n, so λ<sub>n</sub> = λ/n = ${l}/${n} = ${sg(w)} nm.`}}]]},

{id:'L1.4',t:'Total internal reflection',
q:[
['total internal reflection','What is the critical angle, in degrees, for light going from diamond (<i>n</i> = 2.42) into air?',K(asind(1/2.42)),'sin θ<sub>c</sub> = n₂/n₁ = 1/2.42, so θ<sub>c</sub> ≈ 24.4°. Such a small critical angle traps light inside a cut diamond, which is why it sparkles.'],
['total internal reflection,optical fibers','An optical fibre has a core with <i>n</i> = 1.50 and cladding with <i>n</i> = 1.40. What is the critical angle at the core–cladding boundary, in degrees?',K(asind(1.4/1.5)),'sin θ<sub>c</sub> = 1.40/1.50, so θ<sub>c</sub> ≈ 69.0°.'],
['optical fibers,snell\'s law','For that fibre (core 1.50, cladding 1.40), what is the largest angle from the axis, in degrees, at which light from air can enter the end and still be totally reflected inside?',K(asind(sq(1.5**2-1.4**2))),'Inside, the ray must meet the wall at ≥ θ<sub>c</sub>, so it makes at most 90° − θ<sub>c</sub> with the axis, and sin θ<sub>air</sub> = 1.50 cos θ<sub>c</sub> = √(1.50² − 1.40²) = 0.539, giving 32.6°.']],
g:[
['total internal reflection','Critical angle',()=>{const n1=pk([1.33,1.46,1.5,1.52,1.65,1.8,2.42]),n2=pk([1,1.33].filter(x=>x<n1)),t=asind(n2/n1);
  return{q:`What is the critical angle, in degrees, for light going from a material with <i>n</i> = ${n1} into one with <i>n</i> = ${n2}?`,a:K(t),ex:`sin θ<sub>c</sub> = n₂/n₁ = ${n2}/${n1}, so θ<sub>c</sub> = ${sg(t)}°.`}}],
['total internal reflection,index of refraction','Index from a critical angle',()=>{const t=R(25,60),n=1/sin(rad(t));
  return{q:`The critical angle for light leaving a gem into air is ${t}°. What is the gem's index of refraction?`,a:K(n),ex:`sin θ<sub>c</sub> = 1/n, so n = 1/sin ${t}° = ${sg(n)}.`}}],
['total internal reflection','Light escaping a pool',()=>{const h=R(5,30)/10,r=h*tan(Math.asin(1/1.33));
  return{q:`A small lamp lies ${h} m below the surface of a pool of water (<i>n</i> = 1.33). Light escapes into the air only through a circle on the surface. What is its radius, in metres?`,a:K(r),ex:`Beyond the critical angle θ<sub>c</sub> = arcsin(1/1.33) = ${sg(asind(1/1.33))}°, light is totally reflected. So r = h tan θ<sub>c</sub> = ${h} × ${sg(tan(Math.asin(1/1.33)),4)} = ${sg(r)} m.`}}]]},

{id:'L1.5',t:'Dispersion',
q:[
['dispersion,snell\'s law','A crown glass has <i>n</i> = 1.512 for red light and <i>n</i> = 1.530 for violet. White light strikes it from air at 50°. What is the angle, in degrees, between the refracted red and violet rays?',K(asind(sin(rad(50))/1.512)-asind(sin(rad(50))/1.53)),'Red: arcsin(sin 50°/1.512) = 30.45°. Violet: arcsin(sin 50°/1.530) = 30.05°. They spread by about 0.40°, the violet bent more.'],
['dispersion,speed of light','In that glass (<i>n</i> = 1.512 for red, 1.530 for violet), how much faster does red light travel than violet, in units of 10<sup>6</sup> m/s? Use <i>c</i> = 3.00 × 10<sup>8</sup> m/s.',K(300*(1/1.512-1/1.53)),'c/1.512 − c/1.530 = 3.00 × 10<sup>8</sup> × (0.66138 − 0.65359) ≈ 2.33 × 10<sup>6</sup> m/s.'],
['rainbows,dispersion','The primary rainbow is a circle of about 42° radius centred on the point opposite the Sun. When the Sun is 30° above the horizon, how high above the horizon, in degrees, is the top of the bow?',K(12),'The antisolar point is 30° below the horizon, so the top of the bow is 42° − 30° = 12° above it. When the Sun is higher than 42° no primary bow is seen from the ground.']],
g:[
['dispersion,snell\'s law','Spread of colours',()=>{const t=R(20,75),nr=R(1500,1640)/1000,nv=+(nr+R(10,30)/1000).toFixed(3),d=asind(sin(rad(t))/nr)-asind(sin(rad(t))/nv);
  return{q:`A glass has <i>n</i> = ${nr} for red light and <i>n</i> = ${nv} for violet. White light enters it from air at ${t}°. By how many degrees do the refracted red and violet rays differ in direction?`,a:K(d),ex:`Red: arcsin(sin ${t}°/${nr}) = ${sg(asind(sin(rad(t))/nr),5)}°. Violet: arcsin(sin ${t}°/${nv}) = ${sg(asind(sin(rad(t))/nv),5)}°. The difference is ${sg(d)}°.`}}],
['rainbows','Height of a rainbow',()=>{const e=R(5,40),h=42-e;
  return{q:`The primary rainbow is a circle of 42° radius about the point opposite the Sun. With the Sun ${e}° above the horizon, how high, in degrees, is the top of the bow?`,a:K(h),ex:`The antisolar point is ${e}° below the horizon, so the top of the bow is at 42° − ${e}° = ${h}°.`}}]]},

{id:'L1.6',t:'Huygens\'s principle',
q:[
['huygens\'s principle,index of refraction','In a Huygens construction, a plane wave in air meets glass with <i>n</i> = 1.5. In the time a wavelet in the air advances 3.0 cm, how far, in cm, does a wavelet in the glass spread?',K(2),'Wavelets spread at the local wave speed, c/n in the glass: 3.0/1.5 = 2.0 cm.'],
['huygens\'s principle,snell\'s law','A plane wavefront meets a boundary at 30° incidence. While one end of the front still travels 1.0 cm in medium 1, the wavelet started where the other end touched the boundary spreads 0.70 cm in medium 2. What is the angle of refraction, in degrees?',K(asind(.7*sin(rad(30)))),'The construction gives sin θ₂/sin θ₁ = v₂/v₁ = 0.70, which is Snell\'s law: θ₂ = arcsin(0.70 × 0.5) ≈ 20.5°.'],
['huygens\'s principle,reflection','In the Huygens construction of reflection, a wavefront meets a mirror at 40° incidence. Wavelets from the mirror spread at the same speed as the incoming wave. At what angle to the normal, in degrees, does the reflected front travel?',K(40),'Equal speeds make the two right triangles in the construction congruent, so θ<sub>r</sub> = θ<sub>i</sub> = 40°.']],
g:[
['huygens\'s principle','Radius of a wavelet',()=>{const t=R(1,20)/10,n=R(100,170)/100,r=30*t/n;
  return{q:`A Huygens wavelet starts in a medium with <i>n</i> = ${n}. What is its radius, in cm, after ${t} ns? Use <i>c</i> = 3.00 × 10<sup>8</sup> m/s.`,a:K(r),ex:`It spreads at c/n = 30 cm/ns ÷ ${n}, so r = ${sg(r)} cm.`}}],
['huygens\'s principle,snell\'s law','Refraction from wavelets',()=>{const t=R(20,70),a=R(2,9),b=a+R(1,5),r=asind(a/b*sin(rad(t)));
  return{q:`A plane wave crosses into a slower medium at ${t}° incidence. In the time the old front advances ${b} mm, the new wavelets spread ${a} mm. What is the angle of refraction, in degrees?`,a:K(r),ex:`sin θ₂ = (v₂/v₁) sin θ₁ = (${a}/${b}) sin ${t}°, so θ₂ = ${sg(r)}°.`}}]]},

{id:'L1.7',t:'Polarization',
q:[
['polarization,malus\'s law','Unpolarized light of intensity 100 W/m² passes through a polarizer and then an analyzer whose axis is 60° from the polarizer\'s. What intensity comes out, in W/m²?',K(50*.25),'The polarizer passes half: 50 W/m². Malus\'s law: I = 50 cos² 60° = 12.5 W/m².'],
['brewster\'s angle,polarization','At what angle of incidence, in degrees, is light reflected from glass (<i>n</i> = 1.50) in air completely polarized?',K(atand(1.5)),'Brewster\'s angle: tan θ<sub>b</sub> = n₂/n₁ = 1.50, so θ<sub>b</sub> ≈ 56.3°. Then the reflected and refracted rays are at right angles.'],
['malus\'s law,polarization','Unpolarized light passes through three polarizers in turn: the first vertical, the second at 45° and the third horizontal. What fraction of the original intensity gets through?',K(1/8),'½ × cos² 45° × cos² 45° = ½ × ½ × ½ = 1/8. Without the middle one, nothing would pass.']],
g:[
['malus\'s law','Malus\'s law',()=>{const I=R(2,40)*5,t=R(5,85),o=I*cos(rad(t))**2;
  return{q:`Polarized light of intensity ${I} W/m² meets a polarizing filter whose axis is ${t}° from the light's polarization. What intensity passes, in W/m²?`,a:K(o),ex:`I = I₀ cos² θ = ${I} cos² ${t}° = ${sg(o)} W/m².`}}],
['brewster\'s angle','Brewster\'s angle',()=>{const n1=pk([1,1,1.33]),n2=pk([1.46,1.5,1.52,1.6,1.65,1.8,2.42]),t=atand(n2/n1);
  return{q:`Light in a medium with <i>n</i> = ${n1} reflects from a surface of material with <i>n</i> = ${n2}. At what angle of incidence, in degrees, is the reflected light completely polarized?`,a:K(t),ex:`tan θ<sub>b</sub> = n₂/n₁ = ${n2}/${n1}, so θ<sub>b</sub> = ${sg(t)}°.`}}],
['malus\'s law','Filter angle for a fraction',()=>{const p=R(5,95),t=acosd(sq(p/100));
  return{q:`At what angle, in degrees, between its polarization and a filter's axis does ${p}% of polarized light get through?`,a:K(t),ex:`cos² θ = ${p/100}, so θ = arccos(√${p/100}) = ${sg(t)}°.`}}]]});
// ---- Volume 3, chapter 2: Geometric optics and image formation ----
// Signs as in OpenStax: distances of real objects and images are positive, virtual images negative;
// f is negative for convex mirrors and diverging lenses.
SECS.push(
{id:'L2.1',t:'Images formed by plane mirrors',
q:[
['plane mirrors','What is the shortest vertical plane mirror, in metres, in which a person 1.80 m tall can see their whole body?',K(.9),'Rays from the feet and the top of the head reach the eye by reflecting halfway up each gap, so the mirror needs only half the person\'s height, wherever they stand.'],
['plane mirrors','You stand 2.0 m in front of a plane mirror and walk toward it at 0.50 m/s. How fast, in m/s, does your image approach you?',K(1),'The image is as far behind the mirror as you are in front, so it also approaches the mirror at 0.50 m/s. The gap between you closes at 1.0 m/s.'],
['plane mirrors,reflection','Two plane mirrors meet at 60°, with a small object between them. How many images are formed?',K(5),'For mirrors at an angle that divides 360°, there are 360°/θ − 1 images: 360/60 − 1 = 5.']],
g:[
['plane mirrors','Image of something behind you',()=>{const d=R(5,40)/10,a=R(5,30)/10,D=2*d+a;
  return{q:`You stand ${d} m in front of a plane mirror. A lamp hangs ${a} m behind you, on the line from you to the mirror. How far from you, in metres, is the lamp's image?`,a:K(D),ex:`The lamp is ${sg(d+a)} m from the mirror, so its image is ${sg(d+a)} m behind it, and ${d} + ${sg(d+a)} = ${sg(D)} m from you.`}}],
['plane mirrors','Images between two mirrors',()=>{const n=pk([3,4,5,6,8,9,10,12]),t=360/n;
  return{q:`Two plane mirrors meet at ${t}° with a small object between them. How many images are formed?`,a:K(n-1),ex:`360°/${t}° − 1 = ${n-1} images.`}}]]},

{id:'L2.2',t:'Spherical mirrors',
q:[
['mirror equation,spherical mirrors','A concave mirror has radius of curvature 40 cm. An object stands 30 cm in front of it. Where is the image, in cm from the mirror (negative if behind it)?',K(60),'f = R/2 = 20 cm. 1/d<sub>i</sub> = 1/20 − 1/30 = 1/60, so d<sub>i</sub> = 60 cm, a real image in front of the mirror.'],
['magnification,spherical mirrors','For that concave mirror (<i>R</i> = 40 cm) with the object 30 cm away, what is the magnification? Give it with its sign.',K(-2),'m = −d<sub>i</sub>/d<sub>o</sub> = −60/30 = −2: inverted and twice the size.'],
['mirror equation,spherical mirrors','A convex mirror has focal length −15 cm. An object is 10 cm in front of it. Where is the image, in cm (negative if behind the mirror)?',K(-6),'1/d<sub>i</sub> = −1/15 − 1/10 = −1/6, so d<sub>i</sub> = −6 cm: virtual, upright and smaller, as convex mirrors always give.']],
g:[
['mirror equation,spherical mirrors','Image in a spherical mirror',()=>{const c=R(0,1),f=R(5,40)*(c?1:-1);let o=R(5,100);if(o===f)o++;const i=1/(1/f-1/o);
  return{q:`A ${c?'concave':'convex'} mirror has focal length ${M(f)} cm. An object is ${o} cm in front of it. Where is the image, in cm from the mirror (negative if behind it)?`,a:K(i),ex:`1/d<sub>i</sub> = 1/f − 1/d<sub>o</sub> = 1/${M(f)} − 1/${o}, so d<sub>i</sub> = ${sg(i)} cm${i<0?', a virtual image behind the mirror':', a real image in front of it'}.`}}],
['magnification,mirror equation','Magnification of a mirror',()=>{const f=R(5,40);let o=R(5,100);if(o===f)o++;const i=1/(1/f-1/o),m=-i/o;
  return{q:`An object is ${o} cm in front of a concave mirror of focal length ${f} cm. What is the magnification, with its sign?`,a:K(m),ex:`d<sub>i</sub> = 1/(1/${f} − 1/${o}) = ${sg(i)} cm, and m = −d<sub>i</sub>/d<sub>o</sub> = ${sg(m)}.`}}],
['magnification,spherical mirrors','Where to stand for an upright enlarged image',()=>{const f=R(5,40),m=R(2,5),o=f*(1-1/m);
  return{q:`How far from a concave mirror of focal length ${f} cm, in cm, must you put an object to get an upright image ${m} times as large?`,a:K(o),ex:`Upright means virtual: m = −d<sub>i</sub>/d<sub>o</sub> = ${m}, so d<sub>i</sub> = −${m}d<sub>o</sub>. Then 1/d<sub>o</sub> − 1/(${m}d<sub>o</sub>) = 1/${f} gives d<sub>o</sub> = f(1 − 1/${m}) = ${sg(o)} cm, inside the focal length.`}}]]},

{id:'L2.3',t:'Images formed by refraction',
q:[
['apparent depth,refraction at surfaces','A fish is 1.0 m below the surface of water (<i>n</i> = 1.33). Seen from straight above, how deep, in metres, does it appear?',K(1/1.33),'For a flat surface seen from near the normal, the apparent depth is the real depth divided by n: 1.0/1.33 ≈ 0.75 m.'],
['refraction at surfaces','A long glass rod (<i>n</i> = 1.50) ends in a convex hemisphere of radius 2.0 cm. An object in air is 8.0 cm in front of that end. Where is its image, in cm inside the glass?',K(1.5/(.5/2-1/8)),'n₁/d<sub>o</sub> + n₂/d<sub>i</sub> = (n₂ − n₁)/R: 1/8.0 + 1.50/d<sub>i</sub> = 0.50/2.0, so 1.50/d<sub>i</sub> = 0.125 and d<sub>i</sub> = 12 cm.'],
['apparent depth','A coin lies under 12 cm of water (<i>n</i> = 1.33) with 5.0 cm of oil (<i>n</i> = 1.20) floating on top. Seen from straight above, how deep below the oil\'s surface, in cm, does the coin appear?',K(12/1.33+5/1.2),'Each layer contributes its thickness divided by its index: 12/1.33 + 5.0/1.20 ≈ 9.02 + 4.17 = 13.2 cm.']],
g:[
['apparent depth','Apparent depth',()=>{const h=R(10,300),n=pk([1.33,1.5,1.46,2.42]),a=h/n;
  return{q:`Seen from straight above, how deep, in cm, does an object ${h} cm below a flat surface appear, in a material with <i>n</i> = ${n}?`,a:K(a),ex:`d<sub>apparent</sub> = d/n = ${h}/${n} = ${sg(a)} cm.`}}],
['apparent depth','Real depth from apparent depth',()=>{const a=R(20,200),r=a*1.33;
  return{q:`A pool's bottom looks ${a} cm deep when seen from straight above. Water has <i>n</i> = 1.33. How deep, in cm, is it really?`,a:K(r),ex:`d = n · d<sub>apparent</sub> = 1.33 × ${a} = ${sg(r)} cm.`}}],
['refraction at surfaces','A curved glass surface',()=>{const R2=R(2,20),n=pk([1.5,1.6,1.33]);let o=R(5,60);while(Math.abs((n-1)/R2-1/o)<.01)o=R(5,60);const i=n/((n-1)/R2-1/o);
  return{q:`Light from an object in air, ${o} cm away, enters a material with <i>n</i> = ${n} through a convex spherical surface of radius ${R2} cm. Where is the image, in cm from the surface (negative if on the object's side)?`,a:K(i),ex:`1/d<sub>o</sub> + n/d<sub>i</sub> = (n − 1)/R: ${n}/d<sub>i</sub> = ${sg((n-1)/R2,4)} − ${sg(1/o,4)}, so d<sub>i</sub> = ${sg(i)} cm.`}}]]},

{id:'L2.4',t:'Thin lenses',
q:[
['thin lenses','A converging lens has focal length 10 cm. An object is 15 cm from it. Where is the image, in cm from the lens (negative if on the object\'s side)?',K(30),'1/d<sub>i</sub> = 1/10 − 1/15 = 1/30, so d<sub>i</sub> = 30 cm, a real image on the far side.'],
['lensmaker\'s equation,thin lenses','A biconvex lens of glass with <i>n</i> = 1.50 has surfaces of radius 20 cm each (<i>R</i>₁ = +20 cm, <i>R</i>₂ = −20 cm). What is its focal length, in cm?',K(20),'1/f = (n − 1)(1/R₁ − 1/R₂) = 0.50 × (1/20 + 1/20) = 1/20, so f = 20 cm.'],
['thin lenses','A diverging lens has focal length −20 cm. An object is 20 cm from it. Where is the image, in cm (negative if on the object\'s side)?',K(-10),'1/d<sub>i</sub> = −1/20 − 1/20 = −1/10, so d<sub>i</sub> = −10 cm: virtual, upright and half size.'],
['thin lenses,lens power','Two thin lenses with focal lengths 20 cm and −30 cm are placed in contact. What is the focal length of the pair, in cm?',K(60),'Powers add: 1/f = 1/20 − 1/30 = 1/60, so f = 60 cm.']],
g:[
['thin lenses','Image formed by a thin lens',()=>{const c=R(0,2)>0,f=R(5,40)*(c?1:-1);let o=R(5,100);if(o===f)o++;const i=1/(1/f-1/o);
  return{q:`A ${c?'converging':'diverging'} lens has focal length ${M(f)} cm. An object is ${o} cm from it. Where is the image, in cm from the lens (negative if on the object's side)?`,a:K(i),ex:`1/d<sub>i</sub> = 1/f − 1/d<sub>o</sub> = 1/${M(f)} − 1/${o}, so d<sub>i</sub> = ${sg(i)} cm${i<0?': virtual':': real'}.`}}],
['magnification,thin lenses','Size of the image',()=>{const f=R(5,30);let o=R(5,80);if(o===f)o++;const h=R(1,20),i=1/(1/f-1/o),hi=-h*i/o;
  return{q:`An object ${h} cm tall stands ${o} cm from a converging lens of focal length ${f} cm. What is the height of the image, in cm, with its sign (negative if inverted)?`,a:K(hi),ex:`d<sub>i</sub> = 1/(1/${f} − 1/${o}) = ${sg(i)} cm, m = −d<sub>i</sub>/d<sub>o</sub> = ${sg(-i/o)}, and h<sub>i</sub> = m h<sub>o</sub> = ${sg(hi)} cm.`}}],
['lensmaker\'s equation','Lensmaker\'s equation',()=>{const n=R(140,180)/100,a=R(5,40),b=R(5,40),t=R(0,2),R1=a,R2=t===0?-b:t===1?b+a:Infinity;
  const f=1/((n-1)*(1/R1-1/R2)),desc=t===0?`<i>R</i>₁ = +${a} cm and <i>R</i>₂ = −${b} cm (biconvex)`:t===1?`<i>R</i>₁ = +${a} cm and <i>R</i>₂ = +${a+b} cm (a meniscus)`:`<i>R</i>₁ = +${a} cm and a flat second side (plano-convex)`;
  return{q:`A thin lens of glass with <i>n</i> = ${n} has ${desc}. What is its focal length, in cm?`,a:K(f),ex:`1/f = (n − 1)(1/R₁ − 1/R₂) = ${sg(n-1)} × (1/${a} − ${t===2?'0':'1/'+M(R2)}), so f = ${sg(f)} cm.`}}]]},

{id:'L2.5',t:'The eye',
q:[
['the eye,lens power','A nearsighted person\'s far point is 2.0 m. What power of contact lens, in diopters, lets them see distant objects clearly?',K(-.5),'The lens must make a distant object\'s image at the far point: P = 1/d<sub>o</sub> + 1/d<sub>i</sub> = 0 + 1/(−2.0 m) = −0.50 D, a diverging lens.'],
['the eye,lens power','A farsighted person\'s near point is 1.00 m. What power of contact lens, in diopters, lets them read at 25 cm?',K(3),'An object at 0.25 m must give a virtual image at the near point: P = 1/0.25 − 1/1.00 = 3.0 D.'],
['the eye,lens power','Model the eye as a thin lens 2.00 cm in front of the retina. What power, in diopters, must the eye have to focus an object 25 cm away?',K(54),'P = 1/d<sub>o</sub> + 1/d<sub>i</sub> = 1/0.25 + 1/0.0200 = 4 + 50 = 54 D.']],
g:[
['the eye,lens power','Contacts for nearsightedness',()=>{const fp=R(5,50)/10,P=-1/fp;
  return{q:`A nearsighted person's far point is ${fp} m. What contact lens power, in diopters, lets them see distant objects clearly?`,a:K(P),ex:`Distant objects must image at the far point: P = 1/∞ + 1/(−${fp} m) = ${sg(P)} D.`}}],
['the eye,lens power','Contacts for farsightedness',()=>{const np=R(40,300),P=4-100/np;
  return{q:`A farsighted person's near point is ${np} cm. What contact lens power, in diopters, lets them read at 25 cm?`,a:K(P),ex:`P = 1/0.25 m + 1/(−${np/100} m) = 4 − ${sg(100/np,4)} = ${sg(P)} D.`}}],
['the eye','Power of the eye',()=>{const o=R(20,500),P=100/o+50;
  return{q:`Model the eye as a thin lens 2.00 cm from the retina. What power, in diopters, does it need to focus an object ${o} cm away?`,a:K(P,4),ex:`P = 1/d<sub>o</sub> + 1/d<sub>i</sub> = 1/${o/100} + 1/0.0200 = ${sg(P,4)} D.`}}]]},

{id:'L2.6',t:'The camera',
q:[
['cameras,thin lenses','A camera lens of focal length 50 mm is focused on an object 2.0 m away. How far, in mm, is the lens from the sensor?',K(1/(1/50-1/2000)),'1/d<sub>i</sub> = 1/50 − 1/2000, so d<sub>i</sub> ≈ 51.3 mm, a little more than f.'],
['f-number,cameras','A 50 mm lens is set to f/2.0. What is the diameter of its aperture, in mm?',K(25),'The f-number is f/D, so D = 50/2.0 = 25 mm.'],
['f-number','A camera\'s aperture is changed from f/4 to f/8. By what factor does the light reaching the sensor each second change?',K(.25),'Light gathered goes as the aperture area, ∝ 1/N². (4/8)² = 1/4.']],
g:[
['cameras,thin lenses','Lens-to-sensor distance',()=>{const f=pk([24,28,35,50,85,100,135,200]),o=R(5,100)/10,i=1/(1/f-1/(o*1000));
  return{q:`A camera lens of focal length ${f} mm is focused on an object ${o} m away. How far, in mm, is the lens from the sensor?`,a:K(i,4),ex:`1/d<sub>i</sub> = 1/${f} − 1/${o*1000}, so d<sub>i</sub> = ${sg(i,4)} mm.`}}],
['f-number','Aperture diameter',()=>{const f=pk([24,35,50,85,100,200,300]),N=pk([1.4,2,2.8,4,5.6,8,11,16]),D=f/N;
  return{q:`A ${f} mm lens is set to f/${N}. What is the diameter of its aperture, in mm?`,a:K(D),ex:`D = f/N = ${f}/${N} = ${sg(D)} mm.`}}],
['cameras,magnification','Size on the sensor',()=>{const f=pk([35,50,100,200]),o=R(3,50),h=R(10,200)/100,i=1/(1/f-1/(o*1000)),hi=h*1000*i/(o*1000);
  return{q:`A person ${h} m tall stands ${o} m from a camera with a ${f} mm lens. How tall, in mm, is their image on the sensor?`,a:K(hi),ex:`d<sub>i</sub> = 1/(1/${f} − 1/${o*1000}) = ${sg(i,4)} mm, and the image height is h × d<sub>i</sub>/d<sub>o</sub> = ${h*1000} × ${sg(i,4)}/${o*1000} = ${sg(hi)} mm (inverted).`}}]]},

{id:'L2.7',t:'The simple magnifier',
q:[
['magnifiers,angular magnification','A magnifying glass has focal length 5.0 cm. With the image at infinity and a near point of 25 cm, what is its angular magnification?',K(5),'M = 25 cm/f = 5.0. A relaxed eye sees the object at the focal point.'],
['magnifiers,angular magnification','The same magnifier (<i>f</i> = 5.0 cm) is held so that the image is at the near point, 25 cm. What is the angular magnification now?',K(6),'M = 1 + 25 cm/f = 6.0, a little more, paid for by a tense eye.'],
['magnifiers','What focal length, in cm, gives a magnifier an angular magnification of 10 with the image at infinity (near point 25 cm)?',K(2.5),'M = 25/f, so f = 25/10 = 2.5 cm.']],
g:[
['magnifiers,angular magnification','Magnifier power',()=>{const f=R(10,100)/10,inf=R(0,1),Mg=inf?25/f:1+25/f;
  return{q:`A magnifier has focal length ${f} cm. What is its angular magnification with the image ${inf?'at infinity':'at the near point'}? Take the near point as 25 cm.`,a:K(Mg),ex:inf?`M = 25/f = 25/${f} = ${sg(Mg)}.`:`M = 1 + 25/f = 1 + 25/${f} = ${sg(Mg)}.`}}],
['magnifiers,thin lenses','Where to hold the object',()=>{const f=R(10,100)/10,o=25*f/(25+f);
  return{q:`A magnifier of focal length ${f} cm makes a virtual image at the near point, 25 cm from the lens. How far from the lens, in cm, is the object?`,a:K(o),ex:`1/d<sub>o</sub> = 1/f − 1/(−25) = 1/${f} + 1/25, so d<sub>o</sub> = 25f/(25 + f) = ${sg(o)} cm.`}}]]},

{id:'L2.8',t:'Microscopes and telescopes',
q:[
['microscopes and telescopes,angular magnification','A telescope has an objective of focal length 1.20 m and an eyepiece of focal length 3.0 cm. What is the size of its angular magnification?',K(40),'|M| = f<sub>obj</sub>/f<sub>eye</sub> = 120/3.0 = 40.'],
['microscopes and telescopes,angular magnification','A microscope objective gives a magnification of −40, and the eyepiece has focal length 2.5 cm (image at infinity, near point 25 cm). What is the size of the total magnification?',K(400),'The eyepiece magnifies by 25/2.5 = 10, so the total is 40 × 10 = 400.'],
['microscopes and telescopes','For that telescope (objective 1.20 m, eyepiece 3.0 cm) adjusted for a relaxed eye, how long, in metres, is the distance between the lenses?',K(1.23),'Both focal points coincide, so the lenses are f<sub>obj</sub> + f<sub>eye</sub> = 1.20 + 0.03 = 1.23 m apart.']],
g:[
['microscopes and telescopes','Telescope magnification',()=>{const fo=R(5,200)*10,fe=R(5,50),Mg=fo/fe;
  return{q:`A telescope has an objective of focal length ${fo} mm and an eyepiece of focal length ${fe} mm. What is the size of its angular magnification?`,a:K(Mg),ex:`|M| = f<sub>obj</sub>/f<sub>eye</sub> = ${fo}/${fe} = ${sg(Mg)}.`}}],
['microscopes and telescopes,angular magnification','Microscope magnification',()=>{const fo=R(2,20)/10,fe=R(10,50)/10,Mg=16*25/(fo*fe);
  return{q:`A microscope has an objective of focal length ${fo} cm and an eyepiece of focal length ${fe} cm. Using <i>M</i> = (16 cm)(25 cm)/(<i>f</i><sub>obj</sub><i>f</i><sub>eye</sub>) in size, what is its magnification?`,a:K(Mg),ex:`|M| = 16 × 25/(${fo} × ${fe}) = ${sg(Mg)}.`}}],
['microscopes and telescopes,magnification','Magnification by an objective',()=>{const f=R(5,40)/10,o=+(f*(1+R(1,20)/100)).toFixed(3),i=1/(1/f-1/o),m=-i/o;
  return{q:`A microscope objective of focal length ${f} cm holds a specimen ${o} cm in front of it. What is the objective's magnification, with its sign?`,a:K(m),ex:`d<sub>i</sub> = 1/(1/${f} − 1/${o}) = ${sg(i,4)} cm, and m = −d<sub>i</sub>/d<sub>o</sub> = ${sg(m)}: a large, inverted real image for the eyepiece to view.`}}]]});
// ---- Volume 3, chapter 3: Interference ----
SECS.push(
{id:'L3.1',t:'Young\'s double-slit interference',
q:[
['double-slit interference,path difference','In Young\'s double-slit experiment with light of wavelength 600 nm, what is the smallest nonzero path difference, in nm, that gives a dark fringe?',K(300),'Dark fringes need crest to meet trough: a path difference of half a wavelength or an odd multiple of it. Whole-wavelength differences give bright fringes.','wav-14cvo86'],
['double-slit interference','Two slits 0.050 mm apart are lit with 550 nm light. At what angle, in degrees, is the second-order bright fringe?',K(asind(2*550e-9/5e-5)),'d sin θ = mλ: sin θ = 2 × 550 × 10<sup>−9</sup>/(5.0 × 10<sup>−5</sup>) = 0.022, so θ ≈ 1.26°.'],
['double-slit interference','Slits 0.25 mm apart are lit with 500 nm light, and the pattern falls on a screen 2.0 m away. How far apart, in mm, are neighbouring bright fringes?',K(4),'For small angles, y<sub>m</sub> = mλL/d, so the spacing is λL/d = 500 × 10<sup>−9</sup> × 2.0/(2.5 × 10<sup>−4</sup>) m = 4.0 mm.']],
g:[
['double-slit interference','Angle of a bright fringe',()=>{const d=R(5,50)/100,l=R(40,70)*10,m=R(1,4),t=asind(m*l*1e-9/(d*1e-3));
  return{q:`Two slits ${d} mm apart are lit with ${l} nm light. At what angle, in degrees, is the bright fringe of order ${m}?`,a:K(t),ex:`sin θ = mλ/d = ${m} × ${l} × 10<sup>−9</sup>/(${d} × 10<sup>−3</sup>) = ${sg(m*l*1e-6/d,4)}, so θ = ${sg(t)}°.`}}],
['double-slit interference','Fringe spacing on a screen',()=>{const d=R(10,100)/100,l=R(40,70)*10,L=R(5,40)/10,y=l*1e-9*L/(d*1e-3)*1000;
  return{q:`Two slits ${d} mm apart are lit with ${l} nm light, and the fringes fall on a screen ${L} m away. How far apart, in mm, are neighbouring bright fringes?`,a:K(y),ex:`Δy = λL/d = ${l} × 10<sup>−9</sup> × ${L}/(${d} × 10<sup>−3</sup>) m = ${sg(y)} mm.`}}],
['double-slit interference,wavelength','Wavelength from fringes',()=>{const d=R(10,100)/100,L=R(10,40)/10,y=+(R(40,70)*10*L/d/1000).toFixed(2),l=y*1e-3*d*1e-3/L*1e9;
  return{q:`Two slits ${d} mm apart make bright fringes ${y} mm apart on a screen ${L} m away. What is the wavelength of the light, in nm?`,a:K(l),ex:`λ = dΔy/L = ${d} × 10<sup>−3</sup> × ${y} × 10<sup>−3</sup>/${L} m = ${sg(l)} nm.`}}]]},

{id:'L3.2',t:'Mathematics of interference',
q:[
['interference intensity','In a double-slit pattern, what fraction of the central intensity is there at a point where the path difference is a quarter wavelength?',K(.5),'The phase difference is φ = 2π/4 = π/2, and I = I₀ cos²(φ/2) = I₀ cos²(π/4) = I₀/2.'],
['interference intensity,double-slit interference','Two slits 0.20 mm apart are lit with 600 nm light. What fraction of the central intensity reaches an angle of 0.10° from the centre?',K(cos(PI*.2e-3*sin(rad(.1))/600e-9)**2),'I/I₀ = cos²(πd sin θ/λ). Here πd sin θ/λ = π × 2.0 × 10<sup>−4</sup> × sin 0.10°/(6.0 × 10<sup>−7</sup>) = 1.83 rad, and cos² 1.83 ≈ 0.065: near a dark fringe.'],
['path difference,interference intensity','What phase difference, in radians, comes from a path difference of 150 nm in light of wavelength 600 nm?',K(PI/2),'φ = 2πΔl/λ = 2π × 150/600 = π/2 ≈ 1.57 rad.']],
g:[
['path difference,interference intensity','Phase from a path difference',()=>{const l=R(40,70)*10,dl=R(5,95)*10,p=2*PI*dl/l;
  return{q:`What phase difference, in radians, comes from a path difference of ${dl} nm for light of wavelength ${l} nm?`,a:K(p),ex:`φ = 2πΔl/λ = 2π × ${dl}/${l} = ${sg(p)} rad.`}}],
['interference intensity,double-slit interference','Intensity at a point on the screen',()=>{const d=R(10,50)/100,l=R(40,70)*10,L=R(10,30)/10;let y=R(1,40)/10;while(cos(PI*d*y/(l*L)*1e3)**2<.01)y=R(1,40)/10;const f=cos(PI*d*1e-3*(y*1e-3/L)/(l*1e-9))**2;
  return{q:`Slits ${d} mm apart are lit with ${l} nm light, and the screen is ${L} m away. What fraction of the central intensity falls ${y} mm from the centre of the pattern? Use the small-angle approximation sin θ ≈ <i>y</i>/<i>L</i>.`,a:K(f),ex:`φ/2 = πdy/(λL) = π × ${d} × 10<sup>−3</sup> × ${y} × 10<sup>−3</sup>/(${l} × 10<sup>−9</sup> × ${L}) = ${sg(PI*d*y/(l*L)*1e3,4)} rad, and I/I₀ = cos²(φ/2) = ${sg(f)}.`}}]]},

{id:'L3.3',t:'Multiple-slit interference',
q:[
['multiple-slit interference','Light passes through 5 equally spaced slits. How many secondary maxima lie between two neighbouring principal maxima?',K(3),'N slits give N − 1 minima and N − 2 secondary maxima between principal maxima: 5 − 2 = 3.'],
['multiple-slit interference','With 8 equally spaced slits, how many minima lie between two neighbouring principal maxima?',K(7),'N − 1 = 7 minima.'],
['multiple-slit interference,interference intensity','With 4 equally spaced slits, how many times the intensity from one slit alone is a principal maximum?',K(16),'At a principal maximum the N waves are all in phase, so the amplitude is N times one slit\'s and the intensity N² = 16 times.'],
['multiple-slit interference,double-slit interference','Three slits, 0.020 mm apart, are lit with 500 nm light. At what angle, in degrees, is the first principal maximum beyond the centre?',K(asind(.025)),'Principal maxima obey d sin θ = mλ, as for two slits: sin θ = 500 × 10<sup>−9</sup>/(2.0 × 10<sup>−5</sup>) = 0.025, so θ ≈ 1.43°.']],
g:[
['multiple-slit interference','Secondary maxima',()=>{const N=R(3,20);
  return{q:`Light passes through ${N} equally spaced slits. How many secondary maxima lie between two neighbouring principal maxima?`,a:K(N-2),ex:`There are N − 1 = ${N-1} minima between principal maxima, and a secondary maximum between each neighbouring pair of them: N − 2 = ${N-2}.`}}],
['multiple-slit interference','First zero next to the central peak',()=>{const N=R(3,10),d=R(5,40)/1000,l=R(40,70)*10,t=asind(l*1e-9/(N*d*1e-3));
  return{q:`${N} equally spaced slits, ${d} mm apart, are lit with ${l} nm light. At what angle, in degrees, is the first zero of intensity beside the central maximum?`,a:K(t),ex:`The N phasors close into a polygon when the phase step is 2π/N, that is d sin θ = λ/N: sin θ = ${l} × 10<sup>−9</sup>/(${N} × ${d} × 10<sup>−3</sup>), so θ = ${sg(t)}°. More slits make sharper peaks.`}}]]},

{id:'L3.4',t:'Interference in thin films',
q:[
['thin films,phase change on reflection','A soap film (<i>n</i> = 1.33) in air is lit at normal incidence. What is the smallest thickness, in nm, that reflects 600 nm light most strongly?',K(600/(4*1.33)),'Only the front reflection is inverted, so a strong reflection needs 2nt = λ/2 (plus whole wavelengths): t = 600/(4 × 1.33) ≈ 113 nm.'],
['thin films,phase change on reflection','A magnesium fluoride coating (<i>n</i> = 1.38) on glass (<i>n</i> = 1.52) is to cancel reflected 550 nm light at normal incidence. What is the smallest thickness, in nm?',K(550/(4*1.38)),'Both reflections are inverted (each into a higher index), so they cancel when 2nt = λ/2: t = 550/(4 × 1.38) ≈ 99.6 nm.'],
['thin films','An air wedge between two glass plates touching along one edge is lit from above with 600 nm light. The contact line is dark (order 0). How thick, in μm, is the air gap at the 20th dark fringe beyond it?',K(6),'The reflection off the lower plate is inverted, so dark fringes need 2t = mλ. For m = 20, t = 20 × 300 nm = 6.0 μm.']],
g:[
['thin films,phase change on reflection','Longest wavelength reflected strongly',()=>{const n=pk([1.33,1.4,1.45,1.5]),t=R(5,40)*10,l=4*n*t;
  return{q:`A film of thickness ${t} nm with <i>n</i> = ${n} is surrounded by air and lit at normal incidence. What is the longest wavelength, in nm, that it reflects most strongly?`,a:K(l),ex:`Only one reflection is inverted, so constructive reflection needs 2nt = (m + ½)λ. The longest wavelength is m = 0: λ = 4nt = 4 × ${n} × ${t} = ${sg(l)} nm.`}}],
['thin films,phase change on reflection','Antireflection coating',()=>{const n=pk([1.25,1.3,1.38,1.4]),l=R(45,65)*10,t=l/(4*n);
  return{q:`A coating with <i>n</i> = ${n} on glass with <i>n</i> = 1.52 should cancel reflected ${l} nm light at normal incidence. What is the smallest thickness, in nm?`,a:K(t),ex:`Both reflections are inverted, so cancelling needs 2nt = λ/2: t = ${l}/(4 × ${n}) = ${sg(t)} nm.`}}],
['thin films','Thinnest film that looks dark',()=>{const n=pk([1.33,1.4,1.5]),l=R(40,70)*10,t=l/(2*n);
  return{q:`A soap film with <i>n</i> = ${n} in air is lit with ${l} nm light at normal incidence. What is the smallest nonzero thickness, in nm, for which the film reflects no light of that wavelength?`,a:K(t),ex:`With one inverted reflection, destructive interference needs 2nt = mλ. The smallest nonzero thickness is m = 1: t = λ/(2n) = ${sg(t)} nm. (A film much thinner than λ also looks dark.)`}}]]},

{id:'L3.5',t:'The Michelson interferometer',
q:[
['michelson interferometer,wavelength','Moving one mirror of a Michelson interferometer by 0.100 mm makes 400 fringes pass. What is the wavelength of the light, in nm?',K(2*.1e-3/400*1e9),'Moving the mirror by d changes the path by 2d, one fringe per wavelength: λ = 2d/N = 2 × 1.00 × 10<sup>−4</sup>/400 m = 500 nm.'],
['michelson interferometer,index of refraction','A cell 5.0 cm long in one arm of a Michelson interferometer is slowly emptied of a gas, and 48 fringes pass in 633 nm light. What is <i>n</i> − 1 for the gas, in units of 10<sup>−4</sup>?',K(48*633e-9/(2*.05)*1e4),'The light crosses the cell twice, so the path changes by 2L(n − 1) = Nλ: n − 1 = 48 × 633 × 10<sup>−9</sup>/0.10 ≈ 3.04 × 10<sup>−4</sup>.'],
['michelson interferometer','How far, in mm, must a Michelson mirror move for 1000 fringes of 589 nm light to pass?',K(1000*589e-9/2*1000),'d = Nλ/2 = 1000 × 589 × 10<sup>−9</sup>/2 m ≈ 0.295 mm.']],
g:[
['michelson interferometer','Fringes from mirror motion',()=>{const l=pk([500,600,632,546,488]),N=R(10,200)*10,d=N*l/2/1000;
  return{q:`One mirror of a Michelson interferometer moves ${d} μm in ${l} nm light. How many fringes pass?`,a:K(N),ex:`Each fringe is a path change of λ, and the path changes by 2d: N = 2d/λ = 2 × ${N*l/2} nm/${l} nm = ${N}.`}}],
['michelson interferometer,wavelength','Wavelength from a fringe count',()=>{const N=R(100,2000),d=R(20,400)/1000,l=2*d*1e-3/N*1e9;
  return{q:`${N} fringes pass as a Michelson mirror moves ${d} mm. What is the wavelength, in nm?`,a:K(l),ex:`λ = 2d/N = 2 × ${d} × 10<sup>−3</sup>/${N} m = ${sg(l)} nm.`}}]]});

// ---- Volume 3, chapter 4: Diffraction ----
SECS.push(
{id:'L4.1',t:'Single-slit diffraction',
q:[
['single-slit diffraction','A slit 2.0 μm wide is lit with 500 nm light. At what angle, in degrees, is the first dark fringe?',K(asind(.25)),'a sin θ = mλ for the minima: sin θ = 0.50/2.0 = 0.25, so θ ≈ 14.5°.'],
['single-slit diffraction','A slit 0.10 mm wide is lit with 600 nm light, and the pattern falls on a screen 3.0 m away. How wide, in mm, is the central bright fringe?',K(2*600e-9*3/1e-4*1000),'The first minima are at y = ±λL/a, so the width is 2λL/a = 2 × 6.0 × 10<sup>−7</sup> × 3.0/(1.0 × 10<sup>−4</sup>) m = 36 mm.'],
['single-slit diffraction','How wide, in μm, must a slit be for the first dark fringe of 600 nm light to be at 30°?',K(1.2),'a = λ/sin θ = 600 nm/0.5 = 1.2 μm.']],
g:[
['single-slit diffraction','Angle of a dark fringe',()=>{const a=R(20,200)/10,l=R(40,70)*10,m=R(1,3),s=m*l/1000/a,t=asind(s);if(s>=1)return{q:`A slit ${a} μm wide is lit with ${l} nm light. At what angle, in degrees, is the first dark fringe?`,a:K(asind(l/1000/a)),ex:`sin θ = λ/a = ${sg(l/1000/a,4)}, so θ = ${sg(asind(l/1000/a))}°.`};
  return{q:`A slit ${a} μm wide is lit with ${l} nm light. At what angle, in degrees, is the dark fringe of order ${m}?`,a:K(t),ex:`a sin θ = mλ: sin θ = ${m} × ${l/1000}/${a} = ${sg(s,4)}, so θ = ${sg(t)}°.`}}],
['single-slit diffraction','Width of the central maximum',()=>{const a=R(2,50)/100,l=R(40,70)*10,L=R(10,50)/10,w=2*l*1e-9*L/(a*1e-3)*1000;
  return{q:`A slit ${a} mm wide is lit with ${l} nm light. How wide, in mm, is the central maximum on a screen ${L} m away?`,a:K(w),ex:`w = 2λL/a = 2 × ${l} × 10<sup>−9</sup> × ${L}/(${a} × 10<sup>−3</sup>) m = ${sg(w)} mm.`}}],
['single-slit diffraction,wavelength','Wavelength from a dark fringe',()=>{const a=R(20,100)/10,t=+asind(R(40,70)*10/1000/a).toFixed(1),l=a*sin(rad(t))*1000;
  return{q:`A slit ${a} μm wide has its first dark fringe at ${t}°. What is the wavelength of the light, in nm?`,a:K(l),ex:`λ = a sin θ = ${a} μm × sin ${t}° = ${sg(l)} nm.`}}]]},

{id:'L4.2',t:'Intensity in single-slit diffraction',
q:[
['diffraction intensity','In the single-slit intensity <i>I</i> = <i>I</i>₀(sin β/β)², estimate the first side maximum by taking β = 3π/2. What fraction of the central intensity is that?',K(1/(2.25*PI*PI)),'(sin(3π/2)/(3π/2))² = 1/(9π²/4) ≈ 0.045: the side peaks are much dimmer. (The true peak is at β ≈ 1.43π, with 0.047.)'],
['diffraction intensity','What fraction of the central intensity falls halfway in angle (for small angles) to the first single-slit minimum, where β = π/2?',K(4/(PI*PI)),'(sin(π/2)/(π/2))² = 4/π² ≈ 0.405.'],
['diffraction intensity,single-slit diffraction','A slit 0.020 mm wide is lit with 500 nm light. What fraction of the central intensity reaches 0.50° from the centre?',(()=>{const b=PI*2e-5*sin(rad(.5))/5e-7;return K((sin(b)/b)**2)})(),'β = πa sin θ/λ = π × 2.0 × 10<sup>−5</sup> × sin 0.50°/(5.0 × 10<sup>−7</sup>) = 1.10 rad, and (sin β/β)² ≈ 0.658.']],
g:[
['diffraction intensity','Single-slit intensity',()=>{const a=R(5,50),l=R(40,70)*10;let t=R(1,20)/10;while(a*1e-6*sin(rad(t))/(l*1e-9)>.9)t=R(1,20)/10;const b=PI*a*1e-6*sin(rad(t))/(l*1e-9),f=(sin(b)/b)**2;
  return{q:`A slit ${a} μm wide is lit with ${l} nm light. What fraction of the central intensity reaches ${t}° from the centre?`,a:K(f),ex:`β = πa sin θ/λ = ${sg(b,4)} rad, and I/I₀ = (sin β/β)² = ${sg(f)}.`}}],
['diffraction intensity,single-slit diffraction','Phase β at an angle',()=>{const a=R(5,50),l=R(40,70)*10,t=R(1,40)/10,b=PI*a*1e-6*sin(rad(t))/(l*1e-9);
  return{q:`For a slit ${a} μm wide in ${l} nm light, what is β = π<i>a</i> sin θ/λ, in radians, at θ = ${t}°?`,a:K(b),ex:`β = π × ${a} × 10<sup>−6</sup> × sin ${t}°/(${l} × 10<sup>−9</sup>) = ${sg(b)} rad. Minima fall at β = π, 2π, ….`}}]]},

{id:'L4.3',t:'Double-slit diffraction',
q:[
['missing orders,double-slit diffraction','Two slits are 0.040 mm apart and each is 0.010 mm wide. Which interference order is the first to be missing?',K(4),'An order m is missing where its bright fringe lands on a diffraction minimum: d sin θ = mλ and a sin θ = λ give m = d/a = 4.'],
['double-slit diffraction','Two slits each of width <i>a</i> are a distance <i>d</i> = 3<i>a</i> apart. How many bright fringes, counting the central one, lie inside the central diffraction maximum?',K(5),'Orders ±3 fall on the first diffraction minima, so orders −2 to 2 are inside: 5 fringes, that is 2(d/a) − 1.'],
['double-slit diffraction,single-slit diffraction','Two slits each 0.020 mm wide and 0.10 mm apart are lit with 500 nm light. At what angle, in degrees, is the first diffraction minimum of the pattern\'s envelope?',K(asind(.025)),'The envelope comes from each slit\'s width: sin θ = λ/a = 0.025, so θ ≈ 1.43°.']],
g:[
['double-slit diffraction,missing orders','Fringes in the central peak',()=>{const a=R(2,10),k=R(2,8),d=a*k;
  return{q:`Two slits each ${a} μm wide are ${d} μm apart (centre to centre). How many bright fringes, counting the central one, lie inside the central diffraction maximum?`,a:K(2*k-1),ex:`d/a = ${k}, so orders ±${k} fall on the first diffraction minima and are missing. Orders −${k-1} to ${k-1} remain: ${2*k-1} fringes.`}}],
['double-slit diffraction,diffraction intensity','Height of a fringe under the envelope',()=>{const a=R(2,10),k=R(3,8),d=a*k,m=R(1,k-1),b=PI*m/k,f=(sin(b)/b)**2;
  return{q:`Two slits each ${a} μm wide are ${d} μm apart. What fraction of the central intensity does the interference fringe of order ${m} have?`,a:K(f),ex:`At that fringe d sin θ = ${m}λ, so the interference factor is 1 and β = πa sin θ/λ = π${m>1?' × '+m:''}a/d = ${sg(b,4)} rad. I/I₀ = (sin β/β)² = ${sg(f)}.`}}]]},

{id:'L4.4',t:'Diffraction gratings',
q:[
['diffraction gratings','A grating has 600 lines per mm. At what angle, in degrees, is the first-order maximum for 500 nm light?',K(asind(.3)),'d = 1/600 mm = 1667 nm, and sin θ = λ/d = 0.300, so θ ≈ 17.5°.'],
['diffraction gratings','For that grating (600 lines per mm) and 500 nm light, what is the highest order that appears?',K(3),'sin θ = mλ/d ≤ 1 gives m ≤ 1667/500 = 3.33, so m = 3.'],
['diffraction gratings,wavelength','A grating with 1000 lines per mm is lit with sodium light of wavelengths 589.0 nm and 589.6 nm. In first order, how far apart are the two lines, in degrees?',K(asind(.5896)-asind(.589),3),'d = 1000 nm. arcsin(0.5896) − arcsin(0.5890) ≈ 36.130° − 36.084° = 0.046°. Gratings spread close lines apart.']],
g:[
['diffraction gratings','Angle of a grating line',()=>{const N=pk([100,200,300,400,500,600,800,1000,1200]),l=R(40,70)*10,mx=Math.floor(1e6/N/l),m=R(1,Math.max(1,Math.min(3,mx))),s=m*l*N/1e6,t=asind(s);
  return{q:`A grating has ${N} lines per mm. At what angle, in degrees, is the maximum of order ${m} for ${l} nm light?`,a:K(t),ex:`d = 1/${N} mm = ${sg(1e6/N,4)} nm, and sin θ = mλ/d = ${m} × ${l}/${sg(1e6/N,4)} = ${sg(s,4)}, so θ = ${sg(t)}°.`}}],
['diffraction gratings,wavelength','Wavelength from a grating',()=>{const N=pk([300,500,600,800,1000]),t=+asind(R(40,70)*10*N/1e6).toFixed(1),l=sin(rad(t))*1e6/N;
  return{q:`Light falls on a grating with ${N} lines per mm, and the first-order maximum is at ${t}°. What is the wavelength, in nm?`,a:K(l),ex:`λ = d sin θ = (${sg(1e6/N,4)} nm) sin ${t}° = ${sg(l)} nm.`}}],
['diffraction gratings','Highest order',()=>{const N=pk([100,200,300,400,500,600]),l=R(40,70)*10,x=1e6/N/l;if(Number.isInteger(x))return{q:`A grating has ${N} lines per mm and is lit with 410 nm light. What is the highest order of maximum that appears?`,a:K(Math.floor(1e6/N/410)),ex:`m ≤ d/λ = ${sg(1e6/N,4)}/410 = ${sg(1e6/N/410,4)}, so the highest order is ${Math.floor(1e6/N/410)}.`};
  return{q:`A grating has ${N} lines per mm and is lit with ${l} nm light. What is the highest order of maximum that appears?`,a:K(Math.floor(x)),ex:`sin θ = mλ/d ≤ 1 needs m ≤ d/λ = ${sg(1e6/N,4)}/${l} = ${sg(x,4)}, so the highest order is ${Math.floor(x)}.`}}]]},

{id:'L4.5',t:'Circular apertures and resolution',
q:[
['resolution,rayleigh criterion','The Hubble Space Telescope has a mirror 2.4 m across. What is its Rayleigh limit for 550 nm light, in microradians?',K(1.22*550e-9/2.4*1e6),'θ = 1.22λ/D = 1.22 × 550 × 10<sup>−9</sup>/2.4 ≈ 2.8 × 10<sup>−7</sup> rad = 0.28 μrad.'],
['resolution,rayleigh criterion','Through a pupil 3.0 mm across, in 550 nm light, how close together, in μm, can two points 25 cm from the eye be and still be resolved (diffraction limit only)?',K(1.22*550e-9/3e-3*.25*1e6),'θ = 1.22 × 550 × 10<sup>−9</sup>/3.0 × 10<sup>−3</sup> = 2.24 × 10<sup>−4</sup> rad, and s = Lθ = 0.25 × 2.24 × 10<sup>−4</sup> m ≈ 56 μm.'],
['rayleigh criterion,resolution','What mirror diameter, in metres, would let a satellite 400 km up resolve objects 1.0 m apart in 550 nm light?',K(1.22*550e-9/(1/4e5)),'θ = 1.0/(4.0 × 10<sup>5</sup>) = 2.5 × 10<sup>−6</sup> rad, so D = 1.22λ/θ = 1.22 × 550 × 10<sup>−9</sup>/2.5 × 10<sup>−6</sup> ≈ 0.27 m.']],
g:[
['rayleigh criterion','Rayleigh angle',()=>{const D=R(1,200)/10,l=R(40,70)*10,t=1.22*l*1e-9/(D/100)*1e6;
  return{q:`What is the Rayleigh limit, in microradians, of a circular aperture ${D} cm across in ${l} nm light?`,a:K(t),ex:`θ = 1.22λ/D = 1.22 × ${l} × 10<sup>−9</sup>/${D/100} = ${sg(t)} μrad.`}}],
['resolution,rayleigh criterion','Smallest resolvable separation',()=>{const D=R(5,100)/10,l=R(40,70)*10,L=R(1,100),s=1.22*l*1e-9/(D/100)*L*1000;
  return{q:`A telescope with an aperture ${D} cm across views two lamps ${L} km away in ${l} nm light. How close, in metres, can they be and still be resolved?`,a:K(s),ex:`θ = 1.22λ/D = ${sci(1.22*l*1e-9/(D/100))} rad, and s = Lθ = ${L*1000} m × θ = ${sg(s)} m.`}}],
['rayleigh criterion,resolution','Aperture needed',()=>{const s=R(1,20)/10,L=R(1,40)*10,l=R(40,70)*10,D=1.22*l*1e-9*L*1000/s*100;
  return{q:`What aperture diameter, in cm, is needed to resolve two points ${s} m apart at a distance of ${L} km in ${l} nm light?`,a:K(D),ex:`θ = s/L = ${sci(s/(L*1000))} rad, and D = 1.22λ/θ = ${sg(D)} cm.`}}]]},

{id:'L4.6',t:'X-ray diffraction',
q:[
['bragg\'s law,x-ray diffraction','X-rays reflect in first order from crystal planes 0.282 nm apart at a grazing angle of 15.0°. What is their wavelength, in nm?',K(2*.282*sin(rad(15))),'Bragg: 2d sin θ = mλ, so λ = 2 × 0.282 × sin 15.0° ≈ 0.146 nm. (θ is measured from the planes, not the normal.)'],
['bragg\'s law','X-rays of wavelength 0.154 nm reflect from planes 0.200 nm apart. At what grazing angle, in degrees, is the second-order reflection?',K(asind(2*.154/.4)),'sin θ = mλ/(2d) = 2 × 0.154/0.400 = 0.770, so θ ≈ 50.4°.'],
['bragg\'s law,x-ray diffraction','For X-rays of 0.154 nm and planes 0.200 nm apart, what is the highest order of Bragg reflection?',K(2),'m ≤ 2d/λ = 0.400/0.154 = 2.6, so m = 2.']],
g:[
['bragg\'s law','Bragg angle',()=>{const d=R(15,50)/100,l=R(5,30)/100,m=R(1,Math.max(1,Math.min(3,Math.floor(2*d/l)))),s=m*l/(2*d),t=asind(s);
  return{q:`X-rays of wavelength ${l} nm reflect from crystal planes ${d} nm apart. At what grazing angle, in degrees, is the reflection of order ${m}?`,a:K(t),ex:`sin θ = mλ/(2d) = ${m} × ${l}/(2 × ${d}) = ${sg(s,4)}, so θ = ${sg(t)}°.`}}],
['bragg\'s law,x-ray diffraction','Plane spacing from a reflection',()=>{const l=R(5,30)/100,t=R(5,30),d=l/(2*sin(rad(t)));
  return{q:`X-rays of wavelength ${l} nm show a first-order Bragg reflection at a grazing angle of ${t}°. How far apart, in nm, are the crystal planes?`,a:K(d),ex:`d = λ/(2 sin θ) = ${l}/(2 sin ${t}°) = ${sg(d)} nm.`}}]]},

{id:'L4.7',t:'Holography',
q:[
['holography,interference','A hologram is recorded with 633 nm light, the reference and object beams meeting at 30° to each other, symmetric about the plate\'s normal. How far apart, in μm, are the recorded fringes?',K(633/(2*sin(rad(15)))/1000),'Two beams at angle α make fringes spaced λ/(2 sin(α/2)) apart: 633 nm/(2 sin 15°) ≈ 1.22 μm. Fine fringes need a fine-grained plate.'],
['holography,diffraction gratings','A hologram\'s fringes act as a grating with spacing 2.0 μm. Lit at normal incidence with 633 nm light, at what angle, in degrees, does the first-order reconstructed beam leave?',K(asind(.633/2)),'sin θ = λ/d = 0.633/2.0, so θ ≈ 18.5°. The diffracted beam rebuilds the light that came from the object.'],
['holography','Hologram fringes are 0.80 μm apart. How many fringes are there per millimetre?',K(1250),'1 mm/0.80 μm = 1000/0.80 = 1250 fringes per mm.']],
g:[
['holography,interference','Fringe spacing in a hologram',()=>{const l=pk([633,532,488,647]),a=R(4,24)*5,s=l/(2*sin(rad(a/2)))/1000;
  return{q:`Two beams of ${l} nm laser light meet at ${a}° to each other, symmetric about the normal of a photographic plate. How far apart, in μm, are the fringes recorded?`,a:K(s),ex:`Spacing = λ/(2 sin(α/2)) = ${l} nm/(2 sin ${a/2}°) = ${sg(s)} μm.`}}],
['holography,diffraction gratings','Reconstruction angle',()=>{const l=pk([633,532,488]),d=R(10,50)/10,t=asind(l/1000/d);
  return{q:`A hologram with fringe spacing ${d} μm is lit at normal incidence with ${l} nm light. At what angle, in degrees, does the first-order beam leave?`,a:K(t),ex:`sin θ = λ/d = ${l/1000}/${d}, so θ = ${sg(t)}°.`}}]]});
// ---- Final exam: none of these appears in a quiz ----
const FIN={q:[
['shm energy,simple harmonic motion','A 0.25 kg block on a spring with <i>k</i> = 100 N/m passes <i>x</i> = 0.030 m moving at 0.80 m/s. What is the amplitude of its motion, in metres?',K(sq(.03**2+(.8/20)**2)),'ω = √(k/m) = 20 rad/s. Energy gives A² = x² + (v/ω)² = 0.0009 + 0.0016 = 0.0025, so A = 0.050 m.'],
['pendulums','A pendulum clock keeps perfect time where <i>g</i> = 9.80 m/s². It is moved to a place where <i>g</i> = 9.78 m/s². How many seconds does it lose per day (86 400 s)?',K(86400*(1-sq(9.78/9.8))),'The clock counts swings, and T ∝ 1/√g, so it now ticks √(9.78/9.80) as often. In a day it shows 86 400 × √(9.78/9.80) s, losing about 88 s.'],
['damping,shm energy','A 0.20 kg mass on a spring has damping constant 0.010 kg/s. The energy of a lightly damped oscillator goes as <i>e</i><sup>−<i>bt</i>/<i>m</i></sup>. How long, in seconds, until its energy has fallen to half?',K(.2*Math.log(2)/.01),'Energy goes as amplitude squared, (e<sup>−bt/2m</sup>)² = e<sup>−bt/m</sup>. Half when t = (m/b) ln 2 = 20 × 0.693 ≈ 13.9 s, half the time the amplitude takes.'],
['resonance,spring constant','Loading a car makes its springs sag 4.0 cm more. Driving at 20 m/s over evenly spaced bumps, what bump spacing, in metres, would drive it at resonance? Use <i>g</i> = 9.8 m/s².',K(20/(sq(9.8/.04)/(2*PI))),'Sag x = mg/k gives ω₀ = √(k/m) = √(g/x) = 15.7 rad/s, so f₀ = 2.49 Hz. Bumps arrive at v/s per second, so s = v/f₀ = 20/2.49 ≈ 8.0 m.'],
['string wave speed,tension','A uniform rope 10 m long hangs from a ceiling. How long, in seconds, does a pulse started at the bottom take to reach the top? Use <i>g</i> = 9.8 m/s².',K(2*sq(10/9.8)),'At height y above the bottom the tension holds the rope below: T = μgy, so v = √(gy). Then t = ∫₀<sup>L</sup> dy/√(gy) = 2√(L/g) ≈ 2.02 s, whatever the rope\'s mass.'],
['standing waves,superposition','The waves <i>y</i>₁ = (4.0 mm) sin(<i>kx</i> − ω<i>t</i>) and <i>y</i>₂ = (4.0 mm) sin(<i>kx</i> + ω<i>t</i>), with wavelength 0.60 m, travel on the same string. What is the amplitude of the string\'s motion, in mm, at <i>x</i> = 0.10 m?',K(8*sin(2*PI*.1/.6)),'The sum is 2A sin(kx) cos(ωt), a standing wave with a node at x = 0. At x = 0.10 m, 2A|sin(2π × 0.10/0.60)| = 8.0 sin 60° ≈ 6.93 mm.'],
['wave power,tension','A wave on a string carries 2.0 W. The tension is made four times larger while the amplitude and frequency stay the same. What power, in watts, does the wave carry now?',K(4),'P = ½μω²A²v with v = √(F<sub>T</sub>/μ), so P ∝ √(μF<sub>T</sub>). Four times the tension doubles the power: 4.0 W.'],
['doppler effect','A bat flies at 10 m/s toward a wall, emitting 40.0 kHz. What frequency, in kHz, does it hear in the echo? Sound travels at 343 m/s.',K(40*353/333),'The wall hears 40.0 × 343/333 kHz (moving source) and re-emits it; the bat, now a moving listener, hears that times 353/343. In all f = 40.0 × 353/333 ≈ 42.4 kHz.'],
['decibels,sound intensity','One loudspeaker gives a sound level of 60 dB at a spot. What level, in dB, do two identical loudspeakers give there, if their sounds add in intensity?',K(60+10*lg(2)),'Twice the intensity adds 10 log₁₀ 2 ≈ 3.0 dB: about 63 dB, not 120 dB.'],
['beats,pipe resonance','A pipe 19.0 cm long, closed at one end, sounds its fundamental together with a 440 Hz tuning fork. What beat frequency, in Hz, is heard? Sound travels at 343 m/s.',K(343/.76-440),'f₁ = v/(4L) = 343/0.760 ≈ 451.3 Hz, so the beat frequency is 451.3 − 440 ≈ 11.3 Hz.'],
['snell\'s law,refraction','Light passes symmetrically through a glass prism with apex angle 60° and <i>n</i> = 1.50 (the condition of minimum deviation). By how many degrees is it deviated?',K(2*asind(1.5*sin(rad(30)))-60),'At minimum deviation the ray inside runs parallel to the base, refracting at A/2 = 30° inside. Outside, sin θ = 1.50 sin 30° = 0.75, θ = 48.6°. The deviation is 2θ − A ≈ 37.2°.'],
['snell\'s law,refraction','A ray in air strikes a glass slab 3.0 cm thick (<i>n</i> = 1.50) with parallel faces at 45° incidence. How far sideways, in cm, is the emerging ray shifted from the incident ray\'s line?',(()=>{const r=Math.asin(sin(rad(45))/1.5);return K(3*sin(rad(45)-r)/cos(r))})(),'Inside, θ₂ = arcsin(sin 45°/1.50) = 28.1°. The path in the glass is t/cos θ₂, and the shift is that times sin(θ₁ − θ₂): 3.0 × sin 16.9°/cos 28.1° ≈ 0.99 cm. The ray leaves parallel to how it came in.'],
['mirror equation,magnification','A concave mirror forms a real image three times the size of an object on a screen 1.2 m from the object. What is the mirror\'s focal length, in cm?',K(100/(1/.6+1/1.8)),'Real and magnified 3×: d<sub>i</sub> = 3d<sub>o</sub>, both in front of the mirror, so d<sub>i</sub> − d<sub>o</sub> = 1.2 m gives d<sub>o</sub> = 0.60 m and d<sub>i</sub> = 1.80 m. 1/f = 1/0.60 + 1/1.80, so f = 45 cm.'],
['thin lenses,magnification','A projector lens throws an image 50 times the size of a slide onto a screen 3.0 m from the lens. What is the lens\'s focal length, in cm?',K(100/(1/.06+1/3)),'|m| = d<sub>i</sub>/d<sub>o</sub> = 50 with d<sub>i</sub> = 3.0 m gives d<sub>o</sub> = 6.0 cm. 1/f = 1/0.060 + 1/3.0, so f ≈ 5.88 cm.'],
['thin films,phase change on reflection','An oil film (<i>n</i> = 1.45) 400 nm thick floats on water (<i>n</i> = 1.33) and is lit from above at normal incidence. Which visible wavelength (400–700 nm), in nm, does it reflect most strongly?',K(2*1.45*400/2.5),'Only the air–oil reflection is inverted (oil to water goes to a lower index), so constructive reflection needs 2nt = (m + ½)λ: λ = 1160/(m + ½) nm. m = 1 gives 773 nm (infrared), m = 2 gives 464 nm.'],
['michelson interferometer,index of refraction','A thin glass plate (<i>n</i> = 1.50) is slipped into one arm of a Michelson interferometer, and 30 fringes of 600 nm light pass. How thick, in μm, is the plate?',K(30*600/(2*.5)/1000),'The light crosses the plate twice, adding 2t(n − 1) of path: 2t(0.50) = 30 × 600 nm, so t = 18 000 nm = 18 μm.'],
['missing orders,double-slit diffraction','Two slits each 0.030 mm wide, with centres 0.15 mm apart, are lit with 600 nm light. How many bright interference fringes lie between the two first minima of the diffraction envelope?',K(9),'d/a = 5, so orders ±5 land on the first diffraction minima and vanish. Orders −4 to 4 remain: 9 fringes. The wavelength does not matter.'],
['rayleigh criterion,resolution','A car\'s headlights are 1.4 m apart. Your pupil is 5.0 mm across. Up to what distance, in km, could your eye resolve them in 550 nm light, if only diffraction limited it?',K(1.4*.005/(1.22*550e-9)/1000),'Resolved while 1.4/L ≥ 1.22λ/D: L ≤ 1.4 × 0.0050/(1.22 × 550 × 10<sup>−9</sup>) ≈ 10 400 m ≈ 10.4 km. In practice the eye does worse.']],
g:[
['spring constant,period and frequency','Spring constant from two periods',()=>{const m=R(2,10)/10,k=R(10,100),dm=R(1,5)/10,T1=+(2*PI*sq(m/k)).toFixed(3),T2=+(2*PI*sq((m+dm)/k)).toFixed(3),kk=4*PI*PI*dm/(T2*T2-T1*T1);
  return{q:`A block on a spring oscillates with period ${T1} s. Adding ${dm} kg to it makes the period ${T2} s. What is the spring constant, in N/m?`,a:K(kk),ex:`T² = 4π²m/k, so T₂² − T₁² = 4π²Δm/k and k = 4π² × ${dm}/(${T2}² − ${T1}²) = ${sg(kk)} N/m. The unknown mass drops out.`}}],
['wave functions,wave kinematics','Displacement from wave data',()=>{const A=R(1,9),l=R(5,40)/10,f=R(1,10),x=R(1,30)/10,t=R(1,20)/100,y=A*sin(2*PI*x/l-2*PI*f*t);
  return{q:`A sinusoidal wave of amplitude ${A} cm, wavelength ${l} m and frequency ${f} Hz travels toward +<i>x</i>, with <i>y</i> = 0 at <i>x</i> = 0 and <i>t</i> = 0 and the form <i>y</i> = <i>A</i> sin(<i>kx</i> − ω<i>t</i>). What is the displacement, in cm, at <i>x</i> = ${x} m and <i>t</i> = ${t} s?`,a:K(y),ex:`k = 2π/${l} = ${sg(2*PI/l,4)} rad/m and ω = 2π × ${f} = ${sg(2*PI*f,4)} rad/s. y = ${A} sin(${sg(2*PI*x/l-2*PI*f*t,4)}) = ${sg(y)} cm.`}}],
['standing waves,tension','Hanging mass for a standing wave',()=>{const L=R(5,20)/10,u=R(1,10),f=R(5,15)*10,n=R(1,5),m=u/1000*(2*L*f/n)**2/9.8;
  return{q:`A string ${L} m long with linear density ${u} g/m runs over a pulley to a hanging mass and is driven at ${f} Hz. It shows a standing wave with ${n} loop${n>1?'s':''}. What is the hanging mass, in kg? Use <i>g</i> = 9.8 m/s².`,a:K(m),ex:`${n} loop${n>1?'s':''} means λ = 2L/${n}, so v = fλ = ${sg(2*L*f/n,4)} m/s. The tension mg = μv² gives m = ${u/1000} × ${sg(2*L*f/n,4)}²/9.8 = ${sg(m)} kg.`}}],
['doppler effect','Source and listener both moving',()=>{const f=R(30,90)*10,vs=R(5,40),vo=R(5,40),o=f*(343+vo)/(343-vs);
  return{q:`A car sounding a ${f} Hz horn drives at ${vs} m/s toward a cyclist riding at ${vo} m/s toward the car. What frequency does the cyclist hear, in Hz? Sound travels at 343 m/s.`,a:K(o,4),ex:`f<sub>o</sub> = f<sub>s</sub>(v + v<sub>o</sub>)/(v − v<sub>s</sub>) = ${f} × ${343+vo}/${343-vs} = ${sg(o,4)} Hz.`}}],
['pipe resonance,speed of sound','A pipe on a warm day',()=>{const f=R(20,60)*10,T=R(25,40),g=f*sq((T+273)/293);
  return{q:`An organ pipe sounds ${f} Hz at 20 °C. Using <i>v</i> ∝ √<i>T</i> (kelvin), what does it sound, in Hz, at ${T} °C? (Ignore the pipe's expansion.)`,a:K(g,4),ex:`f = v/(2L) or v/(4L), so f ∝ v ∝ √T: ${f} × √(${T+273}/293) = ${sg(g,4)} Hz.`}}],
['shock waves','Altitude from a sonic boom',()=>{const m=R(12,30)/10,t=R(4,20),h=t*m*343*tan(Math.asin(1/m));
  return{q:`A jet flying level at Mach ${m} passes straight overhead, and you hear its boom ${t} s later. Taking sound at 343 m/s, how high, in metres, is the jet?`,a:K(h),ex:`In ${t} s it flies x = ${m} × 343 × ${t} = ${sg(m*343*t,4)} m. The cone's half-angle is θ = arcsin(1/${m}) = ${sg(asind(1/m))}°, and the cone reaches you when h = x tan θ = ${sg(h)} m.`}}],
['brewster\'s angle,total internal reflection','Brewster\'s angle from a critical angle',()=>{const c=R(25,60),t=atand(1/sin(rad(c)));
  return{q:`Light inside a transparent solid has a critical angle of ${c}° at its surface with air. At what angle of incidence from the air, in degrees, is light reflected by the solid completely polarized?`,a:K(t),ex:`sin θ<sub>c</sub> = 1/n gives n = 1/sin ${c}° = ${sg(1/sin(rad(c)),4)}. Then tan θ<sub>b</sub> = n, so θ<sub>b</sub> = ${sg(t)}°.`}}],
['thin lenses,magnification','Two lenses in a row',()=>{const f1=R(5,20),f2=R(5,20)*(R(0,1)?1:-1),s=R(30,60);let o=R(f1+5,3*f1+10);for(let j=0;j<50;j++){const p=s-1/(1/f1-1/o);if(Math.abs(p)>=2&&Math.abs(p-f2)>=2)break;o=R(f1+5,3*f1+10)}
  const j1=1/(1/f1-1/o),p2=s-j1,i2=1/(1/f2-1/p2);
  return{q:`An object is ${o} cm in front of a converging lens of focal length ${f1} cm. A second lens, of focal length ${M(f2)} cm, is ${s} cm beyond the first. Where is the final image, in cm from the second lens (positive beyond it, negative on its near side)?`,a:K(i2),ex:`Lens 1: d<sub>i</sub> = 1/(1/${f1} − 1/${o}) = ${sg(j1,4)} cm. That image is the object for lens 2, at ${s} − ${sg(j1,4)} = ${sg(p2,4)} cm${p2<0?' (a virtual object, beyond the lens)':''}. Lens 2: d<sub>i</sub> = 1/(1/${M(f2)} − 1/${sg(p2,4)}) = ${sg(i2)} cm.`}}],
['the eye,lens power','Glasses worn in front of the eye',()=>{const fp=R(30,300),P=-100/(fp-2);
  return{q:`A nearsighted person's far point is ${fp} cm from the eye. What power, in diopters, should glasses worn 2.0 cm in front of the eye have, to let them see distant objects clearly?`,a:K(P),ex:`The glasses must put a distant object's image at the far point, which is ${fp} − 2.0 = ${fp-2} cm from the lens: P = 1/(−${(fp-2)/100} m) = ${sg(P)} D. Contacts would need a little less.`}}],
['double-slit interference,wavelength','Fringes under water',()=>{const y=R(10,60)/10,yy=y/1.33;
  return{q:`A double-slit experiment gives fringes ${y} mm apart on a screen in air. The whole apparatus is then filled with water (<i>n</i> = 1.33). How far apart, in mm, are the fringes now?`,a:K(yy),ex:`In water the wavelength is λ/n, and the spacing λL/d shrinks by the same factor: ${y}/1.33 = ${sg(yy)} mm.`}}],
['diffraction gratings,wavelength','Overlapping grating orders',()=>{const l=R(40,60)*10,m=R(2,3),w=(m+1)*l/m;
  return{q:`In the spectrum from a grating, the line of order ${m+1} for ${l} nm light falls at the same angle as the line of order ${m} for another wavelength. What is that wavelength, in nm?`,a:K(w),ex:`Same angle means the same d sin θ: ${m+1} × ${l} = ${m}λ, so λ = ${sg(w)} nm. That is why higher-order spectra overlap.`}}],
['bragg\'s law,x-ray diffraction','A higher Bragg order',()=>{const t=R(5,25),s=2*sin(rad(t)),a=asind(s);
  return{q:`X-rays show a first-order Bragg reflection from a crystal at a grazing angle of ${t}°. At what grazing angle, in degrees, is the second-order reflection from the same planes?`,a:K(a),ex:`2d sin θ = mλ, so sin θ₂ = 2 sin θ₁ = 2 sin ${t}° = ${sg(s,4)}, and θ₂ = ${sg(a)}°, not simply twice the angle.`}}],
['single-slit diffraction','Distance between two dark fringes',()=>{const a=R(5,50)/100,l=R(40,70)*10,L=R(10,40)/10,m1=1,m2=R(2,4),D=(m2-m1)*l*1e-9*L/(a*1e-3)*1000;
  return{q:`A slit ${a} mm wide is lit with ${l} nm light. On a screen ${L} m away, how far apart, in mm, are the first and the dark fringe of order ${m2} on the same side of the centre? Use small angles.`,a:K(D),ex:`Dark fringes are at y<sub>m</sub> = mλL/a, so the gap is (${m2} − 1)λL/a = ${m2-1} × ${l} × 10<sup>−9</sup> × ${L}/(${a} × 10<sup>−3</sup>) m = ${sg(D)} mm.`}}]]};
course('wav',{fresh:1,chs:{15:'Oscillations',16:'Waves',17:'Sound',L1:'The nature of light',L2:'Geometric optics and image formation',L3:'Interference',L4:'Diffraction'},secs:SECS,fin:FIN});}
