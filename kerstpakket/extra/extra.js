(function(){
  const $=s=>document.querySelector(s);
  const sb=window.supabase.createClient('https://kkigybjlqkebbcwziqae.supabase.co','sb_publishable_WAt4lMh8TB8kU1tTePtjLg_LMV0SvIM',{auth:{persistSession:true,autoRefreshToken:true}});
  let reg=false;
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const show=(id,on)=>{$(id).hidden=!on};
  function mode(){ $('#kxT').textContent=reg?'Gratis ouderaccount maken':'Inloggen met je ouderaccount'; $('#kxB').textContent=reg?'Account maken':'Inloggen'; $('#kxSw').textContent=reg?'Al een account? Inloggen':'Nog geen account? Maak er gratis een'; $('#kxP').autocomplete=reg?'new-password':'current-password'; $('#kxE').textContent='' }
  $('#kxSw').onclick=()=>{reg=!reg;mode()};
  $('#kxF').onsubmit=async e=>{
    e.preventDefault();const m=$('#kxM').value.trim(),p=$('#kxP').value,er=$('#kxE'),b=$('#kxB');er.textContent='';
    if(!/^\S+@\S+\.\S+$/.test(m)){er.textContent='Vul een geldig e-mailadres in.';return}
    if(p.length<8){er.textContent='Kies een wachtwoord van minstens 8 tekens.';return}
    b.disabled=true;
    try{
      if(reg){
        const {data,error}=await sb.auth.signUp({email:m,password:p,options:{data:{app:'sprong',role:'ouder'},emailRedirectTo:location.href.split('#')[0]}});
        if(error)throw error;
        if(!data.session){$('#kxIn').innerHTML='<div class="kxbox"><b style="font:800 24px \'Baloo 2\',Nunito,sans-serif">Check je mail</b><p>We stuurden een bevestigingsmail naar <b>'+esc(m)+'</b>. Klik op de link in die mail. Daarna kom je hier terug en zie je het kerstpakket.</p></div>';return}
      }else{
        const {error}=await sb.auth.signInWithPassword({email:m,password:p});if(error)throw error;
      }
      await init();
    }catch(x){er.textContent=/Invalid login|invalid_credentials/i.test(x.message||'')?'Dit e-mailadres of wachtwoord klopt niet.':/already|registered/i.test(x.message||'')?'Dit e-mailadres heeft al een account. Log in.':'Er ging iets mis. Probeer het opnieuw.'}
    b.disabled=false;
  };
  $('#kxLo').onclick=async()=>{await sb.auth.signOut();location.reload()};
  $('#kxC').onchange=async e=>{
    const {data:{user}}=await sb.auth.getUser();if(!user)return;
    if(e.target.checked){const {error}=await sb.from('sprong_marketing_consent').upsert({account_id:user.id,source:'kerstpakket-extra'});if(error)e.target.checked=false}
    else await sb.from('sprong_marketing_consent').delete().eq('account_id',user.id);
  };
  function printSvg(t,svg){const ps=$('#printSheet');ps.innerHTML='<h3>'+esc(t)+'</h3>'+svg;setTimeout(()=>window.print(),50)}
  async function init(){
    const {data:{session}}=await sb.auth.getSession();
    if(!session){show('#kxIn',true);show('#kxOut',false);mode();return}
    show('#kxIn',false);show('#kxOut',true);$('#kxWho').textContent='Ingelogd als '+session.user.email;
    const {data,error}=await sb.from('sprong_kerst_content').select('kind,nr,titel,body,antwoord,svg').order('nr');
    if(error||!data||!data.length){show('#kxOver',true);return}
    show('#kxMain',true);
    const dagen=data.filter(r=>r.kind==='dag'),kl=data.filter(r=>r.kind==='kleurplaat');
    const open=new Map(dagen.map(d=>[d.nr,d]));
    let h='';for(let i=1;i<=24;i++){const d=open.get(i);h+=d?`<button class="day" data-n="${i}" aria-expanded="false"><b>${i}</b><span>${esc(d.titel)}</span></button>`:`<div class="day lock" aria-label="Dag ${i}, nog dicht"><b>${i}</b><span>Gaat open op ${i} december</span></div>`}
    $('#kxCal').innerHTML=h;
    $('#kxCal').onclick=e=>{const b=e.target.closest('.day[data-n]');if(!b)return;const d=open.get(+b.dataset.n);document.querySelectorAll('.day[data-n]').forEach(x=>x.setAttribute('aria-expanded',x===b));const t=$('#kxDay');t.hidden=false;t.innerHTML=`<b>Dag ${d.nr}: ${esc(d.titel)}</b><br>${esc(d.body)}${d.antwoord?`<div class="ans"><details><summary>Antwoord voor ouders</summary>${esc(d.antwoord)}</details></div>`:''}`;t.scrollIntoView({block:'nearest',behavior:'smooth'})};
    $('#kxKl').innerHTML=kl.map(k=>`<div class="klc">${k.svg}<b>${esc(k.titel)}</b><button data-n="${k.nr}">Printen</button></div>`).join('');
    $('#kxKl').onclick=e=>{const b=e.target.closest('button[data-n]');if(!b)return;const k=kl.find(x=>x.nr===+b.dataset.n);printSvg(k.titel,k.svg)};
    const {data:c}=await sb.from('sprong_marketing_consent').select('account_id').maybeSingle();$('#kxC').checked=!!c;
  }
  init();
})();
