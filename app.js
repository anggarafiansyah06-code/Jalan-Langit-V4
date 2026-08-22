const heroes=[
{name:"Azure",role:"Ki",emoji:"🧙‍♂️",stars:5,power:1850,atk:310,hp:100,ult:"Pedang Langit"},
{name:"Luna",role:"Support",emoji:"🧝‍♀️",stars:5,power:1720,atk:240,hp:95,ult:"Bulan Suci"},
{name:"Raka",role:"Tank",emoji:"🛡️",stars:4,power:1600,atk:190,hp:130,ult:"Benteng Gunung"},
{name:"Mira",role:"Mage",emoji:"🧚‍♀️",stars:4,power:1540,atk:280,hp:90,ult:"Hujan Bintang"},
{name:"Vero",role:"Assassin",emoji:"🥷",stars:4,power:1490,atk:350,hp:82,ult:"Bayangan Kilat"}];
let jade=1280,auto=true,speed=1,timer=null,enemyMax=100,enemyHp=100,round=0;
const $=x=>document.getElementById(x);
function show(id){document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));$(id).classList.add('active');document.querySelectorAll('nav .nav').forEach(n=>n.classList.toggle('active',n.dataset.target===id));if(id==='battle')startBattle()}
function toast(t){$('toast').textContent=t;$('toast').classList.add('show');setTimeout(()=>$('toast').classList.remove('show'),1800)}
function renderTeam(){
 $('team').innerHTML=heroes.map(h=>`<div class="hero-card"><div class="portrait">${h.emoji}</div><b>${h.name}</b><div class="stars">${'★'.repeat(h.stars)}</div><div class="power">${h.power} CP</div></div>`).join('');
 $('allHeroes').innerHTML=heroes.map(h=>`<div class="hero-row"><div class="portrait">${h.emoji}</div><div class="details"><b>${h.name}</b><div class="stars">${'★'.repeat(h.stars)}</div><small>${h.role} · ${h.ult}</small></div><span class="tag">${h.power} CP</span></div>`).join('');
}
function battleUnits(){
 const ally=$('allyBattle'),enemy=$('enemyBattle');
 ally.innerHTML=heroes.map((h,i)=>`<div class="unit" id="a${i}"><div class="mini">${h.emoji}</div><div class="uinfo"><b>${h.name}</b><div class="bar"><i></i></div></div></div>`).join('');
 enemy.innerHTML=['🔥','🐺','👹'].map((e,i)=>`<div class="unit" id="e${i}"><div class="mini">${e}</div><div class="uinfo"><b>${['Rubah Api','Serigala Kabut','Raja Iblis'][i]}</b><div class="bar"><i style="width:100%"></i></div></div></div>`).join('');
}
function log(t){let d=document.createElement('div');d.className='logline';d.textContent=t;$('battleLog').prepend(d)}
function fx(text='💥',ult=false){
 let d=document.createElement('div');d.className='hitfx';d.textContent=text;d.style.left=(40+Math.random()*20)+'%';d.style.top=(30+Math.random()*35)+'%';$('battleFx').appendChild(d);setTimeout(()=>d.remove(),650);
 if(ult){let f=document.createElement('div');f.className='screenflash';$('battleFx').appendChild(f);setTimeout(()=>f.remove(),400)}
}
function ultimate(h){
 $('ultText').textContent=`✨ ${h.ult} ✨`;$('ultText').className='ultimate';fx('🌟',true);setTimeout(()=>$('ultText').className='',900);log(`🌟 ${h.name} mengeluarkan ULTIMATE: ${h.ult}!`);
}
function tick(){
 if(!$('battle').classList.contains('active'))return;
 round++;
 let i=(round-1)%heroes.length,h=heroes[i];
 $('a'+i).classList.add('active');setTimeout(()=>$('a'+i).classList.remove('active'),650);
 let dmg=Math.floor(h.atk/8)+Math.floor(Math.random()*20);enemyHp=Math.max(0,enemyHp-dmg);
 const enemyIndex=round%3;let unit=$('e'+enemyIndex);unit.querySelector('.bar i').style.width=enemyHp+'%';
 if(round%5===0){ultimate(h);dmg+=35;enemyHp=Math.max(0,enemyHp-dmg);unit.querySelector('.bar i').style.width=enemyHp+'%'}
 else fx('⚔️');
 $('stageHp').textContent=`Musuh ${enemyHp}%`;log(`⚔️ ${h.name} menyerang -${dmg} HP`);
 if(enemyHp<=0){log('🏆 Stage selesai! +80 Batu Roh.');jade+=80;$('jade').textContent=jade;enemyHp=100;round=0;setTimeout(()=>{battleUnits();$('stageHp').textContent='Musuh 100%';},1200)}
}
function startBattle(){clearInterval(timer);battleUnits();timer=setInterval(tick,Math.max(500,1200/speed));if($('battleLog').children.length===0)log('🌲 Tim memasuki Hutan Kabut. AUTO battle aktif.')}
function toggleAuto(){auto=!auto;$('autoBtn').textContent=auto?'AUTO ✓':'AUTO';if(auto)startBattle();else clearInterval(timer)}
function setSpeed(s){speed=s;startBattle();toast(`Kecepatan battle ${s}x`)}
function summon(n){
 let cost=n===10?900:100;if(jade<cost){toast('Giok tidak cukup');return}jade-=cost;$('jade').textContent=jade;
 let arr=[];for(let i=0;i<n;i++){let pool=heroes[Math.floor(Math.random()*heroes.length)];let bonus=Math.random()<.15;arr.push({...pool,stars:bonus?5:pool.stars})}
 $('summonResult').innerHTML=arr.map(h=>`<div class="result"><div class="rportrait">${h.emoji}</div><b>${h.name}</b><div class="stars">${'★'.repeat(h.stars)}</div><small>${h.role}</small></div>`).join('');
 toast(`🎴 Mendapat ${n} pahlawan!`);fx('✨',true)
}
renderTeam();battleUnits();$('jade').textContent=jade;
