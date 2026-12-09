(function(){
  const $=s=>document.querySelector(s);
  const sb=window.supabase.createClient('https://kkigybjlqkebbcwziqae.supabase.co','sb_publishable_WAt4lMh8TB8kU1tTePtjLg_LMV0SvIM',{auth:{persistSession:true,autoRefreshToken:true}});
  let reg=false;
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const show=(id,on)=>{$(id).hidden=!on};

  // Echte data: het kerstpakket-extra loopt tot en met 6 januari, de doorstroomtoets begint op 25 januari.
  const dagen=(y,m,d)=>{const t=new Date(y,m-1,d,23,59,59),n=new Date();return Math.max(0,Math.ceil((t-n)/864e5))};
  $('#dKerst').textContent=dagen(2027,1,6);
  $('#dToets').textContent=dagen(2027,1,25);
  if(dagen(2027,1,6)===0)$('#dKerst').closest('.chip').hidden=true;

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
        if(!data.session){$('#kxIn').innerHTML='<div class="kxbox"><b style="font:800 24px \'Baloo 2\',Nunito,sans-serif">Check je mail</b><p>We stuurden een bevestigingsmail naar <b>'+esc(m)+'</b>. Klik op de link in die mail. Daarna kom je hier terug en staan de pakketten klaar.</p></div>';return}
        try{window.TKStat&&TKStat.event('gratis_account')}catch(x){}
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
    if(e.target.checked){const {error}=await sb.from('sprong_marketing_consent').upsert({account_id:user.id,source:'gratis'});if(error)e.target.checked=false}
    else await sb.from('sprong_marketing_consent').delete().eq('account_id',user.id);
  };
  async function init(){
    const {data:{session}}=await sb.auth.getSession();
    if(!session){show('#kxIn',true);show('#kxOut',false);mode();return}
    show('#kxIn',false);show('#kxOut',true);$('#kxWho').textContent='Ingelogd als '+session.user.email;
    const {data}=await sb.from('sprong_gratis').select('id,titel,omschrijving,vak,kleur,pad').order('volgorde');
    // de pdf's staan in een afgeschermde bucket; bij klikken maken we een tijdelijke downloadlink (alleen voor ingelogde ouders)
    $('#gList').onclick=async e=>{const a=e.target.closest('a[data-pk]');if(!a)return;e.preventDefault();
      const {data:s,error}=await sb.storage.from('pakketten').createSignedUrl(a.dataset.pk,300,{download:true});
      if(error||!s){const d=a.querySelector('.wbd');if(d)d.textContent='Lukt niet, log opnieuw in';return}
      try{window.TKStat&&TKStat.event('dl:pakket/'+a.dataset.pk)}catch(x){}
      location.href=s.signedUrl};
    $('#gList').innerHTML=(data||[]).map(r=>`<a class="wb" href="#" data-pk="${esc(String(r.pad||'').split('/').pop())}" data-track="Gratis ${esc(r.titel)}"><span class="wbi" style="background:${esc(r.kleur)}">${esc(r.vak)}</span><b>${esc(r.titel)}</b><small>${esc(r.omschrijving)}</small><span class="wbd">Download</span></a>`).join('')+'<a class="wb" href="../kerstpakket/extra/" data-track="Gratis Kerstpakket extra"><span class="wbi" style="background:#E5547A">Kerst</span><b>Kerstpakket extra</b><small>Kerstkalender met 24 opdrachten en 5 kerstmandala\'s. Tot en met 6 januari.</small><span class="wbd">Open</span></a>';
    const {data:c}=await sb.from('sprong_marketing_consent').select('account_id').maybeSingle();$('#kxC').checked=!!c;
  }
  init();
})();
