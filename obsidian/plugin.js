// Obsidian side of the plugin. build.mjs puts this after web/engine.js, the banks and web/app.js,
// in one scope, so curriculumApp, merge and the rest are in reach here.
{
const {Plugin,ItemView,Notice}=require('obsidian');
const VIEW='curriculum-table',KEY='curriculum-v1';

class CurriculumView extends ItemView{
  constructor(leaf,plugin){super(leaf);this.plugin=plugin;this.place='table';this.ui=null}
  getViewType(){return VIEW}
  getDisplayText(){return 'Curriculum'}
  getIcon(){return 'graduation-cap'}
  getState(){return{place:this.place}}
  async setState(st,res){if(st?.place&&st.place!==this.place){this.place=st.place;this.ui?.route()}return super.setState(st,res)}
  go(h){this.place=h||'table';this.ui.route()}
  async onOpen(){
    const el=this.contentEl,P=this.plugin;el.empty();el.addClass('ct-root');
    this.ui=curriculumApp({root:el,
      load:k=>P.store[k]??null,
      save:(k,x)=>P.put(k,x,this),
      saved:ok=>{if(!ok)this.ui.say('Could not save just now.')},
      copy:t=>navigator.clipboard.writeText(t),
      here:()=>this.place,go:h=>this.go(h),
      top:()=>{el.scrollTop=0},keys:el,
      other:'web page or Android app',
      status:'Progress is saved in this vault, so it goes wherever the vault syncs.'});
    P.views.add(this);this.ui.boot();
  }
  async onClose(){this.plugin.views.delete(this);this.ui=null}
}

module.exports=class CurriculumPlugin extends Plugin{
  async onload(){
    this.store=(await this.loadData())||{};this.views=new Set();this.timer=null;
    this.registerView(VIEW,leaf=>new CurriculumView(leaf,this));
    this.addRibbonIcon('graduation-cap','Open curriculum',()=>this.open());
    this.addCommand({id:'open',name:'Open curriculum',callback:()=>this.open()});
    this.addCommand({id:'review',name:'Start a review',callback:()=>this.open('review')});
    this.addCommand({id:'weak-spots',name:'Show weak spots',callback:()=>this.open('weak')});
    this.addCommand({id:'copy-progress',name:'Copy my progress',callback:async()=>{
      const v=await this.open();try{await navigator.clipboard.writeText(JSON.stringify(v.ui.state()));new Notice('Progress copied.')}catch{v.go('weak');new Notice('Copying was blocked. Use Copy my progress in Weak spots.')}}});
    this.addCommand({id:'add-progress',name:'Add progress from the clipboard',callback:async()=>{
      const v=await this.open('weak');let t='';try{t=await navigator.clipboard.readText()}catch{}
      try{const n=v.ui.addCopied(t);v.go('weak');new Notice(`Added progress on ${n} problem${n===1?'':'s'}.`)}
      catch{new Notice('The clipboard does not hold copied progress. Paste it into the box in Weak spots instead.')}}});
  }
  // Keep one copy of each key for every open view, and write the data file shortly after the last change.
  put(k,x,from){try{this.store[k]=JSON.parse(JSON.stringify(x))}catch{return false}
    if(k===KEY)for(const v of this.views)if(v!==from)v.ui?.adopt(x);
    clearTimeout(this.timer);this.timer=setTimeout(()=>this.flush(),400);return true}
  async flush(){clearTimeout(this.timer);this.timer=null;try{await this.saveData(this.store)}catch(e){console.error('Curriculum table: could not save',e)}}
  // Another device changed the data file (Obsidian Sync or a synced vault): merge rather than replace,
  // so answers given on both devices are kept.
  async onExternalSettingsChange(){const d=(await this.loadData())||{};
    const mine=this.store[KEY],theirs=d[KEY];this.store={...d,...this.store};
    this.store[KEY]=merge(merge(blank(),mine),theirs);
    for(const v of this.views)v.ui?.adopt(this.store[KEY]);this.flush()}
  async open(place){const ws=this.app.workspace;let leaf=ws.getLeavesOfType(VIEW)[0];
    if(!leaf){leaf=ws.getLeaf('tab');await leaf.setViewState({type:VIEW,active:true})}
    await ws.revealLeaf(leaf);const v=leaf.view;if(place&&v.ui)v.go(place);return v}
  onunload(){if(this.timer)this.flush()}
};
}
