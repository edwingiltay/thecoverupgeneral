// Enkelvoud bij één citaat; in het Bosnisch (lang hr) ook bij 21, 31, 41 … (niet bij 11, 111).
function eenCitaat(n){ var l = (document.documentElement.lang || '').slice(0, 2); return (l === 'hr' || l === 'bs') ? (n % 10 === 1 && n % 100 !== 11) : n === 1; }
//  Javascript behorend bij dedoofpotgeneraal.nl  (vanilla JS, geen jQuery)

document.addEventListener('DOMContentLoaded', function () {

  function all(sel){ return document.querySelectorAll(sel); }
  function setCss(sel, obj){ all(sel).forEach(function(el){ for (var k in obj){ el.style.setProperty(k, obj[k]); } }); }
  function on(sel, ev, fn){ all(sel).forEach(function(el){ el.addEventListener(ev, fn); }); }
  function hover(sel, inFn, outFn){ all(sel).forEach(function(el){ el.addEventListener('mouseenter', inFn); el.addEventListener('mouseleave', outFn); }); }

  // smooth scroll naar ankers (voorheen jQuery .animate)
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a) return;
    var hash = a.getAttribute('href');
    if (!hash || hash.charAt(0) !== '#' || hash.length < 2) return;
    var target = document.querySelector(hash);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
    history.pushState(null, '', hash);
  });

  // menubar
  on('#gloss1', 'mouseover', function(){ setCss('.navigation', {'stroke-width':'4px'}); });
  on('#gloss1', 'mouseout',  function(){ setCss('.navigation', {'stroke-width':'3.5px'}); });

  // sociale media
  var socials = [
  { container: ".container102", icon: "facebook" },
  { container: ".container103", icon: "twitter"  },
  { container: ".container104", icon: "linkedin" },
  { container: ".container105", icon: "whatsapp" },
  { container: ".container106", icon: "email"    }
];
  socials.forEach(function (s) {
    hover(s.container + ' .socialmedia',
      function(){ setCss('#'+s.icon+'1', {'stroke-width':'2px'});  setCss('#'+s.icon+'2', {'filter':'opacity(100%)'}); },
      function(){ setCss('#'+s.icon+'1', {'stroke-width':'0.5px'}); setCss('#'+s.icon+'2', {'filter':'opacity(60%)'}); }
    );
  });

  // recensies: elke citaatkaart licht op bij hover. Welke achtergrond daarna
  // terugkomt bepaalt de klasse table1/table2 op de kaart zelf, en niet langer een
  // vaste lijst per kaart: de citatenfilter hieronder legt het schaakbordpatroon
  // opnieuw, en een onthouden kleur zou dan niet meer kloppen.
  var hoverInGradient = 'linear-gradient(135deg, #CED3D7, #CED3D7 50%, #E0E1E2 100%)';
  all('.sectie a.citations').forEach(function (a) {
    var kaart = a.querySelector('table.table1, table.table2');
    if (!kaart) return;
    function plus(aan) {
      var use = kaart.querySelector('svg use');
      if (!use) return;
      if (aan) {
        if (use.getAttribute('href') === '#red') { use.dataset.originalHref = '#red'; use.setAttribute('href', '#plus-red'); }
      } else if (use.dataset.originalHref) {
        use.setAttribute('href', use.dataset.originalHref); delete use.dataset.originalHref;
      }
    }
    a.addEventListener('mouseenter', function () {
      kaart.style.setProperty('background-image', hoverInGradient);
      plus(true);
    });
    a.addEventListener('mouseleave', function () {
      // inline overschrijving weghalen; .table1 of .table2 levert daarna zelf weer
      // de juiste achtergrond, welke van de twee de kaart op dat moment ook draagt
      kaart.style.removeProperty('background');
      kaart.style.removeProperty('background-image');
      plus(false);
    });
  });

  // laatste button
  on('#ton3','mouseover', function(){ setCss('#ton4', {'background-image':'linear-gradient(110deg, #F00000, #F00000 100%)'}); });
  on('#ton3','mouseout',  function(){ setCss('#ton4', {'background-image':'linear-gradient(110deg, #C00000, #B00000 100%)'}); });

  // boxen. De rode balk boven en onder de knop is een inset-schaduw en geen rand,
  // want een rand loopt in de afgeronde hoek een stukje langs de zijkant mee.
  // Sinds 14 dec 2026 zijn de rode tegels en de pijl effen #B00000 (stylesheet). Bij het verlaten gaat de inline
  // opmaak daarom weg en geldt de stylesheet weer; eerst zette dit de donkere balken (#A00000) en de donkere pijl
  // (#900000) van het oude verloop terug (Eli: „Dit heb je nog steeds niet opgelost”).
  var balkAan  = 'inset 0 5px 0 #B00000, inset 0 -5px 0 #B00000';
  ['box1','box2','box5'].forEach(function(box){
    on('#'+box,'mouseover', function(){ setCss('.kleur36', {'box-shadow':balkAan}); setCss('.'+box, {'fill':'#DD0000'}); });
    on('#'+box,'mouseout',  function(){ setCss('.kleur36', {'box-shadow':''}); setCss('.'+box, {'fill':''}); });
  });
  ['box3','box4'].forEach(function(box){
    on('#'+box,'mouseover', function(){ setCss('.'+box, {'color':'#FFFFFF'}); });
    on('#'+box,'mouseout',  function(){ setCss('.'+box, {'color':'#B00000'}); });
  });

  // Interactieve reveal Europakaart (#europeanim): speelt eenmalig af zodra het kaartje in beeld scrollt.
  // Progressieve verbetering: bij prefers-reduced-motion of ontbrekende IntersectionObserver blijft de kaart volledig zichtbaar.
  (function(){
    var m = document.getElementById('europeanim');
    if (!m) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;
    m.classList.add('arm');
    var io = new IntersectionObserver(function(en){
      en.forEach(function(e){
        if (e.isIntersecting) { requestAnimationFrame(function(){ m.classList.add('play'); }); io.disconnect(); }
      });
    }, { threshold: 0.35 });
    io.observe(m);
  })();

  // Interactieve citatenfilter: verdeelt de honderd citaatkaarten over groepen
  // en toont per keuze alleen die kaarten. In welke groep een citaat valt staat
  // als data-stem op de cel in de HTML, zodat verhuizen een kwestie van een
  // attribuut is. Een kaart mag in meer dan een groep zitten: de rollen sluiten
  // elkaar uit en tellen samen op tot honderd, maar een dwarsgroep als de
  // Bosnische stemmen loopt daar doorheen. Scheid ze met een spatie. De opschriften staan als data-attribuut op de balk
  // zelf, want die verschillen per taal. Zonder JS wordt de balk niet gevuld en
  // blijft de volledige lijst gewoon staan.
  (function () {
    var bar = document.getElementById('stemFilter');
    if (!bar) return;
    /* De herkomstbalk staat alleen op de Nederlandse pagina; op de vier andere talen
       ontbreekt de div en blijft alles hieronder eromheen werken alsof hij er niet is. */
    var vlagBar = document.getElementById('stemVlaggen');
    /* De kopregel met 'alle citaten' en de drie schakelaars, en de balk met de
       brondocumenten. Ontbreken ze, dan werkt de rest eromheen. */
    var kopBar = document.getElementById('stemKop');
    var bronBar = document.getElementById('stemBronnen');
    var secties = [].slice.call(document.querySelectorAll('table.sectie'));
    if (!secties.length) return;

    // De datum van elk citaat klein onder het bolletje, in hoofdletters. De datum
    // staat als data-datum op de cel; we tonen alleen de precisie die we echt hebben
    // (JJJJ, MAAND JJJJ of D MAAND JJJJ) en verzinnen dus nooit een dag. Maandnamen
    // per taal, gekozen op het lang-attribuut van de pagina.
    var MND = { nl:['JAN','FEB','MRT','APR','MEI','JUN','JUL','AUG','SEP','OKT','NOV','DEC'],
                en:['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'],
                de:['JAN','FEB','MÄR','APR','MAI','JUN','JUL','AUG','SEP','OKT','NOV','DEZ'],
                fr:['JANV','FÉVR','MARS','AVR','MAI','JUIN','JUIL','AOÛT','SEPT','OCT','NOV','DÉC'],
                es:['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'],
                ru:['ЯНВ','ФЕВ','МАР','АПР','МАЙ','ИЮН','ИЮЛ','АВГ','СЕН','ОКТ','НОЯ','ДЕК'],
                hr:['JAN','FEB','MAR','APR','MAJ','JUN','JUL','AVG','SEP','OKT','NOV','DEC'] };
    var taal = (document.documentElement.getAttribute('lang') || 'nl').slice(0,2).toLowerCase();
    var maanden = MND[taal] || MND.nl;
    // 'today' = altijd actueel (Overduyns LinkedIn-gedenkprofiel staat er nog steeds)
    function vandaag() { var d = new Date();
      return d.getFullYear() + '-' + ('0'+(d.getMonth()+1)).slice(-2) + '-' + ('0'+d.getDate()).slice(-2); }
    function res(iso) { return iso === 'today' ? vandaag() : iso; }
    function datumLabel(iso) {
      iso = res(iso);
      if (!iso) return '';
      var p = iso.split('-');
      if (p.length === 1) return p[0];
      var m = maanden[parseInt(p[1], 10) - 1];
      if (p.length === 2) return m + ' ' + p[0];
      return parseInt(p[2], 10) + ' ' + (m === 'МАЙ' ? 'МАЯ' : m) + ' ' + p[0];   // Russisch: na een dag de genitief
    }
    // Dezelfde datum voluit, voor de bronregel: daar staat hij in lopende tekst en dus
    // in de schrijfwijze van de pagina zelf (23 augustus 2024, 23 August 2024,
    // 23. August 2024, 23 août 2024 en 1er voor de eerste, 23. augusta 2024.). Het
    // Bosnisch (lang=hr) zet de maand na een dag in de genitief en sluit het jaartal
    // af met een punt. Ook hier alleen de precisie die we echt hebben.
    var MNDV = { nl:['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'],
                 en:['January','February','March','April','May','June','July','August','September','October','November','December'],
                 de:['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],
                 fr:['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],
                 es:['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],
                 ru:['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'],
                 hr:['januar','februar','mart','april','maj','juni','juli','august','septembar','oktobar','novembar','decembar'] };
    var MNDG = ['januara','februara','marta','aprila','maja','juna','jula','augusta','septembra','oktobra','novembra','decembra'];
    var MNDR = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
    var voluit = MNDV[taal] ? taal : 'nl';
    function datumVoluit(iso) {
      iso = res(iso);
      if (!iso) return '';
      var p = iso.split('-'), punt = (voluit === 'hr') ? '.' : (voluit === 'ru') ? '\u00A0г.' : '';
      if (p.length === 1) return p[0] + punt;
      var i = parseInt(p[1], 10) - 1;
      if (p.length === 2) return MNDV[voluit][i] + (voluit === 'es' ? ' de ' : ' ') + p[0] + punt;
      var d = parseInt(p[2], 10);
      if (voluit === 'hr') return d + '. ' + MNDG[i] + ' ' + p[0] + '.';
      if (voluit === 'de') return d + '. ' + MNDV.de[i] + ' ' + p[0];
      if (voluit === 'fr') return (d === 1 ? '1er' : d) + ' ' + MNDV.fr[i] + ' ' + p[0];
      if (voluit === 'ru') return d + '\u00A0' + MNDR[i] + ' ' + p[0] + punt;   // 14 декабря 2015 г.
      if (voluit === 'es') return d + ' de ' + MNDV.es[i] + ' de ' + p[0];   // RAE: 14 de diciembre de 2015
      return d + ' ' + MNDV[voluit][i] + ' ' + p[0];
    }
    // De landcode achter een vlagteken: twee regionale-indicatorletters (de N en de L
    // van de Nederlandse vlag) terug naar 'NL'. Dat is het opschrift op de
    // herkomstknoppen en tegelijk de sleutel waaronder we tellen ('#NL'), met een '#'
    // ervoor zodat een land nooit botst met een rolgroep of een jaar.
    function landcode(vlag) {
      var uit = '';
      for (var i = 0; i < (vlag || '').length; i++) {
        var c = vlag.codePointAt(i);
        if (c >= 0x1F1E6 && c <= 0x1F1FF) { uit += String.fromCharCode(65 + c - 0x1F1E6); i++; }
      }
      return uit;
    }
    // De datum als boogje langs de onderkant van het bolletje. De cirkel in svgicon1
    // Het brontype (data-bron op de kaart-cel: Vonnis/Brief/Recensie/…), recht en
    // gecentreerd onder het bolletje (svgicon1: cirkel op 61,52, straal 38, onderkant
    // y=90). Bewust niet meegebogen met de bolling: dat oogt te speels voor deze site.
    function plaatsBrontype(svgIcon, type) {
      if (!svgIcon || !type) { return null; }
      var bestaat = svgIcon.querySelector('.kaartdatum');
      if (bestaat) { return bestaat; }
      var t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      t.setAttribute('class', 'kaartdatum');
      t.setAttribute('x', '61');
      t.setAttribute('y', '103.4');
      t.setAttribute('text-anchor', 'middle');
      t.textContent = type;
      svgIcon.appendChild(t);
      return t;
    }

    // De eerste zes sluiten elkaar uit; de drie daarna lopen daar dwars doorheen en overlappen dus met de rest. De rollen
    // tellen samen op tot 91 en niet tot 100: zes kaarten dragen bewust geen rol,
    // omdat ze in geen van de zes passen (staatshoofd, bibliotheek, museum, bank, een
    // EU-klokkenluider en een bankier). Die blijven bereikbaar via 'alle citaten'.
    // Volgorde: eerst de rollen, aflopend naar hoe bindend de stem is, van de
    // rechter tot de verslaggeving. Daarna de vier dwarsgroepen, van dichtbij
    // naar veraf, met de tegenstemmen achteraan.
    /* 'bosnische' staat hier bewust niet meer bij: die stemmen zijn via de landenrij te
       vinden en de groep blijft op de kaarten staan, dus terugzetten is deze regel. */
    var GROEPEN = ['rechters', 'defensie', 'parlementariers',
                   'deskundigen', 'betrokkenen', 'media',
                   'veteranen', 'tegenstemmen'];
    var aantal = { all: 0 };
    GROEPEN.forEach(function (g) { aantal[g] = 0; });
    /* De sleutelcitaten (10 dec 2026, Edwin): dezelfde twaalf als op mobiel, aangewezen met
       'sleutel' in data-stem. Ze staan niet in GROEPEN, want hun knop hoort in de kopregel
       naast 'alle citaten' en niet in de rij met sprekers. De pagina opent erop; draagt geen
       kaart de groep, dan blijft alles zoals het was en opent hij op alle citaten. */
    aantal.sleutel = 0;
    /* Per land het vlagteken zoals het op de kaart staat, zodat de knop straks
       dezelfde tekens draagt als de bronregel en dus dezelfde glyph uit
       flags-v161.woff2 pakt. */
    var vlagVan = {};
    /* De Wie-rij: per sleutel uit data-wie de naam, de registervorm en het beeld van de
       eerste kaart met die sleutel. De namen staan op de kaarten zelf (data-wienaam, bij
       personen ook data-wielijst), want ze zijn taalgebonden; de volgorde van eerste
       voorkomen wordt hieronder alfabetisch. */
    var wieInfo = {}, wieVolgorde = [];

    // Per sectie de oorspronkelijke rijen bewaren. 'Alle citaten' zet daarmee de
    // pagina exact terug zoals hij zonder filter staat, schaakbordpatroon incluis.
    // We verplaatsen de bestaande cellen en maken geen kopieen, zodat de
    // hover-listeners erop blijven zitten.
    var blokken = secties.map(function (tab) {
      var body = tab.tBodies[0] || tab;
      var kop = null, origRijen = [], kaarten = [];
      [].slice.call(body.rows).forEach(function (tr) {
        if (tr.querySelector('.tablehead')) { kop = tr; return; }
        // de cellen los meenemen: bij het filteren verhuizen ze naar nieuwe
        // rijen, en dan is de oude rij leeg als hij teruggezet moet worden
        origRijen.push({ tr: tr, cellen: [].slice.call(tr.cells) });
        [].slice.call(tr.cells).forEach(function (td) {
          var kaart = td.querySelector('table.table1, table.table2');
          if (!kaart) return;
          var groepen = (td.getAttribute('data-stem') || '').split(/\s+/)
                          .filter(function (g) { return g; });
          var im = td.querySelector('img[class*=sprite-]');
          var fk = im && (im.className || '').match(/sprite-[a-z0-9]+/);
          var vl = td.querySelector('.kleinvlaggetje');
          kaarten.push({ td: td, kaart: kaart, groepen: groepen, foto: fk ? fk[0] : null,
                         klasse: kaart.className, stijl: td.getAttribute('style'),
                         datum: res(td.getAttribute('data-datum')) || '',
                         volgorde: parseFloat(td.getAttribute('data-volgorde')) || Infinity,
                         /* plek binnen de sleutelcitaten (data-sleutelplek, 1 t/m 12), zodat
                            een sleutelcitaat ook buiten de sectievolgorde kan staan */
                         plek: parseFloat(td.getAttribute('data-sleutelplek')) || Infinity,
                         /* data-sorteer is de plek in de rij, data-datum is wat de kaart toont.
                            Ze lopen uiteen waar de bron alleen een maand prijsgeeft maar we wel
                            weten waar die stem in de reeks hoort. */
                         sleutel: res(td.getAttribute('data-sorteer')) ||
                                  res(td.getAttribute('data-datum')) || '',
                         vlag: vl ? vl.textContent.trim() : '',
                         doc: td.getAttribute('data-doc') || '' });
          var lab = plaatsBrontype(td.querySelector('.svgicon1'), td.getAttribute('data-bron'));
          var laatste = kaarten[kaarten.length - 1];
          laatste.label = lab;
          laatste.bron = td.getAttribute('data-bron') || '';
          // Net als op mobiel geen kale URL in de bronregel: daar staat het brontype,
          // onderstreept (.urls) als teken dat de kaart klikbaar is. Dat het woord ook
          // onder het bolletje staat is bewust aanvaard (Edwin, 2 okt 2026). Het adres
          // blijft in de HTML staan voor wie geen javascript draait en staat klikbaar op
          // de bewijskaart; de toelichting tussen haakjes erachter blijft ongemoeid, en
          // een kaart met een beschrijvende bronregel (zonder .urls) ook.
          var bronUrl = td.querySelector('p.col4 .urls');
          if (bronUrl && laatste.bron) { bronUrl.textContent = laatste.bron; }
          // De datum van de uitspraak vooraan in die regel, als los element vóór het
          // vlaggetje en 'Bron:'. Bewust niet erachter: data-datum is de dag van het
          // citaat en niet die van het brondocument ('Volledig gestoord' is van 2 maart
          // 1999, het ombudsmanrapport waar het in staat van 7 mei), en achter het
          // brontype zou hij als de datum van dat document lezen. Noemt de bronregel
          // dezelfde datum zelf al (een e-mail of een ontmoeting met dag erbij), dan
          // blijft hij vooraan weg; de zachte afbreekstreepjes tellen daarbij niet mee.
          var bronP = td.querySelector('p.col4');
          var voluitDatum = datumVoluit(td.getAttribute('data-datum'));
          if (bronP && voluitDatum && !bronP.querySelector('.brondatum') &&
              bronP.textContent.replace(/\u00AD/g, '').replace(/\u00A0/g, ' ').indexOf(voluitDatum.replace(/\u00A0/g, ' ').replace(/ г\.$/, '')) === -1) {
            var bd = document.createElement('span');
            bd.className = 'brondatum';
            bd.textContent = voluitDatum;
            bronP.insertBefore(document.createTextNode('\u00A0\u00B7 '), bronP.firstChild);
            bronP.insertBefore(bd, bronP.firstChild);
          }
          aantal.all++;
          groepen.forEach(function (g) { if (aantal[g] != null) { aantal[g]++; } });
          // per jaar meetellen voor de tijdlijn, met '@' ervoor zodat een jaar
          // nooit botst met een rolgroep
          var jr = (res(td.getAttribute('data-datum')) || '').slice(0, 4);
          if (jr) { aantal['@' + jr] = (aantal['@' + jr] || 0) + 1; }
          // en per land van herkomst, afgelezen aan het vlaggetje bij de bronregel
          var lc = landcode(laatste.vlag);
          if (lc) {
            aantal['#' + lc] = (aantal['#' + lc] || 0) + 1;
            if (!vlagVan[lc]) { vlagVan[lc] = laatste.vlag; }
          }
          // en per soort brondocument, met '$' ervoor als eigen naamruimte
          // en per naam, met '!' ervoor als eigen naamruimte
          var wk = td.getAttribute('data-wie');
          if (wk) {
            laatste.wie = wk;
            aantal['!' + wk] = (aantal['!' + wk] || 0) + 1;
            if (!wieInfo[wk]) {
              /* lijst: de registervorm voor de knop ('Bommel, Harry van'), alleen bij
                 personen; de kop en de tooltip houden de gewone volgorde van naam. */
              var lijst = td.getAttribute('data-wielijst');
              wieInfo[wk] = { naam: td.getAttribute('data-wienaam') || wk, lijst: lijst,
                              /* gesorteerd op wat er op de knop staat, zonder een lidwoord
                                 vooraan: 'de Volkskrant' hoort bij de V */
                              sort: (lijst || td.getAttribute('data-wienaam') || wk).replace(/^(de|het|the) /i, ''),
                              img: td.querySelector('.ttd1 img'),
                              /* de achtergrond van het logo zit niet in het beeld zelf maar
                                 in de cirkel erachter: bij het Rijk #154273 */
                              vul: (td.querySelector('.svgrect1') || { style: {} }).style.fill || '' };
              wieVolgorde.push(wk);
            }
          }
          if (laatste.doc) { aantal['$' + laatste.doc] = (aantal['$' + laatste.doc] || 0) + 1; }
        });
      });
      var ruimte = tab.nextElementSibling;
      return { tab: tab, body: body, kop: kop, origRijen: origRijen, kaarten: kaarten,
               ruimte: (ruimte && ruimte.tagName === 'P') ? ruimte : null };
    });

    /* De secties 13 t/m 17 stonden tot 10 dec 2026 achter een leesmeerknop, en filteren
       klapte dat blok open (extra()). Die knop is weg (Edwin: „Ja, weghalen”): alle citaten
       tonen er nu meteen honderd, net als op mobiel. */

    // De zeventien sectiekoppen vertellen het verhaal op volgorde. Een filter snijdt
    // daar juist dwars doorheen, en dan slaan die koppen niet meer op wat eronder
    // staat: bij de veteranen bleef er een kop met ondertitel over elk citaat staan.
    // Daarom gaan ze bij een filter weg en komt er een enkele kop met de naam van
    // het filter. Die kop is een kopie van een sectiekop, zodat de opmaak gelijk is;
    // het nummerbolletje gaat eruit, want dit is geen genummerde sectie. De tekst
    // eronder staat als data-attribuut op de balk, want die verschilt per taal.
    var filterRij = null;
    if (blokken[0] && blokken[0].kop) {
      filterRij = blokken[0].kop.cloneNode(true);
      var bolletje = filterRij.querySelector('td.tablewidth');
      if (bolletje && bolletje.parentNode) { bolletje.parentNode.removeChild(bolletje); }
    }
    var kopSjabloon = bar.getAttribute('data-kop') || '';

    // Een filter is een rolgroep ('media'), een jaar ('@2015') of een land ('#BA').
    // Het jaar komt uit data-datum, dat als JJJJ begint; 'today' telt als dit jaar.
    // Het land komt uit het vlaggetje bij de bronregel.
    function jaarVan(k) { return (k.datum || '').slice(0, 4); }
    function past(k, groep) {
      if (groep.charAt(0) === '@') { return jaarVan(k) === groep.slice(1); }
      // '#*' is de restknop: elk land dat geen eigen knop heeft
      if (groep === '#*') { return getoondeLanden.indexOf(landcode(k.vlag)) === -1; }
      if (groep.charAt(0) === '#') { return landcode(k.vlag) === groep.slice(1); }
      if (groep.charAt(0) === '$') { return k.doc === groep.slice(1); }
      if (groep.charAt(0) === '!') { return k.wie === groep.slice(1); }
      return k.groepen.indexOf(groep) !== -1;
    }

    /* De landnamen staan als 'NL=Nederland,BA=...' op de herkomstbalk zelf, want ze zijn
       taalgebonden, net als de opschriften op de sprekerbalk. Ze staan er voor alle
       vlaggen in het font, ook die nu geen citaat dragen: dan hoeft er bij een nieuwe
       stem alleen een kaart bij. Ontbreekt een land, dan blijft de code zelf de naam. */
    /* Welke landen een eigen knop krijgen. De rest gaat samen in een restknop, want negen
       knoppen die elk een enkel citaat opleveren maken de rij druk zonder iets te vinden. */
    var getoondeLanden = (vlagBar ? (vlagBar.getAttribute('data-tonen') || '') : '')
                           .split(',').map(function (x) { return x.trim(); })
                           .filter(function (x) { return x; });
    var landNaam = {}, landKort = {};
    if (vlagBar) {
      [['data-landen', landNaam], ['data-kort', landKort]].forEach(function (paarLijst) {
        (vlagBar.getAttribute(paarLijst[0]) || '').split(',').forEach(function (paar) {
          var d = paar.indexOf('=');
          if (d > 0) { paarLijst[1][paar.slice(0, d).trim()] = paar.slice(d + 1).trim(); }
        });
      });
    }

    // het opschrift van een filter: een rolgroep leest zijn naam van de balk, een jaar
    // gebruikt het sjabloon met {j} (zodat het Bosnisch er een punt achter kan zetten),
    // een land geeft zijn volle naam en niet de twee letters van de knop
    function opschriftVan(groep) {
      if (groep.charAt(0) === '@') {
        return (bar.getAttribute('data-jaar') || 'Jaar {j}').replace('{j}', groep.slice(1));
      }
      if (groep === '#*') {
        return ((vlagBar && vlagBar.getAttribute('data-overig')) || '{n}')
                 .replace('{n}', aantal['#*'] || 0);
      }
      if (groep.charAt(0) === '#') { return landNaam[groep.slice(1)] || groep.slice(1); }
      if (groep.charAt(0) === '$') {
        return (bronBar && bronBar.getAttribute('data-' + groep.slice(1))) || groep.slice(1);
      }
      if (groep.charAt(0) === '!') { return (wieInfo[groep.slice(1)] || {}).naam || groep.slice(1); }
      return bar.getAttribute('data-' + groep) || groep;
    }

    /* Voor schermlezers: de uitkomst van een filter staat ook in een vaste, onzichtbare
       statusregel. De kopregel zelf wordt bij elk filter uit de pagina gehaald en teruggezet,
       en een schermlezer leest alleen wijzigingen voor in een regel die blijft staan. De regel
       is met een inline stijl verborgen en niet via de stylesheet, zodat hij nooit in beeld
       komt. Hij wordt pas gevuld nadat de bezoeker zelf iets heeft gekozen (meldAan in kies). */
    var statusRegel = null, meldAan = false;
    function meldUitkomst(tekst) {
      if (!statusRegel) {
        statusRegel = document.createElement('p');
        statusRegel.setAttribute('role', 'status');
        statusRegel.setAttribute('aria-live', 'polite');
        statusRegel.style.cssText = 'position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0';
        document.body.appendChild(statusRegel);
      }
      if (meldAan) { statusRegel.textContent = tekst; }
    }
    /* De regel moet al in de pagina staan voordat er iets in verandert, anders mist een
       schermlezer de eerste melding. */
    meldUitkomst('');
    function filterKop(groep, inBeeld) {
      if (!filterRij) return;
      if (filterRij.parentNode) { filterRij.parentNode.removeChild(filterRij); }
      blokken.forEach(function (b) {
        if (b.kop) { b.kop.style.display = (groep === 'all') ? '' : 'none'; }
      });
      if (groep === 'all' || !inBeeld.length) { meldUitkomst(''); return; }
      var h = filterRij.querySelector('.tableheader');
      var p = filterRij.querySelector('.tabletext');
      if (h) {
        var opschrift = opschriftVan(groep);
        /* Een landnaam als kop zou lezen als 'stemmen uit Bosnie'; het gaat om de
           herkomst van de bron, en dat zegt het sjabloon erbij. */
        var kopVlag = vlagBar && vlagBar.getAttribute('data-kopvlag');
        if (groep.charAt(0) === '#' && kopVlag) { opschrift = kopVlag.replace('{x}', opschrift); }
        h.textContent = opschrift;
      }
      // Bij één citaat vervalt de zinsnede over de volgorde: van een volgorde spreken
      // bij één item is onzin. Daar staat een eigen sjabloon voor op de balk.
      if (p) {
        /* De sleutelcitaten zijn een keuze en geen tijdlijn: hun ondertitel zegt niets over
           een chronologische volgorde (data-kopsleutel, net als op mobiel). */
        var sj = (groep === 'sleutel' && bar.getAttribute('data-kopsleutel'))
                   ? bar.getAttribute('data-kopsleutel')
                   : (aantal[groep] === 1 && bar.getAttribute('data-kop1'))
                   ? bar.getAttribute('data-kop1') : kopSjabloon;
        p.textContent = sj.replace('{n}', aantal[groep]).replace('{t}', aantal.all);
      }
      meldUitkomst((h ? h.textContent + '. ' : '') + (p ? p.textContent : ''));
      inBeeld[0].body.insertBefore(filterRij, inBeeld[0].body.firstChild);
    }

    /* Het onderschrift onder het bolletje: het brontype, behalve zolang de jaarla in de
       kopregel openstaat, dan de verkorte datum. Een kaart zonder datum houdt zijn brontype.
       Eerder volgde het onderschrift ook de sprekers- en de landenla (rol, land); dat was
       meer mechaniek dan een bezoeker opmerkt en is teruggedraaid. */
    function labelVan(k) {
      var la = (typeof openPaneel !== 'undefined' && openPaneel) ? openPaneel.attr : '';
      if (la === 'data-kopjaar') { return datumLabel(k.datum) || k.bron; }
      return k.bron;
    }
    function labelsBij() {
      blokken.forEach(function (b) {
        b.kaarten.forEach(function (k) {
          if (k.label) { k.label.textContent = labelVan(k); }
        });
      });
    }

    function toon(groep) {
      actief = groep;
      labelsBij();
      var fotos = {};
      // eerst alle secties leegmaken; de koppen zelf blijven staan
      blokken.forEach(function (b) {
        [].slice.call(b.body.rows).forEach(function (tr) {
          if (tr !== b.kop) { b.body.removeChild(tr); }
        });
      });
      if (groep === 'all') {
        blokken.forEach(function (b) {
          b.kaarten.forEach(function (k) {
            k.kaart.className = k.klasse;
            if (k.stijl === null) { k.td.removeAttribute('style'); }
            else { k.td.setAttribute('style', k.stijl); }
            if (k.foto) { fotos[k.foto] = true; }
          });
          b.origRijen.forEach(function (r) {
            r.cellen.forEach(function (td) { r.tr.appendChild(td); });
            b.body.appendChild(r.tr);
          });
          b.tab.classList.remove('stem-leeg');
          b.zichtbaar = true;
        });
      } else {
        // Bij een filter lopen de kaarten door als een doorlopende lijst en niet
        // als zeventien losse roostertjes. Elke sectie begint anders zijn eigen rij,
        // en dan staat de halve breedte leeg zodra er maar een kaart in past: bij de
        // veteranen leverde dat zeven halve kaarten onder elkaar op. Ze verhuizen
        // daarom allemaal naar de eerste sectie, die als drager dient.
        var gekozen = [];
        blokken.forEach(function (b) {
          b.kaarten.forEach(function (k) {
            if (past(k, groep)) { gekozen.push(k); }
          });
        });
        // Op datum zetten. De datums staan als data-datum op de cel, geschreven als
        // JJJJ-MM-DD, of korter waar de bron niet meer prijsgaf: JJJJ-MM of JJJJ.
        // Zo staat er nooit een verzonnen dag. Vergelijken als tekst geeft vanzelf
        // de goede volgorde, want een kort jaartal is een beginstuk van elke datum
        // in dat jaar en komt er dus voor. Een kaart zonder datum zakt naar het
        // eind; bij gelijke datum blijft de oorspronkelijke volgorde staan, want
        // sorteren is stabiel. De sleutelcitaten houden de volgorde van de secties: dat
        // is een keuze uit het verhaal en geen tijdlijn, net als op mobiel.
        /* De sleutelcitaten op hun eigen plek (data-sleutelplek; 10 dec 2026, voor Bijleveld na
           Karabulut, die anders in sectie 1 direct na De Grave zou staan). Kaarten zonder plek
           houden de sectievolgorde, want sorteren is stabiel. */
        if (groep === 'sleutel') gekozen.sort(function (a, b) {
          return a.plek === b.plek ? 0 : (a.plek < b.plek ? -1 : 1);
        });
        if (groep !== 'sleutel') gekozen.sort(function (a, b) {
          if (!a.sleutel && !b.sleutel) { return 0; }
          if (!a.sleutel) { return 1; }
          if (!b.sleutel) { return -1; }
          if (a.sleutel !== b.sleutel) { return a.sleutel < b.sleutel ? -1 : 1; }
          // Op dezelfde dag beslist data-volgorde, waar de bron een uur of een
          // aanleiding prijsgeeft die de datum niet vastlegt: 1 gaat voor 2, en een
          // kaart zonder dat cijfer komt achteraan. Verder blijft de volgorde die van
          // de pagina, want sorteren is stabiel.
          if (a.volgorde !== b.volgorde) { return a.volgorde < b.volgorde ? -1 : 1; }
          return 0;
        });
        var drager = blokken[0], rij = null;
        gekozen.forEach(function (k, i) {
          // schaakbord opnieuw leggen: grijs waar rijnummer plus kolomnummer
          // even uitkomt, precies zoals het patroon in de ongefilterde pagina
          var basis = (((i >> 1) + (i & 1)) % 2 === 0) ? 'table1' : 'table2';
          k.kaart.className = k.klasse.replace(/table[12]/, basis);
          k.td.setAttribute('style', 'width:50%');
          if (i % 2 === 0) { rij = drager.body.insertRow(-1); }
          rij.appendChild(k.td);
          if (k.foto) { fotos[k.foto] = true; }
        });
        if (rij && gekozen.length % 2 === 1) {
          // oneven aantal: een lege cel ernaast houdt de kaart op halve breedte
          var vul = document.createElement('td');
          vul.setAttribute('colspan', '2');
          vul.setAttribute('style', 'width:50%');
          rij.appendChild(vul);
        }
        blokken.forEach(function (b, i) {
          var zicht = (i === 0 && gekozen.length > 0);
          b.zichtbaar = zicht;
          b.tab.classList.toggle('stem-leeg', !zicht);
        });
      }
      // De fotocredits in de voettekst volgen het filter: een credit hoort er alleen
      // te staan als de foto waar hij bij hoort ook in beeld is. De credit die drie
      // Europarlementariers samen noemt telt mee zodra een van de drie te zien is;
      // die drie dragen dezelfde groep en komen dus altijd samen. Credits die achter
      // de leesmeerknop staan blijven daarnaast verborgen zolang dat blok dicht is.
      [].slice.call(document.querySelectorAll('.fotocredit')).forEach(function (c) {
        var bij = (c.getAttribute('data-foto') || '').split(/\s+/);
        c.style.display = bij.some(function (f) { return fotos[f]; }) ? '' : 'none';
      });
      // Tussenruimtes. Elke sectie heeft er een onder zich, maar die onder de
      // allerlaatste sectie is kleiner: dat is de staart van het hele blok. Wordt
      // er gefilterd, dan mag de laatste sectie in beeld dus niet zijn eigen ruime
      // tussenruimte houden, want dan komt de staart daar nog bovenop en staat er
      // bij het ene filter meer wit onder de citaten dan bij het andere.
      var inBeeld = blokken.filter(function (b) { return b.zichtbaar; });
      var staart = blokken[blokken.length - 1];
      var laatsteInBeeld = inBeeld[inBeeld.length - 1];
      blokken.forEach(function (b) {
        if (!b.ruimte) return;
        var toonRuimte = (b === staart) || (b.zichtbaar && b !== laatsteInBeeld);
        b.ruimte.classList.toggle('stem-leeg', !toonRuimte);
      });
      filterKop(groep, inBeeld);
      /* Kaart 1, 2, 5, 6, 9, 10 en 11 hebben bij de sleutelcitaten een eigen, kort
         bijschrift, omdat de kaarten waarop het volledige leunt daar ontbreken: kaart 1 krijgt het
         tegenwicht van de psycholoog in een eigen zin, kaart 5 laat de verwijzing naar Overduyn weg en
         kaart 9 stelt haar voor, kaart 2, 6 en 10 zijn neutraler (alleen hier; bij Alle citaten dragen de
         oorspronkelijke de lijn van hun sectie, Edwin: „Ja, terugzetten”), kaart 11 laat de dwangsommen weg, die bij
         Alle citaten in hun eigen sectie wel thuishoren (11 dec 2026, na de koude lezingen; Edwin: „Ja, doorvoeren”, „Bij kaart 11 wil ik bij 100-stemmenpresentatie dat van die dwangsommen er absoluut bij”). In de
         html staat alleen het volledige bijschrift; het korte zit in data-sleutel en wordt hier
         ingewisseld. Zo lezen AI-lezers en zoekmachines, die de html zonder script uitlezen, per kaart
         één bijschrift in plaats van twee aan elkaar geplakte. */
      [].slice.call(document.querySelectorAll('.wisselbijschrift')).forEach(function (el) {
        if (el.volledigBijschrift === undefined) el.volledigBijschrift = el.innerHTML;
        var html = (groep === 'sleutel') ? el.getAttribute('data-sleutel') : el.volledigBijschrift;
        if (el.innerHTML !== html) el.innerHTML = html;
      });
      sleutelMeer(groep === 'sleutel' && aantal.sleutel > 0);
    }

    /* Onder de sleutelcitaten een doorverwijzing naar alle citaten (10 dec 2026, na de koude
       lezing: wie de twaalf uit heeft, hoeft niet terug te scrollen naar de kopregel). Hij is
       een kopie van de vroegere leesmeerknop onder sectie 12: dezelfde tussenruimte van 30pt
       erboven, dezelfde alinea met marge eronder, dezelfde onderstreepte tekst met chevron, en
       dus ook dezelfde ruimte erboven en eronder (Edwin: „net zoals de space boven en onder
       deze knop”: 32 en 58 pixels). Opschrift uit data-sleutelmeer op de balk. */
    var sleutelMeerDelen = null;
    function sleutelMeer(aan) {
      var tekst = bar.getAttribute('data-sleutelmeer');
      if (!tekst) { return; }
      if (!sleutelMeerDelen) {
        if (!aan) { return; }
        var ruimte = document.createElement('p');
        ruimte.style.fontSize = '30pt';
        ruimte.innerHTML = '<span>&nbsp;</span>';
        var alinea = document.createElement('p');
        alinea.className = 'sleutelmeer';
        alinea.setAttribute('style', 'text-align:center;margin:-14px 0 5px 0;');
        var a = document.createElement('a');
        a.href = 'javascript:void(0);';
        a.setAttribute('role', 'button');
        a.className = 'cursor noshadow';
        a.style.textDecoration = 'none';
        var o = document.createElement('span');
        o.style.position = 'relative';
        var t = document.createElement('span');
        t.className = 'bijschrift3 eclilight';
        t.textContent = tekst.replace('{t}', aantal.all);
        var pijl = document.createElement('span');
        pijl.style.position = 'absolute';
        pijl.innerHTML = "<svg class=meer1><polyline points='4.5,6.5 10,13.5 15.5,6.5' class=meer2></polyline></svg>";
        o.appendChild(t); o.appendChild(pijl); a.appendChild(o); alinea.appendChild(a);
        a.addEventListener('click', function (e) {
          e.preventDefault();
          allesDirect();
          /* naar het begin van de lijst: de kop van sectie 1 */
          var doel = sectieAnkers[0] || blokken[0].tab;
          if (doel && doel.scrollIntoView) { doel.scrollIntoView(); }
        });
        /* vóór de tussenruimte onder de allerlaatste sectie (de staart); die verbergt de
           link zolang hij in beeld is, want onder de link staat al de eigen ruimte van het
           blok. Alle secties ertussen staan dan verborgen. */
        var staartB = blokken[blokken.length - 1];
        var plek = staartB.ruimte || staartB.tab.nextSibling;
        plek.parentNode.insertBefore(ruimte, plek);
        plek.parentNode.insertBefore(alinea, plek);
        sleutelMeerDelen = [ruimte, alinea];
      }
      sleutelMeerDelen.forEach(function (el) { el.style.display = aan ? '' : 'none'; });
      var staart = blokken[blokken.length - 1].ruimte;
      if (staart) { staart.style.display = aan ? 'none' : ''; }
    }

    /* Drie balken filteren dezelfde lijst: de rollen bovenaan, de jaren in de tijdlijn
       en de herkomst onderaan. Er is er steeds \u00E9\u00E9n actief, dus alle knoppen \u2014 waar ze
       ook staan \u2014 delen \u00E9\u00E9n selectie. */
    var alleKnoppen = [], kopKnoppen = [], groepKnoppen = [], jaarKnoppen = [],
        vlagKnoppen = [], docKnoppen = [], wieKnoppen = [], actief = 'all';
    /* Haak voor de herkomstbalk: die verbergt een deel van zijn knoppen en moet na elke
       keuze opnieuw bepalen welke er te zien zijn. */
    var naKeuze = null;
    function kies(knop, groep) {
      alleKnoppen.forEach(function (k) {
        k.setAttribute('aria-pressed', k === knop ? 'true' : 'false');
      });
      meldAan = true;
      metOvergang(function () { toon(groep); });
      if (naKeuze) { naKeuze(); }
    }
    /* De opties: vlag = het vlagteken voor het opschrift, kaal = zonder telling (het
       bolletje blijft), klasse = een omhulsel om het opschrift zodat het apart te zetten
       is, tip = een kant-en-klare tooltip, naam = wat een schermlezer voorleest als het
       opschrift zelf te kort is, reeks = de lijst waarin de knop meeloopt bij het
       stappen. */
    function maakKnop(groep, opschrift, opt) {
      opt = opt || {};
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-pressed', 'false');
      b.setAttribute('data-groep', groep);   /* zodat de zoekfunctie de knop kan aanwijzen */
      if (opt.vlag) {
        var vv = document.createElement('span');
        vv.className = 'vlag';
        vv.textContent = opt.vlag;
        b.appendChild(vv);
        b.appendChild(document.createTextNode(' '));
      }
      if (opt.klasse) {
        var op = document.createElement('span');
        op.className = opt.klasse;
        op.textContent = opschrift;
        b.appendChild(op);
      } else {
        b.appendChild(document.createTextNode(opschrift + ' '));
      }
      /* Een kale knop draagt alleen zijn vlag en zijn opschrift, zonder telling. Het
         bolletje blijft altijd staan, want dat zegt in alle drie de balken hetzelfde:
         dit is de stand van het filter. */
      if (!opt.kaal) {
        var telling = document.createElement('span');
        telling.className = 'mf-count';
        telling.textContent = aantal[groep];
        b.appendChild(telling);
        b.appendChild(document.createTextNode(' '));
      }
      var stip = document.createElement('span');
      stip.className = 'mf-dot';
      stip.setAttribute('aria-hidden', 'true');
      b.appendChild(stip);
      // Twee letters zeggen een schermlezer niets; die krijgt de volle landnaam.
      if (opt.naam) { b.setAttribute('aria-label', opt.naam); }
      /* Tooltip uit de taalpagina: 'all' krijgt zijn eigen zin, de rest het sjabloon met
         het opschrift erin. Staat het sjabloon er niet, dan blijft de knop zonder tooltip. */
      if (opt.tip) {
        b.title = opt.tip;
      } else {
        var tipSjabloon = bar.getAttribute(groep === 'all' ? 'data-tipall' : 'data-tip');
        if (tipSjabloon) {
          b.title = tipSjabloon.replace('{x}', opschrift).replace('{n}', aantal[groep]);
        }
      }
      b.addEventListener('click', function () { kies(b, groep); });
      alleKnoppen.push(b);
      (opt.reeks || groepKnoppen).push({ sleutel: groep, knop: b });
      return b;
    }

    /* De kopregel: de sleutelcitaten (als er zijn) en 'alle citaten', in die volgorde, zoals
       op mobiel. */
    var KOP = aantal.sleutel ? ['sleutel', 'all'] : ['all'];
    /* Wijst het adres naar een plek in de lijst zelf (een sectiekop of een citaat, vanaf een
       bewijskaart of een gedeelde link), dan opent de pagina op alle citaten: in de sleutel-
       citaten staan die koppen en de meeste kaarten niet. Dit moet vóór het eerste filter
       gebeuren, want daarna hangen de verborgen kaarten niet meer in de pagina en vindt
       getElementById ze niet. */
    /* Het anker van elke sectie (span.anker vóór de tabel) is het eerste element met die
       klasse vóór de tabel in documentvolgorde. Niet nextElementSibling: de parser zet een
       deel van die ankers in een open gebleven span, en dan is de tabel geen buur meer. */
    var sectieAnkers = [];
    secties.forEach(function (tab) {
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT, null);
      w.currentNode = tab;
      var n;
      while ((n = w.previousNode())) {
        if (n.classList && n.classList.contains('anchor')) {
          sectieAnkers.push(n);
          /* Een kop kan twee ankers naast elkaar hebben (oud en nieuw, sinds 21 dec 2026). */
          while ((n = w.previousNode()) && n.classList && n.classList.contains('anchor')) { sectieAnkers.push(n); }
          break;
        }
        if (n.matches && n.matches('table.sectie')) { break; }
      }
    });
    function inLijst(el) {
      if (!el) { return false; }
      // een kaart die het filter uit de pagina heeft gehaald, hoort per definitie bij de lijst
      if (!el.isConnected) { return true; }
      if (el.closest && el.closest('table.sectie')) { return true; }
      return sectieAnkers.indexOf(el) !== -1;
    }
    function hashDoel() {
      var h = location.hash.slice(1);
      if (!h) { return null; }
      try { h = decodeURIComponent(h); } catch (e) {}
      var el = document.getElementById(h);
      if (el) { return el; }
      // een kaart die door het filter uit de pagina is gehaald
      var raak = null;
      blokken.forEach(function (b) {
        b.kaarten.forEach(function (k) {
          [].slice.call(k.td.querySelectorAll('[id]')).forEach(function (x) {
            if (!raak && x.id === h) { raak = x; }
          });
        });
      });
      return raak;
    }
    var start = (KOP[0] === 'sleutel' && !inLijst(hashDoel())) ? 'sleutel' : 'all';
    KOP.concat(GROEPEN).forEach(function (g) {
      if (g !== 'all' && !aantal[g]) return;
      var inKop = (KOP.indexOf(g) !== -1);
      /* de knoppen van de kopregel lopen in de stapreeks vooraan, los van de rollen: die
         zitten in een rij die open- en dichtklapt */
      var b = maakKnop(g, bar.getAttribute('data-' + g) || g,
                       (inKop && kopBar) ? { klasse: 'paneel-tekst', reeks: kopKnoppen }
                                         : undefined);
      if (g === start) { b.setAttribute('aria-pressed', 'true'); }
      // de kopregel staat altijd in beeld
      ((inKop && kopBar) ? kopBar : bar).appendChild(b);
    });
    if (start !== 'all') { toon(start); }

    /* Alle citaten tonen, meteen en zonder overgang, voor wie van buiten het filter naar een
       plek in de lijst moet: de zoekfunctie (zoeken-v161.js) en een link binnen de pagina.
       Een overgang zou het werk pas na een tel doen, en dan scrolt de aanroeper al. Geeft
       true terug als er iets veranderde. */
    function allesDirect() {
      if (actief === 'all') { return false; }
      alleKnoppen.forEach(function (k) {
        k.setAttribute('aria-pressed', k.getAttribute('data-groep') === 'all' ? 'true' : 'false');
      });
      toon('all');
      if (naKeuze) { naKeuze(); }
      return true;
    }
    window.ddgStemmenAlles = function (el) {
      return inLijst(el) ? allesDirect() : false;
    };
    /* Een link binnen de pagina naar een sectiekop of citaat, terwijl er gefilterd is: eerst
       alle citaten, dan zelf erheen springen (de browser sprong al toen het doel nog verborgen
       stond). */
    window.addEventListener('hashchange', function () {
      var el = hashDoel();
      if (!inLijst(el) || !allesDirect()) { return; }
      if (el.scrollIntoView) { el.scrollIntoView(); }
    });

    /* De knoppen vullen hun regel uit, zoals uitgevulde tekst: de ruimte die aan het
       eind van een regel overblijft, wordt gelijk over de knoppen van die regel verdeeld
       en links en rechts binnen elke knop bijgeteld. De laatste regel blijft ongemoeid —
       die uitvullen zou twee knoppen over de volle breedte uitrekken. Bij een andere
       vensterbreedte lopen de regels anders, dus opnieuw rekenen bij resize. */
    /* ookEenRegel: staan alle knoppen op een regel, vul die dan toch uit. Dat is de
       herkomstbalk: veertien knoppen van bijna gelijke breedte laten anders een gat van
       ruim honderdvijftig pixels rechts open, onder een tijdlijn die wel de volle
       breedte pakt. Bij de sprekerbalk blijft de slotregel ongemoeid; daar zou hij twee
       of drie knoppen over de hele breedte uitrekken. */
    function vulRegelsUit(balk, ookEenRegel) {
      if (!balk) { return; }
      var knoppen = [].slice.call(balk.querySelectorAll('button'));
      if (!knoppen.length) { return; }
      knoppen.forEach(function (b) { b.style.paddingLeft = ''; b.style.paddingRight = ''; });
      var rijen = [], rij = [], vorige = null;
      knoppen.forEach(function (b) {
        var top = Math.round(b.offsetTop);
        if (vorige !== null && top !== vorige) { rijen.push(rij); rij = []; }
        rij.push(b); vorige = top;
      });
      if (rij.length) { rijen.push(rij); }
      if (rijen.length < 2 && !ookEenRegel) { return; }
      var stijl = getComputedStyle(balk);
      var gat = parseFloat(stijl.columnGap || stijl.gap) || 0;
      var binnen = balk.clientWidth - parseFloat(stijl.paddingLeft) - parseFloat(stijl.paddingRight);
      var laatsteErbij = 0;
      // een enkele regel is zijn eigen slotregel: die moet dan wel meedoen
      (rijen.length < 2 ? rijen : rijen.slice(0, -1)).forEach(function (r) {
        var som = 0;
        r.forEach(function (b) { som += b.getBoundingClientRect().width; });
        var over = binnen - som - gat * (r.length - 1);
        if (over < 2) { return; }
        // een pixel marge laten staan, anders duwt afronding de laatste knop een regel omlaag
        var erbij = Math.floor(((over - 1) / (r.length * 2)) * 100) / 100;
        laatsteErbij = erbij;
        r.forEach(function (b) {
          var p = parseFloat(getComputedStyle(b).paddingLeft);
          b.style.paddingLeft = (p + erbij) + 'px';
          b.style.paddingRight = (p + erbij) + 'px';
        });
      });
      // De slotregel wordt niet uitgevuld, maar krijgt wel dezelfde padding als de regel
      // erboven: knoppen van gelijke tekstlengte horen even breed te zijn, ongeacht op
      // welke regel ze staan.
      if (laatsteErbij > 0 && rijen.length > 1) {
        rijen[rijen.length - 1].forEach(function (b) {
          var p = parseFloat(getComputedStyle(b).paddingLeft);
          b.style.paddingLeft = (p + laatsteErbij) + 'px';
          b.style.paddingRight = (p + laatsteErbij) + 'px';
        });
      }
    }
    /* De herkomstbalk vult niet uit maar krijgt knoppen van gelijke breedte: veertien
       vlaggen naast elkaar horen een raster te vormen en geen rij van veertien verschillende
       maten. Hoeveel er op een regel staan bepaalt data-perrij op de balk; hieruit volgt de
       breedte, zodat de regel precies vol is. Past dat aantal niet meer, op een smaller
       scherm, dan zakt het vanzelf tot het wel kan. */
    function gelijkeBreedte(balk, perRij) {
      if (!balk || !perRij) { return; }
      /* De uitklapknop telt niet mee: die is breder dan een landknop en zou de hele
         rekensom naar zich toe trekken. Verborgen knoppen meten we niet, maar ze krijgen
         wel dezelfde breedte, zodat er bij het uitklappen niets verspringt. */
      var knoppen = [].slice.call(balk.querySelectorAll('button:not(.vlag-meer)'));
      if (!knoppen.length) { return; }
      knoppen.forEach(function (b) { b.style.width = ''; b.style.paddingLeft = ''; b.style.paddingRight = ''; });
      var inBeeld = knoppen.filter(function (b) { return b.offsetParent; });
      if (!inBeeld.length) { return; }
      var breedste = 0;
      inBeeld.forEach(function (b) {
        var w = b.getBoundingClientRect().width;
        if (w > breedste) { breedste = w; }
      });
      var stijl = getComputedStyle(balk);
      var gat = parseFloat(stijl.columnGap || stijl.gap) || 0;
      var binnen = balk.clientWidth - parseFloat(stijl.paddingLeft) - parseFloat(stijl.paddingRight);
      /* Een pixel van de regel afhalen voordat we delen. Zonder die marge komt de rij
         precies op de breedte van de balk uit, en dan is een fractie van een pixel in de
         opmaak genoeg om de laatste knop een regel omlaag te duwen. Dezelfde marge die
         het uitvullen van de sprekerbalk aanhoudt. */
      var n = Math.min(perRij, knoppen.length), breed = 0;
      while (n > 1) {
        breed = (binnen - gat * (n - 1) - 1) / n;
        if (breed >= breedste) { break; }
        n--;
      }
      if (n < 2 || breed < breedste) { return; }
      breed = Math.floor(breed * 100) / 100;
      knoppen.forEach(function (b) { b.style.width = breed + 'px'; });
      /* Controleren of het ook echt zo valt. Bij een afwijkende zoomfactor of een andere
         afronding kan er alsnog een knop omvallen; dan halen we er nog een pixel af en
         kijken opnieuw. Drie pogingen is ruim: elke ronde scheelt een hele pixel per knop. */
      for (var poging = 0; poging < 3; poging++) {
        var eersteRij = 0, top = Math.round(inBeeld[0].offsetTop);
        inBeeld.forEach(function (b) { if (Math.round(b.offsetTop) === top) { eersteRij++; } });
        if (eersteRij >= n || inBeeld.length < n) { break; }
        breed = Math.floor((breed - 1) * 100) / 100;
        if (breed < breedste) { break; }
        knoppen.forEach(function (b) { b.style.width = breed + 'px'; });
      }
    }

    vulRegelsUit(bar);
    // beide balken opnieuw meten, en niet de functie zelf als luisteraar: die krijgt
    // dan het event mee als balk
    /* Past de kopregel met de sleutelcitaten erbij niet op een regel, dan breekt hij na het
       paar sleutelcitaten en alle citaten (kop-twee in de stylesheet) en niet ergens tussen de
       schakelaars. Meten zonder de klasse: valt er dan een knop onder de eerste, dan is er te
       weinig ruimte. Bij elke breedte opnieuw, en vóór de lijntjes, want die hangen aan de
       plek van de schakelaars. */
    function kopRegels() {
      if (!kopBar || KOP.length < 2) { return; }
      kopBar.classList.remove('kop-twee');
      var knoppen = kopBar.querySelectorAll('button');
      if (!knoppen.length) { return; }
      var boven = knoppen[0].getBoundingClientRect().top, om = false;
      [].forEach.call(knoppen, function (b) {
        if (b.getBoundingClientRect().top > boven + 2) { om = true; }
      });
      kopBar.classList.toggle('kop-twee', om);
    }
    window.addEventListener('resize', function () {
      kopRegels();
      // alleen de rij die openstaat valt te meten; de andere staan op display:none
      if (typeof openPaneel !== 'undefined' && openPaneel) { meetPaneel(openPaneel); }
      else { vulRegelsUit(bar); }
    });

    /* Landen op de filterbalk, net onder de header. De headerhoogte meten we op het
       moment zelf, want die verschilt per schermbreedte. */
    function naarBalk() {
      var hdr = document.querySelector('.header');
      var hoog = hdr ? Math.round(hdr.getBoundingClientRect().height) : 0;
      var off = (window.pageYOffset || document.documentElement.scrollTop);
      /* Naar de kopregel en niet naar de sprekerbalk: die laatste is een uitklapbare rij
         en kan dichtstaan, en een verborgen element heeft geen plek op de pagina. */
      var anker = (kopBar && kopBar.querySelector('button')) ? kopBar : bar;
      var y = Math.max(0, Math.round(anker.getBoundingClientRect().top + off - hoog - 8));
      // Oudere Safari kent het optie-object van scrollTo niet en leest het als
      // scrollTo(undefined, undefined): je belandt dan boven aan de pagina.
      if ('scrollBehavior' in document.documentElement.style) {
        window.scrollTo({ top: y, behavior: 'smooth' });
      } else {
        window.scrollTo(0, y);
      }
    }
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
      stapReeks().forEach(function(x){ if(x.sleutel === start){ raak = x; } });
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
      /* Klikt iemand door voordat de vorige overgang klaar is, dan breekt de browser die af
         en wijst hij de beloftes van die overgang af. Wij wachten er niet op — het werk is
         in doe() al gedaan — maar zonder vangnet belandt zo'n afwijzing als fout in de
         console. Vandaar deze twee lege vangers. */
      if (vt) {
        if (vt.ready && vt.ready.catch) { vt.ready.catch(function () {}); }
        if (vt.finished && vt.finished.catch) { vt.finished.catch(function () {}); }
      }
      setTimeout(doe, 250);
    }

    /* De reeks loopt in de volgorde van de kopregel: alle citaten, de sprekers, de jaren,
       de landen en de documenten. Een meegestuurde ?filter= vindt hierin zijn knop. */
    function stapReeks() {
      return kopKnoppen.concat(groepKnoppen, jaarKnoppen, vlagKnoppen, docKnoppen, wieKnoppen);
    }

    /* De tijdlijn: één staafje per jaar tussen het eerste en het laatste citaat, met
       een hoogte naar het aantal stemmen van dat jaar. De lege jaren blijven staan —
       de stilte tussen 2000 en 2014 hoort bij het verhaal, en dat is precies wat een
       bezoeker moet zien: hoe lang deze zaak al sleept. Een klik filtert op dat jaar;
       de knoppenbalk gaat dan uit, want er is steeds één filter tegelijk. */
    var tijdlijn = document.getElementById('stemTijdlijn');
    if (tijdlijn) {
      var jaren = Object.keys(aantal).filter(function (k) { return k.charAt(0) === '@'; })
                        .map(function (k) { return parseInt(k.slice(1), 10); }).sort();
      var eerste = jaren[0], laatste = jaren[jaren.length - 1];
      var hoogste = 0;
      jaren.forEach(function (j) { if (aantal['@' + j] > hoogste) { hoogste = aantal['@' + j]; } });
      var sjabloon = tijdlijn.getAttribute('data-titel') || '{n}';
      // Eén citaat vraagt om enkelvoud; staat die variant er niet, dan blijft het meervoud.
      var sjabloonEen = tijdlijn.getAttribute('data-titel1') || sjabloon;

      var balk = document.createElement('div');
      balk.className = 'tl-balk';
      for (var j = eerste; j <= laatste; j++) {
        var n = aantal['@' + j] || 0;
        var kolom = document.createElement(n ? 'button' : 'span');
        kolom.className = 'tl-jaar' + (n ? '' : ' tl-leeg');
        kolom.title = (eenCitaat(n) ? sjabloonEen : sjabloon).replace('{j}', j).replace('{n}', n);
        // Hetzelfde radiobolletje als in de knoppenbalk erboven, nu onder het staafje.
        // Het zegt in beide balken hetzelfde: dit is de stand van het filter. Ook de lege
        // jaren krijgen er een; die is onzichtbaar (zie de stylesheet) en houdt alleen de
        // plek vrij, zodat hun streepje op dezelfde hoogte blijft als de staven ernaast.
        var punt = document.createElement('span');
        punt.className = 'tl-punt';
        punt.setAttribute('aria-hidden', 'true');
        kolom.appendChild(punt);
        var staaf = document.createElement('span');
        staaf.className = 'tl-staaf';
        // Basis plus schaal, en niet een ondergrens met Math.max: met een ondergrens kregen
        // 1 en 3 stemmen allebei dezelfde hoogte en verdween het verschil.
        // Een jaar zonder stemmen houdt een dun streepje, zodat de stille jaren meetellen.
        // De basis staat nu op 1,6 en de schaal op 55,4: samen nog steeds 57, dus de hoogste
        // staaf blijft even hoog en de hoogte van .tl-balk in de stylesheet klopt nog. Die
        // basis is wat de kleinste staven optilt — elk jaar krijgt hem er even hard bij, of
        // het er nu één stem heeft of eenentwintig — en hij stond te hoog: een jaar met één
        // stem besloeg twaalf procent van de hoogste staaf terwijl het er ruim vier hoort te
        // zijn. Nu is dat zeven procent. Lager kan niet: bij een basis van nul valt het
        // verschil tussen één en twee stemmen binnen een pixel weg.
        var hoog = n ? Math.round(1.6 + (n / hoogste) * 55.4) : 1;
        staaf.style.height = hoog + 'px';
        /* Het aantal citaten in de staaf, en waar de staaf daar te laag voor is — onder de
           zeventien pixels loopt het cijfer tegen de randen aan — komt het er donkergrijs
           bovenop te staan. Elk jaar houdt zo zijn telling; anders zou het lijken alsof de
           jaren mét cijfer om een of andere reden belangrijker zijn, terwijl het verschil
           alleen is dat hun staaf hoog genoeg is. De kolom stapelt naar beneden en lijnt uit
           op de onderkant, dus een cijfer dat vóór de staaf wordt toegevoegd komt er vanzelf
           boven. Anders dan op mobiel blijft het liggen: een kolom is hier ruim dertig pixels
           breed en twee cijfers passen daar gewoon in. aria-hidden, want de knop zegt
           hetzelfde al voluit in zijn aria-label. */
        if (n) {
          var getal = document.createElement('span');
          /* Niet 'past' noemen: zo heet de functie die verderop bepaalt of een citaat bij
             het gekozen filter hoort, en een var met dezelfde naam in dezelfde scope
             overschrijft die. */
          var erin = hoog >= 17;
          getal.className = 'tl-getal' + (erin ? '' : ' tl-getal-boven');
          getal.setAttribute('aria-hidden', 'true');
          getal.textContent = n;
          if (erin) { staaf.appendChild(getal); } else { kolom.appendChild(getal); }
        }
        kolom.appendChild(staaf);
        if (n) {
          kolom.type = 'button';
          kolom.setAttribute('aria-pressed', 'false');
          kolom.setAttribute('aria-label', kolom.title);
          (function (jaar, knop) {
            knop.addEventListener('click', function () { kies(knop, '@' + jaar); });
          })(j, kolom);
          alleKnoppen.push(kolom);
          jaarKnoppen.push({ sleutel: '@' + j, knop: kolom });
        }
        balk.appendChild(kolom);
      }
      tijdlijn.appendChild(balk);
      /* IJkpunten onder de staven, in hetzelfde stramien zodat elk jaartal precies
         onder zijn eigen staafje valt. Naast het eerste en het laatste jaar krijgt
         ook het jaar na de langste stilte een label: dat is het beginpunt van de
         tweede golf (nu 2014). Dat jaar wordt berekend, zodat het meeschuift als er
         citaten bijkomen. */
      var metStemmen = jaren.slice().sort(function (a, b) { return a - b; });
      var grootsteGat = 0, naGat = null;
      for (var g = 1; g < metStemmen.length; g++) {
        var gat = metStemmen[g] - metStemmen[g - 1];
        if (gat > grootsteGat) { grootsteGat = gat; naGat = metStemmen[g]; }
      }
      var merk = {};
      merk[eerste] = merk[laatste] = 1;
      // het jaar ná de langste stilte krijgt een label: dat markeert waar de tweede
      // golf begint (nu 2014). Het jaar ervóór blijft onbenoemd, dat werd te vol.
      if (naGat && grootsteGat > 2) { merk[naGat] = 1; }
      var as = document.createElement('div');
      as.className = 'tl-as';
      for (var y = eerste; y <= laatste; y++) {
        var cel = document.createElement('span');
        // De middelste ijkjaren houden een eigen klasse als aangrijpingspunt. Ze stonden
        // op S- en M-schermen verborgen omdat 2014 daar tegen zijn buren zou botsen; dat
        // blijkt niet zo te zijn, dus de regel die het verborg is weg en het label staat
        // er op elk formaat. Zonder dat ijkpunt zegt de sprong na de stille jaren niets.
        cel.className = 'tl-ascel' + (merk[y] && y !== eerste && y !== laatste ? ' tl-asmidden' : '');
        if (merk[y]) { cel.textContent = y; }
        as.appendChild(cel);
      }
      tijdlijn.appendChild(as);
    }

    /* De herkomstbalk onder de tijdlijn: een knop per land waaruit een bron komt, met
       het vlaggetje van de bronregel en de landcode van twee letters erachter. De
       landen staan op aantal, aflopend, en bij een gelijk aantal op alfabet. Er is
       bewust geen 'alle citaten' bij: die knop staat in de balk bovenaan en zet ook
       deze balk weer uit, want alle drie de balken delen een selectie. */
    if (vlagBar) {
      var tipVlag = vlagBar.getAttribute('data-tipvlag') || '';
      var tipVlag1 = vlagBar.getAttribute('data-tipvlag1') || tipVlag;
      // de volgorde van data-tonen aanhouden: die loopt van veel naar weinig citaten
      getoondeLanden.filter(function (lc) { return aantal['#' + lc]; }).forEach(function (lc) {
        var n = aantal['#' + lc];
        var naam = landNaam[lc] || lc;
        /* Op de knop de korte naam (Bosnië), in de tooltip en de kop de volle (Bosnië en
           Herzegovina). Ontbreekt een korte naam, dan blijft het de landcode. */
        vlagBar.appendChild(maakKnop('#' + lc, landKort[lc] || lc, {
          vlag: vlagVan[lc], klasse: 'landcode', naam: naam, reeks: vlagKnoppen,
          tip: (eenCitaat(n) ? tipVlag1 : tipVlag).replace('{x}', naam).replace('{n}', n)
        }));
      });
      /* En dan de rest in één knop. Negen landen leveren elk een enkel citaat; als knop
         vinden ze niets wat de lijst niet ook al toont, maar samen zijn ze wel een groep:
         de losse buitenlandse stemmen. */
      aantal['#*'] = Object.keys(aantal).filter(function (k) {
        return k.charAt(0) === '#' && k !== '#*' && getoondeLanden.indexOf(k.slice(1)) === -1;
      }).reduce(function (som, k) { return som + aantal[k]; }, 0);
      if (aantal['#*']) {
        vlagBar.appendChild(maakKnop('#*', opschriftVan('#*'), { reeks: vlagKnoppen }));
      }
    }

    /* De brondocumenten. Op de kaarten staan 35 verschillende brontypen; als knoppenrij is
       dat onbruikbaar, dus ze zijn samengenomen tot zes groepen. Welke groep een kaart
       draagt staat als data-doc op de cel, de opschriften staan op de balk, precies zoals
       bij de sprekergroepen. De volgorde loopt van het zwaarste stuk naar het lichtste:
       eerst wat een rechter of een ministerie op papier zette, dan de correspondentie en de
       verklaringen, dan wat er gepubliceerd werd, en als laatste de meningen en de tweets. */
    var DOCGROEPEN = ['gerecht', 'officieel', 'email', 'verklaring', 'publicatie',
                      'recensie', 'sociaal'];
    if (bronBar) {
      DOCGROEPEN.forEach(function (d) {
        if (!aantal['$' + d]) { return; }
        bronBar.appendChild(maakKnop('$' + d, bronBar.getAttribute('data-' + d) || d,
                                     { reeks: docKnoppen }));
      });
    }

    /* Vier rijen achter vier schakelaars in de kopregel, waarvan er hooguit een openstaat:
       zo dijt het blok niet ongemerkt uit. Bij het laden staat er geen enkele open. De
       jaarstaven zijn een plaatje van de stilte tussen 2000 en 2014, maar ze vullen ook een
       flinke strook, en samen met de knoppen eronder werd dat te veel om binnen te komen. */
    /* Dezelfde chevron als bij de leesmeerknoppen: hetzelfde vak van 20 bij 20 en
       dezelfde twee puntenreeksen, omlaag als hij dicht is en omhoog als hij open is. */
    var OMLAAG = '4.5,6.5 10,13.5 15.5,6.5';
    /* eenRegel: staan alle knoppen van een rij op één regel, vul die dan toch uit. Zonder
       dat blijft zo'n regel links hangen met een gat rechts, terwijl de rijen die wel
       omvallen tot in de kantlijn lopen. */
    /* De volgorde van de schakelaars: het jaar vooraan, want die rij staat bij het laden
       open en dan hoort zijn schakelaar naast de staafjes eronder te staan; zo legt de
       openingsstand zichzelf uit. Daarna de spreker als sterkste ingang, en het
       brondocument en het land als tweede laag. */
    /* Spreker eerst: dat is de ingang waar een bezoeker aan denkt bij een citaat. Dan het
       jaar, daarna het land, en het documenttype als laatste: dat is de meest technische
       van de vier. Toen de jaarstaven nog vanzelf openstonden ging het jaar voorop; nu er
       niets meer openstaat, bepaalt de volgorde welke knop het eerst wordt geprobeerd. */
    /* De Wie-rij: een zoekveld met daaronder een raster van naamknoppen, elk met een klein
       rond beeld. Dat beeld is het logo of portret dat de kaart zelf al draagt, verkleind uit
       dezelfde sprite. Twee soorten krijgen in plaats daarvan hun initialen: het grijze
       silhouet (sprite-flaticon), dat niemand onderscheidt, en de woordmerken die op 28 pixels
       onleesbaar worden; die laatste staan als lijst in data-initialen op de balk. Het raster
       heeft een vaste hoogte en scrolt, want 78 namen onder elkaar duwen de citaten ruim
       twaalfhonderd pixels omlaag. Alleen op de pagina's met een #stemWie. */
    var wieBar = document.getElementById('stemWie');
    if (wieBar && wieVolgorde.length) {
      var wieIni = (wieBar.getAttribute('data-initialen') || '').split(',')
                     .map(function (x) { return x.trim(); });
      var tipWie = wieBar.getAttribute('data-tipwie') || '';
      var tipWie1 = wieBar.getAttribute('data-tipwie1') || tipWie;
      /* Eerste letter van het eerste en van het laatste betekenisdragende woord: 'Harry van
         Bommel' wordt HB, 'Gerritsen en Van der Sluijs' GS. Een woord tussen haakjes telt niet
         mee. Eén woord levert zijn eerste twee letters. */
      function initialenVan(naam) {
        var w = naam.replace(/\([^)]*\)/g, '').replace(/^(de|het) /i, '').split(/[\s-]+/)
                    .filter(function (x) { return x && !/^(van|der|de|den|ten|en|het|и|ван|дер|де|ден|тен|нидерландов)$/i.test(x); });
        if (!w.length) { return ''; }
        return (w[0].charAt(0) + (w.length > 1 ? w[w.length - 1].charAt(0) : w[0].charAt(1))).toUpperCase();
      }
      var zoek = document.createElement('input');
      zoek.type = 'search';
      zoek.className = 'wie-zoek';
      zoek.placeholder = wieBar.getAttribute('data-zoek') || '';
      zoek.setAttribute('aria-label', zoek.placeholder);
      wieBar.appendChild(zoek);
      var raster = document.createElement('div');
      raster.className = 'wie-raster';
      wieBar.appendChild(raster);
      var taalCode = (document.documentElement.getAttribute('lang') || 'nl').slice(0, 2);
      wieVolgorde.slice().sort(function (a, b) {
        return wieInfo[a].sort.localeCompare(wieInfo[b].sort, taalCode, { sensitivity: 'base' });
      }).forEach(function (wk) {
        var inf = wieInfo[wk], n = aantal['!' + wk];
        var b = maakKnop('!' + wk, inf.lijst || inf.naam, { klasse: 'wie-naam', reeks: wieKnoppen,
                          tip: (eenCitaat(n) ? tipWie1 : tipWie).replace('{x}', inf.naam).replace('{n}', n) });
        b.classList.add('wie-knop');
        b.setAttribute('data-zoektekst', (inf.naam + ' ' + inf.sort).toLowerCase());
        var rond = document.createElement('span');
        rond.className = 'wie-beeld';
        rond.setAttribute('aria-hidden', 'true');
        var silhouet = inf.img && /sprite-flaticon/.test(inf.img.className);
        if (!inf.img || silhouet || wieIni.indexOf(wk) !== -1) {
          rond.classList.add('wie-ini');
          rond.textContent = initialenVan(inf.naam);
        } else {
          /* Een kopie van het kaartbeeld op zijn volle 148 pixels, als geheel verkleind: zo
             blijven de sprite-posities uit de stylesheet gewoon kloppen. */
          var im = inf.img.cloneNode(true);
          var schaal = document.createElement('span');
          schaal.className = 'wie-schaal';
          schaal.appendChild(im);
          rond.appendChild(schaal);
          if (inf.vul) { rond.style.background = inf.vul; }
        }
        b.insertBefore(rond, b.firstChild);
        raster.appendChild(b);
      });
      /* Zoeken op een deel van de naam of de sorteernaam, zonder accenten: 'durakovic'
         vindt ook Duraković. */
      function kaal(s) { return s.normalize ? s.normalize('NFD').replace(/[\u0300-\u036f]/g, '') : s; }
      [].slice.call(raster.children).forEach(function (b) {
        b.setAttribute('data-zoektekst', kaal(b.getAttribute('data-zoektekst')));
      });
      /* Vindt het zoekveld niets, dan staat er een regel in plaats van een leeg paneel: zo is
         te zien dat het zoeken werkte. De tekst staat als data-geen op de balk, want hij is
         taalgebonden; role=status laat een schermlezer hem voorlezen. */
      var leeg = document.createElement('p');
      leeg.className = 'wie-leeg';
      leeg.setAttribute('role', 'status');
      leeg.hidden = true;
      wieBar.appendChild(leeg);
      zoek.addEventListener('input', function () {
        var q = kaal(zoek.value.trim().toLowerCase()), n = 0;
        [].slice.call(raster.children).forEach(function (b) {
          var past = (!q || b.getAttribute('data-zoektekst').indexOf(q) !== -1);
          b.style.display = past ? '' : 'none';
          if (past) { n++; }
        });
        leeg.textContent = n ? '' : (wieBar.getAttribute('data-geen') || '');
        leeg.hidden = !leeg.textContent;
      });
    }
    var PANELEN = [
      { el: bar,      attr: 'data-kopspreker', meet: 'uitvullen', eenRegel: true, lijnen: true,
        eersteRij: true, rijlijnen: true, railBij: { vanaf: '(max-width:1079.9px)', px: -1 } },
      /* Wie direct na Spreker (30 sept 2026): Spreker geeft de groep, Wie de persoon of de
         instelling; dat zijn twee lagen van dezelfde vraag. Geen verbindingslijntjes bij
         deze rij: 78 lijntjes naar een scrollend raster worden een waaier zonder betekenis. */
      { el: wieBar,   attr: 'data-kopwie',     meet: '' },
      /* De tijdlijn heeft geen pillen maar staafjes: de lijntjes lopen naar de bovenkant van
         het staafje van elk jaar met citaten. Het doel is de staaf zelf en niet zijn kolom:
         die kolom is altijd de volle hoogte van de balk, dus dan zouden alle lijnen op
         dezelfde hoogte eindigen in plaats van op de top van hun eigen staaf. De lege jaren
         zijn geen knop en krijgen er dus ook geen. */
      { el: tijdlijn, attr: 'data-kopjaar',    meet: '',                          lijnen: true,
        /* Geen eigen maxDiepte meer: de diepste 'doel' is de top van de kórtste staaf en die
           ligt ver onder de rail, en bij een omgevallen kopregel komt daar de hoogte van die
           kopregel bij. De ruime standaardgrens volstaat; of de stam onderweg iets raakt
           wordt apart gecontroleerd. */
        doelen: 'button.tl-jaar > .tl-staaf', eenRij: false,
        railVlak: '.tl-balk', pootje: 14,
        railBij: [{ vanaf: '(min-width:1080px)', px: 2 },
                  { vanaf: '(max-width:1079.9px)', px: -1 }] },
      { el: vlagBar,  attr: 'data-kopland',    meet: 'uitvullen', eenRegel: true, lijnen: true,
        eersteRij: true, rijlijnen: true, railBij: { vanaf: '(max-width:1079.9px)', px: -1 } },
      { el: bronBar,  attr: 'data-kopdoc',     meet: 'uitvullen', eenRegel: true, lijnen: true,
        eersteRij: true, rijlijnen: true, railBij: { vanaf: '(max-width:1079.9px)', px: -1 } }
    ].filter(function (q) { return q.el && q.el.querySelector('button'); });
    var openPaneel = null, sluitend = null;

    function meetPaneel(q) {
      if (q.meet === 'raster') { gelijkeBreedte(q.el, parseInt(q.el.getAttribute('data-perrij'), 10)); }
      else if (q.meet === 'uitvullen') { vulRegelsUit(q.el, q.eenRegel); }
      if (q.lijnen) { tekenPaneelLijnen(q); }
    }
    function zetPaneel(q) {
      openPaneel = q;
      labelsBij();
      /* Staat er niets open, dan is de kopregel zelf de onderkant van het kader en moet hij
         dat kader ook sluiten: anders eindigt het grijze vlak in een rand die er niet is. */
      kopBar.classList.toggle('kop-dicht', !q);
      PANELEN.forEach(function (r) {
        var aan = (r === q);
        r.el.style.display = aan ? '' : 'none';
        if (r.knop) {
          r.knop.setAttribute('aria-expanded', aan ? 'true' : 'false');
          r.knop.title = kopBar.getAttribute(aan ? 'data-dicht' : 'data-open') || '';
          /* De chevron draait om via aria-expanded in de stylesheet (.paneel-pijl), in
             hetzelfde tempo als de rij eronder open- of dichtschuift; de punten blijven
             dus staan. */
        }
      });
      /* Pas meten als élke rij op zijn nieuwe stand staat, en niet binnen de lus hierboven.
         De tijdlijn staat als laatste in de HTML: meet je hem terwijl de rij die net nog
         openstond nog zichtbaar is, dan staat hij op dat moment een rij te laag en valt de
         afstand tot zijn schakelaar buiten de marge, waarna de verbindingslijntjes wegvallen.
         Dat gebeurde bij elke overstap naar het jaar vanaf een van de drie andere rijen. */
      if (q) { meetPaneel(q); }
    }
    /* Staat er een filter aan dat in een dichte rij zit, dan gaat die rij open: anders
       toont de bediening geen enkele gekozen knop terwijl de lijst wel gefilterd is. Dat
       gebeurt bij het stappen met de meelopende knop, en bij de zoekfunctie. */
    function paneelBijFilter() {
      var q = null;
      PANELEN.forEach(function (r) {
        if (r.el.querySelector('button[aria-pressed="true"]')) { q = r; }
      });
      if (q && q !== openPaneel) { zetPaneel(q); }
    }
    /* Een schakelaar waarvan de rij het gekozen filter bevat, krijgt de klasse heeft-keuze. De
       stylesheet geeft hem daarmee de gekozen kleur zolang de rij dicht is: klapt iemand de rij
       dicht of opent hij een andere, dan blijft te zien dat er gefilterd wordt en langs welke
       as. Zonder dat stond er geen enkele gekozen knop meer in de balk. */
    function markeerKeuze() {
      PANELEN.forEach(function (r) {
        if (r.knop) {
          r.knop.classList.toggle('heeft-keuze', !!r.el.querySelector('button[aria-pressed="true"]'));
        }
      });
    }

    if (kopBar && PANELEN.length) {
      /* De uitleg hoort in hetzelfde grijze kader als de knoppen, bovenaan. Hij staat in
         de HTML gewoon als alinea boven het blok, zodat er zonder javascript geen leeg
         kader met een aanwijzing naar knoppen die er niet zijn overblijft; hier verhuist
         hij naar binnen. */
      var uitleg = document.getElementById('stemUitleg');
      if (uitleg) {
        uitleg.classList.add('kaderuitleg');
        // de marges van de alinea vervallen binnen het kader; die zitten in de klasse
        uitleg.removeAttribute('style');
        kopBar.insertBefore(uitleg, kopBar.firstChild);
      }
      PANELEN.forEach(function (q) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'paneel-knop';
        b.setAttribute('aria-expanded', 'false');
        /* Het opschrift in een eigen omhulsel, zodat het los van het bolletje een halve
           pixel kan zakken; een kale tekstknoop is niet te verschuiven. */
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
           kruist de oude en de nieuwe stand over elkaar heen. Alleen hier en niet in
           zetPaneel zelf: die wordt ook aangeroepen vanuit paneelBijFilter, en dat gebeurt
           al binnen een overgang — een overgang in een overgang laat de browser vallen. */
        b.addEventListener('click', function () {
          if (!window.ddgSchuif) { metOvergang(function () { zetPaneel(openPaneel === q ? null : q); }); return; }
          /* De rij schuift uit en in (ddgSchuif, onderaan dit bestand). Bij het sluiten draait de
             chevron meteen om en gaat de rij pas na de beweging echt dicht; tikt iemand in die
             tussentijd opnieuw, dan gaat de rij weer open. */
          if (openPaneel === q && sluitend !== q) {
            sluitend = q;
            b.setAttribute('aria-expanded', 'false');
            window.ddgSchuif(q.el, false, function () {
              if (sluitend === q) { sluitend = null; if (openPaneel === q) { zetPaneel(null); } }
            });
          } else {
            sluitend = null;
            var voor = openPaneel ? null : window.ddgSchuifMeet(q.el);
            zetPaneel(q);
            window.ddgSchuif(q.el, true, null, voor);
          }
        });
        q.knop = b;
        kopBar.appendChild(b);
      });
      kopRegels();
      /* Alles dicht bij het laden: elke rij wacht op een tik op zijn schakelaar. */
      zetPaneel(null);
      naKeuze = function () { paneelBijFilter(); markeerKeuze(); };
      pasURLFilterToe();
      markeerKeuze();
    }

    /* De vlaggen komen uit een webfont. Zolang dat nog laadt rekent de browser met de
       vlaggen van het systeem, en die zijn breder: de knoppen passen dan net niet en de
       rekensom klopt even later niet meer. Zodra het font binnen is dus opnieuw meten,
       voor de rij die op dat moment openstaat. */
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        kopRegels();
        vulRegelsUit(bar);
        if (openPaneel) { meetPaneel(openPaneel); }
      });
    }
  })();

  // Header "tilt op": subtiele schaduw zodra de pagina gescrold is (klasse .elevated). Werkt op elke pagina met een .header.
  (function(){
    var hdr = document.querySelector('.header');
    if (!hdr) return;
    function onScroll(){ hdr.classList.toggle('elevated', window.scrollY > 4); }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  })();

});

/* De lijntjes-tekenaar staat op bestandsniveau en niet in het blok van het citatenfilter
   hierboven: sinds 4 september 2026 hangt ook de regiorij van de mediafilter (#mediaSub,
   inline script in de vijf desktopbestanden) met dezelfde lijntjes aan zijn schakelaar.
   Dat script draait bij DOMContentLoaded, en dit bestand is met defer geladen, dus dan
   bestaat deze functie al. Hij leunt op niets uit dat blok: alles komt uit het
   paneelobject q (el, knop en de opties) en uit de opmaak. */
  /* Dunne grijze lijntjes van een schakelaar naar wat er bij het openklappen onder
     verschijnt: uit het midden van de onderkant van de pil loopt er een naar het midden
     van de bovenkant van elke knop eronder. Zo is te zien dat die rij bij die schakelaar
     hoort en niet zomaar onder het kader hangt. Alle vier de rijen krijgen ze; bij de
     tijdlijn zijn de doelen de staafjes van de jaren met citaten (doelen in PANELEN), en
     die staan niet op een lijn maar elk op de hoogte van hun eigen top.
     De laag ligt in het paneel zelf en steekt met een negatieve top de kopregel in: die
     twee vakken sluiten naadloos op elkaar aan, dus de lijntjes lopen door een
     doorlopend grijs vlak. Ze vangen geen muis, dus klikken gaat er gewoon doorheen.
     Opnieuw tekenen hoort bij elke meting: de knoppen verspringen met de vensterbreedte,
     en na het uitvullen staan ze pas op hun eindbreedte. */
  function tekenPaneelLijnen(q) {
    var laag = q.laag;
    if (!laag) {
      laag = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      laag.setAttribute('class', 'paneel-lijnen');
      laag.setAttribute('aria-hidden', 'true');
      q.el.insertBefore(laag, q.el.firstChild);
      q.laag = laag;
    }
    while (laag.firstChild) { laag.removeChild(laag.firstChild); }
    laag.style.display = 'none';
    if (!q.knop) { return; }
    /* Een rij mag zijn lijntjes tot een schermformaat beperken. Dat doet de tijdlijn: op
       een S- en een M-scherm staat de rail nog geen tien pixels boven de staven en wordt
       het geheel een kluwen, terwijl er op een L-scherm ruimte genoeg is. De grens staat
       in dezelfde media query als in de stylesheet; bij een andere vensterbreedte wordt
       er opnieuw getekend, dus hij blijft kloppen. */
    if (q.alleen && !window.matchMedia(q.alleen).matches) { return; }
    var doelen = [].slice.call(q.el.querySelectorAll(q.doelen || 'button'));
    if (!doelen.length) { return; }
    /* Alles wordt gemeten met getBoundingClientRect en daarna omgerekend naar dezelfde
       nulhoek: de linkerbovenhoek van het binnenwerk van het paneel, want daar begint de
       tekenlaag ook. Niet met offsetLeft en offsetTop: die tellen vanaf de dichtstbijzijnde
       geplaatste voorouder, en dat is voor de staafjes van de tijdlijn de balk eromheen
       (die staat op position:relative om achter de lijntjes langs te kunnen) en niet het
       paneel. De lijnen kwamen daardoor de padding van het paneel naast hun doel uit. */
    var vak = q.el.getBoundingClientRect();
    var rand = getComputedStyle(q.el);
    var nulX = vak.left + (parseFloat(rand.borderLeftWidth) || 0);
    var nulY = vak.top + (parseFloat(rand.borderTopWidth) || 0);
    var punten = doelen.map(function (d) {
      var r = d.getBoundingClientRect();
      return { x: r.left + r.width / 2 - nulX, y: r.top - nulY, onder: r.bottom - nulY,
               links: r.left - nulX, rechts: r.right - nulX };
    });
    var alleP = punten;
    /* Een rij pillen hoort op een regel te staan: valt hij om, dan blijven de lijntjes
       weg, want een lijn naar de tweede regel zou dwars over de eerste lopen. De
       tijdlijn slaat die eis over (eenRij:false): daar staat alles per definitie naast
       elkaar, maar elk staafje op de hoogte van zijn eigen top. */
    /* Valt een rij pillen over meer dan een regel, dan wijst de rail alleen naar de
       bovenste regel; de regels daaronder hangen aan hun eigen buurman erboven (zie
       rijlijnen verderop). Zo loopt er nooit een lijn dwars over een knop heen. */
    if (q.eersteRij) {
      var bovenste = Math.round(punten[0].y);
      punten.forEach(function (p) { if (Math.round(p.y) < bovenste) { bovenste = Math.round(p.y); } });
      punten = punten.filter(function (p) { return Math.round(p.y) === bovenste; });
    }
    if (q.eenRij !== false && !q.eersteRij) {
      for (var i = 1; i < punten.length; i++) {
        if (Math.round(punten[i].y) !== Math.round(punten[0].y)) { return; }
      }
    }
    var kr = q.knop.getBoundingClientRect();
    var x0 = kr.left + kr.width / 2 - nulX;
    var y0 = kr.bottom - nulY;
    /* Op een smal venster valt de kopregel zelf om en staat de schakelaar niet meer op de
       onderste regel. De stam zakt dan dwars door die kopregel heen. Dat mag zolang hij
       onderweg niets raakt — meestal staat er niets onder de schakelaar — maar raakt hij
       wel een knop, dan blijven de lijntjes weg. En de rail hangt in dat geval niet
       halverwege de schakelaar en de pillen, want dat is midden in de kopregel, maar
       halverwege de ónderkant van de kopregel en de pillen. */
    var yRef = y0, botst = false;
    [].slice.call(q.knop.parentNode.querySelectorAll('button')).forEach(function (b) {
      var rb = b.getBoundingClientRect();
      if (rb.bottom - nulY > yRef) { yRef = rb.bottom - nulY; }
      if (b === q.knop || rb.top < kr.bottom - 0.5) { return; }
      if (rb.left - 1 <= nulX + x0 && nulX + x0 <= rb.right + 1) { botst = true; }
    });
    if (botst) { return; }
    var diepst = 0;
    punten.forEach(function (p) { if (p.y > diepst) { diepst = p.y; } });
    var hoog = diepst - y0;
    /* Staat de schakelaar niet vlak boven de rij — de kopregel is omgevallen en hij
       staat op de bovenste regel — dan is de afstand veel groter dan de twee stroken
       padding ertussen, en zou de lijn over de knoppen ernaast lopen. Dan liever niets.
       De tijdlijn mag verder reiken: daar hangt de diepte aan het laagste staafje. */
    /* Een ondergrens tegen rare tussenstanden; de bovengrens is ruim, want bij een
       omgevallen kopregel is de afstand tot de pillen vanzelf groter. Of de stam daar
       iets raakt is hierboven al gecontroleerd. */
    if (hoog < 6 || hoog > (q.maxDiepte || 200)) { return; }
    laag.style.left = '0';
    laag.style.top = y0 + 'px';
    laag.style.width = q.el.clientWidth + 'px';
    laag.style.display = '';
    /* Haakse verbindingen, zoals een stamboom ze tekent: recht omlaag uit de schakelaar,
       dan een horizontale rail, en van die rail per doel een pootje recht naar beneden.
       Schuine lijnen van de schakelaar naar elk doel lagen bij duizend pixels breedte en
       dertig pixels hoogte bijna vlak en liepen bij de schakelaar samen tot een veeg;
       haaks blijft het op elke breedte te volgen.
       De rail ligt halverwege tussen de schakelaar en het hoogste doel, dus bij de
       tijdlijn boven de langste staaf: zo kruist hij geen enkele staaf, en elk pootje
       blijft binnen zijn eigen kolom. Halve pixels omdat een lijn van een pixel anders
       over twee rijen wordt uitgesmeerd. */
    function halve(v) { return Math.round(v) + 0.5; }
    /* De rail ligt halverwege tussen de schakelaar en de bovenkant van wat eronder staat.
       Bij een rij pillen is dat de rij zelf; bij de tijdlijn de balk met de staafjes
       (railVlak), en niet de langste staaf, want de staven zijn allemaal even lang als
       hun jaar zwaar is en dan zou de rail per taal en per telling verspringen. Zo ligt
       hij bij alle vier de rijen op dezelfde hoogte onder de kopregel: die vier balken
       beginnen immers alle vier op dezelfde padding. */
    var vlak = q.railVlak ? q.el.querySelector(q.railVlak) : null;
    var hoogste;
    if (vlak) {
      hoogste = vlak.getBoundingClientRect().top - nulY;
    } else {
      hoogste = punten[0].y;
      punten.forEach(function (p) { if (p.y < hoogste) { hoogste = p.y; } });
    }
    /* De rail hangt halverwege de ónderste regel van de kopregel en de rij eronder, en niet
       halverwege deze schakelaar en die rij. Bij een omgevallen kopregel staat de ene
       schakelaar een regel hoger dan de andere, en dan zou de rail per schakelaar op een
       andere hoogte komen te liggen; nu ligt hij voor alle vier gelijk en verspringt hij
       niet als je van rij wisselt. Staat de schakelaar zelf op de onderste regel, dan is
       yRef gelijk aan y0 en verandert er niets. */
    /* Op halve pixels afgerond binnen het paneel en niet binnen de tekenlaag: die laag
       begint bij de onderkant van de eigen schakelaar, en bij een omgevallen kopregel
       verschilt dat nulpunt per schakelaar. Afronden in de laag gaf dan een rail die per
       schakelaar een fractie hoger of lager uitkwam; zo ligt hij voor alle vier op precies
       dezelfde hoogte in het paneel. */
    var rail = halve((yRef + hoogste) / 2) - y0;
    /* Eén rij mag zijn rail verschuiven zonder dat zijn knoppen meeschuiven. Dat is de
       tijdlijn op een L-scherm. Halverwege tussen de schakelaar en de staafbalk zou de
       rail daar op 14,5px onder de schakelaar uitkomen, en de drie knoppenrijen hebben
       hem op 16,5px; deze twee pixels leggen hem gelijk. De staafbalk staat er vijf pixels
       krapper onder dan die rijen (zie .ddg-tijdlijn in de stylesheet), zodat er tussen de
       rail en de top van de hoogste staaf twaalf pixels overblijven. De grens staat in
       dezelfde media query als in de stylesheet; bij een andere vensterbreedte wordt er
       opnieuw getekend, dus hij blijft kloppen. */
    /* railBij mag ook een lijstje regels zijn: de tijdlijn heeft er een voor het L-scherm
       en een voor S en M, omdat zijn staafbalk daar een andere padding heeft dan de
       knoppenrijen en de rail toch op dezelfde hoogte moet uitkomen. */
    [].concat(q.railBij || []).forEach(function (rb) {
      if (window.matchMedia(rb.vanaf).matches) { rail += rb.px; }
    });
    /* Waar een pootje eindigt. Normaal op zijn doel: de bovenkant van de pil. De tijdlijn
       doet het anders (pootje in PANELEN): daar krijgt elk jaar een even lang, kort
       pootje onder de rail in plaats van een lijn die tot op zijn staaf doorloopt. Een
       doorlopende lijn is daar namelijk het langst waar de staaf het kortst is, en dan
       loopt de hoeveelheid grijs precies tegengesteld aan de waarde eronder — en vijftien
       van die lijnen lezen bovendien als een tweede reeks kolommen naast de rode. */
    function eind(p) {
      return (q.pootje ? rail + q.pootje : p.y - y0).toFixed(2);
    }
    var laagst = diepst;
    if (q.rijlijnen) { alleP.forEach(function (p) { if (p.y > laagst) { laagst = p.y; } }); }
    laag.style.height = (q.pootje ? rail + q.pootje + 1 : laagst - y0) + 'px';
    /* Alle aftakkingen op een rij: elk doel hangt onder de rail, de stam naar de schakelaar
       staat erboven. Door de stam als gewone aftakking mee te nemen loopt de rail vanzelf
       door tot onder de schakelaar, ook als die links of rechts naast de rij staat — bij de
       sprekerpillen op een telefoon is dat zo, en daar hing de stam eerst los van de rail.
       De twee buitenste takken krijgen een boogje; wat ertussen ligt is een T-splitsing en
       blijft haaks. */
    var takken = punten.map(function(p){ return { x: halve(p.x), y: parseFloat(eind(p)) }; });
    takken.push({ x: halve(x0), y: 0 });
    takken.sort(function(a, b){ return a.x - b.x; });
    var L = takken[0], R = takken[takken.length - 1];
    var r = Math.min(3, (R.x - L.x) / 2);
    var tekening = [], poten = [];
    /* Bij een vast pootje (de tijdlijn) tekent het hoofdpad alleen de stam, de rail en de
       twee boogjes. De pootjes zelf gaan in een tweede pad met een verloop dat naar
       onderen in het grijs van het paneel oplost: zo mogen ze wat langer zijn zonder
       als een hek onder de rail te staan. Het buitenste pootje begint waar zijn boogje
       ophoudt, de andere op de rail zelf. */
    function poot(x, van, tot) {
      if (q.pootje && tot > rail) {
        poten.push('M' + x + ' ' + van.toFixed(2) + 'V' + tot);
        return van.toFixed(2);
      }
      return tot;
    }
    if (r >= 1) {
      tekening.push('M' + L.x + ' ' + poot(L.x, rail + r, L.y) +
                    'V' + (rail + (L.y > rail ? r : -r)) +
                    'Q' + L.x + ' ' + rail + ' ' + (L.x + r) + ' ' + rail +
                    'H' + (R.x - r) +
                    'Q' + R.x + ' ' + rail + ' ' + R.x + ' ' + (rail + (R.y > rail ? r : -r)) +
                    'V' + poot(R.x, rail + r, R.y));
    } else {
      tekening.push('M' + L.x + ' ' + poot(L.x, rail, L.y) + 'V' + rail +
                    'H' + R.x + 'V' + poot(R.x, rail, R.y));
    }
    takken.slice(1, -1).forEach(function(t){
      if (poot(t.x, rail, t.y) === t.y) { tekening.push('M' + t.x + ' ' + rail + 'V' + t.y); }
    });
    /* Valt de rij over meer regels, dan loopt de boom door tussen die regels. Welke knop
       erboven de ouder is, bepaalt de overlap in de breedte: van elke knop op de onderste
       regel zoeken we de knop erboven waarmee hij het breedst overlapt. De lijn staat recht
       naar beneden, op het midden van juist dat overlappende stuk — niet op het midden van
       de ene of de andere knop, want dan komt hij bij ongelijke breedtes scheef onder zijn
       ouder of naast zijn kind uit. Overlapt een knop met niets erboven, wat bij deze
       uitgevulde rijen niet voorkomt, dan valt hij terug op zijn eigen midden. */
    if (q.rijlijnen) {
      var regels = {};
      alleP.forEach(function (p) { var k = Math.round(p.y); (regels[k] = regels[k] || []).push(p); });
      var sleutels = Object.keys(regels).map(Number).sort(function (a, b) { return a - b; });
      for (var ri = 1; ri < sleutels.length; ri++) {
        (function (boven, onder) {
          var onderkant = boven[0].onder - y0;
          onder.forEach(function (kind) {
            var beste = 0, x = kind.x;
            boven.forEach(function (b) {
              var van = Math.max(b.links, kind.links), tot = Math.min(b.rechts, kind.rechts);
              if (tot - van > beste) { beste = tot - van; x = (van + tot) / 2; }
            });
            tekening.push('M' + halve(x) + ' ' + onderkant.toFixed(2) +
                          'V' + (kind.y - y0).toFixed(2));
          });
        })(regels[sleutels[ri - 1]], regels[sleutels[ri]]);
      }
    }
    var pad = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    pad.setAttribute('d', tekening.join(''));
    laag.appendChild(pad);
    /* De pootjes: vol van kleur op de rail, daarna uitdovend tot niets op de onderkant.
       Het verloop staat in de ruimte van de laag (userSpaceOnUse), dus alle pootjes delen
       er een; de kleur van de stops staat in de stylesheet bij de andere lijnkleur. */
    if (poten.length) {
      var NS = 'http://www.w3.org/2000/svg';
      var gid = 'paneel-verloop-' + (q.el.id || 'x');
      var defs = document.createElementNS(NS, 'defs');
      var verloop = document.createElementNS(NS, 'linearGradient');
      verloop.setAttribute('id', gid);
      verloop.setAttribute('gradientUnits', 'userSpaceOnUse');
      verloop.setAttribute('x1', '0'); verloop.setAttribute('x2', '0');
      verloop.setAttribute('y1', rail.toFixed(2)); verloop.setAttribute('y2', (rail + q.pootje).toFixed(2));
      [[0, 1], [0.3, 1], [1, 0]].forEach(function (st) {
        var stop = document.createElementNS(NS, 'stop');
        stop.setAttribute('offset', st[0]); stop.setAttribute('stop-opacity', st[1]);
        verloop.appendChild(stop);
      });
      defs.appendChild(verloop);
      laag.appendChild(defs);
      var voet = document.createElementNS(NS, 'path');
      voet.setAttribute('d', poten.join(''));
      voet.style.stroke = 'url(#' + gid + ')';
      laag.appendChild(voet);
    }
  }

/* ==========================================================================
   Hieronder drie blokken die tot 28 augustus 2026 inline in elk van de vijf
   desktopbestanden stonden en daar woordelijk gelijk waren. De fade-in bij het
   laden en de omleiding naar de mobiele site zijn bewust NIET meeverhuisd: die
   moeten tijdens het parsen draaien, niet erna.
   ========================================================================== */

  function showmenu() {
  var x = document.getElementById('myLinks');
  var y = document.getElementById('ddg');
  if (x.style.display === 'block') {
x.style.display = 'none';
y.style.display = 'block';
document.getElementById('navi1').style.opacity="1";
document.getElementById('navi2').style.opacity="1";
document.getElementById('navi3').style.opacity="1";
document.getElementById('navi4').style.opacity="0";
document.getElementById('navi5').style.opacity="0";
  }
  else {
x.style.display = 'block';
y.style.display = 'none';
document.getElementById('navi1').style.opacity="0";
document.getElementById('navi2').style.opacity="0";
document.getElementById('navi3').style.opacity="0";
document.getElementById('navi4').style.opacity="1";
document.getElementById('navi5').style.opacity="1";
 }
 var mt = document.querySelector('[onclick*="showmenu"]');
 var n4 = document.getElementById('navi4');
 if (mt && n4) mt.setAttribute('aria-expanded', n4.style.opacity === '1' ? 'true' : 'false');
}
 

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

/* De diavoorstelling bovenaan (iframe slideshow-*.html) bladert met de pijltjestoetsen ook als de focus
   niet in het iframe staat, zolang hij grotendeels in beeld is: minstens de helft van het iframe, of van het
   venster als het iframe hoger is (Edwin, 18 nov 2026). Staat de focus in het iframe, dan vangt de
   diavoorstelling de toets zelf af. ddgBlader staat in de kop van slideshow-*.html. De kaart heeft een eigen
   handler in kaart-v161.js. */
document.addEventListener('keydown', function (e) {
  if ((e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented) return;
  var t = e.target;
  if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
  var fr = document.querySelector('iframe[src^="slideshow-"]');
  if (!fr) return;
  var r = fr.getBoundingClientRect(), h = window.innerHeight;
  if (!r.height || Math.min(r.bottom, h) - Math.max(r.top, 0) < 0.5 * Math.min(r.height, h)) return;
  var w; try { w = fr.contentWindow; } catch (x) { return; }
  if (!w || typeof w.ddgBlader !== 'function') return;
  e.preventDefault();
  w.ddgBlader(e.key === 'ArrowLeft' ? -1 : 1);
});

/* -------------------------------------------------------------------------- */

/* Duur van het uit- en inklappen, per blok apart in milliseconden: [openen, sluiten].
   Bewust losse getallen en geen formule: het ene blok wil rustig opengaan en het
   andere juist vlot, en dat valt niet uit de hoogte af te leiden. Hoger is
   langzamer. Wil je er één bijstellen, verander dan alleen dat getal.
   Blokken die hoger zijn dan het scherm lopen linear. Bij een ease-kromme valt de
   snelle helft van de beweging in het stuk dat je ziet en de trage helft eronder,
   waardoor het getal nauwelijks nog stuurt.
   Bij 'beperk bewegingen' in de systeeminstellingen wordt er niet geanimeerd. */
var KLAPTIJD = {
  publicationsList: [ 630,  440]    /* selectie van de media-aandacht   - linear */
};
function klapDuur(blok, sluiten) {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return 0;
  var t = KLAPTIJD[blok] || [800, 550];
  return t[sluiten ? 1 : 0];
}

/* -------------------------------------------------------------------------- */

/* Uit- en inschuiven van een blok (Edwin, 6 okt 2026): de rij onder 'Filter media', de rijen van
   het citatenfilter, de laatste citaten achter de leesmeerknop en de bewijskaarten in de footer.
   Het blok staat al in zijn eindstand in de pagina, zodat alles wat uit de opmaak gemeten wordt
   (de lijntjes van de schakelaar naar de knoppen) meteen klopt. Een negatieve ondermarge trekt
   wat eronder staat eerst terug naar boven en laat het daarna zakken; clip-path toont van het blok
   alleen het deel boven die zakkende rand. Geen overflow:hidden: dan vielen de lijntjes weg die
   boven het blok uitsteken.
   Van een blok dat hoger is dan het scherm schuift alleen het zichtbare deel; de rest staat er in
   een keer, onder de beeldrand. Zo is de beweging altijd te volgen, ook bij duizenden pixels.
   open = true: het blok is al zichtbaar gemaakt en schuift uit. open = false: het schuift in en
   daarna roept de functie klaar aan, waarin het blok echt verborgen wordt. Bij 'beperk
   bewegingen' en in een tabblad buiten beeld gebeurt alles direct.
   voor (alleen bij open): de hoogte van het omhullende element van voor het tonen, gemeten met
   ddgSchuifMeet. Scheelt de dichte stand een paar pixels met een blok van nul hoog (een rand of
   marge die bij het openen wisselt), dan begint en eindigt de beweging op die stand en verspringt
   er niets. */
window.ddgSchuifMeet = function (el) { return el.parentNode.getBoundingClientRect().height; };
window.ddgSchuif = function (el, open, klaar, voor) {
  if (el.ddgSchuifStop) { el.ddgSchuifStop(); }
  var rustig = (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)
            || document.visibilityState !== 'visible' || !window.requestAnimationFrame;
  var cs = getComputedStyle(el);
  var mt = parseFloat(cs.marginTop) || 0, mb = parseFloat(cs.marginBottom) || 0;
  var h = el.offsetHeight, D = h + mt + mb;
  if (rustig || D <= 0) { if (klaar) { klaar(); } return; }
  var top = el.getBoundingClientRect().top - mt;
  var V = Math.min(D, Math.max(120, window.innerHeight - top + 40));
  var duur = Math.round(Math.min(750, 280 + V * 0.6));
  var oud = [el.style.marginBottom, el.style.clipPath, el.style.webkitClipPath];
  var af = false, t0 = null, vangnet;
  function zet(p) {
    var c = 'inset(' + (-(mt + 400)) + 'px -400px ' + (h + mt - p).toFixed(1) + 'px -400px)';
    el.style.marginBottom = (mb - D + p).toFixed(1) + 'px';
    el.style.clipPath = c; el.style.webkitClipPath = c;
  }
  function einde() {
    if (af) { return; }
    af = true; clearTimeout(vangnet); el.ddgSchuifStop = null;
    el.style.marginBottom = oud[0]; el.style.clipPath = oud[1]; el.style.webkitClipPath = oud[2];
    if (klaar) { klaar(); }
  }
  function stap(nu) {
    if (af) { return; }
    if (t0 === null) { t0 = nu; }
    var t = Math.min(1, (nu - t0) / duur);
    /* uit: snel beginnen en zacht landen; in: zacht beginnen en zacht eindigen */
    var e = open ? 1 - Math.pow(1 - t, 3) : (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
    zet(p0 + (open ? e : 1 - e) * (V - p0));
    if (t < 1) { requestAnimationFrame(stap); } else { einde(); }
  }
  el.ddgSchuifStop = einde;
  var p0 = 0;
  if (open) {
    zet(0);
    if (typeof voor === 'number') { p0 = voor - window.ddgSchuifMeet(el); if (!(p0 > -60 && p0 < 60)) { p0 = 0; } }
    el.ddgBasis = p0;
  } else { p0 = el.ddgBasis || 0; }
  zet(open ? p0 : V);
  requestAnimationFrame(stap);
  vangnet = setTimeout(einde, duur + 400);   /* zonder beeldopbouw komt er geen stap: dan alsnog afronden */
};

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
   de citaten komt. Samen zijn ze 261 KB, en de eerste kaart staat rond y=11900 op een
   pagina van 22000 pixels; ze meteen halen kost bandbreedte die de bovenkant beter kan
   gebruiken. De marge van 1200 px zorgt dat ze er staan voordat de eerste kaart in
   beeld schuift. Kent de browser IntersectionObserver niet, dan gaan ze meteen aan;
   zonder javascript doet de noscript-regel in de pagina hetzelfde.
   Sinds 22 sept 2026 worden álle zeventien sectietabellen bewaakt en niet alleen de eerste
   (Edwin: iconen bleven leeg na een sprong via de zoekfunctie). Een sprong ineens, zoals de
   zoekfunctie die maakt bij 'verminder beweging' of in een verborgen tabblad, en ook een
   #-anker, laat de eerste tabel in één stap van onder naar boven het beeld passeren: de
   observer ziet dan geen verandering en meldt niets. Land je in een van de secties, dan
   snijdt die tabel het beeld wél en gaan de sprites alsnog aan. */
(function(){
  var tabellen = [].slice.call(document.querySelectorAll('table.sectie'));
  if(!tabellen.length) return;
  function aan(){ document.body.classList.add('stemmenzicht'); }
  if(!('IntersectionObserver' in window)){ aan(); return; }
  var kijker = new IntersectionObserver(function(waarnemingen){
    waarnemingen.forEach(function(w){
      // isIntersecting dekt het naderen van bovenaf; boundingClientRect.top < 0 dekt het
      // herladen ónder de citaten, waar de sentinel al voorbij is gescrold en dus nooit
      // meer intersect: dan staan de iconen anders nooit aan.
      if(w.isIntersecting || w.boundingClientRect.top < 0){ aan(); kijker.disconnect(); }
    });
  }, { rootMargin: '1200px 0px' });
  tabellen.forEach(function(t){ kijker.observe(t); });
})();


/* -------------------------------------------------------------------------- */

/* De zwijgmatrix in "Nooit een inhoudelijk antwoord" heeft links in de kopregel een schakelaar
   twee knoppen waarmee de kolom met de pdf-pillen en de kolom met de ministers aan en uit gaan
   (Edwin, 8 sept 2026). Zonder javascript
   staat die kolom er gewoon en is de knop verborgen; hier draaien we dat om: de knop verschijnt
   en de kolom gaat dicht. Zo blijven de brieven bereikbaar als dit script niet draait. */
(function(){
  [].slice.call(document.querySelectorAll('.ddg-zwijgmatrix')).forEach(function(blok){
    /* Een deels-antwoord is een knop met zijn uitleg erachter (sinds 10 okt 2026; daarvoor een
       tooltip, die een tablet en het toetsenbord niet bereikten). Aanwijzen en toetsenbordfocus
       tonen de uitleg via de stylesheet; een klik of tik zet hem vast tot de volgende klik
       ernaast of Escape. Er staat er hooguit een open. */
    var deels = [].slice.call(blok.querySelectorAll('.zm-deels'));
    function sluitUitleg(behalve){
      deels.forEach(function(d){ if(d !== behalve){ d.setAttribute('aria-expanded', 'false'); } });
    }
    deels.forEach(function(d){
      d.addEventListener('click', function(e){
        e.stopPropagation();
        var open = d.getAttribute('aria-expanded') !== 'true';
        sluitUitleg(d);
        d.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
    if(deels.length){
      document.addEventListener('click', function(e){
        if(!(e.target && e.target.closest && e.target.closest('.zm-uitleg'))){ sluitUitleg(null); }
      });
      document.addEventListener('keydown', function(e){ if(e.key === 'Escape'){ sluitUitleg(null); } });
    }
    var knoppen = [].slice.call(blok.querySelectorAll('.zm-schakel'));
    if(!knoppen.length) return;
    function zet(knop, aan){
      blok.setAttribute('data-' + knop.getAttribute('data-doel'), aan ? 'aan' : 'uit');
      knop.setAttribute('aria-pressed', aan ? 'true' : 'false');
    }
    var balk = blok.querySelector('.zm-knoprij');
    if(balk){ balk.hidden = false; }
    /* Elke knop heeft zijn eigen standaardstand: alleen de kolom met het beroep op
       staatsgeheim staat meteen aan (Edwin, 8 sept 2026). */
    knoppen.forEach(function(knop){ knop.hidden = false; zet(knop, knop.getAttribute('data-standaard') === 'aan'); });
    /* Klikken gaat door dezelfde zachte overgang als het filteren van de citaten en de media:
       de browser maakt een momentopname van vóór en ná en kruist die over elkaar heen, zodat
       de kolom niet hard verschijnt en de kolom ernaast niet verspringt. Kent de browser het
       niet, staat het tabblad op de achtergrond of heeft de bezoeker beweging beperkt, dan
       schakelt hij gewoon meteen om. */
    function metOvergang(fn){
      var rustig = (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)
                || document.visibilityState !== 'visible';
      if(!document.startViewTransition || rustig){ fn(); return; }
      var gedaan = false, doe = function(){ if(!gedaan){ gedaan = true; fn(); } };
      var vt;
      try { vt = document.startViewTransition(doe); } catch(e){ doe(); return; }
      if (vt) {
        if (vt.ready && vt.ready.catch) { vt.ready.catch(function () {}); }
        if (vt.finished && vt.finished.catch) { vt.finished.catch(function () {}); }
      }
      setTimeout(doe, 250);
    }
    knoppen.forEach(function(knop){
      knop.addEventListener('click', function(){
        var aan = knop.getAttribute('aria-pressed') !== 'true';
        metOvergang(function(){ zet(knop, aan); });
      });
    });
  });
})();


/* -------------------------------------------------------------------------- */

/* Inhoudstabel naast het essay (L-scherm, sticky; zie .essay-l in de stylesheet): de regels
   van de secties die op dit moment in beeld zijn krijgen een lichte achtergrond (Edwin,
   25 sept 2026). Een sectie loopt van haar kop tot de volgende kop, de laatste tot het eind
   van de essaykolom. "In beeld" is het stuk venster onder de sticky header. Alleen op een
   L-scherm; daaronder staat de inhoudstabel boven het essay en blijft hij onaangeroerd. */
(function(){
  var toc = document.querySelector('.essay-l > .mini-toc');
  var kol = document.querySelector('.essay-l > .essay-kol');
  if(!toc || !kol) return;
  var header = document.querySelector('.header');
  var groot = window.matchMedia ? matchMedia('(min-width:1080px)') : { matches: true };
  var regels = [].slice.call(toc.querySelectorAll('li')).map(function(li){
    var a = li.querySelector('a[href^="#"]');
    /* Een regel voor een blok in het essay (li.toc-blok, data-blok: selector van het blok) krijgt sinds
       28 dec 2026 geen eigen markering meer; zie bijwerken(). */
    var blok = li.dataset.blok ? [].slice.call(document.querySelectorAll(li.dataset.blok)) : [];
    return { li: li, kop: a && document.getElementById(a.getAttribute('href').slice(1)), blok: blok.length ? blok : null };
  }).filter(function(r){ return r.kop; });
  if(!regels.length) return;
  var gepland = false;
  function bijwerken(){
    gepland = false;
    /* De bovengrens is niet de onderkant van de header maar de plek waar een kop na een klik
       in de inhoudstabel terechtkomt (scroll-margin-top, 75px). Anders telt na die sprong het
       strookje van de vorige sectie tussen header en kop mee en licht die regel ook op. */
    var marge = parseFloat(getComputedStyle(regels[0].kop).scrollMarginTop) || 0;
    var boven = Math.max(header ? header.getBoundingClientRect().bottom : 0, marge) + 1;
    var onder = window.innerHeight;
    var eind = kol.getBoundingClientRect().bottom;
    /* Eén bolletje (Eli, 28 dec 2026: „kies het hoofdstuk dat bovenaan staat”): het hoofdstuk waarvan de tekst
       net onder de plek staat waar een kop na een klik uitkomt. Blokken (video, tabel, kaart) horen bij het
       hoofdstuk waarin ze staan en krijgen zelf geen markering. Is het einde van het essay in beeld, dan het
       laatste hoofdstuk: een kort slothoofdstuk komt anders pas bovenaan als de inhoudstabel al wegschuift. */
    var actief = null;
    if(groot.matches && eind > boven){
      var lijn = boven + 10, hoofd = regels.filter(function(r){ return !r.blok; });
      hoofd.forEach(function(r){ if(r.kop.getBoundingClientRect().top <= lijn) actief = r; });
      var laatste = hoofd[hoofd.length - 1];
      if(eind <= onder && laatste.kop.getBoundingClientRect().top < onder) actief = laatste;
    }
    regels.forEach(function(r){ r.li.classList.toggle('inbeeld', r === actief); });
  }
  function plan(){ if(!gepland){ gepland = true; requestAnimationFrame(bijwerken); } }
  window.addEventListener('scroll', plan, { passive: true });
  window.addEventListener('resize', plan);
  if(groot.addEventListener) groot.addEventListener('change', plan);
  window.addEventListener('load', plan);
  bijwerken();
})();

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
    var omslagA = paneel.querySelector('.container3 .boekomslag, .container3 a') || document.querySelector('.container3 .boekomslag, .container3 a');   // Eli, 26 dec 2026: geen link meer op het boek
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
      // een fout in de draai mag de omslag nooit laten verdwijnen
      if (img) { try { draaiBoek(omslag, omslagA, img); } catch (e) { omslag.classList.remove('draaifilm'); console.error('D draaiboek', e); } }
    }
    var binnen = kop.closest('table.breedte774') || kop.closest('table');
    binnen.parentNode.insertBefore(held, binnen);
    h.classList.add('m-held-klaar');
  }

  /* Eli, 26 dec 2026: draaiend boek in het eerste scherm. Met de muis erboven draait het boek om
     naar de achterkant, eraf weer terug; op een aanraakscherm draait een veeg opzij het om. Op het
     boek zit geen link meer; het e-boek opent met de knop ernaast. De draai is een gerenderde film van 1,5 s (heen en terug)
     die precies op de afbeelding ligt; wie minder beweging wil, ziet meteen de andere kant. */
  function draaiBoek(omslag, a, voor){
    var heenUrl = voor.getAttribute('data-film-heen'), terugUrl = voor.getAttribute('data-film-terug'), achterUrl = voor.getAttribute('data-achter');
    var proef = document.createElement('video');
    if (!heenUrl || !terugUrl || !achterUrl || !proef.canPlayType || !proef.canPlayType('video/mp4')) return;
    var rustig = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Eli, 27 dec 2026: de stilstaande voorkant is het eerste beeld van de film, zodat er bij het begin niets verspringt
    var voorUrl = voor.getAttribute('data-voor');
    if (voorUrl) { voor.src = voorUrl; voor.classList.add('rustbeeld'); }
    var achter = document.createElement('img');
    achter.className = 'achterkant'; achter.alt = ''; achter.setAttribute('aria-hidden', 'true');
    a.appendChild(achter);
    var films = [];
    function film(url){
      var v = document.createElement('video');
      v.className = 'draai'; v.muted = true; v.defaultMuted = true; v.playsInline = true;
      v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
      v.preload = 'none'; v.setAttribute('data-src', url); a.appendChild(v); films.push(v); return v;
    }
    var heen = rustig ? null : film(heenUrl), terug = rustig ? null : film(terugUrl);
    var geladen = false;
    function laad(){
      if (geladen) return; geladen = true;
      achter.src = achterUrl;
      if (achter.decode) achter.decode().catch(function(){});
      films.forEach(function(v){ v.preload = 'auto'; v.src = v.getAttribute('data-src'); });
    }
    // Pas laden als de pagina klaar is, zodat het eerste scherm er niet trager door wordt
    if (document.readyState === 'complete') setTimeout(laad, 800);
    else window.addEventListener('load', function(){ setTimeout(laad, 800); });
    omslag.classList.add('draaifilm');
    var kant = 0, wil = 0, bezig = false, wacht = null;
    function toon(el){ [voor, achter].concat(films).forEach(function(x){ x.classList.toggle('zicht', x === el); }); }
    function draai(){
      if (bezig || kant === wil) return;
      laad();
      var v = kant ? terug : heen, eind = kant ? voor : achter;
      knip();
      kant = 1 - kant;
      if (!v) { toon(eind); return; }
      bezig = true;
      speel(v, eind, function(){ bezig = false; draai(); });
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
    function zet(k){ wil = k; pijl(); draai(); }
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
    /* Het wit van de film wordt weggemengd (mix-blend-mode in de css), maar Chrome doet dat pas na de
       eerste beelden: vlak na de start brak het wit door de grijze kantlijn (Eli, 26 dec 2026). Daarom
       knippen we het hele boek (afbeeldingen en films) af op de rand van het witte blok, ook in rust, zodat
       de schaduw in rust en in de film op dezelfde plek ophoudt. */
    function knip(){
      var blok = omslag.closest('table.box') || omslag.closest('table');
      if (!blok) return;
      a.style.clipPath = a.style.webkitClipPath = '';
      var r = a.getBoundingClientRect(), k = blok.getBoundingClientRect();
      if (!r.width) return;
      // de rechthoek van het blok, gemeten vanaf de omslag; mag buiten de omslag vallen, zodat de schaduw binnen het blok heel blijft
      // links niet verder dan de tekstkolom: anders dekt het wit van de film de kop af (Eli, 27 dec 2026)
      var tekst = omslag.parentNode && omslag.parentNode.querySelector('.m-held-tekst');
      var links = tekst ? Math.max(k.left, tekst.getBoundingClientRect().right + 2) : k.left;
      var x0 = links - r.left, y0 = k.top - r.top, x1 = k.right - r.left, y1 = k.bottom - r.top;
      a.style.clipPath = a.style.webkitClipPath = 'polygon(' + x0 + 'px ' + y0 + 'px, ' + x1 + 'px ' + y0 + 'px, ' + x1 + 'px ' + y1 + 'px, ' + x0 + 'px ' + y1 + 'px)';
      // Eli, 28 dec 2026: op de snede was de schaduw nog niet wit (rand tussen spierwit en crèmewit). Een witte verloopstrook
      // over boek en films samen, van de snede tot net voor het boek, laat de schaduw daar geleidelijk opkomen; omdat rust en
      // film dezelfde strook krijgen, verspringt de schaduw niet bij begin en einde van de draai.
      var eind = Math.max(links + 6, r.left + 0.03 * r.width);   // het boek begint in de film op 3,2 % van de omslagbreedte
      if (!waas) { waas = document.createElement('span'); waas.className = 'schaduwwaas'; waas.setAttribute('aria-hidden', 'true'); a.appendChild(waas); }
      // de strook begint 2 px vóór de snede en is daar nog vol wit, anders bleef op de snede zelf een streepje van 1 px staan
      waas.style.cssText = 'position:absolute;pointer-events:none;left:' + (x0 - 2) + 'px;top:' + y0 + 'px;width:' + (eind - links + 2) + 'px;height:' + (y1 - y0) + 'px;background:linear-gradient(to right,#fff 4px,rgba(255,255,255,0))';
    }
    var waas = null;
    requestAnimationFrame(knip);
    window.addEventListener('resize', knip);
    window.addEventListener('load', knip);
    toon(voor);
    // Eli, 28 dec 2026: het boek draait niet meer bij wijzen naar het boek zelf, alleen bij wijzen naar het pijltje (zie onder);
    // wie van het pijltje naar het boek gaat, houdt de achterkant in beeld, en pas bij weggaan van het boek draait het terug.
    a.addEventListener('pointerleave', function(e){
      if (e.pointerType !== 'mouse') return;
      clearTimeout(wacht);
      if (vast || binnen(e.relatedTarget)) return;
      zet(0);
    });
    var x0 = null, y0 = null;
    a.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; laad(); }, { passive: true });
    a.addEventListener('touchend', function(e){
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) { e.preventDefault(); zet(1 - wil); }
    });
    /* Eli, 27 dec 2026: hetzelfde pijltje als op mobiel, rechts naast het boek. Een klik draait het boek
       om en houdt het daar (vast), ook als de muis daarna over het boek gaat; een tweede klik draait het
       terug. Zo werkt de draai ook met het toetsenbord, op een aanraakscherm en met een schermlezer. */
    var teksten = { nl: ['Bekijk de achterkant van het boek', 'Terug naar de voorkant'],
      en: ['View the back cover', 'Back to the front cover'],
      de: ['Rückseite des Buches ansehen', 'Zurück zur Vorderseite'],
      fr: ['Voir la quatrième de couverture', 'Revenir à la couverture'],
      hr: ['Pogledajte poleđinu knjige', 'Natrag na naslovnicu'],
      bs: ['Pogledajte poleđinu knjige', 'Natrag na naslovnicu'],
      es: ['Ver la contracubierta', 'Volver a la cubierta'],
      ru: ['Показать заднюю сторону обложки', 'Вернуться к лицевой стороне обложки'] };
    var tt = teksten[(document.documentElement.lang || 'nl').slice(0, 2).toLowerCase()] || teksten.en;
    var knop = document.createElement('button');
    knop.type = 'button'; knop.className = 'draaipijl';
    knop.innerHTML = '<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><path d="M28.55 22.5 A8.55 8.55 0 1 1 20 13.95"/><polygon points="19.82,9.99 25.22,13.95 19.82,17.91"/></svg>';
    omslag.appendChild(knop);
    var vast = false;
    function pijl(){
      knop.classList.toggle('open', wil === 1);
      knop.title = tt[wil]; knop.setAttribute('aria-label', tt[wil]);
    }
    pijl();
    knop.addEventListener('click', function(){
      knop.classList.remove('tik'); void knop.offsetWidth; if (!rustig) knop.classList.add('tik');
      knop.onanimationend = function(){ knop.classList.remove('tik'); };
      clearTimeout(wacht); laad();
      // met de muis op het pijltje is het boek al (of bijna) omgedraaid: een klik zet het dan vast in plaats van terug te draaien
      if (zweeft && !vast) { vast = true; zet(1); }
      else { vast = wil === 0; zet(vast ? 1 : 0); }
    });
    var zweeft = false;
    knop.addEventListener('pointerenter', function(e){
      if (e.pointerType !== 'mouse') return;
      zweeft = true; laad(); clearTimeout(wacht);
      if (!vast) wacht = setTimeout(function(){ zet(1); }, 120);
    });
    // van het boek naar het pijltje (of terug) telt niet als weggaan
    function binnen(el){ return el && (el === knop || knop.contains(el) || el === a || a.contains(el)); }
    knop.addEventListener('pointerleave', function(e){
      if (e.pointerType === 'mouse') { zweeft = false; clearTimeout(wacht); }
      if (e.pointerType === 'mouse' && !vast && !binnen(e.relatedTarget)) zet(0);
    });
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
    if (regels.length > 2) held.appendChild(el('p', 'm-meta', regels.slice(2).join('<br>')));
    // oude kop, lijn, knop en bijschrift verbergen
    [ankeiler, ankeiler && ankeiler.nextElementSibling, kop, pdfP, bijschrift].forEach(function(x){ if (x) x.classList.add('m-weg'); });
    var binnen = kop.closest('table');
    binnen.parentNode.insertBefore(held, binnen);
    // Het tekstpaneel komt vóór de video: eerst waar het om gaat, dan het beeld
    var video = document.querySelector('.vimeo-knop');
    var vt = video && video.closest('table');
    if (vt && (vt.compareDocumentPosition(paneel) & Node.DOCUMENT_POSITION_FOLLOWING)) vt.parentNode.insertBefore(paneel, vt);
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
      if (e.tagName === 'BUTTON' && e.closest('.ddg-mediafilter:not(.ddg-kaartfilter)')) continue;   // Eli, 15 dec: de filterknoppen bij Stemmen en De zaak blijven rond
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

/* Korte fragmenten in het videoblok van het essay, zelf gehost in video/ (Edwin, 27 dec 2026). De film laadt pas na
   een klik; klikken op het beeld pauzeert of speelt verder. De knopteksten staan per taal in data-knoppen. */
function ddgKort(knop){
  var d=knop.parentNode, v=d.querySelector('video');
  if(v){ if(v.paused) d.speel(); else v.pause(); return; }
  var n=d.getAttribute('data-film'), taal=d.getAttribute('data-taal'), W=d.getAttribute('data-knoppen').split('|'), titel=d.title, label=knop.getAttribute('aria-label'), t=document.createElement('track'),
      o=document.createElement('div'), b=o.appendChild(document.createElement('b')), g=document.createElement('button'), s=null, rust=0, k;
  v=document.createElement('video'); v.playsInline=true; v.poster=knop.querySelector('img').src; v.setAttribute('aria-label',titel); d.title='';
  t.kind='captions'; t.srclang=taal; t.label=taal.toUpperCase(); t.default=true; v.appendChild(t);
  if(location.protocol!=='file:') t.src='video/'+n+'-'+taal+'.vtt?v=3';
  else {   // uit de map geopend: Chrome weigert daar .vtt, dus uit ondertitels.js (Claude/ondertitels-voor-map.py)
    var h=document.createElement('script'); h.src='video/ondertitels.js'; document.head.appendChild(h);
    h.onload=function(){ t.src=URL.createObjectURL(new Blob([window.ddgOndertitels[n+'-'+taal]],{type:'text/vtt'})); };
  }
  v.src='video/'+n+'.mp4?v=3';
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
    else if(d.requestFullscreen) d.requestFullscreen(); else if(d.webkitRequestFullscreen) d.webkitRequestFullscreen(); else if(v.webkitEnterFullscreen) v.webkitEnterFullscreen();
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
    else if(d.requestFullscreen) d.requestFullscreen(); else if(d.webkitRequestFullscreen) d.webkitRequestFullscreen(); else if(v.webkitEnterFullscreen) v.webkitEnterFullscreen();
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
  function bron(){ a.href=(v.currentSrc || v.src).replace(/-[ms](?=\.mp4)/,''); a.download=a.pathname.split('/').pop(); }
  x.className='extra'; k.type='button'; a.title=W[6]; a.setAttribute('aria-label',W[6]); if(location.protocol==='file:') a.target='_blank'; a.innerHTML=svg('M12 4v11M7 10.5l5 5 5-5M5 20h14');
  h.className='geluid'; s.type='range'; s.min=0; s.max=100; s.step=1; s.title=W[7]; s.setAttribute('aria-label',W[7]);
  s.oninput=function(){ v.volume=s.value/100; v.muted=s.value==='0'; if(d.onmousemove) d.onmousemove(); };
  v.volume=.5; if(v.volume!==.5) s.hidden=true; v.volume=hard;   // iPhone en iPad: daar regelen alleen de knoppen op het toestel de sterkte
  h.appendChild(k); h.appendChild(s); x.appendChild(a); x.appendChild(h); toon(); bron(); a.onclick=bron; v.addEventListener('volumechange',toon);
  k.onclick=function(){ v.muted=!(v.muted || !v.volume); if(!v.muted && !v.volume) v.volume=hard || 1; };
  return x;
}
