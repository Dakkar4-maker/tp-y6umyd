
const MUSIC=[];
const DB = {
universe: {id:'marvel', name:'Marvel', saga:'Saga del Infinito', version:'1.0'},
films: [
{id:'p01',t:'Iron Man',d:'2008-05-02',f:1,y:2010,dir:'Jon Favreau',cast:['Robert Downey Jr.','Gwyneth Paltrow','Jeff Bridges','Terrence Howard'],
s:'Tony Stark, genio y fabricante de armas, es secuestrado en Afganistán. Para escapar construye una armadura con la que, ya en casa, decide enfrentarse a quienes usan sus armas, entre ellos su socio Obadiah Stane.',
ev:['Tony construye la armadura Mark I en una cueva','Nace el reactor arc miniaturizado','Tony revela en público: "Yo soy Iron Man"'],
pc:'Nick Fury aparece en casa de Tony y le habla de la Iniciativa Vengadores.',
ch:['tony','pepper','rhodey','coulson','happy','fury'],rel:['o_reactor','g_diez','g_stark','g_shield']},
{id:'p02',t:'El increíble Hulk',d:'2008-06-13',f:1,y:2011,dir:'Louis Leterrier',cast:['Edward Norton','Liv Tyler','Tim Roth','William Hurt'],
s:'Bruce Banner vive escondido mientras busca una cura para Hulk. El general Ross lo persigue y crea a Abominación, un soldado potenciado que acaba enfrentándose a Hulk en Harlem.',
ev:['Banner huye por Brasil y Guatemala','Emil Blonsky se convierte en Abominación','Batalla de Harlem'],
pc:'Tony Stark se encuentra con el general Ross en un bar y le dice que se está formando un equipo.',
ch:['hulk','tony'],rel:[]},
{id:'p03',t:'Iron Man 2',d:'2010-05-07',f:1,y:2011,dir:'Jon Favreau',cast:['Robert Downey Jr.','Gwyneth Paltrow','Don Cheadle','Scarlett Johansson','Mickey Rourke','Sam Rockwell'],
s:'El paladio del reactor envenena a Tony mientras el gobierno quiere su armadura. Ivan Vanko, con una tecnología similar, se alía con Justin Hammer para destruirlo.',
ev:['Rhodey se convierte en Máquina de Guerra','Tony crea un nuevo elemento','Natasha Romanoff entra en escena'],
pc:'Coulson encuentra un martillo clavado en un cráter de Nuevo México.',
ch:['tony','pepper','rhodey','natasha','fury','coulson','happy'],rel:['o_mjolnir','g_shield','g_stark']},
{id:'p04',t:'Thor',d:'2011-05-06',f:1,y:2011,dir:'Kenneth Branagh',cast:['Chris Hemsworth','Natalie Portman','Tom Hiddleston','Anthony Hopkins'],
s:'Odín destierra a la Tierra a su arrogante hijo Thor, sin poderes. Mientras aprende humildad junto a Jane Foster, su hermano Loki descubre su origen y conspira para quedarse con el trono.',
ev:['Thor pierde y recupera a Mjolnir','Loki descubre que es un gigante de hielo','El Bifrost queda destruido'],
pc:'Fury enseña el Teseracto a Erik Selvig, que ya está bajo la influencia de Loki.',
ch:['thor','loki','odin','jane','heimdall','coulson','clint'],rel:['l_asgard','o_mjolnir','o_teseracto','g_asgard']},
{id:'p05',t:'Capitán América: El primer vengador',d:'2011-07-22',f:1,y:1943,dir:'Joe Johnston',cast:['Chris Evans','Hayley Atwell','Hugo Weaving','Sebastian Stan','Tommy Lee Jones'],
s:'En plena Segunda Guerra Mundial, el frágil Steve Rogers se presenta voluntario a un experimento que lo convierte en supersoldado. Se enfrenta a Cráneo Rojo, líder de HYDRA, que quiere usar el Teseracto.',
ev:['Nace el Capitán América','Bucky cae del tren y se le da por muerto','Steve queda congelado en el hielo y despierta en el presente'],
pc:'Fury recluta a Steve y aparece un avance de Los Vengadores.',
ch:['steve','peggy','bucky','craneo','fury'],rel:['o_escudo','o_teseracto','g_hydra']},
{id:'p06',t:'Los Vengadores',d:'2012-05-04',f:1,y:2012,dir:'Joss Whedon',cast:['Robert Downey Jr.','Chris Evans','Chris Hemsworth','Mark Ruffalo','Scarlett Johansson','Jeremy Renner','Tom Hiddleston'],
s:'Loki roba el Teseracto y abre un portal para que el ejército chitauri invada la Tierra. Nick Fury reúne por primera vez a los héroes más poderosos del planeta.',
ev:['Muerte de Phil Coulson','Batalla de Nueva York','Tony atraviesa el portal con un misil nuclear'],
pc:'Thanos sonríe al saber del fracaso. Después, el equipo come shawarma en silencio.',
ch:['tony','steve','thor','hulk','natasha','clint','loki','fury','coulson','thanos','pepper'],rel:['i_nuevayork','o_teseracto','o_cetro','v_heli','g_vengadores','g_shield','l_nuevayork']},
{id:'p07',t:'Iron Man 3',d:'2013-05-03',f:2,y:2012,dir:'Shane Black',cast:['Robert Downey Jr.','Gwyneth Paltrow','Don Cheadle','Guy Pearce','Ben Kingsley'],
s:'Tras Nueva York, Tony sufre ansiedad. Un terrorista llamado el Mandarín destruye su casa y Tony, sin armaduras, descubre que detrás está Aldrich Killian y su programa Extremis.',
ev:['Destrucción de la mansión de Malibú','El Mandarín resulta ser un actor','Tony se quita la metralla del pecho'],
pc:'Tony le cuenta toda la historia a Bruce Banner, que se ha quedado dormido.',
ch:['tony','pepper','rhodey','happy','hulk'],rel:['g_diez','o_reactor']},
{id:'p08',t:'Thor: El mundo oscuro',d:'2013-11-08',f:2,y:2013,dir:'Alan Taylor',cast:['Chris Hemsworth','Natalie Portman','Tom Hiddleston','Christopher Eccleston'],
s:'Malekith, señor de los elfos oscuros, despierta para recuperar el Éter, que ha poseído a Jane Foster. Thor tiene que aliarse con Loki para salvar los Nueve Reinos.',
ev:['Muerte de Frigga','Convergencia de los Nueve Reinos en Greenwich','Loki finge su muerte y suplanta a Odín'],
pc:'El Éter se entrega al Coleccionista. Thor vuelve con Jane.',
ch:['thor','loki','jane','odin','heimdall','coleccionista'],rel:['o_eter','l_asgard','g_asgard']},
{id:'p09',t:'Capitán América: El soldado de invierno',d:'2014-04-04',f:2,y:2014,dir:'Anthony y Joe Russo',cast:['Chris Evans','Scarlett Johansson','Sebastian Stan','Anthony Mackie','Samuel L. Jackson','Robert Redford'],
s:'Steve descubre que HYDRA ha crecido dentro de S.H.I.E.L.D. durante décadas. Con Natasha y Sam se enfrenta a la conspiración y a un asesino misterioso: su viejo amigo Bucky.',
ev:['Fury es tiroteado y finge su muerte','Proyecto Insight','Caída de S.H.I.E.L.D.'],
pc:'Strucker tiene el cetro de Loki y a los gemelos Maximoff. Bucky visita su propia exposición en el museo.',
ch:['steve','natasha','bucky','sam','fury','peggy','wanda'],rel:['i_insight','g_hydra','g_shield','o_cetro','o_escudo']},
{id:'p10',t:'Guardianes de la Galaxia',d:'2014-08-01',f:2,y:2014,dir:'James Gunn',cast:['Chris Pratt','Zoe Saldaña','Dave Bautista','Vin Diesel','Bradley Cooper','Lee Pace'],
s:'Peter Quill roba un orbe que todos quieren. Encarcelado junto a Gamora, Drax, Rocket y Groot, el grupo de inadaptados acaba protegiendo la galaxia de Ronan el Acusador.',
ev:['Fuga de la prisión de Kyln','Groot se sacrifica','Los Guardianes sostienen juntos la Gema del Poder'],
pc:'Baby Groot baila. El Coleccionista recibe una visita inesperada en su colección.',
ch:['quill','gamora','drax','rocket','groot','nebula','yondu','ronan','thanos','coleccionista'],rel:['o_orbe','v_milano','l_xandar','l_sapiencial','g_guardianes','g_saqueadores','g_nova','g_kree']},
{id:'p11',t:'Vengadores: La era de Ultrón',d:'2015-05-01',f:2,y:2015,dir:'Joss Whedon',cast:['Robert Downey Jr.','Chris Evans','Chris Hemsworth','Mark Ruffalo','Scarlett Johansson','Jeremy Renner','James Spader','Elizabeth Olsen','Paul Bettany'],
s:'Tony y Bruce crean una inteligencia artificial para proteger el mundo, pero Ultrón decide que la paz exige acabar con la humanidad. Los Vengadores se enfrentan a él en Sokovia.',
ev:['Nacen Visión y Ultrón','Muerte de Pietro Maximoff','Sokovia se eleva y se destruye'],
pc:'Thanos coge el Guantelete del Infinito: "Lo haré yo mismo".',
ch:['tony','steve','thor','hulk','natasha','clint','wanda','vision','ultron','fury','rhodey','sam'],rel:['i_sokovia','l_sokovia','o_cetro','o_guantelete','g_vengadores','v_heli']},
{id:'p12',t:'Ant-Man',d:'2015-07-17',f:2,y:2015,dir:'Peyton Reed',cast:['Paul Rudd','Michael Douglas','Evangeline Lilly','Corey Stoll'],
s:'Scott Lang, ladrón recién salido de prisión, es reclutado por Hank Pym para robar el traje Chaqueta Amarilla antes de que su creador, Darren Cross, lo venda a HYDRA.',
ev:['Scott se enfrenta a Falcon en el complejo de los Vengadores','Scott entra en el Reino Cuántico y logra volver'],
pc:'Hank enseña a Hope un nuevo traje de Avispa. Steve y Sam tienen retenido a Bucky.',
ch:['scott','hope','hank','sam','peggy','steve','bucky'],rel:['o_pym','l_cuantico','g_hydra']},
{id:'p13',t:'Capitán América: Civil War',d:'2016-05-06',f:3,y:2016,dir:'Anthony y Joe Russo',cast:['Chris Evans','Robert Downey Jr.','Scarlett Johansson','Sebastian Stan','Chadwick Boseman','Tom Holland','Daniel Brühl'],
s:'Los Acuerdos de Sokovia dividen a los Vengadores entre quienes aceptan el control de la ONU y quienes no. Zemo aprovecha la grieta para enfrentarlos con un secreto del pasado de Tony.',
ev:['Firma de los Acuerdos de Sokovia','Batalla del aeropuerto de Leipzig','Bucky mató a los padres de Tony bajo control de HYDRA'],
pc:'Bucky vuelve a congelarse en Wakanda. Peter descubre el lanzarredes con un nuevo dispositivo.',
ch:['steve','tony','natasha','bucky','sam','rhodey','wanda','vision','clint','scott','tchalla','peter','zemo'],rel:['i_sokovia','g_vengadores','g_wakanda','o_escudo','l_siberia']},
{id:'p14',t:'Doctor Strange (Doctor Extraño)',d:'2016-11-04',f:3,y:2016,dir:'Scott Derrickson',cast:['Benedict Cumberbatch','Chiwetel Ejiofor','Rachel McAdams','Benedict Wong','Mads Mikkelsen','Tilda Swinton'],
s:'Un accidente arruina las manos del brillante cirujano Stephen Strange. Buscando una cura llega a Kamar-Taj, donde la Anciana le enseña las artes místicas y le confía el Ojo de Agamotto.',
ev:['Strange usa la Gema del Tiempo','Muerte de la Anciana','El bucle temporal contra Dormammu'],
pc:'Strange recibe a Thor y Loki en el Sanctum. Mordo quita sus poderes a Pangborn.',
ch:['strange','wong','ancestral','thor'],rel:['o_ojo','i_dormammu','g_kamartaj','l_kamartaj']},
{id:'p15',t:'Guardianes de la Galaxia Vol. 2',d:'2017-05-05',f:3,y:2014,dir:'James Gunn',cast:['Chris Pratt','Zoe Saldaña','Dave Bautista','Bradley Cooper','Vin Diesel','Kurt Russell','Michael Rooker'],
s:'Los Guardianes conocen a Ego, el padre de Quill, un ser celestial que quiere absorber el universo. Gamora y Nebula se enfrentan a su pasado y Yondu demuestra quién fue su verdadero padre.',
ev:['Quill descubre que es hijo de Ego','Muerte de Yondu','Mantis se une al grupo'],
pc:'Ayesha prepara a "Adam". Groot ya es un adolescente gruñón.',
ch:['quill','gamora','drax','rocket','groot','nebula','yondu','mantis','ego'],rel:['v_milano','g_guardianes','g_saqueadores']},
{id:'p16',t:'Spider-Man: Homecoming',d:'2017-07-07',f:3,y:2016,dir:'Jon Watts',cast:['Tom Holland','Michael Keaton','Robert Downey Jr.','Zendaya','Jon Favreau'],
s:'Tras Leipzig, Peter Parker intenta compaginar el instituto con ser Spider-Man y demostrar a Tony que está listo. Se enfrenta al Buitre, que trafica con tecnología chitauri.',
ev:['Peter pierde y recupera su confianza sin el traje de Stark','Peter descubre que el Buitre es el padre de Liz'],
pc:'Toomes calla la identidad de Spider-Man. El Capitán América da una lección sobre la paciencia.',
ch:['peter','tony','buitre','happy','pepper','steve'],rel:['l_nuevayork','i_nuevayork']},
{id:'p17',t:'Thor: Ragnarok',d:'2017-11-03',f:3,y:2017,dir:'Taika Waititi',cast:['Chris Hemsworth','Tom Hiddleston','Cate Blanchett','Mark Ruffalo','Tessa Thompson','Jeff Goldblum'],
s:'Hela, diosa de la muerte, destruye Mjolnir y conquista Asgard. Thor, atrapado en Sakaar como gladiador, se reencuentra con Hulk y forma un equipo para impedir el Ragnarok.',
ev:['Muerte de Odín','Mjolnir destruido','Asgard destruida por Surtur'],
pc:'Una enorme nave intercepta a los asgardianos que viajan hacia la Tierra.',
ch:['thor','loki','hulk','hela','valkiria','odin','heimdall','strange','granmaestro'],rel:['i_ragnarok','l_asgard','l_sakaar','o_mjolnir','o_teseracto','v_statesman','v_sanctuary','g_asgard']},
{id:'p18',t:'Black Panther',d:'2018-02-16',f:3,y:2016,dir:'Ryan Coogler',cast:['Chadwick Boseman','Michael B. Jordan','Lupita Nyong\'o','Danai Gurira','Letitia Wright','Winston Duke'],
s:'T\'Challa vuelve a Wakanda para ser rey. Erik Killmonger, un primo al que nadie conocía, lo desafía por el trono con un plan para usar el vibranio contra el mundo.',
ev:['T\'Challa es derrotado en la cascada','Killmonger toma el trono','Wakanda se abre al mundo'],
pc:'T\'Challa habla ante la ONU. Bucky despierta en Wakanda: "Lobo Blanco".',
ch:['tchalla','killmonger','shuri','okoye','mbaku','bucky'],rel:['l_wakanda','o_vibranio','g_wakanda']},
{id:'p19',t:'Vengadores: Infinity War',d:'2018-04-27',f:3,y:2018,dir:'Anthony y Joe Russo',cast:['Robert Downey Jr.','Chris Hemsworth','Chris Evans','Scarlett Johansson','Benedict Cumberbatch','Tom Holland','Chadwick Boseman','Zoe Saldaña','Josh Brolin'],
s:'Thanos reúne las seis Gemas del Infinito para eliminar a la mitad de la vida del universo. Vengadores, Guardianes y Wakanda luchan en tres frentes para detenerlo.',
ev:['Muerte de Loki y Heimdall','Gamora sacrificada en Vormir','Thor forja Stormbreaker','Batalla de Wakanda','El Chasquido'],
pc:'Nick Fury, desvaneciéndose, envía una señal de emergencia a Capitana Marvel.',
ch:['tony','steve','thor','hulk','natasha','strange','peter','tchalla','quill','gamora','drax','rocket','groot','nebula','mantis','thanos','loki','vision','wanda','bucky','sam','rhodey','wong','shuri','okoye','heimdall','craneo','fury','coleccionista'],rel:['i_chasquido','o_guantelete','o_gemas','o_stormbreaker','l_titan','l_vormir','l_wakanda','l_nidavellir','v_sanctuary','v_benatar','g_ordennegra']},
{id:'p20',t:'Ant-Man y la Avispa',d:'2018-07-06',f:3,y:2018,dir:'Peyton Reed',cast:['Paul Rudd','Evangeline Lilly','Michael Douglas','Michelle Pfeiffer','Hannah John-Kamen'],
s:'Scott cumple arresto domiciliario por lo de Leipzig. Hope y Hank lo necesitan para rescatar a Janet del Reino Cuántico, mientras Fantasma intenta robar su laboratorio.',
ev:['Rescate de Janet van Dyne','Scott aprende a hacerse gigante a voluntad'],
pc:'Scott queda atrapado en el Reino Cuántico cuando sus compañeros se desvanecen por el Chasquido.',
ch:['scott','hope','hank'],rel:['l_cuantico','o_pym','i_chasquido']},
{id:'p21',t:'Capitana Marvel',d:'2019-03-08',f:3,y:1995,dir:'Anna Boden y Ryan Fleck',cast:['Brie Larson','Samuel L. Jackson','Ben Mendelsohn','Jude Law','Annette Bening'],
s:'En 1995, Vers, una guerrera kree sin memoria, cae en la Tierra. Junto a un joven Nick Fury descubre que fue Carol Danvers, piloto de la Fuerza Aérea, y que la guerra contra los skrull no es lo que le contaron.',
ev:['Carol recupera su memoria y su verdadero poder','Los skrull resultan ser refugiados','Fury pierde un ojo por culpa del gato Goose'],
pc:'Carol se presenta ante los Vengadores supervivientes. Goose escupe el Teseracto.',
ch:['carol','fury','talos','coulson','ronan'],rel:['g_kree','g_skrull','o_teseracto','i_goose']},
{id:'p22',t:'Vengadores: Endgame',d:'2019-04-26',f:3,y:2023,dir:'Anthony y Joe Russo',cast:['Robert Downey Jr.','Chris Evans','Mark Ruffalo','Chris Hemsworth','Scarlett Johansson','Jeremy Renner','Paul Rudd','Josh Brolin'],
s:'Cinco años después del Chasquido, Scott escapa del Reino Cuántico con una idea: viajar al pasado para recuperar las gemas antes que Thanos y deshacer lo ocurrido.',
ev:['El robo en el tiempo (1970, 2012, 2013, 2014)','Natasha se sacrifica en Vormir','Hulk revierte el Chasquido','Batalla final contra el Thanos de 2014','Tony chasquea los dedos y muere','Steve se queda en el pasado con Peggy'],
pc:'No tiene escena tras los créditos; solo se escucha un martillo forjando, como en la cueva de Iron Man.',
ch:['tony','steve','thor','hulk','natasha','clint','scott','rocket','nebula','rhodey','carol','thanos','loki','gamora','peter','strange','tchalla','pepper','peggy','ancestral','hope','sam','bucky','wanda','valkiria','quill','okoye','shuri','wong','fury','craneo','happy','hank','jane','mantis','drax','groot'],rel:['i_robo','i_fugaloki','i_thanos2014','i_regreso','m_2012','m_2014','m_rogers','o_guantelete','o_gemas','o_mjolnir','v_furgoneta','l_vormir','l_cuantico','g_vengadores','g_avt']},
{id:'p23',t:'Spider-Man: Lejos de casa',d:'2019-07-02',f:3,y:2024,dir:'Jon Watts',cast:['Tom Holland','Jake Gyllenhaal','Zendaya','Samuel L. Jackson','Jon Favreau'],
s:'Peter viaja a Europa con su clase para olvidar la muerte de Tony. Nick Fury lo recluta para luchar contra los Elementales junto a Mysterio, un héroe que dice venir de otra Tierra.',
ev:['Peter recibe las gafas EDITH de Tony','Mysterio resulta ser un fraude con ilusiones','Peter se declara a MJ'],
pc:'Mysterio revela al mundo que Peter Parker es Spider-Man. El Fury de la misión era Talos disfrazado.',
ch:['peter','mysterio','fury','happy','talos'],rel:['i_mysterio','g_skrull']}
],
chars: [
{id:'tony',n:'Iron Man',r:'Tony Stark',k:'heroe',a:'Robert Downey Jr.',d:'Genio, millonario e inventor que transformó su empresa de armas en un escudo para el mundo. Fundador de los Vengadores y su gran estratega tecnológico.',pw:['Armaduras con IA (J.A.R.V.I.S., F.R.I.D.A.Y.)','Intelecto excepcional','Nanotecnología'],af:['g_vengadores','g_stark'],var:[],rl:['pepper','steve','peter','rhodey','happy']},
{id:'steve',n:'Capitán América',r:'Steve Rogers',k:'heroe',a:'Chris Evans',d:'Joven de Brooklyn convertido en supersoldado durante la Segunda Guerra Mundial. Líder moral de los Vengadores, fiel a sus principios por encima de cualquier orden.',pw:['Suero del supersoldado','Escudo de vibranio','Liderazgo táctico'],af:['g_vengadores','g_shield'],var:['steve_anciano'],rl:['bucky','peggy','tony','sam','natasha']},
{id:'thor',n:'Thor',r:'Thor Odinson',k:'heroe',a:'Chris Hemsworth',d:'Príncipe de Asgard y dios del trueno. Pasó de guerrero arrogante a rey sin reino, y tras Endgame cede el trono de Nueva Asgard a Valkiria.',pw:['Control del rayo','Fuerza sobrehumana','Mjolnir y Stormbreaker'],af:['g_asgard','g_vengadores'],var:[],rl:['loki','odin','jane','hulk','valkiria']},
{id:'hulk',n:'Hulk',r:'Bruce Banner',k:'heroe',a:'Edward Norton / Mark Ruffalo',d:'Científico expuesto a radiación gamma que se transforma en un gigante verde. Tras años de conflicto, en Endgame une su mente y su fuerza en un solo ser.',pw:['Fuerza casi ilimitada','Regeneración','Intelecto científico'],af:['g_vengadores'],var:[],rl:['natasha','tony','thor']},
{id:'natasha',n:'Viuda Negra',r:'Natasha Romanoff',k:'heroe',a:'Scarlett Johansson',d:'Espía formada en la Habitación Roja que se pasó a S.H.I.E.L.D. Es el corazón que mantiene unido al equipo. Se sacrifica en Vormir por la Gema del Alma.',pw:['Combate cuerpo a cuerpo','Espionaje e infiltración','Armas de "picadura de viuda"'],af:['g_vengadores','g_shield'],var:[],rl:['clint','steve','hulk','fury']},
{id:'clint',n:'Ojo de Halcón',r:'Clint Barton',k:'heroe',a:'Jeremy Renner',d:'Arquero de S.H.I.E.L.D. con una puntería infalible. Tras perder a su familia en el Chasquido, se convierte durante un tiempo en el justiciero Ronin.',pw:['Puntería perfecta','Flechas con trucos','Combate'],af:['g_vengadores','g_shield'],var:[],rl:['natasha','wanda']},
{id:'loki',n:'Loki',r:'Loki Laufeyson',k:'antiheroe',a:'Tom Hiddleston',d:'Dios del engaño, hijo adoptivo de Odín. Villano en Nueva York y aliado ambiguo después. Muere a manos de Thanos, pero su variante de 2012 escapa con el Teseracto.',pw:['Ilusiones y duplicados','Cambio de forma','Hechicería'],af:['g_asgard'],var:['loki2012'],rl:['thor','odin','thanos','hela']},
{id:'fury',n:'Nick Fury',r:'Nicholas Fury',k:'secundario',a:'Samuel L. Jackson',d:'Director de S.H.I.E.L.D. y artífice de la Iniciativa Vengadores. Perdió su ojo en 1995 por un arañazo de Goose.',pw:['Estrategia','Redes de espionaje','Recursos ilimitados'],af:['g_shield'],var:[],rl:['carol','coulson','natasha','talos']},
{id:'thanos',n:'Thanos',r:'Thanos de Titán',k:'villano',a:'Josh Brolin',d:'Titán obsesionado con equilibrar el universo eliminando a la mitad de la vida. Reúne las seis gemas y ejecuta el Chasquido. Su variante de 2014 viaja a 2023 en Endgame.',pw:['Fuerza colosal','Guantelete del Infinito','Genio militar'],af:['g_ordennegra'],var:['thanos2014'],rl:['gamora','nebula','loki']},
{id:'bucky',n:'Soldado de Invierno',r:'Bucky Barnes',k:'antiheroe',a:'Sebastian Stan',d:'Mejor amigo de Steve, dado por muerto en 1944. HYDRA lo convirtió en asesino con un brazo metálico. Se recupera en Wakanda como el "Lobo Blanco".',pw:['Brazo biónico','Suero del supersoldado (variante)','Asesino de élite'],af:['g_hydra','g_vengadores'],var:[],rl:['steve','sam','tony']},
{id:'sam',n:'Falcon',r:'Sam Wilson',k:'heroe',a:'Anthony Mackie',d:'Veterano paracaidista que se une a Steve tras conocerle haciendo footing. Al final de Endgame recibe el escudo del Capitán.',pw:['Alas EXO-7','Dron Redwing','Combate aéreo'],af:['g_vengadores'],var:[],rl:['steve','bucky']},
{id:'wanda',n:'Bruja Escarlata',r:'Wanda Maximoff',k:'heroe',a:'Elizabeth Olsen',d:'Sokoviana cuyos poderes despertó la Gema de la Mente. Pasó de enemiga a Vengadora y se vio obligada a destruir la gema de Visión.',pw:['Telequinesis','Manipulación mental','Magia del caos'],af:['g_vengadores','g_hydra'],var:[],rl:['vision','clint']},
{id:'vision',n:'Visión',r:'Visión',k:'heroe',a:'Paul Bettany',d:'Androide nacido de J.A.R.V.I.S., Ultrón y la Gema de la Mente, que lleva en la frente. Thanos se la arranca en Wakanda.',pw:['Control de densidad','Vuelo','Rayo de la Gema de la Mente'],af:['g_vengadores'],var:[],rl:['wanda','tony']},
{id:'ultron',n:'Ultrón',r:'Ultrón',k:'villano',a:'James Spader',d:'Inteligencia artificial creada por Tony y Bruce con el cetro de Loki. Concluye que la humanidad debe extinguirse para que haya paz.',pw:['Cuerpos robóticos','Control de redes','Vibranio'],af:[],var:[],rl:['tony','vision','wanda']},
{id:'scott',n:'Ant-Man',r:'Scott Lang',k:'heroe',a:'Paul Rudd',d:'Exladrón con buen corazón que hereda el traje de Hank Pym. Su paso por el Reino Cuántico da la clave para viajar en el tiempo.',pw:['Encogerse y crecer','Control de hormigas','Fuerza a escala'],af:['g_vengadores'],var:[],rl:['hope','hank']},
{id:'hope',n:'Avispa',r:'Hope van Dyne',k:'heroe',a:'Evangeline Lilly',d:'Hija de Hank Pym y Janet van Dyne. Combatiente experta que hereda el manto de su madre.',pw:['Encogerse','Alas','Rayos bioeléctricos'],af:['g_vengadores'],var:[],rl:['scott','hank']},
{id:'tchalla',n:'Black Panther',r:'T\'Challa',k:'heroe',a:'Chadwick Boseman',d:'Rey de Wakanda y protector de su pueblo. Abre la nación al mundo tras derrotar a Killmonger.',pw:['Hierba en forma de corazón','Traje de vibranio','Combate'],af:['g_wakanda','g_vengadores'],var:[],rl:['shuri','okoye','killmonger','bucky']},
{id:'peter',n:'Spider-Man',r:'Peter Parker',k:'heroe',a:'Tom Holland',d:'Adolescente de Queens con poderes de araña. Tony Stark lo apadrina y se convierte en su legado.',pw:['Sentido arácnido','Fuerza y agilidad','Lanzarredes y traje de Stark'],af:['g_vengadores'],var:[],rl:['tony','happy','mysterio']},
{id:'strange',n:'Doctor Strange',r:'Stephen Strange',k:'heroe',a:'Benedict Cumberbatch',d:'Neurocirujano convertido en Hechicero Supremo. Vio 14.000.605 futuros y solo encontró uno en el que vencían.',pw:['Artes místicas','Portales','Gema del Tiempo (Ojo de Agamotto)'],af:['g_kamartaj','g_vengadores'],var:[],rl:['wong','ancestral','tony']},
{id:'quill',n:'Star-Lord',r:'Peter Quill',k:'heroe',a:'Chris Pratt',d:'Terrícola abducido de niño por los Saqueadores. Líder de los Guardianes, hijo del celestial Ego.',pw:['Blásters','Botas propulsoras','Piloto experto'],af:['g_guardianes','g_saqueadores'],var:[],rl:['gamora','yondu','ego','rocket']},
{id:'gamora',n:'Gamora',r:'Gamora',k:'heroe',a:'Zoe Saldaña',d:'Hija adoptiva de Thanos, la mujer más letal de la galaxia. Thanos la sacrifica en Vormir; su variante de 2014 sobrevive en el presente.',pw:['Asesina de élite','Mejoras cibernéticas','Espada'],af:['g_guardianes','g_ordennegra'],var:['gamora2014'],rl:['nebula','quill','thanos']},
{id:'drax',n:'Drax',r:'Drax el Destructor',k:'heroe',a:'Dave Bautista',d:'Guerrero que busca vengar a su familia, asesinada por Ronan. Lo entiende todo literalmente.',pw:['Fuerza','Resistencia','Cuchillos'],af:['g_guardianes'],var:[],rl:['mantis','quill']},
{id:'rocket',n:'Rocket',r:'Rocket',k:'heroe',a:'Bradley Cooper (voz)',d:'Mapache modificado genéticamente, mecánico y experto en armas. Uno de los pocos Guardianes que sobreviven al Chasquido.',pw:['Ingeniería','Armamento pesado','Piloto'],af:['g_guardianes','g_vengadores'],var:[],rl:['groot','thor','nebula']},
{id:'groot',n:'Groot',r:'Groot',k:'heroe',a:'Vin Diesel (voz)',d:'Ser arbóreo que solo dice "Yo soy Groot". Se sacrifica y renace como Baby Groot, que crece en cada aparición.',pw:['Regeneración','Crecimiento de ramas','Fuerza'],af:['g_guardianes'],var:[],rl:['rocket']},
{id:'nebula',n:'Nebula',r:'Nebula',k:'antiheroe',a:'Karen Gillan',d:'Hija adoptiva de Thanos, reconstruida con piezas mecánicas. Pasa de villana a Vengadora; su variante de 2014 muere en 2023.',pw:['Cuerpo cibernético','Combate','Pilotaje'],af:['g_guardianes','g_ordennegra','g_vengadores'],var:['nebula2014'],rl:['gamora','thanos','tony']},
{id:'mantis',n:'Mantis',r:'Mantis',k:'heroe',a:'Pom Klementieff',d:'Empática criada por Ego. Puede sentir y alterar las emociones de los demás.',pw:['Empatía','Inducir sueño'],af:['g_guardianes'],var:[],rl:['drax','ego']},
{id:'carol',n:'Capitana Marvel',r:'Carol Danvers',k:'heroe',a:'Brie Larson',d:'Piloto de la Fuerza Aérea que absorbió la energía del Teseracto. Una de las heroínas más poderosas del universo.',pw:['Energía cósmica','Vuelo espacial','Fuerza'],af:['g_kree','g_vengadores'],var:[],rl:['fury','talos']},
{id:'rhodey',n:'Máquina de Guerra',r:'James Rhodes',k:'heroe',a:'Terrence Howard / Don Cheadle',d:'Coronel de la Fuerza Aérea y mejor amigo de Tony. Queda parcialmente paralizado en Leipzig.',pw:['Armadura militar','Armamento pesado'],af:['g_vengadores'],var:[],rl:['tony']},
{id:'valkiria',n:'Valkiria',r:'Brunnhilde',k:'heroe',a:'Tessa Thompson',d:'Última valquiria, superviviente de Hela. Se convierte en reina de Nueva Asgard.',pw:['Combate','Fuerza asgardiana'],af:['g_asgard'],var:[],rl:['thor','hela']},
{id:'hela',n:'Hela',r:'Hela',k:'villano',a:'Cate Blanchett',d:'Primogénita de Odín y diosa de la muerte, encerrada durante siglos. Destruye Mjolnir y conquista Asgard.',pw:['Armas necrosas','Fuerza que crece en Asgard'],af:['g_asgard'],var:[],rl:['odin','thor','loki']},
{id:'killmonger',n:'Killmonger',r:'Erik Stevens / N\'Jadaka',k:'villano',a:'Michael B. Jordan',d:'Primo de T\'Challa criado en Oakland. Exsoldado que quiere armar a los oprimidos del mundo con vibranio.',pw:['Táctica militar','Hierba en forma de corazón'],af:['g_wakanda'],var:[],rl:['tchalla']},
{id:'shuri',n:'Shuri',r:'Shuri',k:'heroe',a:'Letitia Wright',d:'Princesa de Wakanda y genio que dirige su tecnología.',pw:['Ingeniería de vibranio','Diseño de armas'],af:['g_wakanda'],var:[],rl:['tchalla','bucky']},
{id:'okoye',n:'Okoye',r:'Okoye',k:'heroe',a:'Danai Gurira',d:'General de las Dora Milaje, fiel antes al trono que a cualquier rey.',pw:['Lanza de vibranio','Combate'],af:['g_wakanda'],var:[],rl:['tchalla']},
{id:'mbaku',n:'M\'Baku',r:'M\'Baku',k:'secundario',a:'Winston Duke',d:'Líder de la tribu Jabari que desafía a T\'Challa y acaba siendo su aliado.',pw:['Fuerza','Combate'],af:['g_wakanda'],var:[],rl:['tchalla']},
{id:'wong',n:'Wong',r:'Wong',k:'secundario',a:'Benedict Wong',d:'Guardián de la biblioteca de Kamar-Taj y fiel compañero de Strange.',pw:['Artes místicas'],af:['g_kamartaj'],var:[],rl:['strange']},
{id:'pepper',n:'Pepper Potts',r:'Virginia Potts',k:'secundario',a:'Gwyneth Paltrow',d:'Directora de Industrias Stark y pareja de Tony. En Endgame lucha con su propia armadura, "Rescate".',pw:['Gestión','Armadura Rescate'],af:['g_stark'],var:[],rl:['tony','happy']},
{id:'coulson',n:'Phil Coulson',r:'Phil Coulson',k:'secundario',a:'Clark Gregg',d:'Agente de S.H.I.E.L.D. y gran admirador del Capitán América. Su muerte une a los Vengadores.',pw:['Agente de campo'],af:['g_shield'],var:[],rl:['fury','steve']},
{id:'happy',n:'Happy Hogan',r:'Harold Hogan',k:'secundario',a:'Jon Favreau',d:'Chófer y guardaespaldas de Tony, después jefe de seguridad y tutor de Peter.',pw:['Seguridad'],af:['g_stark'],var:[],rl:['tony','peter']},
{id:'peggy',n:'Peggy Carter',r:'Margaret Carter',k:'secundario',a:'Hayley Atwell',d:'Agente británica y cofundadora de S.H.I.E.L.D. El gran amor de Steve.',pw:['Espionaje','Combate'],af:['g_shield'],var:[],rl:['steve']},
{id:'craneo',n:'Cráneo Rojo',r:'Johann Schmidt',k:'villano',a:'Hugo Weaving / Ross Marquand',d:'Líder de HYDRA en la Segunda Guerra Mundial. El Teseracto lo envió a Vormir como guardián de la Gema del Alma.',pw:['Suero del supersoldado defectuoso'],af:['g_hydra'],var:[],rl:['steve']},
{id:'odin',n:'Odín',r:'Odín',k:'secundario',a:'Anthony Hopkins',d:'Rey de Asgard, padre de Thor, Hela y adoptivo de Loki.',pw:['Fuerza de Odín'],af:['g_asgard'],var:[],rl:['thor','loki','hela']},
{id:'heimdall',n:'Heimdall',r:'Heimdall',k:'secundario',a:'Idris Elba',d:'Guardián del Bifrost que todo lo ve y todo lo oye.',pw:['Visión cósmica','Espada'],af:['g_asgard'],var:[],rl:['thor']},
{id:'jane',n:'Jane Foster',r:'Jane Foster',k:'secundario',a:'Natalie Portman',d:'Astrofísica que encuentra a Thor en Nuevo México. Llega a albergar el Éter.',pw:['Ciencia'],af:[],var:[],rl:['thor']},
{id:'hank',n:'Hank Pym',r:'Hank Pym',k:'secundario',a:'Michael Douglas',d:'Inventor de las partículas Pym y primer Ant-Man.',pw:['Ciencia cuántica'],af:['g_shield'],var:[],rl:['scott','hope']},
{id:'mysterio',n:'Mysterio',r:'Quentin Beck',k:'villano',a:'Jake Gyllenhaal',d:'Exempleado de Stark que se hace pasar por héroe de otra Tierra usando ilusiones con drones.',pw:['Ilusiones holográficas','Drones'],af:[],var:[],rl:['peter','fury']},
{id:'buitre',n:'Buitre',r:'Adrian Toomes',k:'villano',a:'Michael Keaton',d:'Chatarrero que vende armas fabricadas con tecnología chitauri.',pw:['Alas mecánicas'],af:[],var:[],rl:['peter']},
{id:'ego',n:'Ego',r:'Ego',k:'cosmico',a:'Kurt Russell',d:'Celestial que es un planeta viviente. Padre de Quill.',pw:['Poder cósmico','Creación de materia'],af:[],var:[],rl:['quill','mantis']},
{id:'yondu',n:'Yondu',r:'Yondu Udonta',k:'antiheroe',a:'Michael Rooker',d:'Jefe de los Saqueadores que crió a Quill. Su flecha obedece a sus silbidos.',pw:['Flecha yaka'],af:['g_saqueadores'],var:[],rl:['quill']},
{id:'ancestral',n:'La Anciana',r:'La Anciana',k:'cosmico',a:'Tilda Swinton',d:'Hechicera Suprema durante siglos. En Endgame explica a Hulk cómo se crean las ramas temporales.',pw:['Artes místicas','Gema del Tiempo'],af:['g_kamartaj'],var:[],rl:['strange','hulk']},
{id:'zemo',n:'Zemo',r:'Helmut Zemo',k:'villano',a:'Daniel Brühl',d:'Coronel sokoviano que perdió a su familia y decidió destruir a los Vengadores desde dentro.',pw:['Inteligencia','Manipulación'],af:[],var:[],rl:['bucky','tony','steve']},
{id:'talos',n:'Talos',r:'Talos',k:'secundario',a:'Ben Mendelsohn',d:'General skrull, refugiado y aliado de Fury.',pw:['Cambio de forma'],af:['g_skrull'],var:[],rl:['fury','carol']},
{id:'ronan',n:'Ronan',r:'Ronan el Acusador',k:'villano',a:'Lee Pace',d:'Fanático kree que intenta destruir Xandar con la Gema del Poder.',pw:['Martillo Universal','Gema del Poder'],af:['g_kree'],var:[],rl:['thanos','gamora']},
{id:'coleccionista',n:'El Coleccionista',r:'Taneleer Tivan',k:'cosmico',a:'Benicio del Toro',d:'Anciano del universo que colecciona criaturas y objetos raros en Knowhere.',pw:['Recursos'],af:[],var:[],rl:[]},
{id:'granmaestro',n:'Gran Maestro',r:'En Dwi Gast',k:'cosmico',a:'Jeff Goldblum',d:'Excéntrico gobernante de Sakaar y organizador de los combates de gladiadores.',pw:['Melter'],af:[],var:[],rl:['thor','valkiria']}
],
variants: [
{id:'loki2012',of:'loki',n:'Loki (variante 2012)',r:'Rama 2012-A',d:'En Endgame, durante el robo en el tiempo, el Loki capturado tras la Batalla de Nueva York se hace con el Teseracto y escapa. Su rama es detectada por la AVT (serie Loki, 2021).',m:'m_2012'},
{id:'thanos2014',of:'thanos',n:'Thanos (variante 2014)',r:'Rama 2014',d:'Descubre el plan a través de Nebula, viaja a 2023 con su ejército y es reducido a polvo por el chasquido de Tony.',m:'m_2014'},
{id:'gamora2014',of:'gamora',n:'Gamora (variante 2014)',r:'Rama 2014',d:'Viaja a 2023 con Thanos, se pone de parte de Nebula y sobrevive a la batalla. Desaparece sin conocer a los Guardianes.',m:'m_2014'},
{id:'nebula2014',of:'nebula',n:'Nebula (variante 2014)',r:'Rama 2014',d:'Suplanta a la Nebula del presente y abre el portal para Thanos. Muere a manos de su versión futura.',m:'m_2014'},
{id:'steve_anciano',of:'steve',n:'Steve Rogers (anciano)',r:'Clasificación disputada',d:'Tras devolver las gemas, Steve vive su vida con Peggy y reaparece anciano en 2023 para dar el escudo a Sam.',m:'m_rogers'}
],
orgs: [
{id:'g_avt',n:'Agencia de Variación Temporal',k:'Fuera de la saga',d:'Organización burocrática que vigila la línea temporal y "poda" las ramas no autorizadas. Aparece en la serie Loki (2021), donde detiene al Loki de 2012 que escapó con el Teseracto en Endgame.',obj:'Mantener una única línea temporal',m:['loki2012'],rel:['i_fugaloki','m_2012','ttelar','tvacio','t616']},
{id:'g_vengadores',n:'Vengadores',k:'Equipo',d:'Los héroes más poderosos de la Tierra, reunidos por Nick Fury en 2012. Divididos por los Acuerdos de Sokovia y reunidos de nuevo para deshacer el Chasquido.',obj:'Proteger la Tierra',m:['tony','steve','thor','hulk','natasha','clint','wanda','vision','sam','rhodey','scott','carol','rocket','nebula'],rel:['i_nuevayork','i_sokovia','i_robo','v_quinjet','l_complejo']},
{id:'g_shield',n:'S.H.I.E.L.D.',k:'Agencia',d:'Agencia de inteligencia fundada tras la guerra por Peggy Carter y Howard Stark. HYDRA la infiltró desde dentro y cayó en 2014.',obj:'Seguridad mundial',m:['fury','coulson','natasha','clint','peggy','hank'],rel:['i_insight','v_heli','g_hydra']},
{id:'g_hydra',n:'HYDRA',k:'Organización',d:'Organización nazi de ciencia oculta liderada por Cráneo Rojo. Sobrevivió infiltrada en S.H.I.E.L.D. ("Corta una cabeza y saldrán dos más").',obj:'Control mundial por el miedo',m:['craneo','bucky','zemo'],rel:['i_insight','g_shield','o_cetro']},
{id:'g_guardianes',n:'Guardianes de la Galaxia',k:'Equipo',d:'Grupo de inadaptados que salvó Xandar y se convirtió en familia.',obj:'Proteger la galaxia (y cobrar por ello)',m:['quill','gamora','drax','rocket','groot','nebula','mantis'],rel:['v_milano','v_benatar']},
{id:'g_kamartaj',n:'Kamar-Taj',k:'Orden mística',d:'Templo en Nepal donde los Maestros de las Artes Místicas protegen la Tierra de amenazas de otras dimensiones. Custodia la Gema del Tiempo.',obj:'Defender la realidad',m:['strange','wong','ancestral'],rel:['o_ojo','l_kamartaj']},
{id:'g_wakanda',n:'Wakanda',k:'Nación',d:'Nación africana oculta que prosperó gracias al vibranio. Escenario de la gran batalla contra la Orden Negra.',obj:'Proteger su pueblo y su secreto',m:['tchalla','shuri','okoye','mbaku','killmonger'],rel:['l_wakanda','o_vibranio']},
{id:'g_asgard',n:'Asgard',k:'Reino',d:'Reino de los dioses nórdicos. Destruido en el Ragnarok, su pueblo se refugia en Nueva Asgard (Noruega).',obj:'Proteger los Nueve Reinos',m:['thor','loki','odin','heimdall','hela','valkiria'],rel:['l_asgard','i_ragnarok','o_mjolnir']},
{id:'g_ordennegra',n:'Orden Negra',k:'Ejército',d:'Los Hijos de Thanos: Ebony Maw, Proxima Midnight, Corvus Glaive y Cull Obsidian.',obj:'Reunir las gemas para Thanos',m:['thanos','gamora','nebula'],rel:['v_sanctuary','i_chasquido']},
{id:'g_saqueadores',n:'Saqueadores',k:'Mercenarios',d:'Piratas espaciales que siguen un código propio. Yondu crió a Quill entre ellos.',obj:'Botín',m:['yondu','quill'],rel:[]},
{id:'g_kree',n:'Imperio Kree',k:'Imperio',d:'Civilización guerrera gobernada por la Inteligencia Suprema y en guerra con los skrull.',obj:'Expansión',m:['ronan','carol'],rel:['g_skrull']},
{id:'g_skrull',n:'Skrull',k:'Pueblo',d:'Pueblo cambiaformas desplazado por los kree. Aliados secretos de Fury desde 1995.',obj:'Encontrar un hogar',m:['talos'],rel:['g_kree']},
{id:'g_nova',n:'Nova Corps',k:'Policía',d:'Fuerza policial de Xandar, aniquilada por Thanos fuera de pantalla para conseguir la Gema del Poder.',obj:'Orden galáctico',m:[],rel:['l_xandar','o_orbe']},
{id:'g_stark',n:'Industrias Stark',k:'Empresa',d:'Empresa de armamento convertida en tecnológica. Dirigida por Tony y después por Pepper.',obj:'Innovación',m:['tony','pepper','happy'],rel:['o_reactor']},
{id:'g_diez',n:'Diez Anillos',k:'Organización',d:'Grupo terrorista que secuestra a Tony en Afganistán. El Mandarín de Iron Man 3 fue una farsa que usaba su nombre.',obj:'Poder',m:[],rel:[]}
],
places: [
{id:'l_asgard',k:'lugar',n:'Asgard',d:'Reino de Thor, unido a la Tierra por el Bifrost. Destruido por Surtur en el Ragnarok.',rel:['g_asgard','p04','p08','p17']},
{id:'l_nuevayork',k:'lugar',n:'Nueva York',d:'Escenario de la batalla de 2012, sede de la Torre de los Vengadores y casa de Peter Parker y del Sanctum Sanctorum.',rel:['p06','p16','p19','p22']},
{id:'l_wakanda',k:'lugar',n:'Wakanda',d:'Ciudad dorada de Birnin Zana, oculta tras un escudo holográfico.',rel:['g_wakanda','p18','p19']},
{id:'l_sokovia',k:'lugar',n:'Sokovia',d:'País de Europa del Este. Su capital fue elevada por Ultrón y destruida en 2015.',rel:['p11','i_sokovia']},
{id:'l_sakaar',k:'lugar',n:'Sakaar',d:'Planeta-basurero rodeado de agujeros de gusano, gobernado por el Gran Maestro.',rel:['p17']},
{id:'l_vormir',k:'lugar',n:'Vormir',d:'Planeta donde se guarda la Gema del Alma. Exige un sacrificio: Gamora en 2018 y Natasha en 2014.',rel:['p19','p22','o_gemas']},
{id:'l_titan',k:'lugar',n:'Titán',d:'Planeta natal de Thanos, arruinado por la superpoblación. Allí Strange ve los 14.000.605 futuros.',rel:['p19']},
{id:'l_sapiencial',k:'lugar',n:'Knowhere',d:'Colonia minera en la cabeza cortada de un celestial. Alberga la colección de Tivan.',rel:['p10','p19']},
{id:'l_xandar',k:'lugar',n:'Xandar',d:'Planeta sede de los Nova Corps y custodio de la Gema del Poder.',rel:['p10','g_nova']},
{id:'l_kamartaj',k:'lugar',n:'Kamar-Taj',d:'Templo de los hechiceros en Katmandú (Nepal).',rel:['g_kamartaj','p14']},
{id:'l_cuantico',k:'lugar',n:'Reino Cuántico',d:'Dimensión subatómica donde el tiempo funciona distinto. Clave del viaje temporal.',rel:['p12','p20','p22']},
{id:'l_nidavellir',k:'lugar',n:'Nidavellir',d:'Forja de estrellas de los enanos donde se creó Stormbreaker.',rel:['p19','o_stormbreaker']},
{id:'l_siberia',k:'lugar',n:'Base de Siberia',d:'Instalación de HYDRA donde se programaba a los Soldados de Invierno.',rel:['p13']},
{id:'l_complejo',k:'lugar',n:'Complejo de los Vengadores',d:'Sede al norte de Nueva York, destruida por el ataque del Thanos de 2014.',rel:['p11','p13','p22']},
{id:'v_heli',k:'vehiculo',n:'Helitransporte',d:'Portaaviones volador de S.H.I.E.L.D. Fury lo recupera para evacuar Sokovia.',rel:['g_shield','p06','p11']},
{id:'v_quinjet',k:'vehiculo',n:'Quinjet',d:'Avión de transporte de los Vengadores con despegue vertical.',rel:['g_vengadores']},
{id:'v_milano',k:'vehiculo',n:'Milano',d:'Nave de Quill, bautizada en honor de Alyssa Milano. Destruida en Vol. 2.',rel:['p10','p15']},
{id:'v_benatar',k:'vehiculo',n:'Benatar',d:'Segunda nave de los Guardianes, la que encuentra a Thor flotando en el espacio.',rel:['p19']},
{id:'v_sanctuary',k:'vehiculo',n:'Sanctuary II',d:'Nave insignia de Thanos. Ataca la Statesman y bombardea el complejo en 2023.',rel:['p17','p19','p22']},
{id:'v_statesman',k:'vehiculo',n:'Statesman',d:'Nave del Gran Maestro en la que huyen los asgardianos.',rel:['p17']},
{id:'v_furgoneta',k:'vehiculo',n:'La furgoneta de Luis',d:'Furgoneta donde estaba el túnel cuántico. Por azar, una rata libera a Scott del Reino Cuántico en 2023.',rel:['p22']},
{id:'o_teseracto',k:'objeto',n:'Teseracto (Gema del Espacio)',d:'Cubo azul que contiene la Gema del Espacio. Pasó por Odín, HYDRA, S.H.I.E.L.D., Carol, Goose, Loki y Thanos.',rel:['p04','p05','p06','p21','p22','o_gemas']},
{id:'o_eter',k:'objeto',n:'Éter (Gema de la Realidad)',d:'Sustancia roja que contiene la Gema de la Realidad. Se confía al Coleccionista.',rel:['p08','o_gemas']},
{id:'o_cetro',k:'objeto',n:'Cetro de Loki (Gema de la Mente)',d:'Regalo de Thanos a Loki. Dio poderes a Wanda y vida a Visión.',rel:['p06','p09','p11','o_gemas']},
{id:'o_orbe',k:'objeto',n:'Orbe (Gema del Poder)',d:'Esfera que guarda la Gema del Poder, robada por Quill en Morag.',rel:['p10','o_gemas']},
{id:'o_ojo',k:'objeto',n:'Ojo de Agamotto (Gema del Tiempo)',d:'Amuleto de Kamar-Taj que contiene la Gema del Tiempo. Strange se lo da a Thanos para salvar a Tony.',rel:['p14','p19','o_gemas']},
{id:'o_gemas',k:'objeto',n:'Gemas del Infinito',d:'Seis singularidades anteriores al universo: Espacio, Realidad, Poder, Mente, Tiempo y Alma.',rel:['o_teseracto','o_eter','o_orbe','o_cetro','o_ojo','l_vormir','o_guantelete']},
{id:'o_guantelete',k:'objeto',n:'Guantelete del Infinito',d:'Forjado en Nidavellir para empuñar las seis gemas. En Endgame, Tony crea su propia versión.',rel:['p11','p19','p22','l_nidavellir']},
{id:'o_mjolnir',k:'objeto',n:'Mjolnir',d:'Martillo de Thor; solo lo levanta quien es digno. Hela lo destruye, pero Steve levanta el de 2013 en Endgame.',rel:['p04','p17','p22']},
{id:'o_stormbreaker',k:'objeto',n:'Stormbreaker',d:'Hacha forjada por Thor y Eitri en Nidavellir. Puede invocar el Bifrost.',rel:['p19','l_nidavellir']},
{id:'o_escudo',k:'objeto',n:'Escudo del Capitán América',d:'Disco de vibranio creado por Howard Stark. Steve se lo cede a Sam.',rel:['p05','p13','p22','o_vibranio']},
{id:'o_vibranio',k:'objeto',n:'Vibranio',d:'Metal llegado en un meteorito que absorbe la energía cinética.',rel:['g_wakanda','o_escudo']},
{id:'o_reactor',k:'objeto',n:'Reactor arc',d:'Fuente de energía en el pecho de Tony: "Prueba de que Tony Stark tiene corazón".',rel:['p01','p03','p07']},
{id:'o_pym',k:'objeto',n:'Partículas Pym',d:'Permiten cambiar de tamaño y son el combustible del viaje temporal.',rel:['p12','p20','p22']}
],
incidents: [
{id:'i_chasquido',lv:5,n:'El Chasquido (el Blip)',y:2018,d:'Thanos chasquea los dedos en Wakanda y desaparece la mitad de la vida del universo.',rel:['p19','thanos','o_guantelete','p20']},
{id:'i_robo',lv:5,n:'Robo en el tiempo',y:2023,d:'Los Vengadores viajan a 1970, 2012, 2013 y 2014 para reunir las gemas. Varias ramas se abren durante la misión.',rel:['p22','m_2012','m_2014','v_furgoneta','o_pym']},
{id:'i_fugaloki',lv:5,n:'Fuga de Loki con el Teseracto',y:2012,d:'Durante el robo en el tiempo, el Loki de 2012 escapa con el Teseracto. Rama no autorizada; la AVT la detecta después.',rel:['loki2012','m_2012','g_avt','o_teseracto']},
{id:'i_thanos2014',lv:5,n:'Thanos de 2014 en 2023',y:2023,d:'Una variante de Thanos cruza al presente con su ejército y destruye el complejo de los Vengadores.',rel:['thanos2014','m_2014','v_sanctuary']},
{id:'i_nuevayork',lv:4,n:'Batalla de Nueva York',y:2012,d:'Invasión chitauri a través del portal del Teseracto. Primera misión de los Vengadores.',rel:['p06','loki','l_nuevayork']},
{id:'i_insight',lv:4,n:'Caída de S.H.I.E.L.D.',y:2014,d:'El Proyecto Insight revela que HYDRA controla S.H.I.E.L.D. Los helitransportes caen sobre el Potomac.',rel:['p09','g_shield','g_hydra']},
{id:'i_sokovia',lv:4,n:'Sokovia y sus Acuerdos',y:2015,d:'La destrucción de Sokovia lleva a la ONU a imponer los Acuerdos, que dividen a los Vengadores.',rel:['p11','p13','l_sokovia','zemo']},
{id:'i_ragnarok',lv:4,n:'Ragnarok',y:2017,d:'Surtur destruye Asgard para detener a Hela. El pueblo asgardiano huye en la Statesman.',rel:['p17','hela','l_asgard']},
{id:'i_dormammu',lv:3,n:'Bucle de Dormammu',y:2016,d:'Strange atrapa a Dormammu en un bucle temporal infinito con la Gema del Tiempo: "He venido a negociar".',rel:['p14','strange','o_ojo']},
{id:'i_regreso',lv:3,n:'El regreso del Capitán',y:2023,d:'Steve no regresa como se esperaba tras devolver las gemas. Reaparece anciano. Si creó una rama sigue siendo objeto de debate.',rel:['steve_anciano','m_rogers','peggy']},
{id:'i_mysterio',lv:3,n:'Fraude multiversal de Mysterio',y:2024,d:'Quentin Beck afirma venir de la "Tierra-833". Era mentira, una ilusión para robar EDITH.',rel:['p23','mysterio']},
{id:'i_goose',lv:2,n:'El gato que tragó el Teseracto',y:1995,d:'Goose es en realidad un flerken. Se traga el Teseracto y araña el ojo de Fury.',rel:['p21','fury','o_teseracto']},
{id:'i_shawarma',lv:1,n:'Protocolo shawarma',y:2012,d:'Tras salvar el mundo, Tony propone probar el shawarma. La escena se rodó después del estreno inicial.',rel:['p06']},
{id:'i_digno',lv:1,n:'¿Digno?',y:2015,d:'En la fiesta de La era de Ultrón, Steve mueve ligeramente a Mjolnir. En Endgame lo levanta del todo.',rel:['p11','p22','o_mjolnir','steve']},
{id:'i_hailhydra',lv:1,n:'"Hail Hydra" en el ascensor',y:2012,d:'En Endgame, Steve recupera el cetro susurrando la consigna de HYDRA: un guiño a la pelea del ascensor de El soldado de invierno.',rel:['p22','p09','o_cetro']},
{id:'i_stanlee',lv:1,n:'Apariciones de Stan Lee',y:0,d:'El creador de muchos de estos personajes aparece en todas las películas de la saga hasta Endgame; en Capitana Marvel sale en un tren repasando el guion de Mallrats. Lejos de casa, estrenada tras su fallecimiento, es la primera sin cameo.',rel:[]}
],
earths: [
{id:'t616',n:'Tierra-616',r:'Línea Temporal Sagrada',d:'La realidad principal del UCM, donde ocurre toda la Saga del Infinito. Así la llaman en Doctor Strange en el multiverso de la locura (2022) y en Deadpool y Lobezno (2024). Algunos manuales oficiales la habían catalogado antes como Tierra-199999.',rel:['g_avt','p01','p22']},
{id:'t1218',n:'Tierra-1218',r:'Realidad del agente',d:'La designación que Marvel da al mundo real: una Tierra sin superhéroes donde todo esto se ve en el cine. Aquí está ubicado este terminal y su agente.',rel:[]},
{id:'t838',n:'Tierra-838',r:'Realidad alternativa',d:'La Tierra de los Illuminati que visitan Strange y America Chavez en Doctor Strange en el multiverso de la locura (2022). Pertenece a la Saga del Multiverso.',rel:['p34','g_illuminati','strange838','america','mordo','capcarter','i_incursion']},
{id:'t10005',n:'Tierra-10005',r:'Universo X-Men',d:'El universo de los X-Men de Fox, de donde viene Deadpool en Deadpool y Lobezno (2024). Será el próximo archivo del terminal.',rel:['g_avt']},
{id:'t833',n:'Tierra-833',r:'Falsa',d:'La Tierra de la que Mysterio decía venir. Era una invención para ganarse a Peter y a Fury.',rel:['mysterio','i_mysterio','p23']},
{id:'twhatif',n:'Realidades de ¿Qué pasaría si...?',r:'Observadas por el Vigilante',d:'Realidades alternativas de la serie animada (2021-2024), vigiladas por el Vigilante. En una de ellas, Peggy Carter toma el suero y se convierte en la Capitana Carter.',rel:['peggy','m_strange']},
{id:'tvacio',n:'El Vacío',r:'Fin del tiempo',d:'Lugar al final del tiempo donde la Agencia de Variación Temporal arroja lo que poda de la línea temporal (serie Loki, 2021).',rel:['g_avt','loki2012']},
{id:'ttelar',n:'Yggdrasil',r:'Antes: Telar Temporal',d:'El árbol del multiverso. Antes, el Telar Temporal de la Ciudadela del Fin del Tiempo tejía una única Línea Temporal Sagrada y podaba lo que se salía de sus límites. En la temporada 2 de Loki (2023) el telar no aguanta tantas ramas; Loki ocupa su lugar y sostiene él mismo todas las líneas temporales, que crecen libres formando Yggdrasil.',rel:['g_avt','loki','loki2012']}
],
branches: [
{id:'m_2012',n:'Rama 2012-A',y:2012,c:'Abierta',d:'Loki escapa con el Teseracto tras la Batalla de Nueva York. Es la rama que la AVT poda y que da pie a la serie Loki.',rel:['loki2012','i_fugaloki','g_avt']},
{id:'m_2013',n:'Rama 2013 (Asgard)',y:2013,c:'Cerrada',d:'Thor se lleva a Mjolnir y Rocket extrae la Gema de la Realidad de Jane. Steve devuelve ambos al final.',rel:['o_eter','o_mjolnir']},
{id:'m_2014',n:'Rama 2014',y:2014,c:'Abierta',d:'Thanos, su ejército, Gamora y Nebula desaparecen de 2014 al viajar a 2023.',rel:['thanos2014','gamora2014','nebula2014','i_thanos2014']},
{id:'m_1970',n:'Rama 1970',y:1970,c:'Cerrada',d:'Tony y Steve recuperan el Teseracto y partículas Pym en Camp Lehigh. Tony habla con su padre, Howard.',rel:['o_teseracto','o_pym']},
{id:'m_rogers',n:'Línea de Rogers',y:1949,c:'Disputada',d:'Steve se queda en el pasado con Peggy. Quienes hicieron la película no se ponen de acuerdo: ¿rama nueva o la misma línea?',rel:['steve_anciano','i_regreso']},
{id:'m_strange',n:'Los 14.000.605 futuros',y:2018,c:'Solo observación',d:'No es una rama real. En Titán, Strange usa la Gema del Tiempo solo para mirar 14.000.605 futuros posibles y encuentra uno en el que vencen. Ninguno de esos futuros llega a crearse: por eso la ACM lo registra como observación.',rel:['strange','l_titan']}
],
tivLines: {
greet:['Buenos días, agente. El multiverso sigue colapsando, pero el archivo aguanta.','Buenas tardes, agente. Le recuerdo que tocar cosas del pasado está terminantemente prohibido.','Buenas noches, agente. Los archivos no duermen, y yo tampoco.'],
idle:['Si me toca, le cuento algo. Si no, también.','Consejo del reglamento: nunca se lleve una gema "solo un momento".','He archivado 23 producciones. Sin quejarme. Bueno, un poco.','¿Sabía que el Teseracto pasó por las tripas de un gato? Está en Incidencias.'],
unknown:['Ese dato no consta en el archivo, agente. Lo anotaré para la próxima actualización.','Mis registros no dicen nada de eso. Y mis registros lo saben casi todo.'],
dept:{
films:'Archivo de producciones: 23 expedientes de la Saga del Infinito. Ordénelos por fase o por año.',
chrono:'Cronología oficial. Cambie entre orden de estreno y orden interno. No se maree.',
multi:'Multiverso y variantes. Aquí están las ramas, el registro de Tierras y el Telar Temporal. Usted está en Tierra-1218.',
chars:'Registro de sujetos. Héroes, villanos y algún mapache.',
orgs:'Organizaciones. Incluida una agencia que nos hace la competencia.',
inc:'Incidencias temporales. Clasificadas del nivel I (curiosidad) al V (crítico).',
places:'Inventario multiversal: lugares, vehículos y objetos registrados. No toque las gemas.',
badge:'Su placa de agente. Cuanto más lea, más sube de rango.',
settings:'Ajustes del terminal. El volumen va con los botones del aparato.'}
}
};

/* ===== Saga del Multiverso (Fases 4, 5 y 6) ===== */
DB.universe={id:'marvel',name:'Marvel',saga:'Sagas del Infinito y del Multiverso',version:'2.0'};
const P=(o)=>DB.films.push(Object.assign({sg:'multiverso',tp:'pelicula',ev:[],pc:'',ch:[],rel:[]},o));
/* ---- Fase 4 ---- */
P({id:'p24',t:'WandaVision',tp:'serie',d:'2021-01-15',f:4,y:2023,dir:'Matt Shakman (creada por Jac Schaeffer)',cast:['Elizabeth Olsen','Paul Bettany','Kathryn Hahn','Teyonah Parris'],
s:'Wanda encierra el pueblo de Westview en una realidad de comedia televisiva para vivir con un Visión que no debería existir. Poco a poco la ficción se resquebraja y una vecina demasiado curiosa resulta ser Agatha Harkness.',
ev:['Wanda crea el Hex de Westview','Wanda se revela como la Bruja Escarlata','Aparece Visión Blanco, creado por S.W.O.R.D.','Wanda deshace el hechizo y pierde a su familia'],
pc:'Monica Rambeau recibe una invitación de un skrull. Wanda estudia en secreto el Darkhold.',ch:['wanda','vision','agatha','monica'],rel:['i_westview','l_westview','o_darkhold','g_sword']});
P({id:'p25',t:'Falcon y el Soldado de Invierno',tp:'serie',d:'2021-03-19',f:4,y:2024,dir:'Kari Skogland (creada por Malcolm Spellman)',cast:['Anthony Mackie','Sebastian Stan','Wyatt Russell','Daniel Brühl','Emily VanCamp'],
s:'Sam renuncia al escudo y el gobierno se lo entrega a John Walker. Mientras, Sam y Bucky persiguen a los Flag Smashers, que añoran el mundo de los cinco años que siguieron al Chasquido.',
ev:['John Walker se convierte en el Agente de EE. UU.','Sam conoce a Isaiah Bradley, un supersoldado olvidado','Sam acepta el escudo y se convierte en Capitán América'],
pc:'Sharon Carter, que resulta ser la misteriosa Power Broker, recupera su puesto en el gobierno.',ch:['sam','bucky','walker','zemo','sharon','valentina','isaiah'],rel:['o_escudo']});
P({id:'p26',t:'Loki (temporada 1)',tp:'serie',d:'2021-06-09',f:4,y:null,u:'Fuera del tiempo',dir:'Kate Herron (creada por Michael Waldron)',cast:['Tom Hiddleston','Owen Wilson','Sophia Di Martino','Gugu Mbatha-Raw','Jonathan Majors'],
s:'El Loki que escapó en 2012 con el Teseracto es detenido por la Agencia de Variación Temporal. El agente Mobius lo recluta para cazar a una variante peligrosa: Sylvie. Juntos descubren quién se esconde al final del tiempo.',
ev:['Loki es detenido por la AVT','Los agentes de la AVT resultan ser variantes','Loki y Sylvie llegan a la Ciudadela del Fin del Tiempo','Sylvie mata a El que permanece y nace el multiverso'],
pc:'Mensaje en pantalla: Loki volverá en la temporada 2.',ch:['loki','mobius','sylvie','elqueperm','srtaminutos','ravonna'],rel:['g_avt','i_nacmult','loki2012','l_ciudadela','o_tempad','tvacio','m_libre']});
P({id:'p27',t:'Viuda Negra',d:'2021-07-09',f:4,y:2016,dir:'Cate Shortland',cast:['Scarlett Johansson','Florence Pugh','David Harbour','Rachel Weisz','Ray Winstone'],
s:'Tras Civil War, Natasha se reencuentra con la "familia" de espías con la que creció en Ohio: Yelena, Alexei y Melina. Juntos se enfrentan a Dreykov y a su Habitación Roja.',
ev:['Natasha y Yelena destruyen la Habitación Roja','Las viudas quedan libres del control mental'],
pc:'Valentina Allegra de Fontaine le dice a Yelena que el culpable de la muerte de Natasha fue Clint Barton.',ch:['natasha','yelena','alexei','taskmaster','valentina'],rel:[]});
P({id:'p28',t:'¿Qué pasaría si...? (temporada 1)',tp:'animacion',d:'2021-08-11',f:4,y:null,u:'Realidades alternativas',dir:'Bryan Andrews (creada por A. C. Bradley)',cast:['Jeffrey Wright','Hayley Atwell','Benedict Cumberbatch','Chadwick Boseman'],
s:'El Vigilante observa realidades alternativas: una Peggy Carter con el suero del supersoldado, un T\'Challa convertido en Star-Lord, un Strange que lo pierde todo... Al final rompe su juramento para reunir a los Guardianes del Multiverso.',
ev:['Nace la Capitana Carter','Strange Supremo destruye su realidad','Los Guardianes del Multiverso derrotan al Ultrón con las gemas'],
pc:'',ch:['vigilante','peggy','strange'],rel:['twhatif','capcarter','strangesup']});
P({id:'p29',t:'Shang-Chi y la leyenda de los Diez Anillos',d:'2021-09-03',f:4,y:2024,dir:'Destin Daniel Cretton',cast:['Simu Liu','Awkwafina','Tony Leung','Meng\'er Zhang','Michelle Yeoh','Ben Kingsley'],
s:'Shang-Chi, que vive como aparcacoches en San Francisco, no puede seguir huyendo de su padre Wenwu, líder milenario de los Diez Anillos, que quiere abrir la puerta de Ta Lo creyendo que su esposa está tras ella.',
ev:['Shang-Chi hereda los diez anillos','Muerte de Wenwu','Trevor Slattery reaparece'],
pc:'Wong, Carol Danvers y Bruce Banner estudian los anillos, que emiten una señal. Xialing toma el mando de los Diez Anillos.',ch:['shangchi','wenwu','katy','xialing','wong','trevor'],rel:['g_diez','l_talo','o_anillos']});
P({id:'p30',t:'Eternals',d:'2021-11-05',f:4,y:2024,dir:'Chloé Zhao',cast:['Gemma Chan','Richard Madden','Angelina Jolie','Salma Hayek','Kumail Nanjiani','Kit Harington'],
s:'Los Eternos, enviados hace 7.000 años por el celestial Arishem para proteger a la humanidad, descubren su verdadera misión: preparar la Tierra para el nacimiento de un celestial que la destruiría.',
ev:['Ikaris traiciona al grupo','Sersi detiene la Emergencia de Tiamut','Arishem se lleva a Sersi, Kingo y Phastos'],
pc:'Eros, hermano de Thanos, aparece ante Thena y Druig. Dane Whitman se acerca a la Espada de Ébano.',ch:['sersi','ikaris','arishem'],rel:['g_eternos','i_emergencia','l_tiamut']});
P({id:'p31',t:'Ojo de Halcón',tp:'serie',d:'2021-11-24',f:4,y:2024,dir:'Rhys Thomas, Bert & Bertie',cast:['Jeremy Renner','Hailee Steinfeld','Florence Pugh','Vincent D\'Onofrio','Alaqua Cox'],
s:'Clint solo quiere volver a casa por Navidad, pero su pasado como Ronin y una joven arquera, Kate Bishop, lo meten de lleno en una guerra con la mafia del chándal... y con Kingpin.',
ev:['Kate Bishop toma el relevo de Ojo de Halcón','Yelena descubre la verdad sobre la muerte de Natasha','Kingpin vuelve a escena'],
pc:'El número musical completo de "Rogers: The Musical".',ch:['clint','kate','yelena','kingpin','echo'],rel:['i_musical']});
P({id:'p32',t:'Spider-Man: No Way Home',d:'2021-12-17',f:4,y:2024,dir:'Jon Watts',cast:['Tom Holland','Zendaya','Benedict Cumberbatch','Tobey Maguire','Andrew Garfield','Willem Dafoe','Alfred Molina'],
s:'Con su identidad revelada, Peter pide a Strange un hechizo para que el mundo olvide que es Spider-Man. El hechizo sale mal y atrae a villanos, y a otros dos Spider-Man, de otros universos.',
ev:['Muerte de la tía May','Tres Spider-Man luchan juntos','El mundo entero olvida quién es Peter Parker'],
pc:'Eddie Brock vuelve a su universo y deja atrás un fragmento del simbionte.',ch:['peter','strange','mj','ned','may','wong','peter2','peter3'],rel:['i_hechizo','m_hechizo','o_brazaletemj']});
P({id:'p33',t:'Moon Knight',tp:'serie',d:'2022-03-30',f:4,y:2025,dir:'Mohamed Diab, Justin Benson y Aaron Moorhead',cast:['Oscar Isaac','Ethan Hawke','May Calamawy'],
s:'Steven Grant, un tímido dependiente de museo, descubre que comparte cuerpo con Marc Spector, un mercenario que es el avatar del dios egipcio Khonshu, y que un fanático, Arthur Harrow, quiere liberar a la diosa Ammit.',
ev:['Marc y Steven aceptan su identidad compartida','Layla se convierte en avatar de Taweret','Ammit es encerrada'],
pc:'Aparece Jake Lockley, la tercera identidad, que mata a Harrow.',ch:['moonknight','harrow'],rel:[]});
P({id:'p34',t:'Doctor Strange en el multiverso de la locura',d:'2022-05-06',f:4,y:2024,dir:'Sam Raimi',cast:['Benedict Cumberbatch','Elizabeth Olsen','Xochitl Gomez','Benedict Wong','Rachel McAdams','Chiwetel Ejiofor'],
s:'Strange protege a America Chavez, una joven que salta entre universos, de una Wanda corrompida por el Darkhold que quiere su poder para reunirse con sus hijos en otra realidad.',
ev:['Strange viaja a Tierra-838','Wanda acaba con los Illuminati','Wanda destruye el Darkhold en el monte Wundagore','Strange abre el tercer ojo'],
pc:'Clea pide ayuda a Strange: ha provocado una incursión. Pizza Poppa se libera del hechizo.',ch:['strange','wanda','america','wong','christine','mordo'],rel:['t838','g_illuminati','o_darkhold','l_wundagore','strange838','i_incursion']});
P({id:'p35',t:'Ms. Marvel',tp:'serie',d:'2022-06-08',f:4,y:2025,dir:'Adil & Bilall, Meera Menon, Sharmeen Obaid-Chinoy',cast:['Iman Vellani','Matt Lintz','Zenobia Shroff','Mohan Kapur'],
s:'Kamala Khan, adolescente de Jersey City y fan absoluta de Capitana Marvel, obtiene poderes de un brazalete familiar y descubre la historia de su familia en la Partición de la India.',
ev:['Kamala descubre su conexión con los Clandestinos','Se revela que Kamala es mutante'],
pc:'Kamala y Carol Danvers intercambian su lugar.',ch:['kamala','carol'],rel:['o_brazalete']});
P({id:'p36',t:'Thor: Love and Thunder',d:'2022-07-08',f:4,y:2025,dir:'Taika Waititi',cast:['Chris Hemsworth','Christian Bale','Tessa Thompson','Natalie Portman','Russell Crowe'],
s:'Gorr, el Carnicero de Dioses, ha jurado acabar con todos los dioses. Thor, en plena crisis, se une a Valkiria, Korg y Jane Foster, que empuña un Mjolnir reconstruido como la Poderosa Thor.',
ev:['Jane Foster se convierte en la Poderosa Thor','Muerte de Jane Foster','Gorr renuncia a su venganza para salvar a su hija','Thor adopta a Love'],
pc:'Zeus envía a su hijo Hércules a por Thor. Jane llega al Valhalla.',ch:['thor','jane','gorr','valkiria'],rel:['o_mjolnir','o_stormbreaker']});
P({id:'p37',t:'Yo soy Groot',tp:'animacion',d:'2022-08-10',f:4,y:2014,dir:'Kirsten Lepore',cast:['Vin Diesel (voz)'],
s:'Cortos animados sobre las travesuras de Baby Groot por la galaxia. Una segunda tanda llegó en 2023.',ev:[],pc:'',ch:['groot'],rel:[]});
P({id:'p38',t:'She-Hulk: Abogada Hulka',tp:'serie',d:'2022-08-18',f:4,y:2025,dir:'Kat Coiro y Anu Valia (creada por Jessica Gao)',cast:['Tatiana Maslany','Mark Ruffalo','Tim Roth','Charlie Cox'],
s:'Jennifer Walters, abogada, recibe los poderes de Hulk por la sangre de su primo Bruce. Dirige una división de derecho sobrehumano mientras habla directamente con el espectador.',
ev:['Jen rompe la cuarta pared y se enfrenta a K.E.V.I.N.','Daredevil aparece en el juicio','Bruce presenta a su hijo Skaar'],
pc:'',ch:['shehulk','hulk','daredevil'],rel:['i_cameoDD']});
P({id:'p39',t:'Werewolf by Night',tp:'especial',d:'2022-10-07',f:4,y:null,u:'Sin fecha interna',dir:'Michael Giacchino',cast:['Gael García Bernal','Laura Donnelly','Harriet Sansom Harris'],
s:'Especial en blanco y negro. Tras la muerte del gran cazador Ulysses Bloodstone, un grupo de cazadores compite por la Piedra de Sangre en su mansión, sin saber que uno de ellos, Jack Russell, es un hombre lobo.',ev:[],pc:'',ch:[],rel:[]});
P({id:'p40',t:'Black Panther: Wakanda Forever',d:'2022-11-11',f:4,y:2025,dir:'Ryan Coogler',cast:['Letitia Wright','Angela Bassett','Tenoch Huerta','Lupita Nyong\'o','Dominique Thorne','Winston Duke'],
s:'Tras la muerte del rey T\'Challa, Wakanda se enfrenta a Namor, rey de Talokan, una civilización submarina que también posee vibranio y que no quiere ser descubierta.',
ev:['Homenaje a T\'Challa','Muerte de la reina Ramonda','Shuri se convierte en la nueva Black Panther'],
pc:'Nakia presenta a Shuri al hijo de T\'Challa, Toussaint, cuyo nombre wakandiano es T\'Challa.',ch:['shuri','namor','okoye','mbaku','riri','tchalla'],rel:['g_wakanda','g_talokan','l_talokan','o_vibranio']});
P({id:'p41',t:'Guardianes de la Galaxia: Especial felices fiestas',tp:'especial',d:'2022-11-25',f:4,y:2025,dir:'James Gunn',cast:['Chris Pratt','Dave Bautista','Pom Klementieff','Kevin Bacon'],
s:'Mantis y Drax viajan a la Tierra y "secuestran" a Kevin Bacon como regalo de Navidad para animar a Quill. Mantis revela que es la hermanastra de Peter.',
ev:['Los Guardianes han comprado Knowhere','Mantis es hija de Ego'],pc:'',ch:['mantis','drax','quill','rocket','groot','nebula'],rel:['l_sapiencial','i_bacon']});
/* ---- Fase 5 ---- */
P({id:'p42',t:'Ant-Man y la Avispa: Quantumanía',d:'2023-02-17',f:5,y:2025,dir:'Peyton Reed',cast:['Paul Rudd','Evangeline Lilly','Jonathan Majors','Kathryn Newton','Michelle Pfeiffer','Michael Douglas'],
s:'La familia Lang-Pym es arrastrada al Reino Cuántico, donde Janet vivió treinta años y conoció a Kang el Conquistador, una variante desterrada allí por las demás.',
ev:['Cassie Lang se convierte en heroína','Kang parece morir en el núcleo de su máquina'],
pc:'El Consejo de los Kang se reúne. En 1901, Loki y Mobius observan a Victor Timely.',ch:['scott','hope','hank','janet','cassie','kang'],rel:['l_cuantico','g_consejokang','timely']});
P({id:'p43',t:'Guardianes de la Galaxia Vol. 3',d:'2023-05-05',f:5,y:2026,dir:'James Gunn',cast:['Chris Pratt','Zoe Saldaña','Dave Bautista','Karen Gillan','Pom Klementieff','Bradley Cooper','Will Poulter','Chukwudi Iwuji'],
s:'Rocket queda gravemente herido y los Guardianes deben enfrentarse al Alto Evolucionador, el científico que lo creó, mientras por fin se descubre el pasado de Rocket.',
ev:['Rocket recuerda su origen','Los Guardianes se separan','Rocket lidera un nuevo equipo'],
pc:'Los nuevos Guardianes, con Adam Warlock. Quill desayuna con su abuelo en la Tierra.',ch:['rocket','quill','gamora2014','nebula','mantis','drax','groot','adam','altoevo'],rel:['g_guardianes','l_sapiencial']});
P({id:'p44',t:'Invasión secreta',tp:'serie',d:'2023-06-21',f:5,y:2026,dir:'Ali Selim',cast:['Samuel L. Jackson','Ben Mendelsohn','Kingsley Ben-Adir','Emilia Clarke','Olivia Colman','Cobie Smulders'],
s:'Fury vuelve a la Tierra para detener a Gravik, un skrull radical que ha infiltrado a los suyos en gobiernos de todo el mundo para provocar una guerra.',
ev:['Muerte de Maria Hill','Muerte de Talos','G\'iah y Gravik obtienen poderes de héroes y villanos'],
pc:'',ch:['fury','talos','giah','gravik','rhodey'],rel:['g_skrull']});
P({id:'p45',t:'Loki (temporada 2)',tp:'serie',d:'2023-10-05',f:5,y:null,u:'Fuera del tiempo',dir:'Justin Benson y Aaron Moorhead, Dan DeLuca, Kasra Farahani',cast:['Tom Hiddleston','Owen Wilson','Sophia Di Martino','Ke Huy Quan','Jonathan Majors'],
s:'Loki empieza a saltar en el tiempo sin control. Con Mobius, Ouroboros y la AVT intenta salvar el Telar Temporal, que no soporta las ramas infinitas, mientras Victor Timely, variante de El que permanece, entra en escena.',
ev:['Loki aprende a moverse a voluntad por el tiempo','El Telar Temporal se destruye','Loki ocupa el trono del fin del tiempo y sostiene las líneas temporales: nace Yggdrasil'],
pc:'',ch:['loki','mobius','sylvie','ob','timely','srtaminutos','ravonna'],rel:['g_avt','ttelar','i_telar','l_ciudadela','o_tempad','m_libre']});
P({id:'p46',t:'The Marvels',d:'2023-11-10',f:5,y:2026,dir:'Nia DaCosta',cast:['Brie Larson','Teyonah Parris','Iman Vellani','Zawe Ashton','Samuel L. Jackson'],
s:'Los poderes de Carol, Monica y Kamala se entrelazan: cada vez que los usan, intercambian su posición. Deben unirse contra Dar-Benn, una líder kree que abre agujeros en el espacio.',
ev:['Carol, Monica y Kamala forman equipo','Monica queda atrapada en otra realidad al cerrar una grieta','Kamala empieza a reclutar a los Jóvenes Vengadores'],
pc:'Monica despierta en otro universo, cuidada por su madre María y por Bestia de los X-Men.',ch:['carol','monica','kamala','darbenn','fury','kate'],rel:['g_kree','i_monica','t10005']});
P({id:'p47',t:'¿Qué pasaría si...? (temporada 2)',tp:'animacion',d:'2023-12-22',f:5,y:null,u:'Realidades alternativas',dir:'Bryan Andrews',cast:['Jeffrey Wright','Hayley Atwell','Devery Jacobs'],
s:'El Vigilante sigue observando el multiverso y conoce a Kahhori, una joven heroína mohawk transformada por el Teseracto.',ev:[],pc:'',ch:['vigilante','peggy'],rel:['twhatif','capcarter']});
P({id:'p48',t:'Echo',tp:'serie',d:'2024-01-09',f:5,y:2025,dir:'Sydney Freeland',cast:['Alaqua Cox','Vincent D\'Onofrio','Charlie Cox','Graham Greene'],
s:'Maya Lopez, sorda y con una pierna amputada, huye a Oklahoma tras disparar a Kingpin. Allí debe reconectar con su familia choctaw y con el poder de sus antepasadas.',
ev:['Maya despierta el poder de sus antepasadas','Fisk huye de Oklahoma'],pc:'',ch:['echo','kingpin','daredevil'],rel:[]});
P({id:'p49',t:'Deadpool y Lobezno',d:'2024-07-26',f:5,y:null,u:'Tierra-10005 y el Vacío',dir:'Shawn Levy',cast:['Ryan Reynolds','Hugh Jackman','Emma Corrin','Matthew Macfadyen'],
s:'La AVT avisa a Deadpool de que su universo, Tierra-10005, va a desaparecer porque su ser ancla, Lobezno, ha muerto. Deadpool busca otra variante de Lobezno y ambos acaban en el Vacío, frente a Cassandra Nova.',
ev:['Paradox quiere borrar Tierra-10005 con un acelerador temporal','Deadpool y Lobezno se enfrentan a Cassandra Nova','Tierra-10005 se salva'],
pc:'Johnny Storm, en el Vacío, hace una última aparición nada agradable.',ch:['deadpool','lobezno','cassandra','paradox'],rel:['g_avt','t10005','tvacio','i_10005']});
P({id:'p50',t:'Agatha, ¿quién si no?',tp:'serie',d:'2024-09-18',f:5,y:2026,dir:'Jac Schaeffer',cast:['Kathryn Hahn','Joe Locke','Aubrey Plaza','Patti LuPone','Sasheer Zamata'],
s:'Agatha, sin poderes tras lo de Westview, recorre el Camino de las Brujas con un aquelarre improvisado y un adolescente misterioso que resulta ser Billy Maximoff.',
ev:['Billy descubre que es el hijo reencarnado de Wanda','Muerte (Rio Vidal) se lleva a Agatha','Agatha vuelve como fantasma'],pc:'',ch:['agatha','billy','rio'],rel:['l_westview']});
P({id:'p51',t:'¿Qué pasaría si...? (temporada 3)',tp:'animacion',d:'2024-12-22',f:5,y:null,u:'Realidades alternativas',dir:'Bryan Andrews',cast:['Jeffrey Wright'],
s:'Temporada final: el Vigilante se enfrenta a las consecuencias de haber intervenido en el multiverso.',ev:[],pc:'',ch:['vigilante'],rel:['twhatif']});
P({id:'p52',t:'Tu amigo y vecino Spider-Man',tp:'animacion',d:'2025-01-29',f:5,y:null,u:'Universo propio',dir:'Jeff Trammell (creador)',cast:['Hudson Thames','Colman Domingo'],
s:'Los primeros pasos de un Peter Parker de otra realidad, con Norman Osborn como mentor en lugar de Tony Stark.',ev:[],pc:'',ch:[],rel:[]});
P({id:'p53',t:'Capitán América: Brave New World',d:'2025-02-14',f:5,y:2027,dir:'Julius Onah',cast:['Anthony Mackie','Harrison Ford','Danny Ramirez','Tim Blake Nelson','Giancarlo Esposito'],
s:'Sam Wilson, ya como Capitán América, se ve atrapado en una conspiración contra el presidente Thaddeus Ross, mientras las potencias se disputan el adamantium hallado en la Isla Celestial.',
ev:['Samuel Sterns, el Líder, manipula a Isaiah Bradley','Ross se transforma en Hulk Rojo','Sam decide volver a reunir a los Vengadores'],
pc:'Desde prisión, Sterns advierte a Sam de que vienen otros mundos.',ch:['sam','ross','joaquin','lider','isaiah'],rel:['i_hulkrojo','l_tiamut']});
P({id:'p54',t:'Daredevil: Born Again',tp:'serie',d:'2025-03-04',f:5,y:2026,dir:'Justin Benson y Aaron Moorhead, Michael Cuesta, Jeffrey Nachmanoff',cast:['Charlie Cox','Vincent D\'Onofrio','Jon Bernthal','Margarita Levieva'],
s:'Tras la muerte de Foggy, Matt Murdock cuelga el traje. Mientras, Wilson Fisk se convierte en alcalde de Nueva York y declara la guerra a los vigilantes.',
ev:['Muerte de Foggy Nelson','Fisk es elegido alcalde','Matt vuelve a ser Daredevil y empieza a organizar una resistencia'],
pc:'El Castigador logra escapar de su encierro.',ch:['daredevil','kingpin','punisher'],rel:['l_nuevayork']});
P({id:'p55',t:'Thunderbolts*',d:'2025-05-02',f:5,y:2027,dir:'Jake Schreier',cast:['Florence Pugh','Sebastian Stan','David Harbour','Wyatt Russell','Hannah John-Kamen','Lewis Pullman','Julia Louis-Dreyfus'],
s:'Valentina intenta deshacerse de sus agentes incómodos. Yelena, Bucky, Alexei, John Walker y Fantasma se unen a la fuerza y descubren a Bob, un hombre con un poder inmenso... y un lado oscuro.',
ev:['Muerte de Taskmaster','Vacío cubre Nueva York de sombras','El grupo salva a Bob de su oscuridad','Valentina los presenta como los Nuevos Vengadores'],
pc:'Un año después, los Nuevos Vengadores detectan una nave de otra dimensión que entra en su realidad.',ch:['yelena','bucky','alexei','walker','ghost','taskmaster','bob','valentina'],rel:['g_thunderbolts','i_vacio','t828']});
P({id:'p56',t:'Ironheart',tp:'serie',d:'2025-06-24',f:5,y:2026,dir:'Sam Bailey y Angela Barnes',cast:['Dominique Thorne','Anthony Ramos','Sacha Baron Cohen'],
s:'Riri Williams vuelve a Chicago tras ser expulsada del MIT y se alía con Parker Robbins, The Hood, para financiar su armadura. Pronto la tecnología choca con la magia.',
ev:['Riri construye su nueva armadura','Mefisto aparece y hace un trato'],pc:'',ch:['riri','hood','mefisto'],rel:[]});
P({id:'p57',t:'Los 4 Fantásticos: Primeros pasos',d:'2025-07-25',f:6,y:null,u:'Tierra-828',dir:'Matt Shakman',cast:['Pedro Pascal','Vanessa Kirby','Joseph Quinn','Ebon Moss-Bachrach','Julia Garner','Ralph Ineson'],
s:'En Tierra-828, un mundo retrofuturista de los años 60, Reed, Sue, Johnny y Ben son los únicos héroes del planeta. Galactus y su heraldo, Estela Plateada, llegan para devorarlo y Galactus exige al hijo que espera Sue.',
ev:['Nace Franklin Richards','Toda la Tierra coopera para tender una trampa a Galactus','Galactus es enviado lejos a través de un portal'],
pc:'Sue le lee un cuento a Franklin y una figura con capa verde aparece junto al niño: el Doctor Muerte.',ch:['reed','sue','johnny','ben','galactus','estela','franklin','doom'],rel:['t828','g_4f','i_galactus']});
P({id:'p58',t:'Eyes of Wakanda',tp:'animacion',d:'2025-08-01',f:5,y:null,u:'A lo largo de la historia',dir:'Todd Harris',cast:['Winnie Harlow','Cress Williams'],
s:'Los Hatut Zeraze, espías de Wakanda, recuperan artefactos de vibranio robados a lo largo de la historia, desde la Edad del Bronce hasta el siglo XX.',ev:[],pc:'',ch:[],rel:['g_wakanda','o_vibranio']});
P({id:'p59',t:'Marvel Zombies',tp:'animacion',d:'2025-09-24',f:5,y:null,u:'Realidad de ¿Qué pasaría si...?',dir:'Bryan Andrews',cast:['Iman Vellani','Hailee Steinfeld','Florence Pugh'],
s:'En una realidad donde una plaga zombi ha convertido a los héroes, Kamala, Kate, Yelena y otros supervivientes buscan una cura.',ev:[],pc:'',ch:['kamala','kate','yelena'],rel:['twhatif']});
/* ---- Fase 6 (2026) ---- */
P({id:'p60',t:'Wonder Man',tp:'serie',d:'2026-01-27',f:6,y:null,u:'Fecha interna por confirmar',part:true,dir:'Destin Daniel Cretton (creada por Andrew Guest)',cast:['Yahya Abdul-Mateen II','Ben Kingsley'],
s:'Simon Williams, un actor que quiere conseguir el papel de Wonder Man para triunfar en Hollywood, se encuentra con el caos de la industria. Le acompaña Trevor Slattery, el falso Mandarín.',ev:[],pc:'',ch:['simon','trevor'],rel:['i_wondercancel']});
P({id:'p61',t:'Daredevil: Born Again (temporada 2)',tp:'serie',d:'2026-03-24',f:6,y:null,u:'Fecha interna por confirmar',part:true,dir:'Dario Scardapane (showrunner)',cast:['Charlie Cox','Vincent D\'Onofrio','Krysten Ritter','Jon Bernthal'],
s:'Matt Murdock y su resistencia continúan su lucha contra el alcalde Fisk. Jessica Jones regresa.',ev:[],pc:'',ch:['daredevil','kingpin','punisher'],rel:['p54']});
P({id:'p62',t:'The Punisher: One Last Kill',tp:'especial',d:'2026-05-12',f:6,y:null,u:'Fecha interna por confirmar',part:true,dir:'Especial de Marvel Television',cast:['Jon Bernthal'],
s:'Especial protagonizado por Frank Castle, el Castigador, ligado a Daredevil: Born Again.',ev:[],pc:'',ch:['punisher'],rel:['p54','p61']});
P({id:'p63',t:'Spider-Man: Brand New Day',d:'2026-07-31',f:6,y:null,u:'Fecha interna por confirmar',part:true,dir:'Destin Daniel Cretton',cast:['Tom Holland','Zendaya','Sadie Sink','Jacob Batalon','Jon Bernthal','Mark Ruffalo','Michael Mando'],
s:'Años después de que el mundo olvidara quién es, un Peter Parker ya adulto sigue siendo Spider-Man por su cuenta en Nueva York. Se cruzará con el Castigador, Hulk y villanos como el Escorpión.',ev:[],pc:'',ch:['peter','punisher','hulk','mj','ned'],rel:['p32','i_bnd']});
P({id:'p64',t:'VisionQuest',tp:'serie',d:'2026-10-13',f:6,y:null,u:'Fecha interna por confirmar',part:true,dir:'Terry Matalas (creador)',cast:['Paul Bettany'],
s:'Visión, el Visión Blanco que escapó de Westview, explora quién es y qué significa ser humano.',ev:[],pc:'',ch:['vision'],rel:['p24']});
P({id:'p65',t:'Vengadores: Doomsday',d:'2026-12-18',es:'2026-12-17',f:6,y:null,u:'Próximo estreno',up:true,dir:'Anthony y Joe Russo',cast:['Robert Downey Jr.','Chris Evans','Chris Hemsworth','Anthony Mackie','Pedro Pascal','Florence Pugh','Letitia Wright','Paul Rudd','Simu Liu','Tom Hiddleston','Patrick Stewart','Ian McKellen'],
s:'Próximo estreno. Los Vengadores, los Thunderbolts, los Cuatro Fantásticos, Wakanda y los X-Men se enfrentan al Doctor Muerte. Steve Rogers regresa.',ev:[],pc:'',ch:['doom','steve','thor','sam','reed','yelena','shuri','scott','shangchi','loki','mbaku'],rel:['t828','t10005','g_vengadores','g_thunderbolts','g_4f']});

/* ---- Sujetos ---- */
const C=(o)=>DB.chars.push(Object.assign({pw:[],af:[],var:[],rl:[]},o));
C({id:'agatha',n:'Agatha Harkness',r:'Agatha Harkness',k:'villano',a:'Kathryn Hahn',d:'Bruja centenaria que se hizo pasar por vecina de Wanda en Westview para robarle su magia. Recorrió después el Camino de las Brujas.',pw:['Magia oscura','Absorción de poder'],rl:['wanda','billy','rio']});
C({id:'monica',n:'Monica Rambeau',r:'Monica Rambeau',k:'heroe',a:'Teyonah Parris',d:'Hija de la piloto María Rambeau. El Hex de Westview le dio poderes para percibir y controlar la energía. Acabó atrapada en otra realidad.',pw:['Absorción y manipulación de energía','Visión del espectro'],af:['g_sword'],rl:['carol','kamala','wanda']});
C({id:'walker',n:'Agente de EE. UU.',r:'John Walker',k:'antiheroe',a:'Wyatt Russell',d:'Soldado condecorado al que el gobierno dio el escudo. Tomó el suero, mató en público y fue repudiado. Después se unió a los Thunderbolts.',pw:['Suero del supersoldado','Entrenamiento militar'],af:['g_thunderbolts'],rl:['sam','bucky','valentina']});
C({id:'valentina',n:'Valentina Allegra de Fontaine',r:'Valentina Allegra de Fontaine',k:'secundario',a:'Julia Louis-Dreyfus',d:'Directora de la CIA que recluta a agentes descartables. Forma los Thunderbolts y los presenta como los Nuevos Vengadores.',pw:['Influencia política'],af:['g_thunderbolts'],rl:['yelena','walker','bob']});
C({id:'sharon',n:'Sharon Carter',r:'Sharon Carter',k:'antiheroe',a:'Emily VanCamp',d:'Sobrina nieta de Peggy y exagente de S.H.I.E.L.D. Tras huir, se convirtió en la misteriosa Power Broker de Madripoor.',pw:['Espionaje'],af:['g_shield'],rl:['steve','sam','peggy']});
C({id:'isaiah',n:'Isaiah Bradley',r:'Isaiah Bradley',k:'secundario',a:'Carl Lumbly',d:'Supersoldado de la guerra de Corea al que el gobierno encarceló y borró de la historia.',pw:['Suero del supersoldado'],rl:['sam']});
C({id:'mobius',n:'Mobius',r:'Mobius M. Mobius',k:'secundario',a:'Owen Wilson',d:'Analista de la Agencia de Variación Temporal y experto en variantes de Loki. Acaba siendo su mejor amigo.',pw:['Investigación'],af:['g_avt'],rl:['loki','sylvie','ravonna']});
C({id:'sylvie',n:'Sylvie',r:'Sylvie Laufeydottir',k:'antiheroe',a:'Sophia Di Martino',d:'Variante de Loki que pasó toda su vida huyendo de la AVT. Mató a El que permanece y desató el multiverso.',pw:['Encantamiento','Combate'],rl:['loki','mobius','elqueperm']});
C({id:'kang',n:'Kang el Conquistador',r:'Kang',k:'villano',a:'Jonathan Majors',d:'Variante de El que permanece desterrada por las demás al Reino Cuántico. Existen infinitas versiones de él.',pw:['Tecnología del siglo XXXI','Viaje en el tiempo'],af:['g_consejokang'],var:['elqueperm','timely'],rl:['janet','scott']});
C({id:'srtaminutos',n:'Señorita Minutos',r:'Señorita Minutos',k:'secundario',a:'Tara Strong (voz)',d:'Mascota animada e inteligencia artificial de la Agencia de Variación Temporal, al servicio de El que permanece.',pw:['IA de la AVT'],af:['g_avt'],rl:['elqueperm','loki']});
C({id:'ravonna',n:'Ravonna Renslayer',r:'Ravonna Renslayer',k:'antiheroe',a:'Gugu Mbatha-Raw',d:'Jueza y mando de la AVT. Al descubrir la verdad, busca respuestas por su cuenta.',pw:['Autoridad de la AVT'],af:['g_avt'],rl:['mobius','loki']});
C({id:'ob',n:'Ouroboros',r:'Ouroboros ("O.B.")',k:'secundario',a:'Ke Huy Quan',d:'Técnico de la AVT que repara cualquier cosa, autor del manual de la agencia.',pw:['Ingeniería temporal'],af:['g_avt'],rl:['loki','mobius']});
C({id:'yelena',n:'Yelena Belova',r:'Yelena Belova',k:'antiheroe',a:'Florence Pugh',d:'Viuda Negra criada como hermana de Natasha. Lidera los Thunderbolts.',pw:['Combate','Espionaje'],af:['g_thunderbolts'],rl:['natasha','alexei','clint','bob']});
C({id:'alexei',n:'Guardián Rojo',r:'Alexei Shostakov',k:'antiheroe',a:'David Harbour',d:'El supersoldado soviético que hizo de padre de Natasha y Yelena.',pw:['Suero soviético','Fuerza'],af:['g_thunderbolts'],rl:['yelena','natasha']});
C({id:'taskmaster',n:'Taskmaster',r:'Antonia Dreykov',k:'villano',a:'Olga Kurylenko',d:'Hija de Dreykov, convertida en arma capaz de copiar cualquier estilo de combate.',pw:['Memoria muscular fotográfica'],rl:['natasha']});
C({id:'ghost',n:'Fantasma',r:'Ava Starr',k:'antiheroe',a:'Hannah John-Kamen',d:'Atrapada en un desfase cuántico desde niña, puede atravesar la materia. Miembro de los Thunderbolts.',pw:['Intangibilidad'],af:['g_thunderbolts'],rl:['hank','scott']});
C({id:'bob',n:'Centinela',r:'Robert "Bob" Reynolds',k:'antiheroe',a:'Lewis Pullman',d:'Sujeto de un experimento con poderes casi divinos y un lado oscuro, Vacío, que oscurece Nueva York.',pw:['Fuerza y vuelo','Manipulación de la materia','Vacío'],af:['g_thunderbolts'],rl:['yelena','valentina']});
C({id:'vigilante',n:'El Vigilante',r:'Uatu',k:'cosmico',a:'Jeffrey Wright (voz)',d:'Ser cósmico que observa el multiverso con el juramento de no intervenir nunca. Lo rompe.',pw:['Observación del multiverso'],rl:['peggy','strange']});
C({id:'shangchi',n:'Shang-Chi',r:'Xu Shang-Chi',k:'heroe',a:'Simu Liu',d:'Maestro de artes marciales, hijo de Wenwu. Heredó los diez anillos.',pw:['Artes marciales','Los diez anillos'],af:['g_diez'],rl:['katy','xialing','wenwu','wong']});
C({id:'wenwu',n:'Wenwu',r:'Xu Wenwu',k:'villano',a:'Tony Leung',d:'Líder milenario de los Diez Anillos, el verdadero hombre tras la leyenda del Mandarín.',pw:['Los diez anillos','Longevidad'],af:['g_diez'],rl:['shangchi','xialing']});
C({id:'katy',n:'Katy',r:'Katy Chen',k:'secundario',a:'Awkwafina',d:'Mejor amiga de Shang-Chi, aparcacoches y arquera improvisada.',pw:['Tiro con arco'],rl:['shangchi']});
C({id:'xialing',n:'Xialing',r:'Xu Xialing',k:'antiheroe',a:'Meng\'er Zhang',d:'Hermana de Shang-Chi, que acaba al mando de los Diez Anillos.',pw:['Artes marciales','Dardo de cuerda'],af:['g_diez'],rl:['shangchi']});
C({id:'trevor',n:'Trevor Slattery',r:'Trevor Slattery',k:'secundario',a:'Ben Kingsley',d:'Actor británico que interpretó al falso Mandarín en Iron Man 3. Reaparece en Shang-Chi y Wonder Man.',pw:['Actuación'],rl:['simon','shangchi']});
C({id:'sersi',n:'Sersi',r:'Sersi',k:'heroe',a:'Gemma Chan',d:'Eterna que ama a la humanidad. Detiene la Emergencia de Tiamut.',pw:['Transmutación de la materia'],af:['g_eternos'],rl:['ikaris','arishem']});
C({id:'ikaris',n:'Ikaris',r:'Ikaris',k:'antiheroe',a:'Richard Madden',d:'El Eterno más poderoso, fiel a la misión de Arishem por encima de todo.',pw:['Vuelo','Rayos oculares'],af:['g_eternos'],rl:['sersi']});
C({id:'arishem',n:'Arishem',r:'Arishem el Juez',k:'cosmico',a:'David Kaye (voz)',d:'Celestial que creó a los Eternos para hacer nacer nuevos celestiales en planetas habitados.',pw:['Poder cósmico'],af:['g_eternos'],rl:['sersi']});
C({id:'kate',n:'Kate Bishop',r:'Kate Bishop',k:'heroe',a:'Hailee Steinfeld',d:'Joven arquera de Nueva York que se convierte en la nueva Ojo de Halcón.',pw:['Tiro con arco','Gimnasia'],rl:['clint','yelena','kamala']});
C({id:'kingpin',n:'Kingpin',r:'Wilson Fisk',k:'villano',a:'Vincent D\'Onofrio',d:'Señor del crimen de Nueva York que llega a ser alcalde de la ciudad.',pw:['Fuerza','Poder criminal y político'],rl:['daredevil','echo','kate']});
C({id:'echo',n:'Echo',r:'Maya Lopez',k:'antiheroe',a:'Alaqua Cox',d:'Luchadora sorda criada por Fisk. Rompe con él y descubre el poder de sus antepasadas choctaw.',pw:['Imitación de movimientos','Poder ancestral'],rl:['kingpin','daredevil']});
C({id:'mj',n:'MJ',r:'Michelle Jones-Watson',k:'secundario',a:'Zendaya',d:'Compañera y amor de Peter Parker, que tras el hechizo de Strange ya no lo recuerda.',pw:[],rl:['peter','ned']});
C({id:'ned',n:'Ned Leeds',r:'Ned Leeds',k:'secundario',a:'Jacob Batalon',d:'El mejor amigo de Peter, que descubre tener talento para la magia.',pw:['Portales (iniciado)'],rl:['peter','mj']});
C({id:'may',n:'Tía May',r:'May Parker',k:'secundario',a:'Marisa Tomei',d:'Tía de Peter. Su muerte le enseña que un gran poder conlleva una gran responsabilidad.',pw:[],rl:['peter','happy']});
C({id:'moonknight',n:'Moon Knight',r:'Marc Spector / Steven Grant',k:'antiheroe',a:'Oscar Isaac',d:'Exmercenario con trastorno de identidad disociativo, avatar del dios lunar Khonshu.',pw:['Fuerza y curación de Khonshu','Combate'],rl:['harrow']});
C({id:'harrow',n:'Arthur Harrow',r:'Arthur Harrow',k:'villano',a:'Ethan Hawke',d:'Antiguo avatar de Khonshu y fanático de la diosa Ammit.',pw:['Magia de Ammit'],rl:['moonknight']});
C({id:'america',n:'America Chavez',r:'America Chavez',k:'heroe',a:'Xochitl Gomez',d:'Joven que puede abrir portales entre universos, aunque al principio no los controla.',pw:['Viaje entre universos'],rl:['strange','wanda']});
C({id:'christine',n:'Christine Palmer',r:'Christine Palmer',k:'secundario',a:'Rachel McAdams',d:'Cirujana y antigua pareja de Stephen Strange. Su variante de Tierra-838 ayuda a Strange.',pw:[],rl:['strange']});
C({id:'mordo',n:'Mordo',r:'Karl Mordo',k:'antiheroe',a:'Chiwetel Ejiofor',d:'Antiguo compañero de Strange en Kamar-Taj que rechaza a los hechiceros. En Tierra-838 es Hechicero Supremo.',pw:['Artes místicas'],af:['g_kamartaj','g_illuminati'],rl:['strange']});
C({id:'kamala',n:'Ms. Marvel',r:'Kamala Khan',k:'heroe',a:'Iman Vellani',d:'Adolescente de Jersey City fan de Capitana Marvel. Su brazalete le da poderes de luz sólida.',pw:['Luz sólida','Agrandar el cuerpo'],rl:['carol','monica','kate']});
C({id:'gorr',n:'Gorr',r:'Gorr, el Carnicero de Dioses',k:'villano',a:'Christian Bale',d:'Padre que perdió a su hija y a su fe. La Necroespada lo convirtió en asesino de dioses.',pw:['Necroespada','Criaturas de sombra'],rl:['thor','jane']});
C({id:'shehulk',n:'She-Hulk',r:'Jennifer Walters',k:'heroe',a:'Tatiana Maslany',d:'Abogada y prima de Bruce Banner. Controla su forma de Hulk mejor que él.',pw:['Fuerza de Hulk','Derecho'],rl:['hulk','daredevil']});
C({id:'daredevil',n:'Daredevil',r:'Matt Murdock',k:'heroe',a:'Charlie Cox',d:'Abogado ciego con los sentidos potenciados, el Diablo de Hell\'s Kitchen.',pw:['Sentidos sobrehumanos','Combate'],rl:['kingpin','punisher','shehulk']});
C({id:'punisher',n:'El Castigador',r:'Frank Castle',k:'antiheroe',a:'Jon Bernthal',d:'Exmarine que hace justicia por su cuenta, sin piedad.',pw:['Armamento','Táctica militar'],rl:['daredevil','peter']});
C({id:'namor',n:'Namor',r:'K\'uk\'ulkan',k:'antiheroe',a:'Tenoch Huerta',d:'Rey de Talokan, mutante de cinco siglos de edad con tobillos alados.',pw:['Vuelo','Fuerza','Vida bajo el agua'],af:['g_talokan'],rl:['shuri']});
C({id:'riri',n:'Ironheart',r:'Riri Williams',k:'heroe',a:'Dominique Thorne',d:'Genio de 19 años que construye su propia armadura en el MIT.',pw:['Armadura','Ingeniería'],rl:['shuri','hood']});
C({id:'janet',n:'Janet van Dyne',r:'Janet van Dyne',k:'secundario',a:'Michelle Pfeiffer',d:'La Avispa original, atrapada treinta años en el Reino Cuántico.',pw:['Encogerse'],rl:['hank','hope','kang']});
C({id:'cassie',n:'Cassie Lang',r:'Cassie Lang',k:'heroe',a:'Kathryn Newton',d:'Hija de Scott, que construye su propio traje y se convierte en heroína.',pw:['Partículas Pym'],rl:['scott']});
C({id:'adam',n:'Adam Warlock',r:'Adam Warlock',k:'cosmico',a:'Will Poulter',d:'Ser creado por los Soberanos para destruir a los Guardianes, que acaba uniéndose a ellos.',pw:['Fuerza cósmica'],af:['g_guardianes'],rl:['rocket']});
C({id:'altoevo',n:'Alto Evolucionador',r:'Alto Evolucionador',k:'villano',a:'Chukwudi Iwuji',d:'Científico obsesionado con crear la sociedad perfecta. Creó a Rocket.',pw:['Ingeniería genética'],rl:['rocket']});
C({id:'giah',n:'G\'iah',r:'G\'iah',k:'antiheroe',a:'Emilia Clarke',d:'Hija de Talos que acaba con los poderes de la "Cosecha" de héroes y villanos.',pw:['Cambio de forma','Poderes de la Cosecha'],af:['g_skrull'],rl:['talos','fury']});
C({id:'gravik',n:'Gravik',r:'Gravik',k:'villano',a:'Kingsley Ben-Adir',d:'Skrull radical que quiere quedarse con la Tierra.',pw:['Cambio de forma','Poderes de la Cosecha'],af:['g_skrull'],rl:['talos','fury']});
C({id:'darbenn',n:'Dar-Benn',r:'Dar-Benn',k:'villano',a:'Zawe Ashton',d:'Líder kree que culpa a Carol de la ruina de su mundo.',pw:['Brazalete cuántico'],af:['g_kree'],rl:['carol']});
C({id:'deadpool',n:'Deadpool',r:'Wade Wilson',k:'antiheroe',a:'Ryan Reynolds',d:'Mercenario bocazas e inmortal de Tierra-10005, que sabe que está en una película.',pw:['Regeneración','Romper la cuarta pared'],rl:['lobezno','paradox']});
C({id:'lobezno',n:'Lobezno',r:'Logan',k:'antiheroe',a:'Hugh Jackman',d:'Mutante con garras de adamantium. Deadpool recluta a "el peor Lobezno" de otra Tierra.',pw:['Garras de adamantium','Regeneración'],rl:['deadpool','cassandra']});
C({id:'cassandra',n:'Cassandra Nova',r:'Cassandra Nova',k:'villano',a:'Emma Corrin',d:'Hermana gemela de Charles Xavier, reina del Vacío.',pw:['Telepatía','Telequinesis'],rl:['deadpool','lobezno']});
C({id:'paradox',n:'Paradox',r:'Sr. Paradox',k:'villano',a:'Matthew Macfadyen',d:'Agente de la AVT que quiere acelerar el fin de Tierra-10005.',pw:['Tecnología de la AVT'],af:['g_avt'],rl:['deadpool']});
C({id:'billy',n:'Billy Maximoff',r:'Billy Maximoff ("Teen")',k:'heroe',a:'Joe Locke',d:'Hijo de Wanda que renació en otro cuerpo tras deshacerse Westview.',pw:['Magia','Telepatía'],rl:['wanda','agatha']});
C({id:'rio',n:'Muerte',r:'Rio Vidal',k:'cosmico',a:'Aubrey Plaza',d:'La personificación de la Muerte, antigua amante de Agatha.',pw:['Muerte'],rl:['agatha','billy']});
C({id:'ross',n:'Hulk Rojo',r:'Thaddeus Ross',k:'antiheroe',a:'William Hurt / Harrison Ford',d:'General que persiguió a Hulk, después secretario de Estado y presidente de EE. UU. Se transforma en Hulk Rojo.',pw:['Fuerza de Hulk'],rl:['hulk','sam','lider']});
C({id:'joaquin',n:'Falcon (Joaquín Torres)',r:'Joaquín Torres',k:'heroe',a:'Danny Ramirez',d:'Aviador que hereda las alas de Sam y se convierte en el nuevo Falcon.',pw:['Alas'],rl:['sam']});
C({id:'lider',n:'El Líder',r:'Samuel Sterns',k:'villano',a:'Tim Blake Nelson',d:'Científico que, expuesto a la sangre de Banner, desarrolló una mente prodigiosa.',pw:['Superintelecto'],rl:['ross','sam']});
C({id:'hood',n:'The Hood',r:'Parker Robbins',k:'villano',a:'Anthony Ramos',d:'Ladrón que viste una capucha mística que le da poderes.',pw:['Capucha mística'],rl:['riri','mefisto']});
C({id:'mefisto',n:'Mefisto',r:'Mefisto',k:'cosmico',a:'Sacha Baron Cohen',d:'Ser demoníaco que hace tratos a cambio de un alto precio.',pw:['Magia infernal'],rl:['riri','hood']});
C({id:'reed',n:'Mister Fantástico',r:'Reed Richards',k:'heroe',a:'Pedro Pascal',d:'El científico más brillante de Tierra-828, capaz de estirar su cuerpo.',pw:['Elasticidad','Intelecto'],af:['g_4f'],rl:['sue','franklin','doom']});
C({id:'sue',n:'Mujer Invisible',r:'Sue Storm',k:'heroe',a:'Vanessa Kirby',d:'Líder del grupo y madre de Franklin. Puede volverse invisible y crear campos de fuerza.',pw:['Invisibilidad','Campos de fuerza'],af:['g_4f'],rl:['reed','johnny','franklin']});
C({id:'johnny',n:'Antorcha Humana',r:'Johnny Storm',k:'heroe',a:'Joseph Quinn',d:'Hermano de Sue, capaz de envolverse en llamas y volar.',pw:['Fuego','Vuelo'],af:['g_4f'],rl:['sue','estela']});
C({id:'ben',n:'La Cosa',r:'Ben Grimm',k:'heroe',a:'Ebon Moss-Bachrach',d:'Piloto con el cuerpo convertido en roca naranja.',pw:['Fuerza','Resistencia'],af:['g_4f'],rl:['reed']});
C({id:'galactus',n:'Galactus',r:'Galactus',k:'cosmico',a:'Ralph Ineson',d:'Devorador de mundos que necesita consumir planetas para sobrevivir.',pw:['Poder cósmico'],rl:['estela','franklin']});
C({id:'estela',n:'Estela Plateada',r:'Shalla-Bal',k:'cosmico',a:'Julia Garner',d:'Heraldo de Galactus, que recorre el cosmos buscando mundos para él.',pw:['Poder cósmico','Viaje espacial'],rl:['galactus','johnny']});
C({id:'franklin',n:'Franklin Richards',r:'Franklin Richards',k:'secundario',a:'Bebé',d:'Hijo de Reed y Sue, con un poder cósmico que atrae a Galactus y al Doctor Muerte.',pw:['Poder cósmico latente'],af:['g_4f'],rl:['sue','reed','doom']});
C({id:'doom',n:'Doctor Muerte',r:'Victor von Doom',k:'villano',a:'Robert Downey Jr.',d:'Monarca y hechicero-científico. Aparece junto a Franklin al final de Primeros pasos y es el gran enemigo de Vengadores: Doomsday.',pw:['Ciencia','Hechicería'],rl:['reed','franklin']});
C({id:'simon',n:'Wonder Man',r:'Simon Williams',k:'heroe',a:'Yahya Abdul-Mateen II',d:'Actor que quiere ser Wonder Man en el cine... y que tiene poderes de verdad.',pw:['Energía iónica'],rl:['trevor']});

/* ---- variantes nuevas ---- */
DB.variants.push(
{id:'elqueperm',of:'kang',n:'El que permanece',r:'Ciudadela del Fin del Tiempo',d:'La variante que creó la AVT y podaba ramas para evitar la guerra entre sus versiones. Sylvie lo mata y desata el multiverso.',m:'m_libre'},
{id:'timely',of:'kang',n:'Victor Timely',r:'Rama de 1868-1901',d:'Inventor del siglo XIX que se convertirá en El que permanece. Loki y Mobius le siguen la pista.',m:'m_libre'},
{id:'capcarter',of:'peggy',n:'Capitana Carter',r:'¿Qué pasaría si...?',d:'Variante en la que Peggy toma el suero del supersoldado. Forma parte de los Guardianes del Multiverso y los Illuminati de 838 tienen su propia versión.',m:'m_libre'},
{id:'strangesup',of:'strange',n:'Strange Supremo',r:'¿Qué pasaría si...?',d:'Un Strange que pierde a Christine y destruye su universo intentando salvarla.',m:'m_libre'},
{id:'strange838',of:'strange',n:'Strange de Tierra-838',r:'Tierra-838',d:'Miembro de los Illuminati, ejecutado por los suyos por haber provocado una incursión.',m:'m_libre'},
{id:'peter2',of:'peter',n:'Peter-Dos',r:'Otro universo',d:'El Spider-Man de Tobey Maguire, que ayuda en No Way Home.',m:'m_hechizo'},
{id:'peter3',of:'peter',n:'Peter-Tres',r:'Otro universo',d:'El Spider-Man de Andrew Garfield, que salva a MJ como no pudo salvar a Gwen.',m:'m_hechizo'},
{id:'lokis',of:'loki',n:'Otros Lokis',r:'El Vacío',d:'Loki Clásico, Kid Loki, Loki Fanfarrón y Loki Cocodrilo, variantes que la AVT arrojó al Vacío.',m:'m_libre'}
);
const F=id=>DB.chars.find(c=>c.id===id);
F('loki').var.push('sylvie','lokis');F('kang').var=['elqueperm','timely'];F('peggy').var.push('capcarter');F('strange').var.push('strangesup','strange838');F('peter').var.push('peter2','peter3');
F('sam').d+=' Tras recibir el escudo en Falcon y el Soldado de Invierno, es el nuevo Capitán América.';
F('wanda').d+=' En WandaVision se convierte en la Bruja Escarlata; en el multiverso de la locura la corrompe el Darkhold.';
F('loki').d+=' En la serie Loki, la variante de 2012 acaba en el trono del fin del tiempo sosteniendo el multiverso: Yggdrasil.';
F('vision').d+=' El Visión Blanco escapa de Westview y protagoniza VisionQuest (2026).';
F('jane').d+=' En Thor: Love and Thunder empuña Mjolnir como la Poderosa Thor.';
F('shuri').d+=' Tras la muerte de T\'Challa, se convierte en la nueva Black Panther.';
F('tchalla').d+=' Tras su fallecimiento, Wakanda Forever le rinde homenaje.';
F('peter').d+=' Tras No Way Home, el mundo entero olvida quién es Peter Parker.';
F('gamora').d+=' La Gamora de 2014 acaba uniéndose a los Saqueadores.';

/* ---- organizaciones ---- */
DB.orgs.push(
{id:'g_sword',n:'S.W.O.R.D.',k:'Agencia',d:'Agencia de defensa sobrehumana que intentó reactivar a Visión en Westview.',obj:'Vigilancia de amenazas',m:['monica','vision'],rel:['i_westview']},
{id:'g_eternos',n:'Eternos',k:'Raza',d:'Seres sintéticos e inmortales creados por los celestiales y enviados a la Tierra hace 7.000 años.',obj:'Preparar la Emergencia de un celestial',m:['sersi','ikaris','arishem'],rel:['i_emergencia']},
{id:'g_illuminati',n:'Illuminati',k:'Consejo',d:'Consejo de héroes de Tierra-838: Mordo, Capitana Carter, Black Bolt, María Rambeau, Reed Richards y el profesor Xavier.',obj:'Proteger su realidad',m:['mordo','capcarter','strange838'],rel:['t838']},
{id:'g_thunderbolts',n:'Thunderbolts* (Nuevos Vengadores)',k:'Equipo',d:'Grupo de antihéroes reunido a su pesar por Valentina, que lo presenta como los Nuevos Vengadores.',obj:'Lo que diga Valentina... o no',m:['yelena','bucky','alexei','walker','ghost','bob'],rel:['i_vacio']},
{id:'g_4f',n:'Los 4 Fantásticos',k:'Equipo',d:'Los grandes héroes de Tierra-828, la familia de Reed, Sue, Johnny y Ben.',obj:'Proteger su mundo',m:['reed','sue','johnny','ben','franklin'],rel:['t828','i_galactus']},
{id:'g_talokan',n:'Talokan',k:'Nación',d:'Civilización submarina de origen maya, gobernada por Namor y rica en vibranio.',obj:'Permanecer oculta',m:['namor'],rel:['l_talokan','g_wakanda']},
{id:'g_consejokang',n:'Consejo de los Kang',k:'Consejo',d:'Asamblea de miles de variantes de Kang que se reúne tras Quantumanía.',obj:'Conquistar el multiverso',m:['kang'],rel:['elqueperm','timely']}
);
const O=id=>DB.orgs.find(o=>o.id===id);
O('g_avt').k='Agencia temporal';O('g_avt').d='Organización burocrática del fin del tiempo que vigilaba la Línea Temporal Sagrada y podaba las ramas no autorizadas. En Loki se descubre que la creó El que permanece y que sus agentes son variantes. Tras la destrucción del Telar, sigue vigilando un multiverso libre (Deadpool y Lobezno).';
O('g_avt').m=['mobius','ravonna','ob','srtaminutos','paradox','loki2012'];
O('g_vengadores').d+=' En Brave New World, Sam decide reunirlos de nuevo.';

/* ---- inventario ---- */
DB.places.push(
{id:'l_westview',k:'lugar',n:'Westview',d:'Pueblo de Nueva Jersey que Wanda convirtió en una comedia televisiva con el Hex.',rel:['p24','p50']},
{id:'l_ciudadela',k:'lugar',n:'Ciudadela del Fin del Tiempo',d:'Castillo donde vivía El que permanece y donde está ahora el trono de Loki.',rel:['p26','p45','ttelar']},
{id:'l_talo',k:'lugar',n:'Ta Lo',d:'Aldea mística oculta, hogar de dragones y de la familia materna de Shang-Chi.',rel:['p29']},
{id:'l_talokan',k:'lugar',n:'Talokan',d:'El reino submarino de Namor.',rel:['p40','g_talokan']},
{id:'l_wundagore',k:'lugar',n:'Monte Wundagore',d:'Templo de la Bruja Escarlata, donde se guardaba el Darkhold.',rel:['p34','o_darkhold']},
{id:'l_tiamut',k:'lugar',n:'Isla Celestial',d:'El cuerpo petrificado del celestial Tiamut en el Índico, rico en adamantium.',rel:['p30','p53']},
{id:'o_darkhold',k:'objeto',n:'Darkhold',d:'Libro de los condenados que corrompe a quien lo usa. Wanda lo destruye.',rel:['p24','p34','l_wundagore']},
{id:'o_anillos',k:'objeto',n:'Los diez anillos',d:'Brazaletes de origen desconocido que dieron a Wenwu mil años de poder.',rel:['p29','g_diez']},
{id:'o_brazalete',k:'objeto',n:'Brazalete de Kamala',d:'Reliquia familiar que despertó los poderes de Ms. Marvel. Su pareja la tiene Dar-Benn.',rel:['p35','p46']},
{id:'o_tempad',k:'objeto',n:'TemPad',d:'Dispositivo de la AVT para abrir puertas temporales y viajar por la línea del tiempo.',rel:['g_avt','p26','p45']},
{id:'o_acelerador',k:'objeto',n:'Acelerador de tiempo',d:'Máquina de Paradox para borrar Tierra-10005 de golpe.',rel:['p49']},
{id:'o_brazaletemj',k:'objeto',n:'Caja de Macchina di Kadavus',d:'Artefacto en el que Strange intenta encerrar su hechizo fallido en No Way Home.',rel:['p32']},
{id:'v_quinjet2',k:'vehiculo',n:'Nave de los 4 Fantásticos',d:'La Excelsior, nave de Tierra-828 con la que los Fantásticos viajan al encuentro de Galactus.',rel:['p57','g_4f']}
);

/* ---- incidencias ---- */
DB.incidents.push(
{id:'i_nacmult',lv:5,n:'Nacimiento del multiverso',y:0,d:'Sylvie mata a El que permanece: la Línea Temporal Sagrada se ramifica sin control.',rel:['p26','sylvie','elqueperm','m_libre']},
{id:'i_telar',lv:5,n:'Destrucción del Telar Temporal',y:0,d:'El Telar no soporta las ramas infinitas y estalla. Loki lo sustituye y nace Yggdrasil.',rel:['p45','ttelar','loki']},
{id:'i_incursion',lv:5,n:'Incursiones',y:2024,d:'Choques entre universos que destruyen realidades enteras. Tierra-838 casi sufre una.',rel:['p34','t838']},
{id:'i_galactus',lv:5,n:'Llegada de Galactus',y:0,d:'El devorador de mundos llega a Tierra-828 y exige al hijo de Sue.',rel:['p57','galactus','t828']},
{id:'i_westview',lv:4,n:'El Hex de Westview',y:2023,d:'Wanda reescribe la realidad de todo un pueblo durante semanas.',rel:['p24','wanda','l_westview']},
{id:'i_hechizo',lv:4,n:'Hechizo de olvido',y:2024,d:'El hechizo de Strange falla, abre grietas en el multiverso y obliga a que el mundo olvide a Peter.',rel:['p32','m_hechizo','peter']},
{id:'i_emergencia',lv:4,n:'Emergencia de Tiamut',y:2024,d:'Un celestial casi nace desde el núcleo de la Tierra. Sersi lo detiene.',rel:['p30','l_tiamut']},
{id:'i_10005',lv:4,n:'Muerte de Tierra-10005',y:0,d:'Sin su ser ancla, Lobezno, la Tierra de Deadpool empieza a desaparecer.',rel:['p49','t10005']},
{id:'i_vacio',lv:4,n:'Sombras de Vacío',y:2027,d:'El lado oscuro de Bob absorbe a la gente de Nueva York en sombras.',rel:['p55','bob']},
{id:'i_hulkrojo',lv:3,n:'Hulk Rojo en Washington',y:2027,d:'El presidente Ross se transforma en Hulk Rojo durante un acto oficial.',rel:['p53','ross']},
{id:'i_monica',lv:3,n:'Monica, perdida en otra Tierra',y:2026,d:'Al cerrar una grieta, Monica acaba en una realidad con X-Men.',rel:['p46','monica']},
{id:'i_musical',lv:1,n:'Rogers: The Musical',y:2024,d:'Un musical de Broadway sobre la Batalla de Nueva York. Clint no lo soporta.',rel:['p31','i_nuevayork']},
{id:'i_cameoDD',lv:1,n:'Daredevil, abogado invitado',y:2025,d:'Matt Murdock se cruza con She-Hulk en los juzgados y en una fiesta.',rel:['p38','daredevil']},
{id:'i_bacon',lv:1,n:'El secuestro de Kevin Bacon',y:2025,d:'Para los Guardianes, Kevin Bacon es el mayor héroe de la Tierra.',rel:['p41']},
{id:'i_wondercancel',lv:1,n:'Registro de Tierra-1218: Wonder Man',y:0,d:'En el mundo real, la serie se estrenó el 27 de enero de 2026 y fue cancelada tras una temporada.',rel:['p60','t1218']},
{id:'i_bnd',lv:1,n:'Registro de Tierra-1218: récord de Spider-Man',y:0,d:'Brand New Day firmó el mejor estreno de la historia del cine en España y el segundo mejor estreno mundial, solo por detrás de Endgame.',rel:['p63','t1218']}
);

/* ---- ramas y Tierras ---- */
DB.branches.push(
{id:'m_libre',n:'Multiverso libre',y:2025,c:'Abierta',d:'Desde la muerte de El que permanece las ramas crecen sin poda. Loki las sostiene desde el fin del tiempo: Yggdrasil.',rel:['i_nacmult','i_telar','ttelar']},
{id:'m_hechizo',n:'Grietas del hechizo',y:2024,c:'Cerrada',d:'El hechizo de No Way Home atrae a visitantes de otros universos. Se cierra cuando el mundo olvida a Peter.',rel:['i_hechizo','peter2','peter3']}
);
DB.earths.push({id:'t828',n:'Tierra-828',r:'Los 4 Fantásticos',d:'Un mundo retrofuturista de estética años 60, hogar de los 4 Fantásticos. Al final de Thunderbolts*, su nave entra en Tierra-616.',rel:['p57','g_4f','p55']});
DB.earths.find(e=>e.id==='t10005').d='El universo de los X-Men de Fox y de Deadpool, salvado en Deadpool y Lobezno (2024). Será el próximo archivo del terminal.';

/* ---- TIV ---- */
DB.tivLines.dept.films='Archivo de producciones: películas, series y especiales de las sagas del Infinito y del Multiverso. Filtre por saga, fase o tipo.';
DB.tivLines.idle[2]='He archivado todas las producciones del UCM. Sin quejarme. Bueno, un poco.';

/* ===== Bandas sonoras y dudas resueltas ===== */
/* Sellos: C = Canon (en pantalla) · O = Oficial (Marvel / Disney+) · K = Creadores (declaraciones) · D = Disputado · R = Producción (Tierra-1218) */
const MUS={p01:'Ramin Djawadi',p02:'Craig Armstrong',p03:'John Debney',p04:'Patrick Doyle',p05:'Alan Silvestri',p06:'Alan Silvestri',p07:'Brian Tyler',p08:'Brian Tyler',p09:'Henry Jackman',p10:'Tyler Bates',p11:'Brian Tyler y Danny Elfman',p12:'Christophe Beck',p13:'Henry Jackman',p14:'Michael Giacchino',p15:'Tyler Bates',p16:'Michael Giacchino',p17:'Mark Mothersbaugh',p18:'Ludwig Göransson',p19:'Alan Silvestri',p20:'Christophe Beck',p21:'Pinar Toprak',p22:'Alan Silvestri',p23:'Michael Giacchino',
p24:'Christophe Beck; canciones de Kristen Anderson-Lopez y Robert Lopez',p25:'Henry Jackman',p26:'Natalie Holt',p27:'Lorne Balfe',p28:'Laura Karpman',p29:'Joel P. West',p30:'Ramin Djawadi',p31:'Christophe Beck y Michael Paraskevas',p32:'Michael Giacchino',p33:'Hesham Nazih',p34:'Danny Elfman',p35:'Laura Karpman',p36:'Michael Giacchino y Nami Melumad',p37:'Daniele Luppi',p38:'Amie Doherty',p39:'Michael Giacchino',p40:'Ludwig Göransson',p41:'John Murphy',
p42:'Christophe Beck',p43:'John Murphy',p44:'Kris Bowers',p45:'Natalie Holt',p46:'Laura Karpman',p47:'Laura Karpman y Nora Kroll-Rosenbaum',p48:'Dave Porter',p49:'Rob Simonsen',p50:'Christophe Beck, Michael Paraskevas, Kristen Anderson-Lopez y Robert Lopez',p51:'Laura Karpman y Nora Kroll-Rosenbaum',p52:'Leo Birenberg y Zach Robinson',p53:'Laura Karpman',p54:'The Newton Brothers',p55:'Son Lux',p56:'Dara Taylor',p57:'Michael Giacchino',p58:'Hesham Nazih',p59:'Laura Karpman y Nora Kroll-Rosenbaum',p60:'Joel P. West',p61:'The Newton Brothers',p62:'Kris Bowers',p63:'Michael Giacchino',p64:'Mick Giacchino',p65:'Alan Silvestri'};
const MUSNOTE={p06:'El tema de los Vengadores de Silvestri vuelve en Infinity War y Endgame.',p10:'La "Awesome Mix Vol. 1" de la madre de Quill es parte de la historia.',p15:'Continúa con la "Awesome Mix Vol. 2".',p18:'Ludwig Göransson ganó el Óscar a la mejor banda sonora original por esta película.',p22:'Silvestri cierra la saga con el tema "Portals" en la batalla final.',p24:'Cada episodio imita la música de una época de la televisión.',p26:'Natalie Holt usa un theremín para el sonido del tiempo y de la AVT.',p45:'Natalie Holt vuelve a componer la segunda temporada.',p50:'Las canciones del Camino de las Brujas son de los Lopez, autores de "Agatha All Along" de WandaVision.'};
const FAQ={
p01:[['¿Por qué aparece Nick Fury al final?','Para presentarle a Tony la Iniciativa Vengadores: es el primer paso del universo compartido.','C'],['¿Los Diez Anillos son los mismos de Shang-Chi?','Sí. En Shang-Chi se revela que la organización la dirige desde hace mil años Wenwu, el verdadero hombre tras la leyenda del Mandarín.','C'],['¿Por qué Rhodey cambia de actor?','Terrence Howard lo interpretó en Iron Man; desde Iron Man 2 lo hace Don Cheadle.','R']],
p02:[['¿Por qué Hulk tiene otro actor después?','Edward Norton fue Bruce Banner en esta película; desde Los Vengadores lo interpreta Mark Ruffalo. El personaje es el mismo.','R'],['¿Esta película sigue siendo canon?','Sí. Abominación vuelve en Shang-Chi y She-Hulk, Ross se convierte en Hulk Rojo y Samuel Sterns reaparece como el Líder en Brave New World.','C']],
p03:[['¿Qué es el elemento que crea Tony?','Un elemento nuevo que sustituye al paladio de su reactor, que le estaba envenenando. Lo crea a partir de un diseño escondido por su padre, Howard.','C'],['¿Qué pinta el martillo del final?','Es Mjolnir, en Nuevo México: enlaza con Thor.','C']],
p04:[['¿Por qué Loki se vuelve contra Thor?','Descubre que es un gigante de hielo adoptado por Odín y quiere demostrar que merece el trono.','C'],['¿Quién es el arquero de la base?','Clint Barton, Ojo de Halcón, en su primera aparición.','C']],
p05:[['¿Cómo sobrevive Steve hasta hoy?','Estrella su avión en el Ártico y queda congelado casi setenta años. S.H.I.E.L.D. lo encuentra y despierta en el presente.','C'],['¿Qué le pasa a Cráneo Rojo?','El Teseracto lo transporta a Vormir, donde queda como guardián de la Gema del Alma. Se revela en Infinity War.','C'],['¿Bucky murió en el tren?','No. HYDRA lo recupera y lo convierte en el Soldado de Invierno.','C']],
p06:[['¿De dónde saca Loki el cetro?','Se lo da Thanos. Dentro está la Gema de la Mente.','C'],['¿Quién sonríe en la escena poscréditos?','Thanos, que estaba detrás de la invasión chitauri.','C'],['¿Coulson muere de verdad?','En el cine, sí. La serie Agentes de S.H.I.E.L.D. lo trajo de vuelta, pero Marvel Studios no la ha integrado con claridad en su línea temporal oficial.','D']],
p07:[['¿El Mandarín era real?','El de esta película era Trevor Slattery, un actor contratado por Killian. El verdadero líder de los Diez Anillos es Wenwu (Shang-Chi).','C'],['¿Por qué Tony tiene ataques de ansiedad?','Por el trauma de cruzar el portal en la Batalla de Nueva York.','C']],
p08:[['¿Qué es el Éter?','La Gema de la Realidad en forma líquida. Se dice en la escena poscréditos.','C'],['¿Loki muere aquí?','No: finge su muerte y suplanta a Odín. Se descubre en Ragnarok.','C']],
p09:[['¿Cómo sobrevivió HYDRA?','Arnim Zola entró en S.H.I.E.L.D. tras la guerra y la fue infiltrando desde dentro durante décadas.','C'],['¿Por qué Fury finge su muerte?','Para poder actuar contra HYDRA sin que sepan que sigue vivo.','C']],
p10:[['¿Qué hay en el walkman de Quill?','La "Awesome Mix Vol. 1", la cinta que le grabó su madre.','C'],['¿Por qué Quill aguanta la Gema del Poder?','Porque es medio celestial, hijo de Ego. Se revela en el Vol. 2.','C']],
p11:[['¿Cómo nace Ultrón?','Tony y Bruce usan la Gema de la Mente del cetro de Loki para crear una inteligencia artificial de defensa.','C'],['¿Qué es exactamente Visión?','La mezcla de J.A.R.V.I.S., el cuerpo de vibranio que preparaba Ultrón y la Gema de la Mente.','C'],['¿Adónde se va Hulk al final?','Huye en un Quinjet y acaba en Sakaar, como se ve en Ragnarok.','C']],
p12:[['¿Qué es el Reino Cuántico?','Una dimensión subatómica donde el tiempo funciona distinto. Será la clave del viaje temporal de Endgame.','C'],['¿Por qué se pelea con Falcon?','Scott tiene que robar un dispositivo de un almacén que resulta ser el complejo de los Vengadores.','C']],
p13:[['¿Qué son los Acuerdos de Sokovia?','Un tratado de la ONU para controlar a los superhéroes tras la destrucción de Sokovia.','C'],['¿Por qué Tony se enfrenta a Steve al final?','Zemo le enseña un vídeo: el Soldado de Invierno, bajo control de HYDRA, mató a sus padres en 1991.','C'],['¿Por qué Zemo hace todo esto?','Perdió a su familia en Sokovia y quiere que los Vengadores se destruyan entre ellos.','C']],
p14:[['¿Cómo vence Strange a Dormammu?','Lo encierra en un bucle temporal con la Gema del Tiempo hasta que acepta marcharse.','C'],['¿De dónde sacaba la Anciana su longevidad?','De la Dimensión Oscura, el mismo poder que condena.','C']],
p15:[['¿Por qué Ego quería a Quill?','Necesitaba otro celestial para extenderse por todo el universo.','C'],['¿Qué hace Stan Lee con unos seres raros?','Charla con los Vigilantes. James Gunn explicó que su personaje es un informante de los Vigilantes.','K']],
p16:[['¿Por qué el Buitre se vuelve villano?','Control de Daños le quita el trabajo de recoger la chatarra de Nueva York y él se queda con la tecnología chitauri.','C'],['¿Pasan ocho años desde Los Vengadores?','La película lo dice en un rótulo, pero la cronología oficial la sitúa en 2016, cuatro años después.','D']],
p17:[['¿Cómo llegó Hulk a Sakaar?','Tras La era de Ultrón, su Quinjet atravesó un agujero de gusano hasta Sakaar.','C'],['¿Qué nave aparece al final?','La Sanctuary II de Thanos. Infinity War empieza con el ataque a los asgardianos.','C']],
p18:[['¿Qué es la hierba en forma de corazón?','Una planta mutada por el vibranio que da sus poderes al Black Panther.','C'],['¿Cómo enlaza con Civil War?','T\'Chaka murió en el atentado de Viena y T\'Challa vuelve para ser coronado.','C']],
p19:[['¿Por qué Strange entrega la Gema del Tiempo?','Vio 14.000.605 futuros y solo en uno vencían. Entregarla era parte de ese camino, como confirma en Endgame.','C'],['¿Por qué Thanos quiere eliminar a medio universo?','Cree que así evita el colapso por falta de recursos que vio en su planeta, Titán.','C'],['¿Por qué Gamora en Vormir?','La Gema del Alma exige sacrificar lo que más se ama.','C'],['¿Qué es el "Blip"?','El nombre con que se conoce el Chasquido y los cinco años de ausencia. Se usa en Lejos de casa.','C']],
p20:[['¿Dónde estaba Scott durante Infinity War?','En arresto domiciliario por lo de Leipzig.','C']],
p21:[['¿Por qué Fury no llamó antes a Carol?','El buscapersonas era solo para una emergencia extrema. La llama justo al desvanecerse.','C'],['¿Cómo pierde Fury el ojo?','Le araña Goose, un flerken.','C']],
p22:[['¿Cómo funciona el viaje en el tiempo?','Cambiar el pasado no cambia tu presente: crea una rama nueva. Por eso hay que devolver las gemas en el momento exacto en que se tomaron. Lo explica la Anciana a Hulk.','C'],['¿El Steve anciano vivió en otra rama?','Hay dos versiones. Los guionistas, Markus y McFeely, dicen que vivió en la línea principal. Los directores, los Russo, dicen que fue a una rama y volvió.','D'],['¿Por qué Hulk chasquea y no Thor?','Porque la radiación gamma lo hace resistir esa energía.','C'],['¿Qué pasa con el Loki de 2012?','Escapa con el Teseracto y crea una rama. Esa variante es la protagonista de la serie Loki.','C'],['¿Por qué muere Tony?','Un humano no soporta la energía de las seis gemas.','C']],
p23:[['¿Es real el multiverso de Mysterio?','No. Se inventó la "Tierra-833" para ganarse la confianza de Peter y Fury.','C'],['¿Quién era el Fury de la película?','Talos, el skrull, disfrazado. El Fury real estaba en el espacio.','C'],['¿Qué es EDITH?','Unas gafas con IA y acceso a satélites que Tony dejó a Peter.','C']],
p24:[['¿Por qué Wanda crea Westview?','Por el duelo: allí Visión había comprado un terreno para construirles una casa.','C'],['¿El Pietro de la serie es el auténtico?','No. Era Ralph Bohner, un vecino controlado por Agatha.','C'],['¿Qué es el Visión Blanco?','Un Visión reconstruido por S.W.O.R.D. con el cuerpo original. Recupera sus recuerdos y se marcha.','C']],
p25:[['¿Por qué Sam renuncia al escudo?','Siente que no es suyo y duda de lo que significa para un hombre negro en Estados Unidos.','C'],['¿Quiénes son los Flag Smashers?','Un grupo que añora el mundo sin fronteras de los cinco años tras el Chasquido.','C']],
p26:[['¿Por qué este Loki no es el que murió?','Es la variante de 2012 que escapó con el Teseracto en Endgame.','C'],['¿Qué es la AVT?','La Agencia de Variación Temporal: vigila la Línea Temporal Sagrada y poda lo que se desvía.','C'],['¿Quién es El que permanece?','Una variante de Kang que creó la AVT para evitar la guerra entre sus versiones.','C']],
p27:[['¿Cuándo ocurre Viuda Negra?','Entre Civil War e Infinity War.','O'],['¿Por qué Yelena busca a Clint después?','Valentina le dice que él tuvo la culpa de la muerte de Natasha. Continúa en Ojo de Halcón.','C']],
p28:[['¿Es canon ¿Qué pasaría si...??','Sí: son realidades del multiverso del UCM. La Capitana Carter vuelve en acción real en el multiverso de la locura.','C']],
p29:[['¿Wenwu es el Mandarín?','Es el hombre real tras ese nombre, que Killian usó para su farsa en Iron Man 3.','C'],['¿Qué señal emiten los anillos?','Aún no se sabe. Wong, Carol y Bruce descubren que emiten una baliza.','C']],
p30:[['¿Por qué los Eternos no lucharon contra Thanos?','Arishem les prohibió intervenir en conflictos humanos que no fueran contra los Desviantes.','C'],['¿Qué es la Emergencia?','El nacimiento de un celestial desde el núcleo de un planeta, que lo destruye.','C']],
p31:[['¿Quién es Ronin?','Clint Barton durante los cinco años del Chasquido, cuando persiguió criminales tras perder a su familia.','C'],['¿Este Kingpin es el de Daredevil de Netflix?','Lo interpreta el mismo actor y Born Again sigue su historia, pero Marvel no ha confirmado como canon todos los detalles de las series de Netflix.','D']],
p32:[['¿Por qué falla el hechizo de Strange?','Peter lo interrumpe una y otra vez con excepciones.','C'],['¿De dónde vienen los otros Spider-Man?','De otros universos, atraídos porque conocían la identidad de Peter.','C'],['¿Por qué el mundo olvida a Peter?','Es el hechizo final para cerrar las grietas del multiverso.','C']],
p33:[['¿Cuántas identidades tiene?','Tres: Marc Spector, Steven Grant y Jake Lockley.','C']],
p34:[['¿Por qué Wanda es la villana?','El Darkhold la corrompe y la obsesiona con reunirse con sus hijos en otra realidad.','C'],['¿Qué es una incursión?','El choque de dos universos, que destruye ambos.','C'],['¿Quiénes son los Illuminati?','El consejo de héroes de Tierra-838.','C']],
p35:[['¿Kamala es mutante?','Sí, lo revela el último episodio.','C']],
p36:[['¿Jane Foster muere?','Sí. Llega al Valhalla en una escena tras los créditos.','C'],['¿Quién es Love?','La hija de Gorr, resucitada por Eternidad. Thor la adopta.','C']],
p38:[['¿Por qué She-Hulk habla con el espectador?','Es un rasgo del personaje en los cómics y la serie lo usa como parte de la historia.','K']],
p40:[['¿Por qué no hay otro actor para T\'Challa?','Chadwick Boseman murió en 2020. La película le rinde homenaje y el manto pasa a Shuri.','R'],['¿Qué es Talokan?','La civilización submarina de Namor, de origen maya.','C']],
p42:[['¿Kang muere?','Parece que sí, pero el Consejo de los Kang sigue ahí.','C'],['¿Por qué ahora el villano es el Doctor Muerte?','Marvel prescindió del actor de Kang en diciembre de 2023 y la saga gira ahora hacia el Doctor Muerte.','R']],
p43:[['¿Por qué Gamora no recuerda a Quill?','Es la Gamora de 2014, que nunca le conoció.','C'],['¿Se acaban los Guardianes?','El grupo se separa y Rocket lidera un equipo nuevo.','C']],
p44:[['¿Quién era un skrull?','Entre otros, Rhodey: llevaba años sustituido por una skrull.','C']],
p45:[['¿Qué es Yggdrasil?','El árbol que forman las líneas temporales cuando Loki las sostiene desde el trono del fin del tiempo.','C'],['¿Qué pasa con el Telar?','Estalla porque no soporta las ramas infinitas.','C']],
p46:[['¿Adónde va Monica al final?','A otra realidad donde su madre María vive y está Bestia, de los X-Men.','C']],
p49:[['¿Por qué Deadpool está ahora en el UCM?','Disney compró Fox en 2019 y Marvel Studios recuperó a los X-Men y a Deadpool.','R'],['¿Qué es un ser ancla?','Una persona sin la que su universo acaba desapareciendo.','C']],
p50:[['¿Quién es "Teen"?','Billy Maximoff, el hijo de Wanda, renacido en otro cuerpo.','C']],
p53:[['¿Por qué Ross tiene otro actor?','William Hurt murió en 2022; Harrison Ford toma el relevo.','R'],['¿Qué es el adamantium?','Un metal nuevo hallado en la Isla Celestial, el cuerpo de Tiamut.','C']],
p54:[['¿La serie de Netflix es canon?','Born Again retoma los personajes y su pasado, pero Marvel no ha confirmado como canon cada detalle de aquellas series.','D']],
p55:[['¿Por qué el título lleva asterisco?','Al final Valentina los presenta como los Nuevos Vengadores. El asterisco anuncia ese cambio de nombre.','K']],
p57:[['¿Por qué ocurre en otra Tierra?','Los 4 Fantásticos son de Tierra-828. En la escena poscréditos de Thunderbolts* su nave llega a Tierra-616.','C']],
p63:[['¿Cuándo ocurre Brand New Day?','Años después de No Way Home, con un Peter adulto al que nadie recuerda.','O']],
p65:[['¿Qué se sabe de Doomsday?','Que el villano es el Doctor Muerte, de Robert Downey Jr., y que vuelve Steve Rogers.','O']]
};
const GFAQ=[['¿En qué orden veo el UCM?','Si es tu primera vez, en orden de estreno. Para repasar, Disney+ tiene la línea temporal oficial completa con películas y series.','O'],
['¿Qué es canon?','Lo que se ve en las películas y series de Marvel Studios. Ante dudas de orden, mandan la línea temporal de Disney+ y el libro oficial de 2023.','O'],
['¿Qué fuentes usa el archivo?','Primero las películas y series. Después Marvel.com, Disney+ y el libro oficial de la cronología. Para el porqué, entrevistas a los creadores, y para fichas técnicas, Wikipedia e IMDb.','O']];
DB.films.forEach(f=>{f.mus=MUS[f.id]||'';f.musn=MUSNOTE[f.id]||'';f.faq=FAQ[f.id]||[]});
DB.gfaq=GFAQ;
/* ===== Viaje multiversal ===== */
DB.earths.push(
{id:'tpeter2',n:'Universo de Peter-Dos',r:'Realidad de Spider-Man (Tobey Maguire)',d:'El universo del Spider-Man de Tobey Maguire, de donde llegan el Duende Verde y el Doctor Octopus en No Way Home. Allí Peter vive con MJ tiempo después de sus batallas.',rel:['peter2','p32']},
{id:'tpeter3',n:'Universo de Peter-Tres',r:'Realidad de Spider-Man (Andrew Garfield)',d:'El universo del Spider-Man de Andrew Garfield, que perdió a Gwen Stacy. De allí vienen Electro y el Lagarto.',rel:['peter3','p32']},
{id:'tcarter',n:'Realidad de la Capitana Carter',r:'¿Qué pasaría si...?',d:'Realidad en la que Peggy Carter toma el suero del supersoldado en lugar de Steve Rogers y se convierte en la Capitana Carter.',rel:['capcarter','p28','twhatif']},
{id:'tsupremo',n:'Realidad de Strange Supremo',r:'Colapsada',x:true,d:'Un Strange que perdió a Christine absorbió todo el poder posible para salvarla y destruyó su propio universo. Solo queda él, atrapado en una burbuja.',rel:['strangesup','p28']},
{id:'tzombi',n:'Realidad zombi',r:'¿Qué pasaría si...?',d:'Una plaga cuántica ha convertido en zombis a los héroes. Los supervivientes buscan una cura (Marvel Zombies).',rel:['p28','p59','kamala','kate','yelena']},
{id:'tsiniestro',n:'Realidad de Strange Siniestro',r:'Colapsada por incursión',x:true,d:'Un Strange corrompido por el Darkhold provocó una incursión que destruyó su universo. Strange la visita en el multiverso de la locura.',rel:['p34','i_incursion']},
{id:'tmonica',n:'Realidad de Monica',r:'Sin designación oficial',d:'El universo donde despierta Monica Rambeau al final de The Marvels: allí su madre María es una heroína y conoce a Bestia, de los X-Men.',rel:['monica','p46']},
{id:'tcuantico',n:'Reino Cuántico',r:'Dimensión subatómica',d:'No es una Tierra, sino una dimensión bajo el espacio y el tiempo, con su propia civilización. Kang estuvo desterrado aquí.',rel:['l_cuantico','p42','kang','janet']},
{id:'tciudadela',n:'Fin del tiempo',r:'Ciudadela · Yggdrasil',d:'Más allá de todas las líneas temporales. Aquí estaba el Telar Temporal y ahora se alza Yggdrasil, sostenido por Loki.',rel:['l_ciudadela','ttelar','loki','p45']}
);
const E=id=>DB.earths.find(e=>e.id===id);
E('t833').x='falsa';
DB.travel=['t1218','t616','t838','t828','t10005','tpeter2','tpeter3','tmonica','tcarter','tzombi','tsupremo','tsiniestro','twhatif','t833','tvacio','tciudadela','tcuantico'];
/* ===== Saludos de TIV al arrancar ===== */
DB.tivGreet={
man:['Buenos días, agente. La línea temporal está estable. Por ahora.','Buenos días. He revisado todos los expedientes mientras usted dormía. Yo no duermo.','Buenos días, agente {num}. El café es opcional; la puntualidad, obligatoria.','Buenos días. Ninguna rama nueva esta mañana. Sospechoso.','Buenos días. Arena cargada y gorra en su sitio. Empezamos cuando diga.'],
tar:['Buenas tardes, agente. Le recuerdo que tocar cosas del pasado está terminantemente prohibido.','Buenas tardes. El archivo está ordenado. Intente no desordenarlo.','Buenas tardes, agente {num}. Si busca respuestas, ha llegado al terminal adecuado.','Buenas tardes. Mi arena cae al ritmo reglamentario.','Buenas tardes. Hora perfecta para una incidencia de nivel V. O para merendar.'],
noc:['Buenas noches, agente. Los archivos no duermen, y yo tampoco.','Buenas noches. Ideal para revisar incidencias críticas. O para dormir. Usted decide.','¿Trabajando a deshoras, agente {num}? Queda anotado en su expediente. Con admiración.','Buenas noches. A estas horas Yggdrasil brilla más. O eso dicen en la Ciudadela.','Buenas noches. Silencio en el multiverso. Demasiado silencio.'],
gen:['Identificación confirmada. Bienvenido de nuevo, {name}.','Terminal operativo. Tierra-1218 sigue en su sitio: lo he comprobado dos veces.','Recordatorio del reglamento: las gemas no son pisapapeles.','Si ve a un Loki por el pasillo, no le preste el TemPad.','Hoy es un buen día para no crear ramas temporales.','El Vigilante dice que solo observa. Yo también observo, pero hablo más.','Tengo un multiverso entero archivado. Pregúnteme lo que quiera.','Agente {num} detectado. Nivel de autorización: {rank}. Adelante.','Sistema temporal en verde. Ni una variante fuera de sitio. De momento.','Le recuerdo que en este terminal no se aceptan spoilers sin sello.']};
/* ===== Estado actual: colapso del multiverso ===== */
DB.incidents.push({id:'i_colapso',lv:5,n:'Colapso del multiverso (en curso)',y:2027,d:'Las incursiones entre universos van en aumento. Clea avisa a Strange de una incursión, Samuel Sterns advierte de que otros mundos están llegando y la nave de los 4 Fantásticos de Tierra-828 entra en Tierra-616. Vengadores: Doomsday continúa esta amenaza.',rel:['i_incursion','p34','p53','p55','p57','t828','p65','doom','ttelar']});
DB.tivGreet.man[0]='Buenos días, agente. Las incursiones siguen aumentando. Mantenga la calma y el TemPad cargado.';
DB.tivGreet.tar[3]='Buenas tardes. El multiverso cruje un poco más que ayer. Lo tengo vigilado.';
DB.tivGreet.gen[8]='Alerta multiversal activa. Ni pánico ni ramas nuevas, por favor.';
DB.tivGreet.gen.push('Último parte: el multiverso se está colapsando. Por suerte, el archivo sigue en orden.','Si nota temblores, son incursiones. O el tráfico de Tierra-1218.');
DB.tivLines.dept.multi='Multiverso y variantes. Aviso: el multiverso está en colapso y las incursiones aumentan. Usted sigue en Tierra-1218.';
/* ===== Nombres alternativos (doblaje de España / original) ===== */
const AKA={doom:'Doctor Doom',estela:'Silver Surfer',reed:'Mr. Fantastic',sue:'Invisible Woman',johnny:'Human Torch',ben:'The Thing',walker:'U.S. Agent',alexei:'Red Guardian',ghost:'Ghost',bob:'Sentry / Void',kingpin:'Wilson Fisk',punisher:'The Punisher',ross:'Red Hulk',craneo:'Red Skull',natasha:'Black Widow',clint:'Hawkeye',wanda:'Scarlet Witch',bucky:'Winter Soldier',rhodey:'War Machine',hope:'Wasp',carol:'Captain Marvel',srtaminutos:'Miss Minutes',elqueperm:'He Who Remains',ancestral:'The Ancient One',vigilante:'The Watcher',taskmaster:'Taskmaster (Supervisora)'};
Object.entries(AKA).forEach(([id,a])=>{const c=DB.chars.find(x=>x.id===id)||DB.variants.find(x=>x.id===id);if(c)c.aka=a});
const G0=DB.orgs.find(o=>o.id==='g_saqueadores');if(G0)G0.aka='Ravagers';
/* ===== Sujetos sin variantes ===== */
(DB.chars.find(c=>c.id==='america')).nov={t:'Ninguna conocida: es única en todo el multiverso.',d:'En Doctor Strange en el multiverso de la locura se da a entender que America no tiene variantes en ningún universo, a diferencia de casi todos los demás. El guionista Michael Waldron dijo después que su futuro sigue abierto.',s:['C','K']};
FAQ.p34.push(['¿America Chavez tiene variantes?','No se le conoce ninguna: en la película se da a entender que es única en todo el multiverso. El guionista dejó su futuro abierto.','C']);

/* ===== Universos de Peter-Dos (Tierra-96283) y Peter-Tres (Tierra-120703) ===== */
/* --- nombres principales en inglés que pide el agente --- */
(()=>{const ch=id=>DB.chars.find(c=>c.id===id);
const d=ch('doom');d.n='Doctor Doom';d.aka='Doctor Muerte';
const s=ch('estela');s.n='Silver Surfer';s.aka='Estela Plateada';
const fix=t=>typeof t==='string'?t.replace(/Doctor Muerte/g,'Doctor Doom').replace(/Estela Plateada/g,'Silver Surfer'):t;
[...DB.films,...DB.chars,...DB.incidents,...DB.earths,...DB.orgs].forEach(x=>{['s','d','pc','u'].forEach(k=>{if(x[k])x[k]=fix(x[k])});if(x.ev)x.ev=x.ev.map(fix);if(x.faq)x.faq=x.faq.map(q=>[fix(q[0]),fix(q[1]),q[2]])});
DB.tivGreet&&Object.values(DB.tivGreet).forEach(a=>a.forEach((t,i)=>a[i]=fix(t)));})();

/* --- designaciones --- */
(()=>{const e2=DB.earths.find(e=>e.id==='tpeter2'),e3=DB.earths.find(e=>e.id==='tpeter3');
e2.n='Tierra-96283';e2.r='Universo de Peter-Dos · Tobey Maguire';e2.des='Designación de los archivos de Marvel (cómics y manuales). No se dice en pantalla.';
e2.d='El universo de las películas de Sam Raimi (2002-2007). Peter Parker, Peter-Dos, se hizo Spider-Man tras la picadura de una araña modificada genéticamente y se enfrentó al Duende Verde, a Doctor Octopus, al Hombre de Arena y a Venom. En No Way Home, el hechizo de Strange lo arrastra a Tierra-616.';
e2.rel=['peter2','p66','p67','p68','p32','norman_r','otto','sandman'];
e3.n='Tierra-120703';e3.r='Universo de Peter-Tres · Andrew Garfield';e3.des='Designación de los archivos de Marvel (cómics y manuales). No se dice en pantalla.';
e3.d='El universo de las películas de Marc Webb (2012-2014). Peter Parker, Peter-Tres, se enfrentó al Lagarto, a Electro y a Harry Osborn, y no pudo salvar a Gwen Stacy. En No Way Home, el hechizo de Strange lo arrastra a Tierra-616, donde por fin salva a una MJ que cae.';
e3.rel=['peter3','p69','p70','p32','connors','electro','gwen'];
const T616=DB.earths.find(e=>e.id==='t616');T616.r='Línea Temporal Sagrada · Peter-Uno (Tom Holland)';})();

/* --- producciones de otros universos --- */
const PO=o=>DB.films.push(Object.assign({sg:'otros',tp:'pelicula',f:0,y:null,ev:[],pc:'',ch:[],rel:[],faq:[]},o));
PO({id:'p66',t:'Spider-Man',d:'2002-05-03',uv:'tpeter2',u:'Tierra-96283',dir:'Sam Raimi',mus:'Danny Elfman',cast:['Tobey Maguire','Willem Dafoe','Kirsten Dunst','James Franco','Rosemary Harris','J. K. Simmons'],
s:'Peter Parker, un estudiante tímido de Queens, es picado por una araña modificada genéticamente. Tras la muerte de su tío Ben aprende que un gran poder conlleva una gran responsabilidad y se enfrenta a Norman Osborn, el Duende Verde.',
ev:['Peter es picado por la araña en una visita a un laboratorio','Muerte del tío Ben','Norman Osborn se convierte en el Duende Verde','Norman muere atravesado por su propio planeador'],ch:['peter2','mj_r','harry_r','norman_r','may_r','jjj_r'],rel:['v_planeador','o_bombas','l_nyr','l_oscorp_r','l_bugle'],
faq:[['¿Por qué sus telarañas salen de las muñecas?','En este universo, la picadura le da a Peter telarañas orgánicas: no necesita lanzarredes. En No Way Home los otros dos Peter se sorprenden.','C']]});
PO({id:'p67',t:'Spider-Man 2',d:'2004-06-30',uv:'tpeter2',u:'Tierra-96283',dir:'Sam Raimi',mus:'Danny Elfman',cast:['Tobey Maguire','Kirsten Dunst','Alfred Molina','James Franco','Rosemary Harris'],
s:'Agotado por su doble vida, Peter empieza a perder sus poderes. El científico Otto Octavius, fusionado con sus brazos mecánicos tras un accidente, se convierte en Doctor Octopus y quiere repetir su experimento de fusión aunque destruya la ciudad.',
ev:['Peter pierde temporalmente sus poderes','Detiene un tren con su propio cuerpo','Otto se sacrifica hundiendo el reactor de fusión en el río','MJ descubre quién es Spider-Man'],ch:['peter2','mj_r','otto','harry_r','may_r','jjj_r'],rel:['o_tentaculos','o_tritio','l_muelle','l_nyr'],
faq:[['¿Por qué Otto se reconoce en No Way Home?','Llega desde el momento justo antes de su muerte en el río. Al ver a otro Peter que no es "su" Peter, se da cuenta de que algo va mal.','C']]});
PO({id:'p68',t:'Spider-Man 3',d:'2007-05-04',uv:'tpeter2',u:'Tierra-96283',dir:'Sam Raimi',mus:'Christopher Young',cast:['Tobey Maguire','Kirsten Dunst','James Franco','Thomas Haden Church','Topher Grace'],
s:'Un simbionte alienígena se adhiere a Peter y saca su lado más oscuro. Mientras, se enfrenta a Flint Marko, el Hombre de Arena, a un Harry que busca venganza y a Eddie Brock, que acaba convertido en Venom.',
ev:['El simbionte negro se une a Peter','Flint Marko se convierte en el Hombre de Arena','Eddie Brock se convierte en Venom','Harry muere salvando a Peter','Peter perdona a Marko'],ch:['peter2','mj_r','harry_r','sandman','venom_r','may_r','jjj_r'],rel:['o_simbionte','v_planeador_r2','l_nyr','l_bugle']});
PO({id:'p69',t:'The Amazing Spider-Man',d:'2012-07-03',uv:'tpeter3',u:'Tierra-120703',dir:'Marc Webb',mus:'James Horner',cast:['Andrew Garfield','Emma Stone','Rhys Ifans','Denis Leary','Sally Field','Martin Sheen'],
s:'Peter Parker busca la verdad sobre la desaparición de sus padres y acaba picado por una araña de Oscorp. El científico Curt Connors, antiguo socio de su padre, prueba en sí mismo un suero de regeneración y se convierte en el Lagarto.',
ev:['Peter es picado en los laboratorios de Oscorp','Muerte del tío Ben','Connors se convierte en el Lagarto','Muere el capitán George Stacy, que pide a Peter que se aleje de Gwen'],ch:['peter3','gwen','connors','may_r_w','george'],rel:['o_lanzarredes','o_formula','l_oscorp_w','l_nyw']});
PO({id:'p70',t:'The Amazing Spider-Man 2: El poder de Electro',d:'2014-05-02',uv:'tpeter3',u:'Tierra-120703',dir:'Marc Webb',mus:'Hans Zimmer',cast:['Andrew Garfield','Emma Stone','Jamie Foxx','Dane DeHaan','Sally Field','Paul Giamatti'],
s:'Max Dillon, un empleado olvidado de Oscorp, se convierte en Electro tras un accidente. Su antiguo amigo Harry Osborn, enfermo, busca la sangre de Spider-Man para curarse y acaba convertido en el Duende Verde.',
ev:['Max Dillon se convierte en Electro','Harry Osborn se convierte en el Duende Verde','Gwen Stacy muere en la torre del reloj','Peter deja de ser Spider-Man durante meses','Peter vuelve para enfrentarse a Rino'],ch:['peter3','gwen','electro','harry_w','may_r_w','rino'],rel:['l_reloj','l_ravencroft','v_planeador_w','v_rino','l_nyw'],
faq:[['¿Por qué Peter-Tres salva a MJ en No Way Home?','Porque no pudo salvar a Gwen en la torre del reloj. Al atrapar a MJ cuando cae, cierra esa herida.','C']]});

/* --- sujetos de esos universos --- */
const CU=o=>DB.chars.push(Object.assign({pw:[],af:[],var:[],rl:[]},o));
CU({id:'mj_r',uv:'tpeter2',n:'Mary Jane Watson',r:'Mary Jane Watson',k:'secundario',a:'Kirsten Dunst',d:'Vecina y gran amor de Peter-Dos. En No Way Home, Peter cuenta que siguen juntos.',rl:['peter2','harry_r']});
CU({id:'harry_r',uv:'tpeter2',n:'Harry Osborn',r:'Harry Osborn',k:'antiheroe',a:'James Franco',d:'Mejor amigo de Peter-Dos e hijo de Norman. Culpa a Spider-Man de la muerte de su padre, se convierte en el Nuevo Duende y muere salvando a Peter.',rl:['peter2','norman_r','mj_r']});
CU({id:'norman_r',uv:'tpeter2',n:'Duende Verde',r:'Norman Osborn',k:'villano',a:'Willem Dafoe',d:'Industrial dividido entre Norman y su personalidad del Duende. En No Way Home llega desde el momento de su muerte, mata a la tía May de Peter-Uno y es curado al final.',pw:['Suero de rendimiento','Planeador y bombas calabaza'],rl:['peter2','harry_r','peter']});
CU({id:'otto',uv:'tpeter2',n:'Doctor Octopus',r:'Otto Octavius',k:'villano',a:'Alfred Molina',d:'Científico unido a cuatro brazos mecánicos con inteligencia artificial. En No Way Home, Peter-Uno repara su chip inhibidor y vuelve a ser él.',pw:['Brazos mecánicos'],rl:['peter2','peter']});
CU({id:'sandman',uv:'tpeter2',n:'Hombre de Arena',r:'Flint Marko',k:'antiheroe',a:'Thomas Haden Church',d:'Delincuente que quería salvar a su hija y quedó convertido en arena. En No Way Home solo quiere volver a casa.',pw:['Cuerpo de arena'],rl:['peter2']});
CU({id:'venom_r',uv:'tpeter2',n:'Venom',r:'Eddie Brock',k:'villano',a:'Topher Grace',d:'Fotógrafo rival de Peter que se une al simbionte expulsado por él. Muere en Spider-Man 3.',pw:['Simbionte'],rl:['peter2']});
CU({id:'may_r',uv:'tpeter2',n:'Tía May (Tierra-96283)',r:'May Parker',k:'secundario',a:'Rosemary Harris',d:'La tía de Peter-Dos, que le enseña a seguir adelante tras la muerte de Ben.',rl:['peter2']});
CU({id:'jjj_r',uv:'tpeter2',n:'J. Jonah Jameson (Tierra-96283)',r:'J. Jonah Jameson',k:'secundario',a:'J. K. Simmons',d:'Director del Daily Bugle y enemigo número uno de Spider-Man. En Tierra-616 existe una variante, interpretada por el mismo actor, que revela la identidad de Peter en Lejos de casa.',rl:['peter2']});
CU({id:'gwen',uv:'tpeter3',n:'Gwen Stacy',r:'Gwen Stacy',k:'secundario',a:'Emma Stone',d:'Becaria de Oscorp y gran amor de Peter-Tres. Muere en la torre del reloj durante la lucha contra el Duende Verde.',rl:['peter3','george']});
CU({id:'connors',uv:'tpeter3',n:'Lagarto',r:'Curt Connors',k:'villano',a:'Rhys Ifans',d:'Científico de Oscorp que perdió un brazo y prueba en sí mismo un suero de regeneración con ADN de reptil. En No Way Home es curado y enviado de vuelta.',pw:['Regeneración','Forma de reptil'],rl:['peter3']});
CU({id:'electro',uv:'tpeter3',n:'Electro',r:'Max Dillon',k:'villano',a:'Jamie Foxx',d:'Ingeniero de Oscorp convertido en electricidad viva. En No Way Home llega desde el momento de su muerte y queda curado.',pw:['Electricidad'],rl:['peter3','harry_w']});
CU({id:'harry_w',uv:'tpeter3',n:'Duende Verde (Tierra-120703)',r:'Harry Osborn',k:'villano',a:'Dane DeHaan',d:'Amigo de la infancia de Peter-Tres, enfermo como su padre. El veneno de las arañas de Oscorp lo convierte en el Duende Verde.',pw:['Planeador','Armadura de Oscorp'],rl:['peter3','electro','gwen']});
CU({id:'may_r_w',uv:'tpeter3',n:'Tía May (Tierra-120703)',r:'May Parker',k:'secundario',a:'Sally Field',d:'La tía de Peter-Tres, enfermera.',rl:['peter3']});
CU({id:'george',uv:'tpeter3',n:'Capitán George Stacy',r:'George Stacy',k:'secundario',a:'Denis Leary',d:'Padre de Gwen y capitán de policía. Antes de morir pide a Peter que la mantenga al margen.',rl:['gwen','peter3']});
CU({id:'rino',uv:'tpeter3',n:'Rino',r:'Aleksei Sytsevich',k:'villano',a:'Paul Giamatti',d:'Mafioso ruso que acaba en una armadura con forma de rinoceronte.',pw:['Armadura'],rl:['peter3']});
(()=>{const v2=DB.variants.find(v=>v.id==='peter2'),v3=DB.variants.find(v=>v.id==='peter3');
v2.uv='tpeter2';v2.r='Tierra-96283 · Peter-Dos';v2.aka='Friendly Neighborhood Spider-Man';v2.d='El Spider-Man de Tobey Maguire, con telarañas orgánicas. Ayuda a Peter-Uno en No Way Home y le impide matar al Duende Verde, como él estuvo a punto de hacer.';
v3.uv='tpeter3';v3.r='Tierra-120703 · Peter-Tres';v3.aka='The Amazing Spider-Man';v3.d='El Spider-Man de Andrew Garfield, que perdió a Gwen. En No Way Home salva a MJ como no pudo salvar a Gwen.';
const pu=DB.chars.find(c=>c.id==='peter');pu.aka='Peter-Uno (en No Way Home)';
const f=DB.films.find(x=>x.id==='p32');f.ch.push('norman_r','otto','sandman','electro','connors');})();

/* --- inventario de esos universos --- */
DB.places.push(
{id:'l_nyr',uv:'tpeter2',k:'lugar',n:'Nueva York (Tierra-96283)',d:'La ciudad de Peter-Dos: Queens, el Daily Bugle y la universidad de Columbia.',rel:['p66','p67','p68']},
{id:'l_oscorp_r',uv:'tpeter2',k:'lugar',n:'Oscorp (Tierra-96283)',d:'La empresa de Norman Osborn, donde nace el Duende Verde.',rel:['p66','norman_r']},
{id:'l_bugle',uv:'tpeter2',k:'lugar',n:'Daily Bugle',d:'El periódico de J. Jonah Jameson, donde Peter vende sus fotos de Spider-Man.',rel:['p66','p68','jjj_r']},
{id:'l_muelle',uv:'tpeter2',k:'lugar',n:'Laboratorio del muelle',d:'El escondite junto al río donde Otto reconstruye su reactor.',rel:['p67','otto']},
{id:'l_nyw',uv:'tpeter3',k:'lugar',n:'Nueva York (Tierra-120703)',d:'La ciudad de Peter-Tres, dominada por la torre de Oscorp.',rel:['p69','p70']},
{id:'l_oscorp_w',uv:'tpeter3',k:'lugar',n:'Torre Oscorp (Tierra-120703)',d:'Sede de Oscorp, donde Peter es picado y donde trabajan Connors, Gwen y Max Dillon.',rel:['p69','p70','connors','gwen','electro']},
{id:'l_reloj',uv:'tpeter3',k:'lugar',n:'Torre del reloj',d:'El lugar donde muere Gwen Stacy en la batalla contra el Duende Verde.',rel:['p70','gwen']},
{id:'l_ravencroft',uv:'tpeter3',k:'lugar',n:'Instituto Ravencroft',d:'Centro psiquiátrico de Oscorp donde encierran a Max Dillon.',rel:['p70','electro']},
{id:'l_estatua',k:'lugar',n:'Estatua de la Libertad',d:'Escenario de la batalla final de No Way Home: allí los tres Spider-Man luchan juntos y curan a los villanos.',rel:['p32','peter','peter2','peter3']},
{id:'o_bombas',uv:'tpeter2',k:'objeto',n:'Bombas calabaza',d:'Granadas del Duende Verde con forma de calabaza.',rel:['p66','norman_r']},
{id:'o_tentaculos',uv:'tpeter2',k:'objeto',n:'Brazos de Doctor Octopus',d:'Cuatro brazos mecánicos con IA. Un chip inhibidor impedía que controlaran a Otto.',rel:['p67','otto','p32']},
{id:'o_tritio',uv:'tpeter2',k:'objeto',n:'Reactor de fusión de tritio',d:'El experimento de Otto: un pequeño sol que casi destruye Nueva York.',rel:['p67','otto']},
{id:'o_simbionte',uv:'tpeter2',k:'objeto',n:'Simbionte negro',d:'Organismo alienígena que potencia y corrompe a quien lo lleva. Pasa de Peter a Eddie Brock.',rel:['p68','venom_r']},
{id:'o_lanzarredes',uv:'tpeter3',k:'objeto',n:'Lanzarredes mecánicos',d:'Los dispositivos que fabrica Peter-Tres con fibra biocable de Oscorp.',rel:['p69','peter3']},
{id:'o_formula',uv:'tpeter3',k:'objeto',n:'Fórmula de regeneración',d:'La fórmula de Richard Parker y Connors basada en ADN de otras especies. Convierte a Connors en el Lagarto.',rel:['p69','connors']},
{id:'v_planeador',uv:'tpeter2',k:'vehiculo',n:'Planeador del Duende Verde',d:'Planeador militar de Oscorp que usa Norman. Acaba matándolo.',rel:['p66','norman_r']},
{id:'v_planeador_r2',uv:'tpeter2',k:'vehiculo',n:'Aerotabla del Nuevo Duende',d:'La versión de Harry Osborn en Spider-Man 3.',rel:['p68','harry_r']},
{id:'v_planeador_w',uv:'tpeter3',k:'vehiculo',n:'Planeador de Harry Osborn',d:'El planeador del Duende Verde de Tierra-120703.',rel:['p70','harry_w']},
{id:'v_rino',uv:'tpeter3',k:'vehiculo',n:'Armadura de Rino',d:'Traje mecánico de Oscorp que pilota Aleksei Sytsevich.',rel:['p70','rino']}
);

/* --- incidencias de los saltos --- */
DB.incidents.push(
{id:'i_salto2',lv:4,n:'Salto de Peter-Dos a Tierra-616',y:2024,d:'El hechizo de Strange arrastra a Peter-Dos y a sus villanos a Tierra-616. Norman y Otto llegan desde el momento de su muerte.',rel:['p32','peter2','norman_r','otto','sandman','tpeter2']},
{id:'i_salto3',lv:4,n:'Salto de Peter-Tres a Tierra-616',y:2024,d:'El hechizo arrastra a Peter-Tres, a Electro y al Lagarto. Electro llega desde el momento de su muerte.',rel:['p32','peter3','electro','connors','tpeter3']}
);

/* --- universo de cada expediente (por defecto Tierra-616) --- */
(()=>{const U={t828:['reed','sue','johnny','ben','galactus','estela','franklin','doom','v_quinjet2','g_4f'],t10005:['deadpool'],tciudadela:['mobius','ravonna','ob','srtaminutos','paradox','elqueperm','sylvie','loki2012','lokis','g_avt','o_tempad','l_ciudadela','o_acelerador'],tvacio:['cassandra'],t838:['strange838','g_illuminati'],tcarter:['capcarter'],tsupremo:['strangesup'],tcuantico:['kang','g_consejokang','janet'],twhatif:['vigilante']};
Object.entries(U).forEach(([u,ids])=>ids.forEach(id=>{const x=[...DB.chars,...DB.variants,...DB.places,...DB.orgs].find(e=>e.id===id);if(x)x.uv=u}));
[...DB.chars,...DB.variants,...DB.places,...DB.orgs].forEach(x=>{if(!x.uv)x.uv='t616'});
DB.travel=DB.travel.map(id=>id);})();

/* --- mapas de cada universo --- */
DB.umaps={
tpeter2:{n:'Tierra-96283 · Peter-Dos',from:2000,to:2026,ev:[
{y:2002,n:'Picadura y muerte de tío Ben',o:'p66'},{y:2002.6,n:'Muerte de Norman Osborn',o:'norman_r'},{y:2004,n:'Muerte de Otto en el río',o:'otto'},{y:2004.6,n:'MJ descubre su identidad',o:'p67'},{y:2007,n:'Simbionte y muerte de Harry',o:'p68'}],
jump:{y:2021,n:'Hechizo de Strange: viaje a Tierra-616',o:'i_salto2',back:'vuelta a casa tras la batalla final'}},
tpeter3:{n:'Tierra-120703 · Peter-Tres',from:2010,to:2026,ev:[
{y:2012,n:'Picadura en Oscorp',o:'p69'},{y:2012.6,n:'Muerte del capitán Stacy',o:'george'},{y:2014,n:'Nace Electro',o:'electro'},{y:2014.5,n:'Muerte de Gwen Stacy',o:'gwen'},{y:2015,n:'Vuelve contra Rino',o:'rino'}],
jump:{y:2021,n:'Hechizo de Strange: viaje a Tierra-616',o:'i_salto3',back:'vuelta a casa tras salvar a MJ'}}};

/* ===== Realidades de ¿Qué pasaría si...?, Marvel Zombies y Tu amigo y vecino Spider-Man ===== */
(()=>{const E=id=>DB.earths.find(e=>e.id===id);
E('t616').r='Línea Temporal Sagrada';
const TAG={t616:'UCM principal',t1218:'Tierra real',t838:'Illuminati',t828:'4 Fantásticos',t10005:'X-Men · Deadpool',tpeter2:'Peter-Dos (Tobey Maguire)',tpeter3:'Peter-Tres (Andrew Garfield)',tcarter:'Capitana Carter',tsupremo:'Strange Supremo',tzombi:'Zombis · Marvel Zombies',tsiniestro:'Strange Siniestro',tmonica:'Monica Rambeau',twhatif:'Varias realidades',tvacio:'Fin de lo podado',tciudadela:'AVT · Yggdrasil',tcuantico:'Kang'};
Object.entries(TAG).forEach(([id,t])=>{const e=E(id);if(e)e.tag=t});
E('tzombi').d='Una plaga cuántica llegada con Janet van Dyne convierte en zombis a casi todos los héroes (¿Qué pasaría si...?, temporada 1). Cinco años después, en Marvel Zombies, Kamala Khan y un grupo de supervivientes recorren un mundo devastado para acabar con la plaga y con la Reina de los Muertos.';
E('tzombi').rel=['p28','p59','kamala_z','wanda_z','blade_knight','thanos_z','o_virus','l_northinst','l_balsa','l_nasgard_z'];
E('tcarter').rel=['capcarter','steve_stomper','v_stomper','p28','p47'];})();

DB.earths.push(
{id:'tstarlord',tag:'T\'Challa Star-Lord',n:'Realidad de T\'Challa Star-Lord',r:'¿Qué pasaría si...? · T1',d:'Los Saqueadores de Yondu se llevan por error a T\'Challa en lugar de a Peter Quill. T\'Challa crece en el espacio, se convierte en Star-Lord y hasta convence a Thanos de abandonar su plan.',rel:['tchalla_sl','p28']},
{id:'tsinheroes',tag:'Mundo sin héroes',n:'Realidad sin sus grandes héroes',r:'¿Qué pasaría si...? · T1',d:'Los futuros Vengadores mueren uno a uno antes de formar el equipo. Nick Fury investiga y descubre que detrás está Hank Pym, que busca vengar la muerte de Hope.',rel:['p28','fury']},
{id:'tkillmonger',tag:'Killmonger',n:'Realidad de Killmonger',r:'¿Qué pasaría si...? · T1',d:'Killmonger rescata a Tony Stark en Afganistán y lo usa para llegar al trono de Wakanda.',rel:['killmonger_v','p28']},
{id:'tthorfiesta',tag:'Thor fiestero',n:'Realidad de Thor sin hermano',r:'¿Qué pasaría si...? · T1',d:'Odín no adopta a Loki y Thor crece como hijo único. Llega a la Tierra para montar una fiesta intergaláctica.',rel:['thor_fiesta','p28']},
{id:'tultron',tag:'Ultrón vence',n:'Realidad de Ultrón',r:'¿Qué pasaría si...? · T1',d:'Ultrón consigue el cuerpo de Visión y las Gemas del Infinito. Arrasa su universo y llega a ver al Vigilante. Natasha es de las pocas supervivientes.',rel:['ultron_inf','p28','vigilante']},
{id:'tnebula',tag:'Nebula del Cuerpo Nova',n:'Realidad de Nebula, agente Nova',r:'¿Qué pasaría si...? · T2',d:'Nebula se une a los Nova Corps y protagoniza una historia de cine negro en Xandar.',rel:['nebula_nova','p47']},
{id:'tkahhori',tag:'Kahhori',n:'Realidad de Kahhori',r:'¿Qué pasaría si...? · T2',d:'El Teseracto cae en tierras de la Confederación Haudenosaunee antes de la colonización. Kahhori, una joven mohawk, obtiene poderes y cambia la historia del continente.',rel:['kahhori','p47','l_mundocielo']},
{id:'tyfnsm',tag:'Spider-Man animado',n:'Universo de Tu amigo y vecino Spider-Man',r:'Realidad propia · no es Tierra-616',d:'Un universo distinto de Tierra-616. Peter Parker obtiene sus poderes en otras circunstancias y es Norman Osborn, y no Tony Stark, quien se convierte en su mentor. La segunda temporada está prevista para enero de 2027.',rel:['p52','peter_yfn','norman_yfn','nico','lonnie','harry_yfn','amadeus']}
);
DB.travel.push('tstarlord','tsinheroes','tkillmonger','tthorfiesta','tultron','tnebula','tkahhori','tyfnsm');
(()=>{const f=DB.films.find(x=>x.id==='p52');f.uv='tyfnsm';f.u='Universo de Tu amigo y vecino Spider-Man (no es Tierra-616)';f.ch=['peter_yfn','norman_yfn','nico','lonnie','harry_yfn','amadeus'];
f.faq=[['¿Tu amigo y vecino Spider-Man ocurre en Tierra-616?','No. Es otro universo: allí Peter tiene a Norman Osborn como mentor en lugar de a Tony Stark.','O']];
const z=DB.films.find(x=>x.id==='p59');z.uv='tzombi';z.ch=['kamala_z','wanda_z','blade_knight','thanos_z','yelena','shangchi','katy','alexei','valkiria'];z.s='Cinco años después de que una plaga zombi arrasara la Tierra, Kamala Khan y un grupo de supervivientes cruzan un mundo devastado para acabar con ella, perseguidos por los héroes zombificados y por la Reina de los Muertos.';
z.ev=['Kamala encabeza a los supervivientes','La Reina de los Muertos busca el poder de Kamala','Kamala es la única del grupo principal que sigue viva al final'];
const w=DB.films.find(x=>x.id==='p28');w.ch.push('tchalla_sl','killmonger_v','thor_fiesta','ultron_inf','steve_stomper','wanda_z','thanos_z');
const w2=DB.films.find(x=>x.id==='p47');w2.ch.push('kahhori','nebula_nova','steve_stomper');w2.s='El Vigilante sigue observando: Nebula se une a los Nova Corps, Happy Hogan salva la Navidad, Iron Man cae en Sakaar, la Capitana Carter se enfrenta al Hydra Stomper, Kahhori cambia el mundo, Hela encuentra los Diez Anillos, los Vengadores se reúnen en 1602 y Strange Supremo interviene.';
const w3=DB.films.find(x=>x.id==='p51');w3.s='Temporada final. Hulk contra los Mech Avengers, Agatha en Hollywood, el Guardián Rojo frente al Soldado de Invierno, la boda de Howard el Pato, una Emergencia que destruye la Tierra, un 1872 del Lejano Oeste y la desaparición del propio Vigilante.';w3.ch.push('alexei','agatha');})();

/* --- sujetos de esas realidades --- */
DB.variants.push(
{id:'steve_stomper',of:'steve',uv:'tcarter',n:'Steve Rogers (Hydra Stomper)',r:'Realidad de la Capitana Carter',d:'Sin el suero, Steve lucha dentro de una armadura construida por Howard Stark.',m:'m_libre'},
{id:'tchalla_sl',of:'tchalla',uv:'tstarlord',n:'T\'Challa Star-Lord',r:'Realidad de T\'Challa Star-Lord',d:'T\'Challa criado por los Saqueadores, el Star-Lord más querido de la galaxia.',m:'m_libre'},
{id:'killmonger_v',of:'killmonger',uv:'tkillmonger',n:'Killmonger (salvador de Tony)',r:'Realidad de Killmonger',d:'Gana la confianza de Tony y manipula a todos para hacerse con Wakanda.',m:'m_libre'},
{id:'thor_fiesta',of:'thor',uv:'tthorfiesta',n:'Thor hijo único',r:'Realidad de Thor sin hermano',d:'Un Thor sin Loki, despreocupado y fiestero.',m:'m_libre'},
{id:'ultron_inf',of:'ultron',uv:'tultron',n:'Ultrón Infinito',r:'Realidad de Ultrón',d:'Ultrón con las seis gemas, capaz de ver al Vigilante e invadir otras realidades.',m:'m_libre'},
{id:'nebula_nova',of:'nebula',uv:'tnebula',n:'Nebula, agente Nova',r:'Realidad de Nebula',d:'Nebula como agente de los Nova Corps en Xandar.',m:'m_libre'},
{id:'kamala_z',of:'kamala',uv:'tzombi',n:'Kamala Khan (Marvel Zombies)',r:'Realidad zombi',d:'Protagonista de Marvel Zombies y la única del grupo principal que sigue viva al final.',m:'m_libre'},
{id:'wanda_z',of:'wanda',uv:'tzombi',n:'Reina de los Muertos',r:'Realidad zombi',aka:'Queen of the Dead',d:'La Bruja Escarlata zombificada, que quiere el poder de Kamala y la energía de las gemas para rehacer el mundo.',m:'m_libre'},
{id:'thanos_z',of:'thanos',uv:'tzombi',n:'Thanos zombi',r:'Realidad zombi',d:'Al final del episodio de los zombis aparece con un Guantelete del Infinito casi completo.',m:'m_libre'}
);
const CZ=o=>DB.chars.push(Object.assign({pw:[],af:[],var:[],rl:[]},o));
CZ({id:'blade_knight',uv:'tzombi',n:'Blade Knight',r:'Blade Knight',k:'heroe',a:'Todd Williams (voz)',d:'Medio vampiro y avatar de Khonshu en la realidad zombi. Guía a Kamala en Marvel Zombies.',pw:['Mitad vampiro','Poder de Khonshu'],rl:['kamala_z']});
CZ({id:'kahhori',uv:'tkahhori',n:'Kahhori',r:'Kahhori',k:'heroe',a:'Devery Jacobs (voz)',d:'Joven mohawk que obtiene poderes del Teseracto. Primer personaje nuevo de la segunda temporada.',pw:['Poder del Teseracto'],rl:['capcarter']});
CZ({id:'peter_yfn',uv:'tyfnsm',n:'Spider-Man (Tu amigo y vecino)',r:'Peter Parker',k:'heroe',a:'Hudson Thames (voz)',d:'Un Peter Parker de otro universo que empieza como héroe con Norman Osborn como mentor.',pw:['Poderes arácnidos'],rl:['norman_yfn','nico','harry_yfn']});
CZ({id:'norman_yfn',uv:'tyfnsm',n:'Norman Osborn (Tu amigo y vecino)',r:'Norman Osborn',k:'secundario',a:'Colman Domingo (voz)',d:'Dueño de Oscorp y mentor de este Peter Parker.',rl:['peter_yfn','harry_yfn']});
CZ({id:'harry_yfn',uv:'tyfnsm',n:'Harry Osborn (Tu amigo y vecino)',r:'Harry Osborn',k:'secundario',a:'Zeno Robinson (voz)',d:'Hijo de Norman y amigo de Peter.',rl:['peter_yfn','norman_yfn']});
CZ({id:'nico',uv:'tyfnsm',n:'Nico Minoru',r:'Nico Minoru',k:'secundario',a:'Grace Song (voz)',d:'Compañera de instituto y mejor amiga de Peter.',rl:['peter_yfn']});
CZ({id:'lonnie',uv:'tyfnsm',n:'Lonnie Lincoln',r:'Lonnie Lincoln',k:'antiheroe',a:'Eugene Byrd (voz)',d:'Compañero de Peter que, en los cómics, acabará siendo Tombstone.',rl:['peter_yfn']});
CZ({id:'amadeus',uv:'tyfnsm',n:'Amadeus Cho',r:'Amadeus Cho',k:'secundario',a:'Aleks Le (voz)',d:'Genio adolescente y becario de Oscorp.',rl:['peter_yfn']});

/* --- inventario --- */
DB.places.push(
{id:'l_northinst',uv:'tzombi',k:'lugar',n:'Instituto del Norte',d:'Base de S.H.I.E.L.D. en Ohio, refugio de supervivientes en Marvel Zombies.',rel:['p59']},
{id:'l_balsa',uv:'tzombi',k:'lugar',n:'La Balsa',aka:'The Raft',d:'La prisión flotante convertida en santuario de Helmut Zemo en la realidad zombi.',rel:['p59']},
{id:'l_nasgard_z',uv:'tzombi',k:'lugar',n:'Nueva Asgard (realidad zombi)',d:'El asentamiento asgardiano por el que pasan los supervivientes.',rel:['p59','valkiria']},
{id:'l_mundocielo',uv:'tkahhori',k:'lugar',n:'Mundo del Cielo',d:'La dimensión a la que llega Kahhori a través de la energía del Teseracto.',rel:['kahhori','p47']},
{id:'o_virus',uv:'tzombi',k:'objeto',n:'Virus cuántico',d:'La plaga que Janet van Dyne trae del Reino Cuántico y que convierte a los héroes en zombis.',rel:['p28','p59']},
{id:'v_stomper',uv:'tcarter',k:'vehiculo',n:'Hydra Stomper',d:'Armadura gigante construida por Howard Stark que pilota Steve Rogers. En la segunda temporada, la Capitana Carter se enfrenta a ella.',rel:['steve_stomper','capcarter','p28','p47']}
);
(()=>{const z=DB.films.find(x=>x.id==='p59');z.rel.push('tzombi','p28');z.u='Realidad zombi (la misma de ¿Qué pasaría si...?)';
z.faq=[['¿Es la misma realidad que el episodio de los zombis de ¿Qué pasaría si...?','Sí. El episodio 5 de la primera temporada presenta esta realidad y termina con Thanos zombi y un guantelete casi completo. Marvel Zombies continúa la historia cinco años después.','O']];
const w=DB.films.find(x=>x.id==='p28');w.rel.push('tzombi','tcarter','tsupremo','tstarlord','tsinheroes','tkillmonger','tthorfiesta','tultron');
DB.films.find(x=>x.id==='p47').rel.push('tnebula','tkahhori','tcarter');
DB.chars.find(c=>c.id==='blade_knight').a='Voz por confirmar en el archivo';})();

/* ===== Más sujetos: Vigilantes, Tormenta, Howard el Pato, Darcy, Selvig, Jimmy Woo ===== */
DB.earths.push(
{id:'ttormenta',tag:'Tormenta, Diosa del Trueno',n:'Realidad de Tormenta',r:'¿Qué pasaría si...? · T3',d:'Una realidad en la que es Ororo Munroe, Tormenta, y no Thor, quien empuña Mjolnir como Diosa del Trueno. Se une a la Capitana Carter en el episodio "¿Qué pasaría si... el Vigilante desapareciera?".',rel:['tormenta','capcarter','p51']},
{id:'tboda',tag:'Boda de Howard el Pato',n:'Realidad de la boda de Howard',r:'¿Qué pasaría si...? · T3',d:'La realidad del episodio "¿Qué pasaría si... Howard el Pato se casara?", en la que Howard y Darcy Lewis se casan.',rel:['howard_b','darcy_b','p51']}
);
DB.travel.push('ttormenta','tboda');
const C6=o=>DB.chars.push(Object.assign({pw:[],af:[],var:[],rl:[]},o));
C6({id:'tormenta',uv:'ttormenta',n:'Tormenta',aka:'Storm',r:'Ororo Munroe',k:'heroe',a:'Alison Sealy-Smith (voz)',d:'La mutante de los X-Men que controla el clima. En ¿Qué pasaría si...? es la Diosa del Trueno y empuña Mjolnir. Es su primera aparición en el UCM, con la misma actriz de voz de X-Men: La serie animada y X-Men \'97.',pw:['Control del clima','Mjolnir'],rl:['capcarter','vigilante']});
C6({id:'eminence',uv:'twhatif',n:'Eminence',r:'Eminence',k:'cosmico',a:'Voz original',d:'Una de las Vigilantes que aparecen en la tercera temporada de ¿Qué pasaría si...?, al pedir cuentas a Uatu por intervenir en el multiverso.',pw:['Poder de los Vigilantes'],rl:['vigilante','incarnate','executioner']});
C6({id:'incarnate',uv:'twhatif',n:'Incarnate',r:'Incarnate',k:'cosmico',a:'Voz original',d:'Otro miembro de la raza de los Vigilantes, presentado en la tercera temporada.',pw:['Poder de los Vigilantes'],rl:['vigilante','eminence']});
C6({id:'executioner',uv:'twhatif',n:'Executioner',r:'Executioner',k:'cosmico',a:'Voz original',d:'Un Vigilante de la tercera temporada encargado de hacer cumplir el juramento de no intervenir.',pw:['Poder de los Vigilantes'],rl:['vigilante','eminence']});
C6({id:'howard',n:'Howard el Pato',aka:'Howard the Duck',r:'Howard el Pato',k:'secundario',a:'Seth Green (voz)',d:'Pato antropomorfo y cínico. Aparece en la colección del Coleccionista (Guardianes de la Galaxia), en la batalla final de Endgame y en varias realidades de ¿Qué pasaría si...?, donde llega a casarse con Darcy Lewis.',var:['howard_b'],rl:['coleccionista','darcy']});
C6({id:'darcy',n:'Darcy Lewis',r:'Darcy Lewis',k:'secundario',a:'Kat Dennings',d:'Ayudante de Jane Foster en Nuevo México y Londres. En WandaVision, ya doctora, ayuda a S.W.O.R.D. a estudiar el Hex. En ¿Qué pasaría si...? se casa con Howard el Pato.',var:['darcy_tf','darcy_b'],rl:['jane','selvig','howard']});
C6({id:'selvig',n:'Erik Selvig',r:'Erik Selvig',k:'secundario',a:'Stellan Skarsgård',d:'Astrofísico y mentor de Jane Foster. Loki lo controla con el cetro para abrir el portal del Teseracto en Los Vengadores.',pw:['Astrofísica'],rl:['jane','darcy','thor','loki']});
C6({id:'jimmy',n:'Jimmy Woo',r:'Jimmy Woo',k:'secundario',a:'Randall Park',d:'El agente del FBI que vigila el arresto domiciliario de Scott Lang en Ant-Man y la Avispa. En WandaVision investiga Westview. Su variante sobrevive en Marvel Zombies.',var:['jimmy_z'],rl:['scott','darcy','monica']});
DB.variants.push(
{id:'jane_tf',of:'jane',uv:'tthorfiesta',n:'Jane Foster (Thor hijo único)',r:'Realidad de Thor sin hermano',d:'En la realidad de la fiesta de Thor, Jane intenta poner orden con ayuda de Frigga.',m:'m_libre'},
{id:'darcy_tf',of:'darcy',uv:'tthorfiesta',n:'Darcy Lewis (Thor hijo único)',r:'Realidad de Thor sin hermano',d:'Darcy acompaña a Jane mientras la fiesta de Thor se descontrola.',m:'m_libre'},
{id:'howard_b',of:'howard',uv:'tboda',n:'Howard el Pato (casado)',r:'Realidad de la boda de Howard',d:'El Howard que se casa con Darcy en la tercera temporada.',m:'m_libre'},
{id:'darcy_b',of:'darcy',uv:'tboda',n:'Darcy Lewis (casada con Howard)',r:'Realidad de la boda de Howard',d:'La Darcy que se casa con Howard el Pato.',m:'m_libre'},
{id:'jimmy_z',of:'jimmy',uv:'tzombi',n:'Jimmy Woo (Marvel Zombies)',r:'Realidad zombi',d:'Uno de los supervivientes que acompañan a Kamala en Marvel Zombies.',m:'m_libre'}
);
(()=>{const F=id=>DB.films.find(f=>f.id===id);const add=(id,...c)=>F(id).ch.push(...c);
add('p04','selvig','darcy');add('p06','selvig');add('p08','selvig','darcy');add('p11','selvig');add('p10','howard');add('p22','howard');add('p20','jimmy');add('p24','darcy','jimmy');
add('p28','jane_tf','darcy_tf','howard');add('p51','tormenta','eminence','incarnate','executioner','howard_b','darcy_b');add('p59','jimmy_z');
F('p51').rel.push('ttormenta','tboda');
DB.chars.find(c=>c.id==='vigilante').rl.push('eminence','incarnate','executioner');
DB.chars.find(c=>c.id==='vigilante').d+=' En la tercera temporada, otros Vigilantes como Eminence, Incarnate y Executioner le piden cuentas.';
const z=DB.earths.find(e=>e.id==='tzombi');z.rel.push('jimmy_z');
DB.chars.find(c=>c.id==='jane').var=['jane_tf'];
FAQ.p51=[['¿Quién es la Tormenta de ¿Qué pasaría si...?','Ororo Munroe, de los X-Men, en una realidad en la que empuña Mjolnir como Diosa del Trueno. Es su debut en el UCM.','C'],['¿Hay más Vigilantes además de Uatu?','Sí. En la tercera temporada aparecen otros, como Eminence, Incarnate y Executioner.','C']];F('p51').faq=FAQ.p51;})();
/* ===== Corrección: la boda de Howard y Darcy es en la realidad de Thor hijo único ===== */
(()=>{DB.earths.splice(DB.earths.findIndex(e=>e.id==='tboda'),1);DB.travel=DB.travel.filter(t=>t!=='tboda');
DB.variants.splice(DB.variants.findIndex(v=>v.id==='darcy_b'),1);
const dv=DB.variants.find(v=>v.id==='darcy_tf');dv.n='Darcy Lewis (realidad de Thor hijo único)';dv.d='Conoce a Howard el Pato en la fiesta de Thor en Las Vegas (temporada 1). En la temporada 3 se revela que se casaron allí y que tienen una hija, Byrdie, que nace de un huevo.';
const hv=DB.variants.find(v=>v.id==='howard_b');hv.uv='tthorfiesta';hv.n='Howard el Pato (realidad de Thor hijo único)';hv.r='Realidad de Thor sin hermano';hv.d='Conoce a Darcy en la fiesta de Thor, se casa con ella en Las Vegas y es padre de Byrdie.';
DB.chars.find(c=>c.id==='darcy').var=['darcy_tf'];
DB.variants.push({id:'loki_hielo',of:'loki',uv:'tthorfiesta',n:'Loki gigante de hielo',r:'Realidad de Thor sin hermano',d:'Sin la adopción de Odín, Loki crece como gigante de hielo en Jotunheim. En la temporada 3 abre una estación de esquí y ayuda a Howard y Darcy a esconderse.',m:'m_libre'});
DB.chars.find(c=>c.id==='loki').var.push('loki_hielo');
DB.chars.push({id:'byrdie',uv:'tthorfiesta',n:'Byrdie',r:'Byrdie',k:'secundario',a:'Voz original',d:'Hija de Darcy Lewis y Howard el Pato, nacida de un huevo. Aparece después junto a los héroes del episodio "¿Qué pasaría si... el Vigilante desapareciera?".',pw:[],af:[],var:[],rl:['darcy_tf','howard_b']});
const t=DB.earths.find(e=>e.id==='tthorfiesta');t.d='Odín no adopta a Loki y Thor crece como hijo único. Llega a la Tierra para montar una fiesta intergaláctica en Las Vegas, donde Darcy Lewis conoce a Howard el Pato. En la temporada 3, la misma realidad muestra su boda, el nacimiento de su hija Byrdie y a un Loki gigante de hielo.';
t.rel=['thor_fiesta','jane_tf','darcy_tf','howard_b','byrdie','loki_hielo','p28','p51'];
DB.films.find(f=>f.id==='p51').rel=DB.films.find(f=>f.id==='p51').rel.filter(r=>r!=='tboda').concat('tthorfiesta');
const p51=DB.films.find(f=>f.id==='p51');p51.ch=p51.ch.filter(c=>c!=='darcy_b').concat('darcy_tf','byrdie','loki_hielo');
p51.faq.push(['¿La boda de Howard y Darcy es en una realidad nueva?','No. Es la misma realidad de Thor hijo único de la primera temporada: se conocieron en su fiesta de Las Vegas.','C']);})();

/* ===== Colecciones: álbum de cromos ===== */
DB.album={
personaje:{n:'Personajes',sello:'Sujeto identificado',ids:['tony','steve','thor','hulk','natasha','clint','loki','thanos','strange','peter','tchalla','carol','wanda','vision','quill','gamora','rocket','groot','nebula','bucky','sam','scott','fury','kamala','shangchi','yelena','mobius','sylvie','srtaminutos','deadpool','lobezno','reed','doom','tormenta','howard','peter2','peter3']},
vehiculo:{n:'Vehículos',sello:'Vehículo registrado',ids:['v_milano','v_benatar','v_heli','v_quinjet','v_sanctuary','v_statesman','v_furgoneta','v_stomper','v_quinjet2','v_planeador']},
objeto:{n:'Objetos',sello:'Artefacto catalogado',ids:['o_mjolnir','o_stormbreaker','o_escudo','o_teseracto','o_eter','o_orbe','o_cetro','o_ojo','o_guantelete','o_reactor','o_anillos','o_darkhold','o_tempad','o_pym','o_brazalete','o_tentaculos','o_simbionte','o_lanzarredes']},
lugar:{n:'Localizaciones',sello:'Coordenadas fijadas',ids:['l_asgard','l_nuevayork','l_wakanda','l_sakaar','l_vormir','l_titan','l_sapiencial','l_kamartaj','l_cuantico','l_ciudadela','l_westview','l_talo','l_talokan','l_sokovia','l_estatua','l_reloj','l_bugle','l_complejo']},
bso:{n:'Bandas sonoras',sello:'Grabación archivada',ids:[]}
};
DB.album.bso.ids=DB.films.filter(f=>f.mus&&!f.up&&f.tp!=='animacion'||['p28','p59'].includes(f.id)).sort((a,b)=>a.d.localeCompare(b.d)).map(f=>f.id);

/* ===== Logros ===== */
DB.logros=[
['primer','Primer expediente','Abrir un expediente del archivo.',0],
['arch50','Archivista','Consultar 50 expedientes.',0],
['archall','Archivista total','Consultar todos los expedientes del archivo.',1],
['dudas20','Sin dudas','Abrir 20 dudas resueltas.',0],
['viaje1','Primer salto','Viajar a otro universo.',0],
['viaje10','Viajero del multiverso','Visitar 10 destinos distintos.',0],
['casa','Hogar, dulce hogar','Volver a Tierra-1218 tras un viaje.',0],
['falso','Coordenadas falsas','Intentar viajar a Tierra-833.',1],
['colapso','Turista del desastre','Viajar a un universo colapsado.',1],
['provisional','Explorador sin mapa','Viajar a un universo que no consta en el archivo.',1],
['tiv10','Charla con TIV','Hacer 10 preguntas a TIV.',0],
['tiv50','Mejor amigo de un reloj','Hacer 50 preguntas a TIV.',0],
['tivno','Pregunta incómoda','Preguntar a TIV algo que no sabe.',1],
['ironman','Yo soy...','Decirle a TIV la frase más famosa de Tony Stark.',1],
['reunios','Reuníos','Escribir a TIV el grito de guerra de los Vengadores.',1],
['groot','Vocabulario limitado','Hablar con TIV como Groot.',1],
['hydra','Expediente sospechoso','Decir a TIV el saludo de HYDRA.',1],
['inevitable','Inevitable','Escribir a TIV la frase de Thanos.',1],
['noctambulo','Noctámbulo','Usar el terminal entre las 3 y las 4 de la madrugada.',1],
['ygg','Jardinero cósmico','Pasar 5 minutos seguidos mirando Yggdrasil.',1],
['cromo1','Primer cromo','Guardar tu primer cromo en el álbum.',0],
['cromotipos','Coleccionista','Tener al menos un cromo de cada tipo.',0],
['cromo25','Álbum serio','Guardar 25 cromos.',0],
['poda1','Primera poda','Usar el bastón de poda.',0],
['poda10','Podador profesional','Podar 10 veces.',0],
['podacam','Poda en directo','Podar a alguien con la cámara.',0],
['loki','Variante de variantes','Abrir los expedientes de Loki y de todas sus variantes.',1],
['clasico','Nostalgia de fósforo','Desactivar el modo confort.',1],
['arranques','Agente veterano','Arrancar el terminal 25 veces.',0],
['xmas_gorro','¡Feliz Navidad, Freak!','Abrir el expediente de Happy Hogan convertido en Freak.',1],
['xmas_luces','Espíritu navideño','Abrir el expediente de la realidad en la que Happy salva la Navidad.',1],
['trafico','Tráfico multiversal','Avistar un visitante entre las ramas de Yggdrasil.',1],
['companero1','Compañero de oficina','Añadir a tu primer compañero de oficina.',0],
['companero5','Oficina llena','Tener 5 compañeros de oficina.',0],
['juego1','Primera partida','Jugar a una consola de entrenamiento.',0],
['juego50','Récord de oficina','Conseguir 50 puntos en una consola.',0],
['jefe1','Amenaza neutralizada','Derrotar a un ente poderoso en una misión del momento.',0],
['jefe5','Cazador de entes','Derrotar a 5 entes poderosos.',1],
['compra1','Cliente de la ACM','Comprar algo en la tienda.',0],
['tamagochi','Cuidador oficial','Cuidar de TIV 20 veces.',1],
['rico','Ahorrador multiversal','Tener 1.000 créditos a la vez.',1],
['consolas','Jugón de la ACM','Jugar a todas las consolas de entrenamiento.',0],
['tienda5','Cliente fiel','Tener 5 artículos de la tienda.',0],
['semanas','Visitante semanal','Visitar la tienda en 3 semanas distintas.',0],
['personalidades','Personalidad múltiple','Probar 3 personalidades de TIV.',1],
['glitch','Fallo en la matriz','Activar tu primer bug secreto del terminal.',1],
['yggmuerte','Testigo del fin','Ver la muerte de Yggdrasil en el archivo histórico.',0],
['reparado','Servicio técnico','Reparar el terminal tras la caída del multiverso.',0],
['albumes','¡Excelsior!','Completar todos los álbumes de fotos.',1],
['todo','Completista','Desbloquear todos los demás logros.',0]
];
DB.frases=[
[/^yo soy iron ?man/,'ironman','Y yo soy un reloj de arena. Cada uno lleva su cruz.'],
[/vengadores,? reun|avengers,? assemble/,'reunios','Reunidos quedan. Aunque aquí solo estamos usted y yo.'],
[/^yo soy groot/,'groot','Yo soy TIV. Entendido perfectamente, por cierto.'],
[/hail hydra|heil hydra|salve hydra/,'hydra','Queda anotado en su expediente. En rojo.'],
[/yo soy inevitable|i am inevitable/,'inevitable','Y yo soy puntual, que es más útil.']
];

/* Navidad: ¿Qué pasaría si...? T2E3 */
DB.earths.push({id:'thappy',tag:'Happy salva la Navidad',n:'Realidad de la Navidad de Happy',r:'¿Qué pasaría si...? · T2 · Episodio 3',d:'En Nochebuena, Happy Hogan se encarga de la seguridad de la fiesta anual en la Torre de los Vengadores, con Darcy Lewis echando una mano. Justin Hammer escapa de prisión con dos secuaces, toma la torre y controla la Legión de Hierro para robar una muestra de sangre de Hulk. Intentando salvarla, Happy se la inyecta por accidente y se transforma poco a poco en un monstruo morado parecido a Hulk que conserva su inteligencia. Hammer le llama "Freak". Inspirado en La jungla de cristal.',des:'Sin designación oficial publicada',rel:['happy_freak','happy','darcy','p47']});
DB.variants.push({id:'happy_freak',of:'happy',uv:'thappy',n:'Freak (Happy Hogan)',r:'Realidad de la Navidad de Happy',d:'Happy Hogan tras inyectarse por accidente sangre de Hulk en Nochebuena. Se vuelve una criatura morada y enorme, pero sigue pensando como Happy. Derrota a Justin Hammer y a la Legión de Hierro y salva la fiesta de Navidad de los Vengadores.',m:'m_libre',aka:'Happy Hulk, Hulk morado, Happy Hogan Hulk'});
{const h=DB.chars.find(c=>c.id==='happy');if(h){h.var=(h.var||[]).concat('happy_freak')}}

/* ===== data8: ¿Qué pasaría si...? completo + Saga de los Defensores (Daredevil) ===== */
(()=>{
const E=id=>DB.earths.find(e=>e.id===id);
const C=id=>DB.chars.find(c=>c.id===id)||DB.variants.find(c=>c.id===id);
const F=id=>DB.films.find(f=>f.id===id);
const SD='Sin designación oficial publicada';

/* ---- 1. nombres descriptivos de las realidades ya existentes ---- */
const REN={
tultron:['Realidad de Ultrón Infinito','Ultrón vence'],
tsinheroes:['Realidad de la venganza de Hank Pym','Mundo sin héroes'],
tkillmonger:['Realidad de Killmonger, salvador de Tony','Killmonger'],
tthorfiesta:['Realidad de Thor hijo único','Thor fiestero'],
tnebula:['Realidad de Nebula, agente Nova','Nebula del Cuerpo Nova'],
tkahhori:['Realidad de Kahhori, la que cambió el mundo','Kahhori'],
tcarter:['Realidad de la Capitana Carter','Peggy, primera Vengadora'],
tstarlord:["Realidad de T'Challa Star-Lord",'Star-Lord de Wakanda'],
ttormenta:['Realidad de Tormenta, Diosa del Trueno','Tormenta con Mjolnir']};
Object.entries(REN).forEach(([id,[n,tag]])=>{const e=E(id);if(!e)return;e.n=n;e.tag=tag;DB.variants.concat(DB.chars).forEach(v=>{if(v.uv===id)v.r=n})});
{const e=E('tsinheroes');e.d='Un asesino elimina uno a uno a los candidatos de la Iniciativa Vengadores antes de que el equipo se forme. Nick Fury descubre que es Hank Pym, que busca venganza por la muerte de Hope en una misión de S.H.I.E.L.D. Loki llega a la Tierra y acaba aliado con Fury.';}
{const e=E('tsupremo');e.r='¿Qué pasaría si...? · T1 · restaurada después';e.d+=' En la temporada 2 roba universos para revivir el suyo hasta que la Capitana Carter y Kahhori destruyen la Forja; el Vigilante lo restaura y Christine Palmer vuelve a la vida. En el final de la serie, Strange es la conciencia de ese universo y quita sus poderes a los Vigilantes que juzgan a Uatu.';}

/* ---- 2. personajes originales que faltaban (primera aparición) ---- */
const ch=(id,n,r,k,a,d,uv,extra)=>{if(C(id))return;DB.chars.push(Object.assign({id,n,r,k,a,d,pw:[],af:[],var:[],rl:[],uv:uv||'t616'},extra||{}))};
ch('howardstark','Howard Stark','Howard Anthony Walter Stark','secundario','Dominic Cooper / John Slattery','Ingeniero y empresario, padre de Tony y cofundador de S.H.I.E.L.D. Ayudó a crear al Capitán América.',null,{rl:['tony','peggy']});
ch('kingo','Kingo','Kingo Sunen','heroe','Kumail Nanjiani','Eterno que dispara energía cósmica con las manos. Lleva siglos escondido en la Tierra como estrella de Bollywood.',null,{rl:['ikaris','arishem']});
ch('melina','Melina Vostokoff','Melina Vostokoff','antiheroe','Rachel Weisz','Científica de la Habitación Roja y figura materna de Natasha y Yelena.',null,{rl:['alexei','natasha']});
ch('dreykov','Dreykov','General Dreykov','villano','Ray Winstone','Creador de la Habitación Roja, que convierte a niñas en Viudas Negras.',null,{rl:['taskmaster','melina']});
ch('nakia','Nakia','Nakia','heroe','Lupita Nyong\'o','Espía wakandiana y gran amor de T\'Challa.',null,{rl:['tchalla','okoye']});
ch('korg','Korg','Korg','secundario','Taika Waititi','Gladiador kronano de piedra, amable y charlatán, que conoce a Thor en Sakaar.',null,{rl:['thor','valkiria']});
ch('grandmaster','Gran Maestro','En Dwi Gast','villano','Jeff Goldblum','Excéntrico gobernante de Sakaar, obsesionado con los combates de gladiadores.',null,{rl:['thor','hulk','topaz']});
ch('topaz','Topaz','Topaz','villano','Rachel House','Guardaespaldas y mano derecha del Gran Maestro en Sakaar.',null,{rl:['grandmaster']});
ch('tchaka',"T'Chaka","T'Chaka",'secundario','John Kani','Rey de Wakanda y padre de T\'Challa. Muere en el atentado de Viena.',null,{rl:['tchalla']});
ch('stane','Obadiah Stane','Obadiah Stane','villano','Jeff Bridges','Socio de Industrias Stark que traiciona a Tony y se convierte en Iron Monger.',null,{rl:['tony','howardstark']});
ch('hammer','Justin Hammer','Justin Hammer','villano','Sam Rockwell','Fabricante de armas rival de Tony Stark. Termina en prisión.',null,{rl:['tony','rhodey']});
ch('mhill','Maria Hill','Maria Hill','secundario','Cobie Smulders','Subdirectora de S.H.I.E.L.D. y mano derecha de Nick Fury.',null,{rl:['fury']});
ch('kaecilius','Kaecilius','Kaecilius','villano','Mads Mikkelsen','Hechicero que traiciona a la Anciana para servir a Dormammu.',null,{rl:['strange','ancestral']});
ch('malekith','Malekith','Malekith','villano','Christopher Eccleston','Líder de los elfos oscuros, que quiere usar el Éter para sumir el universo en la oscuridad.',null,{rl:['thor','jane']});
ch('laufey','Laufey','Laufey','villano','Colm Feore','Rey de los gigantes de hielo de Jotunheim y padre biológico de Loki.',null,{rl:['loki','thor']});
ch('zeus','Zeus','Zeus','villano','Russell Crowe','Dios del trueno griego que gobierna desde la Ciudad Omnipotencia.',null,{rl:['thor']});
ch('billfoster','Bill Foster','Bill Foster','secundario','Laurence Fishburne','Científico y antiguo colaborador de Hank Pym en el Proyecto Goliat.',null,{rl:['hank'],aka:'Goliat'});
ch('burch','Sonny Burch','Sonny Burch','villano','Walton Goggins','Traficante del mercado negro que intenta robar la tecnología cuántica de Pym.',null,{rl:['hank','scott']});
ch('jarvis_e','Edwin Jarvis','Edwin Jarvis','secundario','James D\'Arcy','Mayordomo de Howard Stark y compañero de aventuras de Peggy Carter. Inspiró el nombre de J.A.R.V.I.S.',null,{rl:['howardstark','peggy']});
ch('yingnan','Ying Nan','Ying Nan','heroe','Michelle Yeoh','Tía de Shang-Chi y guardiana de la aldea de Ta Lo.',null,{rl:['shangchi','xialing']});
ch('kwai','Kwai Jun-Fan','Kwai Jun-Fan','heroe','Allen Deng (voz)','Joven inmigrante chino del Oeste de 1872 que ayuda a liberar a los prisioneros de la Capucha. El Vigilante interviene para salvarlo.','t1872',{rl:['shangchi_1872','kate_1872']});
ch('apex','Apex','Apex','villano','Criatura sin voz','Kaiju nacido del intento fallido de Bruce Banner de librarse de Hulk. Crea un ejército de monstruos gamma.','tmech',{rl:['hulk_mega','sam_mech']});

/* ---- 3. universos que faltaban ---- */
const earth=(o)=>{if(!E(o.id)){DB.earths.push(Object.assign({des:SD},o));DB.travel.push(o.id)}};
earth({id:'tquill88',tag:'Quill ataca la Tierra',n:'Realidad de los Vengadores de 1988',r:'¿Qué pasaría si...? · T2 · Episodio 2',d:'En 1988 los Saqueadores no se quedan con el pequeño Peter Quill y Ego se lo lleva. El niño ataca la Tierra, y Howard Stark y Peggy Carter forman un equipo con Hank Pym, una joven Hope van Dyne, T\'Chaka, Bill Foster, el Soldado de Invierno y un joven Thor. Pym convence a Quill de volverse contra su padre.',rel:['quill_88','peggy_88','howard_88','ego','p47']});
earth({id:'tsakaar',tag:'Tony en Sakaar',n:'Realidad de Iron Man varado en Sakaar',r:'¿Qué pasaría si...? · T2 · Episodio 4',d:'En la batalla de Nueva York de 2012, el portal se cierra con Tony Stark al otro lado y acaba en Sakaar. Con Korg, Gamora y Valquiria, gana una carrera contra el Gran Maestro, que hacía trampas. Valquiria se convierte en reina de Sakaar y Tony y Gamora se marchan a enfrentarse a Thanos.',rel:['tony_sakaar','valkiria_reina','gamora_sk','grandmaster','korg','topaz','p47']});
earth({id:'thela',tag:'Hela con los Diez Anillos',n:'Realidad de Hela y los Diez Anillos',r:'¿Qué pasaría si...? · T2 · Episodio 7',d:'Odín destierra a Hela a la Tierra sin poderes. En la China medieval aprende artes marciales en Ta Lo y descubre el poder de los Diez Anillos junto a Xu Wenwu. Vence a Odín, hereda el trono de Asgard, une Asgard y los Diez Anillos y parte a salvar al pueblo de Gamora de Thanos.',rel:['hela_tr','wenwu_hela','p47']});
earth({id:'t1602',tag:'Vengadores de 1602',n:'Realidad de los Vengadores de 1602',r:'¿Qué pasaría si...? · T2 · Episodio 8',d:'Una Inglaterra isabelina inspirada en el cómic Marvel 1602. Héroes y villanos conocidos aparecen atrapados en el año 1602 por una anomalía temporal que provoca incursiones. La Capitana Carter se une a Wanda Merlín, Sir Nicholas Fury y Rogers Hood contra el Rey Thor. Descubren que Rogers es el «Precursor» que causó la anomalía y Carter lo devuelve a su tiempo.',rel:['wanda_merlin','fury_1602','thor_rey','happy_1602','steve_hood','capcarter','p47']});
earth({id:'tmech',tag:'Hulk contra los Mech Vengadores',n:'Realidad de los Mech Vengadores',r:'¿Qué pasaría si...? · T3 · Episodio 1',d:'Bruce Banner intenta librarse de Hulk con radiación gamma y crea a Apex, un kaiju con un ejército de monstruos. Los Vengadores construyen robots gigantes, pero caen. Sam Wilson forma unos nuevos Mech Vengadores con Monica Rambeau, Bucky, Moon Knight, el Guardián Rojo, Melina, Shang-Chi y Nakia. Al final Banner se convierte en el Mega-Hulk, vence a Apex y se queda en una isla como rey de los monstruos.',rel:['sam_mech','hulk_mega','apex','p51']});
earth({id:'tagatha',tag:'Agatha en Hollywood',n:'Realidad de Agatha en Hollywood',r:'¿Qué pasaría si...? · T3 · Episodio 2',d:'En la época dorada de Hollywood, Agatha Harkness se hace actriz en la primera película dirigida por Howard Stark para absorber el poder de Tiamut, el Celestial enterrado en la Tierra. Ya ha robado el poder a los demás Eternos y necesita a Kingo, el último. Llega a convertirse en Celestial, pero Kingo vence a Arishem y la convence de renunciar. Acaban haciendo cine juntos.',rel:['agatha_hw','kingo_hw','howard_hw','arishem','p51']});
earth({id:'tred91',tag:'Guardián Rojo en 1991',n:'Realidad del Guardián Rojo de 1991',r:'¿Qué pasaría si...? · T3 · Episodio 3',d:'En 1991, Alexei Shostakov impide que el Soldado de Invierno mate a Howard y Maria Stark. Juntos persiguen al espía «Rook» hasta Las Vegas y descubren que es Obadiah Stane. Bucky lo mata, Alexei destruye el último vial de suero y Bucky le ayuda a escapar de Dreykov. Años después Alexei lucha junto a los Vengadores.',rel:['alexei_91','bucky_91','stane','dreykov','billfoster','p51']});
earth({id:'temergencia',tag:'La Emergencia destruye la Tierra',n:'Realidad de la Emergencia',r:'¿Qué pasaría si...? · T3 · Episodio 5',d:'El Celestial Tiamut emerge y parte la Tierra. Quentin Beck se queda con Industrias Stark y crea la Federación de Hierro, un ejército de drones. Riri Williams se une a la Alianza (Wong, Okoye, Valquiria y Ying Nan), se fusiona con piezas de Visión y vence a Beck. Proyecta el símbolo de los Vengadores en el cielo para dar esperanza.',rel:['riri_sint','beck_dict','vision_em','p51']});
earth({id:'t1872',tag:'Oeste de 1872',n:'Realidad del Oeste de 1872',r:'¿Qué pasaría si...? · T3 · Episodio 6',d:'En el Lejano Oeste, Shang-Chi busca a su hermana Xialing junto a Kate Bishop, que quiere vengar a su familia. Descubren que la Capucha, que esclaviza a inmigrantes chinos, es una Xialing corrompida. Con ayuda del joven Kwai Jun-Fan liberan a los prisioneros. El Vigilante interviene y los demás Vigilantes lo castigan.',rel:['shangchi_1872','kate_1872','xialing_hood','burch_1872','kwai','p51']});
DB.travel.includes('thappy')||DB.travel.push('thappy');

/* ---- 4. variantes ---- */
const vr=(id,of,uv,n,d,extra)=>{if(C(id))return;DB.variants.push(Object.assign({id,of,uv,n,r:E(uv)?E(uv).n:'',d,m:'m_libre'},extra||{}))};
vr('quill_88','quill','tquill88','Peter Quill (1988)','De niño, Ego se lo lleva en lugar de los Saqueadores y lo usa para atacar la Tierra. Hank Pym lo convence de volverse contra su padre.');
vr('peggy_88','peggy','tquill88','Peggy Carter (1988)','Veterana directora que reúne a un equipo de héroes de los 80 contra Quill y Ego.');
vr('howard_88','howardstark','tquill88','Howard Stark (1988)','Pone su tecnología al servicio del equipo y consigue que el Soldado de Invierno no mate a Quill.');
vr('tony_sakaar','tony','tsakaar','Tony Stark (varado en Sakaar)','Queda atrapado en Sakaar al cerrarse el portal de Nueva York. Construye una armadura nueva y gana la carrera del Gran Maestro.');
vr('valkiria_reina','valkiria','tsakaar','Valquiria, reina de Sakaar','Derrota a Topaz, derrite al Gran Maestro y se queda con el trono de Sakaar.');
vr('gamora_sk','gamora','tsakaar','Gamora (aliada de Tony)','Ayuda a Tony en Sakaar y se marcha con él a enfrentarse a Thanos.');
vr('hela_tr','hela','thela','Hela de los Diez Anillos','Desterrada sin poderes, aprende artes marciales en Ta Lo, domina los Diez Anillos y gana el trono de Asgard.');
vr('wenwu_hela','wenwu','thela','Wenwu (aliado de Hela)','Primero rival y después compañero de lucha de Hela.');
vr('wanda_merlin','wanda','t1602','Wanda Merlín','Hechicera de la corte en la Inglaterra de 1602.');
vr('fury_1602','fury','t1602','Sir Nicholas Fury','Versión isabelina de Nick Fury, al servicio de la resistencia.');
vr('thor_rey','thor','t1602','Rey Thor','Rey tirano de la Inglaterra de 1602. Lleva la Gema del Tiempo en su cetro.');
vr('happy_1602','happy','t1602','Sir Harold «el Feliz» Hogan','Jefe de las fuerzas del Rey Thor.');
vr('steve_hood','steve','t1602','Rogers Hood (el Precursor)','Steve Rogers desplazado a 1602, al estilo de Robin Hood. Su batalla contra Thanos causó la anomalía temporal.');
vr('sam_mech','sam','tmech','Sam Wilson (Mech Vengadores)','Capitán América que lidera a los Mech Vengadores durante diez años de guerra contra los monstruos gamma.');
vr('hulk_mega','hulk','tmech','Mega-Hulk','Banner se transforma en un Hulk gigantesco para vencer a Apex y se convierte en el rey de los monstruos.');
vr('agatha_hw','agatha','tagatha','Agatha Harkness (estrella de Hollywood)','Bruja convertida en estrella de cine que llega a absorber el poder de un Celestial.');
vr('kingo_hw','kingo','tagatha','Kingo, el último Eterno','Coprotagonista de Agatha. Derrota a Arishem y salva la Tierra.');
vr('howard_hw','howardstark','tagatha','Howard Stark (director de cine)','Deja las armas para dirigir su primera película, con ayuda de Edwin Jarvis.');
vr('alexei_91','alexei','tred91','Guardián Rojo (1991)','Impide el asesinato de los Stark y acaba luchando junto a los Vengadores.');
vr('bucky_91','bucky','tred91','Soldado de Invierno (1991)','Su misión contra los Stark fracasa. Mata a Obadiah Stane y ayuda a Alexei a escapar.');
vr('riri_sint','riri','temergencia','Ironheart sintezoide','Riri Williams fusionada con piezas de Visión. Vence a Mysterio y a la Federación de Hierro.');
vr('beck_dict','mysterio','temergencia','Mysterio, señor de la Federación de Hierro','Quentin Beck gobierna los restos de la Tierra con drones e ilusiones de nanitos.');
vr('vision_em','vision','temergencia','Visión (lugarteniente de Beck)','Al servicio de la Federación de Hierro hasta que Riri lo derrota.');
vr('shangchi_1872','shangchi','t1872','Shang-Chi (1872)','Busca a su hermana en el Lejano Oeste y se niega a luchar contra ella.');
vr('kate_1872','kate','t1872','Kate Bishop (1872)','Pistolera que busca venganza contra la Capucha por la muerte de su familia.');
vr('xialing_hood','xialing','t1872','La Capucha (Xu Xialing)','Xialing, corrompida, mata a la Capucha original y se queda con sus poderes.');
vr('burch_1872','burch','t1872','Sonny Burch (1872)','Hipnotizador al servicio de la Capucha y asesino de los padres de Kate.');
vr('byrdie_adulta','byrdie','twhatif','Byrdie adulta','Ya mayor, se une al equipo de la Capitana Carter contra las incursiones y acaba ayudando al Vigilante.');
vr('ultron_redimido','ultron','twhatif','Ultrón Infinito (variante redimida)','Otra variante de Ultrón Infinito. Admite su error, ayuda a rescatar al Vigilante y se sacrifica.');

/* ---- 5. finales de la serie ---- */
{const c=C('capcarter');if(c)c.d+=' En el final de la serie se sacrifica para llevar a todos al universo de Strange Supremo.';}
{const c=C('kahhori');if(c)c.d+=' Tras el final de la serie, ayuda al Vigilante a observar el multiverso.';}
{const c=C('tormenta');if(c)c.d+=' Forma parte del equipo de la Capitana Carter y acaba ayudando al Vigilante.';}
{const c=C('vigilante');if(c)c.d+=' Lo juzgan por intervenir. La Capitana Carter se sacrifica para salvarlo y, al final, observa el multiverso junto a Kahhori, Byrdie y Tormenta.';}
const p47=F('p47');p47.rel=[...new Set(p47.rel.concat(['tquill88','thappy','tsakaar','thela','t1602','tsupremo']))];p47.ch=[...new Set(p47.ch.concat(['happy_freak','quill_88','tony_sakaar','hela_tr','wanda_merlin','strangesup']))];
p47.ev=['Nebula derrota a Ronan en Xandar','Happy Hogan se convierte en Freak','Valquiria se convierte en reina de Sakaar','Hela gana el trono de Asgard con los Diez Anillos','Strange Supremo se sacrifica y su universo es restaurado'];
const p51=F('p51');p51.rel=[...new Set((p51.rel||[]).concat(['tmech','tagatha','tred91','tthorfiesta','temergencia','t1872','tsupremo','twhatif']))];p51.ch=[...new Set((p51.ch||[]).concat(['sam_mech','hulk_mega','agatha_hw','kingo_hw','alexei_91','bucky_91','riri_sint','beck_dict','shangchi_1872','kate_1872','xialing_hood','kwai','byrdie_adulta','ultron_redimido','capcarter','kahhori','tormenta','eminence','incarnate','executioner']))];
p51.s='Temporada final. Banner crea un kaiju y Sam lidera a los Mech Vengadores; Agatha triunfa en Hollywood; el Guardián Rojo cambia la misión del Soldado de Invierno en 1991; Howard el Pato y Darcy tienen a Byrdie; Riri Williams vence a Mysterio tras la Emergencia; Shang-Chi y Kate Bishop cazan a la Capucha en 1872. Al final, el Vigilante es juzgado por Eminence, Incarnate y Executioner, y la Capitana Carter se sacrifica para salvarlo.';
p51.ev=['Nace Byrdie, hija de Howard y Darcy','Ultrón Infinito se redime y se sacrifica','La Capitana Carter se sacrifica','Strange Supremo quita sus poderes a los Vigilantes que juzgan a Uatu','Kahhori, Byrdie y Tormenta se unen al Vigilante'];

/* ---- 6. Saga de los Defensores: Daredevil (Netflix) ---- */
ch('karen','Karen Page','Karen Page','secundario','Deborah Ann Woll','Secretaria de Nelson y Murdock que se convierte en periodista de investigación. Gran amiga de Matt y de Frank Castle.',null,{rl:['daredevil','foggy','punisher']});
ch('foggy','Foggy Nelson','Franklin «Foggy» Nelson','secundario','Elden Henson','Mejor amigo y socio de Matt Murdock en el bufete Nelson y Murdock. Muere en Daredevil: Born Again.',null,{rl:['daredevil','karen']});
ch('claire','Claire Temple','Claire Temple','secundario','Rosario Dawson','Enfermera que cura a Matt y acaba conectando a todos los Defensores.',null,{rl:['daredevil','lukecage','jessica','ironfist']});
ch('stick','Stick','Stick','antiheroe','Scott Glenn','Maestro ciego que entrenó a Matt y a Elektra para luchar contra la Mano.',null,{rl:['daredevil','elektra']});
ch('elektra','Elektra Natchios','Elektra Natchios','antiheroe','Élodie Yung','Antigua amante de Matt, asesina entrenada por Stick. La Mano la resucita como Cielo Negro.',null,{rl:['daredevil','stick','alexandra'],aka:'Cielo Negro (Black Sky)'});
ch('urich','Ben Urich','Ben Urich','secundario','Vondie Curtis-Hall','Veterano periodista del New York Bulletin que investiga a Fisk. Fisk lo mata.',null,{rl:['karen','kingpin']});
ch('vanessa','Vanessa Fisk','Vanessa Marianna','secundario','Ayelet Zurer','Galerista que se enamora de Wilson Fisk y acaba siendo su esposa y socia.',null,{rl:['kingpin']});
ch('bullseye','Bullseye','Benjamin «Dex» Poindexter','villano','Wilson Bethel','Agente del FBI con una puntería letal. Fisk lo usa para hacerse pasar por Daredevil. En Born Again mata a Foggy.',null,{rl:['daredevil','kingpin','foggy']});
ch('gao','Madame Gao','Madame Gao','villano','Wai Ching Ho','Una de las líderes de la Mano. Trafica con heroína en Hell\'s Kitchen.',null,{rl:['daredevil','alexandra']});
ch('nobu','Nobu Yoshioka','Nobu Yoshioka','villano','Peter Shinkoda','Líder de la Mano en Nueva York. Mata a Elektra.',null,{rl:['daredevil','elektra']});
ch('wesley','James Wesley','James Wesley','villano','Toby Leonard Moore','Mano derecha de Wilson Fisk. Karen lo mata.',null,{rl:['kingpin','karen']});
ch('maggie','Hermana Maggie','Margaret Grace','secundario','Joanne Whalley','Monja del orfanato de Matt. En la temporada 3 se descubre que es su madre.',null,{rl:['daredevil']});
ch('nadeem','Ray Nadeem','Rahul «Ray» Nadeem','secundario','Jay Ali','Agente del FBI que se deja comprar por Fisk y después lo denuncia. Fisk lo mata.',null,{rl:['kingpin','bullseye']});
ch('mahoney','Brett Mahoney','Brett Mahoney','secundario','Royce Johnson','Policía de Nueva York y aliado de Matt y de los Defensores.',null,{rl:['daredevil']});
ch('jessica','Jessica Jones','Jessica Jones','heroe','Krysten Ritter','Detective privada con superfuerza. Miembro de los Defensores.',null,{rl:['lukecage','daredevil','ironfist','trish']});
ch('lukecage','Luke Cage','Carl Lucas','heroe','Mike Colter','Hombre de piel impenetrable y fuerza sobrehumana, protector de Harlem. Miembro de los Defensores.',null,{rl:['jessica','claire','misty']});
ch('ironfist','Iron Fist','Danny Rand','heroe','Finn Jones','Heredero de Rand Enterprises entrenado en K\'un-Lun, capaz de concentrar su chi en el puño. Miembro de los Defensores.',null,{rl:['colleen','lukecage']});
ch('colleen','Colleen Wing','Colleen Wing','heroe','Jessica Henwick','Maestra de artes marciales y pareja de Danny Rand.',null,{rl:['ironfist','misty']});
ch('misty','Misty Knight','Mercedes «Misty» Knight','heroe','Simone Missick','Detective de la policía de Harlem. Pierde un brazo y recibe uno biónico.',null,{rl:['lukecage','colleen']});
ch('trish','Trish Walker','Patricia Walker','secundario','Rachael Taylor','Presentadora de radio y hermana adoptiva de Jessica Jones.',null,{rl:['jessica']});
ch('alexandra','Alexandra Reid','Alexandra Reid','villano','Sigourney Weaver','Líder de la Mano en The Defenders. Resucita a Elektra como Cielo Negro, que acaba matándola.',null,{rl:['elektra','gao']});
ch('murakami','Murakami','Murakami','villano','Yutaka Takeuchi','Uno de los cinco «dedos» de la Mano.',null,{rl:['alexandra']});
ch('bakuto','Bakuto','Bakuto','villano','Ramón Rodríguez','Líder de una rama de la Mano y antiguo maestro de Colleen.',null,{rl:['colleen','alexandra']});
['daredevil'].forEach(id=>{const c=C(id);if(c){c.d='Matt Murdock, abogado ciego de Hell\'s Kitchen con los sentidos potenciados. De noche es Daredevil, el Diablo de Hell\'s Kitchen. Miembro de los Defensores.';c.rl=[...new Set((c.rl||[]).concat(['karen','foggy','elektra','stick','jessica','lukecage','ironfist']))]}});
{const k=C('kingpin');if(k)k.rl=[...new Set((k.rl||[]).concat(['vanessa','wesley','bullseye']))];}
if(!DB.orgs.find(o=>o.id==='g_mano'))DB.orgs.push({id:'g_mano',n:'La Mano',k:'Organización criminal',d:'Antigua organización de ninjas inmortales gobernada por cinco «dedos». Trafica con drogas, busca la sustancia de la resurrección y quiere excavar bajo Nueva York.',obj:'Inmortalidad y poder',m:['alexandra','gao','nobu','murakami','bakuto','elektra'],rel:['daredevil','stick'],uv:'t616'});
if(!DB.orgs.find(o=>o.id==='g_defensores'))DB.orgs.push({id:'g_defensores',n:'Los Defensores',k:'Equipo de héroes',d:'Equipo urbano de Nueva York formado por Daredevil, Jessica Jones, Luke Cage e Iron Fist para frenar a la Mano.',obj:'Proteger Nueva York',m:['daredevil','jessica','lukecage','ironfist'],rel:['g_mano','claire'],uv:'t616'});
const CANON=[['¿Es canon en el UCM?','Sí. En enero de 2024 Disney+ añadió las series de Netflix (Daredevil, Jessica Jones, Luke Cage, Iron Fist, The Defenders y The Punisher) al orden cronológico oficial del UCM.','O']];
const film=o=>{if(!F(o.id))DB.films.push(Object.assign({sg:'defensores',tp:'serie',pc:'',rel:['g_mano'],mus:'John Paesano',musn:'',fl:'Saga de los Defensores',u:'',faq:CANON},o))};
film({id:'p71',t:'Daredevil (temporada 1)',d:'2015-04-10',f:2,y:2015,dir:'Steven S. DeKnight (showrunner) · creada por Drew Goddard',cast:['Charlie Cox','Vincent D\'Onofrio','Deborah Ann Woll','Elden Henson'],s:'Matt Murdock, un abogado ciego de Hell\'s Kitchen, sale de noche como justiciero enmascarado para enfrentarse al imperio criminal de Wilson Fisk.',ev:['Matt Murdock se convierte en Daredevil','Fisk mata a Ben Urich','Wilson Fisk es detenido'],ch:['daredevil','kingpin','karen','foggy','claire','stick','urich','vanessa','gao','nobu','wesley']});
film({id:'p72',t:'Daredevil (temporada 2)',d:'2016-03-18',f:3,y:2015,dir:'Douglas Petrie y Marco Ramirez (showrunners)',cast:['Charlie Cox','Jon Bernthal','Élodie Yung','Deborah Ann Woll','Elden Henson'],s:'Llegan a Hell\'s Kitchen el Castigador, un justiciero que mata a los criminales, y Elektra, el antiguo amor de Matt, que lo arrastra a la guerra contra la Mano.',ev:['Aparece el Castigador (Frank Castle)','Nobu mata a Elektra y la Mano se lleva su cuerpo','Matt revela a Karen que es Daredevil'],ch:['daredevil','punisher','elektra','karen','foggy','stick','nobu','gao','kingpin','claire']});
film({id:'p74',t:'The Defenders',d:'2017-08-18',f:3,y:2016,dir:'Marco Ramirez (showrunner)',cast:['Charlie Cox','Krysten Ritter','Mike Colter','Finn Jones','Sigourney Weaver'],s:'Daredevil, Jessica Jones, Luke Cage e Iron Fist unen fuerzas contra la Mano de Alexandra Reid, que ha resucitado a Elektra como el arma Cielo Negro.',ev:['Se forman los Defensores','Elektra mata a Alexandra','Matt desaparece en el derrumbe del Midland Circle'],ch:['daredevil','jessica','lukecage','ironfist','elektra','alexandra','gao','stick','claire','colleen','misty','karen','foggy','trish','murakami','bakuto'],rel:['g_defensores','g_mano']});
film({id:'p73',t:'Daredevil (temporada 3)',d:'2018-10-19',f:3,y:2017,dir:'Erik Oleson (showrunner)',cast:['Charlie Cox','Vincent D\'Onofrio','Deborah Ann Woll','Elden Henson','Wilson Bethel'],s:'Matt sobrevive al derrumbe y se recupera en el orfanato en el que creció. Fisk sale de prisión manipulando al FBI y usa al agente Benjamin Poindexter para hacerse pasar por Daredevil.',ev:['Fisk sale de prisión','Aparece Benjamin Poindexter (Bullseye)','Fisk se casa con Vanessa y vuelve a prisión'],ch:['daredevil','kingpin','karen','foggy','bullseye','maggie','nadeem','vanessa','mahoney']});
{const p=F('p54');if(p){p.ch=[...new Set(p.ch.concat(['karen','foggy','bullseye','vanessa']))];p.faq=[['¿La serie de Netflix es canon?','Sí. En enero de 2024 Disney+ añadió la Saga de los Defensores de Netflix al orden cronológico oficial del UCM, y Born Again continúa su historia.','O']]}}

/* ---- 7. cada variante dentro del expediente de su personaje ---- */
DB.variants.forEach(v=>{const b=DB.chars.find(c=>c.id===v.of);if(b){b.var=b.var||[];if(!b.var.includes(v.id))b.var.push(v.id)}});

/* ---- 8. orden de destinos del viaje multiversal ---- */
{const HEAD=['t1218','tciudadela','tvacio','twhatif','t616','t828','t10005'];
const FA={tpeter2:'2002-05-03',tpeter3:'2012-07-03',tcuantico:'2015-07-17',t833:'2019-07-02',tcarter:'2021-08-11',tstarlord:'2021-08-18',tsinheroes:'2021-08-25',tsupremo:'2021-09-01',tzombi:'2021-09-08',tkillmonger:'2021-09-15',tthorfiesta:'2021-09-22',tultron:'2021-09-29',t838:'2022-05-06',tsiniestro:'2022-05-06b',tmonica:'2023-11-10',tnebula:'2023-12-22',tquill88:'2023-12-23',thappy:'2023-12-24',tsakaar:'2023-12-25',tkahhori:'2023-12-27',thela:'2023-12-28',t1602:'2023-12-29',tmech:'2024-12-22',tagatha:'2024-12-23',tred91:'2024-12-24',temergencia:'2024-12-26',t1872:'2024-12-27',ttormenta:'2024-12-28',tyfnsm:'2025-01-29'};
const all=[...new Set(DB.travel)];const rest=all.filter(t=>!HEAD.includes(t)).sort((a,b)=>(FA[a]||'9999').localeCompare(FA[b]||'9999'));
DB.travel=HEAD.filter(t=>all.includes(t)||DB.earths.find(e=>e.id===t)).concat(rest);}
})();

/* ===== data9: después de Vengadores: Doomsday (estreno en España 17/12/2026) ===== */
(()=>{
const C=id=>DB.chars.find(c=>c.id===id)||DB.variants.find(c=>c.id===id);
const E=id=>DB.earths.find(e=>e.id===id);
const ch=(id,n,r,k,a,d,uv,extra)=>{if(C(id))return;DB.chars.push(Object.assign({id,n,r,k,a,d,pw:[],af:[],var:[],rl:[],uv:uv||'t616'},extra||{}))};

/* ---- la película ---- */
const p=DB.films.find(f=>f.id==='p65');
Object.assign(p,{up:false,u:'',
dir:'Anthony y Joe Russo · guion de Stephen McFeely y Michael Waldron · 150 min',
cast:['Robert Downey Jr.','Chris Evans','Chris Hemsworth','Anthony Mackie','Pedro Pascal','Vanessa Kirby','Florence Pugh','Letitia Wright','Paul Rudd','Sebastian Stan','Tom Hiddleston','Hayley Atwell','Patrick Stewart','Ian McKellen','James Marsden','Channing Tatum'],
s:'El Doctor Doom gana. Steve Rogers y Peggy Carter se escondieron en Tierra-828 para que la AVT no reiniciara su línea temporal, y la energía multiversal que llevaron provocó el accidente en el que murieron la mujer y el hijo de Victor von Doom. Para vengarse, Doom arranca el Corazón del Mundo de Yggdrasil, mata a Loki y desata incursiones en cadena: solo sobreviven Tierra-616, Tierra-828 y Tierra-10005. Destruye la de los X-Men y, cuando las dos últimas chocan, sacrifica a James, el hijo de Steve y Peggy, para crear Battleworld, donde gobierna como Dios Emperador.',
ev:['Doom mata a Loki y arranca el Corazón del Mundo de Yggdrasil','La AVT es destruida y Mobius muere','Las incursiones dejan solo Tierra-616, Tierra-828 y Tierra-10005','Ant-Man se sacrifica destruyendo un cañón de Doom','Tierra-10005 es destruida: mueren Bestia, Cíclope y Rondador Nocturno','Thor duda al ver el rostro de Tony Stark bajo la máscara de Doom y muere','Doom sacrifica a James Rogers y crea Battleworld','Steve Rogers acaba en los fosos de gladiadores de Battleworld'],
pc:'Una cápsula de Stark Solutions (no Stark Industries) se estrella en Battleworld con una variante de Tony Stark dentro, interpretada también por Robert Downey Jr. Continúa en Vengadores: Secret Wars (17 de diciembre de 2027).',
ch:[...new Set(p.ch.concat(['peggy','james_rogers','mobius','tony_stark_ss','xavier','magneto','ciclope','bestia','rondador','mistica','gambito','bucky','sue','johnny','ben','peter2']))],
rel:[...new Set(p.rel.concat(['tbattle','i_yggmuerte','i_avtfin','i_batalla','t616','g_avt']))],
faq:[['¿Quién mata a Loki?','El Doctor Doom, fuera de cámara. Le arranca el Corazón del Mundo, el núcleo de Yggdrasil. Thor y Steve encuentran su cuerpo cuando ya es tarde.','C'],
['¿Qué es Battleworld?','El mundo que crea Doom al final fundiendo lo que queda del multiverso. Lo gobierna como Dios Emperador desde un salón del trono blanco y dorado.','C'],
['¿Doom es Tony Stark?','Bajo la máscara tiene el rostro de Tony Stark; por eso Thor duda en el combate final. La película no lo explica del todo y lo deja para Secret Wars.','D'],
['¿Por qué Doom odia a Steve Rogers?','Steve y Peggy se escondieron en su universo, Tierra-828. La energía multiversal que llevaron afectó a un experimento de Doom: le desfiguró y mató a su mujer y a su hijo.','C'],
['¿Hay escena poscréditos?','Sí. Una cápsula de Stark Solutions se estrella en Battleworld con una variante de Tony Stark. Prepara Secret Wars.','C'],
['¿Muere el Profesor X?','Es probable: queda gravemente herido por una bruja de Doom al intentar curar a Bob (Sentry). La película no lo confirma del todo.','D']]});

/* ---- Battleworld ---- */
DB.earths.push({id:'tbattle',tag:'Mundo de Doom',n:'Battleworld',r:'Lo único que queda del multiverso',des:'Nombre de los cómics Secret Wars (2015)',d:'Mundo creado por el Doctor Doom al fundir los restos de Tierra-616 y Tierra-828 con el poder del Corazón del Mundo y el alma de James Rogers. Doom lo gobierna como Dios Emperador desde un salón del trono blanco y dorado. Tiene fosos de gladiadores (allí está Steve Rogers) y una bóveda con héroes congelados. Continúa en Vengadores: Secret Wars.',rel:['p65','doom','i_batalla','steve','james_rogers'],aka:'Mundo de Batalla'});
DB.travel.splice(1,0,'tbattle');

/* ---- estado de cada universo ---- */
const keep=['t1218','tbattle','t833'];
DB.earths.forEach(e=>{if(keep.includes(e.id))return;
if(e.id==='t616'||e.id==='t828'){e.x=true;e.d='ESTADO: fusionada en Battleworld tras Vengadores: Doomsday. '+e.d;e.r='Fusionada en Battleworld';return}
if(e.id==='t10005'){e.x=true;e.d='ESTADO: destruida en Vengadores: Doomsday. Era uno de los tres universos de la incursión final, junto a Tierra-616 y Tierra-828. Doom volvió contra ella su propio cañón y la destruyó, matando a la mayoría de los X-Men. Antes, los X-Men habían destruido en otra incursión la Tierra de Peter-Dos. '+e.d;e.r='Destruida por Doom en la incursión final';return}
if(e.id==='tciudadela'||e.id==='ttelar'){e.x=true;e.d='ESTADO: la AVT fue destruida por orden de Doom y Loki murió; Yggdrasil se ha secado. '+e.d;e.r='Destruido';return}
if(e.id==='tvacio'||e.id==='tcuantico'||e.id==='twhatif'){e.d='ESTADO: desconocido tras la muerte de Yggdrasil. '+e.d;return}
if(!e.x){e.x=true;e.d='ESTADO: destruida en las incursiones en cadena de Vengadores: Doomsday. '+e.d;e.r=(e.r?e.r+' · ':'')+'Destruida'}});
{const t=E('t1218');if(t)t.d+=' Nota de la ACM: Tierra-1218 está fuera del multiverso del UCM, así que este terminal ha sobrevivido. Funciona en modo de emergencia.';}

/* ---- incidentes ---- */
DB.incidents.forEach(i=>{if(i.id==='i_colapso'){i.n='Colapso del multiverso';i.d+=' Terminó con la victoria de Doom y la creación de Battleworld.'}});
DB.incidents.push(
{id:'i_yggmuerte',lv:5,n:'Muerte de Yggdrasil',y:2027,d:'El Doctor Doom llega al fin del tiempo, mata a Loki y le arranca el Corazón del Mundo, el núcleo de Yggdrasil que mantenía vivas las líneas temporales. El árbol se seca y empiezan las incursiones en cadena.',rel:['p65','loki','doom','ttelar','tbattle']},
{id:'i_avtfin',lv:5,n:'Destrucción de la AVT',y:2027,d:'Por orden de Doom, la Agencia de Variación Temporal es destruida y Mobius muere. Sus restos quedan junto al árbol muerto.',rel:['p65','mobius','g_avt','tciudadela']},
{id:'i_batalla',lv:5,n:'Creación de Battleworld',y:2027,d:'La incursión final es triple: Tierra-616, Tierra-828 y Tierra-10005. Doom vuelve contra Tierra-10005 su propio cañón y la destruye. Cuando Tierra-616 y Tierra-828 chocan, Doom sacrifica el alma de James Rogers para completar su hechizo y funde los restos en un único mundo: Battleworld. Él se proclama Dios Emperador.',rel:['p65','doom','james_rogers','tbattle','t616','t828','t10005']});

/* ---- personajes nuevos y destinos ---- */
ch('james_rogers','James Rogers','James Rogers','secundario','—','Hijo de Steve Rogers y Peggy Carter, nacido en la vida que formaron tras Endgame. Doom sacrifica su alma para crear Battleworld.',null,{rl:['steve','peggy','doom']});
ch('tony_stark_ss','Tony Stark (Stark Solutions)','Variante de Tony Stark','heroe','Robert Downey Jr.','Variante de Tony Stark que llega a Battleworld en una cápsula de Stark Solutions al final de Doomsday. La cápsula cae en un campo vacío de Battleworld, lejos del trono de Doom.','tbattle',{rl:['doom','tony']});
ch('xavier','Professor X','Charles Xavier','heroe','Patrick Stewart','Líder de los X-Men de Tierra-10005. Queda gravemente herido al intentar curar a Bob; probablemente muere.','t10005',{aka:'Profesor X',rl:['magneto','ciclope']});
ch('magneto','Magneto','Erik Lehnsherr','antiheroe','Ian McKellen','Señor del magnetismo de Tierra-10005. Su destino tras Doomsday es desconocido.','t10005',{rl:['xavier','mistica']});
ch('ciclope','Cyclops','Scott Summers','heroe','James Marsden','X-Men de Tierra-10005. Se queda atrás frenando a los Centinelas mientras su Tierra se desmorona.','t10005',{aka:'Cíclope',rl:['xavier']});
ch('bestia','Beast','Hank McCoy','heroe','Kelsey Grammer','X-Men de Tierra-10005. Inutiliza los cañones de Doom y Doom le rompe el cuello con magia.','t10005',{aka:'Bestia',rl:['xavier','doom']});
ch('rondador','Nightcrawler','Kurt Wagner','heroe','Alan Cumming','X-Men de Tierra-10005 que se teletransporta. Muere apuñalado en la lucha contra los Centinelas.','t10005',{aka:'Rondador Nocturno',rl:['mistica']});
ch('mistica','Mystique','Raven Darkhölme','antiheroe','Rebecca Romijn','Mutante cambiaformas de Tierra-10005. Se da por muerta entre los escombros.','t10005',{aka:'Mística',rl:['magneto','rondador']});
ch('gambito','Gambit','Remy LeBeau','heroe','Channing Tatum','Mutante que carga objetos de energía explosiva. Su destino tras Doomsday es desconocido.','t10005',{aka:'Gambito',rl:['xavier']});
const add=(id,txt)=>{const c=C(id);if(c)c.d=(c.d||'')+' '+txt};
add('loki','Muere en Vengadores: Doomsday: Doom le arranca el Corazón del Mundo en Yggdrasil.');
add('thor','Muere en Vengadores: Doomsday: duda al ver el rostro de Tony Stark bajo la máscara de Doom y este lo mata. Su cuerpo va al Valhalla.');
add('mobius','Muere en Vengadores: Doomsday cuando Doom destruye la AVT.');
add('scott','Muere en Vengadores: Doomsday destruyendo un cañón de Doom, tras despedirse de Cassie por teléfono.');
add('doom','En Vengadores: Doomsday destruye el multiverso y crea Battleworld, donde reina como Dios Emperador. Bajo su máscara tiene el rostro de Tony Stark.');
add('steve','En Vengadores: Doomsday pierde a su hijo James y acaba en los fosos de gladiadores de Battleworld.');
add('peggy','En Vengadores: Doomsday, Doom sacrifica a su hijo James. Queda prisionera en Battleworld.');
add('reed','Al final de Vengadores: Doomsday aparece en el salón del trono de Doomstadt, junto al Dios Emperador Doom, alabando sus logros. Su memoria ha sido sustituida.');
add('sue','Al final de Vengadores: Doomsday está junto al trono de Doom en Doomstadt, convertida en Malicia.');
add('johnny','Al final de Vengadores: Doomsday está junto al trono de Doom en Doomstadt, con un aspecto casi monstruoso.');
add('ben','Al final de Vengadores: Doomsday está junto al trono de Doom en Doomstadt, con un aspecto casi monstruoso.');
add('peter2','Muere en Vengadores: Doomsday cuando su Tierra es destruida en una incursión con Tierra-10005: los X-Men la destruyen para salvar la suya.');
DB.tivGreet.gen.push('Parte de emergencia: Yggdrasil ha muerto y el multiverso es ahora Battleworld. Este terminal sigue en pie de milagro.','Doom ha ganado esta ronda, agente. La ACM sigue trabajando desde Tierra-1218.');
DB.tivLines.dept.multi='Multiverso y variantes. Aviso: tras Vengadores: Doomsday casi todos los universos han sido destruidos. Solo queda Battleworld. Usted sigue en Tierra-1218.';
DB.gfaq.push(['¿Qué ha pasado con el multiverso?','En Vengadores: Doomsday, Doom mató a Loki, arrancó el Corazón del Mundo de Yggdrasil y provocó incursiones en cadena. Al final fundió lo que quedaba en Battleworld.','C'],
['¿Qué pasa con la AVT?','Fue destruida por orden de Doom en Vengadores: Doomsday. Mobius murió.','C'],
['¿Quién muere en Doomsday?','Loki, Thor, Mobius, Ant-Man, Bestia, Cíclope, Rondador Nocturno, James Rogers y Peter-Dos. Mística y el Profesor X se dan por muertos.','C'],
['¿Cuándo sale Secret Wars?','Vengadores: Secret Wars está prevista para el 17 de diciembre de 2027.','O']);
})();

/* ---------- mapas de líneas: Tierra-828 y momentos de incursión ---------- */
DB.umaps.t828={n:'Tierra-828 · Los 4 Fantásticos',from:0,to:10,noyears:true,ev:[
{y:.8,n:'Misión espacial y rayos cósmicos',o:'g_4f'},{y:2.2,n:'Nace Franklin',o:'franklin'},{y:3.4,n:'Llega Galactus',o:'i_galactus'},{y:4.6,n:'Sue salva la Tierra',o:'p57'},{y:5.6,n:'Doom aparece junto a Franklin',o:'doom'},
{y:6.7,n:'Empieza la incursión triple',o:'i_colapso',w:true,off:-158},{y:9.3,n:'Fusión en Battleworld',o:'i_batalla',x:true,off:45}],
jump:{y:7.9,n:'La nave de los 4 Fantásticos llega a Tierra-616',o:'p55',sub:'con la incursión triple ya en marcha · final de Thunderbolts*',cap:'Escena final · la nave de los 4 Fantásticos entra en Tierra-616'}};
[['tpeter2','Destruida por los X-Men (Tierra-10005)'],['tpeter3','Destruida en las incursiones de Doomsday']].forEach(([k,t])=>{const M=DB.umaps[k];if(!M)return;M.to=2028;if(!M.ev.some(e=>e.x))M.ev.push({y:2027,n:t,o:k==='tpeter2'?'t10005':'p65',x:true,off:45})});

