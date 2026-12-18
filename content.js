// ROIVO Business Survival – muokattavat tekstit
// Tähän tiedostoon on koottu Roivon esittely, palvelut, Roivo Notes, järjestelmälokin viestit,
// palvelukytkennät ja tulossivun huomiot. Tekstejä voi muuttaa koskematta pelilogiikkaan.
// Muista Roivon tyylisäännöt: ei huutomerkkejä, ei "ilmainen", ei "kokonaisvaltainen".
window.RBS_CONTENT={

  links:{
    pikatesti:'https://testi.roivo.fi',
    roivo:'https://roivo.fi'
  },

  // ---------- etusivu ----------
  hub:{
    tagline:'Miten hyvin johdat yrityksesi IT:tä?',
    about:'Roivo on IT-johtamisen asiantuntijatalo. Autamme organisaatioita kehittämään IT-toimintojaan, hyödyntämään tekoälyä ja parantamaan työn tuottavuutta. Vahvistamme tietoturvaa, kilpailutamme IT-palveluita ja autamme johtamaan teknologiaan liittyviä investointeja.',
    services:['IT-johtaminen','IT360-kartoitus','Tekoäly ja tuottavuus','IT-kilpailutukset','Tietoturva ja varautuminen'],
    more:'Tutustu Roivoon',
    diffHint:'Valitse vaikeustaso ja aloita peli.'
  },

  // ---------- Tutustu Roivoon -ikkuna ----------
  aboutPanel:{
    kick:'Pelin takana',
    title:'Tutustu Roivoon',
    intro:['Roivo on IT-johtamisen asiantuntijatalo. Autamme organisaatioita kehittämään IT-toimintojaan, hyödyntämään tekoälyä ja parantamaan työn tuottavuutta.',
      'Emme hoida IT:tä organisaation puolesta. Teemme IT-kokonaisuuden näkyväksi, määritämme vastuut ja muutamme havaitut ongelmat päätöksiksi ja toimenpiteiksi.'],
    services:[
      ['IT-pikatesti','Lyhyt testi viidestä osa-alueesta. Tulos samalla asteikolla kuin tässä pelissä. Maksuton, ei sitoumuksia.'],
      ['IT360-kartoitus','Kokonaiskuva organisaation IT:stä: järjestelmät, sopimukset, riskit ja vastuut.'],
      ['IT-johtaja palveluna','IT-johtaminen osa-aikaisesti: suunta, päätökset ja investoinnit yhteen kokonaisuuteen.'],
      ['Interim CIO','IT-johtaja siirtymävaiheen tai muutoksen ajaksi.'],
      ['Tekoäly ja tuottavuus','Tekoälyn ja järjestelmien hyödyntäminen niin, että työaika ja laatu oikeasti paranevat.'],
      ['IT-kilpailutukset','Toimittajien kilpailutus ja sopimusten vertailu koko sopimuskauden kustannuksilla.'],
      ['Tietoturva ja varautuminen','Kybervarautuminen, palautumisen testaus ja jatkuvuuden suunnittelu.']
    ],
    cta:'Tee IT-pikatesti',
    back:'Takaisin peliin'
  },

  // ---------- käynnistysruutu ----------
  boot:{
    lead:'Roivo on IT-johtamisen asiantuntijatalo.',
    lines:['IT-kokonaisuus näkyväksi','Vastuut määritelty','Ongelmista päätöksiksi'],
    start:'Käynnistetään IT-johtaminen',
    loading:'Ladataan BUSINESS SURVIVAL...',
    hint:'Napauta tai paina mitä tahansa näppäintä'
  },

  // ---------- Roivo Notes ----------
  // w = pelimaailmat, joissa note sopii näytettäväksi (w1 Survive, w2 Connect, w3 Optimize, w4 Defend & Grow, w5 Deliver)
  notes:[
    {topic:'Tietoturva',text:'Milloin yrityksessäsi on viimeksi testattu palautumista järjestelmäkatkoksesta?',w:['w1','w4']},
    {topic:'Tekoäly',text:'Tekoälylisenssin hankkiminen vie minuutteja. Työtapojen muuttaminen vaatii johtamista.',w:['w2','w4']},
    {topic:'IT-kustannukset',text:'Milloin viimeksi tarkistit, mistä IT-palveluista organisaatiosi maksaa?',w:['w1','w3']},
    {topic:'Tuottavuus',text:'Kuinka monta kertaa sama tieto syötetään organisaatiosi eri järjestelmiin?',w:['w2']},
    {topic:'IT-johtaminen',text:'Kuka organisaatiossasi päättää, mihin IT-raha käytetään?',w:['w3','w4']},
    {topic:'Tekoäly',text:'Tiedätkö, mitä tekoälypalveluita henkilöstösi käyttää?',w:['w1','w2','w4']},
    {topic:'Tekoäly',text:'Mittaa tekoälyn hyötyjä säästyneenä työaikana ja työn laadussa.',w:['w2','w4']},
    {topic:'Tietoturva',text:'Varmuuskopioiden toimivuus selviää palauttamalla tiedot.',w:['w1','w4']},
    {topic:'Varautuminen',text:'Kuinka pitkään organisaatiosi pystyy toimimaan ilman tärkeintä järjestelmäänsä?',w:['w1','w2','w4']},
    {topic:'Kilpailutus',text:'Vertaa IT-tarjousten kokonaiskustannuksia koko sopimuskaudelta.',w:['w3']},
    {topic:'Sopimukset',text:'Tiedätkö, millä ehdoilla voit vaihtaa IT-toimittajaasi?',w:['w1','w3']},
    {topic:'Lisenssit',text:'Käyttämättömät ohjelmistolisenssit aiheuttavat turhia kustannuksia.',w:['w3']},
    {topic:'Tuottavuus',text:'Selvitä, kuinka paljon henkilöstön työaikaa kuluu manuaaliseen tiedonsiirtoon.',w:['w2']},
    {topic:'IT360',text:'Milloin viimeksi tarkastelit organisaatiosi IT-kokonaisuutta?',w:['w1','w2','w3','w4']},
    {topic:'Tekninen velka',text:'Väliaikaisen IT-ratkaisun ylläpito voi jatkua vuosia.',w:['w1','w3']},
    {topic:'Investoinnit',text:'Määrittele IT-investoinnin tavoiteltu hyöty ennen hankintaa.',w:['w3','w4']},
    {topic:'Osaaminen',text:'Kuka tuntee järjestelmän, jos sen pääkäyttäjä lähtee?',w:['w2','w4']},
    {topic:'Järjestelmät',text:'Onko jokaisella tärkeällä järjestelmällä nimetty vastuuhenkilö?',w:['w1','w2']},
    {topic:'Kehittäminen',text:'Kuinka paljon IT-budjetistasi käytetään toiminnan kehittämiseen?',w:['w3','w4']},
    {topic:'Pullonkaula',text:'Kuinka monta tuntia viikossa yrityksessäsi kuluu saman tiedon tarkistamiseen käsin?',w:['w5']},
    {topic:'Lisenssit',text:'Mitä ominaisuuksia nykyiset lisenssisi sisältävät, joita kukaan ei käytä?',w:['w5']},
    {topic:'Varautuminen',text:'Onko sovittu, miten tilaukset hoidetaan, jos toiminnanohjausjärjestelmä on poissa kaksi päivää?',w:['w5']},
    {topic:'Tietoturva',text:'Uskottava viesti ei kerro lähettäjästä mitään. Tarkista osoite ja pyyntö ennen kuin toimit.',w:['w5']},
    {topic:'Vastuut',text:'Kun käyttöönotossa on kaksi osapuolta, kumpi vastaa aikataulusta?',w:['w5']}
  ],

  // ---------- ROIVO SYSTEM LOG ----------
  // Tapahtumiin sidotut viestit. Pelin luvut (esim. kassan muutos) lisätään perään automaattisesti.
  log:{
    priceHike:'IT-toimittajan hinnasto päivitetty. Yllätys.',
    contractRenew:'Ohjelmistolisenssi uusiutui. Käyttäjää ei löytynyt.',
    techDebt:'Väliaikainen ratkaisu täytti juuri 10 vuotta.',
    excel:'Excel-tiedosto havaittu kriittisessä prosessissa.',
    integrationOk:'Palaveri korvattu toimivalla integraatiolla.',
    aiTool:'Uusi AI-työkalu hankittu. Käyttötarkoitus puuttuu.',
    backupOk:'Varmuuskopio palautettu. Kerrankin testattu etukäteen.',
    budgetOver:'Budjetti ei vastaa. Tarkista yhteys johtoryhmään.'
  },
  // Satunnaiset viestit, jotka eivät liity yksittäiseen tapahtumaan
  humor:['Järjestelmä toimii. Kukaan ei tiedä miksi.','Salasana vaihdettu. Uusi salasana on lapulla näytön reunassa.','Toimittaja lupaa, että päivitys on pieni.','Lisenssejä on 40. Käyttäjiä on 23.','CSV-tiedosto lähetetty sähköpostilla. Taas.','Rajapinnan dokumentaatio löytyi. Se on vuodelta 2014.','Kolme eri videopalaverityökalua. Kaikki maksussa.','Pilvilasku nousi. Kukaan ei tiedä miksi.'],

  // ---------- palvelukytkennät parannuksiin ----------
  svc:{
    w1:{sec:'Tietoturva ja varautuminen',bak:'Tietoturva ja varautuminen',edu:'Tekoäly ja tuottavuus',auto:'Tekoäly ja tuottavuus',view:'IT360-kartoitus'},
    w2:{auto:'Tekoäly ja tuottavuus',map:'IT360-kartoitus',lib:'Tekoäly ja tuottavuus',buf:'Tietoturva ja varautuminen',api:'IT-johtaja palveluna'},
    w3:{comp:'IT-kilpailutukset',arch:'IT360-kartoitus',debt:'IT-johtaja palveluna',cloud:'IT-kilpailutukset',auto:'Tekoäly ja tuottavuus'},
    w4:{sec:'Tietoturva ja varautuminen',auto:'Tekoäly ja tuottavuus',bak:'Tietoturva ja varautuminen',edu:'Tekoäly ja tuottavuus',lead:'IT-johtaja palveluna',comp:'IT-kilpailutukset'},
    w5:{kaappi:'IT-sopimusten hallinta',pulssi:'IT-pulssi'}
  },

  // ---------- tulossivu ----------
  result:{
    kick:'ROIVO / AFTER ACTION REPORT',
    dims:{cost:'Kustannusten hallinta',sec:'Tietoturva',prod:'Tuottavuus'},
    // vahvin osa-alue kuvataan näin ("Hallitsit pelissä ___ hyvin")
    strong:{cost:'kustannukset',sec:'tietoturvan',prod:'tuottavuuden'},
    // heikoin osa-alue: huomio ja kysymys
    weak:{
      cost:['kustannukset pääsivät karkaamaan','Milloin viimeksi tarkistit, mistä IT-palveluista organisaatiosi maksaa?'],
      sec:['varautumiseen jäi kehitettävää','Milloin omassa organisaatiossasi on viimeksi testattu selviytymistä IT-häiriöstä?'],
      prod:['tuottavuuteen jäi käyttämätöntä potentiaalia','Kuinka monta kertaa sama tieto syötetään organisaatiosi eri järjestelmiin?']
    },
    allGood:['Hallitsit pelissä kaikki kolme osa-aluetta. Oikeassa organisaatiossa sama vaatii, että joku katsoo kokonaisuutta.','Kuka organisaatiossasi päättää, mihin IT-raha käytetään?'],
    disclaimer:'Pelin tulos kuvaa pelisuoritusta, ei organisaatiosi IT-tilannetta.',
    ctaTitle:'Haluatko tietää, missä organisaatiosi IT oikeasti on?',
    ctaText:'IT-pikatesti käy läpi viisi osa-aluetta. Maksuton, ei sitoumuksia.',
    ctaLink:'Tee IT-pikatesti',
    services:'Tutustu Roivon palveluihin',
    share:'Jaa saavutuksesi',
    again:'Pelaa uudelleen'
  },

  // ---------- pelimaailmojen säännöt ----------
  // icon = kuvake, jonka icons.js piirtää. Kuvakkeet vastaavat pelikentän grafiikkaa.
  rules:{
    w1:{name:'Survive',
      idea:'Ohjaat yrityksen dataketjua. Liiketoiminta kasvaa jokaisesta kolikosta, mutta kasvu tuo mukanaan uusia järjestelmiä ja uhkia. Maailma kuvaa IT-riskejä: varautuminen kannattaa tehdä ennen häiriötä.',
      goal:'Kerää jokaisella kierroksella tavoitemäärä kolikoita. Kierroksia on viisi. Kierrosten välissä investoit kassasta pysyviin parannuksiin.',
      fail:'Törmäys seinään, esteeseen, katkoon tai omaan ketjuun vie toimintakykyä, samoin kyberuhan osuma. Kun toimintakyky loppuu, kierros alkaa alusta. Ostetut parannukset säilyvät.',
      desktop:'Nuolinäppäimet tai WASD. P tai Esc pysäyttää pelin.',
      mobile:'Pyyhkäise kentällä tai käytä ohjausristiä.',
      legend:[
        ['coin','Kolikko','Kasvattaa kassaa ja ketjua. Jokainen kolikko tuo kentälle myös uusia esteitä.'],
        ['shield','Suojakilpi','Torjuu seuraavan osuman.'],
        ['bolt','Tuottavuus','Kolikot tuottavat tuplasti 10 sekunnin ajan.'],
        ['backup','Varmuuskopio','Palauttaa 20 % toimintakykyä.'],
        ['skill','Osaaminen','Osumien vaikutus puolittuu hetkeksi.'],
        ['contract','Sopimuskortti','Kerää ennen kuin aika loppuu. Muuten sopimus uusiutuu ja kassasta lähtee rahaa.'],
        ['block','Uusi järjestelmä','Vilkkuu hetken ja muuttuu pysyväksi esteeksi.'],
        ['debt','Tekninen velka','Muodostuu kentälle pysyväksi esteeksi.'],
        ['price','Hintojen nousu','Liikkuu kentällä. Osuma vie kassasta rahaa.'],
        ['virus','Kyberuhka','Hakeutuu ketjun luo. Osuma vie toimintakykyä.'],
        ['outage','Järjestelmäkatko','Alue suljetaan hetkeksi. Varoitus vilkkuu ennen katkoa.']
      ]},
    w2:{name:'Connect',
      idea:'Rakennat putkiston, jota pitkin tieto kulkee järjestelmästä toiseen. Maailma kuvaa integraatioita ja tuottavuutta: kun järjestelmät eivät keskustele keskenään, tieto siirretään käsin.',
      goal:'Johda jokainen tietovirta saman väriseen kohdejärjestelmään. Prosesseja on viisi. Kierrosten välissä investoit kassasta pysyviin parannuksiin. Varastossa on aina tarpeeksi paloja yhteyteen ja muutama varapala. Haaste on rakentaa yhteys ennen kuin virtaus alkaa.',
      fail:'Jos tieto päätyy putken päähän, tyhjään ruutuun, Excel-siirtoon tai väärään järjestelmään, se vuotaa käsityöksi ja prosessi alkaa alusta.',
      desktop:'Vedä pala ylhäältä kenttään, tai valitse pala ja klikkaa ruutua. Pala kääntyy itsestään kohti viereistä putkea. Klikkaa asetettua palaa, niin se kääntyy. Pidä hiiren painiketta pohjassa, niin pala palaa varastoon. Näppäimet 1 ja 2 valitsevat suoran ja kulman. Välilyönti käynnistää virtauksen tai kiihdyttää sitä. P tai Esc pysäyttää pelin. Uuden palan voi pudottaa väärän palan päälle, jolloin vanha palaa varastoon. Vilkkuva ruutu näyttää, mistä putki jatkuu. Punainen ↻ merkitsee palaa, joka katkaisee putken: käännä se tai vaihda se.',
      mobile:'Vedä pala ylhäältä kenttään, tai napauta palaa ja sitten ruutua. Pala kääntyy itsestään kohti viereistä putkea. Napauta asetettua palaa, niin se kääntyy. Pidä palaa pohjassa, niin se palaa varastoon. Uuden palan voi pudottaa väärän palan päälle, jolloin vanha palaa varastoon. Vilkkuva ruutu näyttää, mistä putki jatkuu. Punainen ↻ merkitsee palaa, joka katkaisee putken: käännä se tai vaihda se.',
      legend:[
        ['src','Lähdejärjestelmä','Tieto lähtee tästä. Väri kertoo, mihin kohteeseen tieto kuuluu.'],
        ['tgt','Kohdejärjestelmä','Tiedon pitää päätyä saman väriseen kohteeseen.'],
        ['pipeH','Suora pala','Vie tiedon suoraan läpi.'],
        ['pipeC','Kulmapala','Kääntää tiedon suuntaa.'],
        ['flow','Virtaus','Lähtee liikkeelle, kun aika loppuu. Etuajassa käynnistys tuo bonuksen.'],
        ['excel','Excel-siirto','Manuaalinen siirto. Putkea ei voi rakentaa sen läpi.'],
        ['legacy','Vanha järjestelmä','Este yritysostokierroksella.'],
        ['coin','Datapaketti','Lisärahaa, kun tieto kulkee ruudun kautta.'],
        ['outage','Uusi Excel','Vilkkuva ruutu muuttuu esteeksi, ellei siihen ehdi rakentaa ensin.']
      ],
      extra:'Palan kääntäminen on maksutonta, mutta täytettyä palaa ei voi enää kääntää. Nopea rakentaminen kasvattaa sarjabonusta. Tehokkuus laskee jokaisesta palasta, jonka läpi tieto ei kulje.'},
    w3:{name:'Optimize',
      idea:'Putoavat palikat ovat yrityksen IT-hankintoja. Järjestät ne niin, että päällekkäisyydet poistuvat ja kustannukset pysyvät budjetissa. Maailma kuvaa IT-kustannusten hallintaa ja kilpailutusta.',
      goal:'Täytä kierroksen tavoitemäärä rivejä. Täysi rivi poistaa päällekkäisiä kustannuksia ja tuo säästöjä. Kierroksia on viisi.',
      fail:'Jos uusi hankinta ei mahdu kentälle, IT-kokonaisuus kaatuu ja kierros alkaa alusta. Budjetin ylitys puolittaa rivien säästöt.',
      desktop:'Nuolet liikuttavat, ylänuoli kääntää, alanuoli pudottaa nopeammin ja välilyönti pudottaa heti. C kilpailuttaa hankinnan. P tai Esc pysäyttää pelin.',
      mobile:'Käytä alapalkin painikkeita. Kentällä napautus kääntää, sivuttaispyyhkäisy liikuttaa ja alaspyyhkäisy pudottaa.',
      legend:[
        ['p_dev','Laite','40 €/kk.'],
        ['p_lic','Lisenssi','60 €/kk.'],
        ['p_cloud','Pilvipalvelu','80 €/kk.'],
        ['p_team','Tiimisovellus','100 €/kk.'],
        ['p_db','Tietokanta','120 €/kk.'],
        ['p_contract','Jäykkä 5 v sopimus','150 €/kk. Ei käänny.'],
        ['p_debt','Tekninen velka','Nousee pohjalle kerroksena, jossa on yksi aukko.'],
        ['p_price','Hinnannousu','Putoaa kentälle ja nostaa kustannuksia 50 €/kk.']
      ],
      extra:'Kilpailutus vaihtaa nykyisen hankinnan toiseen. Kilpailutuksia on rajallisesti jokaisella kierroksella.'},
    w4:{name:'Defend & Grow',
      idea:'Rakennat yrityksen neljälle toiminnolle suojauksia ja kehittämistoimia. Uhat tulevat kaistoja pitkin kohti yritystä. Maailma kokoaa yhteen aiempien maailmojen opit: IT-johtaminen on investointien kohdistamista sinne, missä riski tai hyöty on suurin.',
      goal:'Torju kahdeksan aaltoa. Viimeisessä aallossa kyberhäiriö, kustannusten nousu ja kysyntäpiikki tulevat yhtä aikaa.',
      fail:'Kaistan päähän päässyt uhka vie toimintakykyä. Kun toimintakyky loppuu, aalto alkaa alusta. Hinnannousu vie kassasta rahaa.',
      desktop:'Valitse ratkaisu alapalkista tai numeroilla 1–6 ja klikkaa paikkaa kaistalla. Välilyönti aloittaa aallon. Klikkaa rakennettua ratkaisua, jos haluat myydä sen. P tai Esc pysäyttää pelin.',
      mobile:'Valitse ratkaisu alapalkista ja napauta paikkaa kaistalla.',
      legend:[
        ['t_sec','Tietoturva','Torjuu uhkia omalla kaistallaan. Tehokkain kyberhyökkäyksiä vastaan.'],
        ['t_bak','Varmistus','Kestää iskuja ja palautuu itsestään.'],
        ['t_edu','Koulutus','Hidastaa uhkia ja pysäyttää tietojenkalastelun.'],
        ['t_auto','Automaatio','Tuottaa rahaa aaltojen aikana.'],
        ['t_lead','IT-johtaminen','Vahvistaa kaistan kaikkia ratkaisuja 30 %. Yksi kaistaa kohden.'],
        ['t_comp','Kilpailutus','Pysäyttää hinnannousut ja muuttaa ne säästöiksi.'],
        ['e_kyber','Kyberhyökkäys','Tavallinen uhka.'],
        ['e_phish','Tietojenkalastelu','Nopea mutta heikko.'],
        ['e_vika','Järjestelmävika','Hidas ja kestävä.'],
        ['price','Hinnannousu','Kulkee suojausten läpi. Vain kilpailutus pysäyttää sen.'],
        ['e_boss','Laaja kyberhäiriö','Viimeisen aallon pääuhka.']
      ],
      extra:'Aiemmat maailmat vaikuttavat: Surviven tietoturvainvestoinnit tehostavat Tietoturvaa, läpäisty Connect nostaa Automaation tuottoa ja läpäisty Optimize laskee hintoja.'},
    w5:{name:'Deliver',
      idea:'Johdat konepajaa neljä viikkoa. Laatikot kulkevat tarkistuksen, koneiden sekä laadun ja lavauksen kautta rekkaan. Tilauksia valmistuu vain sen verran kuin hitain asema ehtii. Maailma kuvaa IT:n vaikutusta toimitusketjuun: pullonkaulaa, lisenssejä ja varautumista.',
      goal:'Kassa on plussalla kuun lopussa ja vähintään 90 % Laakeritalon tilauksista lähtee samalla viikolla. Pisteet tulevat toimituksista, loppukassasta ja ilmoitetuista huijauksista. Kolme tähteä vaatii 13 500 pistettä.',
      fail:'Viikko kestää vajaan minuutin. Viikon lopussa rekka lähtee, ja kiinteät kulut 3 000 € sekä lisäväen palkat maksetaan. Jos kassa on viikon lopussa miinuksella, pankki perii tilinylityksestä 300 €. Myöhästynyt viikkotoimitus maksaa sakon. Jonoon jääneet tilaukset jatkavat seuraavalla viikolla. Peli ei pääty kesken kuun.',
      desktop:'Raahaa työntekijä hiirellä asemalta toiselle, tai klikkaa työntekijää ja sitten asemaa. Klikkaa Excel-merkkiä, niin katko purkautuu. Klikkaa laatikkoa jonossa, niin se siirtyy jonon kärkeen. Välilyönti aloittaa viikon. P tai Esc pysäyttää pelin.',
      mobile:'Raahaa työntekijä asemalta toiselle, tai napauta työntekijää ja sitten asemaa. Napauta Excel-merkkiä, niin katko purkautuu. Napauta laatikkoa jonossa, niin se siirtyy jonon kärkeen.',
      legend:[
        ['flow','Asemat','Tarkistus, koneet sekä laatu ja lavaus. Jokainen asema kertoo, montako tilausta se ehtii viikossa. Hitain asema on merkitty pullonkaulaksi, ja sen eteen kasaantuu laatikoita.'],
        ['skill','Työntekijät','Kuusi työntekijää jakautuu myyntiin, tarkistukseen, lavaukseen ja asiakaspalveluun. Koneet toimivat ilman työntekijöitä. Siirtäminen vie hetken.'],
        ['coin','Myynti','Myyjät tuovat lisää tilauksia viikon aikana. Hiljaisella viikolla myynti pitää kassan plussalla, ruuhkaviikolla myyjät kannattaa siirtää tuotantoon.'],
        ['p_team','Rekrytointi','Uusi työntekijä maksaa 600 € ja 400 € viikossa. Hän aloittaa perehdytyksen jälkeen. Joka kolmas uusi työntekijä lähtee kilpailijalle ensimmäisen viikkonsa jälkeen.'],
        ['t_auto','Kiiretilaus','Punaisella merkitty Teräsmyllyn tilaus pitää saada rekkaan 20 sekunnissa. Ajallaan se tuo 300 €.'],
        ['contract','Asiakkaat','Teräsmylly ja vakioasiakkaat tilaavat joka viikko. Laakeritalo aloittaa viikolla 2: sen laatikot ovat kultaisia ja niissä on tähti.'],
        ['e_phish','Saapuneet','Viestejä tulee kesken viikon. Osa on aitoja ja tarpeellisia, osa huijauksia. Peli pysähtyy, kun luet viestiä.'],
        ['excel','Excel-katko','Joku alkaa siirtää tietoja käsin, ja asema hidastuu puoleen. Napauta Excel-merkkiä.'],
        ['outage','Häiriö','Viikon 3 päivitys epäonnistuu, ja koneet pysähtyvät. Huoltokatkon kuittaus, testattu varmuuskopio ja aiemmat klikkaukset ratkaisevat, kauanko katko kestää.'],
        ['price','Investoinnit','Viikkojen välissä voit ostaa automaattitarkistuksen, lisälisenssin, testatun varmuuskopion, monivaiheisen tunnistautumisen tai CRM:n ja markkinointiautomaation.']
      ],
      extra:'Jokaisen viikon jälkeen näet, mikä meni hyvin, mitä kannattaa parantaa ja mitä ensi viikolla on tulossa. Viikot ovat samanlaiset joka pelissä, joten uusintapelissä voit kokeilla toista ratkaisua.'}
  },
  cardTagline:'IT-johtamisen asiantuntijatalo'
};
