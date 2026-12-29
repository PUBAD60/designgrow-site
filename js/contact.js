// Contact form: country code select (native, type-ahead search), US formatting as typed, per-country length check,
// optional phone, two optional consents (service + marketing), payload incl. phone_country + phone_e164. No library.
(() => {
  const f = document.querySelector('[data-optin]'); if (!f) return;
  // ISO|Name|dial  (dial without +). NANP countries share +1.
  const RAW = 'US|United States|1;CA|Canada|1;GB|United Kingdom|44;AU|Australia|61;NZ|New Zealand|64;IE|Ireland|353;IN|India|91;PK|Pakistan|92;BD|Bangladesh|880;LK|Sri Lanka|94;NP|Nepal|977;AE|United Arab Emirates|971;SA|Saudi Arabia|966;QA|Qatar|974;KW|Kuwait|965;BH|Bahrain|973;OM|Oman|968;JO|Jordan|962;LB|Lebanon|961;IL|Israel|972;TR|Turkey|90;EG|Egypt|20;MA|Morocco|212;DZ|Algeria|213;TN|Tunisia|216;NG|Nigeria|234;GH|Ghana|233;KE|Kenya|254;UG|Uganda|256;TZ|Tanzania|255;ET|Ethiopia|251;ZA|South Africa|27;ZW|Zimbabwe|263;ZM|Zambia|260;CM|Cameroon|237;CI|Côte d’Ivoire|225;SN|Senegal|221;DE|Germany|49;FR|France|33;ES|Spain|34;PT|Portugal|351;IT|Italy|39;NL|Netherlands|31;BE|Belgium|32;LU|Luxembourg|352;CH|Switzerland|41;AT|Austria|43;DK|Denmark|45;SE|Sweden|46;NO|Norway|47;FI|Finland|358;IS|Iceland|354;PL|Poland|48;CZ|Czechia|420;SK|Slovakia|421;HU|Hungary|36;RO|Romania|40;BG|Bulgaria|359;GR|Greece|30;CY|Cyprus|357;MT|Malta|356;HR|Croatia|385;SI|Slovenia|386;RS|Serbia|381;BA|Bosnia and Herzegovina|387;AL|Albania|355;MK|North Macedonia|389;ME|Montenegro|382;XK|Kosovo|383;UA|Ukraine|380;MD|Moldova|373;LT|Lithuania|370;LV|Latvia|371;EE|Estonia|372;GE|Georgia|995;AM|Armenia|374;AZ|Azerbaijan|994;KZ|Kazakhstan|7;UZ|Uzbekistan|998;RU|Russia|7;CN|China|86;HK|Hong Kong|852;TW|Taiwan|886;JP|Japan|81;KR|South Korea|82;SG|Singapore|65;MY|Malaysia|60;TH|Thailand|66;VN|Vietnam|84;PH|Philippines|63;ID|Indonesia|62;MX|Mexico|52;GT|Guatemala|502;SV|El Salvador|503;HN|Honduras|504;NI|Nicaragua|505;CR|Costa Rica|506;PA|Panama|507;CO|Colombia|57;VE|Venezuela|58;EC|Ecuador|593;PE|Peru|51;BO|Bolivia|591;CL|Chile|56;AR|Argentina|54;UY|Uruguay|598;PY|Paraguay|595;BR|Brazil|55;PR|Puerto Rico|1;DO|Dominican Republic|1;JM|Jamaica|1;TT|Trinidad and Tobago|1;BS|Bahamas|1;BB|Barbados|1;CU|Cuba|53;HT|Haiti|509';
  const C = RAW.split(';').map(r => { const [iso, name, dial] = r.split('|'); return { iso, name, dial }; });
  const sel = f.querySelector('[data-cc]'), view = f.querySelector('[data-cc-view]'), tel = f.phone, err = f.querySelector('#phone-err');
  const st = f.querySelector('[data-form-status]'), btn = f.querySelector('button[type=submit]');
  // US first, then A-Z
  const sorted = [C[0], ...C.slice(1).sort((a, b) => a.name.localeCompare(b.name))];
  sel.innerHTML = ''; sorted.forEach(c => sel.add(new Option(`${c.name} (+${c.dial})`, c.iso)));
  const cur = () => C.find(c => c.iso === sel.value) || C[0];
  const nanp = () => cur().dial === '1';
  const syncView = () => { view.textContent = `${cur().iso} +${cur().dial}`; tel.placeholder = nanp() ? '(555) 555-0123' : 'Phone number'; };
  sel.addEventListener('change', () => { syncView(); fmt(); check(false); });
  syncView();
  // (555) 555-0123 as typed for +1; only rewrite when the caret is at the end, so edits mid-number are not disturbed
  function fmt() {
    if (!nanp() || tel.selectionStart !== tel.value.length) return;
    let d = tel.value.replace(/\D/g, ''); if (d.length === 11 && d[0] === '1') d = d.slice(1); d = d.slice(0, 10);
    tel.value = d.length > 6 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : d.length > 3 ? `(${d.slice(0, 3)}) ${d.slice(3)}` : d;
  }
  tel.addEventListener('input', e => { if (e.inputType && e.inputType.startsWith('delete')) return; fmt(); });
  function e164() {
    let d = tel.value.replace(/\D/g, ''); const c = cur();
    if (tel.value.trim().startsWith('+')) return '+' + d;            // typed with its own code
    if (c.dial === '1' && d.length === 11 && d[0] === '1') d = d.slice(1);
    if (c.dial !== '1') d = d.replace(/^0+/, '');                     // drop the trunk 0
    return '+' + c.dial + d;
  }
  function valid() {
    const n = e164().replace(/\D/g, ''), c = cur(), nat = n.length - c.dial.length;
    if (n.length > 15) return false;                                  // E.164 max
    return c.dial === '1' ? nat === 10 : nat >= 6 && nat <= 12;
  }
  function check(show) {
    const need = f.sms.checked || f.marketing.checked;
    const ok = tel.value.trim() ? valid() : !need;
    const box = tel.closest('.fld');   // hint and error share one slot, so showing/clearing never moves the layout
    if (ok || !show) { tel.removeAttribute('aria-invalid'); box.classList.remove('is-bad'); err.textContent = ''; return ok; }
    tel.setAttribute('aria-invalid', 'true'); box.classList.add('is-bad');
    err.textContent = !tel.value.trim() ? 'Add your mobile number to get texts, or untick the box.' : nanp() ? 'Please enter a 10-digit number, like (555) 555-0123.' : 'Please check the number for ' + cur().name + '.';
    return false;
  }
  [f.sms, f.marketing].forEach(c => c.addEventListener('change', () => { if (tel.closest('.fld').classList.contains('is-bad')) check(true); }));
  tel.addEventListener('blur', () => { if (tel.value.trim()) check(true); });
  tel.addEventListener('input', () => { if (tel.closest('.fld').classList.contains('is-bad') && valid()) { check(true); st.textContent = ''; } });
  f.addEventListener('submit', async e => {
    e.preventDefault();
    if (!f.name.value.trim() || !f.business.value.trim() || !f.email.value || !f.email.validity.valid) { st.textContent = 'Please add your name, business name and a valid email.'; (!f.name.value.trim() ? f.name : !f.email.value || !f.email.validity.valid ? f.email : f.business).focus(); return; }
    if (!check(true)) { st.textContent = err.textContent; tel.focus(); return; }
    btn.disabled = true; st.textContent = 'Sending...';
    const ct = f.sms.checked ? f.sms.closest('.chk1').textContent.trim() : '';
    const mct = f.marketing.checked ? f.marketing.closest('.chk1').textContent.trim() : '';
    try {
      const r = await fetch('https://dg-optin.builtforsaas-cora.workers.dev/optin', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: f.name.value, email: f.email.value, business: f.business.value, phone: tel.value, phone_country: sel.value, phone_e164: tel.value.trim() ? e164() : '', trade: f.trade.value, message: f.message.value, addons: f.addons ? f.addons.value : '', website: f.website.value, sms: f.sms.checked, consent_text: ct, marketing: f.marketing.checked, marketing_consent_text: mct, page: location.href }) });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error || 'failed');
      f.reset(); syncView(); st.textContent = 'Thanks. We will reply within one business day. '; const c = document.createElement('a'); c.href = 'https://cal.com/sam-bfs/website-preview'; c.target = '_blank'; c.rel = 'noopener'; c.textContent = 'Or book a 15-minute call now'; st.append(c);
    } catch (err2) { st.textContent = 'Something went wrong. Please email hello@designgrow.co.'; }
    btn.disabled = false;
  });
})();
