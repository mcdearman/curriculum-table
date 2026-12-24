// Multivariable calculus and ODEs, by the sections of OpenStax Calculus Volume 3, chapters 2 to 7,
// then a block on linear systems x′ = Ax drawn from MIT 18.03 (sections D1 to D5).
// Each section has a quiz of typed problems; the final exam's problems appear in no quiz.
// Formats: see mod() in engine.js and the answer keys in answers.js.
{const SECS=[];
// Helpers for the generators: mn shows a number with a real minus sign, fr a fraction in lowest terms,
// vs a vector ⟨a, b, c⟩, mat a 2×2 matrix [[a, b], [c, d]], pk a random element.
const mn=x=>String(x).replace(/-/g,'−'),fr=(p,q)=>MATH.frac(p,q),pl=(c,v)=>MATH.poly(c,v).s,pk=a=>a[R(0,a.length-1)];
const sgn=c=>c<0?` − ${-c}`:` + ${c}`,c1=v=>v===1?'':v===-1?'−':mn(v),nz=(a,b)=>{let v=0;while(!v)v=R(a,b);return v};
const piF=(p,q)=>{const[a,b]=MATH.frac(p,q).split('/');return(a==='1'?'':a==='−1'?'−':a)+'π'+(b?'/'+b:'')};
const vs=v=>`⟨${v.map(mn).join(', ')}⟩`,mat=A=>`[[${A[0].map(mn).join(', ')}], [${A[1].map(mn).join(', ')}]]`;
const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0),crs=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],nrm=u=>Math.sqrt(dot(u,u));
const rv=(n,a=-5,b=5)=>Array.from({length:n},()=>R(a,b));
const sq=n=>{const r=Math.round(Math.sqrt(n));if(r*r===n)return String(r);let k=1,m=n;for(let d=2;d*d<=m;d++)while(m%(d*d)===0){m/=d*d;k*=d}return(k>1?k:'')+'√'+m};
// Pythagorean quadruples a² + b² + c² = d², and triples
const QD=[[1,2,2,3],[2,3,6,7],[1,4,8,9],[4,4,7,9],[2,6,9,11],[2,10,11,15],[1,12,12,17]],TR=[[3,4,5],[5,12,13],[8,15,17],[6,8,10],[7,24,25]];
const kr=(k,n)=>{let s=1,m=n;for(let d=2;d*d<=m;d++)while(m%(d*d)===0){m/=d*d;s*=d}const c=k*s;return m===1?String(c):(c===1?'':c)+'√'+m};
// lin([[c, 'x'], [c, 'y'], [c, '']]) writes a sum of terms, skipping zeros and writing signs properly
const lin=ts=>{let o='';for(const[c,v]of ts){if(!c)continue;const a=Math.abs(c),co=a===1&&v?'':a;o+=o?` ${c<0?'−':'+'} ${co}${v}`:`${c<0?'−':''}${co}${v}`}return o||'0'};
const sv=v=>v.map(x=>x*pk([1,-1]));
const X='<i>x</i>',Y='<i>y</i>',Z='<i>z</i>',T='<i>t</i>';
const fact=n=>n<2?1:n*fact(n-1);
const cvw=()=>({w:['yes'],show:'yes'}),nvw=()=>({w:['no'],show:'no'});
// ---- Chapter 2: Vectors in space ----
SECS.push(
{id:'2.1',t:'Vectors in the plane',
q:[
['unit vectors','Find the unit vector in the direction of ⟨3, −4⟩. Give its components separated by a comma.',{l:[.6,-.8],show:'3/5, −4/5'},'|⟨3, −4⟩| = 5. Divide each component by 5.'],
['vector addition,magnitude','A plane heads east at 400 km/h and the wind blows north at 30 km/h. What is its ground speed, in km/h? Give 4 significant figures.',{n:Math.hypot(400,30),show:'√160900 ≈ 401.1'},'The ground velocity is ⟨400, 30⟩, whose length is √(400² + 30²).'],
['vector components','A vector of length 10 makes an angle of 30° with the positive <i>x</i>-axis. Give its components, separated by a comma.',{l:[5*Math.sqrt(3),5],show:'5√3, 5'},'⟨10 cos 30°, 10 sin 30°⟩ = ⟨5√3, 5⟩.']],
g:[
['magnitude','Magnitude of a plane vector',()=>{const[a,b,c]=pk(TR),k=R(1,3),v=sv([a*k,b*k]);
  return{q:`Find the magnitude of ${vs(v)}.`,a:c*k,ex:`√(${mn(v[0])}² + ${mn(v[1])}²) = √${c*c*k*k} = ${c*k}.`}}],
['vector arithmetic','Linear combination of vectors',()=>{const u=rv(2),v=rv(2),a=R(2,4),b=R(1,3);
  return{q:`<b>u</b> = ${vs(u)} and <b>v</b> = ${vs(v)}. Find ${a}<b>u</b> − ${b}<b>v</b>. Give the components separated by a comma.`,a:{l:[a*u[0]-b*v[0],a*u[1]-b*v[1]]},ex:`Componentwise: ${a}·${vs(u)} − ${b}·${vs(v)} = ${vs([a*u[0]-b*v[0],a*u[1]-b*v[1]])}.`}}],
['vector components','Vector between two points',()=>{const P=rv(2,-6,6),Q=rv(2,-6,6);
  return{q:`Find the vector from <i>P</i>(${P.map(mn).join(', ')}) to <i>Q</i>(${Q.map(mn).join(', ')}). Give the components separated by a comma.`,a:{l:[Q[0]-P[0],Q[1]-P[1]]},ex:`Subtract P from Q: ${vs([Q[0]-P[0],Q[1]-P[1]])}.`}}]]},

{id:'2.2',t:'Vectors in three dimensions',
q:[
['distance in space','Find the distance between (1, 2, 3) and (4, 6, 15).',{n:13},'√(3² + 4² + 12²) = √169.'],
['spheres,completing the square','The sphere <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> + <i>z</i><sup>2</sup> − 2<i>x</i> + 4<i>y</i> − 6<i>z</i> = 2. What is its radius?',{n:4},'Complete the squares: (x − 1)² + (y + 2)² + (z − 3)² = 2 + 1 + 4 + 9 = 16.'],
['unit vectors','Find the unit vector in the direction of ⟨2, −1, 2⟩. Give its components separated by commas.',{l:[2/3,-1/3,2/3],show:'2/3, −1/3, 2/3'},'Its length is √(4 + 1 + 4) = 3.']],
g:[
['distance in space','Distance in space',()=>{const[a,b,c,d]=pk(QD),P=rv(3,-5,5),D=sv([a,b,c]).sort(()=>Math.random()-.5),Q=P.map((x,i)=>x+D[i]);
  return{q:`Find the distance between (${P.map(mn).join(', ')}) and (${Q.map(mn).join(', ')}).`,a:d,ex:`The differences are ${D.map(mn).join(', ')}, and √(${D.map(x=>x*x).join(' + ')}) = ${d}.`}}],
['magnitude,vector arithmetic','Magnitude of a sum in space',()=>{const u=rv(3,-4,4),v=rv(3,-4,4),w=u.map((x,i)=>x+v[i]),n=dot(w,w);
  return{q:`<b>u</b> = ${vs(u)} and <b>v</b> = ${vs(v)}. Find |<b>u</b> + <b>v</b>|. Give the exact value or 4 significant figures.`,a:{n:Math.sqrt(n),show:sq(n)},ex:`u + v = ${vs(w)}, with length √${n}${sq(n)!=='√'+n?' = '+sq(n):''}.`}}],
['midpoints','Midpoint in space',()=>{const P=rv(3,-6,6),Q=rv(3,-6,6),M=P.map((x,i)=>(x+Q[i])/2);
  return{q:`Find the midpoint of the segment from (${P.map(mn).join(', ')}) to (${Q.map(mn).join(', ')}). Give its coordinates separated by commas.`,a:{l:M},ex:`Average the coordinates: (${M.map(mn).join(', ')}).`}}]]},

{id:'2.3',t:'The dot product',
q:[
['angle between vectors,dot product','Find the angle between ⟨1, 1, 0⟩ and ⟨0, 1, 1⟩, in radians. Give the exact value.',{n:Math.PI/3,show:'π/3'},'cos θ = 1/(√2 · √2) = 1/2.'],
['orthogonality,dot product','For which <i>c</i> are ⟨1, <i>c</i>, 2⟩ and ⟨3, −1, <i>c</i>⟩ orthogonal?',{n:-3},'The dot product is 3 − c + 2c = 3 + c, which is 0 when c = −3.'],
['work,dot product','A constant force ⟨2, 3, 1⟩ N moves an object from (0, 0, 0) to (4, −1, 2) m. How much work does it do, in joules?',{n:7},'W = F · d = 2 · 4 + 3 · (−1) + 1 · 2 = 7.']],
g:[
['dot product','Dot product',()=>{const u=rv(3),v=rv(3);
  return{q:`Find ${vs(u)} · ${vs(v)}.`,a:dot(u,v),ex:mn(`${u[0]}·${v[0]} + ${u[1]}·${v[1]} + ${u[2]}·${v[2]} = ${dot(u,v)}.`)}}],
['projections,dot product','Scalar projection',()=>{const[a,b,c,d]=pk(QD),v=sv([a,b,c]),u=rv(3);
  return{q:`Find the scalar projection (component) of <b>u</b> = ${vs(u)} onto <b>v</b> = ${vs(v)}.`,a:{n:dot(u,v)/d,show:fr(dot(u,v),d)},ex:`comp<sub>v</sub>u = u · v/|v| = ${mn(dot(u,v))}/${d}.`}}],
['projections,dot product','Vector projection',()=>{const v=[nz(-2,2),nz(-2,2),R(-2,2)],u=rv(3),k=dot(u,v),n=dot(v,v);
  return{q:`Find the vector projection of <b>u</b> = ${vs(u)} onto <b>v</b> = ${vs(v)}. Give the components separated by commas.`,a:{l:v.map(x=>x*k/n),show:v.map(x=>fr(x*k,n)).join(', ')},ex:`proj<sub>v</sub>u = (u · v/v · v) v = (${mn(k)}/${n}) ${vs(v)}.`}}]]},

{id:'2.4',t:'The cross product',
q:[
['cross product','Find (<b>i</b> + <b>j</b>) × <b>k</b>. Give the components separated by commas.',{l:[1,-1,0]},'i × k = −j and j × k = i, so the sum is ⟨1, −1, 0⟩.'],
['area,cross product','Find the area of the triangle with vertices (0, 0, 0), (1, 2, 0) and (3, 1, 0).',{n:2.5,show:'5/2'},'⟨1, 2, 0⟩ × ⟨3, 1, 0⟩ = ⟨0, 0, −5⟩. The triangle is half the parallelogram: 5/2.'],
['triple scalar product,volume','Find the volume of the parallelepiped spanned by ⟨1, 0, 0⟩, ⟨1, 2, 0⟩ and ⟨1, 1, 3⟩.',{n:6},'The volume is |u · (v × w)|, the absolute value of the determinant with these rows: 1 · (2 · 3 − 0 · 1) = 6.']],
g:[
['cross product','Cross product',()=>{const u=rv(3,-4,4),v=rv(3,-4,4);
  return{q:`Find ${vs(u)} × ${vs(v)}. Give the components separated by commas.`,a:{l:crs(u,v)},ex:mn(`⟨${u[1]}·${v[2]} − ${u[2]}·${v[1]}, ${u[2]}·${v[0]} − ${u[0]}·${v[2]}, ${u[0]}·${v[1]} − ${u[1]}·${v[0]}⟩ = ${vs(crs(u,v))}.`)}}],
['area,cross product','Area of a parallelogram',()=>{let u,v,c;do{u=rv(3,-3,3);v=rv(3,-3,3);c=crs(u,v)}while(!dot(c,c));const n=dot(c,c);
  return{q:`Find the area of the parallelogram spanned by ${vs(u)} and ${vs(v)}. Give the exact value or 4 significant figures.`,a:{n:Math.sqrt(n),show:sq(n)},ex:`The cross product is ${vs(c)}, and its length √${n}${sq(n)!=='√'+n?' = '+sq(n):''} is the area.`}}],
['triple scalar product,volume','Triple scalar product',()=>{const u=rv(3,-3,3),v=rv(3,-3,3),w=rv(3,-3,3),t=dot(u,crs(v,w));
  return{q:`Find <b>u</b> · (<b>v</b> × <b>w</b>) for <b>u</b> = ${vs(u)}, <b>v</b> = ${vs(v)}, <b>w</b> = ${vs(w)}.`,a:t,ex:`v × w = ${vs(crs(v,w))}, and its dot product with u is ${mn(t)}. (|${mn(t)}| is the volume of the parallelepiped.)`}}]]},

{id:'2.5',t:'Equations of lines and planes in space',
q:[
['equations of planes','The plane through (1, 2, 3) with normal vector ⟨2, −1, 4⟩ is 2<i>x</i> − <i>y</i> + 4<i>z</i> = <i>d</i>. Find <i>d</i>.',{n:12},'Substitute the point: 2 − 2 + 12 = 12.'],
['distance to a plane','Find the distance from (1, 1, 1) to the plane 2<i>x</i> + 2<i>y</i> + <i>z</i> = 14.',{n:3},'|2 + 2 + 1 − 14|/√(4 + 4 + 1) = 9/3.'],
['angle between planes','Find the angle between the planes <i>x</i> + 2<i>y</i> + 2<i>z</i> = 1 and 2<i>x</i> − <i>y</i> + 2<i>z</i> = 3, in radians. Give 4 significant figures.',{n:Math.acos(4/9),show:'arccos(4/9) ≈ 1.110'},'The angle between the normals: cos θ = (2 − 2 + 4)/(3 · 3) = 4/9.']],
g:[
['equations of lines','Point on a line',()=>{const P=rv(3),v=rv(3,-3,3),t=nz(-3,3);
  return{q:`The line <b>r</b>(<i>t</i>) = (${P.map(mn).join(', ')}) + <i>t</i>${vs(v)}. Find the point with <i>t</i> = ${mn(t)}. Give its coordinates separated by commas.`,a:{l:P.map((x,i)=>x+t*v[i])},ex:`(${P.map(mn).join(', ')}) + ${mn(t)}·${vs(v)} = (${P.map((x,i)=>mn(x+t*v[i])).join(', ')}).`}}],
['equations of lines,equations of planes','Intersection of a line and a plane',()=>{let n,v;do{n=rv(3,-3,3);v=rv(3,-3,3)}while(!dot(n,v));const P=rv(3),t=nz(-3,3),Q=P.map((x,i)=>x+t*v[i]),d=dot(n,Q);
  return{q:`Where does the line (${P.map(mn).join(', ')}) + <i>t</i>${vs(v)} meet the plane ${['x','y','z'].map((s,i)=>n[i]?`${c1(n[i])}<i>${s}</i>`:'').filter(Boolean).join(' + ').replace(/\+ −/g,'− ')} = ${mn(d)}? Give the point's coordinates separated by commas.`,a:{l:Q},ex:`Substitute the line: ${mn(dot(n,P))} + ${mn(dot(n,v))}t = ${mn(d)}, so t = ${mn(t)}, and the point is (${Q.map(mn).join(', ')}).`.replace('+ −','− ')}}],
['distance to a plane','Distance from a point to a plane',()=>{const[a,b,c,d]=pk(QD),n=sv([a,b,c]),P=rv(3),k=R(-20,20);
  return{q:`Find the distance from (${P.map(mn).join(', ')}) to the plane ${mn(n[0])}<i>x</i> ${n[1]<0?'−':'+'} ${Math.abs(n[1])}<i>y</i> ${n[2]<0?'−':'+'} ${Math.abs(n[2])}<i>z</i> = ${mn(k)}.`
  ,a:{n:Math.abs(dot(n,P)-k)/d,show:fr(Math.abs(dot(n,P)-k),d)},ex:`|n · P − ${mn(k)}|/|n| = |${mn(dot(n,P))} − ${mn(k)}|/${d} = ${fr(Math.abs(dot(n,P)-k),d)}.`}}]]},

{id:'2.6',t:'Quadric surfaces',
q:[
['quadric surfaces','Name the surface <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> − <i>z</i><sup>2</sup> = 1.',{w:['hyperboloid of one sheet','a hyperboloid of one sheet','one sheet hyperboloid','hyperboloid of 1 sheet'],show:'hyperboloid of one sheet'},'Its traces z = k are circles x² + y² = 1 + k², never empty; the traces x = 0 are hyperbolas.'],
['quadric surfaces','Name the surface <i>z</i> = <i>y</i><sup>2</sup> − <i>x</i><sup>2</sup>.',{w:['hyperbolic paraboloid','a hyperbolic paraboloid','saddle'],show:'hyperbolic paraboloid'},'Traces x = k are parabolas opening up, traces y = k parabolas opening down, and traces z = k hyperbolas: a saddle.'],
['quadric surfaces,ellipsoids','The ellipsoid <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup>/4 + <i>z</i><sup>2</sup>/9 = 1. How long is its longest axis (end to end)?',{n:6},'The semi-axes are 1, 2 and 3; the longest axis runs from z = −3 to z = 3.']],
g:[
['traces,ellipsoids','Trace of an ellipsoid',()=>{const a=R(2,6),c=R(2,6),k=R(1,c-1)*pk([1,-1]),v=a*Math.sqrt(1-k*k/(c*c));
  return{q:`The ellipsoid ${X}<sup>2</sup>/${a*a} + ${Y}<sup>2</sup>/${a*a} + ${Z}<sup>2</sup>/${c*c} = 1 is cut by the plane <i>z</i> = ${mn(k)}. The trace is a circle. What is its radius? Give 4 significant figures.`,a:{n:v,show:`${a}√(1 − ${k*k}/${c*c})`},ex:`At z = ${mn(k)}: x² + y² = ${a*a}(1 − ${k*k}/${c*c}), so r = ${a}√(1 − ${k*k}/${c*c}) ≈ ${v.toFixed(4)}.`}}],
['traces,paraboloids','Trace of a paraboloid',()=>{const a=R(1,4),b=R(1,4),k=R(1,5);
  return{q:`The plane <i>z</i> = ${k} cuts the paraboloid <i>z</i> = ${X}<sup>2</sup>/${a} + ${Y}<sup>2</sup>/${b} in an ellipse. What area does that ellipse enclose? Give the exact value or 4 significant figures.`.replace(/\/1(?![\d])/g,''),a:{n:Math.PI*k*Math.sqrt(a*b),show:`${kr(k,a*b)==='1'?'':kr(k,a*b)}π`},ex:`x²/${a*k} + y²/${b*k} = 1 has semi-axes √${a*k} and √${b*k}, so the area is π√(${a*k} · ${b*k}) = ${k}π√${a*b}.`}}],
['quadric surfaces','Which variable is the axis',()=>{const j=R(0,2),V=['x','y','z'],s=[1,1,1];s[j]=-1;
  return{q:`The surface ${V.map((v,i)=>(s[i]<0?(i?' − ':'−'):i?' + ':'')+`<i>${v}</i><sup>2</sup>`).join('')} = 1 is a hyperboloid of one sheet. Along which coordinate axis does it open? Answer x, y or z.`,a:{w:[V[j],V[j]+'-axis',V[j]+' axis','the '+V[j]+'-axis'],show:V[j]},ex:`The variable with the minus sign is the axis: traces ${V[j]} = k are circles of radius √(1 + k²), which grow without end.`}}]]},

{id:'2.7',t:'Cylindrical and spherical coordinates',
q:[
['spherical coordinates','Convert (1, 1, √2) to spherical coordinates (ρ, θ, φ). Give ρ, θ, φ separated by commas.',{l:[2,Math.PI/4,Math.PI/4],show:'2, π/4, π/4'},'ρ = √(1 + 1 + 2) = 2. θ = arctan(1/1) = π/4. cos φ = z/ρ = √2/2, so φ = π/4.'],
['spherical coordinates,spheres','The surface ρ = 4 cos φ is a sphere. What is its radius?',{n:2},'Multiply by ρ: x² + y² + z² = 4z, so x² + y² + (z − 2)² = 4.'],
['cylindrical coordinates','The surface <i>r</i> = 2 sin θ (in cylindrical coordinates) is a circular cylinder. What is its radius?',{n:1},'Multiply by r: x² + y² = 2y, so x² + (y − 1)² = 1.']],
g:[
['cylindrical coordinates','Cylindrical to rectangular',()=>{const r=R(1,6),j=R(0,7),th=[0,1,2,3,4,5,6,7][j],z=R(-5,5),c=[1,Math.SQRT1_2,0,-Math.SQRT1_2,-1,-Math.SQRT1_2,0,Math.SQRT1_2][j],s=[0,Math.SQRT1_2,1,Math.SQRT1_2,0,-Math.SQRT1_2,-1,-Math.SQRT1_2][j];
  const ang=['0','π/4','π/2','3π/4','π','5π/4','3π/2','7π/4'][j],h=r%2?`${r}√2/2`:`${r/2===1?'':r/2}√2`,show=x=>Math.abs(x)<1e-9?'0':Math.abs(Math.abs(x)-r)<1e-9?mn(Math.sign(x)*r):(x<0?'−':'')+h;
  return{q:`Convert the cylindrical point (<i>r</i>, θ, <i>z</i>) = (${r}, ${ang}, ${mn(z)}) to rectangular coordinates. Give <i>x</i>, <i>y</i>, <i>z</i> separated by commas.`,a:{l:[r*c,r*s,z],show:`${show(r*c)}, ${show(r*s)}, ${mn(z)}`},ex:`x = r cos θ, y = r sin θ, and z stays: (${show(r*c)}, ${show(r*s)}, ${mn(z)}).`}}],
['cylindrical coordinates','Rectangular to cylindrical radius',()=>{const[a,b,c]=pk(TR),x=a*pk([1,-1]),y=b*pk([1,-1]),z=R(-5,5);
  return{q:`Find the cylindrical coordinate <i>r</i> of the point (${mn(x)}, ${mn(y)}, ${mn(z)}).`,a:c,ex:`r = √(x² + y²) = √(${a*a} + ${b*b}) = ${c}. The z-coordinate does not enter.`}}],
['spherical coordinates','Spherical to rectangular',()=>{const rho=R(1,4)*2,j=R(0,2),phi=['π/6','π/3','π/2'][j],th=pk([0,1,2]),ang=['0','π/2','π'][th],sp=[.5,Math.sqrt(3)/2,1][j],cp=[Math.sqrt(3)/2,.5,0][j],ct=[1,0,-1][th],st=[0,1,0][th];
  const fmt=v=>Math.abs(v)<1e-9?'0':Math.abs(v*2-Math.round(v*2))<1e-9?mn(+v.toFixed(3)):(v<0?'−':'')+`${Math.abs(v)/Math.sqrt(3)===1?'':+(Math.abs(v)/Math.sqrt(3)).toFixed(3)}√3`;
  const P=[rho*sp*ct,rho*sp*st,rho*cp];
  return{q:`Convert the spherical point (ρ, θ, φ) = (${rho}, ${ang}, ${phi}) to rectangular coordinates. Give <i>x</i>, <i>y</i>, <i>z</i> separated by commas.`,a:{l:P,show:P.map(fmt).join(', ')},ex:`x = ρ sin φ cos θ, y = ρ sin φ sin θ, z = ρ cos φ, with sin φ = ${['1/2','√3/2','1'][j]} and cos φ = ${['√3/2','1/2','0'][j]}.`}}]]}
);
// ---- Chapter 3: Vector-valued functions ----
SECS.push(
{id:'3.1',t:'Vector-valued functions and space curves',
q:[
['space curves','What kind of curve is <b>r</b>(<i>t</i>) = ⟨cos <i>t</i>, sin <i>t</i>, <i>t</i>⟩?',{w:['helix','a helix','circular helix'],show:'a helix'},'Its shadow on the xy-plane is the unit circle, and z rises steadily with t.'],
['limits of vector functions','Find lim<sub><i>t</i>→0</sub> ⟨sin <i>t</i>/<i>t</i>, (1 − cos <i>t</i>)/<i>t</i>, <i>e</i><sup><i>t</i></sup>⟩. Give the components separated by commas.',{l:[1,0,1]},'Take the limit of each component: 1, 0 and e⁰.'],
['domain of a vector function','Find the domain of <b>r</b>(<i>t</i>) = ⟨√(4 − <i>t</i>), ln <i>t</i>, 1/(<i>t</i> − 1)⟩. Give it as an interval or union of intervals.',{iv:'(0,1) U (1,4]',show:'(0, 1) ∪ (1, 4]'},'Every component must be defined: t ≤ 4, t > 0 and t ≠ 1.']],
g:[
['vector functions','Value of a vector function',()=>{const a=nz(-4,4),b=R(-5,5),c=nz(-3,3),t=nz(-2,2);
  return{q:`<b>r</b>(<i>t</i>) = ⟨${pl([a,b],'t')}, <i>t</i><sup>2</sup>, ${c1(c)}<i>t</i><sup>3</sup>⟩. Find <b>r</b>(${mn(t)}). Give the components separated by commas.`,a:{l:[a*t+b,t*t,c*t**3]},ex:mn(`Substitute t = ${t} in each component: ⟨${a*t+b}, ${t*t}, ${c*t**3}⟩.`)}}],
['space curves,parametric equations','Eliminate the parameter',()=>{const a=nz(-3,3),b=R(-5,5),k=R(1,3);
  return{q:`The curve <b>r</b>(<i>t</i>) = ⟨${c1(k)}<i>t</i>, ${pl([a,0,b],'t')}⟩ lies on a graph <i>y</i> = <i>f</i>(<i>x</i>). Find <i>f</i>(<i>x</i>).`,a:{e:`${a}(x/${k})^2+${b}`,show:k===1?pl([a,0,b]):`(${fr(a,k*k)})${X}<sup>2</sup>${b?sgn(b):''}`},ex:k===1?`x = t, so y = ${pl([a,0,b]).replace(/<\/?i>/g,'')}.`:`x = ${k}t, so t = x/${k}, and y = ${mn(a)}(x/${k})²${b?sgn(b):''}.`}}],
['space curves','A curve meets a plane',()=>{const m=R(1,5),c=m*m+3*m;
  return{q:`For which <i>t</i> > 0 does <b>r</b>(<i>t</i>) = ⟨<i>t</i>, 2<i>t</i>, <i>t</i><sup>2</sup>⟩ meet the plane <i>x</i> + <i>y</i> + <i>z</i> = ${c}?`,a:m,ex:`t + 2t + t² = ${c}, so t² + 3t − ${c} = 0 = (t − ${m})(t + ${m+3}).`}}]]},

{id:'3.2',t:'Calculus of vector-valued functions',
q:[
['derivatives of vector functions,dot product','|<b>r</b>(<i>t</i>)| = 5 for every <i>t</i>. What is <b>r</b>(<i>t</i>) · <b>r</b>′(<i>t</i>)?',{n:0},'r · r = 25 is constant; differentiating gives 2r · r′ = 0. A curve on a sphere has velocity perpendicular to its position.'],
['integrals of vector functions,initial value problems','<b>r</b>′(<i>t</i>) = ⟨2<i>t</i>, cos <i>t</i>, <i>e</i><sup><i>t</i></sup>⟩ and <b>r</b>(0) = ⟨1, 0, 0⟩. Find <b>r</b>(π). Give the components separated by commas.',{l:[Math.PI**2+1,0,Math.exp(Math.PI)-1],show:'π² + 1, 0, e<sup>π</sup> − 1'},'Integrate each component: r(t) = ⟨t² + 1, sin t, eᵗ − 1⟩, with constants chosen so that r(0) = ⟨1, 0, 0⟩.'],
['tangent lines,derivatives of vector functions','The tangent line to <b>r</b>(<i>t</i>) = ⟨<i>t</i>, <i>t</i><sup>2</sup>, <i>t</i><sup>3</sup>⟩ at <i>t</i> = 1 is <b>r</b>(1) + <i>s</i><b>r</b>′(1). Find the point on it with <i>s</i> = 1. Give its coordinates separated by commas.',{l:[2,3,4]},'r(1) = (1, 1, 1) and r′(1) = ⟨1, 2, 3⟩, so the point is (2, 3, 4).']],
g:[
['derivatives of vector functions','Derivative of a vector function',()=>{const a=nz(-4,4),b=nz(-3,3),c=nz(-5,5),t=nz(-2,2);
  return{q:`<b>r</b>(<i>t</i>) = ⟨${c1(a)}<i>t</i><sup>2</sup>, ${c1(b)}<i>t</i><sup>3</sup>, ${c1(c)}<i>t</i>⟩. Find <b>r</b>′(${mn(t)}). Give the components separated by commas.`,a:{l:[2*a*t,3*b*t*t,c]},ex:mn(`r′(t) = ⟨${2*a}t, ${3*b}t², ${c}⟩, so r′(${t}) = ⟨${2*a*t}, ${3*b*t*t}, ${c}⟩.`)}}],
['unit tangent vector','Unit tangent vector of a helix',()=>{const[p,q,h]=pk(TR);
  return{q:`Find the unit tangent vector <b>T</b>(0) for <b>r</b>(<i>t</i>) = ⟨${p} cos <i>t</i>, ${p} sin <i>t</i>, ${q}<i>t</i>⟩. Give the components separated by commas.`,a:{l:[0,p/h,q/h],show:`0, ${fr(p,h)}, ${fr(q,h)}`},ex:`r′(t) = ⟨−${p} sin t, ${p} cos t, ${q}⟩, so r′(0) = ⟨0, ${p}, ${q}⟩, of length √(${p*p} + ${q*q}) = ${h}.`}}],
['integrals of vector functions','Integral of a vector function',()=>{const a=R(1,6)*2,b=R(1,4)*3,c=nz(-5,5);
  return{q:`Find ∫<sub>0</sub><sup>1</sup> ⟨${a}<i>t</i>, ${b}<i>t</i><sup>2</sup>, ${mn(c)}⟩ d<i>t</i>. Give the components separated by commas.`,a:{l:[a/2,b/3,c]},ex:mn(`Integrate each component: ⟨${a}/2, ${b}/3, ${c}⟩.`)}}]]},

{id:'3.3',t:'Arc length and curvature',
q:[
['arc length of space curves','Find the length of the helix <b>r</b>(<i>t</i>) = ⟨cos <i>t</i>, sin <i>t</i>, <i>t</i>⟩ for 0 ≤ <i>t</i> ≤ 2π. Give the exact value.',{n:2*Math.PI*Math.SQRT2,show:'2π√2'},'|r′(t)| = |⟨−sin t, cos t, 1⟩| = √2, constant, so L = 2π√2.'],
['curvature','What is the curvature of a circle of radius 4?',{n:.25,show:'1/4'},'A circle of radius a has curvature 1/a everywhere.'],
['curvature','Find the curvature of <i>y</i> = <i>x</i><sup>2</sup> at the origin.',{n:2},'κ = |y″|/(1 + y′²)<sup>3/2</sup> = 2/1 at x = 0.']],
g:[
['arc length of space curves','Arc length of a helix',()=>{const[a,b,c]=pk(TR),T=R(1,4);
  return{q:`Find the length of <b>r</b>(<i>t</i>) = ⟨${a} cos <i>t</i>, ${a} sin <i>t</i>, ${b}<i>t</i>⟩ for 0 ≤ <i>t</i> ≤ ${T}.`,a:c*T,ex:`|r′(t)| = √(${a*a} + ${b*b}) = ${c}, so the length is ${c} · ${T}.`}}],
['arc length of space curves','Arc length of a segment in space',()=>{const[a,b,c,d]=pk(QD),v=sv([a,b,c]),P=rv(3),T=R(1,5);
  return{q:`Find the length of <b>r</b>(<i>t</i>) = (${P.map(mn).join(', ')}) + <i>t</i>${vs(v)} for 0 ≤ <i>t</i> ≤ ${T}.`,a:d*T,ex:`The speed is |${vs(v)}| = ${d}, constant, so the length is ${d} · ${T}.`}}],
['curvature','Curvature of a parabola',()=>{const a=nz(-3,3),c=R(-2,2),v=Math.abs(2*a)/(1+4*a*a*c*c)**1.5;
  return{q:`Find the curvature of <i>y</i> = ${c1(a)}${X}<sup>2</sup> at <i>x</i> = ${mn(c)}. Give 4 significant figures.`,a:v,ex:`κ = |y″|/(1 + y′²)<sup>3/2</sup> with y′ = ${2*a}x and y″ = ${2*a}: ${Math.abs(2*a)}/(1 + ${4*a*a*c*c})<sup>3/2</sup> ≈ ${v.toFixed(5)}.`}}]]},

{id:'3.4',t:'Motion in space',
q:[
['velocity and speed','A particle has position <b>r</b>(<i>t</i>) = ⟨<i>t</i><sup>2</sup>, 2<i>t</i>, ln <i>t</i>⟩. Find its speed at <i>t</i> = 1.',{n:3},'v = ⟨2t, 2, 1/t⟩, which at t = 1 is ⟨2, 2, 1⟩ of length 3.'],
['components of acceleration','For <b>r</b>(<i>t</i>) = ⟨<i>t</i>, <i>t</i><sup>2</sup>⟩, find the tangential component of acceleration at <i>t</i> = 1. Give the exact value or 4 significant figures.',{n:4/Math.sqrt(5),show:'4/√5'},'v = ⟨1, 2t⟩ and a = ⟨0, 2⟩. At t = 1: a<sub>T</sub> = v · a/|v| = 4/√5.'],
['projectile motion','A ball is thrown straight up at 49 m/s (<i>g</i> = 9.8 m/s²). What is its greatest height, in metres?',{n:122.5},'z(t) = 49t − 4.9t² peaks when z′ = 49 − 9.8t = 0, at t = 5: 245 − 122.5.']],
g:[
['velocity and speed','Speed on a helix',()=>{const[p,q,h]=pk([[8,15,17],[6,8,10],[24,7,25],[12,5,13],[4,3,5]]),w=pk([1,2]),A=p/w,arg=w===1?T:`(2${T})`;
  return{q:`A particle moves on <b>r</b>(<i>t</i>) = ⟨${A} cos ${arg}, ${A} sin ${arg}, ${q}<i>t</i>⟩. What is its speed?`,a:h,ex:`v = ⟨−${p} sin ${arg.replace(/<\/?i>/g,'')}, ${p} cos ${arg.replace(/<\/?i>/g,'')}, ${q}⟩, of constant length √(${p*p} + ${q*q}) = ${h}.`}}],
['acceleration','Acceleration from position',()=>{const a=nz(-4,4),b=nz(-5,5),t=nz(-3,3);
  return{q:`<b>r</b>(<i>t</i>) = ⟨<i>t</i><sup>3</sup>, ${c1(a)}<i>t</i><sup>2</sup>, ${c1(b)}<i>t</i>⟩. Find the acceleration <b>a</b>(${mn(t)}). Give the components separated by commas.`,a:{l:[6*t,2*a,0]},ex:mn(`a = r″ = ⟨6t, ${2*a}, 0⟩. At t = ${t}: ⟨${6*t}, ${2*a}, 0⟩.`)}}],
['projectile motion','Projectile range',()=>{const v=R(10,40),j=R(0,2),ang=[30,45,60][j],r=v*v*Math.sin(2*ang*Math.PI/180)/9.8;
  return{q:`A projectile is launched from the ground at ${v} m/s at ${ang}° above the horizontal (<i>g</i> = 9.8 m/s², no air resistance). How far away, in metres, does it land? Give 4 significant figures.`,a:r,ex:`x = ${v} cos ${ang}° · t and z = ${v} sin ${ang}° · t − 4.9t². z = 0 again at t = 2 · ${v} sin ${ang}°/9.8, so the range is ${v}² sin ${2*ang}°/9.8 ≈ ${r.toFixed(3)}.`}}]]}
);
// ---- Chapter 4: Differentiation of functions of several variables ----
SECS.push(
{id:'4.1',t:'Functions of several variables',
q:[
['domain of a function of two variables','The domain of <i>f</i>(<i>x</i>, <i>y</i>) = √(9 − <i>x</i><sup>2</sup> − <i>y</i><sup>2</sup>) is a closed disk. What is its radius?',{n:3},'The root needs 9 − x² − y² ≥ 0, that is x² + y² ≤ 9.'],
['level curves','Find the level curve of <i>f</i>(<i>x</i>, <i>y</i>) = <i>y</i> − <i>x</i><sup>2</sup> through the point (1, 3). Give <i>y</i> as a function of <i>x</i>.',{e:'x^2+2',show:'<i>y</i> = <i>x</i><sup>2</sup> + 2'},'f(1, 3) = 2, so the level curve is y − x² = 2.'],
['level surfaces','The level surface <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> + <i>z</i><sup>2</sup> = 9 of <i>f</i>(<i>x</i>, <i>y</i>, <i>z</i>) = <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> + <i>z</i><sup>2</sup> is a sphere. What is the value of <i>f</i> on the level surface through (1, 2, 4)?',{n:21},'f(1, 2, 4) = 1 + 4 + 16 = 21: the sphere of radius √21.']],
g:[
['functions of two variables','Evaluate a function of two variables',()=>{const a=nz(-4,4),b=nz(-3,3),x=nz(-3,3),y=nz(-3,3);
  return{q:`<i>f</i>(<i>x</i>, <i>y</i>) = ${c1(a)}${X}<sup>2</sup>${Y} ${b<0?'+':'−'} ${Math.abs(b)===1?'':Math.abs(b)}${Y}<sup>2</sup>. Find <i>f</i>(${mn(x)}, ${mn(y)}).`,a:a*x*x*y-b*y*y,ex:mn(`${a}·(${x})²·(${y}) − ${b}·(${y})² = ${a*x*x*y-b*y*y}.`)}}],
['level curves','Level through a point',()=>{const k=R(2,5),p=R(-4,4),q=R(-3,3);
  return{q:`The level curve of <i>f</i>(<i>x</i>, <i>y</i>) = ${X}<sup>2</sup> + ${k}${Y}<sup>2</sup> through (${mn(p)}, ${mn(q)}) is <i>f</i>(<i>x</i>, <i>y</i>) = <i>c</i>. Find <i>c</i>.`,a:p*p+k*q*q,ex:mn(`c = f(${p}, ${q}) = ${p*p} + ${k*q*q} = ${p*p+k*q*q}.`)}}],
['domain of a function of two variables','Area of a domain',()=>{const r=R(1,6);
  return{q:`What is the area of the domain of <i>f</i>(<i>x</i>, <i>y</i>) = √(${r*r} − ${X}<sup>2</sup> − ${Y}<sup>2</sup>)? Give the exact value.`,a:{n:Math.PI*r*r,show:`${r*r===1?'':r*r}π`},ex:`The domain is the disk x² + y² ≤ ${r*r} of radius ${r}.`}}]]},

{id:'4.2',t:'Limits and continuity',
q:[
['limits of functions of two variables','Find lim<sub>(<i>x</i>, <i>y</i>)→(0, 0)</sub> (<i>x</i><sup>2</sup> − <i>y</i><sup>2</sup>)/(<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup>), or type dne if it does not exist.',{w:['dne','does not exist']},'Along the x-axis the quotient is 1; along the y-axis it is −1. Two paths give different limits.'],
['limits of functions of two variables,continuity','Find lim<sub>(<i>x</i>, <i>y</i>)→(1, 2)</sub> (<i>x</i><sup>2</sup> + <i>y</i>)/(<i>x</i> + <i>y</i>).',{n:1},'The function is continuous at (1, 2) (the denominator is 3 ≠ 0), so substitute: 3/3.'],
['limits of functions of two variables,squeeze theorem','Find lim<sub>(<i>x</i>, <i>y</i>)→(0, 0)</sub> <i>xy</i><sup>2</sup>/(<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup>), or type dne if it does not exist.',{n:0},'y²/(x² + y²) ≤ 1, so |xy²/(x² + y²)| ≤ |x| → 0.']],
g:[
['limits of functions of two variables,continuity','Limit by substitution',()=>{const a=R(1,4),b=nz(-3,3),p=R(-3,3),q=R(-3,3),d=p*p+q*q+a;
  return{q:`Find lim<sub>(<i>x</i>, <i>y</i>)→(${mn(p)}, ${mn(q)})</sub> (<i>xy</i> ${b<0?'−':'+'} ${Math.abs(b)})/(${X}<sup>2</sup> + ${Y}<sup>2</sup> + ${a}).`,a:{n:(p*q+b)/d,show:fr(p*q+b,d)},ex:mn(`The denominator is never 0, so the function is continuous: (${p*q} + ${b})/${d} = ${fr(p*q+b,d)}.`)}}],
['limits along paths','Limit along a line',()=>{const m=nz(-4,4);
  return{q:`Find the limit of <i>f</i>(<i>x</i>, <i>y</i>) = <i>xy</i>/(${X}<sup>2</sup> + ${Y}<sup>2</sup>) as (<i>x</i>, <i>y</i>) → (0, 0) along the line <i>y</i> = ${c1(m)}${X}.`,a:{n:m/(1+m*m),show:fr(m,1+m*m)},ex:`On y = ${m}x: ${m}x²/((1 + ${m*m})x²) = ${fr(m,1+m*m)}. Different lines give different values, so the two-variable limit does not exist.`}}],
['limits along paths','Limit along a parabola',()=>{const k=nz(-3,3);
  return{q:`Find the limit of <i>f</i>(<i>x</i>, <i>y</i>) = ${X}<sup>2</sup><i>y</i>/(${X}<sup>4</sup> + ${Y}<sup>2</sup>) as (<i>x</i>, <i>y</i>) → (0, 0) along the parabola <i>y</i> = ${c1(k)}${X}<sup>2</sup>.`,a:{n:k/(1+k*k),show:fr(k,1+k*k)},ex:`On y = ${k}x²: ${k}x⁴/((1 + ${k*k})x⁴) = ${fr(k,1+k*k)}. Along every straight line the limit is 0, yet along parabolas it is not: the limit does not exist.`}}]]},

{id:'4.3',t:'Partial derivatives',
q:[
['partial derivatives','Find ∂<i>f</i>/∂<i>x</i> for <i>f</i>(<i>x</i>, <i>y</i>) = <i>x</i><sup>2</sup><i>y</i><sup>3</sup> + <i>e</i><sup><i>xy</i></sup>.',{e:'2x y^3+y e^(x y)',v:'x,y',d:[-1.5,1.5],show:'2<i>xy</i><sup>3</sup> + <i>ye</i><sup><i>xy</i></sup>'},'Treat y as a constant; the chain rule gives the y in front of e<sup>xy</sup>.'],
['mixed partial derivatives','Find ∂<sup>2</sup><i>f</i>/∂<i>x</i>∂<i>y</i> for <i>f</i>(<i>x</i>, <i>y</i>) = sin(<i>xy</i>).',{e:'cos(x y)-x y sin(x y)',v:'x,y',show:'cos(<i>xy</i>) − <i>xy</i> sin(<i>xy</i>)'},'f<sub>x</sub> = y cos(xy). Differentiate in y by the product rule: cos(xy) − xy sin(xy). Clairaut: the order does not matter.'],
['laplace\'s equation,second partial derivatives','For <i>f</i>(<i>x</i>, <i>y</i>) = ln(<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup>), find <i>f<sub>xx</sub></i> + <i>f<sub>yy</sub></i> at (1, 2).',{n:0},'f<sub>xx</sub> = 2(y² − x²)/(x² + y²)² and f<sub>yy</sub> = 2(x² − y²)/(x² + y²)². They cancel: f is harmonic.']],
g:[
['partial derivatives,gradient','Partial derivative',()=>{let a=R(2,6),x=R(1,4),y=R(1,4);return{q:`f(x, y) = ${a}x²y. Find ∂f/∂x at (${x}, ${y}).`,a:2*a*x*y,ex:`Treat y as constant: ∂f/∂x = ${2*a}xy = ${2*a*x*y}.`}},'mvc-g17vdmxf'],
['partial derivatives','Partial derivative in y of a product of powers',()=>{const a=R(1,4),b=R(2,4),p=R(-2,3),q=R(1,3);
  return{q:`<i>f</i>(<i>x</i>, <i>y</i>) = ${X}<sup>${a}</sup>${Y}<sup>${b}</sup>. Find ∂<i>f</i>/∂<i>y</i> at (${mn(p)}, ${q}).`,a:b*p**a*q**(b-1),ex:mn(`∂f/∂y = ${b}x<sup>${a}</sup>y<sup>${b-1}</sup> = ${b}·(${p})<sup>${a}</sup>·${q}<sup>${b-1}</sup> = ${b*p**a*q**(b-1)}.`)}}],
['mixed partial derivatives','Second partial derivative',()=>{const a=nz(-3,3),b=nz(-5,5),p=R(-2,2),q=R(-2,2);
  return{q:`<i>f</i>(<i>x</i>, <i>y</i>) = ${c1(a)}${X}<sup>3</sup>${Y}<sup>2</sup> ${b<0?'−':'+'} ${Math.abs(b)===1?'':Math.abs(b)}<i>xy</i>. Find <i>f<sub>xy</sub></i>(${mn(p)}, ${mn(q)}).`,a:6*a*p*p*q+b,ex:mn(`f<sub>x</sub> = ${3*a}x²y² + ${b}y, then f<sub>xy</sub> = ${6*a}x²y + ${b} = ${6*a*p*p*q+b}.`)}}]]},

{id:'4.4',t:'Tangent planes and linear approximations',
q:[
['tangent planes','The tangent plane to the sphere <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> + <i>z</i><sup>2</sup> = 9 at (1, 2, 2) is <i>x</i> + 2<i>y</i> + 2<i>z</i> = <i>d</i>. Find <i>d</i>.',{n:9},'The normal is ∇(x² + y² + z²) = ⟨2, 4, 4⟩, parallel to ⟨1, 2, 2⟩. Substitute the point: 1 + 4 + 4.'],
['linear approximation','Find the linearization of <i>f</i>(<i>x</i>, <i>y</i>) = <i>e</i><sup><i>x</i></sup> cos <i>y</i> at (0, 0). Give <i>L</i>(<i>x</i>, <i>y</i>).',{e:'1+x',v:'x,y',show:'1 + <i>x</i>'},'f(0, 0) = 1, f<sub>x</sub>(0, 0) = 1 and f<sub>y</sub>(0, 0) = −sin 0 = 0.'],
['differentials,error estimates','The volume of a cylinder is <i>V</i> = π<i>r</i><sup>2</sup><i>h</i>. If <i>r</i> and <i>h</i> are each measured with at most 1% error, about what is the largest percentage error in <i>V</i>?',{n:3},'dV/V = 2 dr/r + dh/h, so the error is at most 2(1%) + 1%.']],
g:[
['tangent planes','Tangent plane to a graph',()=>{const p=R(-3,3),q=R(-3,3);
  return{q:`Find the tangent plane to <i>z</i> = ${X}<sup>2</sup> + ${Y}<sup>2</sup> at (${mn(p)}, ${mn(q)}, ${p*p+q*q}). Give <i>z</i> in terms of <i>x</i> and <i>y</i>.`,a:{e:`${2*p}(x-(${p}))+${2*q}(y-(${q}))+${p*p+q*q}`,v:'x,y',show:lin([[2*p,X],[2*q,Y],[-(p*p+q*q),'']])},ex:mn(`z<sub>x</sub> = 2x = ${2*p} and z<sub>y</sub> = 2y = ${2*q}: z = ${p*p+q*q} + ${2*p}(x − ${p}) + ${2*q}(y − ${q}).`)}}],
['linear approximation','Linear approximation of a distance',()=>{const[a,b,c]=pk(TR),v=c+(a*.1-b*.1)/c;
  return{q:`Use the linearization of <i>f</i>(<i>x</i>, <i>y</i>) = √(${X}<sup>2</sup> + ${Y}<sup>2</sup>) at (${a}, ${b}) to estimate <i>f</i>(${a+.1}, ${b-.1}).`,a:{n:v,tol:1e-6},ex:`f(${a}, ${b}) = ${c}, f<sub>x</sub> = x/f = ${fr(a,c)}, f<sub>y</sub> = ${fr(b,c)}. So f ≈ ${c} + ${fr(a,c)}(0.1) − ${fr(b,c)}(0.1) = ${+v.toFixed(6)}.`}}],
['differentials','Total differential',()=>{const x=R(1,5),y=R(1,5),dx=pk([.1,.2,-.1]),dy=pk([.1,-.2,.05]),v=2*x*y*dx+x*x*dy;
  return{q:`<i>z</i> = ${X}<sup>2</sup>${Y}. Find the differential d<i>z</i> at (${x}, ${y}) when d<i>x</i> = ${mn(dx)} and d<i>y</i> = ${mn(dy)}.`,a:{n:v,tol:1e-6},ex:mn(`dz = 2xy dx + x² dy = ${2*x*y}(${dx}) + ${x*x}(${dy}) = ${+v.toFixed(6)}.`)}}]]},

{id:'4.5',t:'The chain rule',
q:[
['implicit differentiation,partial derivatives','<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> + <i>z</i><sup>2</sup> = 9 defines <i>z</i> near (1, 2, 2). Find ∂<i>z</i>/∂<i>x</i> there.',{n:-.5,show:'−1/2'},'∂z/∂x = −F<sub>x</sub>/F<sub>z</sub> = −2x/(2z) = −1/2.'],
['chain rule','Find d/d<i>t</i> of <i>f</i>(<i>t</i>, <i>t</i><sup>2</sup>) at <i>t</i> = 1, where <i>f</i>(<i>x</i>, <i>y</i>) = <i>xe</i><sup><i>y</i></sup>.',{n:3*Math.E,show:'3<i>e</i>'},'df/dt = f<sub>x</sub> · 1 + f<sub>y</sub> · 2t = e<sup>y</sup> + xe<sup>y</sup> · 2t. At t = 1 (x = 1, y = 1): e + 2e.'],
['chain rule','<i>w</i> = <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> + <i>z</i><sup>2</sup> with <i>x</i> = cos <i>t</i>, <i>y</i> = sin <i>t</i>, <i>z</i> = <i>t</i>. Find d<i>w</i>/d<i>t</i>.',{e:'2t',v:'t',show:'2<i>t</i>'},'2x(−sin t) + 2y cos t + 2z · 1 = −2 sin t cos t + 2 sin t cos t + 2t.']],
g:[
['chain rule','Chain rule with one parameter',()=>{const a=nz(-3,3),b=nz(-3,3),t=nz(-2,2),v=2*a*a*t+9*a*b*t*t;
  return{q:`<i>z</i> = ${X}<sup>2</sup> + 3<i>xy</i>, with <i>x</i> = ${c1(a)}${T} and <i>y</i> = ${c1(b)}${T}<sup>2</sup>. Find d<i>z</i>/d<i>t</i> at <i>t</i> = ${mn(t)}.`,a:v,ex:mn(`dz/dt = (2x + 3y)(${a}) + 3x(${2*b}t). At t = ${t}: x = ${a*t}, y = ${b*t*t}, giving ${v}.`)}}],
['chain rule','Chain rule with two parameters',()=>{const s=R(-2,2),t=R(-2,2),x=s*s+t,y=s*t,v=y*2*s+x*t;
  return{q:`<i>z</i> = <i>xy</i>, with <i>x</i> = <i>s</i><sup>2</sup> + <i>t</i> and <i>y</i> = <i>st</i>. Find ∂<i>z</i>/∂<i>s</i> at (<i>s</i>, <i>t</i>) = (${mn(s)}, ${mn(t)}).`,a:v,ex:mn(`∂z/∂s = y · 2s + x · t. At the point x = ${x} and y = ${y}: ${y}·${2*s} + ${x}·${t} = ${v}.`)}}],
['implicit differentiation','Implicit derivative from two variables',()=>{let p,q,a,Fx,Fy;do{p=nz(-2,2);q=nz(-2,2);a=nz(-3,3);Fx=3*p*p+a*q;Fy=a*p+3*q*q}while(!Fy);const c=p**3+a*p*q+q**3;
  return{q:`The point (${mn(p)}, ${mn(q)}) is on the curve ${X}<sup>3</sup> ${a<0?'−':'+'} ${Math.abs(a)===1?'':Math.abs(a)}<i>xy</i> + ${Y}<sup>3</sup> = ${mn(c)}. Find d<i>y</i>/d<i>x</i> there.`,a:{n:-Fx/Fy,show:fr(-Fx,Fy)},ex:mn(`dy/dx = −F<sub>x</sub>/F<sub>y</sub> = −(3x² + ${a}y)/(${a}x + 3y²) = −(${Fx})/(${Fy}) = ${fr(-Fx,Fy)}.`)}}]]},

{id:'4.6',t:'Directional derivatives and the gradient',
q:[
['gradient,derivative','The gradient of <i>f</i> at a point is perpendicular to the level curve through that point. For <i>f</i>(<i>x</i>, <i>y</i>) = <i>x</i><sup>2</sup> + 2<i>y</i><sup>2</sup>, use this to find the slope of the level curve through (2, 1) at that point.',{n:-1},'∇f(2, 1) = ⟨4, 4⟩. The tangent to the level curve is perpendicular to it, so its slope is −f<sub>x</sub>/f<sub>y</sub> = −1. Moving along a level curve does not change f.','mvc-h1x8hi'],
['gradient,steepest descent','In which direction does <i>f</i>(<i>x</i>, <i>y</i>) = <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> decrease fastest at (1, 2)? Give the unit vector\'s components separated by a comma.',{l:[-1/Math.sqrt(5),-2/Math.sqrt(5)],show:'−1/√5, −2/√5'},'Fastest decrease is along −∇f = ⟨−2, −4⟩; divide by its length 2√5.'],
['tangent planes,gradient','The tangent plane to <i>xyz</i> = 6 at (1, 2, 3) is 6<i>x</i> + 3<i>y</i> + 2<i>z</i> = <i>d</i>. Find <i>d</i>.',{n:18},'∇(xyz) = ⟨yz, xz, xy⟩ = ⟨6, 3, 2⟩ at the point, a normal. Substitute: 6 + 6 + 6.']],
g:[
['gradient','Gradient at a point',()=>{const a=nz(-3,3),b=nz(-2,2),p=R(-2,2),q=R(-2,2);
  return{q:`Find ∇<i>f</i>(${mn(p)}, ${mn(q)}) for <i>f</i>(<i>x</i>, <i>y</i>) = ${c1(a)}${X}<sup>2</sup>${Y} ${b<0?'−':'+'} ${Math.abs(b)===1?'':Math.abs(b)}${Y}<sup>3</sup>. Give the components separated by a comma.`,a:{l:[2*a*p*q,a*p*p+3*b*q*q]},ex:mn(`∇f = ⟨${2*a}xy, ${a}x² + ${3*b}y²⟩ = ⟨${2*a*p*q}, ${a*p*p+3*b*q*q}⟩.`)}}],
['directional derivatives,gradient','Directional derivative',()=>{const p=R(-3,3),q=R(-3,3),[u1,u2,h]=pk([[3,4,5],[4,3,5],[5,12,13],[12,5,13]]),s1=pk([1,-1]),s2=pk([1,-1]),g=[2*p+q,p+2*q],v=(g[0]*s1*u1+g[1]*s2*u2)/h;
  return{q:`Find the directional derivative of <i>f</i>(<i>x</i>, <i>y</i>) = ${X}<sup>2</sup> + <i>xy</i> + ${Y}<sup>2</sup> at (${mn(p)}, ${mn(q)}) in the direction of ${vs([s1*u1,s2*u2])}.`,a:{n:v,show:fr(g[0]*s1*u1+g[1]*s2*u2,h)},ex:mn(`∇f = ⟨2x + y, x + 2y⟩ = ⟨${g[0]}, ${g[1]}⟩. The unit direction is ⟨${s1*u1}, ${s2*u2}⟩/${h}. Dot product: ${fr(g[0]*s1*u1+g[1]*s2*u2,h)}.`)}}],
['gradient,maximum rate of change','Maximum rate of increase',()=>{const a=nz(-5,5),b=nz(-3,3),p=R(-3,3),q=R(-3,3),g=[a,2*b*q],n=g[0]**2+g[1]**2;
  return{q:`What is the maximum rate of increase of <i>f</i>(<i>x</i>, <i>y</i>) = ${c1(a)}${X} ${b<0?'−':'+'} ${Math.abs(b)===1?'':Math.abs(b)}${Y}<sup>2</sup> at (${mn(p)}, ${mn(q)})? Give the exact value or 4 significant figures.`,a:{n:Math.sqrt(n),show:sq(n)},ex:mn(`It is |∇f| = |⟨${a}, ${2*b}y⟩| = |⟨${g[0]}, ${g[1]}⟩| = √${n}.`)}}]]},

{id:'4.7',t:'Maxima/minima problems',
q:[
['critical points,second derivative test','<i>f</i>(<i>x</i>, <i>y</i>) = <i>xy</i> has a critical point at the origin. Is it a local maximum, a local minimum or a saddle point?',{w:['saddle point','saddle','a saddle point','a saddle'],show:'saddle point'},'D = f<sub>xx</sub>f<sub>yy</sub> − f<sub>xy</sub>² = 0 · 0 − 1 < 0. Indeed xy is positive in two quadrants and negative in the other two.'],
['optimization','An open-topped box with a square base is made from 12 m² of material. What is the largest volume it can have, in m³?',{n:4},'With base x and height h: x² + 4xh = 12 and V = x²h = x(12 − x²)/4. V′ = (12 − 3x²)/4 = 0 at x = 2, so h = 1 and V = 4.'],
['optimization,distance to a plane','Find the point of the plane <i>x</i> + 2<i>y</i> + 2<i>z</i> = 9 closest to the origin. Give its coordinates separated by commas.',{l:[1,2,2]},'Minimising x² + y² + z² on the plane, the closest point is along the normal: t⟨1, 2, 2⟩ with 9t = 9.']],
g:[
['critical points','Critical point of a quadratic',()=>{let a,b;do{a=R(-3,3);b=R(1,4)}while(4*b-a*a<=0);const p=R(-3,3),q=R(-3,3),c=-(2*p+a*q),d=-(a*p+2*b*q);
  const f=`${X}<sup>2</sup>${a?` ${a<0?'−':'+'} ${Math.abs(a)===1?'':Math.abs(a)}<i>xy</i>`:''} + ${b===1?'':b}${Y}<sup>2</sup>${c?` ${c<0?'−':'+'} ${Math.abs(c)===1?'':Math.abs(c)}${X}`:''}${d?` ${d<0?'−':'+'} ${Math.abs(d)===1?'':Math.abs(d)}${Y}`:''}`;
  return{q:`Find the critical point of <i>f</i>(<i>x</i>, <i>y</i>) = ${f}. Give <i>x</i>, <i>y</i> separated by a comma.`,a:{l:[p,q]},ex:`Solve f<sub>x</sub> = ${lin([[2,'x'],[a,'y'],[c,'']])} = 0 and f<sub>y</sub> = ${lin([[a,'x'],[2*b,'y'],[d,'']])} = 0: (${mn(p)}, ${mn(q)}).`}}],
['second derivative test','Second derivative test',()=>{const m=R(1,4),s=pk([1,-1]),k=m*m;
  return{q:`<i>f</i>(<i>x</i>, <i>y</i>) = ${X}<sup>3</sup> − ${3*k}${X} + ${Y}<sup>2</sup> has a critical point at (${mn(s*m)}, 0). Is it a local maximum, a local minimum or a saddle point?`,a:s>0?{w:['local minimum','minimum','local min','min'],show:'local minimum'}:{w:['saddle point','saddle','a saddle point'],show:'saddle point'},
  ex:`f<sub>xx</sub> = 6x = ${mn(6*s*m)}, f<sub>yy</sub> = 2, f<sub>xy</sub> = 0, so D = ${mn(12*s*m)}. ${s>0?'D > 0 and f<sub>xx</sub> > 0: a local minimum.':'D < 0: a saddle point.'}`}}],
['absolute extrema','Absolute maximum on a rectangle',()=>{const a=R(1,4),b=R(1,6),c=R(1,4),f=(x,y)=>x*x+y*y-2*a*x,M=Math.max(f(0,0),f(b,0),f(0,c),f(b,c));
  return{q:`Find the absolute maximum value of <i>f</i>(<i>x</i>, <i>y</i>) = ${X}<sup>2</sup> + ${Y}<sup>2</sup> − ${2*a}${X} on the rectangle 0 ≤ <i>x</i> ≤ ${b}, 0 ≤ <i>y</i> ≤ ${c}.`,a:M,ex:`The only critical point, (${a}, 0), is a minimum. On the edges f is a parabola in one variable, largest at an end, so compare the corners: ${[[0,0],[b,0],[0,c],[b,c]].map(([x,y])=>`f(${x}, ${y}) = ${mn(f(x,y))}`).join(', ')}.`}}]]},

{id:'4.8',t:'Lagrange multipliers',
q:[
['Lagrange multipliers,optimization,gradient','Maximise <i>xy</i> subject to <i>x</i> + <i>y</i> = 10 by Lagrange multipliers. What is λ at the maximum?',{n:5},'At a constrained optimum ∇f and ∇g are parallel: ⟨y, x⟩ = λ⟨1, 1⟩, otherwise one could move along the constraint and improve f. So x = y = 5 and λ = 5.','mvc-18a7k3u'],
['Lagrange multipliers','Find the maximum of <i>x</i><sup>2</sup><i>y</i> on the circle <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> = 3.',{n:2},'⟨2xy, x²⟩ = λ⟨2x, 2y⟩. With x ≠ 0, λ = y and x² = 2y². On the circle 3y² = 3, so y = 1 (for a maximum) and x² = 2: f = 2.'],
['Lagrange multipliers,interpreting λ','The maximum of <i>xy</i> on <i>x</i> + <i>y</i> = <i>c</i> has λ = 5 at <i>c</i> = 10. Use λ to estimate how much the maximum rises when <i>c</i> goes from 10 to 10.1.',{n:.5,tol:1e-6},'λ is the rate of change of the optimal value with c: ≈ 5 · 0.1. (Exactly: 10.1²/4 − 25 = 0.5025.)']],
g:[
['Lagrange multipliers','Lagrange with a linear constraint',()=>{const p=R(1,4),q=R(1,4),c=2*p*q*R(1,3);
  return{q:`Find the maximum of <i>xy</i> subject to ${c1(p)}${X} + ${c1(q)}${Y} = ${c} (with <i>x</i>, <i>y</i> > 0).`,a:{n:c*c/(4*p*q),show:fr(c*c,4*p*q)},ex:`⟨y, x⟩ = λ⟨${p}, ${q}⟩ gives ${p}x = ${q}y = c/2, so x = ${fr(c,2*p)}, y = ${fr(c,2*q)}, and xy = ${fr(c*c,4*p*q)}.`}}],
['Lagrange multipliers','Extreme value on a circle',()=>{const[a,b,h]=pk(TR),r=R(1,4),sa=pk([1,-1]),sb=pk([1,-1]);
  return{q:`Find the maximum of <i>f</i>(<i>x</i>, <i>y</i>) = ${mn(sa*a)}${X} ${sb<0?'−':'+'} ${b}${Y} on the circle ${X}<sup>2</sup> + ${Y}<sup>2</sup> = ${r*r}.`,a:r*h,ex:`∇f = λ∇g puts (x, y) along ⟨${sa*a}, ${sb*b}⟩: (x, y) = ${r}⟨${sa*a}, ${sb*b}⟩/${h}. Then f = ${r}(${a*a} + ${b*b})/${h} = ${r*h}.`.replace(/-/g,'−')}}],
['Lagrange multipliers,distance to a line','Closest approach to a line',()=>{const a=nz(-4,4),b=nz(-4,4),c=nz(-6,6);
  return{q:`Find the minimum of ${X}<sup>2</sup> + ${Y}<sup>2</sup> subject to ${c1(a)}${X} ${b<0?'−':'+'} ${Math.abs(b)===1?'':Math.abs(b)}${Y} = ${mn(c)}.`,a:{n:c*c/(a*a+b*b),show:fr(c*c,a*a+b*b)},ex:mn(`⟨2x, 2y⟩ = λ⟨${a}, ${b}⟩ puts (x, y) = t⟨${a}, ${b}⟩, with t = ${c}/${a*a+b*b}. Then x² + y² = t²(${a*a+b*b}) = ${fr(c*c,a*a+b*b)}.`)}}]]}
);
// ---- Chapter 5: Multiple integration ----
SECS.push(
{id:'5.1',t:'Double integrals over rectangular regions',
q:[
['iterated integrals,fubini\'s theorem','Evaluate ∫<sub>0</sub><sup>π</sup> ∫<sub>0</sub><sup>π/2</sup> sin <i>x</i> cos <i>y</i> d<i>y</i> d<i>x</i>.',{n:2},'The integrand is a product, so the integral is (∫₀<sup>π</sup> sin x dx)(∫₀<sup>π/2</sup> cos y dy) = 2 · 1.'],
['volume by double integrals','Find the volume under <i>z</i> = 4 − <i>x</i> − <i>y</i> over the rectangle [0, 1] × [0, 2].',{n:5},'∫₀¹∫₀² (4 − x − y) dy dx = ∫₀¹ (8 − 2x − 2) dx = 6 − 1 = 5.'],
['iterated integrals','Evaluate ∫<sub>0</sub><sup>1</sup> ∫<sub>0</sub><sup>1</sup> <i>xe</i><sup><i>xy</i></sup> d<i>y</i> d<i>x</i>. Give the exact value.',{n:Math.E-2,show:'<i>e</i> − 2'},'Integrate in y first: ∫₀¹ xe<sup>xy</sup> dy = e<sup>x</sup> − 1. Then ∫₀¹ (eˣ − 1) dx = e − 2. (In the other order it is much harder.)']],
g:[
['iterated integrals','Iterated integral of a polynomial',()=>{const a=R(1,3),b=R(1,4),c=R(1,5),v=b*a**3/3+c*a*b*b/2;
  return{q:`Evaluate ∫<sub>0</sub><sup>${a}</sup> ∫<sub>0</sub><sup>${b}</sup> (${X}<sup>2</sup> + ${c}${Y}) d<i>y</i> d<i>x</i>.`,a:{n:v,show:fr(2*b*a**3+3*c*a*b*b,6)},ex:`Inner: ∫₀<sup>${b}</sup> (x² + ${c}y) dy = ${b}x² + ${fr(c*b*b,2)}. Outer: ${b}·${a}³/3 + ${fr(c*b*b,2)}·${a} = ${fr(2*b*a**3+3*c*a*b*b,6)}.`}}],
['fubini\'s theorem','Fubini with a product',()=>{const m=R(1,3),n=R(1,3),a=R(1,3),b=R(1,3),p=a**(m+1)*b**(n+1),q=(m+1)*(n+1);
  return{q:`Evaluate ∬<sub><i>R</i></sub> ${X}<sup>${m}</sup>${Y}<sup>${n}</sup> d<i>A</i> over <i>R</i> = [0, ${a}] × [0, ${b}].`,a:{n:p/q,show:fr(p,q)},ex:`It splits: (∫₀<sup>${a}</sup> x<sup>${m}</sup> dx)(∫₀<sup>${b}</sup> y<sup>${n}</sup> dy) = (${fr(a**(m+1),m+1)})(${fr(b**(n+1),n+1)}) = ${fr(p,q)}.`}}],
['average value of a function of two variables','Average value over a rectangle',()=>{const a=R(1,6),b=R(1,6),k=R(1,4);
  return{q:`Find the average value of <i>f</i>(<i>x</i>, <i>y</i>) = ${X} + ${k}${Y} over [0, ${a}] × [0, ${b}].`,a:{n:a/2+k*b/2,show:fr(a+k*b,2)},ex:`(1/(${a}·${b}))∬(x + ${k}y) dA = ${a}/2 + ${k}·${b}/2 = ${fr(a+k*b,2)}.`}}]]},

{id:'5.2',t:'Double integrals over general regions',
q:[
['reversing the order of integration','Evaluate ∫<sub>0</sub><sup>1</sup> ∫<sub><i>x</i></sub><sup>1</sup> sin(<i>y</i><sup>2</sup>) d<i>y</i> d<i>x</i>. Give the exact value or 4 significant figures.',{n:(1-Math.cos(1))/2,show:'(1 − cos 1)/2'},'sin(y²) has no elementary antiderivative, so reverse the order: the region is 0 ≤ x ≤ y ≤ 1, giving ∫₀¹ y sin(y²) dy = (1 − cos 1)/2.'],
['area by double integrals','Use a double integral to find the area of the region bounded by <i>y</i> = √<i>x</i>, <i>y</i> = 0 and <i>x</i> = 4.',{n:16/3,show:'16/3'},'∫₀⁴∫₀<sup>√x</sup> dy dx = ∫₀⁴ √x dx = 16/3.'],
['double integrals over general regions','Evaluate ∬<sub><i>D</i></sub> (<i>x</i> + <i>y</i>) d<i>A</i>, where <i>D</i> is the triangle with vertices (0, 0), (1, 0) and (0, 1).',{n:1/3,show:'1/3'},'∫₀¹∫₀<sup>1−x</sup> (x + y) dy dx = ∫₀¹ (x(1 − x) + (1 − x)²/2) dx = 1/6 + 1/6.']],
g:[
['double integrals over general regions','Integral over a triangle',()=>{const k=R(1,4)*2,a=R(1,3);
  return{q:`Evaluate ∫<sub>0</sub><sup>${a}</sup> ∫<sub>0</sub><sup><i>x</i></sup> ${k}<i>xy</i> d<i>y</i> d<i>x</i>.`,a:{n:k*a**4/8,show:fr(k*a**4,8)},ex:`Inner: ∫₀ˣ ${k}xy dy = ${fr(k,2)}x³. Outer: ${fr(k,2)} · ${a}⁴/4 = ${fr(k*a**4,8)}.`}}],
['volume by double integrals,double integrals over general regions','Volume over a region between curves',()=>{const m=R(1,4);
  return{q:`Find the volume under <i>z</i> = ${X} over the region between <i>y</i> = ${X}<sup>2</sup> and <i>y</i> = ${m}${X}.`,a:{n:m**4/12,show:fr(m**4,12)},ex:`The curves meet at 0 and ${m}: ∫₀<sup>${m}</sup>∫<sub>x²</sub><sup>${m}x</sup> x dy dx = ∫₀<sup>${m}</sup> (${m}x² − x³) dx = ${fr(m**4,3)} − ${fr(m**4,4)} = ${fr(m**4,12)}.`}}],
['reversing the order of integration','Reversing the order of integration',()=>{const a=R(1,2);
  return{q:`Evaluate ∫<sub>0</sub><sup>${a}</sup> ∫<sub><i>y</i></sub><sup>${a}</sup> <i>e</i><sup>${X}<sup>2</sup></sup> d<i>x</i> d<i>y</i>. Give the exact value or 4 significant figures.`,a:{n:(Math.exp(a*a)-1)/2,show:`(<i>e</i><sup>${a*a}</sup> − 1)/2`},ex:`Reverse the order: 0 ≤ y ≤ x ≤ ${a}, so it is ∫₀<sup>${a}</sup> xe<sup>x²</sup> dx = (e<sup>${a*a}</sup> − 1)/2.`}}]]},

{id:'5.3',t:'Double integrals in polar coordinates',
q:[
['polar double integrals,gaussian integral','Using ∬ <i>e</i><sup>−(<i>x</i>²+<i>y</i>²)</sup> d<i>A</i> over the whole plane in polar coordinates, find ∫<sub>−∞</sub><sup>∞</sup> <i>e</i><sup>−<i>x</i><sup>2</sup></sup> d<i>x</i>. Give the exact value.',{n:Math.sqrt(Math.PI),show:'√π'},'The plane integral is ∫₀<sup>2π</sup>∫₀<sup>∞</sup> e<sup>−r²</sup> r dr dθ = π, and it equals the square of the one-variable integral.'],
['polar double integrals,area','Find the area inside the circle <i>r</i> = 2 cos θ by a polar double integral.',{n:Math.PI,show:'π'},'∫<sub>−π/2</sub><sup>π/2</sup>∫₀<sup>2cos θ</sup> r dr dθ = ∫ 2cos²θ dθ = π. It is the circle of radius 1 centred at (1, 0).'],
['polar double integrals','Evaluate ∬ 1/(<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup>) d<i>A</i> over the annulus 1 ≤ <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> ≤ 4. Give the exact value.',{n:2*Math.PI*Math.LN2,show:'2π ln 2'},'∫₀<sup>2π</sup>∫₁² (1/r²) r dr dθ = 2π ln 2.']],
g:[
['polar double integrals','Integral of r squared over a disk',()=>{const a=R(1,4);
  return{q:`Evaluate ∬<sub><i>D</i></sub> (${X}<sup>2</sup> + ${Y}<sup>2</sup>) d<i>A</i> over the disk ${X}<sup>2</sup> + ${Y}<sup>2</sup> ≤ ${a*a}. Give the exact value.`,a:{n:Math.PI*a**4/2,show:piF(a**4,2)},ex:`∫₀<sup>2π</sup>∫₀<sup>${a}</sup> r² · r dr dθ = 2π · ${a}⁴/4 = ${piF(a**4,2)}.`}}],
['polar double integrals','Gaussian over a disk',()=>{const a=R(1,3);
  return{q:`Evaluate ∬<sub><i>D</i></sub> <i>e</i><sup>−(${X}<sup>2</sup> + ${Y}<sup>2</sup>)</sup> d<i>A</i> over the disk of radius ${a} centred at the origin. Give the exact value or 4 significant figures.`,a:{n:Math.PI*(1-Math.exp(-a*a)),show:`π(1 − <i>e</i><sup>−${a*a}</sup>)`},ex:`∫₀<sup>2π</sup>∫₀<sup>${a}</sup> e<sup>−r²</sup> r dr dθ = 2π · (1 − e<sup>−${a*a}</sup>)/2.`}}],
['polar double integrals,volume by double integrals','Volume of a cone in polar coordinates',()=>{const a=R(1,4),h=R(1,6)*3;
  return{q:`Find the volume under <i>z</i> = ${h} − ${fr(h,a)}√(${X}<sup>2</sup> + ${Y}<sup>2</sup>) and above the disk ${X}<sup>2</sup> + ${Y}<sup>2</sup> ≤ ${a*a}. Give the exact value.`.replace(' 1√',' √'),a:{n:Math.PI*a*a*h/3,show:piF(a*a*h,3)},ex:`In polar coordinates z = ${h} − ${fr(h,a)}r: ∫₀<sup>2π</sup>∫₀<sup>${a}</sup> (${h} − ${fr(h,a)}r) r dr dθ = 2π(${fr(h*a*a,2)} − ${fr(h*a*a,3)}) = ${piF(a*a*h,3)}, the cone volume πa²h/3.`}}]]},

{id:'5.4',t:'Triple integrals',
q:[
['triple integrals','Evaluate ∫<sub>0</sub><sup>1</sup> ∫<sub>0</sub><sup><i>x</i></sup> ∫<sub>0</sub><sup><i>y</i></sup> d<i>z</i> d<i>y</i> d<i>x</i>.',{n:1/6,show:'1/6'},'∫₀ʸ dz = y, ∫₀ˣ y dy = x²/2, ∫₀¹ x²/2 dx = 1/6: the volume of the region 0 ≤ z ≤ y ≤ x ≤ 1.'],
['triple integrals','Evaluate ∭ <i>x</i><sup>2</sup> d<i>V</i> over the unit cube [0, 1]<sup>3</sup>.',{n:1/3,show:'1/3'},'∫₀¹ x² dx · 1 · 1 = 1/3.'],
['triple integrals,mass','The cube [0, 1]<sup>3</sup> has density δ(<i>x</i>, <i>y</i>, <i>z</i>) = <i>x</i> + <i>y</i> + <i>z</i>. Find its mass.',{n:1.5,show:'3/2'},'Each of x, y, z integrates to 1/2 over the cube, so the mass is 3/2.']],
g:[
['triple integrals','Triple integral over a box',()=>{const a=R(1,3),b=R(1,3),c=R(1,4);
  return{q:`Evaluate ∭<sub><i>B</i></sub> (${X} + ${Y} + ${Z}) d<i>V</i> over the box [0, ${a}] × [0, ${b}] × [0, ${c}].`,a:{n:a*b*c*(a+b+c)/2,show:fr(a*b*c*(a+b+c),2)},ex:`∭x dV = (${a}²/2)·${b}·${c}, and likewise for y and z: total ${a*b*c}(${a} + ${b} + ${c})/2 = ${fr(a*b*c*(a+b+c),2)}.`}}],
['triple integrals,volume','Volume of a tetrahedron',()=>{const a=R(1,6),b=R(1,6),c=R(1,6);
  return{q:`Find the volume of the solid in the first octant under the plane ${X}/${a} + ${Y}/${b} + ${Z}/${c} = 1.`.replace(/\/1(?![\d])/g,''),a:{n:a*b*c/6,show:fr(a*b*c,6)},ex:`It is a tetrahedron with legs ${a}, ${b}, ${c}: ∫₀<sup>${a}</sup>∫₀<sup>${b}(1 − x/${a})</sup> ${c}(1 − x/${a} − y/${b}) dy dx = ${a}·${b}·${c}/6.`}}],
['triple integrals','Triple integral of a product',()=>{const a=R(1,3),b=R(1,3),c=R(1,3);
  return{q:`Evaluate ∭ <i>xyz</i> d<i>V</i> over the box [0, ${a}] × [0, ${b}] × [0, ${c}].`,a:{n:(a*b*c)**2/8,show:fr((a*b*c)**2,8)},ex:`It splits: (${a}²/2)(${b}²/2)(${c}²/2) = ${fr((a*b*c)**2,8)}.`}}]]},

{id:'5.5',t:'Triple integrals in cylindrical and spherical coordinates',
q:[
['spherical coordinates,triple integrals','Find the volume of the ball of radius 2 using spherical coordinates. Give the exact value.',{n:32*Math.PI/3,show:'32π/3'},'∫₀<sup>2π</sup>∫₀<sup>π</sup>∫₀² ρ² sin φ dρ dφ dθ = 2π · 2 · 8/3.'],
['spherical coordinates,triple integrals','Evaluate ∭ <i>z</i> d<i>V</i> over the upper half of the unit ball. Give the exact value.',{n:Math.PI/4,show:'π/4'},'z = ρ cos φ: ∫₀<sup>2π</sup>∫₀<sup>π/2</sup>∫₀¹ ρ³ cos φ sin φ dρ dφ dθ = 2π · (1/2) · (1/4).'],
['cylindrical coordinates,triple integrals','Find the volume of the solid inside the cylinder <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> = 1, above <i>z</i> = 0 and below <i>z</i> = 4 − <i>x</i><sup>2</sup> − <i>y</i><sup>2</sup>. Give the exact value.',{n:3.5*Math.PI,show:'7π/2'},'∫₀<sup>2π</sup>∫₀¹ (4 − r²) r dr dθ = 2π(2 − 1/4).']],
g:[
['spherical coordinates,triple integrals','Integral of distance over a ball',()=>{const a=R(1,3);
  return{q:`Evaluate ∭ √(${X}<sup>2</sup> + ${Y}<sup>2</sup> + ${Z}<sup>2</sup>) d<i>V</i> over the ball of radius ${a} centred at the origin. Give the exact value.`,a:{n:Math.PI*a**4,show:`${a**4===1?'':a**4}π`},ex:`In spherical coordinates the integrand is ρ: ∫₀<sup>2π</sup>∫₀<sup>π</sup>∫₀<sup>${a}</sup> ρ³ sin φ dρ dφ dθ = 2π · 2 · ${a}⁴/4.`}}],
['cylindrical coordinates,triple integrals','Integral over a cylinder',()=>{const a=R(1,3),h=R(1,5);
  return{q:`Evaluate ∭ (${X}<sup>2</sup> + ${Y}<sup>2</sup>) d<i>V</i> over the cylinder ${X}<sup>2</sup> + ${Y}<sup>2</sup> ≤ ${a*a}, 0 ≤ <i>z</i> ≤ ${h}. Give the exact value.`,a:{n:Math.PI*a**4*h/2,show:piF(a**4*h,2)},ex:`∫₀<sup>2π</sup>∫₀<sup>${a}</sup>∫₀<sup>${h}</sup> r² · r dz dr dθ = 2π · ${a}⁴/4 · ${h} = ${piF(a**4*h,2)}.`}}],
['spherical coordinates,volume','Volume of an ice cream cone',()=>{const a=R(1,3),j=R(0,1),c=[.5,Math.SQRT1_2][j],v=2*Math.PI*a**3/3*(1-c);
  return{q:`Find the volume of the solid inside the sphere ρ = ${a} and inside the cone φ = ${['π/3','π/4'][j]} (that is, 0 ≤ φ ≤ ${['π/3','π/4'][j]}). Give the exact value or 4 significant figures.`,a:{n:v,show:j?`${fr(2*a**3,3)}π(1 − √2/2)`:piF(a**3,3)},ex:`∫₀<sup>2π</sup>∫₀<sup>${['π/3','π/4'][j]}</sup>∫₀<sup>${a}</sup> ρ² sin φ dρ dφ dθ = 2π · (1 − cos ${['π/3','π/4'][j]}) · ${a}³/3 ≈ ${v.toFixed(4)}.`}}]]},

{id:'5.6',t:'Calculating centers of mass and moments of inertia',
q:[
['centroids','Find the centroid of the triangle with vertices (0, 0), (3, 0) and (0, 6). Give <i>x̄</i>, <i>ȳ</i> separated by a comma.',{l:[1,2]},'For a uniform triangle the centroid is the average of the vertices: ((0 + 3 + 0)/3, (0 + 0 + 6)/3).'],
['centroids,polar double integrals','Find the centroid of the quarter disk <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> ≤ 9, <i>x</i>, <i>y</i> ≥ 0. Give <i>x̄</i>, <i>ȳ</i> separated by a comma.',{l:[4/Math.PI,4/Math.PI],show:'4/π, 4/π'},'The area is 9π/4. M<sub>y</sub> = ∫₀<sup>π/2</sup>∫₀³ r cos θ · r dr dθ = 9, so x̄ = 9/(9π/4) = 4/π, and ȳ is the same by symmetry.'],
['center of mass,spherical coordinates','A solid uniform half ball of radius 4 sits with its flat face on the <i>xy</i>-plane. How high is its center of mass?',{n:1.5,show:'3/2'},'z̄ = ∭z dV/V = (π · 4⁴/4)/(2π · 4³/3) = 3 · 4/8 = 3/2. In general it is 3a/8.']],
g:[
['mass,double integrals over general regions','Mass of a lamina',()=>{const a=R(1,5),b=R(1,5);
  return{q:`A lamina covers [0, ${a}] × [0, ${b}] with density δ(<i>x</i>, <i>y</i>) = <i>x</i> + <i>y</i>. Find its mass.`,a:{n:a*b*(a+b)/2,show:fr(a*b*(a+b),2)},ex:`∬(x + y) dA = ${b}·${a}²/2 + ${a}·${b}²/2 = ${fr(a*b*(a+b),2)}.`}}],
['center of mass','Center of mass of a lamina',()=>{const a=R(1,6)*3,b=R(1,6)*2;
  return{q:`A lamina covers [0, ${a}] × [0, ${b}] with density δ(<i>x</i>, <i>y</i>) = <i>x</i>. Find its center of mass. Give <i>x̄</i>, <i>ȳ</i> separated by a comma.`,a:{l:[2*a/3,b/2]},ex:`m = ${b}·${a}²/2. M<sub>y</sub> = ∬x² dA = ${b}·${a}³/3, so x̄ = 2·${a}/3 = ${2*a/3}. The density does not depend on y, so ȳ = ${b/2}.`}}],
['moment of inertia','Moment of inertia of a disk',()=>{const a=R(1,4),d=R(1,6);
  return{q:`A uniform disk of radius ${a} has density ${d} (mass per unit area). Find its moment of inertia about the axis through its centre perpendicular to it, <i>I</i> = ∬ <i>r</i><sup>2</sup>δ d<i>A</i>. Give the exact value.`,a:{n:d*Math.PI*a**4/2,show:piF(d*a**4,2)},ex:`∫₀<sup>2π</sup>∫₀<sup>${a}</sup> ${d}r³ dr dθ = ${d} · 2π · ${a}⁴/4 = ${piF(d*a**4,2)} (which is Ma²/2).`}}]]},

{id:'5.7',t:'Change of variables in multiple integrals',
q:[
['jacobians','Find the absolute value of the Jacobian ∂(<i>x</i>, <i>y</i>)/∂(<i>u</i>, <i>v</i>) for <i>x</i> = <i>u</i> + <i>v</i>, <i>y</i> = <i>u</i> − <i>v</i>.',{n:2},'det [[1, 1], [1, −1]] = −2, so |J| = 2.'],
['jacobians,polar double integrals','Find the Jacobian ∂(<i>x</i>, <i>y</i>)/∂(<i>r</i>, θ) for <i>x</i> = <i>r</i> cos θ, <i>y</i> = <i>r</i> sin θ, as an expression in <i>r</i>.',{e:'r',v:'r',d:[.1,3],show:'<i>r</i>'},'det [[cos θ, −r sin θ], [sin θ, r cos θ]] = r cos²θ + r sin²θ. This is why dA = r dr dθ.'],
['change of variables,area','Use <i>x</i> = 3<i>u</i>, <i>y</i> = 2<i>v</i> to find the area inside the ellipse <i>x</i><sup>2</sup>/9 + <i>y</i><sup>2</sup>/4 = 1. Give the exact value.',{n:6*Math.PI,show:'6π'},'The ellipse becomes the unit disk u² + v² ≤ 1 and dA = 6 du dv, so the area is 6π.']],
g:[
['jacobians','Jacobian of a linear map',()=>{const a=nz(-4,4),b=nz(-4,4),c=nz(-4,4);let d=nz(-4,4);while(a*d===b*c)d=nz(-4,4);
  return{q:`Find |∂(<i>x</i>, <i>y</i>)/∂(<i>u</i>, <i>v</i>)| for <i>x</i> = ${lin([[a,'<i>u</i>'],[b,'<i>v</i>']])}, <i>y</i> = ${lin([[c,'<i>u</i>'],[d,'<i>v</i>']])}.`,a:Math.abs(a*d-b*c),ex:mn(`det [[${a}, ${b}], [${c}, ${d}]] = ${a*d-b*c}; take its absolute value.`)}}],
['change of variables','Integral by a linear substitution',()=>{const a=R(1,4),b=R(1,4);
  return{q:`<i>R</i> is the region 0 ≤ <i>x</i> + <i>y</i> ≤ ${a}, 0 ≤ <i>x</i> − <i>y</i> ≤ ${b}. Use <i>u</i> = <i>x</i> + <i>y</i>, <i>v</i> = <i>x</i> − <i>y</i> to evaluate ∬<sub><i>R</i></sub> (<i>x</i> + <i>y</i>) d<i>A</i>.`,a:{n:a*a*b/4,show:fr(a*a*b,4)},ex:`x = (u + v)/2, y = (u − v)/2, so |∂(x, y)/∂(u, v)| = 1/2. The integral is ∫₀<sup>${b}</sup>∫₀<sup>${a}</sup> u · (1/2) du dv = ${a}²·${b}/4.`}}],
['change of variables','Second moment of an ellipse',()=>{const a=R(1,4),b=R(1,4);
  return{q:`Use <i>x</i> = ${a}<i>u</i>, <i>y</i> = ${b}<i>v</i> to evaluate ∬ ${X}<sup>2</sup> d<i>A</i> over the ellipse ${X}<sup>2</sup>/${a*a} + ${Y}<sup>2</sup>/${b*b} ≤ 1. Give the exact value.`.replace(/\/1 /g,' ').replace(/ 1<i>/g,' <i>'),a:{n:Math.PI*a**3*b/4,show:piF(a**3*b,4)},ex:`The ellipse becomes the unit disk and dA = ${a*b} du dv: ${a*b}∬${a*a}u² du dv = ${a**3*b} · π/4, since ∬u² over the unit disk is π/4.`}}]]}
);
// ---- Chapter 6: Vector calculus ----
SECS.push(
{id:'6.1',t:'Vector fields',
q:[
['vector fields','Evaluate <b>F</b>(<i>x</i>, <i>y</i>) = ⟨−<i>y</i>, <i>x</i>⟩ at (2, 3). Give the components separated by a comma.',{l:[-3,2]},'Substitute: ⟨−3, 2⟩. This field circles the origin counterclockwise.'],
['gradient fields','Find the gradient field of <i>f</i>(<i>x</i>, <i>y</i>) = <i>x</i><sup>2</sup><i>y</i> at (1, 2). Give the components separated by a comma.',{l:[4,1]},'∇f = ⟨2xy, x²⟩ = ⟨4, 1⟩ at (1, 2).'],
['gradient fields,potential functions','<b>F</b> = ⟨<i>y</i>, <i>x</i>⟩ is a gradient field, <b>F</b> = ∇<i>f</i> with <i>f</i>(0, 0) = 0. Find <i>f</i>(2, 3).',{n:6},'f = xy works: f<sub>x</sub> = y and f<sub>y</sub> = x.']],
g:[
['vector fields','Evaluate a vector field',()=>{const a=nz(-3,3),b=nz(-3,3),c=nz(-3,3),P=rv(3,-3,3);
  return{q:`Evaluate <b>F</b>(<i>x</i>, <i>y</i>, <i>z</i>) = ⟨${c1(a)}<i>xy</i>, ${c1(b)}${Y}<sup>2</sup>, ${c1(c)}<i>xz</i>⟩ at (${P.map(mn).join(', ')}). Give the components separated by commas.`,a:{l:[a*P[0]*P[1],b*P[1]**2,c*P[0]*P[2]]},ex:mn(`⟨${a}·${P[0]}·${P[1]}, ${b}·${P[1]}², ${c}·${P[0]}·${P[2]}⟩.`)}}],
['gradient fields','Gradient field in space',()=>{const a=nz(-3,3),b=nz(-3,3),P=rv(3,-3,3);
  return{q:`Find ∇<i>f</i> at (${P.map(mn).join(', ')}) for <i>f</i>(<i>x</i>, <i>y</i>, <i>z</i>) = ${c1(a)}${X}<sup>2</sup> ${b<0?'−':'+'} ${Math.abs(b)===1?'':Math.abs(b)}<i>yz</i>. Give the components separated by commas.`,a:{l:[2*a*P[0],b*P[2],b*P[1]]},ex:mn(`∇f = ⟨${2*a}x, ${b}z, ${b}y⟩ = ⟨${2*a*P[0]}, ${b*P[2]}, ${b*P[1]}⟩.`)}}],
['vector fields,inverse square fields','Inverse square field',()=>{const[a,b,c,d]=pk(QD),P=sv([a,b,c]);
  return{q:`<b>F</b> = <b>r</b>/|<b>r</b>|<sup>3</sup>, where <b>r</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩. Find |<b>F</b>| at (${P.map(mn).join(', ')}).`,a:{n:1/(d*d),show:`1/${d*d}`},ex:`|F| = |r|/|r|³ = 1/|r|², and |r| = √(${a*a} + ${b*b} + ${c*c}) = ${d}.`}}]]},

{id:'6.2',t:'Line integrals',
q:[
['scalar line integrals','Evaluate ∫<sub><i>C</i></sub> (<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> + <i>z</i><sup>2</sup>) d<i>s</i> along the helix <b>r</b>(<i>t</i>) = ⟨cos <i>t</i>, sin <i>t</i>, <i>t</i>⟩, 0 ≤ <i>t</i> ≤ 2π. Give 4 significant figures.',{n:Math.SQRT2*(2*Math.PI+8*Math.PI**3/3),show:'√2(2π + 8π³/3) ≈ 125.8'},'On the helix the integrand is 1 + t², and ds = √2 dt: √2∫₀<sup>2π</sup> (1 + t²) dt.'],
['flux across a curve','Find the outward flux of <b>F</b> = ⟨<i>x</i>, <i>y</i>⟩ across the unit circle, ∮ <b>F</b> · <b>n</b> d<i>s</i>. Give the exact value.',{n:2*Math.PI,show:'2π'},'On the unit circle n = ⟨x, y⟩, so F · n = x² + y² = 1, and the circle has length 2π.'],
['line integrals of vector fields','Evaluate ∫<sub><i>C</i></sub> <i>y</i> d<i>x</i>, where <i>C</i> is <i>y</i> = <i>x</i><sup>2</sup> from (0, 0) to (1, 1).',{n:1/3,show:'1/3'},'With x = t, y = t²: ∫₀¹ t² dt.']],
g:[
['scalar line integrals','Line integral along a segment',()=>{const[a,b,c]=pk(TR);
  return{q:`Evaluate ∫<sub><i>C</i></sub> (<i>x</i> + <i>y</i>) d<i>s</i>, where <i>C</i> is the segment from (0, 0) to (${a}, ${b}).`,a:{n:(a+b)*c/2,show:fr((a+b)*c,2)},ex:`r(t) = ⟨${a}t, ${b}t⟩, 0 ≤ t ≤ 1, ds = ${c} dt: ∫₀¹ ${a+b}t · ${c} dt = ${fr((a+b)*c,2)}.`}}],
['line integrals of vector fields,work','Work along a parabola',()=>{const a=nz(-3,3),b=nz(-3,3),c=R(1,2),v=a*c**3/3+2*b*c**5/5;
  return{q:`Find the work done by <b>F</b> = ⟨${c1(a)}${X}<sup>2</sup>, ${c1(b)}<i>xy</i>⟩ along <i>y</i> = ${X}<sup>2</sup> from (0, 0) to (${c}, ${c*c}).`,a:{n:v,show:fr(5*a*c**3+6*b*c**5,15)},ex:`With x = t, y = t²: F · r′ = ${a}t² · 1 + ${b}t³ · 2t. ∫₀<sup>${c}</sup> (${a}t² + ${2*b}t⁴) dt = ${fr(5*a*c**3+6*b*c**5,15)}.`.replace(/-/g,'−')}}],
['line integrals of vector fields,circulation','Circulation around a circle',()=>{const k=R(1,4),a=R(1,4);
  return{q:`Find the circulation of <b>F</b> = ⟨−${c1(k)}<i>y</i>, ${c1(k)}<i>x</i>⟩ counterclockwise around the circle of radius ${a} centred at the origin. Give the exact value.`,a:{n:2*Math.PI*k*a*a,show:`${2*k*a*a}π`},ex:`r = ⟨${a} cos t, ${a} sin t⟩: F · r′ = ${k*a*a}(sin²t + cos²t) = ${k*a*a}, over 0 ≤ t ≤ 2π.`}}]]},

{id:'6.3',t:'Conservative vector fields',
q:[
['conservative fields','<b>F</b> is conservative and <i>C</i> is a closed curve. What is ∮<sub><i>C</i></sub> <b>F</b> · d<b>r</b>?',{n:0},'By the fundamental theorem for line integrals it is f(end) − f(start), and a closed curve ends where it starts.'],
['conservative fields,simply connected regions','Evaluate ∮ <b>F</b> · d<b>r</b> counterclockwise around the unit circle for <b>F</b> = ⟨−<i>y</i>/(<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup>), <i>x</i>/(<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup>)⟩. Give the exact value.',{n:2*Math.PI,show:'2π'},'On the circle F · r′ = sin²t + cos²t = 1. Though Q<sub>x</sub> = P<sub>y</sub>, the field is not conservative on the plane minus the origin, which is not simply connected.'],
['potential functions','Find a potential <i>f</i> for <b>F</b> = ⟨<i>e</i><sup><i>y</i></sup>, <i>xe</i><sup><i>y</i></sup>⟩ with <i>f</i>(0, 0) = 0, and give <i>f</i>(2, ln 3).',{n:6},'f = xe<sup>y</sup>. At (2, ln 3): 2 · 3.']],
g:[
['potential functions,fundamental theorem for line integrals','Work by a conservative field',()=>{const a=nz(-3,3),b=R(-4,4),c=R(-4,4),P=rv(2,-3,3),Q=rv(2,-3,3),f=(x,y)=>a*x*x*y+b*x+c*y;
  return{q:`Find ∫<sub><i>C</i></sub> <b>F</b> · d<b>r</b> for <b>F</b> = ⟨${lin([[2*a,'<i>xy</i>'],[b,'']])}, ${lin([[a,'<i>x</i><sup>2</sup>'],[c,'']])}⟩ along any path from (${P.map(mn).join(', ')}) to (${Q.map(mn).join(', ')}).`,a:f(...Q)-f(...P),ex:mn(`F = ∇f with f = ${lin([[a,'x²y'],[b,'x'],[c,'y']])}. So the integral is f(${Q.join(', ')}) − f(${P.join(', ')}) = ${f(...Q)} − ${f(...P)} = ${f(...Q)-f(...P)}.`)}}],
['conservative fields','Is the field conservative',()=>{const a=nz(-4,4),b=R(0,1)?a:nz(-4,4);
  return{q:`Is <b>F</b> = ⟨${c1(a)}<i>y</i>, ${c1(b)}<i>x</i>⟩ conservative on the plane? Answer yes or no.`,a:a===b?cvw():nvw(),ex:`P<sub>y</sub> = ${a} and Q<sub>x</sub> = ${b}. ${a===b?'They are equal on all of ℝ², which is simply connected, so F is conservative.':'They differ, so F is not conservative.'}`}}],
['fundamental theorem for line integrals','Fundamental theorem for line integrals',()=>{const P=rv(3,-2,2),Q=rv(3,-2,2),f=(x,y,z)=>x*x*y+z**3;
  return{q:`Evaluate ∫<sub><i>C</i></sub> ∇<i>f</i> · d<b>r</b> for <i>f</i>(<i>x</i>, <i>y</i>, <i>z</i>) = ${X}<sup>2</sup>${Y} + ${Z}<sup>3</sup>, where <i>C</i> runs from (${P.map(mn).join(', ')}) to (${Q.map(mn).join(', ')}).`,a:f(...Q)-f(...P),ex:mn(`f(end) − f(start) = ${f(...Q)} − ${f(...P)} = ${f(...Q)-f(...P)}.`)}}]]},

{id:'6.4',t:'Green\'s theorem',
q:[
["green's theorem",'Evaluate ∮<sub><i>C</i></sub> <i>x</i><sup>2</sup><i>y</i> d<i>x</i> + <i>xy</i><sup>2</sup> d<i>y</i> counterclockwise around the square [0, 1] × [0, 1].',{n:0},'Green: ∬(Q<sub>x</sub> − P<sub>y</sub>) dA = ∬(y² − x²) dA = 1/3 − 1/3.'],
["green's theorem",'Evaluate ∮<sub><i>C</i></sub> <i>y</i> d<i>x</i> − <i>x</i> d<i>y</i> counterclockwise around the unit circle. Give the exact value.',{n:-2*Math.PI,show:'−2π'},'Q<sub>x</sub> − P<sub>y</sub> = −1 − 1 = −2, times the area π.'],
["green's theorem",'Evaluate ∮<sub><i>C</i></sub> 3<i>y</i> d<i>x</i> + 5<i>x</i> d<i>y</i> counterclockwise around the triangle with vertices (0, 0), (2, 0) and (0, 2).',{n:4},'Q<sub>x</sub> − P<sub>y</sub> = 5 − 3 = 2, and the triangle has area 2.']],
g:[
["green's theorem,circulation","Green's theorem on a rectangle",()=>{const a=R(1,4),b=R(1,4),p=R(1,4),q=R(1,4);
  return{q:`Use Green's theorem to find the counterclockwise circulation of <b>F</b> = ⟨−${c1(a)}<i>y</i>, ${c1(b)}<i>x</i>⟩ around the rectangle [0, ${p}] × [0, ${q}].`,a:(a+b)*p*q,ex:`Q<sub>x</sub> − P<sub>y</sub> = ${b} + ${a}, constant, times the area ${p*q}.`}}],
["green's theorem,flux across a curve","Flux form of Green's theorem",()=>{const a=R(1,4),b=R(1,4),r=R(1,3);
  return{q:`Find the outward flux of <b>F</b> = ⟨${c1(a)}<i>x</i>, ${c1(b)}<i>y</i>⟩ across the circle of radius ${r} centred at the origin. Give the exact value.`,a:{n:(a+b)*Math.PI*r*r,show:`${(a+b)*r*r}π`},ex:`Flux form: ∬(P<sub>x</sub> + Q<sub>y</sub>) dA = (${a} + ${b}) · π${r*r===1?'':' · '+r*r}.`}}],
["green's theorem,polar double integrals","Green's theorem on a disk",()=>{const a=R(1,3);
  return{q:`Evaluate ∮<sub><i>C</i></sub> −<i>y</i><sup>3</sup> d<i>x</i> + <i>x</i><sup>3</sup> d<i>y</i> counterclockwise around the circle of radius ${a} centred at the origin. Give the exact value.`,a:{n:1.5*Math.PI*a**4,show:piF(3*a**4,2)},ex:`Q<sub>x</sub> − P<sub>y</sub> = 3x² + 3y² = 3r². ∫₀<sup>2π</sup>∫₀<sup>${a}</sup> 3r³ dr dθ = 2π · 3 · ${a}⁴/4.`}}]]},

{id:'6.5',t:'Divergence and curl',
q:[
['divergence,curl','What is div(curl <b>F</b>) for a vector field <b>F</b> with continuous second partial derivatives?',{n:0},'The mixed partials cancel in pairs. So a field that is a curl has no divergence.'],
['curl,gradient fields','Find curl(∇<i>f</i>) for any <i>f</i> with continuous second partial derivatives. Give the components separated by commas.',{l:[0,0,0]},'Each component is a difference of equal mixed partials, like f<sub>zy</sub> − f<sub>yz</sub>.'],
['divergence','Find div ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩.',{n:3},'1 + 1 + 1.']],
g:[
['divergence','Divergence of a field',()=>{const a=nz(-3,3),b=nz(-3,3),c=nz(-3,3),P=rv(3,-3,3);
  return{q:`Find div <b>F</b> at (${P.map(mn).join(', ')}) for <b>F</b> = ⟨${c1(a)}${X}<sup>2</sup>, ${c1(b)}<i>yz</i>, ${c1(c)}${Z}<sup>2</sup>⟩.`,a:2*a*P[0]+b*P[2]+2*c*P[2],ex:mn(`div F = ${2*a}x + ${b}z + ${2*c}z = ${2*a*P[0]} + ${b*P[2]} + ${2*c*P[2]} = ${2*a*P[0]+b*P[2]+2*c*P[2]}.`)}}],
['curl','Curl of a field',()=>{const a=nz(-4,4),b=nz(-4,4),c=nz(-4,4);
  return{q:`Find curl <b>F</b> for <b>F</b> = ⟨${c1(a)}<i>y</i>, ${c1(b)}<i>z</i>, ${c1(c)}<i>x</i>⟩. Give the components separated by commas.`,a:{l:[-b,-c,-a]},ex:mn(`curl F = ⟨R<sub>y</sub> − Q<sub>z</sub>, P<sub>z</sub> − R<sub>x</sub>, Q<sub>x</sub> − P<sub>y</sub>⟩ = ⟨0 − ${b}, 0 − ${c}, 0 − ${a}⟩.`)}}],
['curl,rotation','Curl of a rotation field',()=>{const k=R(1,6);
  return{q:`Find curl <b>F</b> for <b>F</b> = ⟨−${c1(k)}<i>y</i>, ${c1(k)}<i>x</i>, 0⟩. Give the components separated by commas.`,a:{l:[0,0,2*k]},ex:`Q<sub>x</sub> − P<sub>y</sub> = ${k} + ${k}. The curl of a rotation is twice the angular speed, along the axis.`}}]]},

{id:'6.6',t:'Surface integrals',
q:[
['surface area','Find the area of the part of <i>z</i> = <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> below <i>z</i> = 2. Give the exact value.',{n:13*Math.PI/3,show:'13π/3'},'dS = √(1 + 4r²) r dr dθ, r from 0 to √2: 2π · (1/12)(9<sup>3/2</sup> − 1) = 13π/3.'],
['surface integrals','Evaluate ∬<sub><i>S</i></sub> <i>z</i> d<i>S</i> over the upper unit hemisphere. Give the exact value.',{n:Math.PI,show:'π'},'With spherical angles dS = sin φ dφ dθ and z = cos φ: 2π∫₀<sup>π/2</sup> cos φ sin φ dφ = 2π · 1/2.'],
['flux integrals','Find the upward flux of <b>F</b> = ⟨0, 0, 1⟩ through the upper unit hemisphere. Give the exact value.',{n:Math.PI,show:'π'},'F · n dS is the vertical component, which adds up to the area of the shadow on the xy-plane: the unit disk, area π.']],
g:[
['surface area','Surface area of a plane piece',()=>{const[a,b,c]=pk([[2,2,3],[4,8,9],[8,4,9],[2,-2,3],[-4,8,9],[6,18,19]]),p=R(1,4),q=R(1,4);
  return{q:`Find the area of the part of the plane <i>z</i> = ${lin([[a,'<i>x</i>'],[b,'<i>y</i>']])} above the rectangle [0, ${p}] × [0, ${q}].`,a:c*p*q,ex:`dS = √(1 + ${a*a} + ${b*b}) dA = ${c} dA, so the area is ${c} · ${p*q}.`}}],
['flux integrals','Flux through a horizontal square',()=>{const h=nz(-4,4),p=R(1,4),q=R(1,4);
  return{q:`Find the upward flux of <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩ through the part of the plane <i>z</i> = ${mn(h)} over [0, ${p}] × [0, ${q}].`,a:h*p*q,ex:mn(`n = k, so F · n = z = ${h} on the surface: ${h} · ${p*q}.`)}}],
['flux integrals,spheres','Flux out of a sphere',()=>{const a=R(1,4);
  return{q:`Find the outward flux of <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩ through the sphere of radius ${a} centred at the origin. Give the exact value.`,a:{n:4*Math.PI*a**3,show:`${4*a**3}π`},ex:`On the sphere n = r/${a}, so F · n = |r|²/${a} = ${a}, times the area 4π · ${a*a}.`}}]]},

{id:'6.7',t:'Stokes\' theorem',
q:[
["stokes' theorem",'<i>S</i> is a closed surface (it has no boundary curve). What is ∬<sub><i>S</i></sub> curl <b>F</b> · d<b>S</b>?',{n:0},'By Stokes\' theorem it equals a line integral over the boundary, and there is none. (The divergence theorem agrees: div curl F = 0.)'],
["stokes' theorem",'Find ∮ <b>F</b> · d<b>r</b> counterclockwise (seen from above) around the unit circle in the <i>xy</i>-plane for <b>F</b> = ⟨<i>z</i>, <i>x</i>, <i>y</i>⟩. Give the exact value.',{n:Math.PI,show:'π'},'curl F = ⟨1, 1, 1⟩. Through the unit disk with n = k the flux of the curl is 1 · π.'],
["stokes' theorem,conservative fields",'<b>F</b> = ∇<i>f</i>. What is its circulation around any closed curve that bounds a surface?',{n:0},'curl ∇f = 0, so by Stokes\' theorem the circulation is 0, as the fundamental theorem for line integrals also says.']],
g:[
["stokes' theorem,circulation",'Stokes with a rotation field',()=>{const k=R(1,4),a=R(1,4);
  return{q:`Use Stokes' theorem to find the circulation of <b>F</b> = ⟨−${c1(k)}<i>y</i>, ${c1(k)}<i>x</i>, <i>z</i>⟩ around the circle ${X}<sup>2</sup> + ${Y}<sup>2</sup> = ${a*a}, <i>z</i> = 0, counterclockwise from above. Give the exact value.`,a:{n:2*Math.PI*k*a*a,show:`${2*k*a*a}π`},ex:`curl F = ⟨0, 0, ${2*k}⟩. Its flux through the disk of radius ${a} is ${2*k} · π · ${a*a}.`}}],
["stokes' theorem,flux integrals",'Flux of a curl through a paraboloid cap',()=>{const a=R(1,4);
  return{q:`<i>S</i> is the part of <i>z</i> = ${a*a} − ${X}<sup>2</sup> − ${Y}<sup>2</sup> above the <i>xy</i>-plane, oriented upward. Find ∬<sub><i>S</i></sub> curl <b>F</b> · d<b>S</b> for <b>F</b> = ⟨<i>y</i>, −<i>x</i>, <i>z</i>⟩. Give the exact value.`,a:{n:-2*Math.PI*a*a,show:`−${2*a*a}π`},ex:`By Stokes it is the circulation around the edge x² + y² = ${a*a}, z = 0, counterclockwise from above: F · r′ = −${a*a}(sin²t + cos²t), over 2π.`}}],
["stokes' theorem,circulation",'Circulation from a constant curl',()=>{const c=nz(-6,6),s=R(1,5);
  return{q:`A field has curl <b>F</b> = ⟨0, 0, ${mn(c)}⟩ everywhere. Find its circulation counterclockwise (from above) around a square of side ${s} in the plane <i>z</i> = 0.`,a:c*s*s,ex:mn(`Stokes: the flux of the curl through the square is ${c} · ${s*s}.`)}}]]},

{id:'6.8',t:'The divergence theorem',
q:[
['divergence theorem,fundamental theorem of calculus','Use the divergence theorem to find the outward flux of <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩ through the unit sphere. Give the exact value.',{n:4*Math.PI,show:'4π'},'The divergence theorem equates the flux out through a closed surface with the total divergence inside: div F = 3, times the volume 4π/3. Like the fundamental theorem of calculus, it trades a boundary for an interior.','mvc-1kwz344'],
['divergence theorem,inverse square fields','Find the outward flux of <b>F</b> = <b>r</b>/|<b>r</b>|<sup>3</sup> through the sphere of radius 5 centred at the origin. Give the exact value.',{n:4*Math.PI,show:'4π'},'On the sphere F · n = 1/25 and the area is 100π. The flux is 4π for every radius: this is Gauss\'s law.'],
['divergence theorem','Find the outward flux of <b>F</b> = ⟨<i>y</i>, <i>z</i>, <i>x</i>⟩ through any closed surface.',{n:0},'div F = 0, so the divergence theorem gives 0.']],
g:[
['divergence theorem','Flux out of a box',()=>{const a=nz(-3,3),b=nz(-3,3),c=nz(-3,3),p=R(1,3),q=R(1,3),r=R(1,3);
  return{q:`Find the outward flux of <b>F</b> = ⟨${c1(a)}<i>x</i>, ${c1(b)}<i>y</i>, ${c1(c)}<i>z</i>⟩ through the surface of the box [0, ${p}] × [0, ${q}] × [0, ${r}].`,a:(a+b+c)*p*q*r,ex:mn(`div F = ${a} + ${b} + ${c} = ${a+b+c}, times the volume ${p*q*r}.`)}}],
['divergence theorem,cylindrical coordinates','Flux out of a cylinder',()=>{const a=R(1,3),h=R(1,4);
  return{q:`Find the outward flux of <b>F</b> = ⟨<i>x</i>, <i>y</i>, ${Z}<sup>2</sup>⟩ through the closed cylinder ${X}<sup>2</sup> + ${Y}<sup>2</sup> ≤ ${a*a}, 0 ≤ <i>z</i> ≤ ${h} (side, top and bottom). Give the exact value.`,a:{n:Math.PI*a*a*(2*h+h*h),show:`${a*a*(2*h+h*h)}π`},ex:`div F = 2 + 2z. ∭(2 + 2z) dV = π · ${a*a} · ∫₀<sup>${h}</sup> (2 + 2z) dz = ${a*a}π(${2*h} + ${h*h}).`}}],
['divergence theorem,spherical coordinates','Flux of a cubic field out of a ball',()=>{const a=R(1,3);
  return{q:`Find the outward flux of <b>F</b> = ⟨${X}<sup>3</sup>, ${Y}<sup>3</sup>, ${Z}<sup>3</sup>⟩ through the sphere of radius ${a} centred at the origin. Give the exact value.`,a:{n:12*Math.PI*a**5/5,show:piF(12*a**5,5)},ex:`div F = 3(x² + y² + z²) = 3ρ². ∭3ρ² dV = 3 · 4π · ${a}⁵/5.`}}]]}
);
// ---- Chapter 7: Second-order differential equations ----
SECS.push(
{id:'7.1',t:'Second-order linear equations',
q:[
['characteristic equation,oscillation','Every solution of <i>y</i>″ + 4<i>y</i> = 0 is periodic. What is the period? Give the exact value.',{n:Math.PI,show:'π'},'r² + 4 = 0 gives r = ±2i, so y = c₁ cos 2x + c₂ sin 2x, of period 2π/2.'],
['wronskian,linear independence','Find the Wronskian <i>W</i>(<i>e</i><sup><i>x</i></sup>, <i>e</i><sup>2<i>x</i></sup>) as a function of <i>x</i>.',{e:'e^(3x)',d:[-1,1],show:'<i>e</i><sup>3<i>x</i></sup>'},'W = eˣ · 2e<sup>2x</sup> − e<sup>2x</sup> · eˣ = e<sup>3x</sup>, never 0, so the two solutions are independent.'],
['initial value problems,characteristic equation','Solve <i>y</i>″ − <i>y</i> = 0, <i>y</i>(0) = 0, <i>y</i>′(0) = 1. Give <i>y</i>(<i>x</i>).',{e:'sinh(x)',show:'sinh <i>x</i> = (<i>e</i><sup><i>x</i></sup> − <i>e</i><sup>−<i>x</i></sup>)/2'},'r = ±1: y = c₁eˣ + c₂e⁻ˣ with c₁ + c₂ = 0 and c₁ − c₂ = 1.']],
g:[
['characteristic equation,initial value problems','Distinct real roots',()=>{const p=R(-3,3);let q=R(-3,3);while(q===p)q=R(-3,3);const A=nz(-3,3),B=nz(-3,3);
  return{q:`Solve <i>y</i>″ ${lin([[-(p+q),'<i>y</i>′'],[p*q,'<i>y</i>']]).replace(/^(?!−)/,'+ ').replace(/^−/,'− ')} = 0, <i>y</i>(0) = ${mn(A+B)}, <i>y</i>′(0) = ${mn(p*A+q*B)}. Give <i>y</i>(<i>x</i>).`.replace('<i>y</i>″ + 0 = 0','<i>y</i>″ = 0'),a:{e:`${A}e^(${p}x)+${B}e^(${q}x)`,d:[-1,1],show:lin([[A,p?`<i>e</i><sup>${c1(p)}<i>x</i></sup>`:''],[B,q?`<i>e</i><sup>${c1(q)}<i>x</i></sup>`:'']])},
  ex:mn(`The characteristic equation r² ${-(p+q)<0?'−':'+'} ${Math.abs(p+q)}r ${p*q<0?'−':'+'} ${Math.abs(p*q)} = 0 has roots ${p} and ${q}. Then c₁ + c₂ = ${A+B} and ${p}c₁ + ${q}c₂ = ${p*A+q*B} give c₁ = ${A}, c₂ = ${B}.`)}}],
['characteristic equation,repeated roots','Repeated root',()=>{const r=nz(-3,3),a=R(-3,3),b=R(-4,4);
  return{q:`Solve <i>y</i>″ ${lin([[-2*r,'<i>y</i>′'],[r*r,'<i>y</i>']]).replace(/^(?!−)/,'+ ').replace(/^−/,'− ')} = 0, <i>y</i>(0) = ${mn(a)}, <i>y</i>′(0) = ${mn(b)}. Give <i>y</i>(<i>x</i>).`,a:{e:`(${a}+(${b-r*a})x)e^(${r}x)`,d:[-1,1],show:`(${lin([[a,''],[b-r*a,'<i>x</i>']])})<i>e</i><sup>${c1(r)}<i>x</i></sup>`},ex:mn(`r = ${r} is a double root, so y = (c₁ + c₂x)e<sup>${r}x</sup>. y(0) = c₁ = ${a}, and y′(0) = ${r}c₁ + c₂ = ${b} gives c₂ = ${b-r*a}.`)}}],
['characteristic equation,complex roots','Complex roots',()=>{const al=R(-2,2),be=R(1,3),A=R(-3,3),B=nz(-3,3),c=al*al+be*be;
  return{q:`Solve <i>y</i>″ ${lin([[2*al,'<i>y</i>′'],[c,'<i>y</i>']]).replace(/^(?!−)/,'+ ').replace(/^−/,'− ')} = 0, <i>y</i>(0) = ${mn(A)}, <i>y</i>′(0) = ${mn(-al*A+be*B)}. Give <i>y</i>(<i>x</i>).`,a:{e:`e^(${-al}x)(${A}cos(${be}x)+${B}sin(${be}x))`,d:[-1,1],show:`${al?`<i>e</i><sup>${c1(-al)}<i>x</i></sup>`:''}(${lin([[A,` cos(${be}<i>x</i>)`.trim()],[B,`sin(${be}<i>x</i>)`]])})`.replace(/\(1<i>x<\/i>\)/g,'<i>x</i>')},
  ex:mn(`The roots are ${-al} ± ${be}i, so y = ${al?`e<sup>${-al}x</sup>`:''}(c₁ cos ${be}x + c₂ sin ${be}x). y(0) = c₁ = ${A}; y′(0) = ${-al}c₁ + ${be}c₂ = ${-al*A+be*B} gives c₂ = ${B}.`)}}]]},

{id:'7.2',t:'Nonhomogeneous linear equations',
q:[
['resonance,undetermined coefficients','Find a particular solution of <i>y</i>″ + 4<i>y</i> = sin 2<i>x</i>.',{e:'-x cos(2x)/4',show:'−(<i>x</i>/4) cos 2<i>x</i>'},'sin 2x already solves the homogeneous equation, so try y<sub>p</sub> = x(A cos 2x + B sin 2x). Substituting gives −4A sin 2x + 4B cos 2x = sin 2x: A = −1/4, B = 0. The amplitude grows: resonance.'],
['variation of parameters','Use variation of parameters to find a particular solution of <i>y</i>″ + <i>y</i> = sec <i>x</i> on (−π/2, π/2).',{e:'x sin(x)+cos(x) ln(cos(x))',d:[-1.4,1.4],show:'<i>x</i> sin <i>x</i> + cos <i>x</i> ln(cos <i>x</i>)'},'With y₁ = cos x, y₂ = sin x and W = 1: u₁′ = −sin x sec x = −tan x and u₂′ = cos x sec x = 1. So u₁ = ln(cos x), u₂ = x.'],
['undetermined coefficients','Find a constant particular solution of <i>y</i>″ − 3<i>y</i>′ + 2<i>y</i> = 4.',{n:2},'A constant y<sub>p</sub> = A has y″ = y′ = 0, so 2A = 4.']],
g:[
['undetermined coefficients','Polynomial forcing',()=>{const a=nz(-4,4),b=nz(-6,6)*a,c=R(-6,6)*a;
  return{q:`Find the particular solution of the form <i>Ax</i> + <i>B</i> for <i>y</i>″ ${a<0?'−':'+'} ${Math.abs(a)===1?'':Math.abs(a)}<i>y</i> = ${lin([[b,'<i>x</i>'],[c,'']])}.`,a:{e:`(${b}x+${c})/(${a})`,show:lin([[b/a,'<i>x</i>'],[c/a,'']])},ex:mn(`y<sub>p</sub>″ = 0, so ${a}(Ax + B) = ${b}x + ${c}: A = ${b/a}, B = ${c/a}.`)}}],
['undetermined coefficients','Exponential forcing',()=>{const m=R(1,4);let k=nz(-4,4);while(k*k===m*m)k=nz(-4,4);
  return{q:`Find a particular solution of <i>y</i>″ − ${m*m===1?'':m*m}<i>y</i> = <i>e</i><sup>${c1(k)}<i>x</i></sup>, of the form <i>Ae</i><sup>${c1(k)}<i>x</i></sup>.`,a:{e:`e^(${k}x)/${k*k-m*m}`,d:[-1,1],show:`<i>e</i><sup>${c1(k)}<i>x</i></sup>/${k*k-m*m}`.replace('/1<','<')},ex:`Substituting: (${k*k} − ${m*m})A = 1, so A = 1/${k*k-m*m}.`}}],
['undetermined coefficients,oscillation','Cosine forcing',()=>{const w0=R(1,4);let w=R(1,5);while(w===w0)w=R(1,5);
  return{q:`Find the particular solution of the form <i>A</i> cos(${c1(w)}<i>x</i>) for <i>y</i>″ + ${w0*w0===1?'':w0*w0}<i>y</i> = cos(${c1(w)}<i>x</i>).`.replace(/\(1<i>x<\/i>\)/g,'<i>x</i>').replace(/cos(<i>x)/g,'cos $1'),a:{e:`cos(${w}x)/${w0*w0-w*w}`,show:`cos(${w}<i>x</i>)/${mn(w0*w0-w*w)}`},ex:`−${w*w}A + ${w0*w0}A = 1, so A = 1/(${w0*w0} − ${w*w}). It grows as the forcing frequency nears the natural one.`}}]]},

{id:'7.3',t:'Applications',
q:[
['damping,critical damping','A mass of 1 kg hangs on a spring with <i>k</i> = 9 N/m. What damping constant <i>c</i> makes the motion critically damped?',{n:6},'x″ + cx′ + 9x = 0 is critically damped when c² = 4 · 1 · 9.'],
['RLC circuits,oscillation','An LC circuit (no resistance) has <i>L</i> = 1 H and <i>C</i> = 1/4 F. What is its angular frequency ω in radians per second?',{n:2},'Lq″ + q/C = 0 gives ω = 1/√(LC) = 1/√(1/4).'],
['spring constant,hooke\'s law','A 2 kg mass stretches a spring 0.49 m at rest (<i>g</i> = 9.8 m/s²). Find the spring constant in N/m.',{n:40},'At rest the spring force balances the weight: k · 0.49 = 2 · 9.8.']],
g:[
['simple harmonic motion','Period of a spring',()=>{const m=R(1,8),k=R(2,50),T=2*Math.PI*Math.sqrt(m/k);
  return{q:`A mass of ${m} kg on a spring with constant ${k} N/m oscillates without damping. What is the period, in seconds? Give 4 significant figures.`,a:T,ex:`ω = √(k/m) = √(${k}/${m}), and T = 2π/ω ≈ ${T.toFixed(4)}.`}}],
['simple harmonic motion','Spring released from rest',()=>{const m=R(1,4),w=R(1,4),k=m*w*w,d=pk([.1,.2,.5]),t=pk([.5,1,1.5,2]),v=d*Math.cos(w*t);
  return{q:`A ${m} kg mass on a spring with <i>k</i> = ${k} N/m is pulled ${d} m from equilibrium and released from rest. Where is it, in metres from equilibrium, at <i>t</i> = ${t} s? Give 4 significant figures (a signed number).`,a:{n:v,tol:1e-5},ex:`x″ + ${w*w}x = 0 with x(0) = ${d}, x′(0) = 0: x(t) = ${d} cos(${w}t). At ${t}: ${v.toFixed(5)}.`}}],
['damping','Type of damping',()=>{const[m,k,cc]=pk([[1,1,2],[1,4,4],[1,9,6],[2,2,4],[4,1,4],[2,8,8],[3,3,6]]),j=R(0,2),c=j===0?cc:j===1?cc+R(1,4):R(0,cc-1),D=c*c-4*m*k,w=D>0?'overdamped':D===0?'critically damped':'underdamped';
  return{q:`A mass of ${m} kg on a spring with <i>k</i> = ${k} N/m has damping constant ${c} N·s/m. Is the motion overdamped, critically damped or underdamped?`,a:{w:D===0?['critically damped','critical']:[w,w.replace('damped',' damped')],show:w},ex:`Compare c² = ${c*c} with 4mk = ${4*m*k}: ${D>0?'larger, so two real roots: overdamped':D===0?'equal, a double root: critically damped':'smaller, so complex roots: underdamped (it oscillates)'}.`}}]]},

{id:'7.4',t:'Series solutions of differential equations',
q:[
['series solutions','Solve <i>y</i>′ = <i>y</i>, <i>y</i>(0) = 1, with <i>y</i> = Σ<i>a<sub>n</sub>x<sup>n</sup></i>. Find <i>a</i><sub>4</sub>.',{n:1/24,show:'1/24'},'(n + 1)a<sub>n+1</sub> = a<sub>n</sub> and a₀ = 1 give a<sub>n</sub> = 1/n!: the series of eˣ.'],
['series solutions,recurrence relations','Solve <i>y</i>″ + <i>y</i> = 0 with <i>y</i>(0) = 0, <i>y</i>′(0) = 1 as <i>y</i> = Σ<i>a<sub>n</sub>x<sup>n</sup></i>. Find <i>a</i><sub>5</sub>.',{n:1/120,show:'1/120'},'a<sub>n+2</sub> = −a<sub>n</sub>/((n + 2)(n + 1)), a₁ = 1: a₃ = −1/6, a₅ = 1/120. It is sin x.'],
['series solutions,recurrence relations','Airy\'s equation <i>y</i>″ = <i>xy</i> with <i>y</i>(0) = 1, <i>y</i>′(0) = 0, as <i>y</i> = Σ<i>a<sub>n</sub>x<sup>n</sup></i>. Find <i>a</i><sub>3</sub>.',{n:1/6,show:'1/6'},'(n + 2)(n + 1)a<sub>n+2</sub> = a<sub>n−1</sub>, and a₂ = 0. With n = 1: 6a₃ = a₀ = 1.']],
g:[
['series solutions,recurrence relations','Series for y″ = ky',()=>{const k=nz(-4,4),j=R(0,1),n=j?6:4,v=j?k**3/720:k*k/24;
  return{q:`Solve <i>y</i>″ = ${c1(k)}<i>y</i> with <i>y</i>(0) = 1, <i>y</i>′(0) = 0 as <i>y</i> = Σ<i>a<sub>n</sub>x<sup>n</sup></i>. Find <i>a</i><sub>${n}</sub>.`,a:{n:v,show:fr(j?k**3:k*k,j?720:24)},ex:`(n + 2)(n + 1)a<sub>n+2</sub> = ${k}a<sub>n</sub> with a₀ = 1: a₂ = ${fr(k,2)}, a₄ = ${fr(k*k,24)}${j?`, a₆ = ${fr(k**3,720)}`:''}.`}}],
['series solutions','Series for y′ = kxy',()=>{const k=nz(-4,4);
  return{q:`Solve <i>y</i>′ = ${c1(k)}<i>xy</i>, <i>y</i>(0) = 1, as <i>y</i> = Σ<i>a<sub>n</sub>x<sup>n</sup></i>. Find <i>a</i><sub>4</sub>.`,a:{n:k*k/8,show:fr(k*k,8)},ex:`(n + 1)a<sub>n+1</sub> = ${k}a<sub>n−1</sub>, so a₂ = ${fr(k,2)} and a₄ = ${k}a₂/4 = ${fr(k*k,8)}. (The solution is e<sup>${fr(k,2)}x²</sup>.)`}}],
['series solutions,recurrence relations','Series with a variable coefficient',()=>{const c=nz(-6,6),m=R(2,3),v=m===2?c/8:c/48;
  return{q:`Solve <i>y</i>″ − <i>xy</i>′ − <i>y</i> = 0 with <i>y</i>(0) = ${mn(c)}, <i>y</i>′(0) = 0 as <i>y</i> = Σ<i>a<sub>n</sub>x<sup>n</sup></i>. Find <i>a</i><sub>${2*m}</sub>.`,a:{n:v,show:fr(c,m===2?8:48)},ex:`(n + 2)(n + 1)a<sub>n+2</sub> = (n + 1)a<sub>n</sub>, so a<sub>n+2</sub> = a<sub>n</sub>/(n + 2): a₂ = ${fr(c,2)}, a₄ = ${fr(c,8)}${m===3?`, a₆ = ${fr(c,48)}`:''}.`}}]]}
);
// ---- Linear systems x′ = Ax (MIT 18.03, first-order systems) ----
// A 2×2 matrix with integer eigenvalues l1, l2 and eigenvectors (1, p), (1, q), q − p = ±1.
const eig2=()=>{const l1=R(-4,4);let l2=R(-4,4);while(l2===l1)l2=R(-4,4);const p=R(-2,2),q=p+pk([1,-1]),d=q-p;
  const A=[[(l1*q-l2*p)/d,(l2-l1)/d],[p*q*(l1-l2)/d,(l2*q-l1*p)/d]];return{A,l1,l2,p,q}};
const KIND={saddle:['saddle','saddle point','a saddle'],'stable node':['stable node','sink','nodal sink','stable nodal sink'],'unstable node':['unstable node','source','nodal source','unstable nodal source'],
  'stable spiral':['stable spiral','spiral sink','stable focus','spiral sink (stable)'],'unstable spiral':['unstable spiral','spiral source','unstable focus'],center:['center','centre']};
const kindOf=(T,D)=>D<0?'saddle':T===0?'center':T*T>4*D?(T<0?'stable node':'unstable node'):(T<0?'stable spiral':'unstable spiral');
SECS.push(
{id:'D1',t:'Linear systems and the matrix form',
q:[
['systems of differential equations,second-order equations','Write <i>y</i>″ + 3<i>y</i>′ + 2<i>y</i> = 0 as <b>x</b>′ = <i>A</i><b>x</b> with <b>x</b> = (<i>y</i>, <i>y</i>′). Give the entries of <i>A</i> row by row: <i>a</i><sub>11</sub>, <i>a</i><sub>12</sub>, <i>a</i><sub>21</sub>, <i>a</i><sub>22</sub>.',{l:[0,1,-2,-3]},'x₁′ = y′ = x₂ and x₂′ = y″ = −2y − 3y′ = −2x₁ − 3x₂.'],
['eigenvalues,systems of differential equations','For which λ is <b>x</b>(<i>t</i>) = <i>e</i><sup>λ<i>t</i></sup>(1, 1) a solution of <b>x</b>′ = <i>A</i><b>x</b> with <i>A</i> = [[3, −1], [1, 1]]?',{n:2},'Substituting gives λv = Av with v = (1, 1). Av = (2, 2) = 2v.']],
g:[
['differential equations,exponential decay,half-life','Exponential decay',()=>{let h=R(2,9),k=R(2,4),n=R(1,5)*160;return{q:`y′ = −ky with half-life ${h} hours. Starting from ${n}, what is y after ${h*k} hours?`,a:n/2**k,ex:`This is the 1 × 1 system x′ = ax with a = −k < 0, so it decays. ${h*k} hours is ${k} half-lives: ${n}/2<sup>${k}</sup> = ${n/2**k}.`}},'mvc-gfyiny'],
['systems of differential equations','Right-hand side of a system',()=>{const A=[rv(2,-4,4),rv(2,-4,4)],x=rv(2,-3,3);
  return{q:`<b>x</b>′ = <i>A</i><b>x</b> with <i>A</i> = ${mat(A)}. At the moment <b>x</b> = (${x.map(mn).join(', ')}), what is <b>x</b>′? Give the components separated by a comma.`,a:{l:[dot(A[0],x),dot(A[1],x)]},ex:mn(`Ax = (${A[0][0]}·${x[0]} + ${A[0][1]}·${x[1]}, ${A[1][0]}·${x[0]} + ${A[1][1]}·${x[1]}) = (${dot(A[0],x)}, ${dot(A[1],x)}).`)}}],
['systems of differential equations,decoupled systems','Decoupled system',()=>{const a=nz(-2,2),b=nz(-2,2),p=nz(-4,4),q=nz(-4,4);
  return{q:`Solve <i>x</i>′ = ${c1(a)}<i>x</i>, <i>y</i>′ = ${c1(b)}<i>y</i> with <i>x</i>(0) = ${mn(p)}, <i>y</i>(0) = ${mn(q)}. Give <i>x</i>(1), <i>y</i>(1) separated by a comma (exact or 4 significant figures).`,a:{l:[p*Math.exp(a),q*Math.exp(b)],tol:1e-4,show:`${c1(p)}e<sup>${mn(a)}</sup>, ${c1(q)}e<sup>${mn(b)}</sup>`},ex:`A diagonal matrix decouples the system: x = ${mn(p)}e<sup>${mn(a)}t</sup> and y = ${mn(q)}e<sup>${mn(b)}t</sup>.`}}],
['systems of differential equations,second-order equations','Second-order equation as a system',()=>{const p=R(-5,5),q=R(-5,5);
  return{q:`Write <i>y</i>″ ${lin([[p,'<i>y</i>′'],[q,'<i>y</i>']]).replace(/^(?!−)/,'+ ').replace(/^−/,'− ')} = 0 as <b>x</b>′ = <i>A</i><b>x</b> with <b>x</b> = (<i>y</i>, <i>y</i>′). Give the entries of <i>A</i> row by row, separated by commas.`.replace('+ 0 = 0','= 0'),a:{l:[0,1,-q,-p]},ex:mn(`x₁′ = x₂ and x₂′ = y″ = ${-q}x₁ + ${-p}x₂.`)}}]]},

{id:'D2',t:'Eigenvalues and eigenvectors: the real distinct case',
q:[
['eigenvalues','Find the eigenvalues of [[4, 1], [2, 3]]. Give them separated by a comma.',{l:[5,2],set:1},'λ² − 7λ + 10 = 0: the trace is 7 and the determinant 10.'],
['eigenvalues,long-term behavior','<b>x</b>′ = <i>A</i><b>x</b> with <i>A</i> = [[−1, 0], [0, −3]]. Every solution decays. Which eigenvalue sets the rate of decay for large <i>t</i> (for a typical starting point)?',{n:-1},'x = c₁e<sup>−t</sup>(1, 0) + c₂e<sup>−3t</sup>(0, 1). The e<sup>−3t</sup> term dies faster, so solutions end up along (1, 0), decaying like e<sup>−t</sup>.'],
['eigenvalues','Find the eigenvalues of [[1, 2], [2, 1]]. Give them separated by a comma.',{l:[3,-1],set:1},'(1 − λ)² = 4 gives λ = 3 or −1. One positive and one negative eigenvalue: a saddle.']],
g:[
['eigenvalues','Eigenvalues of a 2×2 matrix',()=>{const{A,l1,l2}=eig2();
  return{q:`Find the eigenvalues of <i>A</i> = ${mat(A)}. Give them separated by a comma.`,a:{l:[l1,l2],set:1},ex:mn(`λ² − (trace)λ + det = λ² − ${l1+l2}λ + ${l1*l2} = (λ − ${l1})(λ − ${l2}).`).replace(/− −/g,'+ ')}}],
['eigenvectors','Eigenvector for an eigenvalue',()=>{const{A,l1,p}=eig2();
  return{q:`<i>A</i> = ${mat(A)} has eigenvalue ${mn(l1)}. Its eigenvectors are multiples of (1, <i>v</i>). Find <i>v</i>.`,a:p,ex:mn(`Solve (A − ${l1}I)(1, v) = 0. The first row gives ${A[0][0]-l1} + ${A[0][1]}v = 0, so v = ${p}.`)}}],
['eigenvectors,initial value problems','Constants in the general solution',()=>{const{A,l1,l2,p,q}=eig2(),c1v=nz(-3,3),c2v=nz(-3,3),x0=[c1v+c2v,c1v*p+c2v*q];
  return{q:`<b>x</b>′ = <i>A</i><b>x</b> with <i>A</i> = ${mat(A)} has solutions <b>x</b> = <i>c</i><sub>1</sub>${l1?`<i>e</i><sup>${c1(l1)}<i>t</i></sup>`:''}(1, ${mn(p)}) + <i>c</i><sub>2</sub>${l2?`<i>e</i><sup>${c1(l2)}<i>t</i></sup>`:''}(1, ${mn(q)}). Find <i>c</i><sub>1</sub>, <i>c</i><sub>2</sub> for <b>x</b>(0) = (${x0.map(mn).join(', ')}).`,a:{l:[c1v,c2v]},ex:mn(`At t = 0: c₁ + c₂ = ${x0[0]} and ${p}c₁ + ${q}c₂ = ${x0[1]}, so c₁ = ${c1v}, c₂ = ${c2v}.`)}}]]},

{id:'D3',t:'Complex and repeated eigenvalues',
q:[
['complex eigenvalues,oscillation','<b>x</b>′ = <i>A</i><b>x</b> with <i>A</i> = [[0, 1], [−4, 0]]. Every solution is periodic. What is the period? Give the exact value.',{n:Math.PI,show:'π'},'λ² + 4 = 0 gives λ = ±2i, so solutions are combinations of cos 2t and sin 2t.'],
['complex eigenvalues,stability','<i>A</i> = [[−1, −4], [1, −1]]. Its eigenvalues are complex. What is their real part?',{n:-1},'λ² + 2λ + 5 = 0 gives λ = −1 ± 2i. The real part −1 makes solutions spiral in like e<sup>−t</sup>.'],
['repeated eigenvalues','<i>A</i> = [[3, 1], [−1, 1]] has a repeated eigenvalue. What is it?',{n:2},'trace 4 and determinant 4: λ² − 4λ + 4 = (λ − 2)².']],
g:[
['complex eigenvalues','Complex eigenvalues',()=>{const a=R(-3,3),b=R(1,4);
  return{q:`The eigenvalues of <i>A</i> = ${mat([[a,-b],[b,a]])} are α ± β<i>i</i> with β > 0. Give α, β separated by a comma.`,a:{l:[a,b]},ex:mn(`(${a} − λ)² + ${b*b} = 0 gives λ = ${a} ± ${b}i.`)}}],
['complex eigenvalues,oscillation','Frequency of oscillation',()=>{const w=R(1,3),[be,ga]=pk([[1,w*w],[w*w,1],...(w>1?[[w,w]]:[])]),al=R(-2,2);
  return{q:`Solutions of <b>x</b>′ = <i>A</i><b>x</b> with <i>A</i> = ${mat([[al,be],[-ga,al]])} rotate with angular frequency ω (the imaginary part of the eigenvalues). Find ω.`,a:w,ex:mn(`(${al} − λ)² + ${be*ga} = 0 gives λ = ${al} ± ${w}i.`)}}],
['repeated eigenvalues,initial value problems','Repeated eigenvalue solution',()=>{const r=R(-2,2),p=nz(-3,3),q=nz(-3,3),v=Math.exp(r)*(p+q);
  return{q:`Solve <b>x</b>′ = <i>A</i><b>x</b> with <i>A</i> = ${mat([[r,1],[0,r]])} and <b>x</b>(0) = (${mn(p)}, ${mn(q)}). Find <i>x</i><sub>1</sub>(1). Give the exact value or 4 significant figures.`,a:{n:v,show:p+q?`${c1(p+q)}e<sup>${mn(r)}</sup>`.replace('e<sup>0</sup>',''):'0'},ex:mn(`x₂ = ${q}e<sup>${r}t</sup>, then x₁′ = ${r}x₁ + x₂ gives x₁ = (${p} + ${q}t)e<sup>${r}t</sup>. The t e<sup>rt</sup> term is the mark of a repeated eigenvalue with one eigenvector.`)}}]]},

{id:'D4',t:'Phase portraits and stability',
q:[
['differential equations,eigenvalues','Do all solutions of <b>x</b>′ = <i>A</i><b>x</b> with <i>A</i> = [[−2, 5], [−1, −2]] tend to 0 as <i>t</i> → ∞? Answer yes or no.',cvw(),'The eigenvalues are −2 ± √5 i. Solutions decay to 0 from every start exactly when all eigenvalues have negative real part, since each mode behaves like e<sup>λt</sup>.','mvc-am4leu'],
['phase portraits','Classify the origin for <b>x</b>′ = <i>A</i><b>x</b> with <i>A</i> = [[0, 3], [−3, 0]]: saddle, stable or unstable node, stable or unstable spiral, or center.',{w:KIND.center,show:'center'},'λ = ±3i, purely imaginary: closed orbits round the origin.'],
['linearization,phase portraits','The pendulum <i>x</i>′ = <i>y</i>, <i>y</i>′ = −sin <i>x</i> has an equilibrium at (π, 0) (upside down). Linearize there and classify it: saddle, node, spiral or center.',{w:KIND.saddle,show:'saddle'},'The Jacobian at (π, 0) is [[0, 1], [−cos π, 0]] = [[0, 1], [1, 0]], with eigenvalues ±1.']],
g:[
['phase portraits,trace-determinant plane','Classify by trace and determinant',()=>{let A,T,D;do{A=[rv(2,-4,4),rv(2,-4,4)];T=A[0][0]+A[1][1];D=A[0][0]*A[1][1]-A[0][1]*A[1][0]}while(!D||T*T===4*D);const k=kindOf(T,D);
  return{q:`Classify the origin for <b>x</b>′ = <i>A</i><b>x</b> with <i>A</i> = ${mat(A)}: saddle, stable node, unstable node, stable spiral, unstable spiral or center.`,a:{w:KIND[k],show:k},ex:mn(`trace T = ${T}, determinant D = ${D}, T² − 4D = ${T*T-4*D}. `)+(D<0?'D < 0: real eigenvalues of opposite signs, a saddle.':T===0?'T = 0 and D > 0: purely imaginary eigenvalues, a center.':T*T>4*D?`T² > 4D: real eigenvalues of one sign, a node, ${T<0?'stable since T < 0':'unstable since T > 0'}.`:`T² < 4D: complex eigenvalues, a spiral, ${T<0?'stable since T < 0':'unstable since T > 0'}.`)}}],
['stability,eigenvalues','Stability from eigenvalues',()=>{const a=nz(-4,4),d=nz(-4,4),b=R(-5,5);
  return{q:`Is the origin asymptotically stable for <b>x</b>′ = <i>A</i><b>x</b>, <i>A</i> = ${mat([[a,b],[0,d]])}? Answer yes or no.`,a:a<0&&d<0?cvw():nvw(),ex:mn(`A is triangular, so its eigenvalues are the diagonal entries ${a} and ${d}. `)+(a<0&&d<0?'Both are negative: yes.':'At least one is positive: no.')}}],
['trace-determinant plane','Trace and determinant',()=>{const A=[rv(2,-6,6),rv(2,-6,6)];
  return{q:`Find the trace and the determinant of <i>A</i> = ${mat(A)}, separated by a comma.`,a:{l:[A[0][0]+A[1][1],A[0][0]*A[1][1]-A[0][1]*A[1][0]]},ex:mn(`T = ${A[0][0]} + ${A[1][1]}, D = ${A[0][0]}·${A[1][1]} − ${A[0][1]}·${A[1][0]}. They are the sum and product of the eigenvalues.`)}}]]},

{id:'D5',t:'Matrix exponentials and fundamental matrices',
q:[
['matrix exponential,rotation','For <i>A</i> = [[0, −1], [1, 0]], <i>e</i><sup><i>At</i></sup> is a rotation matrix. Give the entries of <i>e</i><sup><i>A</i>π/2</sup> row by row, separated by commas.',{l:[0,-1,1,0]},'e<sup>At</sup> = [[cos t, −sin t], [sin t, cos t]], and at t = π/2 this is [[0, −1], [1, 0]].'],
['matrix exponential,determinants','<i>A</i> is a 2×2 matrix with trace 3. Find det(<i>e</i><sup><i>A</i></sup>). Give the exact value.',{n:Math.exp(3),show:'<i>e</i><sup>3</sup>'},'det e<sup>A</sup> = e<sup>trace A</sup>: the determinant is the product of e<sup>λ</sup> over the eigenvalues.'],
['matrix exponential','<i>A</i> = [[1, 0], [0, 2]]. Give the entries of (<i>e</i><sup><i>A</i></sup>)<sup>−1</sup> row by row, separated by commas.',{l:[1/Math.E,0,0,Math.exp(-2)],show:'1/e, 0, 0, e<sup>−2</sup>'},'(e<sup>A</sup>)<sup>−1</sup> = e<sup>−A</sup>, which for a diagonal matrix exponentiates the diagonal.']],
g:[
['matrix exponential','Exponential of a diagonal matrix',()=>{const a=nz(-2,2),b=nz(-2,2);
  return{q:`Find <i>e</i><sup><i>A</i></sup> for <i>A</i> = ${mat([[a,0],[0,b]])}. Give the entries row by row, separated by commas (exact or 4 significant figures).`,a:{l:[Math.exp(a),0,0,Math.exp(b)],tol:1e-4,show:`e<sup>${mn(a)}</sup>, 0, 0, e<sup>${mn(b)}</sup>`},ex:`Powers of a diagonal matrix are diagonal, so the series Σ Aⁿ/n! exponentiates each diagonal entry.`}}],
['matrix exponential,nilpotent matrices','Exponential of a nilpotent matrix',()=>{const k=nz(-5,5),t=R(1,4);
  return{q:`<i>A</i> = ${mat([[0,k],[0,0]])}. Find the top-right entry of <i>e</i><sup><i>A</i>${t}</sup>, that is, of <i>e</i><sup><i>At</i></sup> at <i>t</i> = ${t}.`.replace(`<sup><i>A</i>${t}</sup>`,`<sup>${t}<i>A</i></sup>`),a:k*t,ex:mn(`A² = 0, so the series stops: e<sup>At</sup> = I + At = [[1, ${k}t], [0, 1]]. At t = ${t}: ${k*t}.`)}}],
['matrix exponential,initial value problems','Solution by a matrix exponential',()=>{const r=R(-1,1),k=nz(-3,3),p=nz(-3,3),q=nz(-3,3),e=Math.exp(r);
  return{q:`Solve <b>x</b>′ = <i>A</i><b>x</b> with <i>A</i> = ${mat([[r,k],[0,r]])} and <b>x</b>(0) = (${mn(p)}, ${mn(q)}) using <b>x</b>(<i>t</i>) = <i>e</i><sup><i>At</i></sup><b>x</b>(0). Give <b>x</b>(1) as two numbers separated by a comma (exact or 4 significant figures).`,a:{l:[e*(p+k*q),e*q],tol:1e-4,show:[p+k*q,q].map(c=>!c?'0':!r?mn(c):`${c1(c)}e${r===1?'':`<sup>${mn(r)}</sup>`}`).join(', ')},ex:mn(`A = ${r}I + N with N = [[0, ${k}], [0, 0]], N² = 0, and I commutes with N: e<sup>At</sup> = e<sup>${r}t</sup>(I + Nt). At t = 1 that sends (${p}, ${q}) to e<sup>${r}</sup>(${p} + ${k}·${q}, ${q}).`)}}]]}
);
// The final exam. None of these are in the section quizzes: the same ideas, in new forms.
const FIN={q:[
['cross product,equations of planes','The plane through (1, 0, 0), (0, 2, 0) and (0, 0, 3) can be written 6<i>x</i> + 3<i>y</i> + 2<i>z</i> = <i>d</i>. Find <i>d</i>.',{n:6},'A normal is ⟨−1, 2, 0⟩ × ⟨−1, 0, 3⟩ = ⟨6, 3, 2⟩. Substituting (1, 0, 0) gives d = 6. (Or: x/1 + y/2 + z/3 = 1, times 6.)'],
['angle between vectors,dot product','Find the angle between a diagonal of a cube and one of its edges, in radians. Give 4 significant figures.',{n:Math.acos(1/Math.sqrt(3)),show:'arccos(1/√3) ≈ 0.9553'},'Take the diagonal ⟨1, 1, 1⟩ and the edge ⟨1, 0, 0⟩: cos θ = 1/√3.'],
['distance to a plane','Find the distance between the parallel planes <i>x</i> + 2<i>y</i> + 2<i>z</i> = 3 and <i>x</i> + 2<i>y</i> + 2<i>z</i> = 12.',{n:3},'Take a point of the first, such as (3, 0, 0), and find its distance to the second: |3 − 12|/3.'],
['spherical coordinates,cylindrical coordinates','Convert the spherical point (ρ, θ, φ) = (4, π/3, π/6) to cylindrical coordinates (<i>r</i>, θ, <i>z</i>). Give them separated by commas.',{l:[2,Math.PI/3,2*Math.sqrt(3)],show:'2, π/3, 2√3'},'r = ρ sin φ = 2, θ is unchanged, z = ρ cos φ = 2√3.'],
['curvature,space curves','Find the curvature of the helix <b>r</b>(<i>t</i>) = ⟨3 cos <i>t</i>, 3 sin <i>t</i>, 4<i>t</i>⟩.',{n:3/25,show:'3/25'},'κ = |r′ × r″|/|r′|³. |r′| = 5 and |r′ × r″| = |⟨12 sin t, −12 cos t, 9⟩| = 15, so κ = 15/125. (In general a/(a² + b²).)'],
['arc length of space curves','Find the length of <b>r</b>(<i>t</i>) = ⟨2<i>t</i>, <i>t</i><sup>2</sup>, ln <i>t</i>⟩ from <i>t</i> = 1 to <i>t</i> = <i>e</i>. Give the exact value.',{n:Math.exp(2),show:'<i>e</i><sup>2</sup>'},'|r′| = √(4 + 4t² + 1/t²) = 2t + 1/t, a perfect square. ∫₁<sup>e</sup> (2t + 1/t) dt = e² − 1 + 1.'],
['projectile motion','A ball is launched from the ground at 20 m/s at 30° above the horizontal (<i>g</i> = 9.8 m/s²). How many seconds is it in the air? Give 4 significant figures.',{n:20/9.8,show:'≈ 2.041'},'The vertical velocity starts at 20 sin 30° = 10, and z = 10t − 4.9t² is 0 again at t = 10/4.9.'],
['limits of functions of two variables,squeeze theorem','Find lim<sub>(<i>x</i>, <i>y</i>)→(0, 0)</sub> <i>xy</i>/√(<i>x</i><sup>2</sup> + <i>y</i><sup>2</sup>), or type dne if it does not exist.',{n:0},'|xy| ≤ (x² + y²)/2, so the quotient is at most √(x² + y²)/2 in size, which tends to 0.'],
['chain rule,partial derivatives','<i>z</i> = <i>f</i>(<i>x</i>, <i>y</i>) with <i>f<sub>x</sub></i>(1, 1) = 2 and <i>f<sub>y</sub></i>(1, 1) = −3. Put <i>x</i> = <i>s</i><sup>2</sup> and <i>y</i> = <i>st</i>. Find ∂<i>z</i>/∂<i>t</i> at (<i>s</i>, <i>t</i>) = (1, 1).',{n:-3},'∂z/∂t = f<sub>x</sub> · ∂x/∂t + f<sub>y</sub> · ∂y/∂t = 2 · 0 + (−3) · s, with s = 1.'],
['directional derivatives,gradient','In which direction is the directional derivative of <i>f</i>(<i>x</i>, <i>y</i>) = <i>x</i><sup>2</sup> − <i>y</i><sup>2</sup> at (2, 1) equal to 0? Give the unit vector with positive <i>x</i>-component, components separated by a comma.',{l:[1/Math.sqrt(5),2/Math.sqrt(5)],show:'1/√5, 2/√5'},'∇f(2, 1) = ⟨4, −2⟩. D<sub>u</sub>f = ∇f · u = 0 when u is perpendicular to it, along ⟨1, 2⟩.'],
['critical points,second derivative test','How many saddle points does <i>f</i>(<i>x</i>, <i>y</i>) = <i>x</i><sup>3</sup> − 3<i>x</i> + <i>y</i><sup>3</sup> − 3<i>y</i> have?',{n:2},'The critical points are (±1, ±1), and D = 36xy. D < 0 at (1, −1) and (−1, 1); (1, 1) is a minimum and (−1, −1) a maximum.'],
['Lagrange multipliers,optimization','Find the maximum of <i>x</i> + 2<i>y</i> + 2<i>z</i> on the sphere <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> + <i>z</i><sup>2</sup> = 4.',{n:6},'⟨1, 2, 2⟩ = 2λ⟨x, y, z⟩ puts the point along ⟨1, 2, 2⟩: (2/3, 4/3, 4/3), where the value is 2 · 3 = 6.'],
['reversing the order of integration,iterated integrals','Evaluate ∫<sub>0</sub><sup>1</sup> ∫<sub>√<i>y</i></sub><sup>1</sup> <i>e</i><sup><i>x</i><sup>3</sup></sup> d<i>x</i> d<i>y</i>. Give the exact value.',{n:(Math.E-1)/3,show:'(<i>e</i> − 1)/3'},'The region is 0 ≤ y ≤ x², 0 ≤ x ≤ 1. In that order: ∫₀¹ x²e<sup>x³</sup> dx = (e − 1)/3.'],
['polar double integrals,volume by double integrals','Find the volume under <i>z</i> = <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> above the disk <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> ≤ 4. Give the exact value.',{n:8*Math.PI,show:'8π'},'∫₀<sup>2π</sup>∫₀² r² · r dr dθ = 2π · 4.'],
['spherical coordinates,volume','Find the volume of the solid between the spheres ρ = 1 and ρ = 2. Give the exact value.',{n:28*Math.PI/3,show:'28π/3'},'∫₀<sup>2π</sup>∫₀<sup>π</sup>∫₁² ρ² sin φ dρ dφ dθ = 4π(8 − 1)/3.'],
['jacobians,change of variables','<i>R</i> is the square |<i>x</i>| + |<i>y</i>| ≤ 1. Use <i>u</i> = <i>x</i> − <i>y</i>, <i>v</i> = <i>x</i> + <i>y</i> to evaluate ∬<sub><i>R</i></sub> (<i>x</i> − <i>y</i>)<sup>2</sup> d<i>A</i>.',{n:2/3,show:'2/3'},'R becomes −1 ≤ u, v ≤ 1 and dA = (1/2) du dv: (1/2)∫∫u² du dv = (1/2)(2/3)(2).'],
['potential functions,conservative fields','<b>F</b> = ⟨2<i>xy</i> + <i>z</i>, <i>x</i><sup>2</sup>, <i>x</i>⟩. Find the work it does moving a particle from (0, 0, 0) to (1, 2, 3) along any path.',{n:5},'F = ∇f with f = x²y + xz. Work = f(1, 2, 3) − f(0, 0, 0) = 2 + 3.'],
['curl,conservative fields','For which <i>a</i> is <b>F</b> = ⟨<i>ay</i>, <i>x</i> + <i>z</i>, <i>y</i>⟩ conservative on ℝ<sup>3</sup>?',{n:1},'curl F = ⟨1 − 1, 0 − 0, 1 − a⟩, which is 0 exactly when a = 1 (and ℝ³ is simply connected).'],
["stokes' theorem,curl",'Find the counterclockwise circulation (seen from above) of <b>F</b> = ⟨2<i>z</i>, <i>x</i>, <i>y</i>⟩ around the circle <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup> = 4, <i>z</i> = 3. Give the exact value.',{n:4*Math.PI,show:'4π'},'curl F = ⟨1, 2, 1⟩. Through the disk of radius 2 at height 3, with n = k, its flux is 1 · 4π.'],
['surface area,surface integrals','Find the area of the part of the plane <i>x</i> + <i>y</i> + <i>z</i> = 1 in the first octant. Give the exact value.',{n:Math.sqrt(3)/2,show:'√3/2'},'z = 1 − x − y over the triangle of area 1/2, and dS = √(1 + 1 + 1) dA.'],
['characteristic equation,initial value problems','Solve <i>y</i>″ − 4<i>y</i> = 0, <i>y</i>(0) = 1, <i>y</i>′(0) = 0, and find <i>y</i>(ln 2).',{n:17/8,show:'17/8'},'y = (e<sup>2x</sup> + e<sup>−2x</sup>)/2 = cosh 2x. At ln 2: (4 + 1/4)/2.'],
['resonance,undetermined coefficients','For which forcing frequency ω > 0 does <i>y</i>″ + 9<i>y</i> = cos(ω<i>t</i>) have solutions that grow without bound?',{n:3},'Resonance happens when ω equals the natural frequency √9; then the particular solution has a factor t.'],
['damping,complex roots','The motion <i>x</i>″ + 2<i>x</i>′ + 5<i>x</i> = 0 is underdamped. What is its angular frequency of oscillation (quasi-frequency)?',{n:2},'r² + 2r + 5 = 0 gives r = −1 ± 2i: x = e<sup>−t</sup>(c₁ cos 2t + c₂ sin 2t).'],
['series solutions,recurrence relations','Solve <i>y</i>″ + <i>xy</i> = 0 with <i>y</i>(0) = 0, <i>y</i>′(0) = 1 as <i>y</i> = Σ<i>a<sub>n</sub>x<sup>n</sup></i>. Find <i>a</i><sub>4</sub>.',{n:-1/12,show:'−1/12'},'(n + 2)(n + 1)a<sub>n+2</sub> = −a<sub>n−1</sub>. With n = 2: 12a₄ = −a₁ = −1.'],
['matrix exponential,eigenvectors','<i>A</i> = [[2, 1], [1, 2]] and <b>v</b> = (1, 1). Find the first component of <i>e</i><sup><i>A</i></sup><b>v</b>. Give the exact value.',{n:Math.exp(3),show:'<i>e</i><sup>3</sup>'},'v is an eigenvector with Av = 3v, so e<sup>A</sup>v = e³v.'],
['phase portraits,linearization','The system <i>x</i>′ = <i>x</i> − <i>xy</i>, <i>y</i>′ = −<i>y</i> + <i>xy</i> has an equilibrium at (1, 1). Classify its linearization: saddle, stable or unstable node, stable or unstable spiral, or center.',{w:['center','centre'],show:'center'},'The Jacobian is [[1 − y, −x], [y, −1 + x]], which at (1, 1) is [[0, −1], [1, 0]], with eigenvalues ±i.']],
g:[
['projections,orthogonality','Perpendicular part of a vector',()=>{const v=[nz(-2,2),nz(-2,2),R(-2,2)],u=rv(3),k=dot(u,v),n=dot(v,v),w=u.map((x,i)=>x-v[i]*k/n);
  return{q:`Write <b>u</b> = ${vs(u)} as a vector parallel to <b>v</b> = ${vs(v)} plus a vector perpendicular to <b>v</b>. Give the perpendicular part, components separated by commas.`,a:{l:w,show:u.map((x,i)=>fr(x*n-v[i]*k,n)).join(', ')},ex:`The parallel part is (u · v/v · v)v = (${mn(k)}/${n})${vs(v)}. Subtract it from u.`}}],
['tangent planes,gradient','Tangent plane to a hyperboloid',()=>{let a,b,c;do{a=nz(-3,3);b=nz(-3,3);c=nz(-3,3)}while(a*a+b*b-c*c===0);const d=a*a+b*b-c*c;
  return{q:`The point (${mn(a)}, ${mn(b)}, ${mn(c)}) is on the surface ${X}<sup>2</sup> + ${Y}<sup>2</sup> − ${Z}<sup>2</sup> = ${mn(d)}. Its tangent plane there is ${lin([[a,X],[b,Y],[-c,Z]])} = <i>d</i>. Find <i>d</i>.`,a:d,ex:mn(`The gradient ⟨2x, 2y, −2z⟩ = 2⟨${a}, ${b}, ${-c}⟩ is normal. Substituting the point: ${a*a} + ${b*b} − ${c*c} = ${d}.`)}}],
['center of mass,triple integrals','Center of mass of a cube with density z',()=>{const a=R(1,4)*3;
  return{q:`The cube [0, ${a}]<sup>3</sup> has density δ = <i>z</i>. Find its center of mass, coordinates separated by commas.`,a:{l:[a/2,a/2,2*a/3]},ex:`m = ∭z dV = ${a}² · ${a}²/2. ∭z² dV = ${a}² · ${a}³/3, so z̄ = 2 · ${a}/3. By symmetry x̄ = ȳ = ${a/2}.`}}],
["green's theorem,area",'Area of an ellipse by a line integral',()=>{const a=R(1,6),b=R(1,6);
  return{q:`Use the area formula <i>A</i> = (1/2)∮ (<i>x</i> d<i>y</i> − <i>y</i> d<i>x</i>) with <i>x</i> = ${a} cos <i>t</i>, <i>y</i> = ${b} sin <i>t</i>, 0 ≤ <i>t</i> ≤ 2π, to find the area of that ellipse. Give the exact value.`.replace(/ 1 (cos|sin)/g,' $1'),a:{n:Math.PI*a*b,show:`${a*b===1?'':a*b}π`},ex:`x dy − y dx = ${a*b}(cos²t + sin²t) dt, so A = (1/2) · ${a*b} · 2π.`}}],
['divergence theorem,flux integrals','Flux out of a ball by the divergence theorem',()=>{const a=R(1,3);
  return{q:`Find the outward flux of <b>F</b> = ⟨<i>xy</i><sup>2</sup>, <i>yz</i><sup>2</sup>, <i>zx</i><sup>2</sup>⟩ through the sphere of radius ${a} centred at the origin. Give the exact value.`,a:{n:4*Math.PI*a**5/5,show:piF(4*a**5,5)},ex:`div F = y² + z² + x² = ρ². ∭ρ² dV = ∫₀<sup>2π</sup>∫₀<sup>π</sup>∫₀<sup>${a}</sup> ρ⁴ sin φ dρ dφ dθ = 4π · ${a}⁵/5.`}}],
['stability,eigenvalues','Stability of a general 2×2 system',()=>{let A,T,D;do{A=[rv(2,-4,4),rv(2,-4,4)];T=A[0][0]+A[1][1];D=A[0][0]*A[1][1]-A[0][1]*A[1][0]}while(!D||!T||A[1][0]===0);const st=T<0&&D>0;
  return{q:`Do all solutions of <b>x</b>′ = <i>A</i><b>x</b> tend to 0 as <i>t</i> → ∞, for <i>A</i> = ${mat(A)}? Answer yes or no.`,a:st?cvw():nvw(),ex:mn(`trace ${T}, determinant ${D}. `)+(st?'T < 0 and D > 0 put both eigenvalues (or their real parts) below 0.':D<0?'D < 0: a saddle, with one positive eigenvalue.':'T > 0: an eigenvalue has positive real part.')}}]]};
// Tidy the generated text: drop coefficients and powers of 1, terms with coefficient 0, and doubled signs.
{const one=s=>s.replace(/([a-zα-ω])(<\/i>)?<sup>1<\/sup>/g,'$1$2').replace(/(^|[^\d.\w>])1(<i>[a-zα-ω]<\/i>)/g,'$1$2');
 const tq=s=>one(s);
 const tx=s=>one(s.replace(/(^|[ (=])-(\d)/g,'$1−$2')).replace(/\+ −/g,'− ').replace(/− −/g,'+ ').replace(/\(1\/1\) ?/g,'').replace(/\/1(?![\d.])/g,'')
   .replace(/(^|[^\d.\w])1([a-zα-ω])(?![a-z(])/g,'$1$2').replace(/>1([a-z])/g,'>$1').replace(/−1([a-z])(?![a-z(])/g,'−$1')
   .replace(/ [+−] 0[a-zα-ω][₀-₉]*(?![a-z(])/g,'').replace(/ [+−] 0\([^)]*\)/g,'')
   .replace(/(<i>)?e(<\/i>)?<sup>0(<i>)?t(<\/i>)?<\/sup>/g,'').replace(/(^|[ (=])0[a-zα-ω][₀-₉]* \+ /g,'$1').replace(/(^|[ (=])0[a-zα-ω][₀-₉]* − /g,'$1−').replace(/= 0[a-zα-ω][₀-₉]*\./g,'= 0.');
 for(const L of[...SECS,FIN])(L.g||[]).forEach(g=>{const f=g[2];g[2]=()=>{const r=f();r.q=tq(r.q);r.ex=tx(r.ex);if(r.a&&typeof r.a==='object'&&r.a.show)r.a.show=tq(r.a.show);return r}})}
course('mvc',{fresh:1,chs:{2:'Vectors in space',3:'Vector-valued functions',4:'Differentiation of functions of several variables',5:'Multiple integration',6:'Vector calculus',7:'Second-order differential equations',D:'Linear systems of differential equations'},secs:SECS,fin:FIN});}
