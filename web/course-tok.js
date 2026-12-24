// Tokenization, by the chapters of Karpathy's lecture "Let's build the GPT Tokenizer" (grouped as the
// lecture runs), with minbpe, and a last section on Sennrich et al., section 3.
// Every answer is typed. Conceptual questions ask for a word or a choice between two named options.
// The final exam's problems appear in no quiz. Formats: see mod() in engine.js and answers.js.
{const SECS=[];
const C=x=>String(x).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const pick=a=>a[R(0,a.length-1)];
// UTF-8 and UTF-16 lengths of a string, from its code points.
const u8=s=>[...s].reduce((n,c)=>{const p=c.codePointAt(0);return n+(p<0x80?1:p<0x800?2:p<0x10000?3:4)},0);
const u16=s=>[...s].reduce((n,c)=>n+(c.codePointAt(0)<0x10000?2:4),0);
// The UTF-8 bytes of a string.
const enc=s=>[...s].flatMap(c=>{const p=c.codePointAt(0);return p<0x80?[p]:p<0x800?[0xC0|p>>6,0x80|p&63]:p<0x10000?[0xE0|p>>12,0x80|p>>6&63,0x80|p&63]:[0xF0|p>>18,0x80|p>>12&63,0x80|p>>6&63,0x80|p&63]});
const cps=s=>[...s].map(c=>`${c} is U+${c.codePointAt(0).toString(16).toUpperCase().padStart(4,'0')}`).join(', ');
// BPE as in minbpe: count adjacent pairs (overlapping), take the most frequent, ties going to the pair
// that occurs first; merge left to right without overlaps. Tokens are shown as the letters they stand for.
const stats=ids=>{const m=new Map();for(let i=0;i+1<ids.length;i++){const k=ids[i]+'|'+ids[i+1];m.set(k,(m.get(k)||0)+1)}return m};
const best=m=>{let b=null,v=0,tie=false;for(const[k,c]of m){if(c>v){b=k;v=c;tie=false}else if(c===v)tie=true}return{b,v,tie}};
const merge=(ids,k)=>{const[a,b]=k.split('|'),o=[];for(let i=0;i<ids.length;i++){if(i+1<ids.length&&ids[i]===a&&ids[i+1]===b){o.push(a+b);i++}else o.push(ids[i])}return o};
// Train k merges on a random string, with a clear winner (count at least 2, no tie) at every step.
function train(alpha,len,k){for(;;){let ids=Array.from({length:len},()=>pick(alpha));const s=ids.join(''),steps=[];let ok=true;
  for(let j=0;j<k;j++){const{b,v,tie}=best(stats(ids));if(v<2||tie){ok=false;break}ids=merge(ids,b);steps.push({pair:b.split('|'),n:v,ids})}
  if(ok)return{s,steps,ids}}}
const show=ids=>ids.join(' · ');
// Sennrich et al.'s word-level BPE: words as characters plus </w>, pair counts weighted by word frequency.
const WORDS=['low','lower','lowest','newer','newest','wider','widest','new','wide','slow','slower','show','shower','tower','tow'];
function dict(){for(;;){const ws=[];while(ws.length<4){const w=pick(WORDS);if(!ws.includes(w))ws.push(w)}
  const D=ws.map(w=>({w,n:R(1,9),s:[...w,'</w>']})),m=new Map();
  for(const d of D)for(let i=0;i+1<d.s.length;i++){const k=d.s[i]+'|'+d.s[i+1];m.set(k,(m.get(k)||0)+d.n)}
  const r=best(m);if(!r.tie&&!r.b.includes('</w>'))return{D,m,...r}}}
const dshow=D=>D.map(d=>`${d.w} (${d.n})`).join(', ');
const PAT=/'s|'t|'re|'ve|'m|'ll|'d| ?\p{L}+| ?\p{N}+| ?[^\s\p{L}\p{N}]+|\s+(?!\S)|\s+/gu;
const PIECES=['Hello','world','the','cat','sat','on','mat',"don't","it's","we're","I'll",'42','2024','7','x','!!','?','...',',','-','GPT','token'];
const phrase=()=>{let s=pick(PIECES);for(let j=R(3,6);j>0;j--){const p=pick(PIECES);s+=(/^[,.!?]/.test(p)||/^'/.test(p)?'':' ')+p}return s};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');

SECS.push(
{id:'1',t:'Tokens by example',
q:[
['vocabulary size,gpt-2 tokenizer','How many tokens are in the GPT-2 tokenizer\'s vocabulary, counting its one special token?',{n:50257},'256 byte tokens, 50,000 merges and the special token &lt;|endoftext|&gt;: 50,257.'],
['vocabulary size,byte-pair encoding','GPT-2\'s vocabulary has 50,257 tokens: 256 raw bytes, one special token, and the rest made by merges. How many merges?',{n:50000},'50,257 − 256 − 1 = 50,000 merges.'],
['vocabulary size,gpt-4 tokenizer','GPT-4\'s tokenizer, cl100k_base, has roughly how many thousand tokens? Give a whole number of thousands.',{n:100,tol:1},'About 100,000 (100,277 including special tokens), roughly twice GPT-2\'s. The same text comes out in fewer tokens, so the model sees more of it in one context.'],
['tokenization,case sensitivity','In the tiktokenizer web page, “egg”, “ Egg” and “ EGG” come out as different tokens. Does the tokenizer give case variants of a word the same token? Answer yes or no.',{w:['no']},'Each variant is its own byte sequence, so each gets its own tokens, and the model has to learn from data that they mean the same thing.']],
g:[
['context length,tokenization','Characters in a context',()=>{const T=pick([1024,2048,4096,8192]),r=pick([3.5,4,4.2,4.5]);return{q:`A model has a context of ${C(T)} tokens, and its tokenizer averages ${r} characters of English per token. About how many characters of English fit in one context?`,a:T*r,ex:`${C(T)} × ${r} = ${C(T*r)} characters. A better tokenizer, with more characters per token, lets the same context hold more text.`}}],
['tokenization,sequence length','Tokens for a text',()=>{const n=R(4,40)*100,r=pick([2,2.5,4,5]);return{q:`A text of ${C(n)} characters is tokenized at an average of ${r} characters per token. How many tokens does it become?`,a:n/r,ex:`${C(n)} / ${r} = ${C(n/r)} tokens.`}}]]},

{id:'2',t:'Strings, Unicode code points and UTF-8',
q:[
['UTF-8,byte-pair encoding','Byte-level BPE starts from the bytes of UTF-8, not from Unicode characters, so that nothing is ever unknown. How many base symbols does that give, enough to write every possible text?',{n:256},'Any string is some sequence of bytes, and a byte has 256 values. Starting from characters would need a fallback for the rare ones.','tok-1rxwq9o'],
['UTF-8,unicode','Which encoding does the lecture choose as the base for tokenization: the one that is backward-compatible with ASCII and the most common on the web? Name it.',{w:['utf-8','utf8','utf 8']},'UTF-8 writes ASCII in one byte each and other code points in two to four bytes. UTF-16 and UTF-32 waste bytes on plain English text.'],
['UTF-32,unicode','How many bytes does UTF-32 use for every code point?',{n:4},'UTF-32 is fixed width: 4 bytes per code point, so ASCII text takes four times the bytes it takes in UTF-8.'],
['unicode,code points','Python\'s ord gives a character\'s code point. What is ord(\'€\')? The euro sign is U+20AC; give the number in decimal.',{n:8364},'0x20AC = 2×4096 + 0×256 + 10×16 + 12 = 8364.']],
g:[
['UTF-8,unicode','UTF-8 bytes of a word',()=>{const w=pick(['café','naïve','über','résumé','안녕','日本','привет','σοφία','東京','hi 👋','€5','jalapeño','Straße','ñandú']);
  return{q:`How many bytes does the UTF-8 encoding of “${w}” take?`,a:u8(w),ex:`ASCII characters take 1 byte, U+0080 to U+07FF take 2, U+0800 to U+FFFF take 3 and above that 4. Here ${cps(w)}, for ${u8(w)} bytes in all.`}}],
['UTF-16,UTF-8','UTF-8 against UTF-16',()=>{const w=pick(['hello','token','café','안녕하세요','日本語','ok 👍','naïve','byte','σ and π']);
  return{q:`How many bytes do the UTF-8 and the UTF-16 encodings of “${w}” take (UTF-16 without a byte-order mark)? Give the two numbers in that order, separated by a comma.`,a:{l:[u8(w),u16(w)]},ex:`${cps(w)}. UTF-16 uses 2 bytes for each code point up to U+FFFF and 4 above it. UTF-8: ${u8(w)}; UTF-16: ${u16(w)}.`}}],
['code points,unicode','Code point of a letter',()=>{const up=R(0,1),k=R(0,25),c=String.fromCharCode((up?65:97)+k);return{q:`What does Python's ord('${c}') return?`,a:(up?65:97)+k,ex:`${up?'A':'a'} is ${up?65:97}, and the letters follow in order, so ${c} is ${(up?65:97)+k}.`}}]]},

{id:'3',t:'The byte-pair encoding algorithm',
q:[
['byte-pair encoding','The lecture\'s first example is the string aaabdaaabac. Which adjacent pair does the first BPE step merge? Type its two letters, such as xy.',{w:['aa','a a']},'Counting adjacent pairs: aa occurs 4 times (twice in each aaab), ab twice, and every other pair once. BPE merges the most frequent pair, so aa becomes a new token everywhere.','tok-vhmcfh'],
['byte-pair encoding,token ids','minbpe gives the token made by the first merge the id 256. Why 256? Answer with the number of ids already in use.',{n:256},'Ids 0 to 255 are the bytes, so new tokens are numbered from 256 on, one per merge.']],
g:[
['byte-pair encoding','Vocabulary after merges',()=>{let m=R(1,20)*100;return{q:`A byte-level BPE tokenizer is trained with ${m} merges. How many tokens are in its vocabulary, before any special tokens?`,a:256+m,ex:`256 byte tokens plus one per merge: ${256+m}.`}}],
['byte-pair encoding,pair counts','Most frequent pair',()=>{let s,r;do{s=Array.from({length:R(10,14)},()=>pick(['a','b','c','d'])).join('');r=best(stats([...s]))}while(r.tie||r.v<2);const[a,b]=r.b.split('|');
  return{q:`BPE training counts the adjacent pairs in <code>${s}</code>, overlapping ones included, as get_stats does. Which pair does it merge first? Type its two letters, such as xy.`,a:{w:[a+b,a+' '+b]},ex:`${a}${b} occurs ${r.v} times, more than any other pair, so it is merged into a new token.`}}],
['byte-pair encoding,training','Tokens after merges',()=>{const k=R(2,3),t=train(['a','b','c'],R(12,16),k);
  return{q:`Train BPE on <code>${t.s}</code> for ${k} merges, each time merging the most frequent adjacent pair (counting overlapping pairs) everywhere it occurs, left to right. How many tokens is the string then?`,a:t.ids.length,ex:t.steps.map((x,j)=>`Merge ${j+1}: ${x.pair.join(' + ')} (${x.n} times) gives ${show(x.ids)}.`).join(' ')+` That is ${t.ids.length} tokens.`}}],
['byte-pair encoding,pair counts','Overlapping pairs',()=>{const n=R(3,11),s='a'.repeat(n);return{q:`get_stats counts adjacent pairs, so in the token list <code>${s}</code> (${n} a's) it counts how many (a, a) pairs? And after merge replaces (a, a) left to right, how many tokens are left? Give the two numbers separated by a comma.`,a:{l:[n-1,Math.ceil(n/2)]},ex:`There are ${n-1} overlapping pairs, but a merge can use each a only once: ${Math.floor(n/2)} merged tokens${n%2?' and one a left over':''}, so ${Math.ceil(n/2)} tokens.`}}],
['compression ratio,byte-pair encoding','Compression ratio',()=>{const b=R(30,90)*10,t=Math.round(b/(R(20,40)/10));return{q:`A text of ${C(b)} UTF-8 bytes is ${C(t)} tokens after training. What is the compression ratio (bytes per token)? Give two decimals.`,a:b/t,tol:.006,ex:`${C(b)} / ${C(t)} = ${(b/t).toFixed(2)}. The lecture watches this ratio grow as merges are added.`}}]]},

{id:'4',t:'Decoding and encoding',
q:[
['decoding,UTF-8','Decoding tokens can fail because a token\'s bytes may end in the middle of a multi-byte character, or a model may emit bytes that are not valid UTF-8. Which value of the errors argument to bytes.decode does the lecture use so decoding never fails?',{w:['replace']},'errors="replace" puts the replacement character � in place of invalid bytes. Join all the bytes first, then decode, so characters split across tokens come back whole.','tok-1rd12lz'],
['decoding,UTF-8','With errors="replace", a lone byte 0x80 (not valid UTF-8) decodes to the replacement character. What is its code point? Give it as U+XXXX.',{w:['u+fffd','ufffd','fffd','0xfffd'],show:'U+FFFD'},'U+FFFD, shown as �.'],
['tokenizer training,language models','Is the tokenizer trained together with the language model, by backpropagation? Answer yes or no.',{w:['no']},'It is a separate stage, trained by BPE on its own data set before the model. The model only ever sees token ids.'],
['encoding,decoding','decode(encode(s)) gives back s for every string. Does encode(decode(ids)) give back ids for every list of ids? Answer yes or no.',{w:['no']},'No. If 256 = (104, 105) is a merge, the ids [104, 105] decode to “hi”, which encodes to [256].']],
g:[
['encoding,byte-pair encoding','Encoding with merges',()=>{const t=train(['a','b','c'],R(14,18),3),M=t.steps.map(x=>x.pair);
  let s;do{s=Array.from({length:R(9,12)},()=>pick(['a','b','c'])).join('')}while(s===t.s);
  let ids=[...s];const log=[];for(;;){let at=-1;const st=stats(ids);for(let j=0;j<M.length;j++)if(st.has(M[j].join('|'))){at=j;break}if(at<0)break;ids=merge(ids,M[at].join('|'));log.push(`${M[at].join(' + ')}: ${show(ids)}`)}
  return{q:`A tokenizer learned these merges, in this order: ${M.map((p,j)=>`(${j+1}) ${p[0]} + ${p[1]} → ${p.join('')}`).join(', ')}. Encoding repeatedly applies the earliest-learned merge whose pair is present. How many tokens does <code>${s}</code> encode to?`,a:ids.length,ex:(log.length?log.join('; ')+'.':'No learned pair occurs.')+` ${ids.length} tokens.`}}],
['decoding,token ids','Decoding ids',()=>{const w=pick(['the','then','they','there','other','these']),cs=[...w].map(c=>c.charCodeAt(0));
  const ex=`256 = 116 + 104 is “th” and 257 = 256 + 101 is “the”.`;const ids=w.startsWith('the')?[257,...cs.slice(3)]:[cs[0],256,...cs.slice(3)];
  return{q:`A tokenizer has the merges 256 = (116, 104) and 257 = (256, 101), where 101, 104 and 116 are the bytes of e, h and t. Other ids are bytes (ASCII: a = 97, so e = 101, r = 114, y = 121, s = 115, n = 110, o = 111). What text do the ids [${ids.join(', ')}] decode to?`,a:{w:[w]},ex:`${ex} The ids spell “${w}”.`}}]]},

{id:'5',t:'Regex splitting, tiktoken and encoder.py',
q:[
['regex splitting,contractions','GPT-2\'s split pattern lists contractions in lower case only: \'s, \'t, \'re, \'ve, \'m, \'ll, \'d. Does it split “HOW\'S” into “HOW” and “\'S”? Answer yes or no.',{w:['no']},'\'S is not on the list, so the apostrophe goes to the punctuation branch on its own and S to the letters: HOW, \', S. GPT-4\'s pattern made the contractions case-insensitive.'],
['regex splitting,byte-pair encoding','A tokenizer first splits text into chunks with a regex, then runs BPE inside each chunk. Can a merge join the end of one chunk to the start of the next? Answer yes or no.',{w:['no']},'Pairs are counted within chunks only, so letters never merge with the spaces or punctuation of the next chunk.'],
['gpt-2 tokenizer,merges','OpenAI released GPT-2\'s tokenizer as two files, encoder.json and vocab.bpe. Which of them holds the merges? Give its file name.',{w:['vocab.bpe','vocab bpe','vocabbpe']},'encoder.json maps tokens to ids (minbpe\'s vocab), and vocab.bpe lists the merges in order.']],
g:[
['regex splitting,gpt-2 tokenizer','GPT-2 chunks',()=>{const s=phrase(),m=s.match(PAT);return{q:`GPT-2 splits text with the pattern <code>'s|'t|'re|'ve|'m|'ll|'d| ?\\p{L}+| ?\\p{N}+| ?[^\\s\\p{L}\\p{N}]+|\\s+(?!\\S)|\\s+</code>. Into how many chunks does it split “${esc(s)}”?`,a:m.length,ex:`The chunks are ${m.map(x=>'“'+esc(x)+'”').join(', ')}: ${m.length}.`}}],
['regex splitting,numbers','GPT-4 digit groups',()=>{const n=R(4,14),d=Array.from({length:n},(_,j)=>j?R(0,9):R(1,9)).join('');return{q:`GPT-4's pattern matches numbers with \\p{N}{1,3}. Into how many chunks does it split the ${n}-digit number ${d}?`,a:Math.ceil(n/3),ex:`Greedy groups of three from the left: ${d.match(/\d{1,3}/g).join(' | ')}, ${Math.ceil(n/3)} chunks. GPT-2's \\p{N}+ keeps the whole number in one chunk.`}}],
['regex splitting,whitespace','Spaces before a word',()=>{const k=R(2,6);return{q:`GPT-2's pattern ends with \\s+(?!\\S)|\\s+. Text has the word “you”, then ${k} spaces, then “there”. The ${k} spaces are split as a run of spaces on its own plus one space joined to “there”. How many spaces are in the run on its own?`,a:k-1,ex:`\\s+(?!\\S) takes spaces only while the next character is a space, so it stops one short and leaves the last space for “ there”: ${k-1} on their own.`}}]]},

{id:'6',t:'Special tokens',
q:[
['special tokens,gpt-2 tokenizer','What is the id of &lt;|endoftext|&gt; in GPT-2\'s vocabulary?',{n:50256},'It is the last id, after the 256 bytes and 50,000 merges (ids 0 to 50,255).'],
['special tokens,byte-pair encoding','Are special tokens such as &lt;|endoftext|&gt; produced by BPE merges? Answer yes or no.',{w:['no']},'They are added by hand and handled outside BPE, so the text “&lt;|endoftext|&gt;” typed by a user need not become the special token.'],
['special tokens,gpt-4 tokenizer','GPT-4\'s cl100k_base adds special tokens named FIM_PREFIX, FIM_MIDDLE and FIM_SUFFIX. What does FIM stand for?',{w:['fill in the middle','fill-in-the-middle','fill in middle']},'Fill in the middle: the model is shown a prefix and a suffix and writes what goes between them.'],
['special tokens,tiktoken','By default, what does tiktoken\'s encode do when the text contains “&lt;|endoftext|&gt;”: encode it as the special token, or raise an error? Answer special or error.',{w:['error']},'Special tokens are disallowed by default, so encode raises a ValueError unless you pass allowed_special.']],
g:[
['special tokens,embeddings','Rows for new special tokens',()=>{const k=R(1,6),d=pick([512,768,1024,2048]),tied=R(0,1);return{q:`You add ${k} special token${k>1?'s':''} to a GPT of width ${d} whose output layer is ${tied?'tied to':'separate from'} its token embedding${tied?'':' (no bias)'}. How many new parameters does the model get?`,a:(tied?1:2)*k*d,ex:tied?`One new row of ${d} in the shared embedding per token: ${k} × ${d} = ${k*d}.`:`A new row of ${d} in the embedding and a new column of ${d} in the output layer per token: 2 × ${k} × ${d} = ${2*k*d}.`}}],
['special tokens,documents','Separators between documents',()=>{const n=R(5,50),t=R(200,900);return{q:`A training file joins ${n} documents, each of ${t} tokens, with one &lt;|endoftext|&gt; after every document. How many tokens is the file?`,a:n*(t+1),ex:`${n} × (${t} + 1) = ${C(n*(t+1))}.`}}]]},

{id:'7',t:'SentencePiece and the Llama 2 tokenizer',
q:[
['sentencepiece,vocabulary size','How many tokens are in the Llama 2 vocabulary?',{n:32000},'32,000, trained with SentencePiece.'],
['sentencepiece,code points','SentencePiece runs BPE on what: UTF-8 bytes or Unicode code points? Answer bytes or code points.',{w:['code points','code point','codepoints','unicode code points']},'It merges code points, and only falls back to bytes for code points too rare to be in the vocabulary.'],
['sentencepiece,byte fallback','With byte_fallback off, SentencePiece turns a code point that is not in its vocabulary into which special token?',{w:['unk','<unk>','unknown']},'&lt;unk&gt;, which loses the character. With byte_fallback on, it is spelled out as byte tokens instead.'],
['sentencepiece,add dummy prefix','add_dummy_prefix makes “world” at the start of a text tokenize like “ world” in the middle. What does it add to the start of the text?',{w:['space','a space','whitespace','a whitespace','one space']},'A space, so a word gets the same token whether or not a space comes before it.']],
g:[
['byte fallback,UTF-8','Byte fallback tokens',()=>{const c=pick(['é','ñ','ß','한','日','€','👋','🙂','Ω','ж']);return{q:`A SentencePiece model with byte_fallback = True has no token for “${c}”. How many byte tokens does it use for it?`,a:u8(c),ex:`${cps(c)}, which takes ${u8(c)} byte${u8(c)>1?'s':''} in UTF-8, one token each.`}}],
['sentencepiece,token ids','Llama 2 byte token ids',()=>{const b=R(0,255),h=b.toString(16).toUpperCase().padStart(2,'0');return{q:`The Llama 2 vocabulary starts with &lt;unk&gt;, &lt;s&gt; and &lt;/s&gt; (ids 0, 1, 2), then the 256 byte tokens &lt;0x00&gt; to &lt;0xFF&gt; in order. What is the id of &lt;0x${h}&gt;?`,a:b+3,ex:`0x${h} = ${b}, plus the 3 special tokens before it: ${b+3}.`}}]]},

{id:'8',t:'Vocabulary size, new tokens and other modalities',
q:[
['tokenization,sequence length','A larger vocabulary makes the token sequences for a text shorter or longer? Answer shorter or longer.',{w:['shorter']},'More merges mean fewer tokens per text, at the price of more rows in the embedding and output matrices, each seen less often in training.','tok-h33wtu'],
['multimodal tokens,vector quantization','Sora turns video into tokens it calls spacetime what? (one word)',{w:['patches','patch','spacetime patches']},'Patches: chunks of video in space and time, which play the part of tokens. Vector quantization does the same for images and audio with discrete codes.'],
['new tokens,prompt compression','For prompt compression with gist tokens, new tokens are added and only their embeddings are trained. Is the rest of the model frozen? Answer yes or no.',{w:['yes']},'Yes. The model is frozen and only the new embedding rows learn to stand for a long prompt.']],
g:[
['embeddings,vocabulary size','Embedding and output layer',()=>{const V=pick([32000,50257,50304,100277,128000]),d=pick([768,1024,2048,4096]),tied=R(0,1),p=(tied?1:2)*V*d/1e6;return{q:`A GPT has a vocabulary of ${C(V)} and width ${d}, and its output layer is ${tied?'tied to':'separate from'} its token embedding (no bias). How many parameters do these take, in millions? Give one decimal.`,a:p,tol:.051,ex:`${tied?'':'2 × '}${C(V)} × ${d} = ${C((tied?1:2)*V*d)} ≈ ${p.toFixed(1)} million.`}}],
['vocabulary size,compute','Cost of the output layer',()=>{const V=pick([32000,50257,100277]),d=pick([768,1024,2048]);return{q:`The output layer multiplies each position's vector of width ${d} by a ${d} × ${C(V)} matrix, at 2 FLOPs per multiply-add. How many million FLOPs is that per token? Give one decimal.`,a:2*d*V/1e6,tol:.051,ex:`2 × ${d} × ${C(V)} = ${(2*d*V/1e6).toFixed(1)} million FLOPs per token, and it grows in step with the vocabulary.`}}],
['new tokens,embeddings','Trainable gist tokens',()=>{const k=R(1,10),d=pick([768,1024,4096]);return{q:`You add ${k} new tokens of width ${d} and train only their embedding rows, with the model frozen. How many parameters are trained?`,a:k*d,ex:`${k} × ${d} = ${k*d}.`}}]]},

{id:'9',t:'Quirks of LLM tokenization',
q:[
['tokenization,language models','Language models often miscount the letters in a word. A common word reaches the model not as letters but as one or two of what? (one word)',{w:['tokens','token']},'Tokens. The model never sees the characters of a common word unless they are spelled out.','tok-16wgpnl'],
['untrained tokens,embeddings','“ SolidGoldMagikarp” is a token because it was common in the tokenizer\'s training data, but it almost never appeared in the model\'s. How much training did its embedding row get: almost none, or as much as others? Answer none or as much.',{w:['none','almost none']},'Almost none. Its row stayed near its random start, so feeding it to the model gives strange, out-of-distribution behaviour.'],
['structured data,tokenization','For the same data, which format usually takes fewer tokens: JSON or YAML?',{w:['yaml']},'YAML drops most of the braces and quotes. Tokens cost money and context, so the format matters.'],
['arithmetic,tokenization','Llama 2\'s tokenizer always splits numbers into what? (one word)',{w:['digits','digit','single digits','individual digits']},'Single digits, so every number is spelled out the same way. GPT-2 splits numbers into arbitrary multi-digit chunks, which makes arithmetic harder to learn.'],
['whitespace,gpt-4 tokenizer','Which tokenizer packs the indentation of Python code into fewer tokens: GPT-2\'s or GPT-4\'s?',{w:['gpt-4','gpt4','gpt 4','gpt-4s','cl100k base']},'GPT-4\'s groups runs of spaces into single tokens. GPT-2 spends a token per space, which wastes context on code.']],
g:[
['languages,tokenization','Same sentence, other language',()=>{const e=R(8,20),k=e+R(4,20),T=pick([1024,2048,4096]);return{q:`A sentence takes ${e} tokens in English and ${k} tokens in Korean. A context of ${C(T)} tokens holds how many copies of the Korean sentence (whole copies)?`,a:Math.floor(T/k),ex:`⌊${C(T)} / ${k}⌋ = ${Math.floor(T/k)}, against ${Math.floor(T/e)} of the English one. Languages the tokenizer saw less of get longer token sequences, so less fits in a context.`}}]]},

{id:'10',t:'Sennrich et al.: subword units for rare words',
q:[
['word-level BPE,byte-pair encoding','Sennrich et al.\'s example dictionary is low (5), lower (2), newest (6) and widest (3), each word written as characters plus an end-of-word symbol. Pairs are counted weighted by word frequency, and ties go to the pair seen first. What is the first merge? Type its two letters.',{w:['es','e s']},'e s occurs 6 times in newest and 3 in widest, 9 in all. s t and t + end-of-word also have 9 but come later, so e s goes first.'],
['word-level BPE,word boundaries','Does Sennrich et al.\'s BPE count symbol pairs that cross a word boundary? Answer yes or no.',{w:['no']},'Words are segmented separately, so a merge never joins the end of one word to the next.'],
['joint BPE,machine translation','Sennrich et al. learn BPE either separately for source and target, or once on the union of both vocabularies. What do they call the second variant? (one word)',{w:['joint','joint bpe']},'Joint BPE. It segments a name the same way on both sides, which makes the mapping easier to learn.'],
['word-level BPE,end-of-word symbol','After the merges, “low” at the end of a word and “low” inside “lowest” are different tokens. What makes them different: the end-of-word symbol or the word frequency? Answer symbol or frequency.',{w:['symbol','the end-of-word symbol','end-of-word symbol','end of word symbol']},'The end-of-word symbol: low· is a token of its own, while lowest is low + est·.'],
['machine translation,word-level BPE','Sennrich et al. evaluated on WMT 15 English→German and English→which other language?',{w:['russian']},'English→Russian, where they transliterated Russian to Latin script to learn joint BPE, then back.']],
g:[
['word-level BPE,byte-pair encoding','First merge of a dictionary',()=>{const r=dict(),[a,b]=r.b.split('|');return{q:`Word-level BPE on the dictionary ${dshow(r.D)} (word counts in brackets): each word is its letters plus an end-of-word symbol, and each pair is counted once per occurrence times the word's count. Which pair is merged first? Type its two letters.`,a:{w:[a+b,a+' '+b]},ex:`${a} ${b} has a weighted count of ${r.v}, the largest.`}}],
['word-level BPE,vocabulary size','Symbol vocabulary size',()=>{const c=R(26,60),m=R(5,90)*1000;return{q:`Sennrich et al.'s symbol vocabulary starts with ${c} characters (including the end-of-word symbol). After ${C(m)} merge operations, how many symbols are in the vocabulary?`,a:c+m,ex:`The initial vocabulary plus one symbol per merge: ${c} + ${C(m)} = ${C(c+m)}. The number of merges is the algorithm's only hyperparameter.`}}]]}
);

const FIN={q:[
['byte-pair encoding,training','Starting from the bytes, a tokenizer is trained until its vocabulary has 1,280 tokens, plus 4 special tokens added by hand. How many merges did training make?',{n:1024},'1,280 − 256 = 1,024 merges. Special tokens are not merges.'],
['vocabulary size,gpt-2 tokenizer','A GPT-2 tokenizer is extended with 3 more special tokens. What id does the last of them get, if ids stay consecutive?',{n:50259},'GPT-2 uses ids 0 to 50,256. The new ones are 50,257, 50,258 and 50,259.'],
['UTF-8,code points','A UTF-8 byte that starts with the bits 1110 begins a character of how many bytes?',{n:3},'0xxxxxxx is a 1-byte character, 110xxxxx starts 2 bytes, 1110xxxx starts 3 and 11110xxx starts 4. Bytes starting 10 continue a character.'],
['decoding,UTF-8','A model emits a token whose bytes are 0xE2 0x82, the first two of the three bytes of €. Decoded alone with errors="replace", is the text “€”? Answer yes or no.',{w:['no']},'Two of three bytes are not a complete character, so they decode to the replacement character. Join the next token\'s bytes first.'],
['regex splitting,gpt-2 tokenizer','Under GPT-2\'s pattern, is “ 2024” (with its leading space) one chunk? Answer yes or no.',{w:['yes']},'The branch ?\\p{N}+ takes an optional space and all the digits.'],
['tokenizer training,language models','You retrain only the tokenizer of a trained GPT, keeping its weights. Do the old embedding rows still mean the same tokens? Answer yes or no.',{w:['no']},'The ids now stand for other byte strings, so the embeddings and output layer no longer match. Changing the tokenizer means training or at least adapting the model again.'],
['sentencepiece,byte fallback','In SentencePiece, which setting decides how rare a code point may be and still get a token of its own (for Llama 2, 0.99995)?',{w:['character_coverage','character coverage','charactercoverage']},'character_coverage: code points outside the most common 99.995% are left to byte fallback or &lt;unk&gt;.'],
['special tokens,tiktoken','Which argument of tiktoken\'s encode lets “&lt;|endoftext|&gt;” in the text become the special token? Give its name.',{w:['allowed_special','allowed special','allowedspecial']},'allowed_special, for example allowed_special={"&lt;|endoftext|&gt;"}.'],
['untrained tokens,vocabulary size','A vocabulary of 50,304 is used for a model trained only on text that never produces 47 of the ids. Will the model learn to give those ids high or low probability? Answer high or low.',{w:['low']},'They never occur as targets, so the loss pushes their logits down. Padding the vocabulary to a nice number costs only those rows.'],
['joint BPE,word-level BPE','Separate BPE for source and target guarantees each subword unit appears in its own language\'s training text. What does joint BPE gain in exchange? (one word)',{w:['consistency','consistent segmentation','segmentation consistency']},'Consistency: the same string, such as a name, is split the same way on both sides.']],
g:[
['byte-pair encoding,training','Second merge',()=>{const t=train(['a','b','c'],R(13,17),2),p=t.steps[1].pair;return{q:`BPE is trained on <code>${t.s}</code>, merging the most frequent adjacent pair each time. Which two tokens does the second merge join? Type them one after the other, such as ab c.`,a:{w:[p.join(' '),p.join('')]},ex:`First ${t.steps[0].pair.join(' + ')}, giving ${show(t.steps[0].ids)}. Then ${p.join(' + ')} occurs ${t.steps[1].n} times, the most.`}}],
['UTF-8,code points','Characters in bytes',()=>{const w=pick(['naïve café','日本 ok','привет!','hi 👋 there','σοφία','€20 net','Straße 9','안녕 hi']),b=enc(w);
  return{q:`A UTF-8 byte string is ${[...b].map(x=>x.toString(16).toUpperCase().padStart(2,'0')).join(' ')}. How many characters (code points) does it decode to?`,a:[...w].length,ex:`Count the bytes that do not start with the bits 10 (0x80 to 0xBF continue a character). The text is “${w}”: ${[...w].length} code points.`}}],
['encoding,byte-pair encoding','Merged token occurrences',()=>{const t=train(['a','b'],R(12,16),2),last=t.steps[1].pair.join(''),n=t.ids.filter(x=>x===last).length;
  return{q:`After two merges trained on <code>${t.s}</code>, how many times does the token made by the second merge appear in the encoded string?`,a:n,ex:t.steps.map((x,j)=>`Merge ${j+1}: ${x.pair.join(' + ')} gives ${show(x.ids)}.`).join(' ')+` ${last} appears ${n} times.`}}],
['UTF-8,sequence length','Bytes per character',()=>{const w=pick(['안녕하세요','日本語です','привет мир','καλημέρα']);return{q:`A model reads raw UTF-8 bytes, with no tokenizer. How many positions of its context does “${w}” fill?`,a:u8(w),ex:`${cps(w)}: ${u8(w)} bytes, one position each. For text outside ASCII, raw bytes make sequences much longer.`}}],
['regex splitting,contractions','Chunks with contractions',()=>{const s=pick(["We're here","they'll go","IT'S late","I'M ok","you've won","DON'T stop","it'd work","She's 30"]),m=s.match(PAT);return{q:`How many chunks does GPT-2's split pattern (contractions 's 't 're 've 'm 'll 'd in lower case, then ?letters, ?digits, ?other, whitespace) make of “${s}”?`,a:m.length,ex:`${m.map(x=>'“'+x+'”').join(', ')}: ${m.length} chunks. Upper-case contractions are not matched, so their apostrophe and letters split apart.`}}],
['sentencepiece,token ids','Byte fallback ids',()=>{const c=pick(['é','ñ','ü','ß','ø','ç']),b=enc(c);return{q:`In Llama 2's vocabulary byte &lt;0xNN&gt; has id NN + 3. With byte fallback, “${c}” (bytes ${b.map(x=>'0x'+x.toString(16).toUpperCase()).join(' ')}) becomes which ids? Give them in order, separated by a comma.`,a:{l:b.map(x=>x+3)},ex:`${b.map(x=>`0x${x.toString(16).toUpperCase()} = ${x}`).join(', ')}; add 3 to each: ${b.map(x=>x+3).join(', ')}.`}}],
['embeddings,vocabulary size','Growing the vocabulary',()=>{const V=pick([32000,50257]),V2=V+pick([16000,32000,50000]),d=pick([768,2048,4096]);return{q:`A model of width ${d} with a tied embedding grows its vocabulary from ${C(V)} to ${C(V2)}. How many million parameters does that add? Give one decimal.`,a:(V2-V)*d/1e6,tol:.051,ex:`(${C(V2)} − ${C(V)}) × ${d} = ${((V2-V)*d/1e6).toFixed(1)} million. Untied, it would be twice that.`}}],
['compression ratio,context length','Text in a context from the compression ratio',()=>{const r=pick([3.2,3.6,4.1,4.4]),T=pick([1024,2048,8192]);return{q:`A tokenizer compresses English at ${r} bytes per token. How many kilobytes (1 kB = 1,000 bytes) of English fit in a context of ${C(T)} tokens? Give one decimal.`,a:r*T/1000,tol:.051,ex:`${r} × ${C(T)} = ${C(Math.round(r*T))} bytes ≈ ${(r*T/1000).toFixed(1)} kB.`}}],
['word-level BPE,pair counts','Weighted pair count',()=>{const r=dict(),keys=[...r.m.keys()].filter(k=>!k.includes('</w>')),k=pick(keys),[a,b]=k.split('|');return{q:`Dictionary ${dshow(r.D)}, each word as its letters plus an end-of-word symbol. What is the frequency-weighted count of the pair ${a} ${b}?`,a:r.m.get(k),ex:`Add the counts of the words containing ${a}${b}, once per occurrence: ${r.D.filter(d=>d.w.includes(a+b)).map(d=>`${d.w} ${d.n}`).join(' + ')} = ${r.m.get(k)}.`}}],
['languages,tokenization','Token cost of a translation',()=>{const e=R(1000,5000),f=pick([1.5,2,2.5,3]);return{q:`An English document takes ${C(e)} tokens. Its translation takes ${f} times as many tokens. At $2 per million input tokens, how many cents more does the translation cost to read once? Give two decimals.`,a:e*(f-1)*2/1e6*100,tol:.006,ex:`Extra tokens: ${C(e)} × ${f-1} = ${C(Math.round(e*(f-1)))}. Cost: ${C(Math.round(e*(f-1)))} × $2 / 10⁶ = ${(e*(f-1)*2/1e6*100).toFixed(2)} cents.`}}],
['special tokens,embeddings','Untied output layer with a bias',()=>{const k=R(2,8),d=pick([512,768,1024]);return{q:`You add ${k} special tokens to a model of width ${d} whose output layer is separate from the embedding and has a bias. How many new parameters?`,a:k*(2*d+1),ex:`Per token: ${d} in the embedding, ${d} weights and 1 bias in the output layer. ${k} × ${2*d+1} = ${k*(2*d+1)}.`}}],
['tokenization,sequence length','Attention cost with raw bytes',()=>{const r=pick([2,3,4,5]);return{q:`Dropping the tokenizer and feeding raw bytes makes sequences ${r} times longer. By what factor does the size of the attention score matrix (T × T) grow?`,a:r*r,ex:`T becomes ${r}T, so T² becomes ${r*r}T². This is why the lecture “daydreams” about deleting tokenization but keeps it.`}}]]};
course('tok',{fresh:1,secs:SECS,fin:FIN});}
