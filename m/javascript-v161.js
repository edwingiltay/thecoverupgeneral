// Enkelvoud bij één citaat; in het Bosnisch (lang hr) ook bij 21, 31, 41 … (niet bij 11, 111).
function eenCitaat(n){ var l = (document.documentElement.lang || '').slice(0, 2); return (l === 'hr' || l === 'bs') ? (n % 10 === 1 && n % 100 !== 11) : n === 1; }
/* Gedeelde scripts voor de mobiele pagina's (m/).
   =================================================================
   Deze tien blokken stonden tot 28 augustus 2026 inline in elk van de vijf
   taalbestanden. Ze zijn woordelijk gelijk in alle vijf: er zit geen enkele
   taalgebonden tekst in, want de opschriften die wel per taal verschillen staan
   als data-attribuut op de knoppenbalk zelf. Vijf keer hetzelfde onderhouden is
   vijf kansen om uiteen te lopen; daarom nu een keer.

   Wat hier NIET in hoort: de blokken met vertaalde teksten (de leesmeerknoppen,
   de opschriften van de mediafilter, de datumopmaak) en de drie JSON-LD-blokken
   met de paginagegevens. Die verschillen per taal en blijven in de pagina staan.

   Wordt geladen met defer, en bewust VOOR ../zoeken-v161.js: de zoekfunctie leest
   de kaartnummers uit data-nr, en die worden hieronder gezet.
   ================================================================= */

// smooth scroll naar ankers (voorheen jQuery .animate; inline i.p.v. een apart bestand,
// zodat het niet los van de HTML kan achterblijven bij een upload of versiebump)
document.addEventListener('click', function (e) {
  var a = e.target.closest('a[href]');
  if (!a) return;
  var hash = a.getAttribute('href');
  if (!hash || hash.charAt(0) !== '#' || hash.length < 2) return;
  var target = document.querySelector(hash);
  if (!target) return;
  e.preventDefault();
  target = opentBijAnker(target);
  target.scrollIntoView({ behavior: 'smooth' });
  history.pushState(null, '', hash);
});
/* Een anker in een dichtgeklapt blok: eerst openklappen, dan pas springen. Geldt voor de
   medialijst (#publicationsList), die bij het laden dicht is: de regel Mediatijdlijn in de
   inhoudstabel en een link van buiten die op #mediaFilter eindigt, openen de tijdlijn vanzelf
   (Edwin, 10 okt 2026). Geeft het element terug waar de sprong naartoe moet: het doel zelf zit
   in het klapblok, en dat knipt zijn inhoud af (overflow:hidden), waardoor de browser de sprong
   binnen dat blok uitrekent en te laag uitkomt. Daarom gaat de sprong naar het grijze kader
   eromheen (.ddg-mediabox, met zijn sprongafstand in de stylesheet). togglePublications staat
   inline in het taalbestand. */
function opentBijAnker(target) {
  var pl = document.getElementById('publicationsList');
  if (pl && target && (target === pl || pl.contains(target))) {
    if (!pl.classList.contains('open') && typeof togglePublications === 'function') { togglePublications(); }
    return (pl.closest && pl.closest('.ddg-mediabox')) || pl;
  }
  return target;
}
/* Ook voor wie op zo'n anker binnenkomt, of het adres met de hand wijzigt. */
function opentBijAdres() {
  var doel = null;
  try { doel = location.hash.length > 1 ? document.querySelector(location.hash) : null; } catch (e) {}
  if (!doel) return;
  var naar = opentBijAnker(doel);
  if (naar !== doel) {
    /* De maximumhoogte nog eens zetten: die hangt af van de opmaak van dit moment. */
    var pl = document.getElementById('publicationsList');
    if (pl && pl.classList.contains('open')) { pl.style.maxHeight = pl.scrollHeight + 'px'; }
    naar.scrollIntoView();
  }
}
/* Bij het laden pas op 'load' en niet eerder: tot dan heeft het klapblok nog geen hoogte, en
   zou het openklappen een maximumhoogte van nul vastleggen. */
window.addEventListener('load', opentBijAdres);
window.addEventListener('hashchange', opentBijAdres);


/* -------------------------------------------------------------------------- */

     function showmenu() {
     var x = document.getElementById('myLinks');
     if (x.style.display === 'block') { 

     document.getElementById('myLinks').classList.remove("oplichten2");
     document.getElementById('myLinks').classList.add("oplichten2R");
     document.getElementById('navi1').style.opacity="1";
     document.getElementById('navi2').style.opacity="1";
     document.getElementById('navi3').style.opacity="1";
     document.getElementById('navi4').style.opacity="0";
     document.getElementById('navi5').style.opacity="0";
     setTimeout(function(){ 
       x.style.display = 'none';
       document.getElementById('myLinks').classList.remove("oplichten2R");
       document.getElementById('myLinks').classList.add("oplichten2");
     }, 400);

     } 
     else { x.style.display = 'block'; 
     document.getElementById('navi1').style.opacity="0";
     document.getElementById('navi2').style.opacity="0";
     document.getElementById('navi3').style.opacity="0";
     document.getElementById('navi4').style.opacity="1";
     document.getElementById('navi5').style.opacity="1";
     }
 var mt = document.querySelector('[onclick*="showmenu"]');
 var n4 = document.getElementById('navi4');
 if (mt && n4) mt.setAttribute('aria-expanded', n4.style.opacity === '1' ? 'true' : 'false');
};

     function wegmenu() {
     var x = document.getElementById('myLinks');
     document.getElementById('myLinks').classList.remove("oplichten2");
     document.getElementById('myLinks').classList.add("oplichten2R");
     document.getElementById('navi1').style.opacity="1";
     document.getElementById('navi2').style.opacity="1";
     document.getElementById('navi3').style.opacity="1";
     document.getElementById('navi4').style.opacity="0";
     document.getElementById('navi5').style.opacity="0";
     setTimeout(function(){ 
       x.style.display = 'none';
       document.getElementById('myLinks').classList.remove("oplichten2R");
       document.getElementById('myLinks').classList.add("oplichten2");
     }, 400);
     } 

/* Het hamburgermenu gaat ook dicht als je ernaast klikt, net als het taalmenu rechts.
   Klikken op de hamburger zelf telt niet mee: die knop schakelt al, en anders zou hij het
   menu openen en in dezelfde klik weer sluiten. Klikken op een menuknop evenmin, want die
   roepen wegmenu() zelf al aan. */
document.addEventListener('click', function (e) {
  var menu = document.getElementById('myLinks');
  if (!menu || menu.style.display !== 'block') return;
  var t = e.target;
  if (!t || !t.closest) return;
  if (t.closest('#myLinks') || t.closest('.menuknop')) return;
  wegmenu();
});

/* En op Escape, net als het taalmenu. De aandacht gaat daarna terug naar de hamburger,
   zodat wie met het toetsenbord werkt niet aan het begin van de pagina belandt. */
document.addEventListener('keydown', function (e) {
  if (e.key !== 'Escape') return;
  var menu = document.getElementById('myLinks');
  if (!menu || menu.style.display !== 'block') return;
  wegmenu();
  var knop = document.querySelector('.menuknop');
  if (knop) knop.focus();
});
    

/* -------------------------------------------------------------------------- */

/* Citatenfilter. De mobiele lijst is plat, dus filteren is kaarten tonen of verbergen;
   geen rijen herbouwen zoals op de desktop. Elke kaart bestaat uit twee rijen: een
   nummerrij en een inhoudsrij met data-stem. Een sectiekop verdwijnt zodra er onder
   hem niets meer overblijft. Zonder JS wordt de balk niet gevuld en staat alles er. */
(function(){
  var bar = document.getElementById('stemFilter');
  /* De herkomstbalk staat tussen de sprekerbalk en de jaarbalk. Ontbreekt de div, dan
     werkt alles hieronder alsof hij er niet is. */
  var vlagBar = document.getElementById('stemVlaggen');
  /* De kopregel met 'alle citaten', de sleutelcitaten en de schakelaars, en de balk met
     de brondocumenten. Ontbreken ze, dan werkt de rest eromheen. */
  var kopBar = document.getElementById('stemKop');
  var bronBar = document.getElementById('stemBronnen');
  var lijst = document.getElementById('citExtended');
  if(!bar || !lijst) return;
  var tabel = lijst.querySelector('table');
  if(!tabel) return;

  // De datum van elk citaat klein onder het nummerbolletje, in hoofdletters, op de
  // precisie die we echt hebben (JJJJ, MAAND JJJJ of D MAAND JJJJ). Maandnamen per taal.
  var MND = { nl:['JAN','FEB','MRT','APR','MEI','JUN','JUL','AUG','SEP','OKT','NOV','DEC'],
              en:['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'],
              de:['JAN','FEB','MÄR','APR','MAI','JUN','JUL','AUG','SEP','OKT','NOV','DEZ'],
              fr:['JANV','FÉVR','MARS','AVR','MAI','JUIN','JUIL','AOÛT','SEPT','OCT','NOV','DÉC'],
              es:['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'],
              ru:['ЯНВ','ФЕВ','МАР','АПР','МАЙ','ИЮН','ИЮЛ','АВГ','СЕН','ОКТ','НОЯ','ДЕК'],
              hr:['JAN','FEB','MAR','APR','MAJ','JUN','JUL','AVG','SEP','OKT','NOV','DEC'] };
  var maanden = MND[(document.documentElement.getAttribute('lang')||'nl').slice(0,2).toLowerCase()] || MND.nl;
  function vandaag(){ var d=new Date();
    return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2); }
  function res(iso){ return iso==='today' ? vandaag() : iso; }
  function datumLabel(iso){
    iso=res(iso);
    if(!iso) return '';
    var p=iso.split('-');
    if(p.length===1) return p[0];
    var m=maanden[parseInt(p[1],10)-1];
    return (p.length===2 ? m+' '+p[0] : parseInt(p[2],10)+' '+(m==='МАЙ'?'МАЯ':m)+' '+p[0]);
  }
  // De landcode achter een vlagteken: twee regionale-indicatorletters (de N en de L van
  // de Nederlandse vlag) terug naar 'NL'. Dat is het opschrift op de herkomstknoppen en
  // tegelijk de sleutel waaronder we tellen ('#NL'), met een '#' ervoor zodat een land
  // nooit botst met een groepsnaam of een jaar.
  function landcode(vlag){
    var uit = '';
    for(var i=0; i<(vlag||'').length; i++){
      var c = vlag.codePointAt(i);
      if(c >= 0x1F1E6 && c <= 0x1F1FF){ uit += String.fromCharCode(65 + c - 0x1F1E6); i++; }
    }
    return uit;
  }

  // datum als boogje langs de onderkant van het ronde icoon, net als op desktop. Het
  // mobiele icoon is een CSS-afgerond <img> (geen SVG), dus we leggen er een absolute
  // SVG-overlay overheen; de cirkel staat op middelpunt (45,50) in de ttd1, straal ~38.
  // het brontype (data-bron: vertaald per taalbestand), recht en gecentreerd onder het
  // icoon (SVG-overlay over het ronde <img>; icoonmiddelpunt ~45,50, basislijn y=100)
  function plaatsBrontype(ttd1, type){
    if(!ttd1 || !type || ttd1.querySelector('.kaartdatum')) return;
    var NS='http://www.w3.org/2000/svg';
    var svg=document.createElementNS(NS,'svg');
    svg.setAttribute('class','kaartdatum');
    svg.setAttribute('viewBox','0 0 90 110');
    var t=document.createElementNS(NS,'text');
    t.setAttribute('x','45');
    t.setAttribute('y','100.5');
    t.setAttribute('text-anchor','middle');
    t.textContent=type;
    svg.appendChild(t);
    ttd1.appendChild(svg);
  }

  /* Dezelfde rollen als op de desktop, plus de sleutelcitaten die alleen hier bestaan.
     'bosnische' staat er bewust niet meer bij: die stemmen zijn via de landenrij te
     vinden en de groep blijft op de kaarten staan. */
  var GROEPEN = ['sleutel','all','rechters','defensie','parlementariers','deskundigen',
                 'betrokkenen','media','veteranen','tegenstemmen'];
  // een filter is een groep ('media'), een jaar ('@2015') of een land ('#BA')
  function past(k, groep){
    if(groep === 'all') return true;
    if(groep.charAt(0) === '@') return (k.datum||'').slice(0,4) === groep.slice(1);
    if(groep === '#*') return getoondeLanden.indexOf(landcode(k.vlag)) === -1;
    if(groep.charAt(0) === '#') return landcode(k.vlag) === groep.slice(1);
    if(groep.charAt(0) === '$') return k.doc === groep.slice(1);
    if(groep.charAt(0) === '!') return k.wie === groep.slice(1);
    return k.groepen.indexOf(groep) !== -1;
  }
  var rijen = [].slice.call(tabel.rows), blokken = [], huidig = null;
  rijen.forEach(function(tr, n){
    if(tr.querySelector('.extkop')){ huidig = {kop:tr, kaarten:[]}; blokken.push(huidig); return; }
    var cel = tr.querySelector('[data-stem]');
    if(cel && huidig){
      /* het oorspronkelijke kaartnummer vasthouden: het filter hernummert wat in beeld
         staat, en de zoekfunctie moet toch het nummer uit de volledige lijst tonen */
      var sp = rijen[n-1] && rijen[n-1].querySelector('.number');
      if(sp && !sp.hasAttribute('data-nr')) sp.setAttribute('data-nr', sp.textContent.trim());
      var im = cel.querySelector('img[class*=sprite-]');
      var fk = im && (im.className||'').match(/sprite-[a-z0-9]+/);
      var vl = cel.querySelector('.kleinvlaggetje');
      huidig.kaarten.push({nummer:rijen[n-1], rij:tr, cel:cel,
                           vlag: vl ? vl.textContent.trim() : '',
                           doc: cel.getAttribute('data-doc') || '',
                           wie: cel.getAttribute('data-wie') || '',
                           groepen:(cel.getAttribute('data-stem')||'').split(/\s+/),
                           foto: fk ? fk[0] : null,
                           datum: res(cel.getAttribute('data-datum')) || '',
                           volgorde: parseFloat(cel.getAttribute('data-volgorde')) || Infinity,
                           /* plek binnen de sleutelcitaten (data-sleutelplek, 1 t/m 12) */
                           plek: parseFloat(cel.getAttribute('data-sleutelplek')) || Infinity,
                           /* data-sorteer is de plek in de rij, data-datum is wat de kaart toont */
                           sleutel: res(cel.getAttribute('data-sorteer')) ||
                                    res(cel.getAttribute('data-datum')) || '',
                           tabel:cel.querySelector('table')});
      // brontype eenmalig onder het icoon plaatsen
      plaatsBrontype(cel.querySelector('.ttd1'), cel.getAttribute('data-bron'));
      // op mobiel geen lange kale URL in de bronregel: de hyperlink toont het
      // brontype als onderstreept label (het adres blijft in de href; kaarten
      // zonder link, met een beschrijvende bronregel, blijven onaangeraakt)
      var bronA = cel.querySelector('p.col4 a');
      if(bronA && cel.getAttribute('data-bron')) bronA.textContent = cel.getAttribute('data-bron');
    }
  });

  var aantal = {all:0};
  GROEPEN.forEach(function(g){ aantal[g]=0; });
  /* Per land het vlagteken zoals het op de kaart staat, zodat de knop straks dezelfde
     tekens draagt als de bronregel en dus dezelfde glyph uit flags-v161.woff2 pakt. */
  var vlagVan = {};
  var wieInfo = {}, wieVolgorde = [];
  blokken.forEach(function(b){ b.kaarten.forEach(function(k){
    aantal.all++;
    k.groepen.forEach(function(g){ if(aantal[g]!=null) aantal[g]++; });
    // per jaar meetellen voor de tijdlijn; '@' ervoor zodat een jaar nooit botst
    // met een groepsnaam
    var jr = (k.datum||'').slice(0,4);
    if(jr){ aantal['@'+jr] = (aantal['@'+jr]||0) + 1; }
    // en per land van herkomst, afgelezen aan het vlaggetje bij de bronregel
    var lc = landcode(k.vlag);
    if(lc){
      aantal['#'+lc] = (aantal['#'+lc]||0) + 1;
      if(!vlagVan[lc]) vlagVan[lc] = k.vlag;
    }
    // en per soort brondocument, met '$' ervoor als eigen naamruimte
    if(k.doc){ aantal['$'+k.doc] = (aantal['$'+k.doc]||0) + 1; }
    /* en per naam, met '!' ervoor; de naam, de registervorm en het beeld komen van de
       eerste kaart met die sleutel (zie de Wie-rij hieronder) */
    if(k.wie){
      aantal['!'+k.wie] = (aantal['!'+k.wie]||0) + 1;
      if(!wieInfo[k.wie]){
        var lijstVorm = k.cel.getAttribute('data-wielijst');
        wieInfo[k.wie] = { naam: k.cel.getAttribute('data-wienaam') || k.wie, lijst: lijstVorm,
                           sort: (lijstVorm || k.cel.getAttribute('data-wienaam') || k.wie).replace(/^(de|het|the) /i, ''),
                           img: k.cel.querySelector('.ttd1 img') };
        wieVolgorde.push(k.wie);
      }
    }
  });});

  /* De landnamen staan als 'NL=Nederland,BA=...' op de herkomstbalk zelf, want ze zijn
     taalgebonden. Ontbreekt een land, dan blijft de code zelf de naam. */
  /* Welke landen een eigen knop krijgen; de rest gaat samen in een restknop. */
  var getoondeLanden = (vlagBar ? (vlagBar.getAttribute('data-tonen')||'') : '')
                         .split(',').map(function(x){ return x.trim(); })
                         .filter(function(x){ return x; });
  var landNaam = {}, landKort = {};
  if(vlagBar){
    [['data-landen', landNaam], ['data-kort', landKort]].forEach(function(pl){
      (vlagBar.getAttribute(pl[0])||'').split(',').forEach(function(paar){
        var d = paar.indexOf('=');
        if(d > 0){ pl[1][paar.slice(0,d).trim()] = paar.slice(d+1).trim(); }
      });
    });
  }

  /* Het opschrift van een filter: een groep leest zijn naam van de balk, een jaar
     gebruikt het sjabloon met {j}, een land geeft zijn volle naam en niet de twee
     letters die op de knop staan. */
  function opschriftVan(groep){
    if(groep.charAt(0) === '@'){
      return (bar.getAttribute('data-jaar') || 'Jaar {j}').replace('{j}', groep.slice(1));
    }
    if(groep === '#*'){
      return ((vlagBar && vlagBar.getAttribute('data-overig')) || '{n}')
               .replace('{n}', aantal['#*'] || 0);
    }
    if(groep.charAt(0) === '#'){ return landNaam[groep.slice(1)] || groep.slice(1); }
    if(groep.charAt(0) === '$'){
      return (bronBar && bronBar.getAttribute('data-'+groep.slice(1))) || groep.slice(1);
    }
    if(groep.charAt(0) === '!'){ return (wieInfo[groep.slice(1)] || {}).naam || groep.slice(1); }
    return bar.getAttribute('data-'+groep) || groep;
  }

  /* Er is steeds één filter actief, verdeeld over drie balken. Deze zet er één aan en
     laat de rest los, waar hij ook staat. */
  /* Haak voor de kopregel: na elke keuze bepalen welke rij open hoort te staan. */
  var naKeuze = null;
  /* Voor schermlezers: de uitkomst van een filter staat ook in een vaste, onzichtbare
     statusregel. De kopregel zelf wordt bij elk filter uit de pagina gehaald en teruggezet,
     en een schermlezer leest alleen wijzigingen voor in een regel die blijft staan. De regel
     is met een inline stijl verborgen, zodat hij nooit in beeld komt, en wordt pas gevuld
     nadat de bezoeker zelf iets heeft gekozen (meldAan in alleenAan). */
  var statusRegel = null, meldAan = false;
  function meldUitkomst(tekst){
    if(!statusRegel){
      statusRegel = document.createElement('p');
      statusRegel.setAttribute('role', 'status');
      statusRegel.setAttribute('aria-live', 'polite');
      statusRegel.style.cssText = 'position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0';
      document.body.appendChild(statusRegel);
    }
    if(meldAan){ statusRegel.textContent = tekst; }
  }
  function alleenAan(knop){
    meldAan = true;
    ['#stemKop','#stemFilter','#stemVlaggen','#stemBronnen','#stemTijdlijn','#stemWie'].forEach(function(sel){
      /* De schakelaars zelf overslaan: die klappen een rij open en zijn geen keuze. */
      document.querySelectorAll(sel+' button:not(.paneel-knop)').forEach(function(x){
        x.setAttribute('aria-pressed', x===knop ? 'true' : 'false');
      });
    });
    if(naKeuze){ naKeuze(); }
  }

  /* De zeventien sectiekoppen vertellen het verhaal op volgorde. Elk filter snijdt
     daar dwars doorheen, en dan slaat een kop niet meer op wat eronder staat. Wat bij
     de sleutelcitaten al gold, geldt dus voor elk filter: de sectiekoppen gaan weg en
     er komt een enkele kop met de naam van het filter. Die kop is een kopie van een
     sectiekop, zodat de opmaak gelijk is; de tekst eronder staat als data-attribuut
     op de balk, want die verschilt per taal. */
  var filterRij = (blokken[0] && blokken[0].kop) ? blokken[0].kop.cloneNode(true) : null;
  var kopSjabloon = bar.getAttribute('data-kop') || '';
  // de sleutelcitaten zijn een curatie, geen tijdlijn: aparte subkop zonder 'chronologisch'
  var kopSleutel = bar.getAttribute('data-kopsleutel') || kopSjabloon;

  /* Bij een filter staan de citaten op datum en niet langer in de verhaalvolgorde van
     de secties. De lijst is plat, dus dat betekent de rijen echt verplaatsen; bij
     'alle citaten' gaat de oorspronkelijke volgorde weer terug. Elke kaart is twee
     rijen: een nummerrij en een inhoudsrij, die samen moeten blijven.
     De datums staan als JJJJ-MM-DD op de cel, of korter waar de bron niet meer
     prijsgaf; als tekst vergelijken zet zo'n kort jaartal vooraan in zijn jaar. */
  var romp = tabel.tBodies[0] || tabel;
  var origVolgorde = [].slice.call(romp.rows);
  function opDatum(a, b){
    if(!a.sleutel && !b.sleutel) return 0;
    if(!a.sleutel) return 1;
    if(!b.sleutel) return -1;
    if(a.sleutel !== b.sleutel) return a.sleutel < b.sleutel ? -1 : 1;
    // Op dezelfde dag beslist data-volgorde: 1 gaat voor 2, en een kaart zonder dat
    // cijfer komt achteraan. Verder blijft de volgorde die van de pagina, want
    // sorteren is stabiel.
    if(a.volgorde !== b.volgorde) return a.volgorde < b.volgorde ? -1 : 1;
    return 0;
  }

  var actief = 'sleutel';

  /* Het nummerbolletje van een kaart bijwerken. Staat apart omdat er pas genummerd
     kan worden nadat de volgorde vaststaat: bij een filter is dat de datumvolgorde. */
  function nummer(k, n){
    var t = k.nummer.querySelector('.number'), c = k.nummer.querySelector('circle');
    if(t){ t.textContent = n; }
    if(c){
      /* Drie cijfers vragen een ruimere cirkel. Die groeit naar rechts en staat
         een fractie lager, zodat hij niet uit de lijn van de andere bolletjes
         springt; het cijfer schuift mee en blijft in het hart staan. */
      var drie = n >= 100;
      var r  = n < 10 ? 10 : (drie ? 13.25 : 11);
      var cx = n < 10 ? 44.5 : (drie ? 47.25 : 45);
      var cy = drie ? 48 : (n < 10 ? 46.5 : 46.7);
      c.setAttribute('r', r); c.setAttribute('cx', cx); c.setAttribute('cy', cy);
      if(t){
        /* De 1 is smaller dan de andere cijfers, dus een getal staat optisch niet
           in het hart zodra er een in voorkomt. Waar hij staat bepaalt de kant:
           vooraan (10 t/m 19, en de 100) trekt het getal naar rechts en moet het
           dus naar links; achteraan (11, 21 ... 91) juist andersom. Elf eindigt
           op een 1 en telt daarom bij die tweede groep, niet bij de eerste.
           Positief is naar links, negatief naar rechts. */
        var scheef;
        if (n >= 11 && n <= 91 && n % 10 === 1) { scheef = -0.5; }
        else if (n >= 10 && n <= 19)            { scheef = 0.8; }
        else if (drie)                          { scheef = 0.5; }
        else                                    { scheef = 0; }
        t.setAttribute('x', cx - scheef);
        t.setAttribute('y', drie ? 52.8 : 52);
        t.style.fontSize = drie ? '13px' : '';   /* drie cijfers net iets kleiner */
      }
    }
    /* om en om licht en donker, ook na het filteren */
    if(k.tabel) k.tabel.className = (n % 2) ? 'tablelight' : 'tabledark';
  }

  /* Meelopende knop: op een telefoon scrol je lang, en dan is de filterbalk snel uit
     beeld. Eén knop schuift daarom mee. Hij zegt welk filter aanstaat en brengt je bij
     een tik terug naar de bediening. Het meelopen doet position:sticky; geen
     scroll-listener, IntersectionObserver of requestAnimationFrame, want die staan stil
     in een verborgen of geminimaliseerd venster. */
  var mini = document.createElement('div');
  mini.className = 'ddg-mini';
  /* Eén knop, over de volle breedte van de baan: hij zegt welk filter aanstaat en brengt
     je bij een tik terug naar de bediening. Er stonden links en rechts stapknoppen naast
     die een filter terug of verder gingen; die zijn er in september 2026 af gehaald, want
     twee chevrons op een balk vragen om uitleg die er niet bij past. */
  var miniNu = document.createElement('button');
  miniNu.type = 'button';
  miniNu.className = 'mini-nu';
  mini.appendChild(miniNu);
  /* De knop hangt in een vakje van nul pixels hoog. Dat vakje doet het meelopen
     (position:sticky) en houdt zelf geen ruimte bezet, zodat er onder de filterbalk
     geen bar meer staat te wachten: de knop zit dan boven de rand van het scherm,
     achter de vaste balk met de domeinnaam, en rolt daar pas onderuit zodra de kop van
     de lijst voorbij gescrold is. */
  var miniVak = document.createElement('div');
  miniVak.className = 'ddg-minivak';
  miniVak.appendChild(mini);
  // ná de jaarselectiebalk, zodat de volgorde spreker → jaar → meelopende knop is
  var tlEl = document.getElementById('stemTijdlijn');
  var ankerEl = tlEl || bar;
  ankerEl.parentNode.insertBefore(miniVak, ankerEl.nextSibling);

  /* Wanneer de knop uitrolt: zodra de kopregel van de lijst — de kop met de subkop —
     onder de vaste balk (40px) door is verdwenen. Zolang die kop in beeld staat, staat de
     bediening zelf nog dichtbij en heeft een tweede balk geen zin.
     Het meelopen zelf blijft van position:sticky, want dat moet ook werken in een venster
     dat verborgen of geminimaliseerd is; alleen het uitrollen hangt aan de scrollstand, en
     dat hoeft niet bij te blijven in een venster waar toch niemand scrolt. Eén rechthoek
     per scrollstap, en classList.toggle met dezelfde stand verandert niets, dus de browser
     hoeft er geen stijl voor opnieuw te bepalen. */
  var kopRij = null;
  var vasteBalk = document.querySelector('.header');
  function kijkKop(){
    if(!kopRij) return;
    var uit = kopRij.getBoundingClientRect().bottom <= 40;
    /* En weg zodra de lijst zelf voorbij is. De baan hoort bij de citaten en niet bij de
       secties eronder, en de cel waarin hij meeloopt eindigt net ná het anker van de
       synopsis: sprong je via het menu daarheen, dan bleef hij over die sectiekop hangen. */
    if(uit && lijst){ uit = lijst.getBoundingClientRect().bottom > 40; }
    mini.classList.toggle('uitgerold', uit);
    /* De twee banen sluiten op elkaar aan; de schaduw hoort dan onder de onderste en niet
       ertussen. Zie .header.doorlopend in de stylesheet. */
    if(vasteBalk){ vasteBalk.classList.toggle('doorlopend', uit); }
  }
  function volgKop(){
    /* Bij een filter staat er een eigen kopregel boven de lijst, bij 'alle citaten' de
       eerste sectiekop. De ander is dan verborgen en zou als nulhoog vakje altijd melden
       dat hij uit beeld is. */
    kopRij = (filterRij && filterRij.parentNode) ? filterRij : (blokken[0] && blokken[0].kop);
    kijkKop();
  }
  window.addEventListener('scroll', kijkKop, {passive:true});
  window.addEventListener('resize', kijkKop);
  /* Landen op de filterbalk, net onder de header. De headerhoogte meten we op het moment
     zelf, want die verschilt per schermbreedte. */
  function naarBalk(){
    var hdr = document.querySelector('.header');
    var hoog = hdr ? Math.round(hdr.getBoundingClientRect().height) : 0;
    var off = (window.pageYOffset || document.documentElement.scrollTop);
    /* Naar de kopregel en niet naar de sprekerbalk: die laatste klapt open en dicht, en
       een verborgen element heeft geen plek op de pagina. */
    var anker = (kopBar && kopBar.querySelector('button')) ? kopBar : bar;
    var y = Math.max(0, Math.round(anker.getBoundingClientRect().top + off - hoog - 8));
    // Oudere Safari kent het optie-object van scrollTo niet en leest het als
    // scrollTo(undefined, undefined): je belandt dan boven aan de pagina. Alleen de
    // vloeiende variant gebruiken als de browser scroll-behavior echt kent.
    if('scrollBehavior' in document.documentElement.style){
      window.scrollTo({ top:y, behavior:'smooth' });
    } else {
      window.scrollTo(0, y);
    }
  }
  miniNu.addEventListener('click', naarBalk);

  /* ---- Meegestuurde filterstanden -----------------------------------------------
     Een link met een stand erin wordt gehonoreerd: ?filter=land-BA#stemmen opent de
     citaten met een Bosnische bron. Andersom niet — de knoppen laten de adresbalk met
     rust, want een URL die bij elke keuze meeverandert leidt af van waar het om gaat.
     De hash blijft van de gewone ankers, alleen de query is van het filter, zodat
     #stemmen gewoon zijn werk blijft doen. De sleutels binnenin zijn kort en cryptisch
     (@2015, #BA, $gerecht); van buiten komen ze binnen als leesbare woorden. */
  function tekstNaarFilter(t){
    if(!t) return null;
    t = String(t).toLowerCase();
    if(/^\d{4}$/.test(t))        return '@' + t;
    if(t === 'land-overig')      return '#*';
    if(t.indexOf('land-') === 0) return '#' + t.slice(5).toUpperCase();
    if(t.indexOf('doc-') === 0)  return '$' + t.slice(4);
    if(t.indexOf('wie-') === 0)  return '!' + t.slice(4);
    return t;
  }
  function urlFilter(){
    var m = /[?&]filter=([^&#]*)/.exec(location.search);
    return m ? tekstNaarFilter(decodeURIComponent(m[1])) : null;
  }
  /* Een gedeelde link opent zijn selectie en zet de bezoeker bij de bediening, want
     anders begint hij midden in een lijst zonder te zien waarom die is ingekort. */
  function pasURLFilterToe(){
    var start = urlFilter();
    if(!start) return false;
    var raak = null;
    alleFilterKnoppen().forEach(function(x){ if(x.sleutel === start){ raak = x; } });
    if(!raak) return false;
    raak.knop.click();
    naarBalk();
    return true;
  }

  /* Zachte overgang bij het filteren: de browser maakt een momentopname van voor en na
     en kruist die over elkaar heen, in plaats van dat de lijst hard verspringt. Kent de
     browser het niet, of heeft de bezoeker beweging beperkt, dan gebeurt precies wat er
     eerst gebeurde. */
  function metOvergang(fn){
    /* Ook overslaan in een tabblad dat niet in beeld is: zonder frames blijft de
       terugroepfunctie van startViewTransition wachten en zou de lijst niet bijwerken. */
    var rustig = (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)
              || document.visibilityState !== 'visible';
    if(!document.startViewTransition || rustig){ fn(); return; }
    /* De browser roept fn aan tijdens de overgang. Blijft dat uit, bijvoorbeeld omdat er
       geen beeld wordt opgebouwd, dan doen we het na een kwart seconde alsnog; de vlag
       zorgt dat het dan niet twee keer gebeurt. Filteren mag nooit blijven hangen. */
    var gedaan = false, doe = function(){ if(!gedaan){ gedaan = true; fn(); } };
    var vt;
    try { vt = document.startViewTransition(doe); } catch(e){ doe(); return; }
    /* Klikt iemand door voordat de vorige overgang klaar is, dan breekt de browser die af en
       wijst hij de beloftes van die overgang af. Wij wachten er niet op — het werk is in
       doe() al gedaan — maar zonder vangnet belandt zo'n afwijzing als fout in de console. */
    if(vt){
      if(vt.ready && vt.ready.catch){ vt.ready.catch(function(){}); }
      if(vt.finished && vt.finished.catch){ vt.finished.catch(function(){}); }
    }
    setTimeout(doe, 250);
  }

  /* Alle filterknoppen op een rij, in de volgorde van de balken op het scherm. Een
     meegestuurde stand (?filter=land-BA) zoekt hierin zijn knop op. */
  function alleFilterKnoppen(){
    return kopKnoppen.concat(groepKnoppen, jaarKnoppen, vlagKnoppen, docKnoppen, wieKnoppen);
  }

  function toon(groep){
    var fotos = {};
    actief = groep;
    /* De meelopende knop toont de actieve stand en staat er meteen, ook bij het laden:
       op mobiel begin je in de sleutelcitaten, dus er staat vanaf het begin een filter
       aan en de knop heeft iets te melden. Op de desktop wacht hij wel op een keuze. */
    var naam = opschriftVan(groep);
    var miniSjabloon = bar.getAttribute('data-mini') || '{x} {n}/{t}';
    /* Het scheidingsbolletje in een eigen span, zodat m/stylesheet-v161.css het een tikje
       groter kan zetten dan de tekst eromheen: op de maat van de knop is een middenpunt
       anders zo klein dat het bijna een spatie lijkt. Het taalbestand houdt gewoon zijn
       &middot; in data-mini; hier wordt de tekst er alleen omheen gesplitst. Staat er geen
       bolletje in het sjabloon, dan blijft het bij platte tekst. */
    var miniTekst = miniSjabloon.replace('{x}', naam)
                                .replace('{n}', aantal[groep])
                                .replace('{t}', aantal.all);
    /* Het hele opschrift in één omhulsel en niet los in de knop: de knop is een flexvak
       (dat centreert de tekst in zijn 24px) en dan wordt elk stuk tekst een eigen vakje met
       een eigen uitlijning. Het bolletje kwam daardoor los van de basislijn van de woorden
       ernaast en zakte weg. Binnen dit ene omhulsel staat alles weer op één regel. */
    var miniDeel = miniTekst.split('\u00B7');
    var miniWikkel = document.createElement('span');
    miniWikkel.className = 'mini-tekst';
    if (miniDeel.length === 2) {
      /* Het eerste deel (met de naam van het filter) in een eigen omhulsel dat met een
         beletselteken mag afbreken: een lange naam uit de Wie-rij past anders niet op de
         pil, en de telling erachter moet altijd te lezen blijven. */
      var miniNaam = document.createElement('span');
      miniNaam.className = 'mini-naam';
      miniNaam.textContent = miniDeel[0];
      miniWikkel.appendChild(miniNaam);
      var miniPunt = document.createElement('span');
      miniPunt.className = 'mini-punt';
      miniPunt.textContent = '\u00B7';
      miniWikkel.appendChild(miniPunt);
      miniWikkel.appendChild(document.createTextNode(miniDeel[1]));
    } else {
      miniWikkel.textContent = miniTekst;
    }
    miniNu.textContent = '';
    miniNu.appendChild(miniWikkel);
    mini.classList.add('zicht');
    var koppen = (groep === 'all');
    /* 1. bepalen wat er in beeld komt */
    var inBeeld = [];
    blokken.forEach(function(b){
      var zichtbaar = 0;
      b.kaarten.forEach(function(k){
        var aan = past(k, groep);
        k.nummer.style.display = aan ? '' : 'none';
        k.rij.style.display = aan ? '' : 'none';
        if(aan){ zichtbaar++; inBeeld.push(k); if(k.foto) fotos[k.foto] = true; }
      });
      b.kop.style.display = (koppen && zichtbaar) ? '' : 'none';
    });
    /* 2. de volgorde zetten: de gewone filters op datum; 'alle citaten' en de
       sleutelcitaten in de oorspronkelijke verhaalvolgorde (de sleutel is een
       curatie, geen tijdlijn) */
    if(groep === 'all' || groep === 'sleutel'){
      origVolgorde.forEach(function(tr){ romp.appendChild(tr); });
      /* De sleutelcitaten daarna op hun eigen plek (data-sleutelplek; 10 dec 2026, voor
         Bijleveld na Karabulut). De verborgen rijen blijven waar ze staan; alleen de twaalf
         zichtbare schuiven achteraan in de goede volgorde. */
      if(groep === 'sleutel'){
        inBeeld.sort(function(a, b){ return a.plek === b.plek ? 0 : (a.plek < b.plek ? -1 : 1); });
        inBeeld.forEach(function(k){ romp.appendChild(k.nummer); romp.appendChild(k.rij); });
      }
    } else {
      inBeeld.sort(opDatum);
      inBeeld.forEach(function(k){ romp.appendChild(k.nummer); romp.appendChild(k.rij); });
    }
    /* 3. hernummeren in de volgorde waarin ze nu werkelijk staan */
    inBeeld.forEach(function(k, i){ nummer(k, i + 1); });
    /* 3b. de afsluitende kaart krijgt sterk afgeronde onderhoeken (spiegel van de ronde
       bovenkant van de kopbalk): in 'alle citaten' de laatste kaart van elke sectie,
       in een filter de laatste kaart van de lijst. nummer() heeft className net
       herschreven, dus 'sectie-onder' zetten we daarná. */
    if(groep === 'all'){
      blokken.forEach(function(b){
        var laatste = b.kaarten[b.kaarten.length - 1];
        if(laatste && laatste.tabel) laatste.tabel.classList.add('sectie-onder');
      });
    } else if(inBeeld.length){
      var slot = inBeeld[inBeeld.length - 1];
      if(slot.tabel) slot.tabel.classList.add('sectie-onder');
    }
    if(filterRij){
      if(filterRij.parentNode){ filterRij.parentNode.removeChild(filterRij); }
      if(groep !== 'all' && blokken[0] && blokken[0].kop && blokken[0].kop.parentNode){
        var fh = filterRij.querySelector('.extkop'), fs = filterRij.querySelector('.extsub');
        if(fh){
          var opschrift = opschriftVan(groep);
          /* Een landnaam als kop zou lezen als 'stemmen uit Bosnie'; het gaat om de
             herkomst van de bron, en dat zegt het sjabloon erbij. */
          var kopVlag = vlagBar && vlagBar.getAttribute('data-kopvlag');
          if(groep.charAt(0)==='#' && kopVlag){ opschrift = kopVlag.replace('{x}', opschrift); }
          fh.textContent = opschrift;
        }
        if(fs){ var sj = (groep==='sleutel') ? kopSleutel
                        : ((aantal[groep]===1 && bar.getAttribute('data-kop1')) ? bar.getAttribute('data-kop1') : kopSjabloon);
                fs.textContent = sj.replace('{n}', aantal[groep]).replace('{t}', aantal.all); }
        filterRij.style.display = '';
        blokken[0].kop.parentNode.insertBefore(filterRij, blokken[0].kop);
        meldUitkomst((fh ? fh.textContent + '. ' : '') + (fs ? fs.textContent : ''));
      } else { meldUitkomst(''); }
    }
    /* Kaart 1, 2, 5, 6, 9, 10 en 11 hebben bij de sleutelcitaten een eigen, kort
       bijschrift, omdat de kaarten waarop het volledige leunt daar ontbreken: kaart 1 krijgt het
       tegenwicht van de psycholoog in een eigen zin, kaart 5 laat de verwijzing naar Overduyn weg en
       kaart 9 stelt haar voor, kaart 2, 6 en 10 zijn neutraler (alleen hier; bij Alle citaten dragen de
       oorspronkelijke de lijn van hun sectie, Edwin: „Ja, terugzetten”), kaart 11 laat de dwangsommen weg, die bij
       Alle citaten in hun eigen sectie wel thuishoren (11 dec 2026, na de koude lezingen; Edwin: „Ja, doorvoeren”, „Bij kaart 11 wil ik bij 100-stemmenpresentatie dat van die dwangsommen er absoluut bij”). In de
       html staat alleen het volledige bijschrift; het korte zit in data-sleutel en wordt hier
       ingewisseld. Zo lezen AI-lezers en zoekmachines, die de html zonder script uitlezen, per kaart
       één bijschrift in plaats van twee aan elkaar geplakte. */
    [].slice.call(lijst.querySelectorAll('.wisselbijschrift')).forEach(function (el) {
      if (el.volledigBijschrift === undefined) el.volledigBijschrift = el.innerHTML;
      var html = (groep === 'sleutel') ? el.getAttribute('data-sleutel') : el.volledigBijschrift;
      if (el.innerHTML !== html) el.innerHTML = html;
    });
    /* De fotocredits in de voettekst volgen het filter: een credit hoort er alleen
       te staan als de foto waar hij bij hoort ook in beeld is. Een credit die drie
       Europarlementariers noemt telt mee zodra een van de drie te zien is; die drie
       dragen dezelfde groep en komen dus altijd samen. */
    [].slice.call(document.querySelectorAll('.fotocredit')).forEach(function(c){
      var bij = (c.getAttribute('data-foto')||'').split(/\s+/);
      c.style.display = bij.some(function(f){ return fotos[f]; }) ? '' : 'none';
    });
    /* De kopregel boven de lijst is een andere geworden; de meelopende knop kijkt naar
       die rij om te weten wanneer hij mag uitrollen. */
    volgKop();
  }

  /* De sleutelcitaten staan vooraan: dat is op een telefoon de ingang, en het is
     ook de stand waarin de pagina opent. */
  /* De volgorde waarin de stapknoppen door de filters lopen: eerst de sprekergroepen in
     de volgorde van de balk, en apart daarvan de jaren van de tijdlijn. */
  var kopKnoppen = [], groepKnoppen = [], vlagKnoppen = [], docKnoppen = [], jaarKnoppen = [], wieKnoppen = [];
  GROEPEN.forEach(function(g){
    if(!aantal[g]) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-pressed', g === 'sleutel' ? 'true' : 'false');
    b.setAttribute('data-groep', g);   /* zodat de zoekfunctie de knop kan aanwijzen */
    /* De twee knoppen in de kopregel krijgen hun opschrift in een omhulsel, net als de
       schakelaars ernaast: dan zakt het samen met de telling en staan ze op dezelfde
       basislijn. Een kale tekstknoop is niet te verschuiven en zou achterblijven. */
    var inKop = (kopBar && (g === 'sleutel' || g === 'all'));
    if(inKop){
      var op = document.createElement('span');
      op.className = 'paneel-tekst';
      op.textContent = bar.getAttribute('data-'+g) || g;
      b.appendChild(op);
    } else {
      b.appendChild(document.createTextNode((bar.getAttribute('data-'+g)||g) + ' '));
    }
    var telling = document.createElement('span');
    telling.className = 'mf-count'; telling.textContent = aantal[g];
    b.appendChild(telling);
    b.appendChild(document.createTextNode(' '));
    var stip = document.createElement('span');
    stip.className = 'mf-dot'; stip.setAttribute('aria-hidden','true');
    b.appendChild(stip);
    /* Tooltip uit de taalpagina: 'all' krijgt zijn eigen zin, de rest het sjabloon met
       het opschrift erin. Staat het sjabloon er niet, dan blijft de knop zonder tooltip. */
    var tipSjabloon = bar.getAttribute(g === 'all' ? 'data-tipall' : 'data-tip');
    if(tipSjabloon){
      b.title = tipSjabloon.replace('{x}', bar.getAttribute('data-'+g) || g).replace('{n}', aantal[g]);
    }
    /* De sleutelcitaten en 'alle citaten' horen bij de kopregel: die twee blijven altijd
       in beeld, de rollen zitten in een rij die open- en dichtklapt. Ze lopen ook in de
       stapreeks vooraan mee, los van de rollen. */
    (inKop ? kopKnoppen : groepKnoppen).push({ sleutel: g, knop: b });
    b.addEventListener('click', function(){ metOvergang(function(){ alleenAan(b); toon(g); }); });
    (inKop ? kopBar : bar).appendChild(b);
  });

  /* De herkomstbalk. Op een telefoon niet alle veertien landen maar de handvol dat meer
     dan één citaat levert; welke dat zijn staat als data-tonen op de balk, zodat de keuze
     in de taalbestanden ligt en niet hier. De andere landen blijven bereikbaar via 'alle
     citaten'. Er is bewust geen eigen 'alles'-knop: die staat in de balk erboven en zet
     ook deze balk weer uit, want alle drie de balken delen één selectie. */
  if(vlagBar){
    var tipVlag  = vlagBar.getAttribute('data-tipvlag') || '';
    var tipVlag1 = vlagBar.getAttribute('data-tipvlag1') || tipVlag;
    (vlagBar.getAttribute('data-tonen') || '').split(',')
      .map(function(x){ return x.trim(); })
      .filter(function(lc){ return lc && aantal['#'+lc]; })
      .forEach(function(lc){
        var n = aantal['#'+lc], naam = landNaam[lc] || lc;
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-pressed','false');
        // twee letters zeggen een schermlezer niets; die krijgt de volle landnaam
        b.setAttribute('aria-label', naam);
        var vv = document.createElement('span');
        vv.className = 'vlag'; vv.textContent = vlagVan[lc];
        b.appendChild(vv);
        var op = document.createElement('span');
        op.className = 'landcode'; op.textContent = landKort[lc] || lc;
        b.appendChild(op);
        /* Sinds de rij achter een schakelaar zit is er ruimte voor de telling, net als
           op de desktop: je ziet dan vooraf wat een tik oplevert. */
        var telling = document.createElement('span');
        telling.className = 'mf-count'; telling.textContent = n;
        b.appendChild(telling);
        var stip = document.createElement('span');
        stip.className = 'mf-dot'; stip.setAttribute('aria-hidden','true');
        b.appendChild(stip);
        b.title = (eenCitaat(n) ? tipVlag1 : tipVlag).replace('{x}', naam).replace('{n}', n);
        vlagKnoppen.push({ sleutel: '#'+lc, knop: b });
        b.addEventListener('click', function(){ metOvergang(function(){ alleenAan(b); toon('#'+lc); }); });
        vlagBar.appendChild(b);
      });
    /* En de landen zonder eigen knop samen in een restknop. */
    aantal['#*'] = Object.keys(aantal).filter(function(k){
      return k.charAt(0) === '#' && k !== '#*' && getoondeLanden.indexOf(k.slice(1)) === -1;
    }).reduce(function(som,k){ return som + aantal[k]; }, 0);
    if(aantal['#*']){
      var rb = document.createElement('button');
      rb.type = 'button';
      // eigen klasse: hij hoort niet in het raster van de vlagknoppen, hij vult de rest
      rb.className = 'landrest';
      rb.setAttribute('aria-pressed','false');
      var rt = document.createElement('span');
      rt.className = 'landcode'; rt.textContent = opschriftVan('#*');
      rb.appendChild(rt);
      var rtel = document.createElement('span');
      rtel.className = 'mf-count'; rtel.textContent = aantal['#*'];
      rb.appendChild(rtel);
      var rstip = document.createElement('span');
      rstip.className = 'mf-dot'; rstip.setAttribute('aria-hidden','true');
      rb.appendChild(rstip);
      vlagKnoppen.push({ sleutel: '#*', knop: rb });
      rb.addEventListener('click', function(){ metOvergang(function(){ alleenAan(rb); toon('#*'); }); });
      vlagBar.appendChild(rb);
    }
  }

  /* De brondocumenten, in dezelfde zeven groepen als op de desktop. */
  var DOCGROEPEN = ['gerecht','officieel','email','verklaring','publicatie','recensie','sociaal'];
  if(bronBar){
    DOCGROEPEN.forEach(function(d){
      if(!aantal['$'+d]) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-pressed','false');
      b.appendChild(document.createTextNode((bronBar.getAttribute('data-'+d) || d) + ' '));
      var telling = document.createElement('span');
      telling.className = 'mf-count'; telling.textContent = aantal['$'+d];
      b.appendChild(telling);
      b.appendChild(document.createTextNode(' '));
      var stip = document.createElement('span');
      stip.className = 'mf-dot'; stip.setAttribute('aria-hidden','true');
      b.appendChild(stip);
      var tipS = bar.getAttribute('data-tip');
      if(tipS){ b.title = tipS.replace('{x}', bronBar.getAttribute('data-'+d) || d)
                             .replace('{n}', aantal['$'+d]); }
      docKnoppen.push({ sleutel: '$'+d, knop: b });
      b.addEventListener('click', function(){ metOvergang(function(){ alleenAan(b); toon('$'+d); }); });
      bronBar.appendChild(b);
    });
  }

  /* De Wie-rij, zoals op de desktop: een zoekveld met daaronder een kolom naamknoppen,
     elk met het logo of portret van de kaart als klein rond beeld. Het grijze silhouet en
     de woordmerken uit data-initialen krijgen initialen. De lijst heeft een vaste hoogte en
     scrolt; zie #stemWie in m/stylesheet-v161.css. Geen lijntjes en geen uitvullen: het is
     een lijst en geen knoppenraster. */
  var wieBar = document.getElementById('stemWie');
  if(wieBar && wieVolgorde.length){
    var wieIni = (wieBar.getAttribute('data-initialen') || '').split(',').map(function(x){ return x.trim(); });
    var tipWie = wieBar.getAttribute('data-tipwie') || '';
    var tipWie1 = wieBar.getAttribute('data-tipwie1') || tipWie;
    var initialenVan = function(naam){
      var w = naam.replace(/\([^)]*\)/g, '').replace(/^(de|het) /i, '').split(/[\s-]+/)
                  .filter(function(x){ return x && !/^(van|der|de|den|ten|en|het|и|ван|дер|де|ден|тен|нидерландов)$/i.test(x); });
      if(!w.length) return '';
      return (w[0].charAt(0) + (w.length > 1 ? w[w.length-1].charAt(0) : w[0].charAt(1))).toUpperCase();
    };
    var kaal = function(s){ return s.normalize ? s.normalize('NFD').replace(/[\u0300-\u036f]/g, '') : s; };
    var zoekWie = document.createElement('input');
    zoekWie.type = 'search';
    zoekWie.className = 'wie-zoek';
    zoekWie.placeholder = wieBar.getAttribute('data-zoek') || '';
    zoekWie.setAttribute('aria-label', zoekWie.placeholder);
    wieBar.appendChild(zoekWie);
    var wieRaster = document.createElement('div');
    wieRaster.className = 'wie-raster';
    wieBar.appendChild(wieRaster);
    var taalWie = (document.documentElement.getAttribute('lang') || 'nl').slice(0,2);
    wieVolgorde.slice().sort(function(a, b){
      return wieInfo[a].sort.localeCompare(wieInfo[b].sort, taalWie, { sensitivity: 'base' });
    }).forEach(function(wk){
      var inf = wieInfo[wk], n = aantal['!'+wk];
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'wie-knop';
      b.setAttribute('aria-pressed','false');
      b.setAttribute('data-zoektekst', kaal((inf.naam + ' ' + inf.sort).toLowerCase()));
      var rond = document.createElement('span');
      rond.className = 'wie-beeld';
      rond.setAttribute('aria-hidden','true');
      var silhouet = inf.img && /sprite-flaticon/.test(inf.img.className);
      if(!inf.img || silhouet || wieIni.indexOf(wk) !== -1){
        rond.classList.add('wie-ini');
        rond.textContent = initialenVan(inf.naam);
      } else {
        /* Een kopie van het kaartbeeld, als geheel verkleind. De achtergrondkleur van een
           logo staat op mobiel inline op het beeld zelf, dus die gaat vanzelf mee. */
        var schaal = document.createElement('span');
        schaal.className = 'wie-schaal';
        /* De spritecoördinaten gelden op mobiel alleen binnen #citExtended; de kopie staat
           daarbuiten en neemt de berekende positie van het origineel dus letterlijk mee. */
        var kopie = inf.img.cloneNode(true), bs = getComputedStyle(inf.img);
        kopie.style.backgroundPosition = bs.backgroundPosition;
        kopie.style.backgroundSize = bs.backgroundSize;
        schaal.appendChild(kopie);
        rond.appendChild(schaal);
      }
      b.appendChild(rond);
      var op = document.createElement('span');
      op.className = 'wie-naam'; op.textContent = inf.lijst || inf.naam;
      b.appendChild(op);
      var telling = document.createElement('span');
      telling.className = 'mf-count'; telling.textContent = n;
      b.appendChild(telling);
      var stip = document.createElement('span');
      stip.className = 'mf-dot'; stip.setAttribute('aria-hidden','true');
      b.appendChild(stip);
      b.title = (eenCitaat(n) ? tipWie1 : tipWie).replace('{x}', inf.naam).replace('{n}', n);
      wieKnoppen.push({ sleutel: '!'+wk, knop: b });
      b.addEventListener('click', function(){ metOvergang(function(){ alleenAan(b); toon('!'+wk); }); });
      wieRaster.appendChild(b);
    });
    /* Vindt het zoekveld niets, dan staat er een regel in plaats van een leeg paneel: zo is te
       zien dat het zoeken werkte. De tekst staat als data-geen op de balk, want hij is
       taalgebonden; role=status laat een schermlezer hem voorlezen. */
    var wieLeeg = document.createElement('p');
    wieLeeg.className = 'wie-leeg';
    wieLeeg.setAttribute('role', 'status');
    wieLeeg.hidden = true;
    wieBar.appendChild(wieLeeg);
    zoekWie.addEventListener('input', function(){
      var q = kaal(zoekWie.value.trim().toLowerCase()), n = 0;
      [].slice.call(wieRaster.children).forEach(function(b){
        var past = (!q || b.getAttribute('data-zoektekst').indexOf(q) !== -1);
        b.style.display = past ? '' : 'none';
        if(past){ n++; }
      });
      wieLeeg.textContent = n ? '' : (wieBar.getAttribute('data-geen') || '');
      wieLeeg.hidden = !wieLeeg.textContent;
    });
  }

  /* De knoppenregels uitvullen. De knoppen wisselen sterk in tekstlengte, en dan
     eindigt elke regel op een andere plek en oogt de balk rafelig. Per regel wordt de
     overgebleven ruimte gelijk over de knoppen verdeeld, links en rechts evenveel.
     De slotregel wordt niet uitgevuld — die is bijna nooit vol — maar krijgt wel de
     padding van de regel erboven, want knoppen met even lange tekst horen even breed
     te zijn, ongeacht op welke regel ze staan. */
  /* ookEenRegel: staan alle knoppen op één regel, vul die dan toch uit. Dat is de
     herkomstbalk: vijf knoppen van bijna gelijke breedte laten anders een gat rechts
     open, terwijl de regels van de sprekerbalk erboven wel tot in de kantlijn lopen. */
  function vulRegelsUit(balk, ookEenRegel, grens, sel){
    if(!balk) return;
    var alle = [].slice.call(balk.querySelectorAll(sel || 'button'));
    if(!alle.length) return;
    alle.forEach(function(b){ b.style.paddingLeft=''; b.style.paddingRight=''; });
    /* Alleen meten wat in beeld staat: sinds de rijen achter een schakelaar zitten,
       staan er ook dichtgeklapte knoppen in een balk, en die zouden met hun breedte
       van nul de regelindeling in de war sturen. */
    var knoppen = alle.filter(function(b){ return b.offsetParent; });
    if(!knoppen.length) return;
    var rijen=[], rij=[], vorige=null;
    knoppen.forEach(function(b){
      var top = Math.round(b.offsetTop);
      if(vorige !== null && top !== vorige){ rijen.push(rij); rij=[]; }
      rij.push(b); vorige = top;
    });
    if(rij.length) rijen.push(rij);
    if(rijen.length < 2 && !ookEenRegel) return;
    var stijl = getComputedStyle(balk);
    var gat = parseFloat(stijl.columnGap || stijl.gap) || 0;
    var binnen = balk.clientWidth - parseFloat(stijl.paddingLeft) - parseFloat(stijl.paddingRight);
    rijen.forEach(function(r, i){
      /* Ook een slotregel met één knop vullen we uit: een blok waarvan drie regels tot in
         de kantlijn lopen en de vierde halverwege ophoudt, oogt onaf. Die ene knop wordt
         dan breed, maar hij sluit het blok wel netjes af. */
      var som = 0;
      r.forEach(function(b){ som += b.getBoundingClientRect().width; });
      var over = binnen - som - gat*(r.length-1);
      if(over < 2) return;
      // een pixel marge laten staan, anders duwt afronding de laatste knop een regel omlaag
      /* De ruimte gaat naar de binnenranden en niet naar de buitenste: de eerste knop van
         een regel houdt links zijn gewone opvulling en de laatste rechts. Anders krijgt elke
         regel een andere inspringing — de kopregel heeft twee knoppen op de eerste regel en
         drie op de tweede, dus daar hield de tweede regel meer over — en begint de tekst in
         Sleutelcitaten op een andere kantlijn dan die in Spreker. Er zijn zo twee vakken
         minder om over te verdelen; een eenzame knop heeft geen binnenrand en houdt de
         oude verdeling over twee kanten. */
      var vakken = r.length > 1 ? (r.length*2 - 2) : 2;
      var erbij = Math.floor(((over-1)/vakken)*100)/100;
      /* De grens hieronder is een maat voor hoe ver een knop wordt opgerekt, en die maat
         verandert niet met de manier van verdelen: hij blijft dus op de oude rekensom. */
      var breedteToename = Math.floor(((over-1)/(r.length*2))*100)/100;
      /* Op een telefoon staan er soms maar twee knoppen op een regel, en dan zou het
         uitvullen ze tot banners oprekken: tientallen pixels padding om een woord van tien
         letters. Boven een bescheiden grens laten we de regel dus links staan; een rafelige
         rechterkant is daar het kleinere kwaad. */
      // een eenzame knop mag zover uitrekken als nodig; bij twee of meer houdt de grens
      if(r.length > 1 && breedteToename > (grens || 30)) return;
      var terug = r.map(function(b){ return [b.style.paddingLeft, b.style.paddingRight]; });
      r.forEach(function(b, j){
        /* Links en rechts apart uitlezen: sinds de knoppen links een halve pixel meer
           opvulling hebben dan rechts, zou één maat voor allebei er per knop een halve
           pixel bij optellen — en dan past de regel niet meer, valt hij om en draait de
           controle hieronder het hele uitvullen weer terug. */
        var cs = getComputedStyle(b);
        var pl = parseFloat(cs.paddingLeft), pr = parseFloat(cs.paddingRight);
        var buitenLinks = (r.length > 1 && j === 0);
        var buitenRechts = (r.length > 1 && j === r.length-1);
        b.style.paddingLeft = (buitenLinks ? pl : pl+erbij)+'px';
        b.style.paddingRight = (buitenRechts ? pr : pr+erbij)+'px';
      });
      /* Duwt de afronding er toch een knop uit, dan draaien we deze regel terug: een
         eenzame knop op een eigen regel oogt slechter dan een iets krappere regel. */
      if(telRijen(knoppen) > rijen.length){
        r.forEach(function(b,j){
          b.style.paddingLeft = terug[j][0];
          b.style.paddingRight = terug[j][1];
        });
      }
    });
  }
  /* Knoppen van gelijke breedte, een vast aantal per regel. De sprekersrij gebruikt dit:
     acht knoppen in twee kolommen leest rustiger dan vier regels van wisselende lengte.
     Hoeveel er op een regel staan zegt data-perrij op de balk; daaruit volgt de breedte,
     zodat de regel precies vol is. Past dat aantal niet, dan zakt het tot het wel kan. */
  function gelijkeBreedte(balk, perRij, sel){
    if(!balk || !perRij) return;
    var knoppen = [].slice.call(balk.querySelectorAll(sel || 'button'));
    if(!knoppen.length) return;
    knoppen.forEach(function(b){ b.style.width=''; b.style.paddingLeft=''; b.style.paddingRight=''; });
    var inBeeld = knoppen.filter(function(b){ return b.offsetParent; });
    if(!inBeeld.length) return;
    var breedste = 0;
    inBeeld.forEach(function(b){
      var w = b.getBoundingClientRect().width;
      if(w > breedste) breedste = w;
    });
    var stijl = getComputedStyle(balk);
    var gat = parseFloat(stijl.columnGap || stijl.gap) || 0;
    var binnen = balk.clientWidth - parseFloat(stijl.paddingLeft) - parseFloat(stijl.paddingRight);
    var n = Math.min(perRij, knoppen.length), breed = 0;
    while(n > 1){
      breed = (binnen - gat*(n-1) - 1)/n;
      if(breed >= breedste) break;
      n--;
    }
    if(n < 2 || breed < breedste) return;
    breed = Math.floor(breed*100)/100;
    knoppen.forEach(function(b){ b.style.width = breed+'px'; });
    /* Controleren of het ook echt zo valt; bij een andere afronding halen we er nog een
       pixel af en kijken opnieuw. */
    for(var poging=0; poging<3; poging++){
      var eerste=0, top=Math.round(inBeeld[0].offsetTop);
      inBeeld.forEach(function(b){ if(Math.round(b.offsetTop)===top) eerste++; });
      if(eerste >= n || inBeeld.length < n) break;
      breed = Math.floor((breed-1)*100)/100;
      if(breed < breedste) break;
      knoppen.forEach(function(b){ b.style.width = breed+'px'; });
    }
    return { breed: breed, perRij: n, gat: gat, binnen: binnen, aantal: knoppen.length };
  }

  function telRijen(knoppen){
    var gezien={}, n=0;
    knoppen.forEach(function(b){
      var t = Math.round(b.offsetTop);
      if(!(t in gezien)){ gezien[t]=1; n++; }
    });
    return n;
  }
  /* De kopregel is een raster van twee gelijke helften: het opschrift en de pil met de
     huidige keuze boven, de schakelaar en 'alle citaten' eronder. Flexbox alleen kreeg dat
     niet gelijk — de pil naast het opschrift hield meer dan zijn helft, ook met een
     flex-basis van nul — dus de helften worden hier gemeten en vastgezet. Past de breedste
     pil niet in een halve regel, dan laten we de verdeling toch aan flexbox over: liever
     drie ongelijke pillen dan een opschrift dat uit zijn pil loopt. */
  function meetKopregel(){
    if(!kopBar) return;
    var pillen = [].slice.call(kopBar.querySelectorAll(':scope > button'));
    if(!pillen.length) return;
    var opschrift = kopBar.querySelector('.kies-label');
    var st = getComputedStyle(kopBar);
    var gat = parseFloat(st.columnGap || st.gap) || 0;
    var binnen = kopBar.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight);
    /* Een pixel eraf, anders duwt het afronden de tweede pil naar een eigen regel. */
    var breed = Math.floor(((binnen - gat - 1) / 2) * 100) / 100;
    /* De pillen even los van hun flexverdeling om hun eigen breedte te kunnen meten. */
    pillen.forEach(function(b){ b.style.flex = 'none'; b.style.width = 'max-content'; });
    var breedste = 0;
    pillen.forEach(function(b){
      var w = b.getBoundingClientRect().width;
      if(w > breedste) breedste = w;
    });
    var vast = (breed >= breedste) ? ('0 0 ' + breed + 'px') : '';
    pillen.forEach(function(b){ b.style.width = ''; b.style.flex = vast; });
    if(opschrift){ opschrift.style.flex = vast; }
  }
  function vulBalkenUit(){
    meetKopregel();
    meetOverig();
    /* Alleen het blokje schakelaars krijgt ronde buitenhoeken, zodat die drie samen als
       één ding lezen; de pillen in de kopregel staan los en zijn rondom rond. hoekenBij
       bepaalt zelf welke knop op welke hoek staat, dus het blijft kloppen als een taal de
       regels anders laat vallen. */
    hoekenBij(kopBar, '.kop-overig button');
    if(typeof openPaneel !== 'undefined' && openPaneel){ meetPaneel(openPaneel); }
    else { vulRegelsUit(bar); }
    bouwMediaSchakelaar();
    meetMedia();
  }
  vulBalkenUit();
  /* De mediafilter bouwt zijn knoppen vanuit een inline script dat op DOMContentLoaded
     draait; dit bestand staat met defer in de head en is dus eerder klaar. Daarom nog
     een ronde zodra die knoppen bestaan. Webletters die later binnenkomen veranderen
     de tekstbreedtes, vandaar ook de fonts-haak. */
  document.addEventListener('DOMContentLoaded', vulBalkenUit);
  window.addEventListener('resize', vulBalkenUit);
  if(document.fonts && document.fonts.ready && document.fonts.ready.then){
    document.fonts.ready.then(vulBalkenUit);
  }

  /* Jaarselectie: op een telefoon geen staafdiagram maar gewone filterpillen, vijf op een
     regel, met het jaartal, de telling en het bolletje — precies de vorm van de spreker- en
     landenrijen erboven. De staafjes stonden er mooi, maar op deze breedte werden ze zestien
     pixels smal en moesten ze het hebben van rechtopstaande cijfers, schuine streepjes naar
     drie ijkjaren en een asonderbreking voor de stille jaren: veel tekens om te ontcijferen
     op een klein scherm, en trefvlakken van zestien pixels breed. De stilte tussen 2000 en
     2014 is hier daardoor niet meer af te lezen; die blijft op de desktop staan, waar de
     balk er de ruimte voor heeft. */
  var tijdlijn = document.getElementById('stemTijdlijn');
  if(tijdlijn){
    var jaren = Object.keys(aantal).filter(function(k){ return k.charAt(0)==='@'; })
                      .map(function(k){ return parseInt(k.slice(1),10); })
                      .sort(function(a,b){ return a-b; });
    var jaarSjabloon = tijdlijn.getAttribute('data-titel') || '{n}';
    // Eén citaat vraagt om enkelvoud; staat die variant er niet, dan blijft het meervoud.
    var jaarSjabloonEen = tijdlijn.getAttribute('data-titel1') || jaarSjabloon;
    jaren.forEach(function(jr){
      var n = aantal['@' + jr];
      if(!n) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-pressed', 'false');
      b.title = (eenCitaat(n) ? jaarSjabloonEen : jaarSjabloon).replace('{j}', jr).replace('{n}', n);
      b.setAttribute('aria-label', b.title);
      b.appendChild(document.createTextNode(jr + ' '));
      var telling = document.createElement('span');
      telling.className = 'mf-count';
      telling.textContent = n;
      b.appendChild(telling);
      b.appendChild(document.createTextNode(' '));
      var stip = document.createElement('span');
      stip.className = 'mf-dot';
      stip.setAttribute('aria-hidden', 'true');
      b.appendChild(stip);
      jaarKnoppen.push({ sleutel: '@' + jr, knop: b });
      b.addEventListener('click', function(){
        metOvergang(function(){ alleenAan(b); toon('@' + jr); });
      });
      tijdlijn.appendChild(b);
    });
  }

  /* Vier rijen achter vier schakelaars in de kopregel, waarvan er hooguit een openstaat.
     Bij het laden staat er geen enkele open: de jaarstaven zijn wel een mooi plaatje van de
     stilte tussen 2000 en 2014, maar op een telefoon vullen ze een strook die het blok
     drukker maakt dan nodig. Wie ze wil zien, tikt op Jaar. */
  var OMLAAG = '4.5,6.5 10,13.5 15.5,6.5';
  /* Zelfde volgorde als op de desktop: spreker, wie, jaar, land, brondocument. */
  var PANELEN = [
    /* De sprekerpillen staan in een raster van twee kolommen en de landen in een van drie;
       de lijntjes wijzen dus naar de kolommen en niet naar elke pil (eersteRij). */
    /* railBij -1: halverwege komt de rail door het afronden op halve pixels op 15,5px onder
       de schakelaar uit; deze pixel legt hem op 14,5px, dezelfde hoogte als bij de tijdlijn,
       zodat de rail niet verspringt als je van rij wisselt. Met de bovenpadding van 24px in
       de stylesheet zijn de stam boven de rail en de spaken eronder dan allebei 14,5px. */
    { el: bar,      attr: 'data-kopspreker', lijnen: true, eersteRij: true, railBij: -1,
      kolomlijnen: true },
    /* Wie direct na Spreker: eerst de groep, dan de persoon of instelling. In twee rijen van
       twee staan die twee zo samen bovenaan. Geen lijntjes en geen meting: het is een lijst. */
    { el: wieBar,   attr: 'data-kopwie', geenMeting: true },
    /* De jaarrij is nu net zo'n knoppenraster als de twee andere: vijf pillen op een regel,
       dus dezelfde lijntjes en dezelfde rail. */
    { el: tijdlijn, attr: 'data-kopjaar', lijnen: true, eersteRij: true, railBij: -1,
      kolomlijnen: true },
    { el: vlagBar,  attr: 'data-kopland',    lijnen: true, eersteRij: true, railBij: -1,
      kolomlijnen: true },
    { el: bronBar,  attr: 'data-kopdoc'     }
  ].filter(function(q){ return q.el && q.el.querySelector('button'); });
  var openPaneel = null;
  /* De pil 'Overige filters' met het vakje waarin de drie rijknoppen zitten; overigQ is
     de beschrijving waarmee tekenLijnen() de lijntjes ernaartoe trekt. */
  var overigVak = null, overigKnop = null, overigQ = null, overigOpen = false;

  /* Alle rijen vullen tot in de kantlijn uit, ook als er maar twee knoppen op staan: op
     een telefoon zijn de rijen kort en oogt een rafelige rechterkant slordiger dan een
     knop met wat extra lucht erin. De grens van 30px houdt het binnen de perken. */
  /* De vier buitenhoeken van een raster ronder maken, zodat de knoppen samen als één blok
     lezen. Welke knop op welke hoek staat hangt van de regelval af, dus dat bepalen we na
     het meten en niet met een vaste regel in de stylesheet. */
  function hoekenBij(balk, sel){
    /* Eerst bij álle knoppen weghalen en pas daarna binnen de selectie opnieuw zetten:
       een knop die deze ronde buiten de selectie valt — de pil met de huidige keuze — zou
       anders een ronding uit een eerdere ronde houden. */
    var alle = [].slice.call(balk.querySelectorAll('button'));
    alle.forEach(function(b){ b.classList.remove('hoek-lb','hoek-rb','hoek-lo','hoek-ro'); });
    var bs = sel ? alle.filter(function(b){ return b.matches(sel); }) : alle;
    var zicht = bs.filter(function(b){ return b.offsetParent; });
    if(!zicht.length) return;
    var rijen = {};
    zicht.forEach(function(b){ var k = Math.round(b.offsetTop); (rijen[k] = rijen[k] || []).push(b); });
    var sleutels = Object.keys(rijen).map(Number).sort(function(a,b){ return a-b; });
    var eerste = rijen[sleutels[0]], laatste = rijen[sleutels[sleutels.length-1]];
    eerste[0].classList.add('hoek-lb');
    eerste[eerste.length-1].classList.add('hoek-rb');
    laatste[0].classList.add('hoek-lo');
    laatste[laatste.length-1].classList.add('hoek-ro');
  }

  /* Dunne verbindingslijntjes van een schakelaar naar wat er bij het openklappen onder
     verschijnt, zoals op de desktop: recht omlaag uit de pil, dan een horizontale rail, en
     van die rail per doel een kort pootje. Op een telefoon is de strook lucht krapper, dus
     de maten zijn kleiner; de opbouw is dezelfde.
     De laag ligt in het paneel zelf en steekt met een negatieve top de kopregel in: die twee
     vakken sluiten naadloos op elkaar aan, dus de lijntjes lopen door een doorlopend grijs
     vlak. Ze vangen geen muis, dus tikken gaat er gewoon doorheen. Opnieuw tekenen hoort bij
     elke meting, want de knoppen verspringen met de schermbreedte. */
  function tekenLijnen(q){
    var laag = q.laag;
    if(!laag){
      laag = document.createElementNS('http://www.w3.org/2000/svg','svg');
      laag.setAttribute('class','paneel-lijnen');
      laag.setAttribute('aria-hidden','true');
      q.el.insertBefore(laag, q.el.firstChild);
      q.laag = laag;
    }
    while(laag.firstChild){ laag.removeChild(laag.firstChild); }
    laag.style.display = 'none';
    if(!q.knop) return;
    var doelen = [].slice.call(q.el.querySelectorAll(q.doelen || 'button'));
    if(!doelen.length) return;
    /* Alles wordt gemeten met getBoundingClientRect en omgerekend naar dezelfde nulhoek:
       de linkerbovenhoek van het binnenwerk van het paneel, waar de tekenlaag begint.
       Niet met offsetLeft/offsetTop, want die tellen vanaf de dichtstbijzijnde geplaatste
       voorouder en dat is voor de staafjes de balk eromheen. */
    var vak = q.el.getBoundingClientRect();
    var rand = getComputedStyle(q.el);
    var nulX = vak.left + (parseFloat(rand.borderLeftWidth) || 0);
    var nulY = vak.top + (parseFloat(rand.borderTopWidth) || 0);
    var punten = doelen.map(function(d){
      var r = d.getBoundingClientRect();
      return { x: r.left + r.width/2 - nulX, y: r.top - nulY,
               links: r.left - nulX, rechts: r.right - nulX, onder: r.bottom - nulY };
    });
    var alleP = punten;
    /* Op een telefoon staan de pillen in een raster van twee of drie kolommen. Dan wijst
       een lijn niet naar elke knop maar naar elke kolom: alleen de knoppen op de bovenste
       regel zijn doel, en dat zijn er precies zoveel als er kolommen zijn. De lijnen komen
       zo van boven het raster binnen en kruisen niets. */
    if(q.eersteRij){
      var bovenste = Math.round(punten[0].y);
      punten.forEach(function(p){ if(Math.round(p.y) < bovenste) bovenste = Math.round(p.y); });
      punten = punten.filter(function(p){ return Math.round(p.y) === bovenste; });
    }
    /* Een rij pillen hoort anders op één regel te staan: valt hij om, dan blijven de
       lijntjes weg, want een lijn naar de tweede regel zou dwars over de eerste lopen. De
       tijdlijn slaat die eis over (eenRij:false): daar staat alles per definitie naast
       elkaar. */
    if(q.eenRij !== false && !q.eersteRij){
      for(var i=1; i<punten.length; i++){
        if(Math.round(punten[i].y) !== Math.round(punten[0].y)) return;
      }
    }
    var kr = q.knop.getBoundingClientRect();
    var x0 = kr.left + kr.width/2 - nulX;
    var y0 = kr.bottom - nulY;
    function halve(v){ return Math.round(v) + 0.5; }
    /* De rail ligt halverwege tussen de schakelaar en de bovenkant van wat eronder staat.
       Bij een rij pillen is dat de rij zelf; bij de tijdlijn de balk met de staafjes
       (railVlak), en niet de langste staaf: dan zou de rail per telling verspringen. */
    var vlak = q.railVlak ? q.el.querySelector(q.railVlak) : null;
    var hoogste;
    if(vlak){ hoogste = vlak.getBoundingClientRect().top - nulY; }
    else {
      hoogste = punten[0].y;
      punten.forEach(function(p){ if(p.y < hoogste) hoogste = p.y; });
    }
    var rail = halve((hoogste - y0) / 2) + (q.railBij || 0);
    /* Staat de schakelaar niet vlak boven de rij, dan is de afstand veel groter dan de twee
       stroken padding ertussen en zou de lijn over andere knoppen lopen. Dan liever niets. */
    var diepst = 0;
    punten.forEach(function(p){ if(p.y > diepst) diepst = p.y; });
    if(diepst - y0 < 6 || diepst - y0 > (q.maxDiepte || 40)) return;
    /* Waar een pootje eindigt. Normaal op zijn doel: de bovenkant van de pil. De tijdlijn
       doet het anders (pootje): daar krijgt elk jaar een even lang, kort pootje onder de
       rail. Een lijn die tot op de staaf doorloopt is namelijk het langst waar de staaf het
       kortst is, en dan loopt de hoeveelheid grijs tegengesteld aan de waarde eronder. */
    function eind(p){ return (q.pootje ? rail + q.pootje : p.y - y0).toFixed(2); }
    laag.style.left = '0';
    laag.style.top = y0 + 'px';
    laag.style.width = q.el.clientWidth + 'px';
    var laagst = diepst;
    if(q.kolomlijnen){ alleP.forEach(function(p){ if(p.y > laagst) laagst = p.y; }); }
    laag.style.height = (q.pootje ? rail + q.pootje + 1 : laagst - y0) + 'px';
    laag.style.display = '';
    /* Alle aftakkingen op een rij: elk doel hangt onder de rail, de stam naar de schakelaar
       staat erboven. Door de stam als gewone aftakking mee te nemen loopt de rail vanzelf
       door tot onder de schakelaar, ook als die links of rechts naast de rij staat — bij de
       sprekerpillen op een telefoon is dat zo, en daar hing de stam eerst los van de rail.
       De twee buitenste takken krijgen een boogje; wat ertussen ligt is een T-splitsing en
       blijft haaks. */
    var takken = punten.map(function(p){ return { x: halve(p.x), y: parseFloat(eind(p)) }; });
    /* Valt de stam op een pixel of twee na samen met een pootje (twee rijen van twee onder
       'Overige filters': de schakelaar en de linkerkolom zijn even breed), dan legt die
       ene pixel een knikje in de lijn: de stam boog af naar de rail en het pootje vertrok
       er een pixel naast. De stam neemt dan de x van dat pootje over. */
    var stamX = halve(x0);
    takken.forEach(function(t){ if(Math.abs(t.x - stamX) < 2){ stamX = t.x; } });
    takken.push({ x: stamX, y: 0 });
    takken.sort(function(a, b){ return a.x - b.x; });
    var L = takken[0], R = takken[takken.length - 1];
    /* Staan er aan een buitenkant twee takken op dezelfde x (de stam en een pootje), dan
       loopt daar één lijn door de rail heen. */
    var doorLinks = takken.length > 2 && takken[1].x === L.x && R.x !== L.x;
    var doorRechts = takken.length > 2 && takken[takken.length - 2].x === R.x && R.x !== L.x;
    /* De straal van de twee buitenbochten. Stond op 2,5px (te blokkerig) en is in
       september 2026 eerst op 6 en daarna op 4,5px gezet. */
    var r = Math.min(4.5, (R.x - L.x) / 2);
    var tekening = [];
    if (R.x - L.x < 2) {
      /* Alle takken liggen op vrijwel dezelfde x: één doel, recht onder zijn schakelaar.
         Dan hoort er één rechte lijn te staan en geen rail. Met een rail legt het afronden
         op halve pixels de stam en het pootje soms een pixel uit elkaar, en dat zie je als
         een knikje halverwege de lijn. De x van de diepste tak wint, want de kolomlijntjes
         hieronder hangen daar ook aan. */
      var diep = takken[0], boven = takken[0].y, onder = takken[0].y;
      takken.forEach(function(t){
        if(t.y > diep.y) diep = t;
        if(t.y < boven) boven = t.y;
        if(t.y > onder) onder = t.y;
      });
      tekening.push('M' + diep.x + ' ' + boven + 'V' + onder);
    } else if (doorLinks || doorRechts) {
      /* De stam valt samen met een buitenste pootje: die twee worden één doorgaande lijn
         en de rail takt er haaks van af, zonder boogje aan die kant. */
      var lx = L.x, rx = R.x;
      var zijL = takken.filter(function(t){ return t.x === lx; });
      var zijR = takken.filter(function(t){ return t.x === rx; });
      var pad = '';
      if(doorLinks){
        pad += 'M' + lx + ' ' + Math.min.apply(null, zijL.map(function(t){ return t.y; })) +
               'V' + Math.max.apply(null, zijL.map(function(t){ return t.y; })) + 'M' + lx + ' ' + rail;
      } else {
        pad += 'M' + lx + ' ' + L.y + 'V' + (rail + (L.y > rail ? r : -r)) +
               'Q' + lx + ' ' + rail + ' ' + (lx + r) + ' ' + rail;
      }
      if(doorRechts){
        pad += 'H' + rx + 'M' + rx + ' ' + Math.min.apply(null, zijR.map(function(t){ return t.y; })) +
               'V' + Math.max.apply(null, zijR.map(function(t){ return t.y; }));
      } else {
        pad += 'H' + (rx - r) + 'Q' + rx + ' ' + rail + ' ' + rx + ' ' + (rail + (R.y > rail ? r : -r)) +
               'V' + R.y;
      }
      tekening.push(pad);
      takken = takken.filter(function(t){ return t.x !== lx && t.x !== rx; });
      takken.unshift(L); takken.push(R);
    } else if (r >= 1) {
      tekening.push('M' + L.x + ' ' + L.y +
                    'V' + (rail + (L.y > rail ? r : -r)) +
                    'Q' + L.x + ' ' + rail + ' ' + (L.x + r) + ' ' + rail +
                    'H' + (R.x - r) +
                    'Q' + R.x + ' ' + rail + ' ' + R.x + ' ' + (rail + (R.y > rail ? r : -r)) +
                    'V' + R.y);
    } else {
      tekening.push('M' + L.x + ' ' + L.y + 'V' + rail + 'H' + R.x + 'V' + R.y);
    }
    takken.slice(1, -1).forEach(function(t){
      tekening.push('M' + t.x + ' ' + rail + 'V' + t.y);
    });
    /* In een raster loopt de boom door tussen de regels: boven elke pil een kort lijntje
       naar de regel erboven. Welke pil daar de aanhechting is bepaalt de linkerrand van de
       onderste: die valt binnen precies één pil van de regel erboven. Zo krijgt een brede
       pil die twee kolommen beslaat, zoals 'Overige landen', maar één lijn en niet uit elke
       kolom erboven een. Het lijntje staat op het midden van de ónderste pil: in een raster
       van gelijke breedtes is dat hetzelfde punt als het midden van de pil erboven, maar
       staat er een brede pil boven twee smalle, dan wijst het zo naar allebei die smalle in
       plaats van twee keer naar hetzelfde punt ertussenin. */
    if(q.kolomlijnen){
      var regels = {};
      alleP.forEach(function(p){ var k = Math.round(p.y); (regels[k] = regels[k] || []).push(p); });
      var keys = Object.keys(regels).map(Number).sort(function(a,b){ return a-b; });
      for(var ri=1; ri<keys.length; ri++){
        var boven = regels[keys[ri-1]];
        regels[keys[ri]].forEach(function(onder){
          for(var bi=0; bi<boven.length; bi++){
            var b = boven[bi];
            if(onder.links + 0.5 >= b.links && onder.links + 0.5 <= b.rechts){
              /* min y0: de tekenlaag begint bij de onderkant van de schakelaar en niet bij
                 de bovenkant van het paneel, dus alle y's moeten naar die hoek toe. */
              tekening.push('M' + halve(onder.x) + ' ' + (b.onder - y0).toFixed(2) +
                            'V' + (onder.y - y0).toFixed(2));
              return;
            }
          }
        });
      }
    }
    var pad = document.createElementNS('http://www.w3.org/2000/svg','path');
    pad.setAttribute('d', tekening.join(''));
    laag.appendChild(pad);
  }

  /* Eerst de breedtes, dan pas de lijnen: gelijkeBreedte en vulRegelsUit verzetten de
     knoppen nog, en tekende je de lijnen daarvoor, dan stonden ze op de posities van vóór
     het uitvullen — de spaken kwamen dan naast hun pil uit. */
  function meetPaneel(q){
    meetBreedtes(q);
    if(q.lijnen){ tekenLijnen(q); }
  }
  function meetBreedtes(q){
    if(q.geenMeting) return;
    var per = parseInt(q.el.getAttribute('data-perrij'), 10);
    if(!per){ vulRegelsUit(q.el, true); return; }
    if(q.el === vlagBar){
      /* De vlagknoppen vormen een raster van gelijke breedte; de restknop staat daar
         buiten, want zijn opschrift is een woord en geen landcode. Hij krijgt wat er op
         zijn regel overblijft, zodat die regel toch tot in de kantlijn loopt. */
      var rest = q.el.querySelector('button.landrest');
      var maat = gelijkeBreedte(q.el, per, 'button:not(.landrest)');
      if(rest && maat){
        var opLaatste = maat.aantal % maat.perRij;
        rest.style.width = ((opLaatste === 0 ? maat.binnen
                                             : maat.binnen - opLaatste*(maat.breed+maat.gat)) - 1) + 'px';
      }
      hoekenBij(q.el);
      return;
    }
    gelijkeBreedte(q.el, per);
    hoekenBij(q.el);
  }
  function zetPaneel(q){
    openPaneel = q;
    /* Staat er niets open, dan is de kopregel zelf de onderkant van het kader en moet hij
       dat kader ook sluiten: anders eindigt het grijze vlak in een rand die er niet is. */
    kopBar.classList.toggle('kop-dicht', !q);
    PANELEN.forEach(function(r){
      var aan = (r === q);
      r.el.style.display = aan ? '' : 'none';
      /* Een paneel dat één keer open is geweest, houdt de klasse paneel-geladen. De portretjes
         en logo's in het Wie-paneel (samen ruim 300 kB) hangen daaraan in de stylesheet, zodat
         ze pas worden opgehaald als iemand dat paneel opent (29 nov 2026). */
      if(aan){ r.el.classList.add('paneel-geladen'); }
      if(r.knop){
        r.knop.setAttribute('aria-expanded', aan ? 'true' : 'false');
        r.knop.title = kopBar.getAttribute(aan ? 'data-dicht' : 'data-open') || '';
        /* De chevron draait via aria-expanded in de stylesheet (.paneel-pijl). */
      }
    });
    /* Pas meten als élke rij op zijn nieuwe stand staat, en niet binnen de lus hierboven.
       De tijdlijn staat als laatste in de HTML: meet je hem terwijl de rij die net nog
       openstond nog zichtbaar is, dan staat hij op dat moment een rij te laag en valt de
       afstand tot zijn schakelaar buiten de marge, waarna de lijntjes wegvallen. */
    if(q){ meetPaneel(q); }
    /* Het blok is hoger of lager geworden zonder dat er gescrold is, dus de kopregel van
       de lijst staat ergens anders; opnieuw bepalen of de meelopende baan hoort uit te
       rollen. */
    kijkKop();
  }
  /* Staat er een filter aan dat in een dichte rij zit, dan gaat die rij open: anders
     toont de bediening geen enkele gekozen knop terwijl de lijst wel gefilterd is. */
  function paneelBijFilter(){
    var q = null;
    PANELEN.forEach(function(r){
      if(r.el.querySelector('button[aria-pressed="true"]')){ q = r; }
    });
    if(q && q !== openPaneel){
      /* De drie rijen zitten zelf ook achter een schakelaar; die moet dus eerst open. */
      if(!overigOpen){ zetOverig(true); }
      zetPaneel(q);
    }
  }
  /* Een schakelaar waarvan de rij het gekozen filter bevat, krijgt de klasse heeft-keuze, en de
     pil 'Overige filters' krijgt hem zodra een van de rijen erachter de keuze draagt. De
     stylesheet geeft die klasse de gekozen kleur zolang de schakelaar dicht is: klapt iemand
     alles dicht, dan blijft te zien dat er gefilterd wordt. */
  function markeerKeuze(){
    var ergens = false;
    PANELEN.forEach(function(r){
      var heeft = !!r.el.querySelector('button[aria-pressed="true"]');
      if(heeft){ ergens = true; }
      if(r.knop){ r.knop.classList.toggle('heeft-keuze', heeft); }
    });
    if(overigKnop){ overigKnop.classList.toggle('heeft-keuze', ergens); }
  }

  /* De drie schakelaars staan sinds september 2026 niet meer los in de kopregel maar
     achter één pil, 'Overige filters'. Op een telefoon telde die regel anders vijf
     knoppen naast elkaar — de sleutelcitaten, alle citaten en drie schakelaars — en dat
     was meer bediening dan lijst. Nu staat er eerst wat je ziet, en pas daarachter wat
     je verder kunt kiezen. */
  function zetOverig(aan){
    overigOpen = !!aan;
    overigVak.style.display = overigOpen ? '' : 'none';
    overigKnop.setAttribute('aria-expanded', overigOpen ? 'true' : 'false');
    overigKnop.title = kopBar.getAttribute(overigOpen ? 'data-dicht' : 'data-open') || '';
    /* Gaat de pil dicht, dan verdwijnt ook de rij die eronder openstond: hij zou anders
       onder een schakelaar hangen die niet meer in beeld is. */
    if(!overigOpen){ zetPaneel(null); }
    else { meetOverig(); }
    /* De onderste regel van het blok is een andere geworden, dus de ronde buitenhoeken ook. */
    hoekenBij(kopBar, '.kop-overig button');
    kijkKop();
  }
  function meetOverig(){
    if(!overigOpen || !overigVak) return;
    /* Vier schakelaars (sinds de Wie-rij erbij kwam) passen niet op één regel: de vierde
       viel als brede knop op een eigen regel. Nu twee rijen van twee, even breed, in
       dezelfde kolommen als de kopregel erboven. */
    gelijkeBreedte(overigVak, 2);
    tekenLijnen(overigQ);
  }

  if(kopBar && PANELEN.length){
    /* Boven de knoppen stond een zin van twee regels die uitlegde wat er allemaal te
       filteren viel. Daar is een kort opschrift voor in de plaats gekomen, vlak vóór de
       pil met de huidige keuze: 'Kies een filter:'. De alinea zelf blijft in de HTML
       staan met de oude zin erin, zodat een bezoeker zonder javascript — die geen enkele
       knop krijgt — nog wel leest waar de lijst over gaat; hier verhuist hij naar het
       grijze kader en krijgt hij het korte opschrift. */
    var uitleg = document.getElementById('stemUitleg');
    if(uitleg){
      uitleg.className = 'kies-label';
      uitleg.removeAttribute('style');
      var kies = kopBar.getAttribute('data-kies');
      if(kies){ uitleg.textContent = kies; }
      kopBar.insertBefore(uitleg, kopBar.firstChild);
    }
    /* De eerste regel toont wat je nú ziet: het opschrift met daarachter de pil van de
       sleutelcitaten. 'Alle citaten' en de schakelaar naar de overige filters horen op de
       regel daaronder; een onzichtbaar blokje over de volle breedte dwingt die overgang
       af. Het blokje komt dus vóór 'alle citaten' te staan en niet achter de twee. */
    var breek = document.createElement('span');
    breek.className = 'kop-breek';
    breek.setAttribute('aria-hidden', 'true');
    var alleKnop = null;
    kopKnoppen.forEach(function(x){ if(x.sleutel === 'all'){ alleKnop = x.knop; } });
    kopBar.insertBefore(breek, alleKnop || null);

    /* De schakelaar naar de overige filters, met daarachter het vakje waarin de drie
       rijknoppen zitten. Dat vakje is de 'rij' waar de lijntjes naartoe wijzen, precies
       zoals een paneel dat is voor zijn eigen schakelaar. */
    overigVak = document.createElement('div');
    overigVak.className = 'kop-overig';
    overigVak.id = 'stemOverig';
    overigQ = { el: overigVak, lijnen: true, eersteRij: true, kolomlijnen: true, railBij: -1 };
    overigKnop = document.createElement('button');
    overigKnop.type = 'button';
    overigKnop.className = 'paneel-knop';
    overigKnop.setAttribute('aria-expanded', 'false');
    overigKnop.setAttribute('aria-controls', 'stemOverig');
    var overigOp = document.createElement('span');
    overigOp.className = 'paneel-tekst';
    overigOp.textContent = kopBar.getAttribute('data-kopoverig') || '';
    overigKnop.appendChild(overigOp);
    overigKnop.insertAdjacentHTML('beforeend',
      '<svg class=paneel-pijl viewBox="0 0 20 20" aria-hidden="true">' +
      '<polyline points="' + OMLAAG + '"/></svg>');
    overigKnop.title = kopBar.getAttribute('data-open') || '';
    overigQ.knop = overigKnop;
    overigKnop.addEventListener('click', function(){
      metOvergang(function(){ zetOverig(!overigOpen); });
    });
    /* Vóór 'alle citaten' en niet erachter: de twee knoppen die zeggen wat je ziet — de
       sleutelcitaten en alle citaten — staan zo in één kolom onder elkaar, en de stam van
       de boom zakt linksonder uit de schakelaar in plaats van vanaf de rechterrand terug
       te lopen over de drie knoppen eronder. */
    kopBar.insertBefore(overigKnop, alleKnop || null);
    kopBar.appendChild(overigVak);

    PANELEN.forEach(function(q){
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'paneel-knop';
      b.setAttribute('aria-expanded','false');
      var op = document.createElement('span');
      op.className = 'paneel-tekst';
      op.textContent = kopBar.getAttribute(q.attr) || '';
      b.appendChild(op);
      b.insertAdjacentHTML('beforeend',
        '<svg class=paneel-pijl viewBox="0 0 20 20" aria-hidden="true">' +
        '<polyline points="' + OMLAAG + '"/></svg>');
      b.title = kopBar.getAttribute('data-open') || '';
      /* Van de ene rij naar de andere is een sprong: de rijen verschillen in hoogte, dus
         alles eronder schuift mee. Dezelfde overgang als bij het filteren van de lijst
         kruist de oude en de nieuwe stand over elkaar heen. Alleen hier en niet in zetPaneel
         zelf: die wordt ook aangeroepen vanuit paneelBijFilter, en dat gebeurt al binnen een
         overgang — een overgang in een overgang laat de browser vallen. */
      b.addEventListener('click', function(){
        metOvergang(function(){ zetPaneel(openPaneel === q ? null : q); });
      });
      q.knop = b;
      overigVak.appendChild(b);
    });
    zetPaneel(null);
    zetOverig(false);
    naKeuze = function(){ paneelBijFilter(); markeerKeuze(); };
    markeerKeuze();
  }

  /* De filterbalk boven de medialijst kreeg dezelfde behandeling: eerst één pil
     'Filter' met een chevron, en pas na het openklappen de vier keuzeknoppen, met
     dezelfde dunne lijntjes ertussen. De knoppen zelf komen uit een inline script in het
     taalbestand — de opschriften zijn taalgebonden — en dat draait op DOMContentLoaded,
     vóór de haak van vulBalkenUit(). Zolang er nog geen knoppen zijn gebeurt hier niets. */
  var mediaQ = null;
  function bouwMediaSchakelaar(){
    var mb = document.getElementById('mediaFilter');
    if(!mb || mediaQ || !mb.querySelector('button')) return;
    var vak = document.createElement('div');
    vak.className = 'media-keuze';
    vak.id = 'mediaKeuze';
    while(mb.firstChild){ vak.appendChild(mb.firstChild); }
    var knop = document.createElement('button');
    knop.type = 'button';
    knop.className = 'paneel-knop';
    knop.setAttribute('aria-expanded', 'false');
    knop.setAttribute('aria-controls', 'mediaKeuze');
    var op = document.createElement('span');
    op.className = 'paneel-tekst';
    op.textContent = mb.getAttribute('data-kopfilter') || '';
    knop.appendChild(op);
    knop.insertAdjacentHTML('beforeend',
      '<svg class=paneel-pijl viewBox="0 0 20 20" aria-hidden="true">' +
      '<polyline points="' + OMLAAG + '"/></svg>');
    knop.title = mb.getAttribute('data-open') || '';
    mb.appendChild(knop);
    mb.appendChild(vak);
    vak.style.display = 'none';
    mediaQ = { el: vak, knop: knop, lijnen: true, eersteRij: true, kolomlijnen: true, railBij: -1 };
    /* Het opschrift van de pil loopt mee met de keuze: staat er iets anders aan dan de hele
       selectie, dan noemt de pil die keuze. Anders staat er, zodra iemand de pil dichtklapt,
       een opschrift boven een tijdlijn die stilletjes is ingekort en zie je nergens meer
       waaróm. De namen van de keuzes komen uit het inline script in het taalbestand; die
       leggen we hier eenmalig vast, want de knop draagt naast zijn naam ook een telling en
       een bolletje. */
    var keuzes = [].slice.call(vak.querySelectorAll('button'));
    keuzes.forEach(function(b){
      if(b.hasAttribute('data-naam')) return;
      var eerste = b.firstChild;
      b.setAttribute('data-naam',
        ((eerste && eerste.nodeType === 3 ? eerste.textContent : b.textContent) || '').trim());
    });
    var gekozenSjabloon = mb.getAttribute('data-kopgekozen') || '';
    function werkOpschriftBij(){
      var aan = vak.querySelector('button[aria-pressed="true"]');
      if(!gekozenSjabloon || !aan || aan.getAttribute('data-mf') === 'all'){
        op.textContent = mb.getAttribute('data-kopfilter') || '';
      } else {
        op.textContent = gekozenSjabloon.replace('{x}', aan.getAttribute('data-naam') || '');
      }
      /* Dezelfde klasse als bij de citaten: dicht en met een keuze erachter kleurt de pil mee. */
      knop.classList.toggle('heeft-keuze', !!(aan && aan.getAttribute('data-mf') !== 'all'));
    }
    /* Niet meeluisteren met de tik maar met het attribuut zelf: het inline script zet
       aria-pressed binnen een view-transition, dus op het moment van de klik staat de oude
       stand er nog. */
    if(gekozenSjabloon && window.MutationObserver){
      var kijker = new MutationObserver(werkOpschriftBij);
      keuzes.forEach(function(b){
        kijker.observe(b, { attributes: true, attributeFilter: ['aria-pressed'] });
      });
    }
    werkOpschriftBij();
    function zetMediaPaneel(aan){
      knop.setAttribute('aria-expanded', aan ? 'true' : 'false');
      knop.title = mb.getAttribute(aan ? 'data-dicht' : 'data-open') || '';
      vak.style.display = aan ? '' : 'none';
      if(aan){ meetMedia(); }
      /* De hele medialijst zit in een blok dat met een maximumhoogte open- en dichtklapt.
         Die maat is gezet toen de vier knoppen nog verborgen waren, dus na het uitklappen
         moet hij opnieuw: anders valt de onderkant van de lijst weg. */
      var pl = document.getElementById('publicationsList');
      if(pl && pl.classList.contains('open')){ pl.style.maxHeight = pl.scrollHeight + 'px'; }
    }
    knop.addEventListener('click', function(){
      metOvergang(function(){
        zetMediaPaneel(knop.getAttribute('aria-expanded') !== 'true');
      });
    });
    /* Komt iemand binnen op een gedeelde link met een selectie erin (?media=balkan), dan
       heeft het inline script die keuze al aangezet. De pil gaat dan open, want anders is
       de lijst ingekort zonder dat er iets te zien is waaróm. */
    var gekozen = vak.querySelector('button[aria-pressed="true"]');
    if(gekozen && gekozen.getAttribute('data-mf') !== 'all'){ zetMediaPaneel(true); }
  }
  function meetMedia(){
    if(!mediaQ || mediaQ.knop.getAttribute('aria-expanded') !== 'true') return;
    meetMediaBreedtes();
    /* De vier buitenhoeken ronder, zodat de knoppen samen als één blok lezen — net als de
       rasters bij de citaten. Welke knop op welke hoek staat hangt van de regelval af. */
    hoekenBij(mediaQ.el);
    tekenLijnen(mediaQ);
  }
  /* Twee even brede knoppen per regel, als het kan. Dat lukt alleen als de breedste van de
     vier in een halve regel past, en dat verschilt per taal: 'Filter media by origin' heeft
     korte opschriften en haalt het, 'Niederländische Medien' is in zijn eentje al breder dan
     een halve regel. Haalt een taal het niet, dan blijft het aan flexbox: de knoppen rekken
     dan uit tot de regel vol is, elk naar eigen behoefte (zie de stylesheet). In beide
     gevallen blijven de kantlijnen staan, want er wordt niets aan de opvulling gesleuteld. */
  function meetMediaBreedtes(){
    var knoppen = [].slice.call(mediaQ.el.querySelectorAll('button'));
    if(!knoppen.length) return;
    var st = getComputedStyle(mediaQ.el);
    var gat = parseFloat(st.columnGap || st.gap) || 0;
    /* Een pixel eraf, anders duwt het afronden de tweede knop naar een eigen regel. */
    var breed = Math.floor(((mediaQ.el.clientWidth - gat - 1) / 2) * 100) / 100;
    /* Even los van hun flexverdeling om hun eigen breedte te kunnen meten. */
    knoppen.forEach(function(b){ b.style.flex = 'none'; b.style.width = 'max-content'; });
    var breedste = 0;
    knoppen.forEach(function(b){
      var w = b.getBoundingClientRect().width;
      if(w > breedste) breedste = w;
    });
    var vast = (breed >= breedste) ? ('0 0 ' + breed + 'px') : '';
    knoppen.forEach(function(b){ b.style.width = ''; b.style.flex = vast; });
  }

  toon('sleutel');
  pasURLFilterToe();
  /* De voettekst is nog niet ingelezen wanneer dit script draait; zodra dat wel zo
     is, de fotocredits alsnog op de openingsstand zetten. */
  document.addEventListener('DOMContentLoaded', function(){ toon(actief); });
})();

/* -------------------------------------------------------------------------- */

function moreC16() {
 var jojo = document.getElementById('C16jojo');
 /* eerst de inhoud tonen, dan pas meten: dichtgeklapt is scrollHeight nul */
 document.getElementById('C16a').style.display = 'none';
 document.getElementById('C16b').style.display = 'inline';
 document.getElementById('C16link').classList.add('open');   /* chevron draait om */
 document.getElementById('C16c').style.display = 'inline';
 jojo.style.setProperty('--durOpen', klapDuur('synopsis', false) + 'ms');
 jojo.classList.add("langerC");
}

function lessC16() {
 var jojo = document.getElementById('C16jojo');
 var ms = klapDuur('synopsis', true);
 document.getElementById('C16link').classList.remove('open');   /* chevron draait meteen terug, de tekst wisselt pas na het inklappen */
 jojo.style.setProperty('--durDicht', ms + 'ms');
 jojo.classList.remove("langerC");
 jojo.classList.add("korterC");
 setTimeout(function(){
   document.getElementById('C16b').style.display = 'none';
   document.getElementById('C16a').style.display = 'inline';
   document.getElementById('C16c').style.display = 'none';
   jojo.classList.remove("korterC");
 }, ms);
}

/* -------------------------------------------------------------------------- */

(function() {
    var mt = document.querySelector('details.mtoc');
    var ml = mt.querySelector('ol');
    mt.querySelector('summary').addEventListener('click', function(e) {
        e.preventDefault();
        if (ml.style.maxHeight === '0px' || ml.style.maxHeight === '') {
            mt.classList.remove('closing');
            if (!mt.open) {
                mt.open = true;
                ml.style.maxHeight = '0px';
                ml.getBoundingClientRect();
            }
            ml.style.transition = 'max-height ' + klapDuur('mtoc', false) + 'ms ease-out';
            mt.style.setProperty('--dur', klapDuur('mtoc', false) + 'ms');
            ml.style.maxHeight = ml.scrollHeight + 'px';
        } else {
            mt.classList.add('closing');
            ml.style.transition = 'max-height ' + klapDuur('mtoc', true) + 'ms ease-in';
            mt.style.setProperty('--dur', klapDuur('mtoc', true) + 'ms');
            ml.style.maxHeight = '0px';
        }
    });
    ml.addEventListener('transitionend', function(e) {
        if (e.propertyName !== 'max-height') return;
        if (mt.classList.contains('closing')) {
            mt.classList.remove('closing');
            mt.open = false;
        }
    });
})();

/* -------------------------------------------------------------------------- */

/* Taalmenu in de kopregel. Het openklappen doet <details> zelf, dus zonder javascript
   werkt de taalkeuze ook; dit script voegt de beweging toe en laat het menu dichtgaan bij
   een tik ernaast of op Escape.
   Het uitklappen loopt langs dezelfde twee klassen als het hamburgermenu hierboven, met
   hetzelfde ritme van 400 milliseconden: bij het sluiten eerst de omgekeerde animatie en
   pas daarna <details> echt dicht, anders knipt de browser het paneel weg voordat je de
   beweging hebt gezien. De klasse 'closing' laat het pijltje in dezelfde tijd terugdraaien. */
(function(){
  var tm = document.querySelector('details.taalmenu');
  if (!tm) return;
  var tl = tm.querySelector('.taallijst');
  var knop = tm.querySelector('summary');
  if (!tl || !knop) return;
  var DUUR = 400;   /* gelijk aan de 0,4s van oplichten2 en oplichten2R in de stylesheet */
  var klok = null;

  /* Niet 'open' genoemd: dat zou binnen deze functie window.open overschaduwen. */
  function openklappen() {
    clearTimeout(klok);
    klok = null;
    tm.classList.remove('closing');
    tl.classList.remove('oplichten2R');
    tl.classList.add('oplichten2');
    tm.open = true;
  }

  function dicht() {
    if (!tm.open || tm.classList.contains('closing')) return;
    tm.classList.add('closing');
    tl.classList.remove('oplichten2');
    tl.classList.add('oplichten2R');
    klok = setTimeout(function(){
      tm.open = false;
      tm.classList.remove('closing');
      tl.classList.remove('oplichten2R');
      tl.classList.add('oplichten2');
      klok = null;
    }, DUUR);
  }

  knop.addEventListener('click', function(e){
    e.preventDefault();
    if (tm.open && !tm.classList.contains('closing')) { dicht(); return; }
    openklappen();
    /* Het hamburgermenu aan de andere kant van de kopregel gaat vanzelf dicht: deze klik
       valt buiten dat menu, en de regel hierboven vangt dat af. */
  });

  /* Een tik naast het menu sluit het, ook als die tik op de hamburger valt. */
  document.addEventListener('click', function(e){
    if (!tm.open) return;
    if (e.target && e.target.closest && e.target.closest('details.taalmenu')) return;
    dicht();
  });
  document.addEventListener('keydown', function(e){
    if (e.key !== 'Escape' || !tm.open) return;
    dicht();
    knop.focus();
  });
})();

/* -------------------------------------------------------------------------- */

/* role=button betekent: de spatiebalk hoort te bedienen. Op een <a> doet die
   standaard niets (hij scrollt), dus dat vangen we hier af. Enter werkt al. */
document.addEventListener('keydown', function (e) {
  if (e.key !== ' ' && e.key !== 'Spacebar') return;
  var t = e.target;
  if (!t || !t.getAttribute || t.getAttribute('role') !== 'button') return;
  e.preventDefault();
  t.click();
});

/* -------------------------------------------------------------------------- */

/* Duur van het uit- en inklappen, per blok apart in milliseconden: [openen, sluiten].
   Bewust losse getallen en geen formule: het ene blok wil rustig opengaan en het
   andere juist vlot, en dat valt niet uit de hoogte af te leiden. Hoger is
   langzamer. Wil je er één bijstellen, verander dan alleen dat getal.
   Blokken die hoger zijn dan het scherm lopen linear. Bij een ease-kromme valt de
   snelle helft van de beweging in het stuk dat je ziet en de trage helft eronder,
   waardoor het getal nauwelijks nog stuurt. De inhoudstabel past wel op één scherm
   en houdt daarom ease-out bij openen en ease-in bij sluiten.
   Bij 'beperk bewegingen' in de systeeminstellingen wordt er niet geanimeerd. */
var KLAPTIJD = {
  bronnenLijst:     [ 690,  370],   /* lijst met 63 bronnen             - linear */
  publicationsList: [ 900,  460],   /* selectie van de media-aandacht   - linear */
  mtoc:             [ 550,  380],   /* inhoudstabel van het essay       - ease   */
  synopsis:         [ 610,  410],   /* uitgebreide synopsis             - linear */
};
function klapDuur(blok, sluiten) {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return 0;
  var t = KLAPTIJD[blok] || [800, 550];
  return t[sluiten ? 1 : 0];
}

/* -------------------------------------------------------------------------- */

/* Header "tilt op": subtiele schaduw zodra de pagina gescrold is (klasse .elevated). */
(function(){ var hdr=document.querySelector('.header'); if(!hdr) return;
  function onScroll(){ hdr.classList.toggle('elevated', window.scrollY>4); }
  onScroll(); window.addEventListener('scroll', onScroll, {passive:true});
})();

/* -------------------------------------------------------------------------- */

/* Europakaart reveal (#europeanim): eenmalig afspelen zodra het blokje in beeld scrollt. */
(function(){
  var m=document.getElementById('europeanim');
  if(!m) return;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce||!('IntersectionObserver' in window)) return;
  m.classList.add('arm');
  var io=new IntersectionObserver(function(en){ en.forEach(function(e){ if(e.isIntersecting){ requestAnimationFrame(function(){ m.classList.add('play'); }); io.disconnect(); } }); },{threshold:0.35});
  io.observe(m);
})();

/* -------------------------------------------------------------------------- */

/* Deelknoppen. De vier diensten krijgen dezelfde gegevens, en die staan op de body:
   elke taal deelt namelijk zijn eigen domeinnaam (thecoverupgeneral.com,
   dercoverupgeneral.de, legeneraldedissimulation.fr, generalzataskavanja.com) en
   NIET de pagina waar de bezoeker toevallig op staat. Dat is opzet, dus niet
   vervangen door location.href. De WhatsApp-tekst staat er los bij, want die noemt
   de domeinnaam net iets anders dan de deel-URL zelf. */
(function(){
  var b = document.body;
  var url   = b.getAttribute('data-deel-url')   || location.origin;
  var tekst = b.getAttribute('data-deel-tekst') || document.title;
  function venster(adres){
    window.open(adres, '_blank', 'top=400,left=400,width=800,height=800');
  }
  window.facebook = function(){ venster('https://www.facebook.com/sharer/sharer.php?u=' + url); };
  window.twitter  = function(){ venster('https://x.com/intent/tweet?url=' + url); };
  window.linkedin = function(){ venster('https://www.linkedin.com/sharing/share-offsite/?url=' + url); };
  window.whatsapp = function(){ venster('https://wa.me/?text=' + encodeURIComponent(tekst)); };
})();

/* -------------------------------------------------------------------------- */

/* De personen- en iconensprite worden pas opgehaald als de bezoeker in de buurt van
   de citaten komt. Samen zijn ze 261 KB, en de lijst begint pas ruim 2300 px onder de
   vouw; ze eerder halen kost bandbreedte die de bovenkant van de pagina beter kan
   gebruiken. De marge van 800 px zorgt dat ze er staan voordat de eerste kaart in
   beeld schuift. Kent de browser IntersectionObserver niet, dan gaan ze meteen aan;
   zonder JavaScript doet de noscript-regel in de pagina hetzelfde. */
(function(){
  var lijst = document.getElementById('citExtended');
  if(!lijst) return;
  function aan(){ lijst.classList.add('loaded'); }
  if(!('IntersectionObserver' in window)){ aan(); return; }
  var kijker = new IntersectionObserver(function(waarnemingen){
    waarnemingen.forEach(function(w){
      // isIntersecting dekt het naderen van bovenaf; boundingClientRect.top < 0 dekt het
      // herladen ónder de lijst, waar die al voorbij is gescrold en dus nooit meer
      // intersect: dan staan de iconen anders nooit aan.
      if(w.isIntersecting || w.boundingClientRect.top < 0){ aan(); kijker.disconnect(); }
    });
  }, { rootMargin: '800px 0px' });
  kijker.observe(lijst);
})();


/* -------------------------------------------------------------------------- */

/* Chevron naast de boekcover (.coverchevron, CSS bij .coverwrap). Tik = naar de andere
   kant van het boek scrollen. De pijl draait om zodra de achterkant in beeld is, en dat
   gaat via het scroll-event, dus ook als de bezoeker zelf swipet blijft hij kloppen.
   Het opschrift (title/aria-label) komt per taal uit data-t-achter en data-t-voor. */
(function(){
  var knop = document.querySelector('.coverchevron');
  var bak = knop && knop.parentNode.querySelector('.container12');
  if(!knop || !bak) return;
  var rustig = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function achter(){ return bak.scrollLeft > bak.clientWidth / 2; }
  function bijwerken(){
    var open = achter();
    knop.classList.toggle('open', open);
    var t = knop.getAttribute(open ? 'data-t-voor' : 'data-t-achter');
    knop.title = t; knop.setAttribute('aria-label', t);
  }
  knop.addEventListener('click', function(){
    // Klasse eraf en er weer op, met een reflow ertussen, anders speelt de animatie
    // bij een tweede tik niet opnieuw.
    knop.classList.remove('tik'); void knop.offsetWidth; if (!rustig) knop.classList.add('tik');
    bak.scrollTo({ left: achter() ? 0 : bak.clientWidth, behavior: rustig ? 'auto' : 'smooth' });
  });
  knop.addEventListener('animationend', function(){ knop.classList.remove('tik'); });
  // Geen rAF-throttle: bijwerken() is één classList-toggle en twee attributen, en het
  // scroll-event komt toch al hooguit één keer per frame.
  bak.addEventListener('scroll', bijwerken, { passive: true });
  bijwerken();

  /* Eli, 26 dec 2026: draaiend boek. Met javascript schuift de achterkant niet meer opzij, maar
     draait het boek om in een gerenderde film van 1,5 s (heen en terug, zie data-film-*). In rust
     staan de stilstaande beelden er; die zijn het eerste en laatste beeld van de film. Wie minder
     beweging wil, ziet meteen de andere kant. Tikken op het boek, het pijltje of opzij vegen draait. */
  var wrap = knop.parentNode, beelden = bak.querySelectorAll('img.b3d');
  var heenUrl = wrap.getAttribute('data-film-heen'), terugUrl = wrap.getAttribute('data-film-terug');
  var proef = document.createElement('video');
  if (beelden.length !== 2 || !heenUrl || !terugUrl || !proef.canPlayType || !proef.canPlayType('video/mp4')) return;
  var voor = beelden[0], achterb = beelden[1], kant = 0, bezig = false, films = [];
  function film(url){
    var v = document.createElement('video');
    v.className = 'draai'; v.muted = true; v.defaultMuted = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
    v.preload = 'none'; v.setAttribute('data-src', url); bak.appendChild(v); films.push(v); return v;
  }
  var heen = rustig ? null : film(heenUrl), terug = rustig ? null : film(terugUrl);
  function laad(){
    [voor, achterb].forEach(function(b){ b.loading = 'eager'; if (b.decode) b.decode().catch(function(){}); });
    films.forEach(function(v){ if(!v.src){ v.preload = 'auto'; v.src = v.getAttribute('data-src'); } });
  }
  if (!rustig) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function(e){ if (e[0].isIntersecting) { laad(); io.disconnect(); } }, { rootMargin: '600px 0px' });
      io.observe(bak);
    } else { laad(); }
  }
  wrap.classList.add('draaifilm');
  bak.removeEventListener('scroll', bijwerken);
  bak.scrollLeft = 0;
  function toon(el){ [voor, achterb].concat(films).forEach(function(x){ x.classList.toggle('zicht', x === el); }); }
  function pijl(){
    var open = kant === 1;
    knop.classList.toggle('open', open);
    var t = knop.getAttribute(open ? 'data-t-voor' : 'data-t-achter');
    knop.title = t; knop.setAttribute('aria-label', t);
  }
  function draai(){
    if (bezig) return;
    var v = kant ? terug : heen, eind = kant ? voor : achterb;
    kant = 1 - kant; pijl();
    if (!v) { toon(eind); return; }
    laad(); bezig = true;
    speel(v, eind, function(){ bezig = false; });
  }
  /* Eli zag op 26 dec 2026 een wit vlak: de film werd getoond voordat er een beeld van was getekend
     (in Safari speelt een film soms niet, of pas laat). Daarom: de film pas tonen als er echt een beeld
     staat; komt dat er niet binnen 0,7 s, dan meteen de andere kant; en nooit blijven hangen. */
  function speel(v, eind, af){
    var gezien = false, gedaan = false, t1, t2;
    function eindig(){
      if (gedaan) return; gedaan = true; clearTimeout(t1); clearTimeout(t2);
      v.onended = v.onerror = v.ontimeupdate = null;
      try { v.pause(); } catch(e) {}
      toon(eind); af();
    }
    function beeld(){
      if (gezien || gedaan) return; gezien = true; clearTimeout(t1); toon(v);
      t2 = setTimeout(eindig, ((v.duration || 1.5) * 1000) + 1500);
    }
    v.onended = eindig; v.onerror = eindig;
    if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(function(){ beeld(); });
    v.ontimeupdate = function(){ if (v.currentTime > 0.05) beeld(); };
    t1 = setTimeout(eindig, 700);
    try { v.currentTime = 0; } catch(e) {}
    var p = v.play();
    if (p && p.catch) p.catch(eindig);
  }
  toon(voor); pijl();

  /* Eli, 27 dec 2026: na het wisselen van tabblad haperde de eerste draai. De browser legt video's in
     een tabblad op de achtergrond stil en geeft het geheugen vrij; bij terugkeer zetten we ze meteen
     weer klaar, zodat de eerste draai niet hoeft te wachten. */
  document.addEventListener('visibilitychange', function(){
    if (document.visibilityState !== 'visible' || bezig) return;
    films.forEach(function(v){
      if (!v.src) return;
      if (v.readyState < 2) { try { v.load(); } catch(e) {} }
      else { try { v.currentTime = 0; } catch(e) {} }
    });
  });
  // De klik van het pijltje loopt hierboven al (scrollTo); die doet nu niets meer, want de bak scrolt niet.
  knop.addEventListener('click', draai);
  bak.addEventListener('click', draai);
  var x0 = null, y0 = null;
  bak.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  bak.addEventListener('touchend', function(e){
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) { e.preventDefault(); draai(); }
  });
})();

/* === Zwijgmatrix (mobiel) === */
/* De tabel onder "Nooit een inhoudelijk antwoord" (.ddg-zwijgmatrix), sinds 10 oktober 2026 ook
   op de telefoon. Twee dingen: de knop onder de tabel toont en verbergt per rij de minister en
   de brief, en een tik op een deels-antwoord toont de uitleg in een vakje bij het woord (een
   telefoon kent geen aanwijzen, dus een tooltip zoals op desktop werkt hier niet). Zonder
   javascript staan de ministers, de brieven en de uitleg er gewoon; hier draaien we dat om:
   de knop verschijnt, de extra regels gaan dicht en de uitleg wordt een vakje. */
(function(){
  [].slice.call(document.querySelectorAll('.ddg-zwijgmatrix')).forEach(function(blok){
    blok.classList.add('zm-js');
    var knop = blok.querySelector('.zm-schakel'), balk = blok.querySelector('.zm-knoprij');
    function zet(aan){
      blok.setAttribute('data-alles', aan ? 'aan' : 'uit');
      if(knop){ knop.setAttribute('aria-pressed', aan ? 'true' : 'false'); }
    }
    if(balk){ balk.hidden = false; }
    if(knop){
      knop.hidden = false;
      knop.addEventListener('click', function(){ zet(knop.getAttribute('aria-pressed') !== 'true'); });
    }
    zet(false);
    /* Er staat hooguit één uitleg open. Een tik op hetzelfde woord, een tik ernaast of Escape
       sluit hem weer; een tik in het vakje zelf laat hem staan, zodat de tekst te selecteren is. */
    var deels = [].slice.call(blok.querySelectorAll('.zm-deels'));
    function sluit(behalve){
      deels.forEach(function(d){ if(d !== behalve){ d.setAttribute('aria-expanded', 'false'); } });
    }
    deels.forEach(function(d){
      d.addEventListener('click', function(e){
        e.stopPropagation();
        var open = d.getAttribute('aria-expanded') !== 'true';
        sluit(d);
        d.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
    if(deels.length){
      document.addEventListener('click', function(e){
        if(!(e.target && e.target.closest && e.target.closest('.zm-uitleg'))){ sluit(null); }
      });
      document.addEventListener('keydown', function(e){ if(e.key === 'Escape'){ sluit(null); } });
    }
  });
})();
/* === Zwijgmatrix (mobiel) eind === */
;
// D strak (15 dec 2026): bouwt het eerste scherm op en zet de blokken op hun kantlijnen en naden.
// Alleen actief met class="modern" op <html>. Alles komt uit wat al op de pagina staat, dus het werkt in alle zes de talen.
(function(){
  var h = document.documentElement;
  if (!h.classList.contains('modern')) return;
  var mobiel = /\/m\/[^\/]*$/.test(location.pathname);   // 18 dec 2026: ook bij file:// (pad begint dan met /Users/…)

  // Lijniconen (24 x 24, lijndikte 1,6, kleur = tekstkleur)
  var I = {
    download: '<path d="M12 3.5v11.5"/><path d="M7 10.5l5 5 5-5"/><path d="M4.5 20.5h15"/>',
    pijl:     '<path d="M4.5 12h15"/><path d="M13.5 6l6 6-6 6"/>',
    omlaag:   '<path d="M12 4.5v15"/><path d="M6 13.5l6 6 6-6"/>',
    boek:     '<path d="M5 19.5V5.5a2 2 0 0 1 2-2h12v15.5H7a2 2 0 0 0-2 2z"/><path d="M5 19.5a2 2 0 0 0 2 2h12"/><path d="M9.5 8h5.5"/>',
    wereld:   '<circle cx="12" cy="12" r="8.75"/><path d="M3.25 12h17.5"/><path d="M12 3.25c2.4 2.4 3.6 5.3 3.6 8.75s-1.2 6.35-3.6 8.75c-2.4-2.4-3.6-5.3-3.6-8.75S9.6 5.65 12 3.25z"/>',
    document: '<path d="M14 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8z"/><path d="M14 3.5V8h4.5"/><path d="M9 12.5h6M9 16h6"/>',
    archief:  '<rect x="3.5" y="4" width="17" height="4.5" rx="1"/><path d="M5.5 8.5v10a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-10"/><path d="M10 12.5h4"/>',
    geschiedenis: '<path d="M3.75 12a8.25 8.25 0 1 0 2.6-6"/><path d="M3.5 3.5v4.25h4.25"/><path d="M12 7.5V12l3 2"/>',
    pers:     '<path d="M4 5.5h12.5v13A2 2 0 0 0 18.5 20.5H6a2 2 0 0 1-2-2z"/><path d="M16.5 9h3.5v9.5a2 2 0 0 1-2 2"/><path d="M7 9h6.5M7 12.5h6.5M7 16h4"/>',
    staat:    '<path d="M3 20.5h18"/><path d="M4 9.5h16"/><path d="M12 3.5l8.5 6h-17z"/><path d="M6 9.5v8.5M10 9.5v8.5M14 9.5v8.5M18 9.5v8.5"/>'
  };
  function nieuwTab(){   /* alleen voor schermlezers: de pdf opent in een nieuw tabblad (Eli, 29 dec 2026) */
    var l = (document.documentElement.lang || 'nl').slice(0, 2);
    return { en: ' (opens in a new tab)', de: ' (öffnet in einem neuen Tab)', fr: ' (s’ouvre dans un nouvel onglet)', hr: ' (otvara se u novoj kartici)', bs: ' (otvara se u novoj kartici)', es: ' (se abre en una pestaña nueva)', ru: ' (откроется в новой вкладке)' }[l] || ' (opent in een nieuw tabblad)';
  }
  function icoon(n, cls){
    return '<svg class="m-icoon ' + (cls||'') + '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + I[n] + '</svg>';
  }
  function el(tag, cls, html){ var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function eersteScherm(){
    var kop = document.querySelector(mobiel ? 'h1' : '.G-scherm h1.kop2');
    if (!kop) return;
    var paneel = kop.closest('table.boxshadow') || kop.closest('table');
    var omslagA = paneel.querySelector('.container3 a') || document.querySelector('.container3 a');
    var pdfKnop = paneel.querySelector('.bestelbutton') || document.querySelector('.bestelbutton');
    var pdfA = pdfKnop && pdfKnop.closest('a');
    var zaakA = document.querySelector('a[href="#zaak"], a[href="#case"], a[href="#fall"], a[href="#affaire"], a[href="#slucaj"], a[href="#caso"], a[href="#delo"]');
    var zaakTekst = zaakA ? (zaakA.getAttribute('data-held') || zaakA.textContent || '').trim() : '';   // data-held: knoptekst in het beginblok, „Lees het essay · 35 min” (Eli, 29 dec 2026)
    // Bijschrift onder de omslag: regel 1 en 2 boven de kop, regel 3 en 4 onder de knoppen
    var bijschrift = pdfA ? pdfA.parentElement.nextElementSibling : null;
    while (bijschrift && bijschrift.tagName !== 'P') bijschrift = bijschrift.nextElementSibling;
    var regels = bijschrift ? bijschrift.innerHTML.split(/<br\s*\/?>/i).map(function(s){ return s.trim(); }).filter(Boolean) : [];
    // Bovenregel ("Het énige Nederlandse boek dat een volledig boekverbod overwon:") wordt de grote kop
    var boven = '';
    var kops = Array.prototype.slice.call(paneel.querySelectorAll('.G-scherm .kop2, .SM-scherm .kop2'));
    if (!mobiel && kops.length) boven = kops.filter(function(k){ return k.closest('.G-scherm') && k !== kop; })[0].innerHTML;
    // Regeleinden uit de oude kop eruit (FR, ES hebben een <br> midden in de zin), dubbelepunt aan het eind weg
    function schoon(x){ return x.replace(/<br[^>]*>/gi, ' ').replace(/\s+/g, ' ').replace(/(\s|&nbsp;|\u00a0)*:(\s|&nbsp;|\u00a0)*$/, '').trim(); }
    boven = schoon(boven);

    var held = el('div', 'm-held');
    var tekst = el('div', 'm-held-tekst');
    if (regels.length) tekst.appendChild(el('p', 'm-bovenregel', regels.slice(0, 2).join('<span class="m-punt"> · </span>')));
    tekst.appendChild(el('h1', 'm-kop', boven || kop.innerHTML));
    if (boven) tekst.appendChild(el('p', 'm-onderkop', schoon(kop.innerHTML).replace(/([^.!?])$/, '$1.')));
    var knoppen = el('div', 'm-knoppen');
    if (pdfA){
      var a1 = el('a', 'm-knop m-knop-hoofd', '<span>' + pdfKnop.textContent.trim() + '</span><span class="m-verborgen">' + nieuwTab() + '</span>' + icoon('document'));   /* documenticoon: de pdf opent in een nieuw tabblad, er wordt niets gedownload (Eli, 29 dec 2026) */
      a1.href = pdfA.getAttribute('href'); a1.target = '_blank';   /* geen title: die herhaalde de knoptekst (Eli, 29 dec 2026) */
      knoppen.appendChild(a1);
    }
    if (zaakA){
      var a2 = el('a', 'm-knop m-knop-twee', '<span>' + zaakTekst + '</span>' + icoon('omlaag'));   /* pijl omlaag: de knop scrolt naar het essay op deze pagina (Eli, 29 dec 2026) */
      a2.href = zaakA.getAttribute('href');
      knoppen.appendChild(a2);
    }
    tekst.appendChild(knoppen);
    if (regels.length > 2) tekst.appendChild(el('p', 'm-meta', regels.slice(2).join('<span class="m-punt"> · </span>')));
    held.appendChild(tekst);
    if (omslagA){
      var omslag = el('div', 'm-omslag');
      var img = omslagA.querySelector('img');
      if (img){ img.removeAttribute('style'); img.classList.remove('opacityani'); }
      omslag.appendChild(omslagA);
      held.appendChild(omslag);
    }
    var binnen = kop.closest('table.breedte774') || kop.closest('table');
    binnen.parentNode.insertBefore(held, binnen);
    h.classList.add('m-held-klaar');
  }

  function eersteSchermMobiel(){
    var kop = document.querySelector('h1');
    if (!kop) return;
    var paneel = kop.closest('table.boxshadow');
    var ankeiler = paneel.querySelector('.ankeiler');
    var pdfKnop = paneel.querySelector('.bestelbutton');
    var pdfA = pdfKnop && pdfKnop.closest('a');
    var pdfP = pdfA && pdfA.closest('p');
    var bijschrift = pdfP ? pdfP.nextElementSibling : null;
    while (bijschrift && bijschrift.tagName !== 'P') bijschrift = bijschrift.nextElementSibling;
    var regels = bijschrift ? bijschrift.innerHTML.split(/<br\s*\/?>/i).map(function(x){ return x.trim(); }).filter(Boolean) : [];
    var zaakA = document.querySelector('a[href="#zaak"], a[href="#case"], a[href="#fall"], a[href="#affaire"], a[href="#slucaj"], a[href="#caso"], a[href="#delo"]');
    function schoon(x){ return x.replace(/<br[^>]*>/gi, ' ').replace(/<span[^>]*>|<\/span>/gi, '').replace(/\s+/g, ' ').replace(/(\s|&nbsp;|\u00a0)*:(\s|&nbsp;|\u00a0)*$/, '').trim(); }
    var held = el('div', 'm-held');
    if (regels.length) held.appendChild(el('p', 'm-bovenregel', regels.slice(0, 2).join('<br>')));
    held.appendChild(el('h1', 'm-kop', ankeiler ? schoon(ankeiler.innerHTML) : schoon(kop.innerHTML)));
    if (ankeiler) held.appendChild(el('p', 'm-onderkop', schoon(kop.innerHTML).replace(/([^.!?])$/, '$1.')));
    var knoppen = el('div', 'm-knoppen');
    if (pdfA){
      var a1 = el('a', 'm-knop m-knop-hoofd', '<span>' + pdfKnop.textContent.trim() + '</span><span class="m-verborgen">' + nieuwTab() + '</span>' + icoon('document'));   /* documenticoon: de pdf opent in een nieuw tabblad, er wordt niets gedownload (Eli, 29 dec 2026) */
      a1.href = pdfA.getAttribute('href'); a1.target = '_blank'; knoppen.appendChild(a1);
    }
    if (zaakA){
      var a2 = el('a', 'm-knop m-knop-twee', '<span>' + (zaakA.getAttribute('data-held') || zaakA.textContent).trim() + '</span>' + icoon('omlaag'));   /* pijl omlaag: de knop scrolt naar het essay op deze pagina (Eli, 29 dec 2026) */
      a2.href = zaakA.getAttribute('href'); knoppen.appendChild(a2);
    }
    held.appendChild(knoppen);
    // Met een film op de pagina blijven de boekgegevens onder de boekafbeelding staan: onder de film leek „English editor”
    // bij de film te horen (Edwin, 24 dec 2026)
    var film = paneel.querySelector('.trailer');
    if (!film && regels.length > 2) held.appendChild(el('p', 'm-meta', regels.slice(2).join('<br>')));
    // oude kop, lijn, knop en bijschrift verbergen
    [ankeiler, ankeiler && ankeiler.nextElementSibling, kop, pdfP, film ? null : bijschrift].forEach(function(x){ if (x) x.classList.add('m-weg'); });
    var binnen = kop.closest('table');
    binnen.parentNode.insertBefore(held, binnen);
    h.classList.add('m-held-klaar');
  }

  function tegels(){
    var namen = ['boek', 'wereld', 'document', 'archief'];
    var alle = document.querySelectorAll('.card3');
    Array.prototype.forEach.call(alle, function(t, i){
      if (i === 0) t.classList.add('m-tegel-eerste');
      if (i === alle.length - 1) t.classList.add('m-tegel-laatste');
      // Eli (14 dec): geen iconen op de tegels, de tekst zegt wat je krijgt
    });
  }

  function waarom(){
    var namen = ['geschiedenis', 'pers', 'staat'];
    var bol = document.querySelectorAll('.waaromkol1 .fontbullet');
    if (!bol.length && mobiel) bol = Array.prototype.filter.call(document.querySelectorAll('td > p.vid6 > span'), function(x){ return x.textContent.trim() === '\u2022'; }).slice(0, 3);
    // Eli (14 dec): geen iconen en geen bolletjes; de kolom met het bolletje verdwijnt, de labels staan links
    Array.prototype.forEach.call(bol, function(b){
      var td = b.closest('td'); if (td) td.classList.add('m-weg'); else b.remove();
    });
  }

  function kop(){
    // Het woordmerk is een <use> van #logo met fill="#FFFFFF" als attribuut: dat moet in het lichte kader donker
    var l = document.getElementById('logo'); if (l) l.setAttribute('fill', h.classList.contains('streng') ? '#FFFFFF' : '#1D1D1F');
  }

  // Eén vaste afstand tussen de blokken: de lege tussenregels (wisselende hoogte) gaan weg en elk blok krijgt
  // dezelfde marge erboven. De smalle naden tussen de drie voetblokken (2 px) blijven.
  function afstanden(){
    var kids = Array.prototype.slice.call(document.body.children), voorbijKop = false, vorige = null;
    kids.forEach(function(e){
      if (e.classList.contains('header') || e.classList.contains('headerbar') || (mobiel && e.querySelector && e.querySelector('.menuknop'))) { voorbijKop = true; vorige = e; return; }
      if (!voorbijKop) return;
      var cs = getComputedStyle(e);
      if (cs.position === 'absolute' || cs.position === 'fixed' || cs.display === 'none') return;
      var hoogte = e.getBoundingClientRect().height;
      if (e.tagName === 'P' && !e.textContent.replace(/\u00a0/g, '').trim() && !e.querySelector('img,svg,a,button')) {
        // Een tussenregel met een anker erin (#stemmen, #zaak, #auteur ...) blijft staan, maar zonder hoogte
        if (e.querySelector('[id]')) e.classList.add('m-tussen-anker');
        else if (hoogte > 4) e.classList.add('m-tussen');
        return;
      }
      var naVoet = vorige && vorige.classList && vorige.classList.contains('authorbar');
      // Een kopbalk (boven rond, onder recht, zoals „Voices” op mobiel) hoort vast aan het blok eronder
      if (!naVoet && vorige && vorige.tagName === 'TABLE') {
        var vc = getComputedStyle(vorige), vtd = vorige.querySelector('td'), tc = vtd ? getComputedStyle(vtd) : vc;
        var boven = parseFloat(vc.borderTopLeftRadius) || parseFloat(tc.borderTopLeftRadius);
        var onder = parseFloat(vc.borderBottomLeftRadius) || parseFloat(tc.borderBottomLeftRadius);
        if (boven > 0 && !onder) naVoet = true;
      }
      if (e.tagName === 'TABLE' && e.classList.contains('whitebar')) { if (!naVoet) e.classList.add('m-tussen'); return; }
      if (e.tagName === 'TABLE' || (e.tagName === 'DIV' && hoogte > 20)) {
        var voetnaad = naVoet;   // alles onder het eerste voetblok (de andere voetblokken, de ©-balk) blijft eraan vast
        var naKop = vorige && (vorige.classList.contains('header') || vorige.classList.contains('headerbar') || (mobiel && vorige.querySelector && vorige.querySelector('.menuknop')));
        if (!voetnaad) e.classList.add(naKop ? 'm-blok-eerste' : 'm-blok');
        vorige = e;
      }
    });
    // Een lege regel van een paar px vlak vóór een blok met vaste marge telt anders bij die marge op (17 i.p.v. 14 px op mobiel)
    Array.prototype.forEach.call(document.querySelectorAll('body > .m-blok'), function(b){
      var p = b.previousElementSibling;
      while (p && (p.tagName === 'SCRIPT' || p.tagName === 'STYLE' || getComputedStyle(p).display === 'none')) p = p.previousElementSibling;
      if (p && p.tagName === 'P' && !p.querySelector('[id]') && !p.textContent.replace(/\u00a0/g, '').trim() && !p.querySelector('img,svg,a,button')) p.classList.add('m-tussen');
    });
  }


  // Eli (14 dec): alle rondingen 4 px. Cirkels (even breed als hoog, ronding minstens de halve maat) blijven rond.
  function vierPx() {
    var alle = document.body.getElementsByTagName('*');
    for (var i = 0; i < alle.length; i++) {
      var e = alle[i];
      var c = getComputedStyle(e), r = c.borderRadius; if (!r || r === '0px') continue;
      var w = e.offsetWidth, h = e.offsetHeight;
      var hoeken = [c.borderTopLeftRadius, c.borderTopRightRadius, c.borderBottomRightRadius, c.borderBottomLeftRadius];
      var cirkel = (r.indexOf('%') >= 0 || hoeken.some(function(v){ return parseFloat(v) * 2 >= Math.min(w, h) - 1; })) && Math.abs(w - h) <= 2;
      if (cirkel) continue;
      var nieuw = hoeken.map(function(v){ return parseFloat(v) > 0 ? '4px' : '0'; }).join(' ');
      if (nieuw !== hoeken.map(function(v){ return parseFloat(v) > 0 ? v : '0'; }).join(' ')) e.style.setProperty('border-radius', nieuw, 'important');
    }
  }


  // Mobiel (Eli, 14 dec): woordmerkbalk vast aan het eerste blok, zonder tussenruimte
  function aansluitenMobiel(){
    var eerste = document.querySelector('body > .m-blok-eerste'), held = document.querySelector('.m-held');
    var t = held && held.closest('body > table');
    if (eerste && t) { t.classList.remove('m-blok'); t.classList.add('m-aan'); eerste.classList.add('m-aan-boven'); }
    // bewijskaartenblok: net zo dicht onder het kaartje als de voetblokken onder elkaar (de naad van 3 px blijft)
    var kf = document.getElementById('kaartFilter'), kt = kf && kf.closest('body > table');
    if (kt && kt.classList.contains('m-blok')) {
      kt.classList.remove('m-blok');
      var kp = kt.previousElementSibling; if (kp && kp.tagName === 'P') kp.classList.remove('m-tussen');
    }
    // smalle balk onder de rode editieknoppen: erboven dezelfde naad van 3 px als eronder
    Array.prototype.forEach.call(document.querySelectorAll('body > table.authorbar.m-blok'), function(t){
      if (t.offsetHeight >= 10) return;
      t.classList.remove('m-blok');
      var tp = t.previousElementSibling; if (tp && tp.tagName === 'P') tp.classList.remove('m-tussen');
    });
    // de vier deelknoppen (Eli, 15 dec): direct onder de introductietekst met de oproep tot delen, net als op desktop
    var sm = document.querySelector('div.socialmedia'), st = sm && sm.closest('body > table');
    var intro = Array.prototype.filter.call(document.querySelectorAll('p.hoofd'), function(p){ return p.offsetHeight > 0 && p.textContent.trim().length > 100; })[0];
    if (st && intro) {
      var plek = document.createElement('div'); plek.className = 'm-deelplek';
      intro.parentNode.insertBefore(plek, intro.nextSibling);
      plek.appendChild(st);
      st.classList.remove('m-blok', 'm-aan'); st.classList.add('m-deelrij');
      // plaatsen na de eerste opbouw en nog eens na het laden (anders kon een late herschikking 8 px extra ruimte geven)
      var plaats = function(){
        var o = st.querySelector('td > .container5'), ps = st.querySelectorAll('td > p'), eerste = ps[0], laatste = ps[ps.length - 1];
        if (!o) return;
        o.style.transform = '';
        if (eerste && eerste !== laatste) eerste.style.display = 'none';
        var cs = st.querySelectorAll('svg[class^="circleloc"]'), L = Infinity, R = -Infinity;
        Array.prototype.forEach.call(cs, function(c){ var r = c.getBoundingClientRect(); L = Math.min(L, r.left); R = Math.max(R, r.right); });
        // links uitlijnen op de tekst (kantlijn 16 px), niet centreren: de knoppen horen bij de zin erboven
        var ct = Infinity, cb = -Infinity, cl = Infinity;
        Array.prototype.forEach.call(st.querySelectorAll('circle.svgcircle'), function(c){ var r = c.getBoundingClientRect(); ct = Math.min(ct, r.top); cb = Math.max(cb, r.bottom); cl = Math.min(cl, r.left); });
        var tl = intro.getBoundingClientRect().left + parseFloat(getComputedStyle(intro).paddingLeft || 0);
        var dx = tl - cl, dy = (intro.getBoundingClientRect().bottom + 14) - ct;
        o.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) scale(0.82)';
        o.style.transformOrigin = '0 0';
        // na de oorsprongwissel opnieuw meten en bijstellen
        ct = Infinity; cb = -Infinity; cl = Infinity;
        Array.prototype.forEach.call(st.querySelectorAll('circle.svgcircle'), function(c){ var r = c.getBoundingClientRect(); ct = Math.min(ct, r.top); cb = Math.max(cb, r.bottom); cl = Math.min(cl, r.left); });
        dx += tl - cl; dy += (intro.getBoundingClientRect().bottom + 14) - ct;
        o.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) scale(0.82)';
        var onder = cb + ((intro.getBoundingClientRect().bottom + 14) - ct) + 14;
        laatste.style.cssText += ';height:' + Math.max(0, onder - st.getBoundingClientRect().top).toFixed(0) + 'px!important;font-size:0;line-height:0;margin:0;padding:0';
      };
      requestAnimationFrame(plaats);
      window.addEventListener('load', function(){ requestAnimationFrame(plaats); });
      var pt; window.addEventListener('resize', function(){ clearTimeout(pt); pt = setTimeout(plaats, 150); });
    }
  }

  // Twee blokken die zonder tussenruimte op elkaar aansluiten (titelbalk + inhoud): op de naad rechte hoeken
  function naden(){
    var zet = function(el, hoeken){ hoeken.forEach(function(h){ el.style.setProperty('border-' + h + '-radius', '0', 'important'); }); };
    var kids = Array.prototype.filter.call(document.body.children, function(e){
      if (e.tagName !== 'TABLE') return false; var c = getComputedStyle(e); return c.display !== 'none' && c.position === 'static' && e.offsetHeight > 0;
    });
    for (var i = 1; i < kids.length; i++) {
      var a = kids[i - 1], b = kids[i];
      if (Math.abs(b.getBoundingClientRect().top - a.getBoundingClientRect().bottom) > 1.5) continue;
      zet(a, ['bottom-left', 'bottom-right']); zet(b, ['top-left', 'top-right']);
      b.style.setProperty('clip-path', 'inset(0 -40px -40px -40px)');   // eigen schaduw niet omhoog over het blok erboven
      var ra = a.rows, rb = b.rows;
      if (ra && ra.length) Array.prototype.forEach.call(ra[ra.length - 1].cells, function(td){ zet(td, ['bottom-left', 'bottom-right']); });
      if (rb && rb.length) Array.prototype.forEach.call(rb[0].cells, function(td){ zet(td, ['top-left', 'top-right']); });
    }
  }


  // Mobiel (Eli, 14 dec): het Waarom-blok houdt dezelfde linker- en rechterkantlijn aan als de tekst in Voices
  function kantlijnMobiel(){
    var ref = Array.prototype.filter.call(document.querySelectorAll('body > table p.vid3'), function(p){ return p.textContent.trim().length > 100; })[0];
    var wk = document.querySelector('.waaromkol2') || document.querySelector('body > table p.vid6'), w = wk && wk.closest('body > table');
    if (!ref || !w) return;
    var R = ref.getBoundingClientRect();
    var td = w.querySelector('td'), delen = Array.prototype.filter.call(td.querySelectorAll(':scope > p, :scope > table, :scope > div'), function(e){ return e.offsetHeight > 0 && e.textContent.trim(); });
    delen.forEach(function(e){
      var b = e.getBoundingClientRect(), cs = getComputedStyle(e);
      e.style.setProperty('margin-left', (parseFloat(cs.marginLeft) + (R.left - b.left)).toFixed(1) + 'px', 'important');
      if (e.tagName === 'TABLE') { e.style.setProperty('width', R.width.toFixed(1) + 'px', 'important'); e.style.setProperty('margin-right', '0', 'important'); }
      else e.style.setProperty('margin-right', (parseFloat(cs.marginRight) + (b.right - R.right)).toFixed(1) + 'px', 'important');
    });
    // de drie onderdelen staan in eigen tabellen met een eigen inspringing van 6 px: die weg
    Array.prototype.forEach.call(w.querySelectorAll('table p.vid6'), function(p){ p.style.setProperty('margin-left', '0', 'important'); p.style.setProperty('margin-right', '0', 'important'); });
  }


  // Desktop breed (Eli, 15 dec): hoofdkop op precies twee regels, in de grootste letter die past (hoogstens de gewone 42 px)
  function kopTweeRegels(){
    var h = document.querySelector('.m-held h1'); if (!h) return;
    h.style.fontSize = '';
    if (!window.matchMedia('(min-width: 1080px)').matches) return;
    var basis = parseFloat(getComputedStyle(h).fontSize), lhf = parseFloat(getComputedStyle(h).lineHeight) / basis;
    var regels = function(){ return Math.round(h.getBoundingClientRect().height / (parseFloat(getComputedStyle(h).fontSize) * lhf)); };
    if (regels() <= 2) return;
    for (var fs = basis; fs >= 24; fs -= 0.5) { h.style.fontSize = fs + 'px'; if (regels() <= 2) return; }
  }

  function start(){
    setTimeout(function(){ try { vierPx(); var t; new MutationObserver(function(){ clearTimeout(t); t = setTimeout(vierPx, 400); }).observe(document.body, {childList:true, subtree:true}); } catch (e) {} }, 300);
    try { afstanden(); } catch (e) { console.error('D strak afstanden', e); }
    try { kop(); } catch (e) { console.error('D strak kop', e); }
    try { if (mobiel) eersteSchermMobiel(); else eersteScherm(); } catch (e) { console.error('D strak eerste scherm', e); }
    try { if (mobiel) kantlijnMobiel(); } catch (e) { console.error('D strak kantlijn', e); }
    try { if (!mobiel) { kopTweeRegels(); var kt; window.addEventListener('resize', function(){ clearTimeout(kt); kt = setTimeout(kopTweeRegels, 150); }); } } catch (e) { console.error('D strak kop', e); }
    try { if (mobiel) aansluitenMobiel(); } catch (e) { console.error('D strak aansluiten', e); }
    try { naden(); } catch (e) { console.error('D strak naden', e); }
    try { tegels(); } catch (e) { console.error('D strak tegels', e); }
    try { waarom(); } catch (e) { console.error('D strak waarom', e); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();


/* Kopieren zonder zachte afbreekstreepjes (&shy;, U+00AD). Ze breken woorden mooi af op het scherm,
   maar gingen onzichtbaar mee naar het klembord: wie een geplakt citaat daarna zocht, vond het woord
   soms niet terug. Alleen als de selectie er een bevat; invoervelden blijven ongemoeid. Links en
   afbeeldingen in de html-versie krijgen een volledig adres. Edwin, 21 dec 2026. */
(function () {
  if (!document.addEventListener) return;
  document.addEventListener('copy', function (e) {
    var a = document.activeElement;
    if (a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.isContentEditable)) return;
    var sel = window.getSelection ? window.getSelection() : null;
    if (!sel || sel.isCollapsed || !sel.rangeCount || !e.clipboardData) return;
    var tekst = sel.toString();
    if (tekst.indexOf('\u00AD') === -1) return;
    var div = document.createElement('div');
    for (var i = 0; i < sel.rangeCount; i++) div.appendChild(sel.getRangeAt(i).cloneContents());
    var el = div.querySelectorAll('a[href], img[src]');
    for (var j = 0; j < el.length; j++) {
      if (el[j].tagName === 'A') el[j].setAttribute('href', el[j].href);
      else el[j].setAttribute('src', el[j].src);
    }
    e.clipboardData.setData('text/plain', tekst.replace(/\u00AD/g, ''));
    e.clipboardData.setData('text/html', div.innerHTML.replace(/\u00AD|&shy;/g, ''));
    e.preventDefault();
  });
})();

/* De drie video's in het essay (27 dec 2026): kopie van ddgKort uit ../javascript, met de lichtere bestanden (-m, 480 regels)
   en, waar het toestel dat kan, volledig scherm meteen liggend. */
function ddgKort(knop){
  var d=knop.parentNode, v=d.querySelector('video');
  if(v){ if(v.paused) d.speel(); else v.pause(); return; }
  var n=d.getAttribute('data-film'), taal=d.getAttribute('data-taal'), W=d.getAttribute('data-knoppen').split('|'), titel=d.title, label=knop.getAttribute('aria-label'), t=document.createElement('track'),
      o=document.createElement('div'), b=o.appendChild(document.createElement('b')), g=document.createElement('button'), s=null, rust=0, k;
  v=document.createElement('video'); v.playsInline=true; v.poster=knop.querySelector('img').src; v.setAttribute('aria-label',titel); d.title='';
  t.kind='captions'; t.srclang=taal; t.label=taal.toUpperCase(); t.default=true; v.appendChild(t);
  if(location.protocol!=='file:') t.src='../video/'+n+'-'+taal+'.vtt?v=3';
  else {   // uit de map geopend: Chrome weigert daar .vtt, dus uit ondertitels.js (Claude/ondertitels-voor-map.py)
    var h=document.createElement('script'); h.src='../video/ondertitels.js'; document.head.appendChild(h);
    h.onload=function(){ t.src=URL.createObjectURL(new Blob([window.ddgOndertitels[n+'-'+taal]],{type:'text/vtt'})); };
  }
  v.src='../video/'+n+'-m.mp4?v=3';
  o.className='ot'; o.setAttribute('aria-hidden','true');
  g.type='button'; g.className='groot'; g.title=W[2]; g.setAttribute('aria-label',W[2]);
  g.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 6V1h5M10 1h5v5M15 10v5h-5M6 15H1v-5" fill="none" stroke="#FFFFFF" stroke-width="2"/></svg>';
  d.insertBefore(v,knop); d.appendChild(o); var extra=d.appendChild(ddgExtra(d,v,W)); d.appendChild(g); d.classList.add('film');
  if(W[3]){   // lange film: schuif om door de film te gaan
    s=document.createElement('input'); s.type='range'; s.className='plaats'; s.min=0; s.max=1000; s.value=0; s.step=1; s.title=W[3]; s.setAttribute('aria-label',W[3]); d.appendChild(s);
    s.oninput=function(){ if(v.duration){ v.currentTime=s.value/1000*v.duration; s.style.setProperty('--p',s.value/10+'%'); } };
    v.addEventListener('timeupdate',function(){ if(!v.duration || v.seeking) return; s.value=v.currentTime/v.duration*1000; s.style.setProperty('--p',s.value/10+'%'); s.setAttribute('aria-valuetext',Math.floor(v.currentTime/60)+':'+('0'+Math.floor(v.currentTime%60)).slice(-2)); });
  }
  k=v.textTracks[0]; k.mode='showing';
  function speel(){ var p=v.play(); if(p) p.catch(function(){}); }
  function stand(){ d.classList.toggle('speelt',!v.paused); knop.setAttribute('aria-label',v.paused?W[1]:W[0]); wakker(); }
  function toon(){   // de ondertitel van dit moment in ons eigen vlak
    var c=k.activeCues && k.activeCues[0]; b.style.width=''; b.textContent=''; if(c) b.appendChild(c.getCueAsHTML());   // ook cursieve titels
    if(c && !d.classList.contains('strook')){ var r=document.createRange(); r.selectNodeContents(b); b.style.width=Math.ceil(r.getBoundingClientRect().width)+23+'px'; }   // vlak sluit om de langste regel
  }
  function wakker(){ d.classList.remove('rust'); clearTimeout(rust); if(d.classList.contains('scherm')) rust=setTimeout(function(){ if(!v.paused) d.classList.add('rust'); },2500); }
  function stel(){   // volledig scherm met ons eigen blok (.scherm) en onze eigen bediening, die na 2,5 s stilte verdwijnt (Edwin, 27 dec 2026); .vol = de speler van het toestel zelf (iPhone)
    var e=document.fullscreenElement || document.webkitFullscreenElement;
    d.classList.toggle('scherm',e===d); d.classList.toggle('vol',e===v); v.controls=e===v; wakker(); toon(); if(e===d) knop.focus({preventScroll:true});
  }
  k.addEventListener('cuechange',toon); v.controlsList='nofullscreen'; v.addEventListener('play',stand); v.addEventListener('pause',stand);
  d.onmousemove=wakker; d.onkeydown=ddgPijl; d.addEventListener('fullscreenchange',stel); d.addEventListener('webkitfullscreenchange',stel);
  g.onclick=function(){
    if(document.fullscreenElement) document.exitFullscreen(); else if(document.webkitFullscreenElement) document.webkitExitFullscreen();
    else if(d.requestFullscreen){ var p=d.requestFullscreen(); if(p) p.then(function(){ return screen.orientation.lock('landscape'); }).catch(function(){}); } else if(d.webkitRequestFullscreen) d.webkitRequestFullscreen(); else if(v.webkitEnterFullscreen) v.webkitEnterFullscreen();
  };
  v.addEventListener('webkitbeginfullscreen',function(){ d.classList.add('vol'); });
  v.addEventListener('webkitendfullscreen',function(){ d.classList.remove('vol'); });
  v.addEventListener('ended',function(){   // na afloop weer het beginbeeld met de knop
    if(document.fullscreenElement) document.exitFullscreen(); else if(document.webkitFullscreenElement) document.webkitExitFullscreen(); else if(v.webkitDisplayingFullscreen) v.webkitExitFullscreen();
    clearTimeout(rust); d.onmousemove=d.onkeydown=null; d.removeEventListener('fullscreenchange',stel); d.removeEventListener('webkitfullscreenchange',stel);
    if(document.activeElement===g) knop.focus({preventScroll:true});
    d.removeChild(v); d.removeChild(o); d.removeChild(extra); d.removeChild(g); if(s) d.removeChild(s); d.classList.remove('film','speelt','vol','scherm','rust','stil'); d.title=titel; knop.setAttribute('aria-label',label);
  });
  d.speel=speel; speel();
}

/* Bediening van de trailer, gelijk aan die van de museumvideo (Edwin, 27 dec 2026): klik op het beeld = pauze of verder, dunne
   rode lijn om te schuiven, knop voor volledig scherm. Aangeroepen door ddgFilm in de pagina; de knopteksten staan in data-knoppen. */
function ddgBedien(d,v,knop){
  var W=d.getAttribute('data-knoppen').split('|'), g=document.createElement('button'), s=document.createElement('input'), rust=0;
  function deel(){ return document.fullscreenElement || document.webkitFullscreenElement; }
  function stand(){ d.classList.toggle('speelt',!v.paused); knop.setAttribute('aria-label',v.paused?W[1]:W[0]); wakker(); }
  function wakker(){ d.classList.remove('rust'); clearTimeout(rust); if(d.classList.contains('scherm')) rust=setTimeout(function(){ if(!v.paused) d.classList.add('rust'); },2500); }
  function stel(){ var e=deel(); d.classList.toggle('scherm',e===d); v.controls=e===v; wakker(); if(e===d) knop.focus({preventScroll:true}); }
  function lijn(){ if(!v.duration || v.seeking) return; s.value=v.currentTime/v.duration*1000; s.style.setProperty('--p',s.value/10+'%'); s.setAttribute('aria-valuetext',Math.floor(v.currentTime/60)+':'+('0'+Math.floor(v.currentTime%60)).slice(-2)); }
  v.controls=false; v.controlsList='nofullscreen'; d.classList.add('film');
  knop.onclick=function(){ if(v.paused){ var p=v.play(); if(p) p.catch(function(){}); } else v.pause(); };
  g.type='button'; g.className='groot'; g.title=W[2]; g.setAttribute('aria-label',W[2]);
  g.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 6V1h5M10 1h5v5M15 10v5h-5M6 15H1v-5" fill="none" stroke="#FFFFFF" stroke-width="2"/></svg>';
  g.onclick=function(){
    if(document.fullscreenElement) document.exitFullscreen(); else if(document.webkitFullscreenElement) document.webkitExitFullscreen();
    else if(d.requestFullscreen){ var p=d.requestFullscreen(); if(p) p.then(function(){ return screen.orientation.lock('landscape'); }).catch(function(){}); } else if(d.webkitRequestFullscreen) d.webkitRequestFullscreen(); else if(v.webkitEnterFullscreen) v.webkitEnterFullscreen();
  };
  s.type='range'; s.className='plaats'; s.min=0; s.max=1000; s.value=0; s.step=1; s.title=W[3]; s.setAttribute('aria-label',W[3]);
  s.oninput=function(){ if(v.duration){ v.currentTime=s.value/1000*v.duration; s.style.setProperty('--p',s.value/10+'%'); } };
  d.appendChild(ddgExtra(d,v,W)); d.appendChild(g); d.appendChild(s); stand();
  v.addEventListener('timeupdate',lijn); v.addEventListener('seeked',lijn); v.addEventListener('play',stand); v.addEventListener('pause',stand);
  d.onmousemove=wakker; d.onkeydown=ddgPijl; d.addEventListener('fullscreenchange',stel); d.addEventListener('webkitfullscreenchange',stel);
}

/* Er speelt altijd maar een film tegelijk: begint er een, dan pauzeren de andere (Edwin, 27 dec 2026). Het draaiende boek telt niet mee. */
document.addEventListener('play',function(e){
  var F='.trailer video, .kortfilm video';
  if(e.target.matches && e.target.matches(F) && !e.target.paused) document.querySelectorAll(F).forEach(function(a){ if(a!==e.target) a.pause(); });
},true);

/* Volledig scherm: pijltje links of rechts springt 5 seconden terug of vooruit, omhoog of omlaag zet het geluid 10% harder of zachter */
function ddgPijl(e){
  var v=this.querySelector('video'), n=e.key==='ArrowRight' ? 5 : e.key==='ArrowLeft' ? -5 : 0, g=e.key==='ArrowUp' ? .1 : e.key==='ArrowDown' ? -.1 : 0;
  if(!n && !g || !v || !v.duration || !this.classList.contains('scherm') || e.target.type==='range') return;
  e.preventDefault();
  if(g){ v.volume=Math.round(Math.max(0,Math.min(1,(v.muted ? 0 : v.volume)+g))*100)/100; v.muted=!v.volume; this.onmousemove(); return; }
  v.currentTime=Math.max(0,Math.min(v.duration-.1,v.currentTime+n)); this.onmousemove();
}

/* Extra knoppen in volledig scherm (Edwin, 27 dec 2026): downloaden, geluid en een schuif voor de sterkte. In het klein verschijnt de geluidsknop alleen als het geluid
   uit staat, zodat het altijd weer aan kan. Uit de map geopend (file://) negeert Chrome de downloadopdracht; dan een nieuw tabblad, anders verdwijnt de pagina. */
function ddgExtra(d,v,W){
  var x=document.createElement('div'), k=document.createElement('button'), a=document.createElement('a'), h=document.createElement('span'), s=document.createElement('input'), hard=v.volume;
  function svg(p){ return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+p+'"/></svg>'; }
  function toon(){ var stil=v.muted || !v.volume; if(v.volume) hard=v.volume; s.value=stil?0:v.volume*100; s.style.setProperty('--p',s.value+'%'); s.setAttribute('aria-valuetext',Math.round(s.value)+'%'); d.classList.toggle('stil',stil); k.title=stil?W[5]:W[4]; k.setAttribute('aria-label',k.title); k.innerHTML=svg('M4 9.5v5h3.5l4.5 4v-13l-4.5 4z'+(stil?'M16 9.5l5 5M21 9.5l-5 5':'M15.5 9.2a4 4 0 0 1 0 5.6M18.2 6.6a7.6 7.6 0 0 1 0 10.8')); }
  function bron(){ a.href=v.currentSrc || v.src; a.download=a.pathname.split('/').pop(); }
  x.className='extra'; k.type='button'; a.title=W[6]; a.setAttribute('aria-label',W[6]); if(location.protocol==='file:') a.target='_blank'; a.innerHTML=svg('M12 4v11M7 10.5l5 5 5-5M5 20h14');
  h.className='geluid'; s.type='range'; s.min=0; s.max=100; s.step=1; s.title=W[7]; s.setAttribute('aria-label',W[7]);
  s.oninput=function(){ v.volume=s.value/100; v.muted=s.value==='0'; if(d.onmousemove) d.onmousemove(); };
  v.volume=.5; if(v.volume!==.5) s.hidden=true; v.volume=hard;   // iPhone en iPad: daar regelen alleen de knoppen op het toestel de sterkte
  h.appendChild(k); h.appendChild(s); x.appendChild(a); x.appendChild(h); toon(); bron(); a.onclick=bron; v.addEventListener('volumechange',toon);
  k.onclick=function(){ v.muted=!(v.muted || !v.volume); if(!v.muted && !v.volume) v.volume=hard || 1; };
  return x;
}
