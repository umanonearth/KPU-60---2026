/* KPU60 – individuell, additiv studieplan från 30 november 2026.
   Den ursprungliga kalendern finns kvar oförändrad i Git-historiken.
   Nya uppgifter och JU-besked kan föras in här utan att ändra layouten. */
(() => {
  'use strict';
  const START = '2026-11-30';
  const URL = {
    uvk: ['https://syllabus.ju.se/Syllabus/CourseOccasion/113df53d-fb60-11ef-8b2a-04ec74e04671?lang=sv', 'JU – UVK I, kursplan och litteraturlista'],
    aad: ['https://ju.instructure.com/courses/18034/modules', 'Canvas – ÄÄD I, kursmoduler'],
    a2503: ['https://ju.instructure.com/courses/18034/assignments/95766?module_item_id=571789', 'Canvas – ÄÄD I, 2503'],
    a2504: ['https://ju.instructure.com/courses/18034/assignments/95767?module_item_id=571790', 'Canvas – ÄÄD I, 2504 del 1'],
    a2504final: ['https://ju.instructure.com/courses/18034/assignments/95768?module_item_id=571791', 'Canvas – ÄÄD I, 2504 sluttext'],
    aad2: ['https://syllabus.ju.se/Syllabus/CourseOccasion/56506f9f-fb67-11ef-8b2a-04ec74e04671?lang=sv', 'JU – ÄÄD II, kursplan och litteratur'],
    uvk2: ['https://syllabus.ju.se/Syllabus/CourseOccasion/f082748f-fb63-11ef-8b2a-04ec74e04671?lang=sv', 'JU – UVK II, kursplan och litteratur'],
    vfu: ['https://ju.se/student/arbetslivskontakt/hogskolan-for-larande-och-kommunikation/vfu-lararprogrammen/vfu-inom-kpu.html', 'JU – VFU inom KPU'],
    vfu2: ['https://syllabus.ju.se/Syllabus/CourseOccasion/7506f1dd-fb66-11ef-8b2a-04ec74e04671?lang=sv', 'JU – VFU II, behörighetskrav'],
    canvas: ['https://ju.instructure.com/', 'Canvas – kontrollera aktuella kurser'],
    skol: ['https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/skollag-2010800_sfs-2010-800/', 'Riksdagen – skollagen']
  };
  const slots = {m:['09:00','10:30'],p:['13:00','14:00'],s:['10:00','11:30'],a:['15:00','15:30'],h:['09:00','10:00']};
  const SOURCE = {
    UVK:'Studieguide UVK I HT2026 och omplanering 30 november 2026',
    AAD:'Studieguide ÄÄD I HT2026 och omplanering 30 november 2026',
    AAD2:'Kursplan ÄÄD II – konkret kursguide/examinationsdatum saknas',
    UVK2:'Kursplan UVK II – konkret kursguide/examinationsdatum saknas',
    VFU:'Förslag för individuell VFU-plan – inväntar JU',
    ADMIN:'Omplanering 30 november 2026 – att verifiera i Canvas/Ladok eller med JU'
  };
  const added=[];
  function task(date,slot,title,course,material,action,why,link,understand,kind='study') {
    const [start,end]=slots[slot]||['',''];
    const [url,label]=URL[link];
    const reading=title.toLocaleLowerCase('sv').startsWith('läsa');
    added.push({date,start,end,title,course,kind,material,
      do:action,understand,
      deep:'Slå upp det som är oklart och koppla minst ett begrepp till en konkret undervisningssituation i företagsekonomi.',
      focus:'Läs och förstå först. Skriv därefter kort med egna ord; ingen onödig mängd anteckningar.',
      question:'Kan jag förklara det viktigaste utan att läsa innantill?',
      output:kind==='admin'?'En verifierad status eller en tydlig fråga skickad till JU.':kind==='conditional'?'Skriftligt JU-besked innan något bokas.':'2–4 egna stödord och en konkret tillämpning.',
      why,source:SOURCE[course],
      status:kind==='conditional'?'VFU-förslag – ej bekräftat':kind==='admin'?'Att kontrollera':'Ny studieplan – aktivt',
      source_type:reading?'BOOK':'ONLINE', source_label:reading?'📚 KURSLITTERATUR':'💻 ONLINE/CANVAS',
      where_status:'EXACT',where:reading?'📚 EGEN BOK / OFFICIELL LITTERATURLISTA':'💻 MATERIAL ELLER FORMELLT KURSUNDERLAG',
      where_note:reading?'Läs i boken du har. Huvudlänken leder till kursens lista/moduler och inte till en gratisversion av boken.':'Kontrollera uppdaterad information i den länkade officiella källan.',
      where_link:'',where_link_label:'',web_url:url,web_label:label,web_certainty:'exact',
      web_links:[{url,label,kind:'exact'}]
    });
  }

  // Vecka 49: börja läsa i riktig litteratur, kartlägg samtidigt examinationerna.
  task('2026-11-30','h','START HÄR – kontrollera vad som återstår','ADMIN','Canvas och Ladok: UVK I (skriftlig/etik), ÄÄD I (2503/2504), registrering ÄÄD II/UVK II.','Markera klar, inlämnad, underkänd eller återstår för varje del. Spara listan och dela den gärna för nästa kalenderrevision.','Inga uppgifter ska planeras som om de säkert är ogjorda utan kontroll.','canvas','Få en sann bild av examinationerna.','admin');
  task('2026-11-30','s','LÄSA – Ringarp & Nihlfors (2020), skolans uppdrag','UVK','Styrning och ledning av svensk förskola och skola (2020).','Läs första delen. Identifiera huvudman, rektor, lärare och statlig styrning.','UVK I:s skriftliga examination 8 januari.','uvk','Vem ansvarar för vad i skolan?');
  task('2026-12-01','m','LÄSA – Ringarp & Nihlfors (2020), färdigt','UVK','Styrning och ledning av svensk förskola och skola (2020).','Läs vidare och rita en enkel styrkedja med egna ord.','UVK I: organisation och skolans styrning.','uvk','Skillnaden mellan statliga ramar och lokalt ansvar.');
  task('2026-12-01','p','LÄSA – Andrée m.fl. (2021), kap. 1, 2 och 4','AAD','Andrée m.fl. (2021), kapitel 1, 2 och 4, enligt ÄÄD I-studieguiden.','Läs de angivna kapitlen och fundera på ett företagsekonomiskt undervisningsexempel.','Missad ÄÄD I-läsning som bygger grunden för 2503/2504.','aad','De ämnesdidaktiska frågorna och hur teori styr val.');
  task('2026-12-02','m','LÄSA – Marco Nilsson (2023), skoljuridik','UVK','Juridik i professionellt lärarskap (2023).','Börja läsa om skolans juridiska ramar, lärares ansvar och elevers rättigheter.','UVK I: styrning och professionellt ansvar.','uvk','Koppling mellan lag, styrdokument och lärarens beslut.');
  task('2026-12-02','p','2503 – läs ämnesplanen och boka lärarintervju','AAD','Företagsekonomins aktuella gymnasieämnesplan och 2503-instruktionen.','Ring in syfte, innehåll och progression. Kontakta en verksam företagsekonomilärare för 15–20 min intervju.','2503 den 12 januari kräver en intervju och ämnesanalys.','a2503','Vad behöver jag som företagsekonomilärare kunna?');
  task('2026-12-02','a','JU – be om individuell VFU- och studieplan','ADMIN','Frågor efter avbruten VFU I.','Fråga vilka VFU I-examinationer som fortfarande gäller, om VFU I kan flyttas till v.10–17 VT2027 samt när VFU II kan göras. Be också om besked om deltagande i ÄÄD II/UVK II.','Detta bestämmer vilka senare VFU-datum som över huvud taget är möjliga.','vfu','En omplacering förutsätter JU:s beslut.','admin');
  task('2026-12-03','m','LÄSA – Colnerud (2017), läraryrkets etik I','UVK','Läraryrkets etik och värdepedagogiska praktik (2017).','Läs första delen och markera yrkesetiska dilemman som du förstår.','Missat UVK I-seminarium på 1,5 hp.','uvk','Skillnaden mellan privat värdering och professionell etik.');
  task('2026-12-03','p','LÄSA – skollagen och skolans uppdrag','UVK','Skollagen (2010:800), relevanta bestämmelser om uppdrag, ansvar och rättigheter.','Läs utvalda delar parallellt med Marco Nilsson. Förklara ett konkret exempel.','UVK I-examination 8 januari.','skol','Hur underbygger man ett resonemang med styrdokument?');
  task('2026-12-04','m','LÄSA – Colnerud (2017), läraryrkets etik II','UVK','Läraryrkets etik och värdepedagogiska praktik (2017).','Fortsätt läsningen och formulera två olika sätt att hantera ett dilemma.','Etikseminariet och den skriftliga UVK I-examinationen.','uvk','Hur motiverar läraren ett yrkesetiskt beslut?');
  task('2026-12-04','p','ETIK – gå igenom sju seminariefrågor','UVK','UVK I-studieguidens sju frågor samt lärares yrkesetiska principer.','Gör ett eget underlag till entrébiljetten (1–2 A4). Be Helena/Canvas bekräfta nytt seminariedatum.','Det missade seminariet måste hanteras separat.','uvk','Hur kopplar jag etiska principer till exempel?');
  task('2026-12-05','s','LÄSA – Andrée m.fl. (2021), kap. 6, 8 och 9','AAD','Andrée m.fl. (2021), kap. 6, 8 och 9 från studieguiden.','Läs och skriv tre tillämpningar på företagsekonomi.','Ta igen utpekad läsning i ÄÄD I.','aad','Vad är ett didaktiskt motiverat val?');

  // Vecka 50: avsluta UVK I-grunder och tjuvstarta nya kursers litteratur.
  task('2026-12-07','m','LÄSA – Marco Nilsson (2023), fortsättning','UVK','Juridik i professionellt lärarskap (2023).','Läs vidare. Välj två juridiska frågeställningar ur skolvardagen.','UVK I 8 januari.','uvk','Vad är juridikens betydelse för lärares yrkesutövning?');
  task('2026-12-07','p','LÄSA – Håkansson & Sundberg (2012), del I','UVK','Utmärkt undervisning: Framgångsfaktorer i svensk och internationell belysning (2012).','Börja läsa om undervisning, forskning och pedagogik.','UVK I omfattar pedagogik och didaktik.','uvk','Hur kan ett undervisningsval stödjas av forskning?');
  task('2026-12-08','m','LÄSA – Säljö (2022), lärandeperspektiv I','UVK','Lärande: en introduktion till perspektiv och metaforer (2022).','Läs inledande lärandeperspektiv. Gör en jämförelse med egna ord.','UVK I: lärande och utveckling.','uvk','Hur skiljer teorierna sig åt?');
  task('2026-12-08','p','LÄSA – Håkansson & Sundberg (2012), del II','UVK','Utmärkt undervisning (2012).','Läs vidare och koppla ett forskningsresonemang till en lektion i företagsekonomi.','Förstå teori–praktik-kopplingen inför UVK I.','uvk','Vad kan motiveras i en lektionsplan?');
  task('2026-12-09','m','LÄSA – Säljö (2022), lärandeperspektiv II','UVK','Säljö (2022), fortsättning.','Läs vidare. Försök återge perspektiven utan att titta i boken.','UVK I den 8 januari.','uvk','Vilka teorier förklarar motivation och lärande?');
  task('2026-12-09','p','2503 – genomför eller boka intervjun','AAD','2503 kräver en 15–20 min intervju med verksam ämneslärare.','Om möte finns: ställ de tre frågorna i studieguiden; dokumentera och välj minst två citat. Annars säkra en tid före jul.','Intervjun ingår i 2503 den 12 januari.','a2503','Hur omsätts ämnesplanen i verklig undervisning?');
  task('2026-12-10','m','LÄSA – Andrée m.fl. (2021), kap. 3 och 7','AAD','Andrée m.fl. (2021), kap. 3 och 7 enligt studieguiden.','Läs och koppla till din framtida lektionsplanering.','ÄÄD I 2504 i januari.','aad','Vad, hur och varför i ämnesundervisningen.');
  task('2026-12-10','p','LÄSA – Bie (2014), Reflektionshandboken','AAD','Bie (2014), Reflektionshandboken.','Läs om hur du går från beskrivning till kritisk analys.','2503 del 3 och 2504 kritisk reflektion.','aad','Vad gör en reflektion kritisk?');
  task('2026-12-11','m','LÄSA – Andrée m.fl. (2021), kap. 8–10','AAD','Andrée m.fl. (2021), kap. 8–10; kap. 8–9 blir repetition.','Samla relevanta begrepp till 2504.','Fånga upp missad ämnesdidaktisk litteratur.','aad','Undervisning för elever med olika behov.');
  task('2026-12-11','p','LÄSA – Klapp (2024), UVK II: bedömning','UVK2','Klapp, Bedömning, betyg och lärande (2024).','Läs inledningen, anteckna skillnaden mellan bedömning och betyg.','Förförståelse till 17 december.','uvk2','Vilka syften har bedömning?');
  task('2026-12-12','s','LÄSA – Wiliam (2019), formativ bedömning','UVK2','Wiliam, Att följa lärande: formativ bedömning i praktiken (2019).','Läs inledningen. Hitta exempel på återkoppling som påverkar nästa steg.','UVK II inför 17 december.','uvk2','Hur kan bedömning stödja lärande?');

  // Vecka 51: kunna vara med på 16–17 december.
  task('2026-12-14','m','LÄSA – Ammert (2011), läromedelsstudier','AAD2','Ammert (red.), Att spegla världen: Läromedelsstudier i teori och praktik (2011).','Börja läsa och välj en lärobok i företagsekonomi att granska.','ÄÄD II handlar bland annat om kritisk läromedelsgranskning.','aad2','Hur kan läromedel analyseras?');
  task('2026-12-14','p','LÄSA – Hirsh & Lundahl (2021), hållbar bedömning','UVK2','Hirsh & Lundahl (red.), Hållbar bedömning (2021).','Läs inledningen och notera olika funktioner av bedömning.','Förbered UVK II 17 december.','uvk2','Hur hänger bedömning, lärande och betyg ihop?');
  task('2026-12-15','m','ÄÄD II – förbered läromedelsfrågor inför 16 dec','AAD2','Ammert (2011), kursplan ÄÄD II och en företagsekonomilärobok.','Granska en uppgift eller sida: kunskaper som betonas, elevperspektiv och möjliga luckor.','Gör det lättare att delta i klassen.','aad2','Hur ser en kritisk läromedelsgranskning ut?');
  task('2026-12-15','p','UVK II – förbered bedömningsfrågor inför 17 dec','UVK2','Klapp (2024), Wiliam (2019), Hirsh & Lundahl (2021), kursplan UVK II.','Repetera formativ/summativ bedömning, validitet, reliabilitet och rättssäkerhet. Kolla sal och din registrering.','Du vill kunna delta 17 december.','uvk2','Vilka problem kan uppstå när man betygssätter?');
  task('2026-12-18','h','EFTER NÄRTRÄFFEN – samla nya ÄÄD II/UVK II-krav','ADMIN','Anteckningar och instruktioner från 16–17 december, samt Canvas.','Skriv vilka läsuppgifter, seminarier och examinationer som faktiskt aviserats. Lägg in nya verifierade datum.','Nya kurser ska följa verkliga kursguider, inte gissningar.','canvas','Vad är obligatoriskt respektive rekommenderat?','admin');
  task('2026-12-18','p','REPETERA – UVK I:s tre huvudområden','UVK','Egna UVK I-anteckningar och studieguidens lärandemål.','Gör tre rubriker: organisation/styrning, lärande/utveckling, pedagogik/didaktik. Skriv stödord.','Tre veckor till omexaminationen 8 januari.','uvk','Hur hänger kursens delar ihop?');

  // Jul/nyår: tyngdpunkten åter på UVK I-tentan och 2503.
  task('2026-12-21','m','REPETERA – UVK I: skolans styrning','UVK','Ringarp & Nihlfors (2020), Nilsson (2023), skollagen.','Repetera huvudman, rektor och styrkedjan med konkreta exempel.','UVK I 8 januari.','uvk','Hur utövas styrning i skolan?');
  task('2026-12-21','p','2503 – gör disposition i tre delar','AAD','Uppgift 2503, 1300–1600 ord: ämnesplan, intervju, reflektion.','Lägg upp egna rubriker och samla underlag till 500–600, 300–400 respektive 500–600 ord.','Lugn förberedelse inför 12 januari.','a2503','Hur kopplas kursplan, intervju och egen lärarroll ihop?');
  task('2026-12-22','m','REPETERA – Colnerud/Nilsson: etik och juridik','UVK','Colnerud (2017), Nilsson (2023), yrkesetiska principer.','Jämför juridisk skyldighet och etisk bedömning i två skolscenarier.','Etikseminariet och UVK I 8 januari.','uvk','Vad betyder ett professionellt ansvar?');
  task('2026-12-22','p','LÄSA – Klapp (2024), UVK II fortsättning','UVK2','Klapp, Bedömning, betyg och lärande (2024).','Läs vidare om vad som togs upp 17 december när du fått kursens konkreta uppgifter.','Följa pågående UVK II utan att störa UVK I-förberedelsen.','uvk2','Hur skiljer bedömningens olika funktioner sig?');
  task('2026-12-23','m','REPETERA – Säljö (2022), lärandeteorier','UVK','Säljö (2022), tidigare stödord.','Beskriv ett par perspektiv och jämför följderna för en företagsekonomilektion.','UVK I 8 januari.','uvk','Hur påverkar kunskapssyn undervisning?');
  task('2026-12-28','m','REPETERA – Håkansson & Sundberg (2012)','UVK','Utmärkt undervisning (2012).','Repetera forskning, pedagogik och didaktiska val.','UVK I 8 januari.','uvk','Hur kan du underbygga val med forskning?');
  task('2026-12-28','p','2503 – sortera lärarcitat och ämnesplan','AAD','Intervjuanteckningar och aktuell ämnesplan företagsekonomi.','Välj minst två anonyma citat och konkreta exempel ur ämnesplanen.','2503 kräver intervjun som analysunderlag.','a2503','Vad i intervjun utmanar eller bekräftar din syn?');
  task('2026-12-29','m','REPETERA – UVK I: koppla ihop teorierna','UVK','Kurslitteraturen i UVK I: Ringarp, Nilsson, Colnerud, Säljö, Håkansson & Sundberg.','Utgå från ett skolproblem och resonera med minst två relevanta perspektiv.','UVK I 8 januari.','uvk','Hur bygger man ett underbyggt akademiskt resonemang?');
  task('2026-12-29','p','SKRIVA – 2503 del 1 och del 2, egen text','AAD','2503: styrdokument/egna kunskaper samt intervjun.','Skriv ett självständigt utkast med dina egna reflektioner, ordgränser och sidreferenser.','2503 12 januari.','a2503','Kan texten visa analys, inte bara referat?');
  task('2026-12-30','m','ETIK – förbered komplettering av missat seminarium','UVK','Colnerud (2017), studieguidens sju frågor och etiska principer.','Gör färdigt egen entrébiljett 1–2 A4 när det nya seminarietillfället är bekräftat.','Separat UVK I-examination saknar ännu tid.','uvk','Hur bör ett lärardilemma diskuteras?');
  task('2026-12-30','p','SKRIVA – 2503 del 3, egen kritisk reflektion','AAD','2503 del 3 (cirka 500–600 ord), relevant litteratur.','Skriv själv om styrkor, kunskapsluckor och hur de påverkar elevers lärande.','2503 12 januari.','a2503','Hur blir resonemanget kritiskt och konkret?');

  // Januari: avsatt för de examinationer som Tobias uttryckligen valt.
  task('2027-01-04','p','2503 – kontrollera intervjun och ordantal','AAD','Dina tre utkast, två intervjucitat och styrdokument.','Kontrollera att alla uppgiftsdelar och referenser finns med.','Inlämning 12 januari.','a2503','Vad saknas för att matcha bedömningskriterierna?');
  task('2027-01-05','m','REPETERA – UVK I: lärande och utveckling','UVK','Säljö (2022), kursens föreläsningar och egna anteckningar.','Gör egna jämförelser mellan perspektiv och exempel på motivation/lärande.','UVK I 8 januari.','uvk','Vilka konsekvenser får perspektiven i klassrummet?');
  task('2027-01-05','p','REPETERA – UVK I: referenser och struktur','UVK','Litteratursidor du själv läst och UVK I-studieguiden.','Repetera begrepp och korrekta sidhänvisningar. Förskriv inte färdiga tentasvar.','AI-verktyg är inte tillåtna under examinationen.','uvk','Hur refererar du korrekt i egen text?');
  task('2027-01-06','m','REPETERA – UVK I: didaktik och skolans uppdrag','UVK','Håkansson & Sundberg (2012), Ringarp & Nihlfors (2020), skollagen.','Förklara sambandet mellan uppdrag, valda undervisningsmetoder och elevers lärande.','UVK I 8 januari.','uvk','Kan du koppla teori till ett företagsekonomiskt exempel?');
  task('2027-01-07','m','SLUTREPETITION – UVK I inför 8 januari','UVK','Egen översikt och studieguide.','Lugn repetition av de tre huvudområdena, källor och praktiska instruktioner.','Målet är att förstå, inte läsa om allt sista dagen.','uvk','Vad känner du dig trygg med?');
  task('2027-01-11','m','2503 – korrekturläs egen sluttext','AAD','2503: 1300–1600 ord, tre delar, minst två intervjucitat, APA 7.','Läs mot kriterierna, gör egna sista justeringar och spara Word-filen.','Inlämning 12 januari.','a2503','Är varje del förankrad i rätt underlag?');
  task('2027-01-13','m','2504 – bygg lektionsidé för företagsekonomi','AAD','2504: aktiv lärarroll, tydlig tidsplan, målgrupp och heterogen elevgrupp.','Välj ämnesområde, syfte, centralt innehåll, lektionsmoment och elevstöd.','Inspelning 18 januari.','a2504','Hur leder läraren aktivt undervisningen?');
  task('2027-01-13','p','LÄSA – Andrée (2021), repetera kap. 3, 4 och 7–10','AAD','Andrée m.fl. (2021), kap. 3, 4, 7–10.','Återvänd till relevanta delar och motivera dina lektionsval med teori.','2504 ska vara didaktiskt förankrad.','aad','Vilka metoder passar elevernas behov?');
  task('2027-01-14','m','2504 – gör PowerPoint till 3–5 min film','AAD','2504 del 1: .pptx med dig och bilderna synliga.','Bygg egen presentation med syfte, målgrupp, centralt innehåll, tider, metoder och anpassningar.','Inspelning 18 januari.','a2504','Kan du förklara planeringen på 3–5 min?');
  task('2027-01-15','m','2504 – provfilma och kontrollera ljud/bild','AAD','PowerPoint och 2504-instruktion.','Provfilma, kontrollera .pptx-format, bild, ljud och längd.','Tekniken ska vara klar före 18 januari.','a2504','Visas både du och presentationen?');
  task('2027-01-19','m','2504 – titta på andras presentationer','AAD','Kurskamraternas filmer i Canvas.','Förbered respektfull och konkret didaktisk återkoppling.','Zoom 25 januari.','a2504','Vilka skillnader finns i lektionsuppläggen?');
  task('2027-01-20','m','2504 – disposition av egen sluttext','AAD','2504, totalt 2000 ord ±10 %, lektionsplanering och kritisk reflektion.','Gör rubriker för del A och B, källor, ämnesplan och uppföljning.','Sluttext 1 februari.','a2504final','Hur visar texten varför du valt som du gjort?');
  task('2027-01-21','m','SKRIVA – 2504 del A, lektionsplanering','AAD','Dina egna lektionsmål och styrdokument.','Skriv ett eget utkast med undervisningsgång, elevbehov, språkstöd och uppföljning.','Sluttext 1 februari.','a2504final','Hur märker du att eleverna lärt sig?');
  task('2027-01-22','m','2504 – förbered Zoom och återkoppling','AAD','Gruppens filmer och dina kommentarer.','Förbered två egna frågor och två konstruktiva synpunkter. Vid frånvaro: följ studieguidens A4-alternativ.','Zoom 25 januari kl. 13–14:30.','a2504','Hur kan man ge användbar återkoppling?');
  task('2027-01-26','m','2504 – bearbeta responsen från Zoom','AAD','Din planering och diskussionen 25 januari.','Välj och motivera ändringar i lektionsplaneringen.','Sluttext 1 februari.','a2504final','Varför förbättrar ändringen undervisningen?');
  task('2027-01-27','m','SKRIVA – 2504 del B, kritisk reflektion','AAD','Din egen lektionsplanering, relevant kurslitteratur och respons.','Skriv självständigt om didaktiska val, olika elevbehov och möjliga begränsningar.','Sluttext 1 februari.','a2504final','Hur problematiserar du valen?');
  task('2027-01-28','m','2504 – kontrollera APA 7 och styrdokument','AAD','Eget dokument, kurslitteratur, aktuell ämnesplan och 2504-formalia.','Kontrollera referenser, sidhänvisningar, ordantal, språk och självständighet.','Sluttext 1 februari.','a2504final','Uppfylls bedömningskriterierna?');
  task('2027-01-29','m','2504 – personlig deadline: egen sluttext klar','AAD','Din lektionsplanering och reflektion.','Färdigställ Word-versionen för att ha marginal före 1 februari.','Du har valt att göra januariomgången utan panik.','a2504final','Är filen klar för din egen inlämning?');
  task('2027-02-02','h','FÖLJ UPP – utfall och nya JU-datum','ADMIN','Canvas/Ladok och ny information om ÄÄD II, UVK II och etikseminariet.','Markera verkligt godkänt, kontrollera nästa kursguide och lägg till datum som JU släpper.','Planen ska förbli uppdaterad när nya saker händer.','canvas','Vad är klart, vad saknar datum?','admin');
  task('2027-02-08','a','VFU – bekräfta vårens individuella upplägg','VFU','Svar från studievägledare och VFU-administration.','Kontrollera om VFU I kan göras i vår. Utan godkännande ska ingen period räknas som bokad.','VFU I är avbruten och ska examineras senare.','vfu','Har JU godkänt en vårplacering?','conditional');
  task('2027-03-08','','VFU I – önskat fönster vecka 10–17, INTE BOKAT','VFU','Din idé: genomföra VFU I i vår under klassens VFU II-period.','Bara aktuellt om JU godkänt placering och nytt examinationstillfälle. JU:s publika VFU II-upplägg anges som vecka 9–16, vilket måste stämmas av.','Datum är en önskan, inte ett beslut.','vfu','Kan hela VFU I göras i denna period?','conditional');
  task('2027-04-26','','VFU I – önskat avslut vecka 17, kontrollpunkt','VFU','Tänkbar slutvecka om JU godkänt veckorna 10–17.','Bekräfta faktiskt slutdatum och hur examinationen slutförs; annars uppdatera med JU:s besked.','Den individuella planen styr.','vfu','Har VFU I kunnat avslutas och godkännas?','conditional');
  task('2027-08-30','a','VFU II – plan efter sommaren, kontrollera behörighet','VFU','VFU II kräver godkänd VFU I (10 hp), UVK I (5 hp), ÄÄD I (5 hp).','Be JU om möjligt startfönster tidigt på hösten. September är ett önskemål, ingen fastställd period.','VFU II måste bli möjlig innan examen.','vfu2','Vilket datum och vilka kurser måste vara godkända?','conditional');
  task('2027-10-18','','VFU II – eventuellt höstfönster, EJ FASTSTÄLLT','VFU','Tänkbar alternativperiod efter sommaren om VFU II inte går i september.','Avvakta JU:s beslut om period, placering och behörighet. Inget genomförande utan godkännande.','Denna markör är en planidé, inte ett kursdatum.','vfu2','När kan VFU II faktiskt genomföras?','conditional');

  // Bevara de ursprungliga värdena och gjorda-markeringarnas nycklar i ett arkiv.
  const archivedEventSnapshot=EVENTS.map(e=>({...e}));
  const priorWeekGoals=Object.fromEntries(Object.entries(GOALS).map(([k,v])=>[k,[...v]]));
  const priorBacklog=BACK.map(x=>({...x}));
  window.KPU_2026_legacy={events:archivedEventSnapshot,goals:priorWeekGoals,backlog:priorBacklog};
  for (const e of EVENTS) {
    if(e.course==='VFU' && e.date>='2026-11-12') {
      e.kind='archived';e.status='Historik – VFU I avbruten';
    }
    if(e.course==='AAD' && e.date>='2026-11-23' && e.date<='2026-12-07' &&
       (e.title.includes('2504') || e.title==='Lämna 2504 sluttext')) {
      e.kind='archived';e.status='Historik – 2504 december ersatt av januari';
    }
    if(e.course==='UVK'&&e.date==='2027-01-04'){
      e.title='REPETERA – UVK I inför 8 januari';e.kind='study';e.status='Ny plan – aktivt';e.start='09:00';e.end='10:30';
      e.do='Repetera organisation/styrning, lärande/utveckling och pedagogik/didaktik; använd de nya läspassen som förberedelse.';
    }
    if(e.course==='UVK'&&e.date==='2027-01-08'){
      e.title='EXAMINATION – UVK I, skriftlig omexamination';e.kind='exam';e.status='Aktiv – januari';
      e.do='Genomför själv den individuella uppgiften enligt Canvas. AI-verktyg är otillåtna under examinationen.';
    }
    if(e.course==='AAD'&&e.date==='2027-01-12'){
      e.title='DEADLINE – ÄÄD I 2503, omexamination';e.kind='deadline';e.status='Aktiv – januari';
      e.do='Lämna egen tre-delad text 1300–1600 ord med ämnesplan, lärarintervju och kritisk reflektion.';
    }
    if(e.course==='AAD'&&e.date==='2027-01-18'){
      e.title='DEADLINE – 2504 inspelning (3–5 minuter)';e.kind='deadline';e.status='Aktiv – januari';
      e.do='Lämna egen inspelad PowerPoint i .pptx där både du och bilderna syns.';
    }
    if(e.course==='AAD'&&e.date==='2027-01-25'){
      e.title='ZOOM – 2504 diskussion, omexamination';e.kind='fixed';e.status='Aktiv – januari';
      e.do='Delta 13:00–14:30 enligt studieguide. Vid frånvaro finns ett alternativ med en A4-sida skriftlig feedback i samband med sluttexten.';
    }
    if(e.course==='AAD'&&e.date==='2027-02-01'){
      e.title='DEADLINE – 2504 sluttext, omexamination';e.kind='deadline';e.status='Aktiv – januari';
      e.do='Lämna själv din slutliga skriftliga lektionsplanering och reflektion på cirka 2000 ord ±10 %.';
    }
    if(e.course==='AAD2'&&e.date==='2026-12-16'){
      e.kind='fixed';e.status='JU-app – deltagande måste bekräftas';
      e.do='Reservera 10:15–17:00 och delta om JU bekräftar registreringen. Förbered läromedelsgranskning enligt kursplanen.';
      e.why='Du vill följa pågående ÄÄD II och kunna delta 16 december.';
    }
    if(e.course==='UVK2'&&e.date==='2026-12-17'){
      e.status='JU-app – deltagande måste bekräftas';
      e.do='Reservera 08:15–15:00 och delta om JU bekräftar registreringen. Förbered frågor om bedömning och betyg.';
    }
  }
  EVENTS.push(...added);
  Object.assign(GOALS,{
    '2026-11-30':['Börja läsa Ringarp & Nihlfors, Andrée, Marco Nilsson och Colnerud.','Kontrollera vilka examinationer som faktiskt kvarstår i Canvas/Ladok.','Be JU om individuell plan för VFU I och VFU II.'],
    '2026-12-07':['Förstå lärande, pedagogik och didaktik med stöd i Säljö och Håkansson & Sundberg.','Arbeta med 2503-intervjun och läs de angivna Andrée-kapitlen.','Påbörja ÄÄD II/UVK II:s kurslitteratur.'],
    '2026-12-14':['Förbereda dig för ÄÄD II 16 december och UVK II 17 december.','Känna igen begrepp inom läromedelsgranskning, bedömning och betyg.','Efter närträffen: ta hem nya instruktioner och datum.'],
    '2026-12-21':['Repetera UVK I:s tre huvudområden inför 8 januari.','Ha en disposition till 2503 inför 12 januari.','Minst en helt ledig helgdag.'],
    '2026-12-28':['Förstå kursens UVK I-begrepp i egna ord.','Ha egna utkast till 2503:s tre delar.','Förbereda de missade etiska seminariefrågorna.'],
    '2027-01-04':['Genomföra UVK I:s individuella skriftliga omexamination 8 januari.','Använd inte AI-verktyg under examinationen.','Förbereda den sista redigeringen av 2503.'],
    '2027-01-11':['Lämna 2503 senast 12 januari.','Göra 2504:s lektionsplanering och PowerPoint.','Förbereda egen inspelning 18 januari.'],
    '2027-01-18':['Lämna 2504-inspelningen 18 januari.','Ta del av andra filmer och förbered Zoom 25 januari.','Börja på egen 2504-sluttext.'],
    '2027-01-25':['Delta i 2504-Zoom 25 januari eller följ studieguidens alternativ vid frånvaro.','Färdigställ självständig sluttext med styrdokument och litteratur.','Lämna 2504 den 1 februari.'],
    '2027-02-01':['Lämna 2504-text 1 februari.','Följ upp resultat, etikseminarium och nya kursers examinationer.','Bekräfta VFU-plan med JU.']
  });
  BACK.splice(0,BACK.length,
    {title:'1. UVK I – 8 januari',status:'HÖG PRIORITET',detail:'Skriftlig omexamination enligt studieguide. Läs kurslitteraturen; AI får inte användas under den individuella examinationen. Bekräfta Canvas-anvisningarna.'},
    {title:'2. ÄÄD I 2503 – 12 januari',status:'HÖG PRIORITET',detail:'1300–1600 ord i tre delar: ämnesplan/egna kunskaper, intervju med lärare och kritisk reflektion. Boka intervjun i god tid.'},
    {title:'3. ÄÄD I 2504 – januari',status:'BESLUTAT',detail:'Inspelning 18/1, Zoom 25/1 kl. 13–14:30, sluttext 1/2. Decemberomgången har arkiverats som tidigare plan.'},
    {title:'16–17 december, ÄÄD II/UVK II',status:'BEKRÄFTA',detail:'JU-appen visar ÄÄD II 16/12 kl. 10:15–17 och UVK II 17/12 kl. 08:15–15. Vi har kursplaner och läspass; kursguider, sal och din registrering måste bekräftas.'},
    {title:'UVK I – missat etikseminarium',status:'SAKNAR DATUM',detail:'Separat examination 1,5 hp. Nästa tillfälle anges som Närträff 2 i studieguiden. Kontrollera med Helena/Canvas; entrébiljett 1–2 A4 utifrån sju frågor.'},
    {title:'16–17 dec – två andra app-poster',status:'MÅSTE VERIFIERAS',detail:'Appen visar även ÄÄD I-omexamination 16/12 och UVK I-omexamination 17/12. Dessa stämmer inte tydligt med datumen i våra studieguider. Identifiera moment före beslut.'},
    {title:'VFU I – avbruten period',status:'JU-BESLUT KRÄVS',detail:'Tidigare planering ligger kvar som arkiv. Fråga JU vilka krav som kvarstår och om VFU I får göras v.10–17 VT2027. JU:s publika standardperiod för VFU II anges som v.9–16.'},
    {title:'VFU II efter sommaren',status:'PRELIMINÄR',detail:'VFU II kräver godkända VFU I (10 hp), UVK I (5 hp) och ÄÄD I (5 hp). September 2027 är ett önskemål, inte en bokad period.'},
    {title:'Nya kursernas examinationer',status:'INVÄNTAR KURSGUIDER',detail:'ÄÄD II: muntlig individuell redovisning 3,5 hp och individuell redovisning 1,5 hp. UVK II: tre seminarier om 1, 1 och 3 hp. Datum läggs till från aktuellt JU-underlag.'}
  );
  HIST.push(
    ['Nov 2026','VFU I','Tobias avbröt VFU I i förtid; framtida VFU planeras individuellt med JU.'],
    ['30 nov 2026','2504','Beslut: sikta på 18/1, 25/1 och 1/2, inte på att snabbrädda decemberomgången.'],
    ['30 nov 2026','Ny studieplan','Läs ikapp UVK I och ÄÄD I, följ ÄÄD II och UVK II inför 16–17 december.']
  );
  // Gör inte tidigare månader och arkivposter till en överväldigande förseningslista.
  isNonTask=function(e){return e.course==='LEDIG'||e.kind==='off'||e.kind==='travel'||e.kind==='archived'||e.date<START};
  const style=document.createElement('style');
  style.textContent='.event.archived{opacity:.43;filter:grayscale(.4);border-style:dashed}.event.archived .title::before{content:"ARKIV – ";font-weight:800}.study-start a:hover{background:#edf6f1}';
  document.head.appendChild(style);
  const brand=document.querySelector('.brand .sub');
  if(brand)brand.textContent='5 oktober 2026–31 oktober 2027 · version 28 – ny studieplan 30 november, historiken bevarad';
  const main=document.querySelector('main.main');
  if(main){
    const intro=document.createElement('section');intro.className='card study-start';intro.id='start-here';
    intro.style.cssText='padding:18px 20px;margin-bottom:14px;border-left:5px solid #0f766e';
    intro.innerHTML='<h2 style="margin:0 0 8px;font-size:20px">Börja plugga här – ny plan från 30 november</h2>'+
      '<p style="line-height:1.55"><b>Spår 1:</b> UVK I 8/1 och ÄÄD I 2503 12/1 samt 2504 den 18/1, 25/1 och 1/2. '+
      '<b>Spår 2:</b> ÄÄD II 16/12 och UVK II 17/12. <b>VFU:</b> avbruten period som arkiv; ny plan kräver JU-besked.</p>'+
      '<a class="btn" style="display:inline-block;text-decoration:none;color:inherit;font-weight:700" href="#week-2026-11-30">Visa första pluggveckan (30 nov–6 dec)</a>'+
      '<div class="note" style="margin-top:10px">Egna läspass har föreslagna tider och kan flyttas. Formella tentadatum kommer från studieguiderna. Tidigare Klar-markeringar raderas inte.</div>';
    main.prepend(intro);
  }
  document.querySelectorAll('.sidebar .card.side').forEach(card=>{
    const header=card.querySelector('h3')?.textContent?.trim();
    if(header==='Inför måndag ska du kunna')card.innerHTML='<h3>Vad du fokuserar på nu</h3><div class="note"><p><b>Först:</b> läs Ringarp & Nihlfors, Andrée, Marco Nilsson och Colnerud enligt blocken från 30 nov.</p><p><b>Examinationer:</b> UVK I 8/1, ÄÄD I 2503 12/1, 2504 18/1 + 25/1 + 1/2.</p><p><b>Nya kurser:</b> ÄÄD II – läromedel; UVK II – bedömning och betyg.</p><p><b>VFU:</b> invänta individuell plan från JU.</p></div>';
    if(header==='Arbetsprinciper')card.innerHTML='<h3>Arbetsprinciper – ny plan</h3><div class="note"><p>Oftast två fokuserade pass på vardagar. En lättare lördag, söndag fri.</p><p><b>Läs först → förstå → tillämpa kort → skriv senare.</b></p><p>Okända tider, examinerande moment och VFU-placeringar är markerade som villkorliga.</p><p>Arkivposter är nedtonade men sparade.</p></div>';
  });
  const originalOpenE=openE;
  openE=function(k){
    originalOpenE(k);
    const e=EVENTS.find(x=>key(x)===k);
    if(e&&e.kind==='archived'){
      const box=document.createElement('div');box.className='detail whybox';
      box.innerHTML='<b>ARKIV – INTE AKTIV UPPGIFT</b><div>Denna post kommer från en tidigare plan. VFU avbröts eller 2504 flyttades till januari. Om JU fortfarande kräver ett visst VFU-moment måste vi bekräfta det särskilt.</div>';
      document.getElementById('mbody').prepend(box);
    }
  };
  // Uppdatera veckor och status när de nya posterna har lagts till.
  renderAll();
  document.getElementById('back').innerHTML=BACK.map(x=>'<div class="issue"><span class="badge">'+x.status+'</span><div><b>'+x.title+'</b></div><div class="note">'+x.detail+'</div></div>').join('');
  document.getElementById('hist').innerHTML=HIST.map(x=>'<div class="history"><b>'+x[0]+' · '+x[1]+'</b><br>'+x[2]+'</div>').join('');
  // Första öppningen tar användaren till arbetsveckan i stället för oktoberhistoriken.
  if(!location.hash){const first=document.getElementById('week-2026-11-30');if(first)first.scrollIntoView({block:'start'});}
})();
