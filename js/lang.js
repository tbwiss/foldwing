// Languages. The English text is the key; a text without a translation simply stays English.
// {0}, {1} ... are filled in by tr('text', value, value). German is written with ss, so it reads right in Switzerland too.
const LANGS={en:'English',de:'Deutsch'};
const WORDS={de:{
 // start screen
 'Dart':'Pfeil','Glider':'Segler','Stunt':'Akrobat',
 'Fastest in a straight line, but it needs early turns.':'Am schnellsten geradeaus, muss aber früh in die Kurve.',
 'Floats, climbs easily and forgives mistakes.':'Schwebt, steigt leicht und verzeiht Fehler.',
 'Snaps through corners, slower on the straights.':'Flink in Kurven, geradeaus langsamer.',
 'Steering: {0}':'Steuerung: {0}','Gentle':'Sanft','Normal':'Normal','Quick':'Direkt',
 'Settings':'Einstellungen','Done':'Fertig','Control':'Lenken','Tilt phone':'Handy neigen','Drag finger':'Finger ziehen','Reaction':'Reaktion','Climb':'Steigen','Tip towards you':'Zu dir kippen','Tip away':'Von dir weg','Wind sound':'Windgeräusch','Per course':'Je nach Strecke','New':'Neu',
 'First flights':'Erste Flüge','Time travel':'Zeitreise','Museum night':'Museumsnacht','Choose a theme':'Thema wählen','Choose a course':'Strecke wählen','Choose a plane':'Flieger wählen','Paper plane race':'Papierflieger-Rennen','Language':'Sprache',
 'No tilt signal came through, so use your thumb instead.':'Es kam kein Neigungssignal an. Steuere stattdessen mit dem Daumen.',
 'Tilt is switched off for this page.':'Neigen ist für diese Seite ausgeschaltet.',
 'Tilt is blocked here. Open this page in Safari or Chrome to tilt.':'Neigen ist hier blockiert. Öffne die Seite in Safari oder Chrome.',
 'Tilt is allowed. Ready when you are.':'Neigen ist erlaubt. Es kann losgehen.',
 // courses
 'The house':'Das Haus','Winter fair':'Wintermarkt','Lost island':'Verlorene Insel','Big city':'Grossstadt',
 'The study':'Das Arbeitszimmer','The library':'Die Bibliothek','The kitchen':'Die Küche','The hallway':'Der Flur','The living room':'Das Wohnzimmer','The rooftops':'Über den Dächern',
 'The pine forest':'Der Tannenwald','The ice cave':'Die Eishöhle','The frozen lake':'Der gefrorene See','The covered bridge':'Die gedeckte Brücke','The winter fair':'Der Wintermarkt','The bell square':'Der Glockenplatz',
 'The beach':'Der Strand','The jungle':'Der Dschungel','The temple':'Der Tempel','The gorge':'Die Schlucht','The volcano':'Der Vulkan','The pirate bay':'Die Piratenbucht',
 'The avenue':'Die Allee','The subway':'Die U-Bahn','The department store':'Das Warenhaus','The building site':'Die Baustelle','The skyline':'Die Skyline',
 'Dino valley':'Tal der Dinos','Ancient Egypt':'Altes Ägypten','Knights’ castle':'Ritterburg','Space station':'Raumstation',
 'The fern valley':'Das Farntal','The bone canyon':'Die Knochenschlucht','The crystal cave':'Die Kristallhöhle','The great herd':'Die grosse Herde','The lava slope':'Der Lavahang',
 'The tomb':'Das Grabmal','The pyramid':'Die Pyramide','The Nile':'Der Nil','The temple of the sun':'Der Sonnentempel',
 'The tournament':'Das Turnier','The great hall':'Der Rittersaal','The dungeon':'Das Verlies','The battlements':'Die Zinnen','The wizard’s tower':'Der Zaubererturm','The dragon’s sky':'Der Drachenhimmel',
 'The docking bridge':'Die Andockbrücke','The laser deck':'Das Laserdeck','The star garden':'Der Sternengarten','The asteroid belt':'Der Asteroidengürtel','The reactor':'Der Reaktor','The comet trail':'Der Kometenschweif',
 'Dinosaur hall':'Dinosaal','Armoury':'Rüstkammer','Planetarium':'Planetarium','The vault':'Der Tresor',
 'The entrance hall':'Die Eingangshalle','The skeleton hall':'Der Skelettsaal','The butterfly room':'Der Schmetterlingsraum','The deep sea':'Die Tiefsee','The ice age':'Die Eiszeit',
 'The hall of armour':'Der Saal der Rüstungen','The samurai garden':'Der Samurai-Garten','The warship':'Das Kriegsschiff','The clock room':'Der Uhrensaal','The arena':'Die Arena',
 'The hall of moons':'Der Mondsaal','The orbits':'Die Umlaufbahnen','The telescopes':'Die Teleskope','The lightning lab':'Das Blitzlabor','The flying machines':'Die Flugmaschinen','The star dome':'Die Sternenkuppel',
 'The night watch':'Die Nachtwache','The picture gallery':'Die Bildergalerie','The laser hall':'Der Lasersaal','The gem chamber':'Die Juwelenkammer','The great vault':'Der grosse Tresor','Over the roofs':'Über den Dächern',
 // during the race
 'Fly!':'Los!','{0} of {1}':'{0} von {1}','{0} {1} s ahead':'{0} {1} s vor dir','{0} {1} s behind':'{0} {1} s hinter dir','in a row':'in Folge','Slipstream':'Windschatten',
 'Lean the phone to steer':'Neige das Handy zum Lenken','Drag to steer':'Ziehe mit dem Finger zum Lenken','Steer with arrow keys or drag':'Lenke mit Pfeiltasten oder Maus',
 'Tip it away to climb':'Kippe es von dir weg zum Steigen','Tip it towards you to climb':'Kippe es zu dir zum Steigen','Up climbs, down dives':'Nach oben steigen, nach unten sinken',
 'Hoops in a row speed you up':'Ringe in Folge machen dich schneller','Diving gains speed':'Im Sinkflug wirst du schneller','Fly close behind a rival to catch their slipstream':'Dicht hinter einem Gegner zieht dich der Windschatten mit',
 'Green ring ahead: a shortcut':'Grüner Ring voraus: eine Abkürzung','Shortcut!':'Abkürzung!','Stay out of the torchlight':'Meide das Licht der Taschenlampen','Caught in the light!':'Im Licht erwischt!',
 'Paper ball':'Papierkugel','Gust':'Windstoss','Paper clip':'Büroklammer','Use {0}':'{0} einsetzen',
 '{0}. Tap to use':'{0}. Tippen zum Einsetzen','{0}. Tap the button':'{0}. Tippe auf den Knopf','{0}. Press space':'{0}. Leertaste drücken',
 'Paper clip saved you':'Die Büroklammer hat dich gerettet','{0} got you':'{0} hat dich erwischt','Hit':'Getroffen','You got {0}':'Du hast {0} erwischt','{0} throws! Dodge':'{0} wirft! Ausweichen','{0} blew you aside':'{0} hat dich weggeblasen',
 'Your best':'Dein Rekord','Sound on or off':'Ton an oder aus','Pause':'Pause',
 // pause
 'Paused':'Pause','Keep flying':'Weiterfliegen','Start again':'Neu starten','Back to menu':'Zum Menü',
 'Climb: tip towards you':'Steigen: zu dir kippen','Climb: tip away from you':'Steigen: von dir weg kippen',
 'Wind: {0}':'Wind: {0}','Soft glide':'Sanftes Gleiten','Paper flutter':'Papierflattern','Only whooshes':'Nur Zischen','Whistling breeze':'Pfeifende Brise','Open sky':'Weiter Himmel','Winter howl':'Winterheulen','Off':'Aus',
 // results
 'You won!':'Gewonnen!','{0} place':'{0} Platz','You beat {0}!':'Du hast {0} geschlagen!','{0} stays ahead':'{0} bleibt vorn','You':'Du',
 'Fly again':'Nochmals fliegen','Menu':'Menü','Next: {0}':'Weiter: {0}',
 '{0} s faster than {1}.':'{0} s schneller als {1}.','{0} s slower than {1}.':'{0} s langsamer als {1}.',
 'New best, {0} s faster.':'Neue Bestzeit, {0} s schneller.','First time recorded.':'Erste Zeit gespeichert.','{0} s off your best.':'{0} s hinter deiner Bestzeit.',
 '{0} of {1} hoops, {2} bumps.':'{0} von {1} Ringen, {2} Zusammenstösse.','{0} of {1} hoops, {2} bump.':'{0} von {1} Ringen, {2} Zusammenstoss.',
 // challenge
 'Challenge a friend':'Fordere jemanden heraus','Send your time back':'Schick deine Zeit zurück',
 'They race your best flight on this course. Your flight is inside the link.':'Dein bester Flug auf dieser Strecke steckt im Link. Wer ihn öffnet, fliegt gegen dich.',
 'Your name':'Dein Name','A friend':'Jemand','Challenge text':'Text der Herausforderung','Send challenge':'Herausforderung senden','Copy link':'Link kopieren','Back':'Zurück',
 '{0} challenges you: beat {1} on {2}':'{0} fordert dich heraus: Schlag {1} auf der Strecke «{2}»',
 'I flew {0} in {1}. Can you beat me?':'Ich bin «{0}» in {1} geflogen. Schlägst du mich?',
 'Sent. Good luck to them!':'Gesendet. Viel Glück!','Sharing did not work here. Copy the link instead.':'Teilen klappt hier nicht. Kopiere stattdessen den Link.',
 'Copied. Paste it into any message.':'Kopiert. Füge es in eine Nachricht ein.','Copy the text above.':'Kopiere den Text oben.',
 'That challenge link is incomplete. Ask for it again.':'Dieser Link ist unvollständig. Lass ihn dir nochmals schicken.'
}};
let lang=(()=>{try{const l=JSON.parse(localStorage.getItem('foldwing.lang'));if(LANGS[l])return l}catch(e){}return(navigator.languages||[navigator.language||'en']).map(l=>l.slice(0,2)).find(l=>LANGS[l])||'en'})();
const tr=(text,...v)=>(WORDS[lang]?.[text]??text).replace(/\{(\d)\}/g,(m,i)=>v[i]);
// Fixed texts in the page: data-t for the text itself, data-ta for aria-label, data-tp for a placeholder
function drawFixed(){document.documentElement.lang=lang;
 for(const e of document.querySelectorAll('[data-t]'))e.textContent=tr(e.dataset.t);
 for(const e of document.querySelectorAll('[data-ta]'))e.setAttribute('aria-label',tr(e.dataset.ta));
 for(const e of document.querySelectorAll('[data-tp]'))e.placeholder=tr(e.dataset.tp)}
