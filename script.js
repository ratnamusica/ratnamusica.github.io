'use strict';
// DA CONFIGURARE / TO CONFIGURE
const EMAIL = 'info@example.com';
const BOOKING_URL = 'https://www.smsreminder.co/';

let lang = 'it';
try { lang = localStorage.getItem('lang') || (navigator.language.startsWith('it') ? 'it' : 'en'); } catch (e) {}
const t = (it, en) => lang === 'it' ? it : en;
const $ = s => document.querySelector(s);
let chosen = '';

const pages = [['home','Home','Home'],['strumenti','Canto e strumenti','Voice and instruments'],['stili','Stili','Styles'],['terapia','Musico terapia','Music therapy'],['contatti','Contatti','Contact']];
const levels = [['Principiante','Beginner'],['Intermedio','Intermediate'],['Avanzato','Advanced']];
const theory = [
 ['Le sette note (swara), il Sa, cenni su Raga e Tala.','The seven notes (swaras), the Sa, introduction to Raga and Tala.'],
 ['I Thaat, struttura dei Raga, i principali cicli ritmici.','Thaats, Raga structure, the main rhythmic cycles.'],
 ['Analisi dei Raga, improvvisazione, stili esecutivi (gharana).','Raga analysis, improvisation, performance schools (gharanas).']];
const rhythm = [
 ['I bol, il concetto di Tala, Teental e Dadra.','Bols, the concept of Tala, Teental and Dadra.'],
 ['Laya (tempo), Jhaptal, Ektal, Theka e variazioni.','Laya (tempo), Jhaptal, Ektal, Theka and variations.'],
 ['Kayda, Rela, Tihai e tradizioni dei gharana.','Kayda, Rela, Tihai and gharana traditions.']];
// id, name, description, practice for each level
const instruments = [
 ['tampura','Tampura',['Il bordone che sostiene canto e intonazione.','The drone that supports singing and pitch.'],
  [['Postura, pizzico delle corde, ascolto del Sa.','Posture, plucking, listening to the Sa.'],['Accordatura Pa e Ma, flusso continuo.','Pa and Ma tunings, a continuous flow.'],['Accordatura fine degli armonici e accompagnamento del canto.','Fine tuning of overtones and vocal accompaniment.']]],
 ['harmonium','Harmonium',['Tastiera a mantice, compagna del canto.','A bellows keyboard, the singer’s companion.'],
  [['Uso del mantice e scale (sargam).','Bellows control and scales (sargam).'],['Alankar e accompagnamento di semplici canti.','Alankars and accompanying simple songs.'],['Accompagnamento di Raga, abbellimenti e improvvisazione.','Raga accompaniment, ornaments and improvisation.']]],
 ['sitar','Sitar',['Liuto a manico lungo con corde di risonanza.','A long-necked lute with sympathetic strings.'],
  [['Posizione, mizrab, colpi Da e Ra.','Posture, mizrab, Da and Ra strokes.'],['Meend (glissando), Alap e Gat.','Meend (string bending), Alap and Gat.'],['Jor, Jhala, Taan e sviluppo completo di un Raga.','Jor, Jhala, Taans and full Raga development.']]],
 ['sarod','Sarod',['Liuto senza tasti dal suono profondo.','A fretless lute with a deep voice.'],
  [['Uso del plettro (java) e delle unghie sulla tastiera.','Using the plectrum (java) and fingernails.'],['Glissando, Alap e composizioni.','Slides, Alap and compositions.'],['Jhala, Taan veloci e improvvisazione.','Jhala, fast Taans and improvisation.']]],
 ['bansuri','Bansuri',['Il flauto di bambù, legato a Krishna.','The bamboo flute associated with Krishna.'],
  [['Respiro, imboccatura, prime note.','Breathing, embouchure, first notes.'],['Mezzi fori, ottave, Alankar.','Half-holing, octaves, Alankars.'],['Gamak, Meend ed esecuzione di Raga.','Gamak, Meend and Raga performance.']]],
 ['tabla','Tabla',['La coppia di tamburi che guida il ritmo.','The pair of drums that leads the rhythm.'],
  [['Posizione delle mani e bol fondamentali.','Hand position and basic bols.'],['Theka, Tukda e accompagnamento.','Theka, Tukda and accompaniment.'],['Composizioni da solista e improvvisazione.','Solo compositions and improvisation.']]]];
const styles = [
 [['Musica classica indiana','Indian classical music'],['Fondata su Raga e Tala, comprende la tradizione Hindustani del nord e quella Karnatica del sud.','Built on Raga and Tala, it includes the northern Hindustani and southern Carnatic traditions.']],
 [['Prabhat Samgeet','Prabhat Samgeet'],['I 5018 canti composti da Prabhat Ranjan Sarkar tra il 1982 e il 1990: devozione, natura e speranza.','The 5,018 songs composed by Prabhat Ranjan Sarkar from 1982 to 1990: devotion, nature and hope.']],
 [['Rabindra Samgeet','Rabindra Sangeet'],['I canti del poeta Rabindranath Tagore, cuore della cultura bengalese.','The songs of the poet Rabindranath Tagore, at the heart of Bengali culture.']],
 [['Nazrulgeeti','Nazrul Geeti'],['Le canzoni di Kazi Nazrul Islam: passione, ribellione, amore e spiritualità.','The songs of Kazi Nazrul Islam: passion, rebellion, love and spirituality.']],
 [['Musica folk indiana','Indian folk music'],['Melodie regionali che accompagnano feste, stagioni, lavoro e vita quotidiana.','Regional melodies for festivals, seasons, work and daily life.']],
 [['Canti spirituali: Baul, Bhajan e Mantra','Spiritual songs: Baul, Bhajans and Mantras'],['I canti mistici dei Baul del Bengala, gli inni devozionali e la ripetizione meditativa dei mantra.','The mystic songs of the Bauls of Bengal, devotional hymns and meditative mantra repetition.']]];
const ragas = [
 [['Alba','Dawn'],'Bhairav','Bhoopalam',['Raccoglimento e calma','Stillness and calm']],
 [['Mattina','Morning'],'Todi','Bilahari',['Introspezione (Todi), gioia ed energia (Bilahari)','Introspection (Todi), joy and energy (Bilahari)']],
 [['Mezzogiorno','Midday'],'Brindabani Sarang','Madhyamavati',['Freschezza ed equilibrio','Freshness and balance']],
 [['Pomeriggio','Afternoon'],'Bhimpalasi','Shuddha Dhanyasi',['Tenerezza e dolce nostalgia','Tenderness and gentle longing']],
 [['Sera','Evening'],'Yaman','Kalyani',['Serenità e fiducia','Serenity and confidence']],
 [['Notte','Night'],'Bageshri','Neelambari',['Dolcezza che accompagna il riposo','Softness that leads to rest']],
 [['Notte fonda','Late night'],'Malkauns, Darbari','Revati',['Meditazione e profondità','Meditation and depth']]];
const swaras = [['Sa','stabilità','stability'],['Re','dolcezza o attesa','tenderness or expectation'],['Ga','gioia','joy'],['Ma','calma','calm'],['Pa','pienezza, sicurezza','fullness, confidence'],['Dha','devozione','devotion'],['Ni','tensione verso il ritorno','longing to return home']];
const mantras = [
 ['Om',['Il suono primordiale.','The primordial sound.'],['Unità e raccoglimento; si prolunga sull’espirazione.','Unity and focus; sustained on the out-breath.']],
 ['Gayatri',['Invocazione alla luce divina perché illumini l’intelletto.','An invocation of divine light to illumine the mind.'],['Chiarezza, spesso cantato all’alba.','Clarity, often chanted at dawn.']],
 ['So Ham',['“Io sono Quello”.','“I am That”.'],['Unione con il respiro: So inspirando, Ham espirando.','Joined to the breath: So in, Ham out.']],
 ['Om Namah Shivaya',['“Mi inchino a Shiva”.','“I bow to Shiva”.'],['Trasformazione interiore.','Inner transformation.']],
 ['Om Shanti',['Invocazione di pace.','An invocation of peace.'],['Pace per sé, per gli altri e per il mondo.','Peace for oneself, others and the world.']]];

const ask = (topic, label) => `<a class="btn" href="#contatti" data-topic="${topic}">${label || t('Prenota','Book')}</a>`;
const h = (title, intro) => `<h1>${title}</h1><p>${intro}</p>`;

const views = {
 home: () => `<section class="hero"><img src="img/logo.svg" alt="${t('Logo Suromondal: loto e nota musicale','Suromondal logo: lotus and musical note')}">
  <div><h1>Suromondal<br>${t('Viaggio nel mondo Musicale con Ratna Sarkar','A journey into the world of music with Ratna Sarkar')}</h1>
  <p>${t('Lezioni di musica indiana su appuntamento, per chi inizia e per chi vuole approfondire.','Indian music lessons by appointment, for beginners and those who want to go deeper.')}</p>${ask('', t('Richiedi una lezione','Request a lesson'))}</div></section>
  <h2>${t('Come si studia','How you learn')}</h2><p>${t('Il percorso proposto comprende 5 lezioni di teoria e 5 di pratica, adattate al tuo livello e ai tuoi obiettivi.','The suggested course has 5 theory and 5 practice lessons, adapted to your level and goals.')}</p>
  <div class="grid">${['tampura','sitar','tabla'].map(i => `<article><img src="img/${i}.svg" alt="${i}"></article>`).join('')}</div>`,
 strumenti: () => h(t('Canto e strumenti','Voice and instruments'), t('Il canto è la radice della musica indiana. Scegli uno strumento e il tuo livello: ogni percorso unisce teoria e pratica (5 + 5 lezioni).','Singing is the root of Indian music. Choose an instrument and your level: every course combines theory and practice (5 + 5 lessons).')) +
  `<div class="grid">${instruments.map(([id,name,d,p]) => `<article><img src="img/${id}.svg" alt="${name}"><h2>${name}</h2><p>${t(...d)}</p>${levels.map((l,i) => `<details><summary>${i+1}. ${t(...l)}</summary><p><b>${t('Teoria','Theory')}:</b> ${t(...(id === 'tabla' ? rhythm : theory)[i])}<br><b>${t('Pratica','Practice')}:</b> ${t(...p[i])}</p>${ask(name + ' – ' + t(...l))}</details>`).join('')}</article>`).join('')}</div>`,
 stili: () => h(t('Stili','Styles'), t('Per ciascuno stile puoi accrescere conoscenze e competenze con un orientamento o una formazione organizzati sulle tue esigenze.','For each style you can build knowledge and skill through guidance or training designed around your needs.')) +
  `<div class="grid">${styles.map(([n,d]) => `<article><h2>${t(...n)}</h2><p>${t(...d)}</p>${ask(t(...n), t('Chiedi un percorso','Ask for a course'))}</article>`).join('')}</div>`,
 terapia: () => h(t('Musico terapia','Music therapy'), t('Nella tradizione indiana note, scale e Raga sono associati a stati d’animo e momenti del giorno. L’ascolto, il canto e il respiro possono favorire rilassamento e concentrazione. Sono percorsi di benessere e non sostituiscono cure mediche o psicologiche.','In Indian tradition notes, scales and Ragas are linked to moods and times of day. Listening, singing and breathing can support relaxation and focus. These are wellbeing activities and do not replace medical or psychological care.')) +
  `<h2>${t('Le note e il loro effetto tradizionale','The notes and their traditional effect')}</h2><ul>${swaras.map(([s,it,en]) => `<li><b>${s}</b>: ${t(it,en)}</li>`).join('')}</ul>
  <p>${t('Le scale (Thaat in Hindustani, Melakarta in Karnatico) danno il colore emotivo: le note naturali suonano più luminose, quelle abbassate (komal) più intime.','Scales (Thaat in Hindustani, Melakarta in Carnatic) set the emotional colour: natural notes sound brighter, lowered (komal) notes more intimate.')}</p>
  <h2>${t('I Raga nelle ore del giorno','Ragas through the day')}</h2><div class="table"><table><tr><th>${t('Momento','Time')}</th><th>Hindustani</th><th>${t('Karnatico','Carnatic')}</th><th>${t('Effetto associato','Associated effect')}</th></tr>${ragas.map(r => `<tr><td>${t(...r[0])}</td><td>${r[1]}</td><td>${r[2]}</td><td>${t(...r[3])}</td></tr>`).join('')}</table></div>
  <p>${t('L’orario dei Raga è una regola soprattutto Hindustani; nella musica Karnatica è più flessibile.','Time-of-day rules belong mainly to Hindustani music; Carnatic practice is more flexible.')}</p>
  <h2>${t('Mantra: significato e ideazione','Mantras: meaning and ideation')}</h2><div class="grid">${mantras.map(([n,m,i]) => `<article><h3>${n}</h3><p><b>${t('Significato','Meaning')}:</b> ${t(...m)}</p><p><b>${t('Ideazione','Ideation')}:</b> ${t(...i)}</p></article>`).join('')}</div><p>${ask(t('Musico terapia','Music therapy'))}</p>`,
 contatti: () => h(t('Contatti','Contact'), t('Chiedi informazioni o prenota il pacchetto di 5 lezioni di teoria e 5 di pratica.','Ask for information or book the package of 5 theory and 5 practice lessons.')) +
  `<form id="form"><label>${t('Nome e cognome','Full name')}<input name="name" required autocomplete="name"></label>
  <label>Email<input type="email" name="email" required autocomplete="email"></label>
  <label>${t('Telefono','Phone')}<input type="tel" name="phone" autocomplete="tel"></label>
  <label>${t('Interesse (strumento, stile, livello)','Interest (instrument, style, level)')}<input name="topic" value="${chosen}"></label>
  <label>${t('Messaggio','Message')}<textarea name="message" rows="4" required></textarea></label>
  <label class="check"><input type="checkbox" required>${t('Acconsento all’uso dei miei dati per ricevere risposta.','I agree to my data being used to reply to me.')}</label>
  <button>${t('Prepara l’email','Prepare the email')}</button><p id="status" role="status"></p></form>
  <h2>${t('Prenotazione','Booking')}</h2><p><a class="btn" href="${BOOKING_URL}" target="_blank" rel="noopener">${t('Prenota un appuntamento','Book an appointment')}</a></p>`
};

function render() {
 const page = views[location.hash.slice(1)] ? location.hash.slice(1) : 'home';
 document.documentElement.lang = lang;
 $('#nav').innerHTML = pages.map(([id,it,en]) => `<a href="#${id}" ${id === page ? 'aria-current="page"' : ''}>${t(it,en)}</a>`).join('');
 $('#lang').textContent = t('English','Italiano');
 $('#app').innerHTML = views[page]();
}
addEventListener('hashchange', () => { render(); $('#nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded', false); scrollTo(0, 0); });
$('#lang').onclick = () => {
 const old = $('#form'), saved = old ? [...old.elements].map(e => [e.value, e.checked]) : null;
 lang = t('en','it');
 try { localStorage.setItem('lang', lang); } catch (e) {}
 render();
 if (saved) [...$('#form').elements].forEach((e, i) => { if (e.name || e.type === 'checkbox') { e.value = saved[i][0]; e.checked = saved[i][1]; } });
};
$('#menu').onclick = () => $('#menu').setAttribute('aria-expanded', $('#nav').classList.toggle('open'));
document.addEventListener('click', e => { const a = e.target.closest('[data-topic]'); if (a) chosen = a.dataset.topic; });
document.addEventListener('submit', e => {
 e.preventDefault();
 const d = Object.fromEntries(new FormData(e.target));
 const body = `${d.message}\n\n${d.name}\n${d.email}\n${d.phone}\n${d.topic}`;
 location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Suromondal: ' + d.topic)}&body=${encodeURIComponent(body)}`;
 $('#status').textContent = t('Si aprirà il tuo programma di posta: premi Invia per spedire il messaggio.','Your email app will open: press Send to deliver the message.');
});
render();
