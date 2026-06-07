const experiments = [
  exp('freefall','自由落體實驗','重力、速度、空氣阻力與能量轉換','力學','基礎','模擬物體由高處落下時，高度、速度、加速度與能量隨時間的變化。',
    ['比較不同重力下的落地時間','觀察空氣阻力對終端速度的影響','比較動能與位能的轉換'],
    [num('gravity','重力加速度',0.1,30,0.1,9.8,'m/s²'),num('mass','質量',0.01,500,0.01,2,'kg'),num('height','初始高度',0.1,1000,0.1,60,'m'),num('airResistance','空氣阻力係數',0,100,1,0,'%'),num('initialVelocity','初始速度',-100,100,0.5,0,'m/s'),num('duration','模擬上限時間',1,180,1,60,'s')],
    [formula('動能','K = 1/2 m v²','速度越大，動能以平方關係增加。'),formula('位能','U = mgh','高度越高，重力位能越大。'),formula('總機械能','E = K + U','無阻力時總機械能近似守恆。')]
  ),
  exp('projectile','拋體運動實驗','射程、最高點、飛行時間與空氣阻力','力學','基礎','調整速度、角度與初始高度，觀察拋體軌跡與射程變化。',
    ['比較不同發射角對射程的影響','觀察空氣阻力造成的軌跡改變','分析水平與垂直運動的關係'],
    [num('gravity','重力加速度',0.1,30,0.1,9.8,'m/s²'),num('mass','質量',0.01,500,0.01,1,'kg'),num('speed','初速度',0.1,300,0.5,35,'m/s'),num('angle','發射角度',-30,90,0.5,45,'°'),num('height','初始高度',0,500,0.5,0,'m'),num('airResistance','空氣阻力係數',0,100,1,0,'%')],
    [formula('水平位置','x = v₀ cosθ · t','無阻力時水平速度維持定值。'),formula('垂直位置','y = y₀ + v₀ sinθ · t - 1/2 gt²','垂直方向受重力影響。')]
  ),
  exp('pendulum','單擺實驗','週期、阻尼、角位移與能量交換','力學','基礎','調整擺長、角度與阻尼，觀察單擺週期與振幅衰減。',
    ['驗證擺長與週期的關係','觀察大角度與小角度近似差異','比較阻尼造成的能量耗散'],
    [num('gravity','重力加速度',0.1,30,0.1,9.8,'m/s²'),num('mass','質量',0.01,100,0.01,1,'kg'),num('length','擺長',0.05,50,0.05,2,'m'),num('angle','初始角度',-170,170,1,25,'°'),num('angularVelocity','初始角速度',-20,20,0.1,0,'rad/s'),num('damping','阻尼係數',0,5,0.01,0.02,'')],
    [formula('小角度週期','T = 2π√(L/g)','小角度時週期主要由擺長與重力決定。'),formula('角加速度','α = -(g/L) sinθ','角度越大，回復力越強。')]
  ),
  exp('collision','一維碰撞實驗','動量守恆、碰撞係數與能量損失','力學','基礎','模擬兩物體一維碰撞前後速度、動量與動能變化。',
    ['觀察兩球接近、接觸與分離的動態過程','驗證碰撞前後總動量近似守恆','比較彈性與非彈性碰撞的動能差異'],
    [num('mass1','物體 1 質量',0.01,200,0.01,2,'kg'),num('mass2','物體 2 質量',0.01,200,0.01,1,'kg'),num('velocity1','物體 1 初速度',-100,100,0.5,8,'m/s'),num('velocity2','物體 2 初速度',-100,100,0.5,-3,'m/s'),num('restitution','碰撞係數',0,1,0.01,0.8,'')],
    [formula('動量守恆',"m₁v₁ + m₂v₂ = m₁v₁' + m₂v₂'",'外力可忽略時，碰撞前後總動量守恆。'),formula('碰撞係數',"e = -(v₂' - v₁') / (v₂ - v₁)",'e=1 為完全彈性碰撞，e=0 為完全非彈性碰撞。')]
  ),
  exp('energy','能量守恆實驗','動能、位能、總能量與耗散','力學','基礎','以垂直運動觀察位能轉換為動能，並比較阻力造成的能量耗散。',
    ['比較有無耗散時總能量曲線','觀察動能與位能互換','分析落地瞬間能量分布'],
    [num('gravity','重力加速度',0.1,30,0.1,9.8,'m/s²'),num('mass','質量',0.01,500,0.01,2,'kg'),num('height','初始高度',0.1,1000,0.1,60,'m'),num('airResistance','能量耗散 / 阻力',0,100,1,0,'%'),num('initialVelocity','初始速度',-100,100,0.5,0,'m/s'),num('duration','模擬上限時間',1,180,1,60,'s')],
    [formula('機械能','E = K + U','有阻力時，部分機械能會轉換為熱、聲或內能。')]
  ),
  exp('spring','彈簧振子實驗','簡諧運動、阻尼與彈性位能','力學','基礎','調整彈簧常數、質量與初始位移，觀察週期與能量交換。',
    ['驗證質量與彈簧常數對週期的影響','觀察阻尼造成振幅衰減','比較動能與彈性位能變化'],
    [num('mass','質量',0.01,100,0.01,1,'kg'),num('springConstant','彈簧常數',0.1,1000,0.1,20,'N/m'),num('displacement','初始位移',-20,20,0.1,1,'m'),num('initialVelocity','初始速度',-100,100,0.5,0,'m/s'),num('damping','阻尼係數',0,50,0.1,0.05,'')],
    [formula('週期','T = 2π√(m/k)','質量越大週期越長，彈簧越硬週期越短。'),formula('彈性位能','U = 1/2 kx²','位移越大，彈性位能越高。')]
  ),
  exp('inclined_plane','斜面運動實驗','斜面分力、摩擦力與加速度','力學','基礎','調整斜面角度與摩擦係數，觀察物體沿斜面滑動的速度與位移。',
    ['觀察角度越大加速度越大的趨勢','比較摩擦係數造成的速度差異','判斷物體是否會開始滑動'],
    [num('gravity','重力加速度',0.1,30,0.1,9.8,'m/s²'),num('mass','質量',0.01,500,0.01,2,'kg'),num('angle','斜面角度',0,89,0.5,25,'°'),num('friction','動摩擦係數',0,2,0.01,0.1,''),num('length','斜面長度',0.1,500,0.1,20,'m'),num('initialVelocity','初始速度',-50,100,0.5,0,'m/s')],
    [formula('斜面加速度','a = g(sinθ - μcosθ)','摩擦力越大，沿斜面下滑的加速度越小。')]
  ),
  exp('circular_motion','圓周運動實驗','向心加速度、週期與角速度','力學','基礎','觀察物體做等速圓周運動時，速度方向與向心加速度的關係。',
    ['比較半徑與速度對向心加速度的影響','觀察週期與角速度變化','理解速度向量與加速度向量方向'],
    [num('radius','半徑',0.1,100,0.1,5,'m'),num('speed','切向速度',0.1,200,0.5,10,'m/s'),num('mass','質量',0.01,500,0.01,1,'kg'),num('duration','模擬時間',1,120,1,20,'s')],
    [formula('向心加速度','a_c = v²/r','速度越快或半徑越小，向心加速度越大。'),formula('向心力','F_c = mv²/r','向心力提供速度方向改變所需的力。')]
  ),
  exp('wave','波動疊加實驗','振幅、頻率、波速、波長與干涉','波動','進階','模擬一維行進波與反向波疊加，觀察干涉與近似駐波。',
    ['比較頻率與波長關係','觀察兩波疊加後的振幅變化','理解波速、頻率與波長'],
    [num('amplitude1','波 1 振幅',0,10,0.1,2,'m'),num('amplitude2','波 2 振幅',0,10,0.1,2,'m'),num('frequency1','波 1 頻率',0.01,20,0.01,1,'Hz'),num('frequency2','波 2 頻率',0.01,20,0.01,1,'Hz'),num('waveSpeed','波速',0.1,100,0.1,10,'m/s'),num('time','觀察時間',0,20,0.1,2,'s')],
    [formula('波速關係','v = fλ','波速等於頻率乘以波長。')]
  ),
  exp('lens','薄透鏡成像實驗','焦距、物距、像距與放大率','光學','基礎','調整焦距與物距，觀察實像、虛像與放大率變化。',
    ['比較物距接近焦距時像距變化','觀察放大率正負代表的像方向','理解凸透鏡成像條件'],
    [num('focalLength','焦距',-100,100,0.1,20,'cm'),num('objectDistance','物距',0.1,300,0.1,60,'cm'),num('objectHeight','物高',0.1,50,0.1,10,'cm')],
    [formula('薄透鏡公式','1/f = 1/dₒ + 1/dᵢ','像距正負可用來判斷實像或虛像。')]
  ),
  exp('refraction','光的折射實驗','折射率、入射角、折射角與全反射','光學','基礎','調整兩介質折射率與入射角，觀察折射光線方向與全反射條件。',
    ['驗證司乃耳定律','觀察由高折射率進入低折射率時的全反射','比較不同入射角造成的折射角變化'],
    [num('n1','介質 1 折射率',1,3,0.01,1,'n₁'),num('n2','介質 2 折射率',1,3,0.01,1.5,'n₂'),num('angle','入射角',0,89,0.5,35,'°')],
    [formula('司乃耳定律','n₁ sinθ₁ = n₂ sinθ₂','折射率改變時，光線方向會改變。'),formula('全反射條件','sinθ_c = n₂/n₁','從高折射率到低折射率且角度夠大時會全反射。')]
  ),
  exp('ohm','歐姆定律與電路實驗','電壓、電流、電阻、串聯與並聯','電學','基礎','調整電壓、電阻與連接模式，觀察串聯與並聯電路的電流與功率變化。',
    ['驗證 V=IR','比較串聯與並聯等效電阻','觀察電流分流與功率消耗變化'],
    [num('voltage','電壓',0,240,0.1,12,'V'),num('resistance1','電阻 R1',0.1,10000,0.1,100,'Ω'),num('resistance2','電阻 R2',0.1,10000,0.1,200,'Ω'),choice('mode','連接模式',[['series','串聯'],['parallel','並聯']],'series')],
    [formula('歐姆定律','V = IR','電壓等於電流乘以電阻。'),formula('串聯等效電阻','R_eq = R₁ + R₂','串聯時電阻相加。'),formula('並聯等效電阻','1/R_eq = 1/R₁ + 1/R₂','並聯時電流會分流。')]
  ),
  exp('buoyancy','浮力實驗','密度、排開體積、浮沉與視重','流體','基礎','調整物體密度、流體密度與體積，判斷物體浮沉與浮力大小。',
    ['比較物體密度與流體密度','觀察浮力與排開體積關係','計算視重變化'],
    [num('objectDensity','物體密度',1,20000,1,800,'kg/m³'),num('fluidDensity','流體密度',1,20000,1,1000,'kg/m³'),num('volume','物體體積',0.0001,10,0.0001,0.01,'m³'),num('gravity','重力加速度',0.1,30,0.1,9.8,'m/s²')],
    [formula('阿基米德原理','F_b = ρ_f Vg','浮力等於被排開流體的重量。')]
  ),
  exp('gas_law','理想氣體實驗','壓力、體積、溫度與莫耳數','熱學','基礎','調整莫耳數、溫度與體積，觀察理想氣體壓力變化。',
    ['驗證 PV=nRT','比較定溫壓縮與升溫的壓力變化','建立 P-V 曲線'],
    [num('moles','莫耳數',0.001,100,0.001,1,'mol'),num('temperature','溫度',1,2000,1,300,'K'),num('volume','體積',0.001,10,0.001,0.024,'m³'),num('scanMinVolume','P-V 掃描最小體積',0.001,5,0.001,0.005,'m³'),num('scanMaxVolume','P-V 掃描最大體積',0.01,20,0.01,0.1,'m³')],
    [formula('理想氣體方程式','PV = nRT','在理想狀態下，壓力、體積與溫度具有固定關係。')]
  )
];

function exp(type,title,subtitle,category,difficulty,description,observationGoals,parameters,formulas){return{type,title,subtitle,category,difficulty,description,observationGoals,parameters,formulas};}
function num(key,label,min,max,step,def,unit='',help=''){return{kind:'number',key,label,min,max,step,default:def,unit,help};}
function choice(key,label,options,def){return{kind:'choice',key,label,options,default:def};}
function formula(label,formula,note){return{label,formula,note};}

let currentType='freefall';
let params=defaultParams(currentType);
let currentResult=null;
let animationId=null;
let animationPaused=false;
let animationStart=0;
let lastFrameIndex=0;
let pauseElapsed=0;
const $=id=>document.getElementById(id);
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
const round=(v,d=4)=>Number.isFinite(Number(v))?Number(Number(v).toFixed(d)):String(v);
const rad=deg=>deg*Math.PI/180;
const deg=rad=>rad*180/Math.PI;
const hypot=Math.hypot;

function getExperiment(type=currentType){return experiments.find(e=>e.type===type)||experiments[0];}
function defaultParams(type){return Object.fromEntries(getExperiment(type).parameters.map(p=>[p.key,p.default]));}
function sanitizeFilename(text){return String(text).replace(/[\\/:*?"<>|\s]+/g,'_').slice(0,80);}
function showNotice(text){$('notice').textContent=text;$('notice').classList.remove('hidden');}
function hideNotice(){$('notice').classList.add('hidden');}
function cancelAnimation(){if(animationId)cancelAnimationFrame(animationId);animationId=null;animationPaused=false;pauseElapsed=0;}

function init(){
  renderExperimentGrid();renderExperimentSelect();renderLab(false);
  $('runButton').addEventListener('click',runSimulationUI);
  $('replayButton').addEventListener('click',()=>currentResult&&startAnimation(currentResult,true));
  $('pauseButton').addEventListener('click',togglePause);
  $('resetButton').addEventListener('click',()=>{cancelAnimation();params=defaultParams(currentType);currentResult=null;hideNotice();renderLab(false);});
  $('csvButton').addEventListener('click',()=>currentResult&&downloadCsv(currentResult));
  $('jsonButton').addEventListener('click',()=>currentResult&&downloadJson(currentResult));
  $('reportButton').addEventListener('click',()=>currentResult&&downloadReport(currentResult));
  $('experimentSelect').addEventListener('change',e=>selectExperiment(e.target.value));
  runSimulationUI();
}

function renderExperimentGrid(){
  $('experimentGrid').innerHTML=experiments.map(exp=>`
    <article class="experimentCard ${exp.type===currentType?'active':''}" data-type="${exp.type}">
      <div class="cardMeta"><span>${exp.category}</span><span>${exp.difficulty}</span></div>
      <h3>${exp.title}</h3><p>${exp.subtitle}</p><p>${exp.description}</p>
    </article>`).join('');
  document.querySelectorAll('.experimentCard').forEach(card=>card.addEventListener('click',()=>selectExperiment(card.dataset.type)));
}
function renderExperimentSelect(){$('experimentSelect').innerHTML=experiments.map(exp=>`<option value="${exp.type}">${exp.title}</option>`).join('');}
function selectExperiment(type){cancelAnimation();currentType=type;params=defaultParams(type);currentResult=null;hideNotice();$('experimentSelect').value=type;renderLab(false);renderExperimentGrid();document.querySelector('#lab').scrollIntoView({behavior:'smooth',block:'start'});}
function renderLab(withResult=true){
  const exp=getExperiment();$('labTitle').textContent=exp.title;$('labDescription').textContent=exp.description;$('experimentSelect').value=currentType;
  renderParameters(exp);renderGoals(exp);renderFormulas(exp);renderMetrics(withResult?currentResult:null);renderCharts(withResult?currentResult:null);
  renderSceneFrame(currentResult||makePreviewResult(currentType),0);setDownloadEnabled(Boolean(currentResult));
}
function renderParameters(exp){
  $('paramsContainer').innerHTML=exp.parameters.map(p=>{
    const value=params[p.key]??p.default;
    if(p.kind==='choice'){
      return `<div class="paramItem"><div class="paramTop"><span>${p.label}</span><span class="paramValue" id="value_${p.key}">${labelForChoice(p,value)}</span></div><select class="paramSelect" id="select_${p.key}">${p.options.map(([v,l])=>`<option value="${v}" ${String(value)===String(v)?'selected':''}>${l}</option>`).join('')}</select></div>`;
    }
    return `<div class="paramItem"><div class="paramTop"><span>${p.label}</span><span class="paramValue" id="value_${p.key}">${value} ${p.unit||''}</span></div><div class="paramControls"><input type="range" id="range_${p.key}" min="${p.min}" max="${p.max}" step="${p.step}" value="${value}"/><input type="number" id="number_${p.key}" min="${p.min}" max="${p.max}" step="${p.step}" value="${value}"/></div>${p.help?`<div class="paramHelp">${p.help}</div>`:''}</div>`;
  }).join('');
  exp.parameters.forEach(p=>{
    if(p.kind==='choice'){
      const sel=$(`select_${p.key}`);sel.addEventListener('change',()=>{params[p.key]=sel.value;$(`value_${p.key}`).textContent=labelForChoice(p,sel.value);});return;
    }
    const range=$(`range_${p.key}`),number=$(`number_${p.key}`);
    const update=raw=>{let value=Number(raw);if(!Number.isFinite(value))value=p.default;value=clamp(value,p.min,p.max);params[p.key]=value;range.value=value;number.value=value;$(`value_${p.key}`).textContent=`${value} ${p.unit||''}`;};
    range.addEventListener('input',()=>update(range.value));number.addEventListener('change',()=>update(number.value));
  });
}
function labelForChoice(p,value){return (p.options.find(([v])=>String(v)===String(value))||[])[1]||value;}
function renderGoals(exp){$('goalsList').innerHTML=exp.observationGoals.map(goal=>`<li>${goal}</li>`).join('');}
function renderFormulas(exp){
  const principle=principleFor(exp.type);
  const principleCard=`<div class="formulaCard"><span>實驗原理</span><strong>${principle.title}</strong><small>${principle.text}</small></div>`;
  const formulaCards=exp.formulas.map(item=>`<div class="formulaCard"><span>${item.label}</span><strong>${item.formula}</strong><small>${item.note}</small></div>`).join('');
  $('formulaGrid').innerHTML=principleCard+formulaCards;
  if(currentResult?.summary){$('summaryBox').textContent=currentResult.summary;$('summaryBox').classList.remove('hidden');}else{$('summaryBox').classList.add('hidden');}
}
function principleFor(type){
  const map={
    freefall:{title:'重力造成加速度',text:'自由落體主要受到重力影響，若忽略空氣阻力，物體會以近似固定加速度向下運動；加入阻力後，速度越大阻力越明顯，落下速度會逐漸受到限制。'},
    projectile:{title:'水平與垂直運動分解',text:'拋體運動可分成水平方向與垂直方向分析。水平方向主要由初速度決定，垂直方向受到重力影響，因此軌跡形成拋物線。'},
    pendulum:{title:'重力回復力矩',text:'單擺偏離平衡位置後，重力會產生使擺錘回到最低點的回復力矩。擺長越長，週期通常越長；阻尼越大，振幅衰減越快。'},
    collision:{title:'動量守恆與能量損失',text:'兩物體碰撞時，若外力可忽略，系統總動量在碰撞前後近似守恆。碰撞係數越小，代表碰撞越不彈性，動能損失越明顯。'},
    energy:{title:'能量轉換與耗散',text:'物體下落時，重力位能逐漸轉換為動能；若存在阻力，部分機械能會轉換成熱、聲或其他形式的能量，使總機械能降低。'},
    spring:{title:'彈性回復力',text:'彈簧振子受到與位移方向相反的回復力作用。質量越大或彈簧越軟，振動週期越長；阻尼會使振幅逐漸變小。'},
    inclined_plane:{title:'重力沿斜面分解',text:'斜面上的物體會受到重力沿斜面方向的分力與摩擦力影響。角度越大，下滑分力越大；摩擦係數越大，運動越不容易發生。'},
    circular_motion:{title:'速度方向持續改變',text:'等速圓周運動中，速率可以維持固定，但速度方向一直改變，因此需要指向圓心的向心加速度與向心力。'},
    wave:{title:'波的疊加原理',text:'兩個波在同一位置相遇時，位移會相加形成疊加結果。相位相同會增強，相位相反則可能互相抵消。'},
    lens:{title:'薄透鏡成像',text:'薄透鏡會改變光線方向，使物體形成實像或虛像。物距、像距與焦距之間可由薄透鏡公式描述。'},
    refraction:{title:'介質改變使光線偏折',text:'光從一種介質進入另一種介質時，因為速度改變而發生折射。當光由高折射率介質射向低折射率介質且角度足夠大時，會產生全反射。'},
    ohm:{title:'電壓驅動電流流動',text:'歐姆定律描述電壓、電流與電阻的關係。串聯時電阻相加且電流相同；並聯時電壓相同，電流會分流。'},
    buoyancy:{title:'排開流體產生浮力',text:'物體浸入流體時會受到向上的浮力，其大小等於被排開流體的重量。物體密度小於流體時較容易浮起。'},
    gas_law:{title:'氣體狀態關係',text:'理想氣體的壓力、體積、溫度與莫耳數可用 PV=nRT 描述。體積變小或溫度升高時，壓力通常會上升。'}
  };
  return map[type]||{title:'物理模型與參數關係',text:'本實驗透過改變參數，觀察物理量隨時間或條件變化的趨勢。'};
}
function renderMetrics(result){
  const grid=$('metricsGrid');if(!result){grid.className='metricsGrid emptyState';grid.textContent='尚未開始模擬。';return;}
  grid.className='metricsGrid';grid.innerHTML=Object.entries(result.metrics).map(([k,v])=>`<div class="metric"><span>${k}</span><strong>${v}</strong></div>`).join('');
}
function setDownloadEnabled(enabled){['csvButton','jsonButton','reportButton','replayButton','pauseButton'].forEach(id=>$(id).disabled=!enabled);}
function runSimulationUI(){
  try{cancelAnimation();currentResult=simulate(currentType,params);renderLab(true);showNotice('模擬完成。你可以重播動畫、調整參數重新模擬，或下載數據與報告。');startAnimation(currentResult,true);}catch(err){showNotice(`模擬失敗：${err.message||err}`);}
}
function togglePause(){
  if(!currentResult)return;
  animationPaused=!animationPaused;
  $('pauseButton').textContent=animationPaused?'繼續動畫':'暫停動畫';
  if(animationPaused){pauseElapsed=performance.now()-animationStart;if(animationId)cancelAnimationFrame(animationId);animationId=null;}
  else{animationStart=performance.now()-pauseElapsed;animationId=requestAnimationFrame(animationLoop);}
}
function startAnimation(result,fromStart=false){
  if(!result)return;if(animationId)cancelAnimationFrame(animationId);
  animationPaused=false;$('pauseButton').textContent='暫停動畫';pauseElapsed=0;lastFrameIndex=fromStart?0:lastFrameIndex;
  animationStart=performance.now();animationId=requestAnimationFrame(animationLoop);
}
function animationLoop(now){
  if(!currentResult||animationPaused)return;
  const elapsedSec=(now-animationStart)/1000;
  const simDuration=getSimulationDuration(currentResult);
  const idx=frameIndexForTime(currentResult,Math.min(elapsedSec,simDuration));
  lastFrameIndex=idx;
  renderSceneFrame(currentResult,idx);
  if(elapsedSec<simDuration){animationId=requestAnimationFrame(animationLoop);}else{animationId=null;}
}
function getFrameLength(result){const arrays=Object.values(result.series).filter(Array.isArray);return Math.max(...arrays.map(a=>a.length),1);}
function getSimulationDuration(result){const times=result?.series?.time;return Array.isArray(times)&&times.length?Math.max(Number(times.at(-1))||0,0.001):Math.max(getFrameLength(result)/30,0.001);}
function frameIndexForTime(result,timeSec){const times=result?.series?.time;if(Array.isArray(times)&&times.length){let lo=0,hi=times.length-1;while(lo<hi){const mid=(lo+hi)>>1;if(Number(times[mid])<timeSec)lo=mid+1;else hi=mid;}return clamp(lo,0,times.length-1);}return clamp(Math.round(timeSec*30),0,getFrameLength(result)-1);}
function durationFor(type){return {collision:6500,ohm:5200,pendulum:7200,spring:7200,wave:5200,gas_law:5600,circular_motion:7200}[type]||6800;}

function seriesRound(series,digits=4){const out={};Object.entries(series).forEach(([k,arr])=>out[k]=arr.map(v=>round(Number(v),digits)));return out;}
function wrap(type,params,data){return{experiment_type:type,params:{...params},series:data.series,metrics:data.metrics,summary:data.summary};}
function simulate(type,params){
  const table={freefall:simulateFreefall,projectile:simulateProjectile,pendulum:simulatePendulum,collision:simulateCollision,energy:simulateFreefall,spring:simulateSpring,inclined_plane:simulateInclinedPlane,circular_motion:simulateCircularMotion,wave:simulateWave,lens:simulateLens,refraction:simulateRefraction,ohm:simulateOhm,buoyancy:simulateBuoyancy,gas_law:simulateGasLaw};
  const fn=table[type];if(!fn)throw new Error(`Unsupported experiment type: ${type}`);return wrap(type,params,fn(params));
}
function simulateFreefall(p){
  const g=clamp(Number(p.gravity??9.8),.01,100),mass=Math.max(Number(p.mass??1),.0001),h0=Math.max(Number(p.height??50),.01);let v=Number(p.initialVelocity??0),y=h0,t=0;
  const dur=clamp(Number(p.duration??60),1,240),dragK=.004*clamp(Number(p.airResistance??0),0,100),dt=.02;
  const s={time:[],height:[],velocity:[],acceleration:[],kinetic:[],potential:[],totalEnergy:[]};
  while(t<=dur&&y>0&&s.time.length<10000){const drag=dragK*v*Math.abs(v);const a=-g-drag/mass;v+=a*dt;y+=v*dt;if(y<0)y=0;const ke=.5*mass*v*v,pe=mass*g*y;s.time.push(t);s.height.push(y);s.velocity.push(v);s.acceleration.push(a);s.kinetic.push(ke);s.potential.push(pe);s.totalEnergy.push(ke+pe);t+=dt;}
  const metrics={fallTime_s:round(s.time.at(-1)??0,3),impactVelocity_mps:round(s.velocity.at(-1)??0,3),maxSpeed_mps:round(Math.max(...s.velocity.map(Math.abs),0),3),finalKineticEnergy_J:round(s.kinetic.at(-1)??0,3)};
  return{series:seriesRound(s),metrics,summary:`物體從 ${h0} m 高度下落，約 ${metrics.fallTime_s} s 到達地面，撞擊速度約 ${metrics.impactVelocity_mps} m/s。`};
}
function simulateProjectile(p){
  const g=clamp(Number(p.gravity??9.8),.01,100),mass=Math.max(Number(p.mass??1),.0001),speed=Number(p.speed??30),theta=rad(Number(p.angle??45));let vx=speed*Math.cos(theta),vy=speed*Math.sin(theta),x=0,y=Math.max(Number(p.height??0),0),t=0;
  const dragK=.0015*clamp(Number(p.airResistance??0),0,100),dt=.02;const s={time:[],x:[],height:[],velocity:[],kinetic:[],potential:[],totalEnergy:[]};
  while(t<=240&&y>=0&&s.time.length<12000){const vm=hypot(vx,vy),ax=-(dragK*vm*vx)/mass,ay=-g-(dragK*vm*vy)/mass;vx+=ax*dt;vy+=ay*dt;x+=vx*dt;y+=vy*dt;if(y<0)y=0;const ke=.5*mass*(vx*vx+vy*vy),pe=mass*g*y;s.time.push(t);s.x.push(x);s.height.push(y);s.velocity.push(hypot(vx,vy));s.kinetic.push(ke);s.potential.push(pe);s.totalEnergy.push(ke+pe);t+=dt;if(y===0&&t>.04)break;}
  const metrics={flightTime_s:round(s.time.at(-1)??0,3),range_m:round(s.x.at(-1)??0,3),maxHeight_m:round(Math.max(...s.height,0),3),landingSpeed_mps:round(s.velocity.at(-1)??0,3)};
  return{series:seriesRound(s),metrics,summary:`拋體水平射程約 ${metrics.range_m} m，最高點約 ${metrics.maxHeight_m} m，飛行時間約 ${metrics.flightTime_s} s。`};
}
function simulatePendulum(p){
  const g=clamp(Number(p.gravity??9.8),.01,100),L=Math.max(Number(p.length??2),.01),m=Math.max(Number(p.mass??1),.0001),d=clamp(Number(p.damping??.02),0,10);let th=rad(Number(p.angle??20)),w=Number(p.angularVelocity??0),t=0;const dt=.02,s={time:[],angle:[],angularVelocity:[],kinetic:[],potential:[],totalEnergy:[]};
  for(let n=0;n<1800;n++){const a=-(g/L)*Math.sin(th)-d*w;w+=a*dt;th+=w*dt;const h=L*(1-Math.cos(th)),ke=.5*m*(L*w)**2,pe=m*g*h;s.time.push(t);s.angle.push(deg(th));s.angularVelocity.push(w);s.kinetic.push(ke);s.potential.push(pe);s.totalEnergy.push(ke+pe);t+=dt;}
  const period=2*Math.PI*Math.sqrt(L/g),metrics={theoreticalPeriod_s:round(period,3),maxAngle_deg:round(Math.max(...s.angle.map(Math.abs)),3)};
  return{series:seriesRound(s),metrics,summary:`單擺小角度理論週期約 ${metrics.theoreticalPeriod_s} s；阻尼越大，擺角衰減越快。`};
}
function simulateSpring(p){
  const m=Math.max(Number(p.mass??1),.0001),k=Math.max(Number(p.springConstant??20),.0001),d=clamp(Number(p.damping??.05),0,100);let x=Number(p.displacement??1),v=Number(p.initialVelocity??0),t=0;const dt=.02,s={time:[],x:[],velocity:[],acceleration:[],kinetic:[],potential:[],totalEnergy:[]};
  for(let n=0;n<1800;n++){const a=-(k/m)*x-d*v/m;v+=a*dt;x+=v*dt;const ke=.5*m*v*v,pe=.5*k*x*x;s.time.push(t);s.x.push(x);s.velocity.push(v);s.acceleration.push(a);s.kinetic.push(ke);s.potential.push(pe);s.totalEnergy.push(ke+pe);t+=dt;}
  const period=2*Math.PI*Math.sqrt(m/k),metrics={theoreticalPeriod_s:round(period,3),maxDisplacement_m:round(Math.max(...s.x.map(Math.abs)),3)};
  return{series:seriesRound(s),metrics,summary:`彈簧振子理論週期約 ${metrics.theoreticalPeriod_s} s。`};
}
function simulateCollision(p){
  const m1=Math.max(Number(p.mass1??2),.0001),m2=Math.max(Number(p.mass2??1),.0001),e=clamp(Number(p.restitution??.8),0,1);let v1=Number(p.velocity1??8),v2=Number(p.velocity2??-3);
  const v1a=(m1*v1+m2*v2-m2*e*(v1-v2))/(m1+m2),v2a=(m1*v1+m2*v2+m1*e*(v1-v2))/(m1+m2);const pBefore=m1*v1+m2*v2,pAfter=m1*v1a+m2*v2a;const keBefore=.5*m1*v1*v1+.5*m2*v2*v2,keAfter=.5*m1*v1a*v1a+.5*m2*v2a*v2a;
  let x1=-6,x2=6,t=0,collided=false;const dt=.016,s={time:[],x1:[],x2:[],v1:[],v2:[],momentum:[],kinetic:[],collisionFlag:[]};
  for(let n=0;n<700;n++){if(!collided&&x1>=x2-1.6){v1=v1a;v2=v2a;collided=true;}x1+=v1*dt;x2+=v2*dt;s.time.push(t);s.x1.push(x1);s.x2.push(x2);s.v1.push(v1);s.v2.push(v2);s.momentum.push(m1*v1+m2*v2);s.kinetic.push(.5*m1*v1*v1+.5*m2*v2*v2);s.collisionFlag.push(collided?1:0);t+=dt;}
  const metrics={v1After_mps:round(v1a,4),v2After_mps:round(v2a,4),momentumBefore:round(pBefore,4),momentumAfter:round(pAfter,4),kineticBefore_J:round(keBefore,4),kineticAfter_J:round(keAfter,4),energyLoss_J:round(keBefore-keAfter,4)};
  return{series:seriesRound(s),metrics,summary:`碰撞前總動量 ${metrics.momentumBefore}，碰撞後總動量 ${metrics.momentumAfter}，動量近似守恆；碰撞係數越小，動能損失越明顯。`};
}
function simulateInclinedPlane(p){
  const g=clamp(Number(p.gravity??9.8),.01,100),m=Math.max(Number(p.mass??2),.0001),theta=rad(Number(p.angle??25)),mu=clamp(Number(p.friction??.1),0,10),length=Math.max(Number(p.length??20),.001);let v=Number(p.initialVelocity??0),spos=0,t=0;const dt=.02,aRaw=g*(Math.sin(theta)-mu*Math.cos(theta)),a=Math.abs(v)<1e-9&&aRaw<0?0:aRaw;const s={time:[],distance:[],velocity:[],acceleration:[],forceDownSlope:[],frictionForce:[]};
  while(t<=120&&spos<=length&&s.time.length<8000){v+=a*dt;spos+=(a>=0?Math.max(v,0):v)*dt;spos=Math.max(0,spos);s.time.push(t);s.distance.push(spos);s.velocity.push(v);s.acceleration.push(a);s.forceDownSlope.push(m*g*Math.sin(theta));s.frictionForce.push(mu*m*g*Math.cos(theta));t+=dt;if(spos>=length)break;}
  const metrics={acceleration_mps2:round(a,4),finishTime_s:round(s.time.at(-1)??0,3),finalVelocity_mps:round(s.velocity.at(-1)??0,3),willSlide:aRaw>0?'yes':'no / needs initial push'};
  return{series:seriesRound(s),metrics,summary:`斜面加速度約 ${metrics.acceleration_mps2} m/s²，物體是否自然下滑：${metrics.willSlide}。`};
}
function simulateCircularMotion(p){
  const r=Math.max(Number(p.radius??5),.0001),v=Number(p.speed??10),m=Math.max(Number(p.mass??1),.0001),duration=clamp(Number(p.duration??20),1,240);const omega=v/r,dt=.02;let t=0;const s={time:[],x:[],y:[],speed:[],centripetalAcceleration:[],centripetalForce:[],radius:[]};
  while(t<=duration&&s.time.length<10000){const a=omega*t;s.time.push(t);s.x.push(r*Math.cos(a));s.y.push(r*Math.sin(a));s.speed.push(Math.abs(v));s.centripetalAcceleration.push(v*v/r);s.centripetalForce.push(m*v*v/r);s.radius.push(r);t+=dt;}
  const metrics={period_s:round(2*Math.PI/Math.abs(omega),3),centripetalAcceleration_mps2:round(v*v/r,3),centripetalForce_N:round(m*v*v/r,3)};
  return{series:seriesRound(s),metrics,summary:`圓周運動週期約 ${metrics.period_s} s，向心加速度約 ${metrics.centripetalAcceleration_mps2} m/s²。`};
}
function simulateWave(p){
  const A1=Number(p.amplitude1??2),A2=Number(p.amplitude2??2),f1=Math.max(Number(p.frequency1??1),.001),f2=Math.max(Number(p.frequency2??1),.001),v=Math.max(Number(p.waveSpeed??10),.001),time=Number(p.time??2);const s={x:[],wave1:[],wave2:[],resultant:[]};
  for(let i=0;i<=240;i++){const x=i/240*20,lambda1=v/f1,lambda2=v/f2,w1=A1*Math.sin(2*Math.PI*(x/lambda1-f1*time)),w2=A2*Math.sin(2*Math.PI*(x/lambda2+f2*time));s.x.push(x);s.wave1.push(w1);s.wave2.push(w2);s.resultant.push(w1+w2);}
  const metrics={lambda1_m:round(v/f1,3),lambda2_m:round(v/f2,3),maxResultantAmplitude_m:round(Math.max(...s.resultant.map(Math.abs)),3)};
  return{series:seriesRound(s),metrics,summary:`波 1 波長約 ${metrics.lambda1_m} m，波 2 波長約 ${metrics.lambda2_m} m，疊加後最大振幅約 ${metrics.maxResultantAmplitude_m} m。`};
}
function simulateLens(p){
  const f=Number(p.focalLength??20),do_=Math.max(Number(p.objectDistance??60),.0001),ho=Number(p.objectHeight??10);let di=1/(1/f-1/do_);if(!Number.isFinite(di))di=999999;const mag=-di/do_,hi=mag*ho;const s={x:[-do_,0,di],height:[ho,0,hi],time:[0,1,2]};
  const metrics={imageDistance_cm:round(di,3),magnification:round(mag,3),imageHeight_cm:round(hi,3),imageType:di>0?'real image':'virtual image'};
  return{series:seriesRound(s),metrics,summary:`像距約 ${metrics.imageDistance_cm} cm，放大率約 ${metrics.magnification}，成像型態為 ${metrics.imageType}。`};
}
function simulateRefraction(p){
  const n1=Math.max(Number(p.n1??1),.0001),n2=Math.max(Number(p.n2??1.5),.0001),theta1=rad(clamp(Number(p.angle??35),0,89.9));const ratio=n1*Math.sin(theta1)/n2;const tir=ratio>1;const theta2=tir?NaN:Math.asin(ratio);const scan={incident:[],refracted:[],critical:[]};
  for(let a=0;a<=89;a++){const r=n1*Math.sin(rad(a))/n2;scan.incident.push(a);scan.refracted.push(r>1?NaN:deg(Math.asin(r)));scan.critical.push(n1>n2?deg(Math.asin(n2/n1)):NaN);}
  const s={incident:scan.incident,refracted:scan.refracted,critical:scan.critical,time:[0,1,2]};
  const metrics={incidentAngle_deg:round(deg(theta1),3),refractedAngle_deg:tir?'total internal reflection':round(deg(theta2),3),criticalAngle_deg:n1>n2?round(deg(Math.asin(n2/n1)),3):'none'};
  return{series:s,metrics,summary:tir?'此組參數出現全反射，沒有穿越界面的折射光線。':`折射角約 ${metrics.refractedAngle_deg}°。`};
}
function simulateOhm(p){
  const V=Number(p.voltage??12),R1=Math.max(Number(p.resistance1??100),.0001),R2=Math.max(Number(p.resistance2??200),.0001),mode=String(p.mode||'series');const Req=mode==='parallel'?1/(1/R1+1/R2):R1+R2;const I=V/Req,P=V*I;const s={voltage:[],current:[],power:[],r1Current:[],r2Current:[]};
  for(let vv=0;vv<=Math.max(V,1)*1.5;vv+=Math.max(V,1)*1.5/80){const ii=vv/Req;s.voltage.push(vv);s.current.push(ii);s.power.push(vv*ii);s.r1Current.push(mode==='parallel'?vv/R1:ii);s.r2Current.push(mode==='parallel'?vv/R2:ii);}
  const metrics={mode:mode==='parallel'?'parallel':'series',equivalentResistance_ohm:round(Req,4),totalCurrent_A:round(I,6),r1Current_A:round(mode==='parallel'?V/R1:I,6),r2Current_A:round(mode==='parallel'?V/R2:I,6),power_W:round(P,6)};
  return{series:seriesRound(s,6),metrics,summary:`${mode==='parallel'?'並聯':'串聯'}電路等效電阻約 ${metrics.equivalentResistance_ohm} Ω，總電流約 ${metrics.totalCurrent_A} A。`};
}
function simulateBuoyancy(p){
  const rhoObj=Math.max(Number(p.objectDensity??800),.001),rhoFluid=Math.max(Number(p.fluidDensity??1000),.001),V=Math.max(Number(p.volume??.01),1e-9),g=clamp(Number(p.gravity??9.8),.01,100);const weight=rhoObj*V*g,fullFb=rhoFluid*V*g,frac=clamp(rhoObj/rhoFluid,0,1);const fb=rhoObj<rhoFluid?weight:fullFb;const s={submergedFraction:[],buoyantForce:[],weight:[]};
  for(let i=0;i<=100;i++){const f=i/100;s.submergedFraction.push(f);s.buoyantForce.push(rhoFluid*V*g*f);s.weight.push(weight);}
  const metrics={weight_N:round(weight,4),maxBuoyantForce_N:round(fullFb,4),equilibriumSubmergedFraction:round(frac,4),state:rhoObj<rhoFluid?'float':'sink'};
  return{series:seriesRound(s),metrics,summary:`物體狀態：${metrics.state}；平衡時浸沒比例約 ${metrics.equilibriumSubmergedFraction}。`};
}
function simulateGasLaw(p){
  const n=Math.max(Number(p.moles??1),1e-9),T=Math.max(Number(p.temperature??300),1e-9),V=Math.max(Number(p.volume??.024),1e-9),R=8.314;const P=n*R*T/V;let minV=Math.max(Number(p.scanMinVolume??.005),1e-6),maxV=Math.max(Number(p.scanMaxVolume??.1),minV+.001);const s={volume:[],pressure:[],time:[]};
  for(let i=0;i<=100;i++){const vol=minV+(maxV-minV)*i/100;s.volume.push(vol);s.pressure.push(n*R*T/vol);s.time.push(i/10);}
  const metrics={pressure_Pa:round(P,3),pressure_atm:round(P/101325,5),nRT:round(n*R*T,3)};
  return{series:seriesRound(s),metrics,summary:`在目前體積 ${V} m³ 下，壓力約 ${metrics.pressure_Pa} Pa（${metrics.pressure_atm} atm）。`};
}
function makePreviewResult(type){return simulate(type,defaultParams(type));}

function getAt(arr,idx,def=0){return Array.isArray(arr)&&arr.length?Number(arr[Math.min(idx,arr.length-1)])||0:def;}
function rangeOf(arr){const nums=(arr||[]).map(Number).filter(Number.isFinite);return nums.length?[Math.min(...nums),Math.max(...nums)]:[0,1];}
function mapVal(v,min,max,a,b){return a+(v-min)/(max-min||1)*(b-a);}
function sceneSvgStyles(){return `<style>
  .sceneBg{fill:#f8fbff}.sceneGrid{stroke:#e2e8f0;stroke-width:1}.sceneAxis{stroke:#334155;stroke-width:4;stroke-linecap:round}.sceneTrail{fill:none;stroke:#2563eb;stroke-width:5;stroke-linecap:round;stroke-linejoin:round;opacity:.85}.trailThin{fill:none;stroke:#60a5fa;stroke-width:2.5;opacity:.65;stroke-dasharray:8 8}.ballBlue{fill:#2563eb;filter:url(#shadow)}.ballOrange{fill:#f97316;filter:url(#shadow)}.ballGreen{fill:#10b981;filter:url(#shadow)}.massBlock{fill:#f97316;stroke:#c2410c;stroke-width:4;filter:url(#shadow)}.vectorV{stroke:#2563eb;stroke-width:5;marker-end:url(#arrowBlue);stroke-linecap:round}.vectorA{stroke:#f97316;stroke-width:5;marker-end:url(#arrowOrange);stroke-linecap:round}.captionBox{fill:rgba(255,255,255,.86);stroke:#cbd5e1;stroke-width:1}.captionText{fill:#334155;font-size:15px;font-weight:800}.resistor{fill:none;stroke:#f97316;stroke-width:6;stroke-linecap:round;stroke-linejoin:round}.circuitWire{fill:none;stroke:#334155;stroke-width:6;stroke-linecap:round;stroke-linejoin:round}.batteryLine{stroke:#2563eb;stroke-width:7;stroke-linecap:round}.currentDot{fill:#38bdf8;stroke:#0f172a;stroke-width:2}.water{fill:rgba(14,165,233,.20);stroke:#0284c7;stroke-width:4}.ray{fill:none;stroke:#f59e0b;stroke-width:5;stroke-linecap:round}.ray2{fill:none;stroke:#ef4444;stroke-width:4;stroke-dasharray:8 7;stroke-linecap:round}.lensLine{stroke:#2563eb;stroke-width:5}.sceneLabel{fill:#475569;font-size:15px;font-weight:800}
</style>`;}
function svgWrap(content){return `<svg class="sceneSvg" viewBox="0 0 820 430" preserveAspectRatio="xMidYMid meet" style="width:100%;max-width:100%;height:auto;display:block;overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="sceneClip"><rect x="0" y="0" width="820" height="430" rx="0"/></clipPath><filter id="shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#0f172a" flood-opacity=".18"/></filter><marker id="arrowBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#2563eb"/></marker><marker id="arrowOrange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#f97316"/></marker></defs>${sceneSvgStyles()}<rect width="820" height="430" class="sceneBg"/><g clip-path="url(#sceneClip)">${gridLines()}${content}</g></svg>`;}
function gridLines(){let out='';for(let x=60;x<=760;x+=70)out+=`<line x1="${x}" y1="40" x2="${x}" y2="390" class="sceneGrid"/>`;for(let y=70;y<=360;y+=58)out+=`<line x1="45" y1="${y}" x2="775" y2="${y}" class="sceneGrid"/>`;return out;}
function caption(title,txt){return `<rect x="34" y="350" width="752" height="54" rx="16" class="captionBox"/><text x="56" y="374" class="captionText">${title}</text><text x="56" y="394" class="captionText" style="font-size:13px;opacity:.8">${txt}</text>`;}
function renderSceneFrame(result,idx=0){
  const area=$('sceneArea');
  area.style.overflow='hidden';
  area.innerHTML=sceneSvg(result,idx);
  const svg=area.querySelector('svg');
  if(svg){svg.style.maxWidth='100%';svg.style.height='auto';svg.style.display='block';}
  const t=getAt(result.series.time,idx,idx/30);$('timeBadge').textContent=`t = ${round(t,2)} s`;
}
function sceneSvg(result,idx){const type=result.experiment_type,s=result.series;const table={freefall:freefallSvg,energy:freefallSvg,projectile:projectileSvg,pendulum:pendulumSvg,collision:collisionSvg,spring:springSvg,inclined_plane:inclinedSvg,circular_motion:circularSvg,wave:waveSvg,lens:lensSvg,refraction:refractionSvg,ohm:ohmSvg,buoyancy:buoyancySvg,gas_law:gasSvg};return (table[type]||freefallSvg)(result,s,idx);}
function freefallSvg(result,s,idx){const h=getAt(s.height,idx),v=getAt(s.velocity,idx),a=getAt(s.acceleration,idx);const maxH=Math.max(...(s.height||[100]).map(Number),1);const y=mapVal(h,0,maxH,315,70);const trail=(s.height||[]).slice(0,idx+1).filter((_,i)=>i%10===0).map(val=>`410,${mapVal(val,0,maxH,315,70)}`).join(' ');return svgWrap(`<line x1="165" y1="70" x2="165" y2="315" class="sceneAxis"/><text x="108" y="78" class="sceneLabel">${round(maxH,1)} m</text><text x="128" y="320" class="sceneLabel">0 m</text><line x1="120" y1="315" x2="700" y2="315" class="sceneAxis"/>${trail?`<polyline points="${trail}" class="trailThin"/>`:''}<circle cx="410" cy="${y}" r="25" class="ballBlue"/><line x1="455" y1="${y}" x2="455" y2="${y+clamp(Math.abs(v)*2,25,90)}" class="vectorV"/><line x1="505" y1="${y}" x2="505" y2="${y+clamp(Math.abs(a)*5,25,85)}" class="vectorA"/><text x="470" y="${y+40}" class="sceneLabel">v</text><text x="520" y="${y+40}" class="sceneLabel">a</text>${caption('自由落體 / 能量轉換','球的位置、速度向量與加速度向量會隨時間播放。')}`);}
function projectileSvg(result,s,idx){const xs=s.x||[0],ys=s.height||[0];const [minX,maxX]=rangeOf(xs),maxY=Math.max(...ys.map(Number),1);const px=x=>mapVal(x,minX,maxX,75,750),py=y=>mapVal(y,0,maxY,315,70);const points=xs.slice(0,idx+1).filter((_,i)=>i%8===0).map((x,i)=>`${px(x)},${py(ys[i*8]??0)}`).join(' ');const x=getAt(xs,idx),y=getAt(ys,idx);return svgWrap(`<line x1="55" y1="315" x2="770" y2="315" class="sceneAxis"/>${points?`<polyline points="${points}" class="sceneTrail"/>`:''}<circle cx="${px(x)}" cy="${py(y)}" r="20" class="ballOrange"/><text x="80" y="345" class="sceneLabel">range</text>${caption('拋體運動','動畫呈現拋物線軌跡，曲線會跟著模擬時間逐步出現。')}`);}
function pendulumSvg(result,s,idx){const th=rad(getAt(s.angle,idx));const ox=410,oy=75,L=210;const x=ox+L*Math.sin(th),y=oy+L*Math.cos(th);const trail=[];for(let i=Math.max(0,idx-180);i<=idx;i+=10){const a=rad(getAt(s.angle,i));trail.push(`${ox+L*Math.sin(a)},${oy+L*Math.cos(a)}`);}return svgWrap(`<circle cx="${ox}" cy="${oy}" r="8" fill="#0f172a"/><path d="M${ox-L*.8} ${oy+L*.95} A${L*.8} ${L*.8} 0 0 0 ${ox+L*.8} ${oy+L*.95}" class="trailThin"/><polyline points="${trail.join(' ')}" class="trailThin"/><line x1="${ox}" y1="${oy}" x2="${x}" y2="${y}" class="sceneAxis"/><circle cx="${x}" cy="${y}" r="27" class="ballBlue"/>${caption('單擺實驗','擺錘會依照角度資料左右擺動，阻尼越大振幅衰減越快。')}`);}
function collisionSvg(result,s,idx){const xs=[...(s.x1||[]),...(s.x2||[])].map(Number);const [minX,maxX]=rangeOf(xs);const scaleX=x=>mapVal(x,minX,maxX,85,735);const x1=scaleX(getAt(s.x1,idx)),x2=scaleX(getAt(s.x2,idx));const flag=getAt(s.collisionFlag,idx);const flash=flag&&Math.abs(x1-x2)<70?`<circle cx="${(x1+x2)/2}" cy="230" r="45" fill="rgba(249,115,22,.22)" stroke="#f97316" stroke-width="4"/>`:'';return svgWrap(`<line x1="70" y1="260" x2="750" y2="260" class="sceneAxis"/><rect x="70" y="270" width="680" height="38" rx="10" fill="#dbeafe"/>${flash}<circle cx="${x1}" cy="230" r="31" class="ballBlue"/><circle cx="${x2}" cy="230" r="31" class="ballOrange"/><line x1="${x1}" y1="175" x2="${x1+clamp(getAt(s.v1,idx)*11,-85,85)}" y2="175" class="vectorV"/><line x1="${x2}" y1="170" x2="${x2+clamp(getAt(s.v2,idx)*11,-85,85)}" y2="170" class="vectorA"/><text x="${x1-18}" y="237" fill="#fff" font-weight="900">m1</text><text x="${x2-18}" y="237" fill="#fff" font-weight="900">m2</text>${caption('一維碰撞','兩球會依據速度接近、接觸、反彈或分離，可觀察碰撞瞬間。')}`);}
function springSvg(result,s,idx){const [minX,maxX]=rangeOf(s.x||[-1,1]);const x=mapVal(getAt(s.x,idx),minX,maxX,250,610);let zig='M130 220 ';const start=130,end=x-45,turns=12;for(let i=0;i<=turns;i++){const xx=start+(end-start)*i/turns,yy=220+(i%2?28:-28);zig+=`L${xx} ${yy} `;}zig+=`L${end} 220`;return svgWrap(`<line x1="90" y1="120" x2="90" y2="320" class="sceneAxis"/><path d="${zig}" class="resistor"/><rect x="${x-20}" y="178" width="84" height="84" rx="16" class="massBlock"/><line x1="90" y1="340" x2="720" y2="340" class="sceneAxis"/>${caption('彈簧振子','彈簧與質量塊會依照位移資料左右振動。')}`);}
function inclinedSvg(result,s,idx){
  const angleDeg=clamp(Number(result.params.angle??25),0,89);
  const theta=rad(angleDeg);
  const length=Math.max(Number(result.params.length??20),.001);
  const d=clamp(getAt(s.distance,idx),0,length);
  const u=clamp(d/length,0,1);
  const baseX=155,baseY=325;
  const maxByWidth=575/Math.max(Math.cos(theta),0.08);
  const maxByHeight=250/Math.max(Math.sin(theta),0.08);
  const rampPx=clamp(Math.min(530,maxByWidth,maxByHeight),210,530);
  const topX=baseX+rampPx*Math.cos(theta),topY=baseY-rampPx*Math.sin(theta);
  const groundX=topX;
  const px=topX+(baseX-topX)*u,py=topY+(baseY-topY)*u;
  const nx=-Math.sin(theta),ny=-Math.cos(theta);
  const x=clamp(px+nx*30,65,755),y=clamp(py+ny*30,65,335);
  const vx=clamp(x-82*Math.cos(theta),55,760),vy=clamp(y+82*Math.sin(theta),55,360);
  const arcR=72,arcEndX=baseX+arcR*Math.cos(theta),arcEndY=baseY-arcR*Math.sin(theta);
  const tick1x=baseX+45*Math.cos(theta/2),tick1y=baseY-45*Math.sin(theta/2);
  return svgWrap(`
    <polygon points="${baseX},${baseY} ${topX},${topY} ${groundX},${baseY}" fill="rgba(37,99,235,.08)" stroke="#2563eb" stroke-width="5"/>
    <line x1="${baseX}" y1="${baseY}" x2="${topX}" y2="${topY}" stroke="#1d4ed8" stroke-width="8" stroke-linecap="round"/>
    <path d="M ${baseX+arcR} ${baseY} A ${arcR} ${arcR} 0 0 0 ${arcEndX} ${arcEndY}" fill="none" stroke="#f97316" stroke-width="4"/>
    <text x="${tick1x+8}" y="${tick1y-6}" class="sceneLabel">θ = ${round(angleDeg,1)}°</text>
    <rect x="${x-29}" y="${y-29}" width="58" height="58" rx="10" class="massBlock" transform="rotate(${-angleDeg} ${x} ${y})"/>
    <line x1="${x}" y1="${y}" x2="${vx}" y2="${vy}" class="vectorV"/>
    <text x="${vx-22}" y="${vy-8}" class="sceneLabel">v</text>
    <text x="${baseX+10}" y="${baseY+34}" class="sceneLabel">低處</text>
    <text x="${clamp(topX-58,60,710)}" y="${clamp(topY-16,60,330)}" class="sceneLabel">高處</text>
    ${caption('斜面運動','斜面長度會自動縮放到畫面內；角度越大，坡度越明顯。')}`);
}
function circularSvg(result,s,idx){
  const r=Math.max(Number(result.params.radius??5),.0001);
  const v=Number(result.params.speed??10);
  const t=getAt(s.time,idx,0);
  const omega=v/r;
  const theta=omega*t;
  const cx=410,cy=205,R=145;
  const x=cx+R*Math.cos(theta),y=cy-R*Math.sin(theta);
  const tangentSign=v>=0?1:-1;
  const vx=x+tangentSign*62*(-Math.sin(theta)),vy=y+tangentSign*62*(-Math.cos(theta));
  let trail='';
  const arcSpan=Math.min(Math.PI*1.5,Math.abs(omega)*1.6+0.9);
  for(let i=0;i<=80;i++){
    const a=theta-arcSpan*(1-i/80)*tangentSign;
    trail+=`${cx+R*Math.cos(a)},${cy-R*Math.sin(a)} `;
  }
  return svgWrap(`
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#bfdbfe" stroke-width="7"/>
    <polyline points="${trail.trim()}" class="sceneTrail"/>
    <line x1="${x}" y1="${y}" x2="${cx}" y2="${cy}" class="vectorA"/>
    <line x1="${x}" y1="${y}" x2="${vx}" y2="${vy}" class="vectorV"/>
    <text x="${vx+8}" y="${vy}" class="sceneLabel">v</text>
    <text x="${(x+cx)/2+8}" y="${(y+cy)/2-8}" class="sceneLabel">a_c</text>
    <circle cx="${x}" cy="${y}" r="22" class="ballGreen"/>
    <circle cx="${cx}" cy="${cy}" r="7" fill="#0f172a"/>
    <text x="${cx+R+18}" y="${cy+5}" class="sceneLabel">r = ${round(r,2)} m</text>
    ${caption('圓周運動','動畫軌道固定為平滑圓形；速度改變只會影響物體繞行快慢，不會讓軌跡變成多邊形。')}`);
}
function waveSvg(result,s,idx){const A1=Number(params.amplitude1??2),A2=Number(params.amplitude2??2),f1=Number(params.frequency1??1),f2=Number(params.frequency2??1),v=Number(params.waveSpeed??10);const t=getAt(s.time,idx,idx/45);const aScale=clamp(52/Math.max(A1,A2,1),4,16),rScale=clamp(48/Math.max(A1+A2,1),2,12);let p1=[],p2=[],pr=[];for(let i=0;i<=180;i++){const x=i/180*20,px=70+i/180*680;const w1=A1*Math.sin(2*Math.PI*(x/(v/f1)-f1*t));const w2=A2*Math.sin(2*Math.PI*(x/(v/f2)+f2*t));p1.push(`${px},${clamp(150-w1*aScale,70,205)}`);p2.push(`${px},${clamp(250-w2*aScale,205,305)}`);pr.push(`${px},${clamp(330-(w1+w2)*rScale,270,375)}`);}return svgWrap(`<line x1="55" y1="150" x2="770" y2="150" class="sceneGrid"/><line x1="55" y1="250" x2="770" y2="250" class="sceneGrid"/><line x1="55" y1="330" x2="770" y2="330" class="sceneGrid"/><polyline points="${p1.join(' ')}" class="sceneTrail"/><polyline points="${p2.join(' ')}" class="ray2"/><polyline points="${pr.join(' ')}" class="resistor"/><text x="60" y="125" class="sceneLabel">wave 1</text><text x="60" y="225" class="sceneLabel">wave 2</text><text x="60" y="305" class="sceneLabel">result</text>${caption('波動疊加','波形會依照目前時間移動，振幅過大時會自動縮放，避免超出動畫區。')}`);}
function lensSvg(result,s,idx){const do_=Math.max(Number(result.params.objectDistance),.001),di=Number(result.metrics.imageDistance_cm),ho=Number(result.params.objectHeight),hi=Number(result.metrics.imageHeight_cm);const span=Math.max(do_,Math.abs(di)||1,30);const scale=clamp(260/span,.8,3);const ox=clamp(410-do_*scale,70,365),ix=Number.isFinite(di)?clamp(410+di*scale,455,750):750;const topO=clamp(215-ho*6,85,345),topI=Number.isFinite(hi)?clamp(215-hi*6,85,345):120;return svgWrap(`<line x1="50" y1="215" x2="770" y2="215" class="sceneAxis"/><line x1="410" y1="65" x2="410" y2="360" class="lensLine"/><path d="M410 65 Q445 215 410 360 Q375 215 410 65" fill="rgba(37,99,235,.12)" stroke="#2563eb" stroke-width="3"/><line x1="${ox}" y1="215" x2="${ox}" y2="${topO}" class="vectorV"/><line x1="${ix}" y1="215" x2="${ix}" y2="${topI}" class="vectorA"/><path d="M${ox} ${topO} L410 ${topO} L${ix} ${topI}" class="ray"/><path d="M${ox} ${topO} L410 215 L${ix} ${topI}" class="ray2"/><text x="${ox-22}" y="${clamp(topO-12,72,350)}" class="sceneLabel">物</text><text x="${ix-22}" y="${clamp(topI-12,72,350)}" class="sceneLabel">像</text>${caption('薄透鏡成像','物體、透鏡、像與主要光線會自動縮放到可視範圍內。')}`);}
function refractionSvg(result,s,idx){const n1=Number(result.params.n1),n2=Number(result.params.n2),theta=rad(Number(result.params.angle));const ratio=n1*Math.sin(theta)/n2;const tir=ratio>1;const theta2=tir?theta:Math.asin(ratio);const cx=410,cy=215;const len=180;const ix=cx-len*Math.sin(theta),iy=cy-len*Math.cos(theta);const rx=tir?cx+len*Math.sin(theta):cx+len*Math.sin(theta2);const ry=tir?cy-len*Math.cos(theta):cy+len*Math.cos(theta2);return svgWrap(`<rect x="45" y="45" width="730" height="170" fill="rgba(56,189,248,.08)"/><rect x="45" y="215" width="730" height="170" fill="rgba(249,115,22,.08)"/><line x1="45" y1="215" x2="775" y2="215" class="sceneAxis"/><line x1="410" y1="65" x2="410" y2="365" stroke="#94a3b8" stroke-width="3" stroke-dasharray="8 8"/><path d="M${ix} ${iy} L${cx} ${cy}" class="ray"/><path d="M${cx} ${cy} L${rx} ${ry}" class="${tir?'ray2':'ray'}"/><text x="70" y="95" class="sceneLabel">n₁=${n1}</text><text x="70" y="345" class="sceneLabel">n₂=${n2}</text>${caption('光的折射','介面上下方代表不同介質；若角度達條件，會顯示全反射。')}`);}
function ohmSvg(result,s,idx){const mode=result.params.mode||'series';return mode==='parallel'?parallelCircuitSvg(result,idx):seriesCircuitSvg(result,idx);}
function currentDotsOnPath(points,count,offset){let dots='';for(let i=0;i<count;i++){const q=(i/count+offset)%1;const p=samplePolyline(points,q);dots+=`<circle cx="${p[0]}" cy="${p[1]}" r="7" class="currentDot"/>`;}return dots;}
function samplePolyline(points,q){const seg=[];let total=0;for(let i=0;i<points.length-1;i++){const a=points[i],b=points[i+1],l=hypot(b[0]-a[0],b[1]-a[1]);seg.push([a,b,l]);total+=l;}let d=q*total;for(const [a,b,l] of seg){if(d<=l){const t=d/(l||1);return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];}d-=l;}return points.at(-1);}
function seriesCircuitSvg(result,idx){const I=Math.abs(Number(result.metrics.totalCurrent_A)||0);const speed=(idx/80)*(1+Math.min(I*3,4));const pts=[[145,230],[145,115],[315,115],[455,115],[635,115],[635,310],[145,310],[145,230]];const dots=currentDotsOnPath(pts,10,speed%1);return svgWrap(`<path d="M145 230 V115 H300" class="circuitWire"/><path d="M300 115 l16 -25 l16 50 l16 -50 l16 50 l16 -50 l16 50 l16 -25 H450" class="resistor"/><path d="M450 115 H635 V310 H145 V255" class="circuitWire"/><line x1="125" y1="210" x2="165" y2="210" class="batteryLine"/><line x1="135" y1="250" x2="155" y2="250" class="batteryLine"/><text x="317" y="75" class="sceneLabel">R1</text><path d="M390 310 l16 -25 l16 50 l16 -50 l16 50 l16 -50 l16 50 l16 -25" class="resistor"/><text x="430" y="375" class="sceneLabel">R2</text><circle cx="635" cy="210" r="34" fill="#eef6ff" stroke="#2563eb" stroke-width="5"/><text x="623" y="218" fill="#2563eb" font-size="24" font-weight="900">A</text>${dots}${caption('串聯電路','R1 與 R2 接在同一條路徑上，總電流相同，等效電阻為 R1 + R2。')}`);}
function parallelCircuitSvg(result,idx){const I=Math.abs(Number(result.metrics.totalCurrent_A)||0);const speed=(idx/70)*(1+Math.min(I*3,4));const main=[[145,230],[145,115],[250,115],[250,310],[145,310],[145,230]];const top=[[250,115],[330,115],[470,115],[610,115],[610,230]];const bottom=[[250,310],[330,310],[470,310],[610,310],[610,230]];const returnP=[[610,230],[610,115],[635,115],[635,310],[610,310],[610,230]];const dots=currentDotsOnPath(main,5,speed%1)+currentDotsOnPath(top,5,(speed+.2)%1)+currentDotsOnPath(bottom,5,(speed+.55)%1)+currentDotsOnPath(returnP,3,(speed+.1)%1);return svgWrap(`<path d="M145 230 V115 H250 V310 H145 V255" class="circuitWire"/><line x1="125" y1="210" x2="165" y2="210" class="batteryLine"/><line x1="135" y1="250" x2="155" y2="250" class="batteryLine"/><path d="M250 115 H315" class="circuitWire"/><path d="M315 115 l16 -25 l16 50 l16 -50 l16 50 l16 -50 l16 50 l16 -25 H475" class="resistor"/><path d="M475 115 H610 V230" class="circuitWire"/><path d="M250 310 H315" class="circuitWire"/><path d="M315 310 l16 -25 l16 50 l16 -50 l16 50 l16 -50 l16 50 l16 -25 H475" class="resistor"/><path d="M475 310 H610 V230" class="circuitWire"/><path d="M610 230 H650" class="circuitWire"/><circle cx="650" cy="230" r="34" fill="#eef6ff" stroke="#2563eb" stroke-width="5"/><text x="638" y="238" fill="#2563eb" font-size="24" font-weight="900">A</text><text x="350" y="75" class="sceneLabel">R1 branch</text><text x="350" y="370" class="sceneLabel">R2 branch</text>${dots}${caption('並聯電路','電流在節點分成兩條支路，R1 與 R2 的電壓相同，等效電阻較小。')}`);}
function buoyancySvg(result,s,idx){const frac=Number(result.metrics.equilibriumSubmergedFraction)||.8;const bob=8*Math.sin(idx/18);const y=125+clamp(frac,0,1)*90+bob;return svgWrap(`<rect x="190" y="125" width="360" height="205" rx="18" class="water"/><path d="M190 128 C240 115 300 140 360 126 C430 110 490 140 550 126" fill="none" stroke="#0ea5e9" stroke-width="5"/><rect x="335" y="${y}" width="96" height="96" rx="18" class="massBlock"/><line x1="470" y1="250" x2="470" y2="180" class="vectorV"/><line x1="505" y1="180" x2="505" y2="265" class="vectorA"/><text x="485" y="198" class="sceneLabel">F_b</text><text x="520" y="260" class="sceneLabel">W</text>${caption('浮力實驗','方塊會在液面附近浮動，向上浮力與向下重量共同決定浮沉。')}`);}
function gasSvg(result,s,idx){let dots='';for(let i=0;i<30;i++){const x=210+((i*47+idx*7)%320),y=125+((i*67+idx*11)%165);dots+=`<circle cx="${x}" cy="${y}" r="5" class="ballGreen"/>`;}const piston=92+15*Math.sin(idx/25);return svgWrap(`<rect x="190" y="90" width="360" height="220" rx="18" fill="rgba(37,99,235,.06)" stroke="#2563eb" stroke-width="5"/><rect x="190" y="${piston}" width="360" height="28" rx="6" class="massBlock"/><line x1="370" y1="60" x2="370" y2="${piston}" class="circuitWire"/>${dots}<line x1="575" y1="120" x2="575" y2="280" class="sceneAxis"/><text x="592" y="206" class="sceneLabel">P</text>${caption('理想氣體','氣體粒子在容器內運動，活塞示意壓力與體積關係。')}`);}

function renderCharts(result){const area=$('chartsArea');if(!result){area.className='chartsArea emptyState';area.textContent='開始模擬後會顯示圖表。';return;}area.className='chartsArea';const charts=chartSpecs(result);area.innerHTML=charts.map(spec=>`<div class="chartBox"><h4>${spec.title}</h4>${chartSvg(spec.x,spec.series)}</div>`).join('');}
function chartSpecs(result){const s=result.series,type=result.experiment_type;
  if(type==='projectile')return[{title:'軌跡圖',x:s.x,series:[{y:s.height,label:'height'}]},{title:'速度-時間',x:s.time,series:[{y:s.velocity,label:'velocity'}]},{title:'能量-時間',x:s.time,series:[{y:s.kinetic,label:'K'},{y:s.potential,label:'U'},{y:s.totalEnergy,label:'E'}]}];
  if(type==='pendulum')return[{title:'角度-時間',x:s.time,series:[{y:s.angle,label:'angle'}]},{title:'能量-時間',x:s.time,series:[{y:s.kinetic,label:'K'},{y:s.potential,label:'U'},{y:s.totalEnergy,label:'E'}]}];
  if(type==='collision')return[{title:'位置-時間',x:s.time,series:[{y:s.x1,label:'x1'},{y:s.x2,label:'x2'}]},{title:'動量-時間',x:s.time,series:[{y:s.momentum,label:'momentum'}]},{title:'動能-時間',x:s.time,series:[{y:s.kinetic,label:'kinetic'}]}];
  if(type==='spring')return[{title:'位移-時間',x:s.time,series:[{y:s.x,label:'x'}]},{title:'速度-時間',x:s.time,series:[{y:s.velocity,label:'v'}]},{title:'能量-時間',x:s.time,series:[{y:s.kinetic,label:'K'},{y:s.potential,label:'U'},{y:s.totalEnergy,label:'E'}]}];
  if(type==='circular_motion')return[{title:'圓周軌跡',x:s.x,series:[{y:s.y,label:'y'}]},{title:'向心加速度 / 力',x:s.time,series:[{y:s.centripetalAcceleration,label:'a_c'},{y:s.centripetalForce,label:'F_c'}]}];
  if(type==='inclined_plane')return[{title:'位移-時間',x:s.time,series:[{y:s.distance,label:'distance'}]},{title:'速度-時間',x:s.time,series:[{y:s.velocity,label:'velocity'}]}];
  if(type==='wave')return[{title:'波形疊加',x:s.x,series:[{y:s.wave1,label:'wave1'},{y:s.wave2,label:'wave2'},{y:s.resultant,label:'resultant'}]}];
  if(type==='lens')return[{title:'物體與成像位置',x:s.x,series:[{y:s.height,label:'height'}]}];
  if(type==='refraction')return[{title:'入射角-折射角',x:s.incident,series:[{y:s.refracted,label:'refracted'},{y:s.critical,label:'critical'}]}];
  if(type==='ohm')return[{title:'I-V 曲線',x:s.voltage,series:[{y:s.current,label:'total I'}]},{title:'功率曲線',x:s.voltage,series:[{y:s.power,label:'power'}]},{title:'支路電流',x:s.voltage,series:[{y:s.r1Current,label:'R1 I'},{y:s.r2Current,label:'R2 I'}]}];
  if(type==='buoyancy')return[{title:'浮力與浸沒比例',x:s.submergedFraction,series:[{y:s.buoyantForce,label:'F_b'},{y:s.weight,label:'W'}]}];
  if(type==='gas_law')return[{title:'P-V 曲線',x:s.volume,series:[{y:s.pressure,label:'pressure'}]}];
  return[{title:'高度-時間',x:s.time,series:[{y:s.height,label:'height'}]},{title:'速度-時間',x:s.time,series:[{y:s.velocity,label:'velocity'}]},{title:'加速度-時間',x:s.time,series:[{y:s.acceleration,label:'acceleration'}]},{title:'能量-時間',x:s.time,series:[{y:s.kinetic,label:'K'},{y:s.potential,label:'U'},{y:s.totalEnergy,label:'E'}]}];
}
function chartSvg(xArr=[],lines=[]){const width=560,height=250,pad=38;const clean=lines.filter(line=>Array.isArray(line.y)&&line.y.length);if(!xArr?.length||!clean.length)return'<div class="emptyState">此實驗沒有可繪製資料。</div>';const pairs=[];clean.forEach(line=>line.y.forEach((y,i)=>{const x=xArr[Math.min(i,xArr.length-1)];if(Number.isFinite(Number(x))&&Number.isFinite(Number(y)))pairs.push([Number(x),Number(y)]);}));if(!pairs.length)return'<div class="emptyState">此圖表包含無法繪製的資料。</div>';const xs=pairs.map(p=>p[0]),ys=pairs.map(p=>p[1]);const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);const sx=x=>pad+((x-minX)/(maxX-minX||1))*(width-pad*1.5);const sy=y=>height-pad-((y-minY)/(maxY-minY||1))*(height-pad*1.6);const classes=['chartLine1','chartLine2','chartLine3'];const paths=clean.map((line,idx)=>{const pts=line.y.map((y,i)=>[Number(xArr[Math.min(i,xArr.length-1)]),Number(y)]).filter(([x,y])=>Number.isFinite(x)&&Number.isFinite(y)).map(([x,y])=>`${sx(x)},${sy(y)}`).join(' ');return pts?`<polyline points="${pts}" class="${classes[idx%classes.length]}"/>`:'';}).join('');const legend=clean.map((line,idx)=>`<text x="${pad+idx*105}" y="20" class="chartLabel">${line.label}</text>`).join('');return `<svg class="chartSvg" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg"><line x1="${pad}" y1="${height-pad}" x2="${width-pad/2}" y2="${height-pad}" class="chartAxis"/><line x1="${pad}" y1="${height-pad}" x2="${pad}" y2="${pad/2}" class="chartAxis"/><line x1="${pad}" y1="${height/2}" x2="${width-pad/2}" y2="${height/2}" class="chartGrid"/>${paths}${legend}<text x="${pad}" y="${height-8}" class="chartLabel">${round(minX,2)}</text><text x="${width-pad*1.3}" y="${height-8}" class="chartLabel">${round(maxX,2)}</text><text x="6" y="${sy(maxY)+5}" class="chartLabel">${round(maxY,2)}</text><text x="6" y="${sy(minY)+5}" class="chartLabel">${round(minY,2)}</text></svg>`;}

function downloadBlob(filename,type,content){const blob=new Blob([content],{type});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);}
function downloadCsv(result){const keys=Object.keys(result.series);const length=Math.max(...keys.map(k=>result.series[k]?.length||0));const rows=[keys.join(',')];for(let i=0;i<length;i++)rows.push(keys.map(k=>result.series[k]?.[i]??'').join(','));downloadBlob(`${result.experiment_type}_data.csv`,'text/csv;charset=utf-8',rows.join('\n'));}
function downloadJson(result){downloadBlob(`${result.experiment_type}_result.json`,'application/json;charset=utf-8',JSON.stringify(result,null,2));}
async function downloadReport(result){
  const exp=getExperiment(result.experiment_type);
  const payload={
    title:exp.title,
    description:exp.description,
    params:result.params,
    metrics:result.metrics,
    summary:result.summary
  };

  // 優先呼叫 Python FastAPI 後端產生 HTML 報告。
  // 若後端暫時無法連線，會自動改用瀏覽器端備援報告，避免使用者無法下載。
  try{
    const response=await fetch('/api/report',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify(payload)
    });
    if(response.ok){
      const html=await response.text();
      downloadBlob(`${sanitizeFilename(exp.title)}_report.html`,'text/html;charset=utf-8',html);
      return;
    }
  }catch(error){
    console.warn('Python report API unavailable, using browser fallback.',error);
  }

  const metrics=Object.entries(result.metrics).map(([k,v])=>`<tr><th>${k}</th><td>${v}</td></tr>`).join('');
  const paramRows=Object.entries(result.params).map(([k,v])=>`<tr><th>${k}</th><td>${v}</td></tr>`).join('');
  const html=`<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><title>${exp.title} 報告</title><style>body{font-family:system-ui;margin:40px;line-height:1.7;color:#0f172a}h1{color:#2563eb}table{border-collapse:collapse;width:100%;margin:16px 0}th,td{border:1px solid #cbd5e1;padding:10px;text-align:left}th{background:#f1f5f9}.box{background:#fff7ed;border:1px solid #fed7aa;padding:14px;border-radius:12px}</style><h1>${exp.title}</h1><p>${exp.description}</p><h2>參數</h2><table>${paramRows}</table><h2>結果</h2><table>${metrics}</table><h2>摘要</h2><div class="box">${result.summary}</div><p>產生時間：${new Date().toLocaleString()}</p></html>`;
  downloadBlob(`${sanitizeFilename(exp.title)}_report.html`,'text/html;charset=utf-8',html);
}


document.addEventListener('DOMContentLoaded',init);
