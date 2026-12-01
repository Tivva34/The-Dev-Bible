export default {
  interviewQuestions: {
    beforeLiveCodingQuestions: {
      title: "React- och frontendgrunder",
      intro:
        "Grundläggande koncept inom React och modern frontendutveckling: komponentstruktur, state, effekter, tillgänglighet, TypeScript och webbläsarlagring.",
      questions: [
        {
          question: "Så struktureras en React-komponent",
          answer:
            "En välstrukturerad React-komponent utgår från vilken data den behöver och vilket ansvar den har i renderingen. Börja med enklast möjliga statiska markup för att verifiera layouten och inför state och event handlers först när interaktivitet krävs.",
          followUps: [
            {
              question: "Hur fungerar stegvis komponentuppbyggnad i praktiken?",
              answer:
                "För en produktlista skapas först en products-array som mappas ut med namn och pris. Då verifieras grundflödet direkt utan att tidigt state eller filterlogik döljer renderingsfel.",
            },
            {
              question: "När bör en delkomponent brytas ut?",
              answer:
                "Bryt ut en mindre komponent när en del får ett eget tydligt ansvar - till exempel en ProductCard när varje rad växer med bild, pris, badges och knappar.",
            },
            {
              question: "Varför börja med statisk exempeldata?",
              answer:
                "Enkel exempeldata skiljer struktur- och layoutarbete från datahämtning. När renderingen sitter kan datakällan bytas till props eller ett API-anrop utan att ändra komponentens uppbyggnad.",
            },
          ],
        },
        {
          question: "Planera komponentarkitektur innan kodning",
          answer:
            "En effektiv implementation börjar med att fastställa datastruktur, huvudflöde och exakt omfattning innan kod skrivs. Genom att först bygga och verifiera kärnkravet - exempelvis att rendera en lista - undviks onödig komplexitet innan filtrering eller sortering läggs till.",
          followUps: [
            {
              question: "Hur ser ett minimalt första steg ut?",
              answer:
                "Att mappa en statisk products-array direkt till JSX bekräftar att grundkravet fungerar utan extra state eller abstraktioner.",
            },
            {
              question: "Varför undvika att bygga all logik på en gång?",
              answer:
                "Att införa sök, filter och sortering innan basflödet är verifierat gör felsökning svårare och ökar risken att bygga fel lösning.",
            },
            {
              question: "Vilka arkitekturdetaljer bör klargöras tidigt?",
              answer:
                "Detaljer som styr dataflöde och komponentgränser: om datan är statisk eller hämtas asynkront från ett API, vilka element som ska vara interaktiva och vilket tillstånd som ska sparas.",
            },
          ],
        },
        {
          question: "Så fungerar useState och när det används",
          answer:
            "useState lagrar föränderlig UI-data som uppdateras av användarinteraktioner eller händelser - som textfält, vald kategori, öppen modal eller aktiv flik - och triggar en omrendering när värdet ändras.",
          followUps: [
            {
              question: "Vad ska inte lagras i state?",
              answer:
                "Värden som kan beräknas direkt från befintliga props eller annat state under renderingen - till exempel filtrerade listor, totalsummor eller formaterad text - bör härledas i stället för att dupliceras.",
            },
            {
              question: "Varför är det viktigt att undvika duplicerat state?",
              answer:
                "En enda källa till sanningen eliminerar synkroniseringsbuggar mellan tillstånd och minskar onödiga omrenderingar.",
            },
            {
              question: "Hur bör state-variabler namnges?",
              answer:
                "Namnge state efter vad det representerar i gränssnittet - till exempel searchQuery, selectedCategory eller isOpen - tillsammans med motsvarande set[Namn]-funktion.",
            },
          ],
        },
        {
          question: "Så fungerar listrendering och keys i React",
          answer:
            "Datarrayer omvandlas till JSX-element med Array.prototype.map. Varje renderat objekt behöver en unik, stabil key hämtad från datan så att Reacts reconciler kan spåra varje rad korrekt mellan renderingar.",
          followUps: [
            {
              question: "Varför bör array-index undvikas som key?",
              answer:
                "Index fungerar bara för helt statiska listor. Om listan sorteras, filtreras eller får nya rader kan index-keys få React att koppla fel DOM-nod och state till fel objekt.",
            },
            {
              question: "Hur påverkar stabila keys prestanda och tillstånd vid uppdateringar?",
              answer:
                "Ett stabilt ID som product.id gör att React exakt kan matcha befintliga DOM-noder mot rätt dataposter, bevara internt state och minimera DOM-ändringar.",
            },
            {
              question: "Var bör statisk listdata placeras?",
              answer:
                "Konstant exempel- eller referensdata bör definieras utanför komponentfunktionen så den inte återskapas vid varje rendering. Data som användaren kan ändra hör hemma i state.",
            },
          ],
        },
        {
          question: "Props jämfört med state i Reacts dataflöde",
          answer:
            "Props är skrivskyddad data som skickas nedåt från en föräldrakomponent. State är föränderlig data som ägs lokalt av komponenten och triggar omrendering vid uppdatering, vilket utgör Reacts enkelriktade dataflöde.",
          followUps: [
            {
              question: "När bör state lyftas upp i komponentträdet?",
              answer:
                "När två eller flera syskonkomponenter behöver läsa eller uppdatera samma data lyfts state till närmaste gemensamma förälder och skickas ned som värden och callbacks via props.",
            },
            {
              question: "Hur fungerar callback-props?",
              answer:
                "Föräldern skickar en funktion som prop till barnkomponenten. När en händelse sker anropar barnet funktionen med relevant data, medan föräldern behåller ansvaret för att uppdatera state.",
            },
            {
              question: "Vilka tecken visar att state ligger på fel nivå?",
              answer:
                "Om samma data skickas genom många mellanliggande komponenter som inte använder den, eller om duplicerat state i flera komponenter hamnar i otakt, behöver state flyttas eller konsolideras.",
            },
          ],
        },
        {
          question: "Så fungerar useEffect och när det används",
          answer:
            "useEffect synkroniserar en React-komponent med externa system utanför själva renderingen - exempelvis API-anrop, DOM-lyssnare, timers, localStorage eller prenumerationer.",
          followUps: [
            {
              question: "Vad är det vanligaste misstaget med useEffect?",
              answer:
                "Att använda useEffect för att räkna ut härledd data eller spegla props till lokalt state när en vanlig beräkning under renderingen är både enklare och snabbare.",
            },
            {
              question: "När krävs en cleanup-funktion?",
              answer:
                "När effekten startar något som ligger kvar över tid - som en event listener, interval, WebSocket eller AbortController - så att resursen städas bort före ny körning och vid avmontering.",
            },
            {
              question: "Vad hör hemma i dependency-arrayen?",
              answer:
                "Alla reaktiva värden (props, state och värden härledda från dem) som används inuti effekten, så att effekten alltid körs med aktuella värden utan föråldrade closures.",
            },
          ],
        },
        {
          question: "Så fungerar kontrollerade inputs i React",
          answer:
            "Ett kontrollerat inputfält binder sitt value-attribut till React-state och uppdaterar state via en onChange-handler. React fungerar därmed som enda källa till sanningen för fältets värde.",
          followUps: [
            {
              question: "När är kontrollerade inputs mest användbara?",
              answer:
                "I sökfält, direktfilter, formulärvalidering och formaterade fält där gränssnittet behöver reagera omedelbart på varje inmatning.",
            },
            {
              question: "Vilka avvägningar finns med kontrollerade inputs?",
              answer:
                "De kräver explicit koppling av value och onChange och orsakar omrendering vid varje tangenttryckning, vilket kan motivera debounce vid tunga filtreringar eller API-anrop.",
            },
            {
              question: "Hur återställs ett kontrollerat inputfält programmatiskt?",
              answer:
                "Eftersom värdet styrs av state räcker det att sätta tillståndet till en tom sträng för att tömma fältet direkt.",
            },
          ],
        },
        {
          question: "Komponentkomposition och gränser för utbrytning",
          answer:
            "En del av JSX bör brytas ut till en egen komponent när den får ett avgränsat eget ansvar, försämrar läsbarheten i föräldern eller behöver återanvändas på flera ställen.",
          followUps: [
            {
              question: "Vad är ett tydligt exempel på utbrytning?",
              answer:
                "I en produktlista kan ProductCard brytas ut när varje produkt innehåller bild, pris, lagerstatus och knappar - då ansvarar listan för layout och filtrering medan kortet ansvarar för en produkt.",
            },
            {
              question: "När är det bättre att vänta med att bryta ut?",
              answer:
                "När markupen är kort, bara används en gång och är lätt att läsa på plats; för tidig utbrytning skapar onödiga filer och svårare navigering.",
            },
            {
              question: "Vilka props bör skickas till en utbruten barnkomponent?",
              answer:
                "Skicka enbart den data och de callbacks som barnet faktiskt behöver för sitt uppdrag, utan att läcka orelevant föräldra-state.",
            },
          ],
        },
        {
          question: "CSS-arkitektur och responsiv layout",
          answer:
            "Hållbar CSS kombinerar tydliga klassnamn, moderna layoutverktyg (Flexbox och CSS Grid), konsekvent spacing och stilregler som inte är hårt bundna till djup DOM-nästling.",
          followUps: [
            {
              question: "Vilka tillgänglighetsgrunder hör hemma i layout och markup?",
              answer:
                "Semantiska HTML-element (button för klick, a för navigering, label för inputs), synliga fokusmarkeringar, tillräckliga klickytor och god färgkontrast enligt WCAG.",
            },
            {
              question: "Vilken prioritetsordning ger bäst grund vid styling?",
              answer:
                "Börja med tydlig layoutstruktur, konsekvent spacing, läsbar typografi och klara interaktiva tillstånd innan dekorativa detaljer och animationer läggs till.",
            },
            {
              question: "Hur anpassas layouter smidigt för surfplatta och mobil?",
              answer:
                "Använd flexibla grid-spår (som minmax och procent) kombinerat med riktade media- eller container-queries där kolumner naturligt behöver brytas och staplas.",
            },
          ],
        },
        {
          question: "Systematisk felsökning vid oväntade problem",
          answer:
            "Effektiv felsökning skiljer verifierade fakta från antaganden: formulera förväntat beteende, jämför med faktiskt utfall och isolera felet stegvis med enklare indata, loggning eller debugger.",
          followUps: [
            {
              question: "Hur spåras dataflödet vid en React-bugg?",
              answer:
                "Verifiera kedjan i ordning: kontrollera att eventet triggas, bekräfta att state får rätt nytt värde och granska sedan hur render-logiken använder värdet.",
            },
            {
              question: "Hur skiljer man på ett oklart krav och ett kodfel?",
              answer:
                "Oklara affärsregler eller förväntade resultat kräver att specifikationen förtydligas först, medan deterministiska kodfel löses genom att stega igenom data och mellanresultat.",
            },
            {
              question: "Varför ändra endast en variabel i taget vid felsökning?",
              answer:
                "Att testa en hypotes i taget håller orsak och verkan tydlig, undviker följdfel och leder snabbare fram till grundorsaken.",
            },
          ],
        },
        {
          question: "Så fungerar TypeScript och type narrowing",
          answer:
            "TypeScript fångar kontraktsfel mellan React-props, komponent-state och API-svar redan vid kompilering. Med type narrowing snävas union-typer och unknown-värden säkert in med typeof, in, instanceof eller diskriminerade unioner utan osäkra type assertions.",
          followUps: [
            {
              question: "Vad är skillnaden mellan unknown och any?",
              answer:
                "any stänger av typkontrollen helt och låter fel slinka igenom till körning. unknown kräver att värdet snävas in eller valideras innan egenskaper eller metoder används, vilket gör typen säker för opålitlig extern data.",
            },
            {
              question: "Varför föredra diskriminerade unioner framför flera booleans?",
              answer:
                "När tillstånd utesluter varandra - som loading, error och success - gör diskriminerade unioner omöjliga kombinationer omöjliga att uttrycka, medan separata booleans som isLoading och isError kan vara true samtidigt.",
            },
            {
              question: "Ersätter TypeScript validering vid körning (runtime)?",
              answer:
                "Nej. TypeScript-typer tas bort vid kompilering, så externa API-svar och användarinput måste fortfarande valideras vid körning (till exempel med Zod).",
            },
          ],
        },
        {
          question: "Webbläsarlagring: localStorage, sessionStorage och HttpOnly-cookies",
          answer:
            "localStorage finns kvar per origin efter omstart av webbläsaren, sessionStorage lever bara under aktuell fliksession och cookies skickas automatiskt med matchande HTTP-requests. För autentiseringstokens är HttpOnly Secure-cookies säkrare än localStorage eftersom JavaScript inte kan läsa dem vid en XSS-sårbarhet.",
          followUps: [
            {
              question: "Vilken data hör hemma i localStorage respektive cookies?",
              answer:
                "Okänsliga UI-inställningar som tema, språk eller filterutkast passar i localStorage eller sessionStorage. Sessions-ID:n och refresh tokens hör hemma i HttpOnly-, Secure- och SameSite-cookies.",
            },
            {
              question: "Varför är localStorage riskabelt för JWT-tokens?",
              answer:
                "Varje tredjepartsskript eller XSS-sårbarhet på sidan kan läsa localStorage direkt och stjäla tokenen, medan HttpOnly-cookies är otillgängliga för klientsidans JavaScript.",
            },
            {
              question: "Vilka praktiska begränsningar har Web Storage?",
              answer:
                "Web Storage är synkront, lagrar bara strängar (kräver JSON.stringify/parse) och har vanligtvis ett tak på cirka 5 MB per origin, så större datamängder hör hemma i IndexedDB eller på servern.",
            },
          ],
        },
        {
          question: "Tillgänglighet: ARIA, tangentbordsnavigering och fokushantering",
          answer:
            "Pålitlig tillgänglighet börjar med inbyggd semantisk HTML innan ARIA-attribut läggs till. Interaktiva komponenter som menyer, flikar och dialoger kräver full tangentbordsnavigering, tydliga fokusmarkeringar och korrekta ARIA-tillstånd som aria-expanded, aria-controls och aria-live.",
          followUps: [
            {
              question: "Vad är den första regeln för ARIA?",
              answer:
                "Använd inte ARIA om ett inbyggt HTML-element redan ger rätt semantik och tangentbordsbeteende - använd till exempel <button> i stället för <div role='button'>.",
            },
            {
              question: "Hur ska fokus bete sig när en dialog öppnas och stängs?",
              answer:
                "Flytta fokus in i dialogen vid öppning, fånga Tab-navigeringen inuti medan den är öppen, stäng på Escape och återställ fokus till knappen som öppnade dialogen.",
            },
            {
              question: "När används aria-live-regioner?",
              answer:
                "Använd aria-live='polite' för dynamiska statusuppdateringar som sker utan fokusförflyttning - till exempel formulärvalidering, toast-notiser eller antal sökträffar.",
            },
          ],
        },
      ],
    },
    afterLiveCodingQuestions: {
      title: "Kodkvalitet, testning och prestanda",
      intro:
        "Principer för produktionsmogen frontendkod: refaktorering, edge cases, React-prestanda, Core Web Vitals, tillgänglighet, teststrategi och hantering av race conditions.",
      questions: [
        {
          question: "Härda en fungerande implementation för produktion",
          answer:
            "Att ta en lösning från prototyp till produktionskvalitet börjar med automatiserade tester för huvudflödet, genomgång av edge cases samt tydligare namngivning, tillgänglighet och komponentgränser.",
          followUps: [
            {
              question: "Vilka förbättringar minskar risk snabbast?",
              answer:
                "Automatiserade tester på affärskritiska flöden och tydlig hantering av tomma, felaktiga och långsamma datatillstånd fångar de dyraste felen tidigast.",
            },
            {
              question: "Vilka ändringar bör undvikas vid tidig refaktorering?",
              answer:
                "Undvik tunga bibliotek eller avancerade globala state-lösningar när koden redan är tydlig och nuvarande skala inte motiverar extra komplexitet.",
            },
            {
              question: "Hur förbättras kodläsbarhet utan att ändra beteende?",
              answer:
                "Säkerställ att namn på state, funktioner och komponenter beskriver avsikten tydligt, och bryt ut tung eller nästlad villkors-JSX till beskrivande hjälpfunktioner eller delkomponenter.",
            },
          ],
        },
        {
          question: "Identifiera och hantera edge cases i frontend",
          answer:
            "Robusta komponenter hanterar tomma arrayer, mycket långa texter, dubbla värden, saknade fält, snabba upprepade klick, inmatning med extra mellanslag och kombinerade filter och sorteringar.",
          followUps: [
            {
              question: "Hur bör en listkomponent hantera tom data?",
              answer:
                "Visa ett tydligt tomtillstånd som förklarar varför inga objekt visas (till exempel tom katalog eller noll sökträffar) i stället för en blank yta eller ett kraschat gränssnitt.",
            },
            {
              question: "Hur bör edge cases prioriteras?",
              answer:
                "Prioritera fall som kan krascha renderingen eller bryta användarens förtroende först, följt av vanliga gränsfall som tom data, inga träffar och dubbletter.",
            },
            {
              question: "Hur hanteras ogiltig användarinput i formulär?",
              answer:
                "Validera nära inmatningsfältet, normalisera med exempelvis trim, visa kontextuella felmeddelanden och blockera inskickning tills kraven är uppfyllda.",
            },
          ],
        },
        {
          question: "Renderingsprestanda i React och stora datamängder",
          answer:
            "För små datamängder ger enkel och läsbar kod bäst resultat. När datamängden växer används riktade åtgärder som debounce på sökfält, paginering, memoization eller listvirtualisering där flaskhalsen faktiskt uppstår.",
          followUps: [
            {
              question: "När ger useMemo verklig nytta?",
              answer:
                "När en beräkning är mätbart tung och körs ofta med oförändrad indata, eller när en stabil objekt- eller arrayreferens krävs för memoiserade barnkomponenter.",
            },
            {
              question: "Hur avgörs om optimering behövs?",
              answer:
                "Mät före optimering med React DevTools Profiler och webbläsarens prestandaverktyg för att bekräfta konkret seghet, långsam input eller onödiga omrenderingar.",
            },
            {
              question: "Vilken enkel första åtgärd hjälper vid stora sökbara listor?",
              answer:
                "Debounce på snabb sökinput minskar antalet omfiltreringar per knapptryckning, och paginering begränsar hur många DOM-noder som renderas samtidigt.",
            },
          ],
        },
        {
          question: "Designa återanvändbara komponenter och custom hooks",
          answer:
            "Återanvändbara komponenter skiljer datahämtning och affärslogik från presentation, med props för konfiguration, callbacks för actions och children för flexibel layoutkomposition.",
          followUps: [
            {
              question: "Vilket antimönster gör återanvändbara komponenter svårunderhållna?",
              answer:
                "Att göra komponenter överdrivet generella med många booleska flaggor innan flera verkliga användningsfall faktiskt finns.",
            },
            {
              question: "Hur motverkas överdesign vid abstraktion?",
              answer:
                "Låt första versionen vara specifik för sitt behov och bryt ut en gemensam komponent, hook eller hjälpfunktion först när ett återkommande mönster syns på flera ställen.",
            },
            {
              question: "När är en custom hook rätt abstraktion?",
              answer:
                "När samma state- eller sidoeffektslogik - exempelvis localStorage-synk, datahämtning eller debounced search - ska delas mellan komponenter utan att låsa markupen.",
            },
          ],
        },
        {
          question: "Beteendedriven testning av React-komponenter",
          answer:
            "Effektiva frontendtester verifierar det användaren upplever: att element renderas, att klick och inmatning uppdaterar gränssnittet korrekt och att tom-, ladd- och fellägen visas tydligt.",
          followUps: [
            {
              question: "Hur kompletterar unit-tester och integrationstester varandra?",
              answer:
                "Snabba unit-tester passar ren logik och hjälpfunktioner, medan integrationstester med React Testing Library verifierar hela komponentflödet med verkliga interaktioner.",
            },
            {
              question: "Vad bör komponenttester undvika att testa?",
              answer:
                "Undvik att testa interna funktionsanrop, privat state-struktur eller exakta CSS-klasser som lätt går sönder vid harmlös refaktorering.",
            },
            {
              question: "Hur testas en tom lista på ett tillförlitligt sätt?",
              answer:
                "Rendera komponenten med en tom array eller simulera en sökning utan träffar och verifiera att det tillgängliga tomtillståndsmeddelandet syns.",
            },
          ],
        },
        {
          question: "Prioritera teknisk skuld och vidareutveckling",
          answer:
            "Vid fortsatt iteration ger automatiserade integrationstester, robustare fel- och laddningslägen, tangentbordstillgänglighet och responsiv finslipning störst kvalitetshöjning.",
          followUps: [
            {
              question: "Vilken prioriteringsordning ger stabilast leverans?",
              answer:
                "Åtgärda först fel som kan hindra användaren eller ge tysta krascher, säkra därefter läsbarhet och tillgänglighet och lägg visuell polish sist.",
            },
            {
              question: "Hur bör ofärdigt arbete och medvetna avgränsningar dokumenteras?",
              answer:
                "Sammanfatta vad som är verifierat och fungerar, vilka avgränsningar som gjorts och vilka nästa steg som återstår så att arbetet enkelt kan tas vidare.",
            },
            {
              question: "Vad hör hemma i README jämfört med kodkommentarer?",
              answer:
                "Arkitekturbeslut, körinstruktioner och kända begränsningar hör hemma i README, medan korta kodkommentarer förklarar svåra invarianter, edge cases eller API-antaganden.",
            },
          ],
        },
        {
          question: "Modellera asynkrona loading-, tom- och error-tillstånd",
          answer:
            "Asynkrona vyer bör tydligt hantera lägena laddar, fel, tom data och lyckat resultat så att användaren alltid får begriplig återkoppling och aldrig möts av en oklar blank skärm.",
          followUps: [
            {
              question: "Hur bör asynkront state struktureras?",
              answer:
                "En statusunion ('idle' | 'loading' | 'error' | 'success') - eller en diskriminerad union med data/fel per läge - undviker motstridiga kombinationer av separata booleans.",
            },
            {
              question: "Varför ska tom data skiljas från fel?",
              answer:
                "En tom resultatlista betyder att anropet lyckades men inte gav träffar. Ett tydligt tomtillstånd som 'Inga resultat' kommunicerar detta korrekt utan falskt fellarm.",
            },
            {
              question: "Hur undviks blinkande gränssnitt vid laddning?",
              answer:
                "Behåll gärna befintlig data under bakgrundsuppdatering, undvik spinners vid mycket snabba svar och använd skeletons som reserverar layoutens storlek.",
            },
          ],
        },
        {
          question: "Praktisk tillgänglighetsgranskning av gränssnitt",
          answer:
            "Tillgängliga komponenter bygger på semantisk HTML: kopplade labels för inputs, riktiga button- och a-element, logisk rubriknivå och tydliga fokusmarkeringar för tangentbordsanvändare.",
          followUps: [
            {
              question: "Vad är den snabbaste manuella tillgänglighetskontrollen?",
              answer:
                "Navigera hela komponenten med enbart Tab, Shift+Tab, Enter, Space och Escape för att verifiera att alla kontroller kan nås, syns i fokus och aktiveras.",
            },
            {
              question: "Vilka små ändringar ger störst tillgänglighetslyft?",
              answer:
                "Att koppla korrekta labels till varje input, byta klickbara div-element mot button och skriva beskrivande knapptexter.",
            },
            {
              question: "Vilka tillgänglighetskrav gäller för modaler?",
              answer:
                "Använd role='dialog' (eller native <dialog>), aria-modal='true', kopplad rubrik via aria-labelledby, fokusfälla, stängning med Escape och fokusåterställning vid stängning.",
            },
          ],
        },
        {
          question: "Arbetsflöde för grundorsaksfelsökning",
          answer:
            "Tillförlitlig felsökning börjar med att återskapa buggen konsekvent, följer datan genom event handler, state, props och rendering, verifierar hypoteser med loggar eller breakpoints och löser grundorsaken i stället för symtomet.",
          followUps: [
            {
              question: "Hur isoleras en UI-bugg lager för lager?",
              answer:
                "Bekräfta att eventet triggas, kontrollera att state får rätt värde och granska sedan om renderingen tolkar state korrekt - så utesluts ett lager i taget.",
            },
            {
              question: "Hur undviks gissningsbaserad felsökning?",
              answer:
                "Formulera en tydlig hypotes, verifiera den med en riktad logg eller breakpoint och ändra bara en sak i taget innan en fix appliceras.",
            },
            {
              question: "Vad bör göras efter att en bugg har åtgärdats?",
              answer:
                "Testa det ursprungliga felet och närliggande gränsfall på nytt samt lägg till ett regressionstest så att samma bugg inte återkommer.",
            },
          ],
        },
        {
          question: "Värdera arkitekturavvägningar och enkelhet",
          answer:
            "Att anpassa komplexiteten efter faktiska krav motverkar överdesign. En rak och tydlig grundlösning är lätt att underhålla och ger rena sömmar för att lägga till hooks, delkomponenter eller cachning när behoven växer.",
          followUps: [
            {
              question: "När är mer avancerad arkitektur motiverad?",
              answer:
                "När verkliga krav påkallar det - till exempel delat state över många vyer, stora datamängder som kräver paginering eller virtualisering, eller komplexa fel- och cachningsbehov.",
            },
            {
              question: "Hur bör tekniska avvägningar dokumenteras?",
              answer:
                "Beskriv valt tillvägagångssätt, vilka begränsningar som styrde valet, vad som medvetet lämnades utanför och hur lösningen kan byggas ut när kraven växer.",
            },
            {
              question: "Varför stärker enkelhet långsiktig underhållbarhet?",
              answer:
                "Enklare kod har färre rörliga delar som kan gå sönder, går snabbare för nya teammedlemmar att sätta sig in i och är lättare att testa och refaktorera.",
            },
          ],
        },
        {
          question: "Core Web Vitals och renderingsprestanda",
          answer:
            "Verklig användarprestanda mäts med Core Web Vitals: LCP (hur snabbt huvudinnehållet laddar), INP (hur responsivt gränssnittet är vid interaktion) och CLS (visuell stabilitet utan layoutskiften). I React bör prestanda profileras före optimering, och memoization, code splitting eller virtualisering införas där mätningar visar faktiska flaskhalsar.",
          followUps: [
            {
              question: "Vilka avvägningar finns med React.memo, useMemo och useCallback?",
              answer:
                "De tillför minneskostnad, prop-jämförelser och extra komplexitet. Att kapsla in enkla komponenter eller snabba beräkningar försämrar ofta läsbarheten utan mätbar vinst; använd dem när de förhindrar dyra omrenderingar eller stabiliserar referenser till memoiserade barn.",
            },
            {
              question: "Hur förbättras ett svagt INP-värde?",
              answer:
                "Bryt upp tunga uppgifter på huvudtråden, undvik tung synkron logik i klick- och input-handlers, skjut upp mindre brådskande uppdateringar med useTransition och minska onödiga omrenderingar.",
            },
            {
              question: "Vad orsakar ofta CLS och hur åtgärdas det?",
              answer:
                "Bilder utan angiven bredd och höjd, sent laddade webbtypsnitt och banners som skjuts in ovanför innehållet. Reservera utrymme med width/height eller CSS aspect-ratio och använd font-display: swap.",
            },
          ],
        },
        {
          question: "Teststrategi: Unit, integration och E2E",
          answer:
            "En balanserad teststrategi kombinerar snabba unit-tester för ren logik, integrationstester (t.ex. React Testing Library med mockade nätverksgränser) för komponentflöden och ett fokuserat urval E2E-tester (t.ex. Playwright) för affärskritiska resor som inloggning och checkout.",
          followUps: [
            {
              question: "Vilket testlager ger högst värde per investerad tid?",
              answer:
                "Integrationstester ger ofta bäst balans mellan förtroende och snabbhet i frontend-appar eftersom de verifierar samspelet mellan komponenter, state och API-kontrakt utan samma overhead som fulla E2E-sviter.",
            },
            {
              question: "Vad bör mockas och vad bör förbli riktigt i tester?",
              answer:
                "Mocka nätverksgränser (t.ex. med MSW) och icke-deterministiska beroenden som klocka eller slump, men undvik att mocka barnkomponenter eller interna hooks så att testerna tål refaktorering.",
            },
            {
              question: "Hur undviks ostadiga (flaky) E2E-tester?",
              answer:
                "Hitta element via tillgängliga roller eller labels i stället för sköra CSS-selektorer, förlita dig på inbyggd auto-waiting i stället för fasta sleep-pauser och isolera testdata per körning.",
            },
          ],
        },
        {
          question: "Hantera race conditions och avbryta anrop i React",
          answer:
            "När snabb användarinput triggar flera överlappande API-anrop kan ett äldre, långsammare svar skriva över ett nyare. Genom att avbryta föråldrade anrop med AbortController i useEffects cleanup-funktion - eller använda TanStack Query - förhindras inkonsekventa tillståndsuppdateringar.",
          followUps: [
            {
              question: "Hur hjälper React StrictMode till att fånga saknad cleanup?",
              answer:
                "I utvecklingsläge monterar, avmonterar och återmonterar StrictMode komponenter för att direkt synliggöra saknad städning - som oavbrutna anrop, dubbla event listeners eller läckande timers.",
            },
            {
              question: "Hur hanteras race conditions om API-klienten saknar stöd för AbortController?",
              answer:
                "Använd en lokal boolean-flagga (let ignore = false) i useEffect, sätt ignore = true i cleanup-funktionen och hoppa över setState om ignore är true när löftet löses.",
            },
            {
              question: "Varför använda TanStack Query eller SWR i större appar?",
              answer:
                "De hanterar deduplicering, stale-while-revalidate-cachning, omförsök, paginering och skydd mot race conditions direkt ur lådan, vilket eliminerar felbenägen useEffect-boilerplate.",
            },
          ],
        },
      ],
    },
    portfolioBackgroundQuestions: {
      title: "Ingenjörsgrunder och arbetssätt",
      intro:
        "En praktisk översikt över tekniska grundkompetenser, arbetsflöden och UX-principer. Använd sidans struktur för att samla din egen bakgrund, lägga in egna projektanteckningar och filtrera efter de områden som dina projekt täcker.",
      questions: [
        {
          question: "Strukturera en tydlig teknisk profil",
          answer:
            "En klar teknisk profil sammanfattar tre delar: nuvarande specialisering (t.ex. modern frontend med React), den analytiska eller kreativa grund som formar problemlösningen samt vilka typer av applikationer och system som byggts.",
        },
        {
          question: "Kärnan i modern webbutveckling",
          answer:
            "Webbutveckling förenar logisk tillståndsarkitektur, modulär komponentdesign och användarcentrerad interaktion - att omsätta idéer till responsiva digitala produkter som fungerar i verkligheten.",
        },
        {
          question: "Hantverksskicklighet från idé till produktion",
          answer:
            "Gott ingenjörshantverk handlar om att ta en problemställning från skiss till robust, underhållbar produktionskod genom att lösa verkliga användarbehov, skriva läsbar kod och ständigt bredda sin verktygslåda.",
        },
        {
          question: "Kartlägga en frontend-teknikstack efter djup",
          answer:
            "En tydlig tekniköversikt skiljer på daglig kärnkompetens (HTML, CSS, JavaScript, React, routing och Git) och fördjupningsområden med praktisk projekterfarenhet (TypeScript, REST API:er, Node.js och automatiserad testning).",
        },
        {
          question: "Effektiva arbetssätt i projekt och utvecklingsteam",
          answer:
            "Strukturerad teamleverans bygger på att bryta ned komplexa mål i mindre verifierbara uppgifter, skriva självdokumenterande kod, delta aktivt i kodgranskningar och kommunicera hinder tidigt.",
        },
        {
          question: "Vad som kännetecknar en riktigt bra webbupplevelse",
          answer:
            "En modern webbupplevelse är snabb, inkluderande och lättbegriplig - grundad i semantisk HTML, tillgänglighet enligt WCAG, hög renderingsprestanda, intuitiv navigering och responsiv layout på alla skärmar.",
        },
        {
          question: "Kännetecken för en stark ingenjörsmiljö",
          answer:
            "Välfungerande utvecklingsteam kombinerar höga krav på kodkvalitet och användarupplevelse med konstruktivt mentorskap, tydliga arbetssätt och utrymme för både leverans och kontinuerligt lärande.",
        },
        {
          question: "Viktiga fördjupningsområden inom modern frontend",
          answer:
            "Områden med hög teknisk hävstång omfattar strikt TypeScript för säkra kontrakt, djupare state management, automatiserad integration- och E2E-testning samt helhetsförståelse för backend-integration.",
        },
      ],
    },
    portfolioProjectQuestions: {
      title: "Projektarkitektur och fallstudier",
      intro:
        "Arkitekturgenomgångar som visar hur fullstack-API:er, webbplatser, flersidiga React-appar och teamkodbaser är uppbyggda. Du kan använda upplägget som mall för dina egna projekt och filtrera utifrån vad projektet innehåller (t.ex. React, State, API eller Backend).",
      questions: [
        {
          question: "Fullstack-fallstudie: Order- och resurs-API",
          answer:
            "Ett order- och resurs-API i REST modellerar menyobjekt, kundvagnar, ordrar och statusflöden. Arkitekturen tränar CRUD-endpoints, datamodellering, autentiseringsmiddleware och skyddade rutter.",
          followUps: [
            {
              question: "Varför är ett orderflöde en lärorik backend-arkitektur?",
              answer:
                "Det kopplar samman flera domänentiteter med tydliga regler: ruttstruktur, indatavalidering, statusövergångar och förutsägbara HTTP-svar som frontend enkelt kan konsumera.",
            },
            {
              question: "Var måste säkerhetskontroller för endpoints alltid ligga?",
              answer:
                "Säkerheten måste alltid upprätthållas på backend. Frontend styr visningen i gränssnittet, men servern måste självständigt verifiera token och behörighet för varje anrop.",
            },
            {
              question: "Hur stärker backend-förståelse arbetet i frontend?",
              answer:
                "Insikt i servergränsen gör det tydligt vad ett bra API-kontrakt kräver: semantiska HTTP-statuskoder, konsekventa JSON-format och felmeddelanden som går att visa begripligt för användaren.",
            },
          ],
        },
        {
          question: "Arkitektur för kund- och företagswebbplatser",
          answer:
            "En produktionswebbplats byggd med React, Vite och Framer Motion fokuserar på responsiv layout, tydlig informationshierarki, fungerande kontaktflöden, SEO-grunder, WCAG-tillgänglighet och driftsättning under egen domän.",
          followUps: [
            {
              question: "Vad styr prioriteringarna på en verksamhetswebbplats?",
              answer:
                "Besökaren måste direkt förstå erbjudandet och hitta kontaktvägar utan friktion - vilket gör tydlig struktur, läsbar typografi, snabb laddning och klara uppmaningar viktigast.",
            },
            {
              question: "Hur skiljer sig en produktionswebbplats från enklare övningsuppgifter?",
              answer:
                "Den kräver helhetsansvar i produktion: första intryck, mobilvy, felhantering i formulär, prestandabudget, sökmotorindexering och långsiktig underhållbarhet.",
            },
            {
              question: "Vilka tekniska områden är centrala vid driftsättning?",
              answer:
                "Modulär komponentstruktur, responsiv CSS, kontrollerade animationer med stöd för minskad rörelse, SEO-metadata, tillgänglighet och automatiserad deployment.",
            },
          ],
        },
        {
          question: "Flersidig React-app: Routing, API:er och State",
          answer:
            "En flersidig React-applikation förenar modulär komponentarkitektur, klientsides-routing, externa REST API-anrop och samordnat state över flera vyer runt dynamisk data.",
          followUps: [
            {
              question: "Vilka mönster tränas i API-drivna jämfört med routade appar?",
              answer:
                "API-drivna vyer fokuserar på asynkrona livscykler, laddningsindikatorer och felhantering, medan routade appar tränar URL-parametrar, skyddade vyer och beständigt state via exempelvis localStorage.",
            },
            {
              question: "Vilka arkitekturproblem löser klientsides-routing?",
              answer:
                "Routing knyter vyer till delbara URL:er och håller övergångar mellan listvy, detaljsida och flerstegsflöden begripliga och konsekventa.",
            },
            {
              question: "Hur håller komponentuppdelning en större app hanterbar?",
              answer:
                "Genom att dela upp gränssnittet i fokuserade byggstenar - kort, listor, detaljvyer och återanvändbara kontroller - förblir varje modul lättläst, testbar och enkel att ändra.",
            },
          ],
        },
        {
          question: "Utforma en tydlig teknisk portfolio-webbplats",
          answer:
            "En genomarbetad portfolio presenterar projekt, teknikval och kontaktvägar lättskannat, med fokus på responsiv design, tillgänglighet, SEO-grunder och snabba laddtider.",
          followUps: [
            {
              question: "Vilka tekniska grunder bör en portfolio spegla?",
              answer:
                "Stabil HTML/CSS-grund, strukturerad React-komposition, goda prestandavanor och konkret teknisk beskrivning av varje projekt.",
            },
            {
              question: "Hur förbättras en portfolio genom kontinuerlig iteration?",
              answer:
                "Genom att löpande förfina struktur, texter, mobilvy och fallstudier så att problem, teknikstack och resultat framgår omedelbart.",
            },
            {
              question: "Hur skrivs konkreta och informativa projektbeskrivningar?",
              answer:
                "Fokusera på fakta: vilket problem som löstes, vilka tekniska val och avvägningar som gjordes, vilken stack som användes och vilket resultat lösningen gav.",
            },
          ],
        },
        {
          question: "Prototyper, egna verktyg och arbetsflödesautomation",
          answer:
            "Små egenbyggda verktyg - som realtidsöversättare för chatt eller stream-hjälpmedel - ger praktisk träning i API-integration, JSON-flöden, polling, textbearbetning och automation.",
          followUps: [
            {
              question: "Varför påskyndar egna verktygsprojekt teknisk inlärning?",
              answer:
                "Att lösa ett faktiskt problem tvingar fram helhetstänk kring dataflöde, felhantering, användbarhet och hur väl lösningen fungerar i praktiken.",
            },
            {
              question: "Vilka ingenjörsfärdigheter övas genom prototyper?",
              answer:
                "API-integration, snabb prototypning, automation och förmågan att bryta ned en öppen idé i mindre fungerande delsteg.",
            },
            {
              question: "Hur avgränsas ett prototypverktyg på ett bra sätt?",
              answer:
                "Utgå från en konkret återkommande friktionspunkt med snabb återkoppling så att nytta och stabilitet kan utvärderas direkt i verklig användning.",
            },
          ],
        },
        {
          question: "Samarbete och kodägarskap i grupprojekt",
          answer:
            "Effektiva bidrag i teamprojekt kombinerar tekniskt genomförande med tydlig samordning: bryta ned krav, implementera och testa flöden, finslipa UI och kommunicera tidigt när förutsättningar ändras.",
          followUps: [
            {
              question: "Hur löser team otydliga krav effektivt?",
              answer:
                "Identifiera exakt vad som är oklart och föreslå konkreta nästa steg - till exempel att enas om datakontrakt eller dela upp en större funktion i mindre delmål.",
            },
            {
              question: "Hur hanteras ändringar som påverkar gemensam kod?",
              answer:
                "Samordna i förväg innan brytande ändringar görs i gemensam struktur, routes, API-format eller delade UI-komponenter.",
            },
            {
              question: "Vilka ingenjörsvanor stärker samarbetet i ett team?",
              answer:
                "Strukturerad problemlösning, tydliga pull requests, läsbar kod och ett pragmatiskt fokus på att göra hela systemet begripligt för gruppen.",
            },
          ],
        },
        {
          question: "Vidareutveckla och kvalitetssäkra befintliga projekt",
          answer:
            "Att mogna en kodbas över tid handlar om starkare testtäckning, högre tillgänglighet, tydligare modulstruktur och bättre prestanda - samt att vid behov införa TypeScript, Next.js, Docker och WebSockets.",
          followUps: [
            {
              question: "Vilka förbättringar ger störst grundläggande värde först?",
              answer:
                "Automatiserad testning och tillgänglighet kommer först eftersom de höjer driftsäkerhet och inkludering; därefter ger modulär struktur och prestandajustering bäst effekt.",
            },
            {
              question: "Varför införa TypeScript när en kodbas växer?",
              answer:
                "Statisk typkontroll fångar fel tidigt och gör större kodbaser betydligt säkrare att refaktorera när props, API-svar och state-modeller växer.",
            },
            {
              question: "Vad innebär stark backend-integration i praktiken?",
              answer:
                "Att behärska hela kedjan mellan klient och server: request-struktur, validering, säker autentisering, tydlig felhantering och responsiv presentation i gränssnittet.",
            },
          ],
        },
      ],
    },
    githubRepoQuestions: {
      title: "Referensarkitekturer för projekt",
      intro:
        "Referensarketyper som visar hur fullstack-API:er, datadashboards, e-handelsappar och rena JavaScript-motorer är uppbyggda. Du kan lägga in dina egna projekt direkt här för att enkelt hålla struktur över dina projekt och filtrera utifrån vilka tekniker de innehåller.",
      projects: [
        {
          id: "fullstack-api",
          interviewAngle:
            "Centralt arkitekturfokus: indatavalidering på servern, JWT-skyddad middleware för rutter, tydliga datamodeller och konsekventa HTTP-statuskoder mot frontend.",
        },
        {
          id: "react-dashboard",
          interviewAngle:
            "Centralt arkitekturfokus: asynkron datahämtning, laddnings-skeletons, robust felhantering och modulära komponenter drivna av externa REST-svar.",
        },
        {
          id: "store-routing",
          interviewAngle:
            "Centralt arkitekturfokus: klientsides-routing och URL-parametrar med React Router i kombination med custom hooks som kapslar in synkning mot localStorage.",
        },
        {
          id: "serverless-board",
          interviewAngle:
            "Centralt arkitekturfokus: händelsestyrd routning via API Gateway, tillståndslösa Lambda-funktioner som körs vid behov och hanterad NoSQL-lagring i DynamoDB.",
        },
        {
          id: "vanilla-engine",
          interviewAngle:
            "Centralt arkitekturfokus: ramverksfri JavaScript-grund med DOM-händelser, event loop-timing, ren tillståndslogik och tydlig separation mellan logik och rendering.",
        },
      ],
      questions: [
        {
          question: "Vilken projektarkitektur visar fullstack- och backendgrunder tydligast?",
          answer:
            "Ett REST API kopplat till beständig datalagring - exempelvis Node.js och Express med CRUD-rutter, JWT-autentisering, MongoDB- eller SQL-modeller och Swagger/OpenAPI-dokumentation - eller en serverless-lösning med AWS Lambda och DynamoDB.",
        },
        {
          question: "Vilka mönster kännetecknar ett starkt frontendprojekt mot externa API:er?",
          answer:
            "Strukturerad asynkron datahämtning, separata lägen för laddning, fel och tom data, sökfiltrering eller paginering, avbrytbara anrop och responsiv presentation av extern data.",
        },
        {
          question: "Hur tränar flersidiga appar routing och beständigt state?",
          answer:
            "Sammanhängande vyer som produktlista, detaljsida, varukorg och kassa tränar dynamiska rutter, URL-parametrar, delat tillstånd över vyer samt synkning med localStorage eller backend.",
        },
        {
          question: "Vilka ingenjörskvaliteter utmärker en produktionswebbplats?",
          answer:
            "Snabb laddtid, tydlig informationshierarki, responsiv layout, validerade kontaktflöden, WCAG-tillgänglighet, SEO-metadata och stabil driftsättning med egen domän.",
        },
        {
          question: "Varför är grundläggande projekt i ren JavaScript och HTML/CSS värdefulla?",
          answer:
            "Ramverksfria projekt bygger och befäster plattformsgrunderna: DOM-händelser, tillståndsmaskiner, semantisk HTML och responsiv CSS utan stöd av ramverksabstraktioner.",
        },
        {
          question: "Hur skiljer sig arkitekturfokus mellan frontend- och fullstack-system?",
          answer:
            "Frontendfokuserade system betonar komponentarkitektur, state-modellering, tillgänglighet och webbläsarprestanda, medan fullstack-system lägger lika stor vikt vid API-kontrakt, autentisering, datamodeller och databaslagring.",
        },
      ],
    },
  },
  fullstackQuestions: {
    fullstackBeforeQuestions: {
      title: "Fullstack- och API-grunder",
      intro:
        "Grundläggande fullstackarkitektur: ansvarsfördelning mellan klient och server, REST API-design, validering, autentisering, SQL vs NoSQL, indexering, paginering och cachning.",
      questions: [
        {
          question: "Ansvarsfördelning mellan frontend och backend",
          answer:
            "Tydlig fullstackarkitektur delar upp ansvaret klart: frontend ansvarar för en smidig användarupplevelse och välformade anrop, medan backend ansvarar för affärsregler, validering, datasäkerhet och semantiska HTTP-svar.",
        },
        {
          question: "Principer för REST API-design",
          answer:
            "REST-design utgår från systemets kärnresurser - som users, products och orders - och mappar dem till förutsägbara endpoints, standardiserade HTTP-metoder (GET, POST, PUT, PATCH, DELETE) och konsekventa JSON-kontrakt.",
        },
        {
          question: "Varför validering krävs i både frontend och backend",
          answer:
            "Validering i frontend ger snabb återkoppling och bättre UX, medan validering i backend utgör den bindande säkerhetsgränsen eftersom klientkontroller alltid kan kringgås.",
        },
        {
          question: "Så samspelar autentisering och auktorisering mellan klient och server",
          answer:
            "Frontend håller koll på inloggningstillstånd och skickar med autentiseringsuppgifter eller cookies, medan backend kryptografiskt verifierar identitet och kontrollerar behörighet innan en åtgärd utförs.",
        },
        {
          question: "SQL jämfört med NoSQL och hur databasindexering fungerar",
          answer:
            "Relationella SQL-databaser (som PostgreSQL) passar data med tydliga relationer, joins och krav på ACID-transaktioner, medan NoSQL (som MongoDB eller DynamoDB) passar flexibla dokumentstrukturer eller snabb nyckel-värde-åtkomst. Databasindex snabbar upp läsfrågor genom att undvika fulla tabellskanningar till priset av mer diskutrymme och något långsammare skrivningar.",
          followUps: [
            {
              question: "Varför spelar kolumnordningen roll i ett sammansatt index?",
              answer:
                "Ett B-träd-index på (user_id, created_at) kan snabba upp frågor som filtrerar på enbart user_id eller båda kolumnerna, men inte frågor som filtrerar enbart på created_at.",
            },
            {
              question: "Varför bör inte varje kolumn i en tabell indexeras?",
              answer:
                "Varje INSERT, UPDATE och DELETE måste även uppdatera alla berörda index, vilket ökar skrivlatens, låsningar och lagringsbehov.",
            },
            {
              question: "Hur verifieras om en databasfråga använder ett index?",
              answer:
                "Kör EXPLAIN ANALYZE i SQL (eller explain() i MongoDB) för att granska frågeplanen och jämföra index scan mot sequential scan.",
            },
          ],
        },
        {
          question: "REST-paginering (offset vs cursor) och felkontrakt",
          answer:
            "Offset-paginering (page/limit) är enkel och stödjer hopp direkt till en viss sida, men blir långsam vid höga offsets och kan ge dubbletter eller hoppa över rader vid samtidiga skrivningar. Cursor-paginering använder en stabil markör (t.ex. ID eller tidsstämpel) för jämn prestanda. Kombinera endpoints med ett enhetligt felkontrakt i JSON så att klienten hanterar fel konsekvent.",
          followUps: [
            {
              question: "När är offset-paginering fortfarande lämpligt?",
              answer:
                "För mindre, relativt statiska admintabeller eller sökresultat där användaren behöver numrerade sidlänkar och totalt sidantal.",
            },
            {
              question: "Varför ska råa stack traces aldrig skickas i API-felsvar?",
              answer:
                "Stack traces läcker interna filsökvägar, biblioteksversioner och databasdetaljer till angripare. Logga detaljerna på servern med ett request-ID och returnera ett säkert, strukturerat felmeddelande till klienten.",
            },
            {
              question: "När används HTTP 400 respektive HTTP 422?",
              answer:
                "HTTP 400 Bad Request passar trasig syntax eller ogiltig JSON, medan HTTP 422 Unprocessable Entity passar syntaktiskt giltig data som bryter mot domän- eller fältvalidering.",
            },
          ],
        },
        {
          question: "Cachningsstrategier och cache-invalidering",
          answer:
            "Cachning minskar databasbelastning och svarstid i flera lager: webbläsar- och CDN-cache via HTTP-headers (Cache-Control, ETag) samt server-side-cache i Redis med cache-aside-mönstret. Den centrala avvägningen är färskhet mot prestanda, styrd av TTL och tydlig invalidering vid skrivningar.",
          followUps: [
            {
              question: "Hur fungerar cache-aside-mönstret med Redis?",
              answer:
                "API:t kontrollerar Redis först; vid cache hit returneras svaret direkt. Vid cache miss hämtas datan från databasen, sparas i Redis med en TTL och returneras till klienten.",
            },
            {
              question: "Hur sparar ETag-headers bandbredd?",
              answer:
                "Servern skickar med en ETag-hash i svaret. Vid nästa anrop skickar klienten If-None-Match; om resursen är oförändrad svarar servern med 304 Not Modified och tom body.",
            },
            {
              question: "Vad är en cache stampede och hur motverkas den?",
              answer:
                "En cache stampede uppstår när en populär cache-nyckel löper ut och många samtidiga anrop träffar databasen samtidigt. Den motverkas med låsning/request coalescing, slumpad TTL-jitter eller stale-while-revalidate.",
            },
          ],
        },
      ],
    },
    fullstackAfterQuestions: {
      title: "Säkerhet, driftsäkerhet och produktion",
      intro:
        "Produktionsprinciper för fullstack och backend: webbsäkerhet, HTTP-statuskoder, klientnära felhantering, end-to-end-testning, rate limiting, idempotens och observerbarhet.",
      questions: [
        {
          question: "Grundläggande säkerhetshärdning i fullstackapplikationer",
          answer:
            "Säker produktionsdrift kräver att backend validerar all indata, skyddar endpoints med autentiserade sessioner eller JWT i HttpOnly-cookies, undviker känsliga fält i API-svar och hanterar hemligheter uteslutande via miljövariabler eller secret managers.",
        },
        {
          question: "Vanliga HTTP-statuskoder i REST API:er",
          answer:
            "Använd 200 OK för lyckade läsningar/uppdateringar, 201 Created när en resurs skapas, 400 Bad Request för felaktig indata, 401 Unauthorized när autentisering saknas eller är ogiltig, 403 Forbidden när behörighet saknas, 404 Not Found när resursen inte finns och 500 Internal Server Error vid oväntade serverfel.",
        },
        {
          question: "Hantera API-fel från backend tydligt i frontend",
          answer:
            "Separera loading, error och success i tydliga klienttillstånd. När backend returnerar strukturerade fältspecifika valideringsfel mappas varje meddelande direkt intill motsvarande inputfält.",
        },
        {
          question: "End-to-end-testning över API och frontend",
          answer:
            "Kombinera API-tester som verifierar lyckade anrop och förväntade felkoder med integrationstester i frontend som säkerställer att laddningslägen, felmeddelanden, tomma listor och formulärflöden visas korrekt.",
        },
        {
          question: "Förhindra XSS, CSRF och SQL-injektion",
          answer:
            "Varje vanlig webbsårbarhet angriper ett eget lager: stoppa SQL-injektion med parametriserade frågor eller ORM, stoppa XSS genom att escapa opålitlig utdata (undvik rå HTML) och använda Content Security Policy, samt stoppa CSRF med SameSite-cookies och CSRF-tokens på tillståndsändrande endpoints.",
          followUps: [
            {
              question: "Skyddar React helt mot XSS?",
              answer:
                "React escapar textnoder som standard vilket stoppar de flesta XSS-attacker, men sårbarheter kan ändå uppstå via dangerouslySetInnerHTML, osanitiserade javascript:-URL:er i href eller osäkra tredjepartsskript.",
            },
            {
              question: "Hur hjälper SameSite=Lax mot CSRF?",
              answer:
                "Det hindrar webbläsaren från att skicka med sessionscookies vid cross-site POST-requests från externa domäner, samtidigt som vanliga toppnivå-GET-navigeringar fortsätter fungera.",
            },
            {
              question: "Vad är skillnaden mellan autentisering och auktorisering?",
              answer:
                "Autentisering verifierar vem användaren är (401 Unauthorized vid saknad eller ogiltig identitet), medan auktorisering kontrollerar om den inloggade användaren har behörighet till en viss resurs (403 Forbidden).",
            },
          ],
        },
        {
          question: "Rate limiting och idempotenta API:er",
          answer:
            "Rate limiting skyddar backend-endpoints mot missbruk och trafiktoppar genom att begränsa antal requests per IP, användare eller API-nyckel och svara med HTTP 429 Too Many Requests. Idempotens säkerställer att omförsök av samma skrivning (t.ex. order eller betalning) ger samma resultat utan dubbla sidoeffekter.",
          followUps: [
            {
              question: "Vilka HTTP-metoder ska vara idempotenta enligt standarden?",
              answer:
                "GET, PUT och DELETE förväntas vara idempotenta, medan POST inte är det - därför behöver POST-endpoints för betalningar eller ordrar en Idempotency-Key som sparas på servern.",
            },
            {
              question: "Vilka svarsheaders hjälper klienter hantera rate limiting?",
              answer:
                "Returnera HTTP 429 tillsammans med Retry-After (och gärna RateLimit-Remaining / RateLimit-Reset) så att klienter kan vänta kontrollerat i stället för att överbelasta API:t.",
            },
            {
              question: "Var bör räknare för rate limiting lagras i en skalad backend?",
              answer:
                "I ett delat snabblager som Redis (med atomiska ökningar eller token bucket/sliding window) så att gränserna gäller konsekvent över alla serverinstanser.",
            },
          ],
        },
        {
          question: "Loggning, övervakning och felsökning i produktion",
          answer:
            "Observerbarhet i produktion bygger på strukturerade JSON-loggar med korrelations-/request-ID, felspårning (t.ex. Sentry) samt mätvärden för svarstid och felfrekvens så att incidenter snabbt kan spåras över systemet. Loggar bör innehålla endpoint, statuskod och tidsåtgång men aldrig lösenord, tokens eller känslig persondata.",
          followUps: [
            {
              question: "Varför föredra strukturerade JSON-loggar framför vanlig console.log?",
              answer:
                "Strukturerade loggar kan indexeras, filtreras och larmas på via fält som statusCode, userId eller requestId i loggverktyg, vilket gör incidentfelsökning betydligt snabbare.",
            },
            {
              question: "Hur fungerar ett korrelations-ID (request ID)?",
              answer:
                "Ett unikt ID som skapas vid första anropet i API-gatewayn eller servern och skickas vidare till underliggande tjänster och felsvar, så att en enskild request kan följas från början till slut.",
            },
            {
              question: "Vilka API-mätvärden bör bevakas först?",
              answer:
                "De fyra gyllene signalerna: anropsfrekvens, felfrekvens (särskilt 5xx), svarstidspercentiler (p95/p99 i stället för bara medelvärde) och resursbelastning (CPU, minne och databasanslutningar).",
            },
          ],
        },
      ],
    },
    fullstackProjectQuestions: {
      title: "Fullstack-arkitekturmönster",
      intro:
        "Hur användargränssnitt, API-gateways, backendtjänster och beständiga databaser kopplas ihop i kompletta fullstackarkitekturer.",
      questions: [
        {
          question: "Så fungerar en serverless molnarkitektur",
          answer:
            "Ett serverless-mönster kombinerar en frontendklient (t.ex. React) med hanterade molntjänster som AWS API Gateway, Lambda och DynamoDB. HTTP-anrop dirigeras via API Gateway, kör tillståndslösa funktioner vid behov utan traditionell webbserver och lagrar data i en hanterad NoSQL-databas.",
        },
        {
          question: "Arkitektur för ett order- och varukorgs-API",
          answer:
            "Ett order-API samordnar menyer, varukorgar och utcheckning genom tydliga REST-endpoints, genomtänkta databasmodeller, strikt validering och förutsägbara HTTP-statuskoder genom hela köpflödet.",
        },
        {
          question: "CRUD-API med JWT-autentisering och MongoDB",
          answer:
            "Ett resurs-API byggt mot MongoDB visar centrala fullstack-byggstenar: RESTful CRUD-rutter, JWT-verifiering i middleware, behörighetskontroller på skyddade endpoints och strukturerad datamodellering bortom UI-lagret.",
        },
        {
          question: "Hela dataflödet från UI till databas",
          answer:
            "Helhetsförståelse inom fullstack innebär att kunna följa användarens åtgärder hela vägen från UI-komponenter via HTTP-anrop, servervalidering och databaslagring - och tillbaka till tydliga loading-, error- och success-lägen i webbläsaren.",
        },
      ],
    },
  },
};
