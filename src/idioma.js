/* ===== IDIOMA, VOZ Y LETRA =====
   Idiomas: español, inglés, portugués, italiano, francés y alemán. Se traduce lo que está en DIC; lo demás queda en español. En español no cuesta nada.
   Formato de DIC: español|inglés|portugués|italiano|francés|alemán. # es un número y @ un texto cualquiera, que también se traduce si se puede. */
const DIC = `Destino|Destination|Destino|Destinazione|Destination|Ziel
Frenar|Slow down|Frear|Frena|Freiner|Bremsen
Acelerar|Speed up|Acelerar|Accelera|Accélérer|Gas geben
Elegí un destino|Choose a destination|Escolha um destino|Scegli una destinazione|Choisis une destination|Wähle ein Ziel
Volver al puente|Back to the bridge|Voltar à ponte|Torna al ponte|Retour à la passerelle|Zurück zur Brücke
Bajar a la ciudad|Go down to the city|Descer à cidade|Scendi in città|Descendre en ville|Zur Stadt hinunter
Pilotear la nave|Fly the ship|Pilotar a nave|Pilota la nave|Piloter le vaisseau|Schiff steuern
Subir a la nave|Board the ship|Subir na nave|Sali sulla nave|Monter à bord|An Bord gehen
Aceptar la misión|Accept the mission|Aceitar a missão|Accetta la missione|Accepter la mission|Mission annehmen
Nave nodriza|Mothership|Nave-mãe|Nave madre|Vaisseau-mère|Mutterschiff
El heladero y la paloma|The ice cream man and the pigeon|O sorveteiro e a pomba|Il gelataio e il piccione|Le glacier et le pigeon|Der Eismann und die Taube
El calamar cartero|The mailman squid|A lula carteira|Il calamaro postino|Le calamar facteur|Der Tintenfisch-Postbote
El pueblo sin lunes|The town without Mondays|A cidade sem segunda-feira|Il paese senza lunedì|Le village sans lundi|Das Dorf ohne Montag
El ombú que caminaba|The walking ombú tree|O umbuzeiro que andava|L'ombú che camminava|L'ombú qui marchait|Der wandernde Ombú
Mate en la Luna|Mate on the Moon|Mate na Lua|Mate sulla Luna|Un maté sur la Lune|Mate auf dem Mond
Escarcha quiere ir a la playa|Frosty wants to go to the beach|Geadinha quer ir à praia|Brina vuole andare al mare|Givre veut aller à la plage|Reif will an den Strand
El barquito de papel|The little paper boat|O barquinho de papel|La barchetta di carta|Le petit bateau en papier|Das Papierschiffchen
Probar el disparo|Test the shot|Testar o disparo|Prova lo sparo|Tester le tir|Schuss testen
Descansar|Rest|Descansar|Riposo|Repos|Ausruhen
Chispazo|Zap|Choquinho|Scossa|Décharge|Stromschlag
Dron guardián|Guardian drone|Drone guardião|Drone guardiano|Drone gardien|Wächterdrohne
Buscar en YouTube|Search YouTube|Buscar no YouTube|Cerca su YouTube|Chercher sur YouTube|Auf YouTube suchen
Ver videos en YouTube|Watch videos on YouTube|Ver vídeos no YouTube|Guarda video su YouTube|Voir des vidéos sur YouTube|Videos auf YouTube ansehen
Héroes del barrio|Neighborhood heroes|Heróis do bairro|Eroi del quartiere|Héros du quartier|Helden des Viertels
Lunita y el colectivo encantado|Lunita and the enchanted bus|Lunita e o ônibus encantado|Lunita e l'autobus incantato|Lunita et le bus enchanté|Lunita und der verzauberte Bus
Ver cómo se ilumina la ciudad|Watch the city light up|Ver a cidade se iluminar|Guarda la città illuminarsi|Voir la ville s'illuminer|Die Stadt leuchten sehen
Lanzar|Launch|Lançar|Lancia|Lancer|Starten
Diseñá tu cohete|Design your rocket|Projete seu foguete|Progetta il tuo razzo|Conçois ta fusée|Entwirf deine Rakete
Es un perro|It's a dog|É um cachorro|È un cane|C'est un chien|Ein Hund
Es un gato|It's a cat|É um gato|È un gatto|C'est un chat|Eine Katze
Enseñale a la IA|Teach the AI|Ensine a IA|Insegna all'IA|Entraîne l'IA|Trainiere die KI
Aeroespacial|Aerospace|Aeroespacial|Aerospaziale|Aérospatial|Raumfahrt
Inteligencia artificial|Artificial intelligence|Inteligência artificial|Intelligenza artificiale|Intelligence artificielle|Künstliche Intelligenz
¡Vamos, vamos!|Let's go, let's go!|Vamos, vamos!|Andiamo, andiamo!|Allez, allez !|Los, los!
Ver las licencias|See the licences|Ver as licenças|Vedi le licenze|Voir les licences|Lizenzen ansehen
Soltar el cubo|Drop the cube|Soltar o cubo|Lascia il cubo|Lâcher le cube|Würfel loslassen
Apilar cubos|Cube stacking|Empilhar cubos|Impila cubi|Empiler des cubes|Würfel stapeln
Créditos|Credits|Créditos|Crediti|Crédits|Mitwirkende
Desafío del día y nivel|Daily challenge and level|Desafio do dia e nível|Sfida del giorno e livello|Défi du jour et niveau|Tagesaufgabe und Level
Vitrina de logros|Trophy cabinet|Vitrine de conquistas|Vetrina dei trofei|Vitrine des trophées|Trophäenschrank
Misiones y estrellas|Missions and stars|Missões e estrelas|Missioni e stelle|Missions et étoiles|Missionen und Sterne
Mis misiones|My missions|Minhas missões|Le mie missioni|Mes missions|Meine Missionen
Qué se abre en cada nivel|What each level unlocks|O que cada nível libera|Cosa sblocca ogni livello|Ce que débloque chaque niveau|Was jedes Level freischaltet
¡Nivel #!|Level #!|Nível #!|Livello #!|Niveau # !|Level #!
# de # XP|# of # XP|# de # XP|# di # XP|# sur # XP|# von # XP
¡Nuevo! @|New! @|Novo! @|Nuovo! @|Nouveau ! @|Neu! @
¡Desafío del día!|Daily challenge!|Desafio do dia!|Sfida del giorno!|Défi du jour !|Tagesaufgabe!
¡Logro!|Achievement!|Conquista!|Obiettivo!|Succès !|Erfolg!
¡Zona abierta!|Zone unlocked!|Zona liberada!|Zona sbloccata!|Zone débloquée !|Gebiet frei!
¡Acepto!|I accept!|Aceito!|Accetto!|J'accepte !|Angenommen!
Desafiar a @|Challenge @|Desafiar @|Sfida @|Défier @|@ herausfordern
Abandonar|Quit|Abandonar|Abbandona|Abandonner|Aufgeben
Aerotabla|Hoverboard|Prancha voadora|Hoverboard|Aéroplanche|Schwebebrett
cerrada|locked|fechada|chiusa|fermée|gesperrt
Jugarla|Play it|Jogar|Gioca|Jouer|Spielen
Nivel y desafíos|Level and challenges|Nível e desafios|Livello e sfide|Niveau et défis|Level und Aufgaben
Ciencia y Tecnología|Science and Technology|Ciência e Tecnologia|Scienza e tecnologia|Sciences et technologie|Wissenschaft und Technik
Lugares nuevos|New places|Lugares novos|Posti nuovi|Nouveaux lieux|Neue Orte
Central de fusión|Fusion power plant|Usina de fusão|Centrale a fusione|Centrale à fusion|Fusionskraftwerk
Granja|Farm|Fazenda|Fattoria|Ferme|Bauernhof
La granja|The farm|A fazenda|La fattoria|La ferme|Der Bauernhof
Tienda de celulares|Phone shop|Loja de celulares|Negozio di cellulari|Boutique de téléphones|Handyladen
Ropa deportiva|Sportswear|Roupa esportiva|Abbigliamento sportivo|Vêtements de sport|Sportkleidung
Ropa elegante|Formal wear|Roupa elegante|Abiti eleganti|Vêtements élégants|Festkleidung
Show de drones|Drone show|Show de drones|Spettacolo di droni|Spectacle de drones|Drohnenshow
Cubo Veloz|Fast Cube|Cubo Veloz|Cubo Veloce|Cube Rapide|Flitzewürfel
Cubos que se suman|Cubes that add up|Cubos que se somam|Cubi che si sommano|Cubes qui s'additionnent|Würfel addieren
El robot impostor|The impostor robot|O robô impostor|Il robot impostore|Le robot imposteur|Der Hochstapler-Roboter
Buscar cubos dorados|Find golden cubes|Procurar cubos dourados|Cerca i cubi dorati|Chercher les cubes dorés|Goldene Würfel suchen
Cubos dorados|Golden cubes|Cubos dourados|Cubi dorati|Cubes dorés|Goldene Würfel
Sembrar|Plant|Plantar|Semina|Semer|Säen
Vender todo|Sell everything|Vender tudo|Vendi tutto|Tout vendre|Alles verkaufen
Hablar con Don Braulio|Talk to Don Braulio|Falar com Don Braulio|Parla con Don Braulio|Parler à Don Braulio|Mit Don Braulio reden
Hablar con @|Talk to @|Falar com @|Parla con @|Parler à @|Mit @ reden
Vaca|Cow|Vaca|Mucca|Vache|Kuh
Oveja|Sheep|Ovelha|Pecora|Mouton|Schaf
Gallina|Hen|Galinha|Gallina|Poule|Huhn
Chancho|Pig|Porco|Maiale|Cochon|Schwein
Cabra|Goat|Cabra|Capra|Chèvre|Ziege
Acariciar|Pet|Fazer carinho|Accarezza|Caresser|Streicheln
Ordeñar|Milk|Ordenhar|Mungi|Traire|Melken
Juntar los huevos|Collect the eggs|Juntar os ovos|Raccogli le uova|Ramasser les œufs|Eier einsammeln
Encender el reactor|Start the reactor|Ligar o reator|Accendi il reattore|Allumer le réacteur|Reaktor starten
¿Cómo funciona?|How does it work?|Como funciona?|Come funziona?|Comment ça marche ?|Wie funktioniert das?
Comprobar|Check|Verificar|Controlla|Vérifier|Prüfen
Otro experimento|Another experiment|Outro experimento|Un altro esperimento|Une autre expérience|Noch ein Experiment
¡Experimento logrado!|Experiment complete!|Experimento concluído!|Esperimento riuscito!|Expérience réussie !|Experiment geschafft!
Contame un chiste|Tell me a joke|Me conta uma piada|Raccontami una barzelletta|Raconte-moi une blague|Erzähl mir einen Witz
¿Sabés bailar?|Can you dance?|Você sabe dançar?|Sai ballare?|Tu sais danser ?|Kannst du tanzen?
Con el GPS|With the GPS|Com o GPS|Con il GPS|Avec le GPS|Mit dem GPS
En taxi|By taxi|De táxi|In taxi|En taxi|Mit dem Taxi
Otro caso|Another case|Outro caso|Un altro caso|Une autre enquête|Neuer Fall
Entrar a Ciencia y Tecnología|Enter Science and Technology|Entrar em Ciência e Tecnologia|Entra in Scienza e tecnologia|Entrer aux Sciences et technologie|Wissenschaft und Technik betreten
Entrar a la pizzería|Enter the pizzeria|Entrar na pizzaria|Entra in pizzeria|Entrer dans la pizzeria|In die Pizzeria gehen
Entrar a la heladería|Enter the ice cream shop|Entrar na sorveteria|Entra in gelateria|Entrer chez le glacier|In die Eisdiele gehen
Entrar al almacén|Enter the corner store|Entrar na mercearia|Entra nella bottega|Entrer dans l'épicerie|In den Laden gehen
Almacén de Doña Tota|Doña Tota's store|Mercearia da Doña Tota|Bottega di Doña Tota|Épicerie de Doña Tota|Laden von Doña Tota
Doña Tota atiende en el mostrador. Mirá las estanterías.|Doña Tota is at the counter. Have a look at the shelves.|Doña Tota atende no balcão. Olhe as prateleiras.|Doña Tota serve al bancone. Guarda gli scaffali.|Doña Tota sert au comptoir. Regarde les étagères.|Doña Tota bedient an der Theke. Schau dir die Regale an.
Atender el mostrador|Serve customers|Atender no balcão|Servi i clienti|Servir les clients|Kunden bedienen
Seguir mirando|Keep looking|Continuar olhando|Continua a guardare|Continuer à regarder|Weiter umsehen
Preparar pizzas|Make pizzas|Preparar pizzas|Prepara le pizze|Préparer des pizzas|Pizzas machen
Preparar helados|Make ice creams|Preparar sorvetes|Prepara i gelati|Préparer des glaces|Eis machen
Pedido # de #|Order # of #|Pedido # de #|Ordine # di #|Commande # sur #|Bestellung # von #
Siguiente pedido|Next order|Próximo pedido|Prossimo ordine|Commande suivante|Nächste Bestellung
Siguiente cliente|Next customer|Próximo cliente|Prossimo cliente|Client suivant|Nächster Kunde
Seguí el orden del pedido.|Follow the order.|Siga a ordem do pedido.|Segui l'ordine.|Suis l'ordre de la commande.|Halte dich an die Reihenfolge.
Ese no era|Not that one|Não era esse|Non era quello|Ce n'était pas ça|Das war es nicht
Seguir: nivel #|Continue: level #|Continuar: nível #|Continua: livello #|Continuer : niveau #|Weiter: Level #
Ver los mundos|See the worlds|Ver os mundos|Vedi i mondi|Voir les mondes|Welten ansehen
Elegir nivel|Choose level|Escolher nível|Scegli livello|Choisir un niveau|Level wählen
Nivel siguiente|Next level|Próximo nível|Livello successivo|Niveau suivant|Nächstes Level
Ganaste # de # niveles. Estrellas: # de #.|You won # of # levels. Stars: # of #.|Você ganhou # de # níveis. Estrelas: # de #.|Hai vinto # livelli su #. Stelle: # su #.|Tu as gagné # niveaux sur #. Étoiles : # sur #.|Du hast # von # Levels geschafft. Sterne: # von #.
¡Hola, tesoro! ¿Qué andás necesitando?|Hi, dear! What do you need?|Oi, querido! Do que você precisa?|Ciao, tesoro! Di cosa hai bisogno?|Bonjour, mon trésor ! De quoi as-tu besoin ?|Hallo, Schatz! Was brauchst du?
El pan salió del horno recién.|The bread is fresh from the oven.|O pão acabou de sair do forno.|Il pane è appena uscito dal forno.|Le pain sort du four.|Das Brot kommt frisch aus dem Ofen.
Saludos a tu familia, ¿eh?|Say hi to your family!|Lembranças à sua família!|Saluti alla tua famiglia!|Le bonjour à ta famille !|Grüß deine Familie!
Hombre|Man|Homem|Uomo|Homme|Mann
Mujer|Woman|Mulher|Donna|Femme|Frau
cambiar|change|mudar|cambia|changer|ändern
Corte|Haircut|Corte|Taglio|Coupe|Frisur
Color de cabello|Hair color|Cor do cabelo|Colore dei capelli|Couleur des cheveux|Haarfarbe
Barba|Beard|Barba|Barba|Barbe|Bart
Piel|Skin|Pele|Pelle|Peau|Haut
Altura|Height|Altura|Altezza|Taille|Größe
Ropa|Clothes|Roupa|Vestiti|Vêtements|Kleidung
Color de ropa|Clothes color|Cor da roupa|Colore dei vestiti|Couleur des vêtements|Farbe der Kleidung
Pantalón|Trousers|Calça|Pantaloni|Pantalon|Hose
Zapatillas|Sneakers|Tênis|Scarpe|Baskets|Schuhe
Accesorio|Accessory|Acessório|Accessorio|Accessoire|Accessoire
Uniforme|Uniform|Uniforme|Uniforme|Uniforme|Uniform
«Mangia, mangia! Acá nadie se va con hambre.»|“Mangia, mangia! Nobody leaves hungry.”|“Mangia, mangia! Aqui ninguém sai com fome.”|«Mangia, mangia! Qui nessuno va via con la fame.»|« Mangia, mangia ! Ici, personne ne repart le ventre vide. »|„Mangia, mangia! Hier geht niemand hungrig weg.“
«Bonjour! Bon appétit!»|“Bonjour! Bon appétit!”|“Bonjour! Bon appétit!”|«Bonjour! Bon appétit!»|« Bonjour ! Bon appétit ! »|„Bonjour! Bon appétit!“
«¡Pase, vecino! Sale asadito y hay guiso de olla.»|“Come in, neighbor! The barbecue is ready and there's stew.”|“Entre, vizinho! Tem churrasquinho e ensopado.”|«Entri, vicino! C'è la grigliata e anche lo stufato.»|« Entrez, voisin ! Il y a des grillades et du ragoût. »|„Komm rein, Nachbar! Es gibt Gegrilltes und Eintopf.“
«¿Simple o doble? ¡La casa invita el pepinillo!»|“Single or double? The pickle is on the house!”|“Simples ou duplo? O picles é por conta da casa!”|«Semplice o doppio? Il cetriolino lo offre la casa!»|« Simple ou double ? Le cornichon est offert ! »|„Einfach oder doppelt? Die Gurke geht aufs Haus!“
«Todo sale de plantas: nada de carne, leche ni huevo.»|“Everything comes from plants: no meat, milk or egg.”|“Tudo vem das plantas: nada de carne, leite nem ovo.”|«Tutto viene dalle piante: niente carne, latte o uova.»|« Tout vient des plantes : ni viande, ni lait, ni œuf. »|„Alles ist pflanzlich: kein Fleisch, keine Milch, kein Ei.“
«¡Sale una grande de muzza! ¿Porción o entera?»|“One large mozzarella coming up! Slice or whole?”|“Saindo uma grande de muçarela! Fatia ou inteira?”|«Esce una grande alla mozzarella! Trancio o intera?»|« Une grande à la mozzarella ! Une part ou entière ? »|„Eine große Mozzarella-Pizza! Ein Stück oder ganz?“
«¿Cucurucho o vasito? Podés probar antes de elegir.»|“Cone or cup? You can taste before choosing.”|“Casquinha ou copinho? Pode provar antes de escolher.”|«Cono o coppetta? Puoi assaggiare prima di scegliere.»|« Cornet ou pot ? Tu peux goûter avant de choisir. »|„Waffel oder Becher? Du darfst vorher probieren.“
«¡Recién salidas del horno! ¿Saladas o dulces?»|“Fresh out of the oven! Savory or sweet?”|“Recém-saídas do forno! Salgadas ou doces?”|«Appena sfornate! Salate o dolci?»|« Tout juste sortis du four ! Salés ou sucrés ? »|„Frisch aus dem Ofen! Salzig oder süß?“
«¡Hola! Acá todo es fruta de verdad.»|“Hi! Everything here is real fruit.”|“Oi! Aqui tudo é fruta de verdade.”|«Ciao! Qui è tutta frutta vera.»|« Salut ! Ici, tout est fait avec de vrais fruits. »|„Hallo! Hier ist alles aus echtem Obst.“
«Hay de todo para todos. ¿Qué les traigo?»|“Something for everyone. What shall I bring you?”|“Tem de tudo para todos. O que trago?”|«Ce n'è per tutti. Che cosa vi porto?»|« Il y en a pour tous les goûts. Que désirez-vous ? »|„Für jeden ist etwas dabei. Was darf ich bringen?“
¡Seis, sieeete!|Six, seeeven!|Seis, seeete!|Sei, seeette!|Six, seeept !|Sechs, siiieben!
¿Viste los gatos calabaza que bailan?|Have you seen the dancing pumpkin cats?|Você viu os gatos abóbora que dançam?|Hai visto i gatti zucca che ballano?|Tu as vu les chats citrouilles qui dansent ?|Hast du die tanzenden Kürbiskatzen gesehen?
Dicen que 2026 es el nuevo 2016.|They say 2026 is the new 2016.|Dizem que 2026 é o novo 2016.|Dicono che il 2026 è il nuovo 2016.|On dit que 2026 est le nouveau 2016.|Man sagt, 2026 ist das neue 2016.
Elijo creer.|I choose to believe.|Eu escolho acreditar.|Scelgo di crederci.|Je choisis d'y croire.|Ich glaube fest daran.
Anoche hice una casa de bloques y me olvidé la puerta.|Last night I built a block house and forgot the door.|Ontem à noite fiz uma casa de blocos e esqueci a porta.|Ieri sera ho fatto una casa di blocchi e ho dimenticato la porta.|Hier soir, j'ai construit une maison en blocs et j'ai oublié la porte.|Gestern habe ich ein Haus aus Blöcken gebaut und die Tür vergessen.
Le di de comer al Pupo antes que a mí.|I fed my Pupo before myself.|Dei comida ao Pupo antes de mim.|Ho dato da mangiare al mio Pupo prima che a me.|J'ai nourri mon Pupo avant moi.|Ich habe meinen Pupo vor mir gefüttert.
Quedé segundo en la Zona Final. ¡Segundo!|I came second in the Final Zone. Second!|Fiquei em segundo na Zona Final. Segundo!|Sono arrivato secondo nella Zona Finale. Secondo!|J'ai fini deuxième dans la Zone Finale. Deuxième !|Ich wurde Zweiter in der Finalzone. Zweiter!
Llegué al #% en Cubo Dash y me choqué.|I got to #% in Cube Dash and crashed.|Cheguei a #% no Cubo Dash e bati.|Sono arrivato al #% in Cubo Dash e mi sono schiantato.|Je suis arrivé à #% dans Cubo Dash et je me suis écrasé.|Ich kam bei Cubo Dash auf #% und bin gecrasht.
Los zapallos se robaron los huevos otra vez.|The pumpkins stole the eggs again.|As abóboras roubaram os ovos de novo.|Le zucche hanno rubato di nuovo le uova.|Les citrouilles ont encore volé les œufs.|Die Kürbisse haben schon wieder die Eier geklaut.
Ni el Everest puede conmigo.|Not even Everest can beat me.|Nem o Everest pode comigo.|Nemmeno l'Everest può battermi.|Même l'Everest ne peut pas me battre.|Nicht mal der Everest schafft mich.
El tren sale siempre puntual. Casi siempre.|The train is always on time. Almost always.|O trem sai sempre na hora. Quase sempre.|Il treno parte sempre in orario. Quasi sempre.|Le train part toujours à l'heure. Presque toujours.|Der Zug ist immer pünktlich. Fast immer.
Hay trabajo para el que busca.|There's work for those who look.|Tem trabalho para quem procura.|C'è lavoro per chi lo cerca.|Il y a du travail pour qui en cherche.|Wer Arbeit sucht, findet sie.
¡El agua está bárbara!|The water is great!|A água está ótima!|L'acqua è fantastica!|L'eau est super bonne !|Das Wasser ist herrlich!
¿Armamos un castillo de arena?|Shall we build a sandcastle?|Vamos fazer um castelo de areia?|Facciamo un castello di sabbia?|On fait un château de sable ?|Bauen wir eine Sandburg?
Próximo vuelo: el planeta entero.|Next flight: the whole planet.|Próximo voo: o planeta inteiro.|Prossimo volo: il pianeta intero.|Prochain vol : la planète entière.|Nächster Flug: der ganze Planet.
¡Un dinosaurio de verdad!|A real dinosaur!|Um dinossauro de verdade!|Un dinosauro vero!|Un vrai dinosaure !|Ein echter Dinosaurier!
¡Mamá, no es un disfraz!|Mom, that's not a costume!|Mãe, não é fantasia!|Mamma, non è un costume!|Maman, ce n'est pas un déguisement !|Mama, das ist kein Kostüm!
¡Sacale una foto!|Take a picture of it!|Tire uma foto dele!|Fagli una foto!|Prends-le en photo !|Mach ein Foto davon!
¿Eso muerde?|Does it bite?|Isso morde?|Ma morde?|Ça mord ?|Beißt das?
¡Guerra de nieve!|Snowball fight!|Guerra de neve!|Battaglia di neve!|Bataille de neige !|Schneeballschlacht!
¡Me diste en la nariz!|You hit my nose!|Você acertou meu nariz!|Mi hai preso sul naso!|En plein sur le nez !|Du hast meine Nase getroffen!
¡Ey! ¡Ya vas a ver!|Hey! You'll see!|Ei! Você vai ver!|Ehi! Adesso vedi!|Hé ! Tu vas voir !|He! Na warte!
¡Me rindo!|I give up!|Eu me rendo!|Mi arrendo!|Je me rends !|Ich gebe auf!
¡Está bien, devuelvo todo!|Fine, I'll give it all back!|Está bem, devolvo tudo!|Va bene, restituisco tutto!|D'accord, je rends tout !|Na gut, ich gebe alles zurück!
¡No era para tanto!|It wasn't a big deal!|Não era para tanto!|Non era il caso di esagerare!|Ce n'était pas si grave !|So schlimm war es doch nicht!
¡Gracias! ¡Casi me llevan a otro planeta!|Thanks! They almost took me to another planet!|Obrigado! Quase me levaram para outro planeta!|Grazie! Stavano per portarmi su un altro pianeta!|Merci ! Ils ont failli m'emmener sur une autre planète !|Danke! Fast hätten sie mich auf einen anderen Planeten gebracht!
¡Socorro, me abducen!|Help, I'm being abducted!|Socorro, estão me abduzindo!|Aiuto, mi rapiscono gli alieni!|Au secours, on m'enlève !|Hilfe, ich werde entführt!
¡Llegué!|I'm here!|Cheguei!|Sono arrivato!|Me voilà !|Ich bin da!
¡Llegué, @!|I'm here, @!|Cheguei, @!|Sono arrivato, @!|Me voilà, @ !|Ich bin da, @!
¡Uaaau!|Wooow!|Uaaau!|Uaaau!|Waouh !|Wooow!
¿Es un pájaro? ¿Es un avión?|Is it a bird? Is it a plane?|É um pássaro? É um avião?|È un uccello? È un aereo?|C'est un oiseau ? C'est un avion ?|Ist es ein Vogel? Ist es ein Flugzeug?
¡Qué susto, vecino!|You scared me, neighbor!|Que susto, vizinho!|Che spavento, vicino!|Tu m'as fait peur, voisin !|Hast du mich erschreckt, Nachbar!
¡Eh, vos! ¿Qué tenés ahí?|Hey, you! What have you got there?|Ei, você! O que você tem aí?|Ehi, tu! Che cos'hai lì?|Hé, toi ! Qu'est-ce que tu as là ?|He, du! Was hast du da?
¡Encontré @!|I found @!|Encontrei @!|Ho trovato @!|J'ai trouvé @ !|Gefunden: @!
una moneda antigua|an old coin|uma moeda antiga|una moneta antica|une vieille pièce|eine alte Münze
un reloj|a watch|um relógio|un orologio|une montre|eine Uhr
un anillo|a ring|um anel|un anello|une bague|ein Ring
una llave oxidada|a rusty key|uma chave enferrujada|una chiave arrugginita|une clé rouillée|ein rostiger Schlüssel
una tapita|a bottle cap|uma tampinha|un tappo|une capsule|ein Kronkorken
Darle de comer|Feed it|Dar comida|Dargli da mangiare|Lui donner à manger|Füttern
Trabajo|Job|Trabalho|Lavoro|Travail|Arbeit
Cadete|Courier|Entregador|Fattorino|Coursier|Bote
Operario|Worker|Operário|Operaio|Ouvrier|Arbeiter
Maestro|Teacher|Professor|Maestro|Enseignant|Lehrer
Médico|Doctor|Médico|Medico|Médecin|Arzt
Ingeniero|Engineer|Engenheiro|Ingegnere|Ingénieur|Ingenieur
Piloto|Pilot|Piloto|Pilota|Pilote|Pilot
Bombero|Firefighter|Bombeiro|Pompiere|Pompier|Feuerwehrmann
Veterinario|Vet|Veterinário|Veterinario|Vétérinaire|Tierarzt
Arquitecto|Architect|Arquiteto|Architetto|Architecte|Architekt
Cocinero|Cook|Cozinheiro|Cuoco|Cuisinier|Koch
Policía|Police officer|Policial|Polizia|Police|Polizei
Cartero|Mail carrier|Carteiro|Postino|Facteur|Briefträger
Electricista|Electrician|Eletricista|Elettricista|Électricien|Elektriker
Plomero|Plumber|Encanador|Idraulico|Plombier|Klempner
Electromecánico|Electromechanical technician|Eletromecânico|Elettromeccanico|Électromécanicien|Elektromechaniker
Recolector|Collector|Coletor|Operatore ecologico|Éboueur|Müllwerker
Panadero|Baker|Padeiro|Panettiere|Boulanger|Bäcker
Colectivero|Bus driver|Motorista de ônibus|Autista di autobus|Conducteur de bus|Busfahrer
Agricultor|Farmer|Agricultor|Agricoltore|Agriculteur|Landwirt
Científico|Scientist|Cientista|Scienziato|Scientifique|Wissenschaftler
Enfermero|Nurse|Enfermeiro|Infermiere|Infirmier|Krankenpfleger
Jugar|Play|Jogar|Gioca|Jouer|Spielen
Continuar|Continue|Continuar|Continua|Continuer|Weiterspielen
Partida nueva|New game|Novo jogo|Nuova partita|Nouvelle partie|Neues Spiel
Idioma, voz y letra|Language, voice and text|Idioma, voz e letra|Lingua, voce e testo|Langue, voix et texte|Sprache, Stimme und Text
Idioma|Language|Idioma|Lingua|Langue|Sprache
Creá tu personaje, aprendé un oficio y jugá con amigos.|Create your character, learn a trade and play with friends.|Crie seu personagem, aprenda um ofício e jogue com amigos.|Crea il tuo personaggio, impara un mestiere e gioca con gli amici.|Crée ton personnage, apprends un métier et joue avec tes amis.|Erstelle deine Figur, lerne einen Beruf und spiele mit Freunden.
Una ciudad gobernada por sus vecinos con ayuda de las IA.|A city run by its neighbors with help from AI.|Uma cidade governada pelos vizinhos com a ajuda das IAs.|Una città governata dai suoi abitanti con l'aiuto delle IA.|Une ville gouvernée par ses habitants avec l'aide des IA.|Eine Stadt, regiert von ihren Bewohnern mit Hilfe von KI.
Celular: joystick para moverte, deslizá la pantalla para mirar. Compu: WASD, mouse, E acción, espacio salta, V vuela, B vehículos, F celular, C cámara, M mapa, Z poder o láser.|Phone: joystick to move, swipe the screen to look around. Computer: WASD, mouse, E action, space jump, V fly, B vehicles, F phone, C camera, M map, Z power or laser.|Celular: joystick para andar, deslize a tela para olhar. Computador: WASD, mouse, E ação, espaço pula, V voa, B veículos, F celular, C câmera, M mapa, Z poder ou laser.|Telefono: joystick per muoverti, scorri lo schermo per guardare. Computer: WASD, mouse, E azione, spazio salta, V vola, B veicoli, F telefono, C camera, M mappa, Z potere o laser.|Téléphone : joystick pour bouger, glisse sur l'écran pour regarder. Ordinateur : WASD, souris, E action, espace sauter, V voler, B véhicules, F téléphone, C caméra, M carte, Z pouvoir ou laser.|Handy: Joystick zum Bewegen, wischen zum Umsehen. Computer: WASD, Maus, E Aktion, Leertaste springen, V fliegen, B Fahrzeuge, F Handy, C Kamera, M Karte, Z Kraft oder Laser.
Los personajes hablan|Characters speak|Os personagens falam|I personaggi parlano|Les personnages parlent|Die Figuren sprechen
Con voz y letras|With voice and text|Com voz e texto|Con voce e testo|Avec voix et texte|Mit Stimme und Text
Solo con letras|Text only|Só com texto|Solo con testo|Texte seulement|Nur mit Text
Solo con voz|Voice only|Só com voz|Solo con voce|Voix seulement|Nur mit Stimme
Velocidad de la voz|Voice speed|Velocidade da voz|Velocità della voce|Vitesse de la voix|Sprechtempo
Lenta|Slow|Lenta|Lenta|Lente|Langsam
Rápida|Fast|Rápida|Veloce|Rapide|Schnell
Leer los menús en voz alta|Read menus aloud|Ler os menus em voz alta|Leggere i menu ad alta voce|Lire les menus à voix haute|Menüs vorlesen
Tamaño de la letra|Text size|Tamanho da letra|Dimensione del testo|Taille du texte|Textgröße
Grande|Large|Grande|Grande|Grande|Groß
Muy grande|Extra large|Muito grande|Molto grande|Très grande|Sehr groß
Probar la voz|Test the voice|Testar a voz|Prova la voce|Tester la voix|Stimme testen
Elegí cómo querés jugar.|Choose how you want to play.|Escolha como você quer jogar.|Scegli come vuoi giocare.|Choisis comment tu veux jouer.|Wähle, wie du spielen willst.
Se traduce lo principal: botones, carta, saludos y avisos. Las historias largas siguen en español.|The main parts are translated: buttons, restaurant menu, greetings and notices. Longer stories are still in Spanish.|O principal está traduzido: botões, cardápio, saudações e avisos. As histórias longas continuam em espanhol.|È tradotta la parte principale: pulsanti, menu, saluti e avvisi. Le storie lunghe restano in spagnolo.|L'essentiel est traduit : boutons, carte, salutations et avis. Les longues histoires restent en espagnol.|Das Wichtigste ist übersetzt: Knöpfe, Speisekarte, Grüße und Hinweise. Längere Geschichten bleiben auf Spanisch.
Este celular no tiene una voz para este idioma. Vas a ver las letras.|This phone has no voice for this language. You will see text instead.|Este celular não tem voz para este idioma. Você verá o texto.|Questo telefono non ha una voce per questa lingua. Vedrai il testo.|Ce téléphone n'a pas de voix pour cette langue. Tu verras le texte.|Dieses Handy hat keine Stimme für diese Sprache. Du siehst den Text.
El sonido está apagado. Prendelo en Pausa, Sonido y voces.|Sound is off. Turn it on in Pause, Sound and voices.|O som está desligado. Ligue em Pausa, Som e vozes.|L'audio è spento. Accendilo in Pausa, Suoni e voci.|Le son est coupé. Active-le dans Pause, Son et voix.|Der Ton ist aus. Schalte ihn unter Pause, Ton und Stimmen ein.
¡Hola! Así suena mi voz en Ciudad Cubo.|Hello! This is how I sound in Cube City.|Olá! É assim que eu falo na Cidade Cubo.|Ciao! Così suona la mia voce a Città Cubo.|Salut ! Voici ma voix à Cube-Ville.|Hallo! So klinge ich in Würfelstadt.
Opciones|Options|Opções|Opzioni|Options|Optionen
Volver|Back|Voltar|Indietro|Retour|Zurück
Cerrar|Close|Fechar|Chiudi|Fermer|Schließen
Seguir|Continue|Continuar|Avanti|Continuer|Weiter
¡Seguir!|Continue!|Continuar!|Avanti!|Continuer !|Weiter!
Ahora no|Not now|Agora não|Non ora|Pas maintenant|Jetzt nicht
Cancelar|Cancel|Cancelar|Annulla|Annuler|Abbrechen
Entrar|Enter|Entrar|Entra|Entrer|Hineingehen
Salir|Exit|Sair|Esci|Sortir|Verlassen
Entendido|Got it|Entendi|Capito|Compris|Verstanden
Terminar|Finish|Terminar|Finisci|Terminer|Beenden
Otra vez|Again|De novo|Ancora|Encore|Noch einmal
Chau|Bye|Tchau|Ciao|Au revoir|Tschüss
Reintentar|Try again|Tentar de novo|Riprova|Réessayer|Nochmal versuchen
Probar de nuevo|Try again|Tentar de novo|Riprova|Réessayer|Nochmal versuchen
Probar otra vez|Try again|Tentar de novo|Riprova|Réessayer|Nochmal versuchen
Intentar de nuevo|Try again|Tentar de novo|Riprova|Réessayer|Nochmal versuchen
Guardar|Save|Salvar|Salva|Enregistrer|Speichern
Dejar|Leave|Deixar|Lascia|Laisser|Lassen
Listo|Done|Pronto|Fatto|Terminé|Fertig
¡Listo!|Done!|Pronto!|Fatto!|Terminé !|Fertig!
Aceptar|Accept|Aceitar|Accetta|Accepter|Annehmen
Dale|OK|Vamos|Va bene|D'accord|Okay
¡Dale!|Let's go!|Vamos!|Dai!|Allez !|Los!
¡Vamos!|Let's go!|Vamos!|Andiamo!|Allons-y !|Los geht's!
Vamos|Let's go|Vamos|Andiamo|Allons-y|Los geht's
Sí|Yes|Sim|Sì|Oui|Ja
No|No|Não|No|Non|Nein
Después|Later|Depois|Dopo|Après|Später
Más tarde|Later|Mais tarde|Più tardi|Plus tard|Später
Ver más|See more|Ver mais|Vedi altro|Voir plus|Mehr anzeigen
Ver todo|See all|Ver tudo|Vedi tutto|Tout voir|Alles anzeigen
Otra|Another|Outra|Un'altra|Une autre|Noch eine
Revancha|Rematch|Revanche|Rivincita|Revanche|Revanche
Pausa|Paused|Pausa|Pausa|Pause|Pause
Seguir jugando|Keep playing|Continuar jogando|Continua a giocare|Continuer à jouer|Weiterspielen
Jugar en línea|Play online|Jogar online|Gioca online|Jouer en ligne|Online spielen
Sonido y voces|Sound and voices|Som e vozes|Suoni e voci|Son et voix|Ton und Stimmen
Música|Music|Música|Musica|Musique|Musik
Gráficos|Graphics|Gráficos|Grafica|Graphismes|Grafik
Automáticos|Automatic|Automáticos|Automatica|Automatiques|Automatisch
Altos|High|Altos|Alta|Élevés|Hoch
Livianos|Light|Leves|Leggera|Légers|Niedrig
Ultralivianos|Ultra light|Ultraleves|Ultraleggera|Ultralégers|Sehr niedrig
Empezar de cero|Start over|Começar do zero|Ricomincia da zero|Recommencer à zéro|Neu anfangen
¿Empezar de cero?|Start over?|Começar do zero?|Ricominciare da zero?|Recommencer à zéro ?|Neu anfangen?
Se borran la plata y las misiones guardadas.|Your saved money and missions will be erased.|O dinheiro e as missões salvas serão apagados.|Si cancellano i soldi e le missioni salvate.|L'argent et les missions enregistrés seront effacés.|Gespeichertes Geld und Missionen werden gelöscht.
Sí, borrar todo|Yes, erase everything|Sim, apagar tudo|Sì, cancella tutto|Oui, tout effacer|Ja, alles löschen
No, volver|No, go back|Não, voltar|No, indietro|Non, retour|Nein, zurück
¡nuevo!|new!|novo!|nuovo!|nouveau !|neu!
en marcha|active|em andamento|in corso|en cours|läuft
con reserva|booked|com reserva|prenotato|réservé|reserviert
Comer y reservar|Eat and book|Comer e reservar|Mangiare e prenotare|Manger et réserver|Essen und reservieren
Agentes de la ciudad|City agents|Agentes da cidade|Agenti della città|Agents de la ville|Stadt-Agenten
GPS y brújula|GPS and compass|GPS e bússola|GPS e bussola|GPS et boussole|GPS und Kompass
Defensa Civil|Civil Defense|Defesa Civil|Protezione Civile|Protection civile|Katastrophenschutz
Red vecinal|Neighborhood network|Rede de vizinhos|Rete di quartiere|Réseau de quartier|Nachbarschaftsnetz
Árbol Neuronal|Neural Tree|Árvore Neural|Albero Neurale|Arbre neuronal|Neuronaler Baum
Misión Futuro: Tipo 2|Future Mission: Type 2|Missão Futuro: Tipo 2|Missione Futuro: Tipo 2|Mission Futur : Type 2|Mission Zukunft: Typ 2
Himno Nacional|National Anthem|Hino Nacional|Inno Nazionale|Hymne national|Nationalhymne
Invasión extraterrestre|Alien invasion|Invasão alienígena|Invasione aliena|Invasion extraterrestre|Alien-Invasion
Portal dimensional|Dimensional portal|Portal dimensional|Portale dimensionale|Portail dimensionnel|Dimensionsportal
Dinosaurios sueltos|Loose dinosaurs|Dinossauros soltos|Dinosauri in libertà|Dinosaures en liberté|Freilaufende Dinosaurier
Viajar a Marte|Travel to Mars|Viajar a Marte|Viaggio su Marte|Voyager vers Mars|Zum Mars reisen
Mapa y TaxiCubo|Map and CubeTaxi|Mapa e TáxiCubo|Mappa e TaxiCubo|Carte et TaxiCubo|Karte und TaxiCubo
Juegos|Games|Jogos|Giochi|Jeux|Spiele
Con un amigo|With a friend|Com um amigo|Con un amico|Avec un ami|Mit einem Freund
¿Con quién?|With whom?|Com quem?|Con chi?|Avec qui ?|Mit wem?
Contra la compu|Against the computer|Contra o computador|Contro il computer|Contre l'ordinateur|Gegen den Computer
Memoria|Memory|Memória|Memoria|Mémoire|Gedächtnis
Amigos|Friends|Amigos|Amici|Amis|Freunde
Mi personaje|My character|Meu personagem|Il mio personaggio|Mon personnage|Meine Figur
Mi casa|My house|Minha casa|Casa mia|Ma maison|Mein Haus
Mis valores|My values|Meus valores|I miei valori|Mes valeurs|Meine Werte
Volver a casa|Go home|Voltar para casa|Torna a casa|Rentrer à la maison|Nach Hause
Dormir hasta mañana|Sleep until tomorrow|Dormir até amanhã|Dormi fino a domani|Dormir jusqu'à demain|Bis morgen schlafen
Nuevo día en Ciudad Cubo.|A new day in Cube City.|Um novo dia na Cidade Cubo.|Nuovo giorno a Città Cubo.|Un nouveau jour à Cube-Ville.|Ein neuer Tag in Würfelstadt.
Parar la lluvia|Stop the rain|Parar a chuva|Ferma la pioggia|Arrêter la pluie|Regen stoppen
Tormenta con rayos|Thunderstorm|Tempestade com raios|Temporale con fulmini|Orage avec éclairs|Gewitter
Estaciones y fiestas|Seasons and holidays|Estações e festas|Stagioni e feste|Saisons et fêtes|Jahreszeiten und Feste
Cine|Cinema|Cinema|Cinema|Cinéma|Kino
Mapa de la ciudad|City map|Mapa da cidade|Mappa della città|Plan de la ville|Stadtplan
Mapa grande|Big map|Mapa grande|Mappa grande|Grande carte|Große Karte
Ver el planeta|See the planet|Ver o planeta|Vedi il pianeta|Voir la planète|Planeten ansehen
Elegir de una lista|Choose from a list|Escolher de uma lista|Scegli da una lista|Choisir dans une liste|Aus Liste wählen
Volver al mapa|Back to the map|Voltar ao mapa|Torna alla mappa|Retour à la carte|Zurück zur Karte
¿Adónde vamos?|Where are we going?|Aonde vamos?|Dove andiamo?|Où allons-nous ?|Wohin geht's?
¿A dónde vamos?|Where are we going?|Aonde vamos?|Dove andiamo?|Où allons-nous ?|Wohin geht's?
Tocá un lugar para ir en TaxiCubo por $#.|Tap a place to go by CubeTaxi for $#.|Toque num lugar para ir de TáxiCubo por $#.|Tocca un luogo per andarci in TaxiCubo per $#.|Touche un lieu pour y aller en TaxiCubo pour $#.|Tippe auf einen Ort, um mit TaxiCubo für $# hinzufahren.
TaxiCubo te lleva por $#.|CubeTaxi takes you for $#.|O TáxiCubo leva você por $#.|TaxiCubo ti porta per $#.|TaxiCubo t'emmène pour $#.|TaxiCubo fährt dich für $#.
Llegaste en TaxiCubo.|You arrived by CubeTaxi.|Você chegou de TáxiCubo.|Sei arrivato in TaxiCubo.|Tu es arrivé en TaxiCubo.|Du bist mit TaxiCubo angekommen.
No te alcanza.|You can't afford it.|Seu dinheiro não dá.|Non hai abbastanza soldi.|Tu n'as pas assez d'argent.|Dein Geld reicht nicht.
No te alcanza para el taxi.|You can't afford the taxi.|Seu dinheiro não dá para o táxi.|Non hai abbastanza soldi per il taxi.|Tu n'as pas assez d'argent pour le taxi.|Dein Geld reicht nicht für das Taxi.
Ahora no podés.|You can't right now.|Agora você não pode.|Adesso non puoi.|Tu ne peux pas maintenant.|Das geht gerade nicht.
Amanecer|Dawn|Amanhecer|Alba|Aube|Morgen
Día|Day|Dia|Giorno|Jour|Tag
Atardecer|Dusk|Entardecer|Tramonto|Crépuscule|Abend
Noche|Night|Noite|Notte|Nuit|Nacht
Lluvia|Rain|Chuva|Pioggia|Pluie|Regen
norte|north|norte|nord|nord|Norden
sur|south|sul|sud|sud|Süden
este|east|leste|est|est|Osten
oeste|west|oeste|ovest|ouest|Westen
noreste|northeast|nordeste|nord-est|nord-est|Nordosten
noroeste|northwest|noroeste|nord-ovest|nord-ouest|Nordwesten
sudeste|southeast|sudeste|sud-est|sud-est|Südosten
sudoeste|southwest|sudoeste|sud-ovest|sud-ouest|Südwesten
Norte|North|Norte|Nord|Nord|Norden
Sur|South|Sul|Sud|Sud|Süden
Este|East|Leste|Est|Est|Osten
Oeste|West|Oeste|Ovest|Ouest|Westen
Noreste|Northeast|Nordeste|Nord-est|Nord-est|Nordosten
Noroeste|Northwest|Noroeste|Nord-ovest|Nord-ouest|Nordwesten
Sudeste|Southeast|Sudeste|Sud-est|Sud-est|Südosten
Sudoeste|Southwest|Sudoeste|Sud-ovest|Sud-ouest|Südwesten
Buscá a Don Muzzarella|Find Don Muzzarella|Procure Dom Muzzarella|Cerca Don Muzzarella|Trouve Don Muzzarella|Suche Don Muzzarella
En tu casa, a # m al @.|At your house, # m @.|Na sua casa, a # m ao @.|A casa tua, a # m verso @.|Chez toi, à # m, direction @.|In deinem Haus, # m Richtung @.
También atiende por celular.|You can also call him.|Ele também atende por celular.|Risponde anche al telefono.|Il répond aussi au téléphone.|Er ist auch per Handy erreichbar.
Es el del traje negro, en tu casa.|He's the one in the black suit, at your house.|É o de terno preto, na sua casa.|È quello col vestito nero, a casa tua.|C'est celui en costume noir, chez toi.|Der im schwarzen Anzug, in deinem Haus.
Usá el joystick para acercarte a Don Muzzarella, el del traje negro.|Use the joystick to walk up to Don Muzzarella, in the black suit.|Use o joystick para chegar perto de Dom Muzzarella, de terno preto.|Usa il joystick per avvicinarti a Don Muzzarella, quello col vestito nero.|Utilise le joystick pour t'approcher de Don Muzzarella, en costume noir.|Geh mit dem Joystick zu Don Muzzarella, dem im schwarzen Anzug.
Desde el celular podés jugar en línea.|You can play online from your phone.|Pelo celular você pode jogar online.|Dal telefono puoi giocare online.|Depuis le téléphone, tu peux jouer en ligne.|Über das Handy kannst du online spielen.
Te busca la policía|The police want you|A polícia procura você|La polizia ti cerca|La police te recherche|Die Polizei sucht dich
Energía|Energy|Energia|Energia|Énergie|Energie
Doblá a la derecha|Turn right|Vire à direita|Gira a destra|Tourne à droite|Rechts abbiegen
Doblá a la izquierda|Turn left|Vire à esquerda|Gira a sinistra|Tourne à gauche|Links abbiegen
Pegá la vuelta|Turn around|Dê a volta|Torna indietro|Fais demi-tour|Umdrehen
Seguí al @|Head @|Siga ao @|Prosegui verso @|Continue direction @|Weiter Richtung @
Andá al @|Go @|Vá ao @|Vai verso @|Va direction @|Geh Richtung @
Destino: @. Arrancá hacia el @.|Destination: @. Start heading @.|Destino: @. Comece indo para o @.|Destinazione: @. Parti verso @.|Destination : @. Pars direction @.|Ziel: @. Starte Richtung @.
Llegaste a destino: @.|You have arrived: @.|Você chegou ao destino: @.|Sei arrivato a destinazione: @.|Tu es arrivé : @.|Ziel erreicht: @.
Recalculando.|Recalculating.|Recalculando.|Ricalcolo.|Recalcul.|Neuberechnung.
Recalculando el recorrido…|Recalculating the route…|Recalculando a rota…|Ricalcolo del percorso…|Recalcul de l'itinéraire…|Route wird neu berechnet…
Terminar recorrido|End route|Terminar rota|Termina percorso|Terminer l'itinéraire|Route beenden
Recorrido terminado.|Route ended.|Rota terminada.|Percorso terminato.|Itinéraire terminé.|Route beendet.
Mi objetivo|My goal|Meu objetivo|Il mio obiettivo|Mon objectif|Mein Ziel
tu objetivo|your goal|seu objetivo|il tuo obiettivo|ton objectif|dein Ziel
Lugares de Ciudad Cubo|Places in Cube City|Lugares da Cidade Cubo|Luoghi di Città Cubo|Lieux de Cube-Ville|Orte in Würfelstadt
Otras ciudades|Other cities|Outras cidades|Altre città|Autres villes|Andere Städte
Marcar este lugar|Mark this place|Marcar este lugar|Segna questo luogo|Marquer ce lieu|Diesen Ort markieren
Ya estás ahí.|You are already there.|Você já está lá.|Ci sei già.|Tu y es déjà.|Du bist schon da.
El GPS te marca el recorrido en el piso y en el mapa.|The GPS shows the route on the ground and on the map.|O GPS mostra a rota no chão e no mapa.|Il GPS ti mostra il percorso a terra e sulla mappa.|Le GPS montre l'itinéraire au sol et sur la carte.|Das GPS zeigt die Route auf dem Boden und auf der Karte.
Cómo llegar|Directions|Como chegar|Come arrivare|Itinéraire|Wegbeschreibung
Ir con el GPS|Go with GPS|Ir com o GPS|Vai con il GPS|Y aller avec le GPS|Mit GPS hingehen
Hablar|Talk|Falar|Parla|Parler|Reden
Hablar con el Don|Talk to the Don|Falar com o Dom|Parla con il Don|Parler au Don|Mit dem Don reden
Entrar a casa|Go into the house|Entrar em casa|Entra in casa|Entrer dans la maison|Ins Haus gehen
Salir a la calle|Go outside|Sair para a rua|Esci in strada|Sortir dans la rue|Auf die Straße gehen
Bajar del auto|Get out of the car|Descer do carro|Scendi dall'auto|Sortir de la voiture|Aussteigen
Subir al auto|Get in the car|Entrar no carro|Sali in auto|Monter en voiture|Einsteigen
¿Qué pasó?|What happened?|O que aconteceu?|Che cosa è successo?|Que s'est-il passé ?|Was ist passiert?
Ver el meme|See the meme|Ver o meme|Vedi il meme|Voir le mème|Meme ansehen
Escuchar un chiste|Hear a joke|Ouvir uma piada|Ascolta una barzelletta|Écouter une blague|Einen Witz hören
Contame otra|Tell me another|Conte outra|Raccontane un'altra|Raconte-m'en une autre|Erzähl noch einen
¡Jajaja! Otro|Hahaha! Another|Hahaha! Outra|Ahahah! Un'altra|Hahaha ! Une autre|Hahaha! Noch einen
Trabajar|Work|Trabalhar|Lavora|Travailler|Arbeiten
Trabajar un turno|Work a shift|Trabalhar um turno|Fai un turno di lavoro|Faire un service|Eine Schicht arbeiten
Buscar trabajo|Look for a job|Procurar emprego|Cerca lavoro|Chercher du travail|Arbeit suchen
Entrevista|Interview|Entrevista|Colloquio|Entretien|Vorstellungsgespräch
Entrar al ciber|Enter the internet café|Entrar na lan house|Entra nell'internet café|Entrer au cybercafé|Ins Internetcafé gehen
Entrar al banco|Enter the bank|Entrar no banco|Entra in banca|Entrer à la banque|In die Bank gehen
Entrar al súper|Enter the supermarket|Entrar no supermercado|Entra al supermercato|Entrer au supermarché|In den Supermarkt gehen
Entrar al gimnasio|Enter the gym|Entrar na academia|Entra in palestra|Entrer à la salle de sport|Ins Fitnessstudio gehen
Entrar a la barbería|Enter the barbershop|Entrar na barbearia|Entra dal barbiere|Entrer chez le barbier|Zum Barbier gehen
Entrar a clase|Go to class|Entrar na aula|Entra in classe|Aller en cours|In den Unterricht gehen
Entrar a la escuela|Enter the school|Entrar na escola|Entra a scuola|Entrer à l'école|In die Schule gehen
Entrar al cine|Enter the cinema|Entrar no cinema|Entra al cinema|Entrer au cinéma|Ins Kino gehen
Entrar al museo|Enter the museum|Entrar no museu|Entra al museo|Entrer au musée|Ins Museum gehen
Entrar al shopping|Enter the mall|Entrar no shopping|Entra al centro commerciale|Entrer au centre commercial|Ins Einkaufszentrum gehen
Entrar al hotel|Enter the hotel|Entrar no hotel|Entra in hotel|Entrer à l'hôtel|Ins Hotel gehen
Entrar al teatro|Enter the theater|Entrar no teatro|Entra a teatro|Entrer au théâtre|Ins Theater gehen
Entrar al acuario|Enter the aquarium|Entrar no aquário|Entra all'acquario|Entrer à l'aquarium|Ins Aquarium gehen
Entrar a la biblioteca|Enter the library|Entrar na biblioteca|Entra in biblioteca|Entrer à la bibliothèque|In die Bibliothek gehen
Entrar a la tienda|Enter the store|Entrar na loja|Entra nel negozio|Entrer dans le magasin|In den Laden gehen
Entrar a la farmacia|Enter the pharmacy|Entrar na farmácia|Entra in farmacia|Entrer à la pharmacie|In die Apotheke gehen
Entrar al vivero|Enter the garden center|Entrar no viveiro|Entra nel vivaio|Entrer à la jardinerie|In die Gärtnerei gehen
Entrar a la Municipalidad|Enter City Hall|Entrar na Prefeitura|Entra in Municipio|Entrer à la mairie|Ins Rathaus gehen
Entrar a Batidos|Enter the smoothie bar|Entrar na casa de vitaminas|Entra nella frullateria|Entrer au bar à smoothies|In die Smoothie-Bar gehen
Entrar a comer|Go in to eat|Entrar para comer|Entra a mangiare|Entrer manger|Essen gehen
Sacar pasaje de tren|Buy a train ticket|Comprar passagem de trem|Compra un biglietto del treno|Acheter un billet de train|Zugticket kaufen
Jugar al ajedrez|Play chess|Jogar xadrez|Gioca a scacchi|Jouer aux échecs|Schach spielen
Ajedrez|Chess|Xadrez|Scacchi|Échecs|Schach
Cuatro en línea|Connect four|Lig quatro|Forza quattro|Puissance quatre|Vier gewinnt
Ta-te-ti|Tic-tac-toe|Jogo da velha|Tris|Morpion|Drei gewinnt
Piedra, papel o tijera|Rock, paper, scissors|Pedra, papel e tesoura|Carta, forbice, sasso|Pierre, feuille, ciseaux|Schere, Stein, Papier
Jugar al vóley|Play volleyball|Jogar vôlei|Gioca a pallavolo|Jouer au volley|Volleyball spielen
Patear penales|Take penalties|Bater pênaltis|Tira i rigori|Tirer des penaltys|Elfmeter schießen
¡Patear!|Kick!|Chutar!|Tira!|Tirer !|Schießen!
Salir del agua|Leave the water|Sair da água|Esci dall'acqua|Sortir de l'eau|Aus dem Wasser gehen
Pantalla inteligente|Smart screen|Tela inteligente|Schermo intelligente|Écran intelligent|Smart-Bildschirm
Ir al mostrador|Go to the counter|Ir ao balcão|Vai al bancone|Aller au comptoir|Zur Theke gehen
Medir la presión|Check blood pressure|Medir a pressão|Misura la pressione|Prendre la tension|Blutdruck messen
Sacar una foto|Take a photo|Tirar uma foto|Scatta una foto|Prendre une photo|Foto machen
Preguntar|Ask|Perguntar|Chiedi|Demander|Fragen
Hablar con otro agente|Talk to another agent|Falar com outro agente|Parla con un altro agente|Parler à un autre agent|Mit anderem Agenten reden
Hablar con un agente|Talk to an agent|Falar com um agente|Parla con un agente|Parler à un agent|Mit einem Agenten reden
Escribí tu pregunta|Type your question|Escreva sua pergunta|Scrivi la tua domanda|Écris ta question|Schreib deine Frage
Hola, @. ¿En qué te ayudo?|Hi, @. How can I help?|Oi, @. Como posso ajudar?|Ciao, @. Come posso aiutarti?|Salut, @. Comment puis-je t'aider ?|Hallo, @. Wie kann ich helfen?
Agente simulado. Puede equivocarse. Lo que escribís no sale de tu celular.|Simulated agent. It can be wrong. What you type never leaves your phone.|Agente simulado. Pode errar. O que você escreve não sai do seu celular.|Agente simulato. Può sbagliare. Quello che scrivi non esce dal tuo telefono.|Agent simulé. Il peut se tromper. Ce que tu écris ne quitte pas ton téléphone.|Simulierter Agent. Er kann sich irren. Was du schreibst, verlässt dein Handy nicht.
Ciudad Cubo está gobernada por sus vecinos con ayuda de las IA.|Cube City is run by its neighbors with help from AI.|A Cidade Cubo é governada pelos vizinhos com a ajuda das IAs.|Città Cubo è governata dai suoi abitanti con l'aiuto delle IA.|Cube-Ville est gouvernée par ses habitants avec l'aide des IA.|Würfelstadt wird von ihren Bewohnern mit Hilfe von KI regiert.
Cómo se gobierna|How it is governed|Como é governada|Come si governa|Comment on gouverne|Wie regiert wird
1. Las IA informan y proponen. Las personas votan y deciden.|1. AIs inform and propose. People vote and decide.|1. As IAs informam e propõem. As pessoas votam e decidem.|1. Le IA informano e propongono. Le persone votano e decidono.|1. Les IA informent et proposent. Les personnes votent et décident.|1. KIs informieren und schlagen vor. Menschen stimmen ab und entscheiden.
2. Siempre se dice qué hizo una IA y por qué.|2. It is always stated what an AI did and why.|2. Sempre se diz o que uma IA fez e por quê.|2. Si dice sempre che cosa ha fatto un'IA e perché.|2. On dit toujours ce qu'une IA a fait et pourquoi.|2. Es wird immer gesagt, was eine KI getan hat und warum.
3. Otra parte revisa cada propuesta.|3. Someone else reviews every proposal.|3. Outra parte revisa cada proposta.|3. Qualcun altro controlla ogni proposta.|3. Quelqu'un d'autre vérifie chaque proposition.|3. Jemand anderes prüft jeden Vorschlag.
4. Cualquier vecino puede frenar o cambiar una decisión.|4. Any neighbor can stop or change a decision.|4. Qualquer vizinho pode parar ou mudar uma decisão.|4. Qualsiasi abitante può fermare o cambiare una decisione.|4. Chaque habitant peut arrêter ou changer une décision.|4. Jeder Bewohner kann eine Entscheidung stoppen oder ändern.
5. Los datos de la gente se cuidan y no se venden.|5. People's data is protected and never sold.|5. Os dados das pessoas são protegidos e não são vendidos.|5. I dati delle persone sono protetti e non si vendono.|5. Les données des gens sont protégées et ne sont pas vendues.|5. Die Daten der Menschen werden geschützt und nicht verkauft.
Es una ciudad de juego, con agentes simulados.|This is a game city, with simulated agents.|É uma cidade de jogo, com agentes simulados.|È una città di gioco, con agenti simulati.|C'est une ville de jeu, avec des agents simulés.|Das ist eine Spielstadt mit simulierten Agenten.
Ir al Consejo|Go to the Council|Ir ao Conselho|Vai al Consiglio|Aller au Conseil|Zum Rat gehen
Gracias por contarlo. No es tu culpa y no tenés que resolverlo solo. Hablá hoy con un adulto de confianza: en tu casa, en la escuela o en la salita. En Argentina la línea 102 escucha a chicos y chicas. Si hay peligro ahora, 911. Yo soy un programa de un juego: necesitás a una persona.|Thank you for telling me. It is not your fault and you don't have to solve it alone. Talk today to an adult you trust: at home, at school or at a clinic. In Argentina, line 102 listens to children. If there is danger now, call 911 or your country's emergency number. I am a program in a game: you need a person.|Obrigado por contar. Não é sua culpa e você não precisa resolver isso só. Fale hoje com um adulto de confiança: em casa, na escola ou no posto de saúde. Na Argentina, a linha 102 escuta crianças. Se há perigo agora, 911 ou o número de emergência do seu país. Eu sou um programa de um jogo: você precisa de uma pessoa.|Grazie per averlo raccontato. Non è colpa tua e non devi risolverlo da solo. Parla oggi con un adulto di fiducia: a casa, a scuola o dal medico. In Argentina la linea 102 ascolta bambini e ragazzi. Se c'è pericolo adesso, 911 o il numero di emergenza del tuo Paese. Io sono un programma di un gioco: hai bisogno di una persona.|Merci de l'avoir dit. Ce n'est pas ta faute et tu n'as pas à régler ça tout seul. Parle aujourd'hui à un adulte de confiance : chez toi, à l'école ou chez le médecin. En Argentine, la ligne 102 écoute les enfants. S'il y a danger maintenant, appelle le 911 ou le numéro d'urgence de ton pays. Je suis un programme dans un jeu : tu as besoin d'une personne.|Danke, dass du das erzählst. Es ist nicht deine Schuld und du musst das nicht allein lösen. Sprich heute mit einem Erwachsenen, dem du vertraust: zu Hause, in der Schule oder beim Arzt. In Argentinien hört die Nummer 102 Kindern zu. Bei akuter Gefahr: 911 oder die Notrufnummer deines Landes. Ich bin ein Programm in einem Spiel: Du brauchst einen Menschen.
Eso es una urgencia: llamá ya al 107 y avisale a un adulto. Decí dónde estás y qué pasó, y no cortes. Yo soy un programa y no puedo atenderte.|This is an emergency: tell an adult and call 107 in Argentina, or your country's emergency number, right now. Say where you are and what happened, and don't hang up. I am a program and can't treat you.|Isso é uma emergência: avise um adulto e ligue já para o 107 na Argentina, ou para o número de emergência do seu país. Diga onde você está e o que aconteceu, e não desligue. Eu sou um programa e não posso atender você.|È un'emergenza: avvisa un adulto e chiama subito il 107 in Argentina, o il numero di emergenza del tuo Paese. Di' dove sei e che cosa è successo, e non riagganciare. Io sono un programma e non posso curarti.|C'est une urgence : préviens un adulte et appelle tout de suite le 107 en Argentine, ou le numéro d'urgence de ton pays. Dis où tu es et ce qui s'est passé, et ne raccroche pas. Je suis un programme et je ne peux pas te soigner.|Das ist ein Notfall: Sag einem Erwachsenen Bescheid und ruf sofort an: 107 in Argentinien oder die Notrufnummer deines Landes. Sag, wo du bist und was passiert ist, und leg nicht auf. Ich bin ein Programm und kann dich nicht behandeln.
Tu personaje|Your character|Seu personagem|Il tuo personaggio|Ton personnage|Deine Figur
Creá tu personaje|Create your character|Crie seu personagem|Crea il tuo personaggio|Crée ton personnage|Erstelle deine Figur
Nombre|Name|Nome|Nome|Nom|Name
¡Qué calor hace hoy!|It's so hot today!|Que calor faz hoje!|Che caldo fa oggi!|Qu'il fait chaud aujourd'hui !|Ist das heiß heute!
¿Viste el crucero del puerto?|Did you see the cruise ship in the port?|Você viu o cruzeiro no porto?|Hai visto la nave da crociera al porto?|Tu as vu le bateau de croisière au port ?|Hast du das Kreuzfahrtschiff im Hafen gesehen?
Mi gato se escapó otra vez.|My cat ran away again.|Meu gato fugiu de novo.|Il mio gatto è scappato di nuovo.|Mon chat s'est encore échappé.|Meine Katze ist schon wieder weggelaufen.
La pizza de la esquina es la mejor.|The pizza on the corner is the best.|A pizza da esquina é a melhor.|La pizza all'angolo è la migliore.|La pizza du coin est la meilleure.|Die Pizza an der Ecke ist die beste.
Ojo con los pandilleros, vecino.|Watch out for the gang, neighbor.|Cuidado com a gangue, vizinho.|Attento alla banda, vicino.|Attention à la bande, voisin.|Pass auf die Bande auf, Nachbar.
¿Me prestás una moneda? Es broma.|Can you lend me a coin? Just kidding.|Me empresta uma moeda? É brincadeira.|Mi presti una moneta? Scherzo.|Tu me prêtes une pièce ? Je plaisante.|Leihst du mir eine Münze? War ein Scherz.
El tren a la playa es rapidísimo.|The train to the beach is super fast.|O trem para a praia é rapidíssimo.|Il treno per la spiaggia è velocissimo.|Le train pour la plage est super rapide.|Der Zug zum Strand ist superschnell.
¡Qué facha!|Looking good!|Que estilo!|Che stile!|Quel style !|Schick, schick!
Hay un auto rosa en tu garaje, ¿es tuyo?|There's a pink car in your garage, is it yours?|Tem um carro rosa na sua garagem, é seu?|C'è un'auto rosa nel tuo garage, è tua?|Il y a une voiture rose dans ton garage, c'est la tienne ?|In deiner Garage steht ein rosa Auto, ist das deins?
En la fábrica ajusté tantas tuercas que anoche le apreté la nariz al gato.|I tightened so many bolts at the factory that last night I tightened the cat's nose.|Apertei tantos parafusos na fábrica que ontem à noite apertei o nariz do gato.|In fabbrica ho stretto così tanti bulloni che ieri sera ho stretto il naso al gatto.|À l'usine, j'ai serré tant d'écrous qu'hier soir j'ai serré le nez du chat.|In der Fabrik habe ich so viele Schrauben angezogen, dass ich gestern die Nase der Katze angezogen habe.
¡Qué hacés, @!|Hey there, @!|E aí, @!|Come va, @!|Ça va, @ !|Na, @!
¿A dónde vamos, @?|Where are we going, @?|Aonde vamos, @?|Dove andiamo, @?|Où allons-nous, @ ?|Wohin gehen wir, @?
¡Qué buen paseo!|What a nice walk!|Que passeio bom!|Che bella passeggiata!|Quelle belle balade !|Was für ein schöner Spaziergang!
¿Comemos algo?|Shall we eat something?|Vamos comer algo?|Mangiamo qualcosa?|On mange quelque chose ?|Essen wir etwas?
Te sigo.|I'll follow you.|Eu sigo você.|Ti seguo.|Je te suis.|Ich folge dir.
¿Buceamos?|Shall we dive?|Vamos mergulhar?|Ci immergiamo?|On plonge ?|Gehen wir tauchen?
@: ¿Jugamos un picadito?|@: Fancy a quick match?|@: Vamos jogar uma pelada?|@: Facciamo una partitella?|@ : On fait un petit match ?|@: Spielen wir eine Runde Fußball?
¡Jaque mate en tres!|Checkmate in three!|Xeque-mate em três!|Scacco matto in tre mosse!|Échec et mat en trois coups !|Schachmatt in drei Zügen!
Hace veinte años que jugamos acá.|We've played here for twenty years.|Jogamos aqui há vinte anos.|Giochiamo qui da vent'anni.|On joue ici depuis vingt ans.|Wir spielen hier seit zwanzig Jahren.
¡Flores, flores frescas!|Flowers, fresh flowers!|Flores, flores frescas!|Fiori, fiori freschi!|Des fleurs, des fleurs fraîches !|Blumen, frische Blumen!
¿Una cancioncita?|A little song?|Uma musiquinha?|Una canzoncina?|Une petite chanson ?|Ein kleines Lied?
¡Hoy hay oferta de alfajores!|Alfajores on sale today!|Hoje tem promoção de alfajores!|Oggi alfajores in offerta!|Promotion sur les alfajores aujourd'hui !|Heute sind Alfajores im Angebot!
Lavate las manos, siempre.|Always wash your hands.|Lave as mãos, sempre.|Lavati sempre le mani.|Lave-toi toujours les mains.|Wasch dir immer die Hände.
La tarea es para mañana.|Homework is due tomorrow.|O dever é para amanhã.|I compiti sono per domani.|Les devoirs sont pour demain.|Die Hausaufgaben sind für morgen.
Con casco se trabaja mejor.|You work better with a helmet.|De capacete se trabalha melhor.|Con il casco si lavora meglio.|On travaille mieux avec un casque.|Mit Helm arbeitet es sich besser.
Primero cortar la energía, después reparar.|First cut the power, then repair.|Primeiro desligar a energia, depois consertar.|Prima togliere la corrente, poi riparare.|D'abord couper le courant, ensuite réparer.|Erst den Strom abschalten, dann reparieren.
¿Te cuento un chiste?|Want to hear a joke?|Quer ouvir uma piada?|Ti racconto una barzelletta?|Je te raconte une blague ?|Soll ich dir einen Witz erzählen?
¡Tengo uno nuevo!|I've got a new one!|Tenho uma nova!|Ne ho una nuova!|J'en ai une nouvelle !|Ich habe einen neuen!
Este te va a matar de risa.|This one will crack you up.|Esta vai fazer você morrer de rir.|Questa ti farà morire dal ridere.|Celle-ci va te faire mourir de rire.|Bei dem lachst du dich kaputt.
¡Piiip! ¡Por la senda peatonal!|Honk! Use the crosswalk!|Biiip! Pela faixa de pedestres!|Piiip! Sulle strisce pedonali!|Tuuut ! Sur le passage piéton !|Huuup! Nimm den Zebrastreifen!
¡Piiip!|Honk!|Biiip!|Piiip!|Tuuut !|Huuup!
Otro encargo|Another job|Outro serviço|Un altro incarico|Une autre mission|Noch ein Auftrag
Elegir otro encargo|Choose another job|Escolher outro serviço|Scegli un altro incarico|Choisir une autre mission|Anderen Auftrag wählen
Pasear por la ciudad|Walk around the city|Passear pela cidade|Passeggia per la città|Se promener en ville|Durch die Stadt bummeln
¡Misión cumplida!|Mission complete!|Missão cumprida!|Missione compiuta!|Mission accomplie !|Mission erfüllt!
Premio $#|Reward $#|Prêmio $#|Premio $#|Récompense $#|Belohnung $#
Nivel #|Level #|Nível #|Livello #|Niveau #|Level #
Sin límite de tiempo|No time limit|Sem limite de tempo|Senza limite di tempo|Sans limite de temps|Kein Zeitlimit
# segundos|# seconds|# segundos|# secondi|# secondes|# Sekunden
Cobranza|Collections|Cobrança|Riscossione|Encaissement|Kassieren
El maletín|The briefcase|A maleta|La valigetta|La mallette|Der Aktenkoffer
La receta|The recipe|A receita|La ricetta|La recette|Das Rezept
El soplón|The snitch|O dedo-duro|La spia|Le mouchard|Der Verräter
Carrera de barrio|Street race|Corrida de bairro|Corsa di quartiere|Course de quartier|Straßenrennen
Reparto caliente|Hot delivery|Entrega quente|Consegna calda|Livraison chaude|Heiße Lieferung
Gatos perdidos|Lost cats|Gatos perdidos|Gatti smarriti|Chats perdus|Verlorene Katzen
Vuelo internacional|International flight|Voo internacional|Volo internazionale|Vol international|Auslandsflug
Un laburo honesto|An honest job|Um trabalho honesto|Un lavoro onesto|Un travail honnête|Ehrliche Arbeit
A estudiar|Time to study|Hora de estudar|A studiare|Au travail, on étudie|Ab zum Lernen
Clásico de barrio|Neighborhood derby|Clássico do bairro|Derby di quartiere|Derby de quartier|Stadtteil-Derby
Los locales me deben. Andá a cobrar, con buenos modales.|The shops owe me. Go and collect, with good manners.|As lojas me devem. Vá cobrar, com bons modos.|I negozi mi devono dei soldi. Vai a riscuotere, con buone maniere.|Les commerces me doivent de l'argent. Va encaisser, avec politesse.|Die Läden schulden mir Geld. Hol es ab, aber höflich.
Entregá este maletín y no preguntes qué tiene.|Deliver this briefcase and don't ask what's inside.|Entregue esta maleta e não pergunte o que tem dentro.|Consegna questa valigetta e non chiedere che cosa contiene.|Livre cette mallette et ne demande pas ce qu'elle contient.|Liefere diesen Koffer ab und frag nicht, was drin ist.
La banda del Gorgonzola robó mi receta. Recuperá las pistas.|The Gorgonzola gang stole my recipe. Recover the clues.|A gangue do Gorgonzola roubou minha receita. Recupere as pistas.|La banda del Gorgonzola ha rubato la mia ricetta. Recupera gli indizi.|La bande du Gorgonzola a volé ma recette. Récupère les indices.|Die Gorgonzola-Bande hat mein Rezept gestohlen. Finde die Hinweise.
Alcanzá al soplón antes de que hable.|Catch the snitch before he talks.|Alcance o dedo-duro antes que ele fale.|Raggiungi la spia prima che parli.|Rattrape le mouchard avant qu'il parle.|Fang den Verräter, bevor er redet.
Pasá por todos los aros. Te conviene el auto del garaje.|Go through every ring. Better take the car in the garage.|Passe por todos os aros. Melhor usar o carro da garagem.|Passa per tutti gli anelli. Meglio usare l'auto del garage.|Passe dans tous les anneaux. Prends plutôt la voiture du garage.|Fahr durch alle Ringe. Nimm am besten das Auto aus der Garage.
Tres pizzas, tres clientes. Que no lleguen frías.|Three pizzas, three customers. Don't let them get cold.|Três pizzas, três clientes. Que não cheguem frias.|Tre pizze, tre clienti. Che non arrivino fredde.|Trois pizzas, trois clients. Qu'elles n'arrivent pas froides.|Drei Pizzen, drei Kunden. Sie dürfen nicht kalt werden.
A mi abuela se le escaparon los gatos. Traelos sanos.|My grandma's cats ran away. Bring them back safe.|Os gatos da minha avó fugiram. Traga todos bem.|I gatti di mia nonna sono scappati. Riportali sani e salvi.|Les chats de ma grand-mère se sont échappés. Ramène-les sains et saufs.|Die Katzen meiner Oma sind weggelaufen. Bring sie gesund zurück.
Don Muzzarella: «@»|Don Muzzarella: “@”|Dom Muzzarella: “@”|Don Muzzarella: «@»|Don Muzzarella : « @ »|Don Muzzarella: „@“
Pedí mesa en la recepción o acercate al mostrador.|Ask for a table at the front desk or go to the counter.|Peça uma mesa na recepção ou vá ao balcão.|Chiedi un tavolo alla reception o vai al bancone.|Demande une table à l'accueil ou va au comptoir.|Frag am Empfang nach einem Tisch oder geh zur Theke.
Una mesa, por favor|A table, please|Uma mesa, por favor|Un tavolo, per favore|Une table, s'il vous plaît|Einen Tisch, bitte
Sentarme: tengo reserva|I have a booking|Tenho uma reserva|Ho una prenotazione|J'ai une réservation|Ich habe reserviert
Pedir en el mostrador|Order at the counter|Pedir no balcão|Ordina al bancone|Commander au comptoir|An der Theke bestellen
rápido|quick|rápido|veloce|rapide|schnell
Ver la carta|See the menu|Ver o cardápio|Vedi il menu|Voir la carte|Speisekarte ansehen
La carta|The menu|O cardápio|Il menu|La carte|Die Speisekarte
Reservar mesa|Book a table|Reservar mesa|Prenota un tavolo|Réserver une table|Tisch reservieren
Reservar|Book|Reservar|Prenota|Réserver|Reservieren
Mirar el salón|Look around|Olhar o salão|Guarda la sala|Regarder la salle|Umsehen
Hay mesas|Tables available|Há mesas|Ci sono tavoli|Tables disponibles|Tische frei
Salón lleno|Fully booked|Salão cheio|Sala piena|Salle complète|Alles besetzt
¿Cuántos son?|How many people?|Quantas pessoas?|In quanti siete?|Combien êtes-vous ?|Wie viele Personen?
¿Cuántos van?|How many people?|Quantas pessoas?|In quanti siete?|Combien êtes-vous ?|Wie viele Personen?
«¿Mesa para cuántos?»|“A table for how many?”|“Mesa para quantos?”|«Un tavolo per quanti?»|« Une table pour combien ? »|„Ein Tisch für wie viele?“
1 persona|1 person|1 pessoa|1 persona|1 personne|1 Person
# personas|# people|# pessoas|# persone|# personnes|# Personen
Esperar|Wait|Esperar|Aspetta|Attendre|Warten
adelanta el reloj|moves the clock|adianta o relógio|manda avanti l'orologio|avance l'horloge|stellt die Uhr vor
«Es la hora pico y no tengo mesa. Con reserva entrás directo. ¿Esperás? Son unos 30 minutos.»|“It's rush hour and I have no table. With a booking you go straight in. Will you wait? About 30 minutes.”|“É horário de pico e não tenho mesa. Com reserva você entra direto. Espera? São uns 30 minutos.”|«È l'ora di punta e non ho tavoli. Con la prenotazione entri subito. Aspetti? Circa 30 minuti.»|« C'est l'heure de pointe et je n'ai pas de table. Avec une réservation, on entre tout de suite. Tu attends ? Environ 30 minutes. »|„Es ist Stoßzeit und kein Tisch frei. Mit Reservierung kommst du direkt rein. Wartest du? Etwa 30 Minuten.“
«Gracias por esperar. ¿Cuántos son?»|“Thanks for waiting. How many people?”|“Obrigado por esperar. Quantas pessoas?”|«Grazie per l'attesa. In quanti siete?»|« Merci d'avoir attendu. Combien êtes-vous ? »|„Danke fürs Warten. Wie viele seid ihr?“
¿Qué van a pedir?|What will you have?|O que vão pedir?|Che cosa ordinate?|Que désirez-vous ?|Was möchtet ihr bestellen?
«Soy @ y los atiendo hoy. Les dejo la carta.»|“I'm @ and I'll be your server. Here is the menu.”|“Sou @ e vou atender vocês hoje. Aqui está o cardápio.”|«Sono @ e oggi vi servo io. Ecco il menu.»|« Je suis @ et je m'occupe de vous. Voici la carte. »|„Ich bin @ und bediene euch heute. Hier ist die Karte.“
Pedido: $#|Order: $#|Pedido: $#|Ordine: $#|Commande : $#|Bestellung: $#
Tenés $#|You have $#|Você tem $#|Hai $#|Tu as $#|Du hast $#
Tenés $#.|You have $#.|Você tem $#.|Hai $#.|Tu as $#.|Du hast $#.
Bebidas|Drinks|Bebidas|Bevande|Boissons|Getränke
Entradas|Starters|Entradas|Antipasti|Entrées|Vorspeisen
Platos principales|Main courses|Pratos principais|Piatti principali|Plats principaux|Hauptgerichte
Postres y café|Desserts and coffee|Sobremesas e café|Dolci e caffè|Desserts et café|Nachtisch und Kaffee
Llamar al mozo y pedir|Call the waiter and order|Chamar o garçom e pedir|Chiama il cameriere e ordina|Appeler le serveur et commander|Kellner rufen und bestellen
Sacar algo del pedido|Remove an item|Tirar algo do pedido|Togli qualcosa dall'ordine|Retirer un plat|Etwas abbestellen
Tu pedido|Your order|Seu pedido|Il tuo ordine|Ta commande|Deine Bestellung
sacar|remove|tirar|togli|retirer|entfernen
Avisar una alergia|Report an allergy|Avisar uma alergia|Segnala un'allergia|Signaler une allergie|Allergie melden
Alergias|Allergies|Alergias|Allergie|Allergies|Allergien
«Gracias por avisar. ¿A qué?»|“Thanks for telling us. To what?”|“Obrigado por avisar. A quê?”|«Grazie per averlo detto. A che cosa?»|« Merci de prévenir. À quoi ? »|„Danke für den Hinweis. Wogegen?“
Maní y nueces|Peanuts and nuts|Amendoim e nozes|Arachidi e noci|Arachides et noix|Erdnüsse und Nüsse
Leche|Milk|Leite|Latte|Lait|Milch
Huevo|Egg|Ovo|Uova|Œuf|Ei
Gluten (celiaquía)|Gluten (celiac disease)|Glúten (doença celíaca)|Glutine (celiachia)|Gluten (maladie cœliaque)|Gluten (Zöliakie)
«Lo anoto en la comanda y aviso en la cocina.» La comanda es el papel del pedido. En la vida real, avisá siempre antes de pedir.|“I'll write it on the ticket and tell the kitchen.” In real life, always say so before ordering.|“Anoto na comanda e aviso a cozinha.” Na vida real, avise sempre antes de pedir.|«Lo scrivo sulla comanda e avviso la cucina.» Nella vita reale, dillo sempre prima di ordinare.|« Je le note et je préviens la cuisine. » Dans la vraie vie, dis-le toujours avant de commander.|„Ich schreibe es auf und sage der Küche Bescheid.“ Sag es im echten Leben immer vor dem Bestellen.
Irme|Leave|Ir embora|Vado via|Partir|Gehen
Lo quiero|I want it|Eu quero|Lo voglio|Je le prends|Das nehme ich
Anotado: @.|Got it: @.|Anotado: @.|Segnato: @.|Noté : @.|Notiert: @.
🌱 Sin carne|🌱 Meat-free|🌱 Sem carne|🌱 Senza carne|🌱 Sans viande|🌱 Ohne Fleisch
🌱 Sin carne.|🌱 Meat-free.|🌱 Sem carne.|🌱 Senza carne.|🌱 Sans viande.|🌱 Ohne Fleisch.
Ver solo sin carne|Meat-free only|Ver só sem carne|Solo piatti senza carne|Seulement sans viande|Nur ohne Fleisch
Volver a la carta|Back to the menu|Voltar ao cardápio|Torna al menu|Retour à la carte|Zurück zur Speisekarte
En la cocina|In the kitchen|Na cozinha|In cucina|En cuisine|In der Küche
Están preparando: @.|They are preparing: @.|Estão preparando: @.|Stanno preparando: @.|En préparation : @.|Wird zubereitet: @.
Charlar en la mesa|Chat at the table|Conversar na mesa|Chiacchiera a tavola|Discuter à table|Am Tisch plaudern
Mirar la cocina|Watch the kitchen|Olhar a cozinha|Guarda la cucina|Regarder la cuisine|In die Küche schauen
Comer|Eat|Comer|Mangia|Manger|Essen
Tomar|Drink|Beber|Bevi|Boire|Trinken
Algo no coincide|Something's not right|Algo não confere|Qualcosa non torna|Il y a une erreur|Da stimmt etwas nicht
Pediste @ y trajeron @.|You ordered @ and they brought @.|Você pediu @ e trouxeram @.|Hai chiesto @ e hanno portato @.|Tu as commandé @ et on a apporté @.|Bestellt: @. Gebracht wurde: @.
Avisar con amabilidad|Say so politely|Avisar com gentileza|Dillo con gentilezza|Le dire gentiment|Freundlich Bescheid sagen
Quejarme a los gritos|Complain by shouting|Reclamar aos gritos|Protesta urlando|Se plaindre en criant|Laut beschweren
Comerlo igual|Eat it anyway|Comer assim mesmo|Mangialo lo stesso|Le manger quand même|Trotzdem essen
«¡Mil disculpas! Ya sale el tuyo.»|“So sorry! Yours is coming.”|“Mil desculpas! O seu já vem.”|«Mille scuse! Il tuo arriva subito.»|« Mille excuses ! Le tien arrive. »|„Tut mir sehr leid! Deins kommt sofort.“
Cambiaron el plato, pero todo el salón te miró. Con calma se logra lo mismo.|They changed the dish, but everyone stared. Staying calm works just as well.|Trocaram o prato, mas todo o salão olhou para você. Com calma se consegue o mesmo.|Hanno cambiato il piatto, ma tutta la sala ti ha guardato. Con calma si ottiene lo stesso.|On a changé le plat, mais toute la salle t'a regardé. Avec calme, on obtient la même chose.|Das Gericht wurde getauscht, aber alle haben dich angestarrt. Mit Ruhe klappt es genauso.
¿Algo dulce?|Something sweet?|Algo doce?|Qualcosa di dolce?|Un dessert ?|Etwas Süßes?
«¿Les traigo la carta de postres, o un café?»|“Shall I bring the dessert menu, or a coffee?”|“Trago o cardápio de sobremesas, ou um café?”|«Vi porto la carta dei dolci, o un caffè?»|« Je vous apporte la carte des desserts, ou un café ? »|„Soll ich die Nachtischkarte bringen, oder einen Kaffee?“
Ver postres y café|See desserts and coffee|Ver sobremesas e café|Vedi dolci e caffè|Voir desserts et café|Nachtisch und Kaffee ansehen
Pedir algo más|Order something else|Pedir mais alguma coisa|Ordina altro|Commander autre chose|Noch etwas bestellen
La cuenta, por favor|The bill, please|A conta, por favor|Il conto, per favore|L'addition, s'il vous plaît|Die Rechnung, bitte
La cuenta|The bill|A conta|Il conto|L'addition|Die Rechnung
Sobremesa|After the meal|Depois da refeição|Dopo il pasto|Après le repas|Nach dem Essen
¡Qué bien se comió! ¿Algo más?|What a good meal! Anything else?|Que refeição boa! Mais alguma coisa?|Che bella mangiata! Altro?|Quel bon repas ! Autre chose ?|War das lecker! Noch etwas?
Total|Total|Total|Totale|Total|Summe
Lo de @|@'s order|Pedido de @|Ordine di @|Commande de @|Bestellung von @
Pagar|Pay|Pagar|Paga|Payer|Bezahlen
Pagar lo mío|Pay my share|Pagar o meu|Paga il mio|Payer ma part|Meinen Teil bezahlen
Partes iguales: $# entre #|Split evenly: $# by #|Partes iguais: $# entre #|Parti uguali: $# diviso #|Parts égales : $# divisé par #|Gleich teilen: $# durch #
Invitar a todos|Treat everyone|Pagar para todos|Offro a tutti|Inviter tout le monde|Alle einladen
Revisar la cuenta|Check the bill|Conferir a conta|Controlla il conto|Vérifier l'addition|Rechnung prüfen
Está todo bien: coincide con lo que pediste.|All good: it matches your order.|Está tudo certo: confere com o que você pediu.|Tutto giusto: corrisponde a quello che hai ordinato.|Tout est bon : ça correspond à ta commande.|Alles richtig: Es passt zu deiner Bestellung.
Había una limonada que no pediste. «Perdón, ya la saqué.» ¡Bien visto!|There was a lemonade you didn't order. “Sorry, I've removed it.” Well spotted!|Havia uma limonada que você não pediu. “Desculpe, já tirei.” Muito bem!|C'era una limonata che non hai ordinato. «Scusa, l'ho tolta.» Ottimo occhio!|Il y avait une limonade que tu n'as pas commandée. « Pardon, je l'ai enlevée. » Bien vu !|Da war eine Limonade, die du nicht bestellt hast. „Entschuldigung, ist gestrichen.“ Gut aufgepasst!
¿Dejás propina?|Leave a tip?|Deixar gorjeta?|Lasci la mancia?|Laisser un pourboire ?|Trinkgeld geben?
En la Argentina es voluntaria. Se acostumbra cerca del 10% si te atendieron bien.|In Argentina it is optional. Around 10% is usual for good service.|Na Argentina é voluntária. O costume é perto de 10% se o serviço foi bom.|In Argentina è facoltativa. Di solito si lascia circa il 10% se il servizio è buono.|En Argentine, il est facultatif. On laisse souvent environ 10% si le service est bon.|In Argentinien ist es freiwillig. Üblich sind etwa 10% bei gutem Service.
Dejar #%|Leave #%|Deixar #%|Lascia il #%|Laisser #%|#% geben
Hoy no|Not today|Hoje não|Oggi no|Pas aujourd'hui|Heute nicht
¿Cómo estuvo?|How was it?|Como foi?|Com'era?|C'était comment ?|Wie war es?
@. Tu nota queda guardada en la guía.|@. Your rating is saved in the guide.|@. Sua nota fica salva no guia.|@. Il tuo voto resta salvato nella guida.|@. Ta note est enregistrée dans le guide.|@. Deine Bewertung wird im Führer gespeichert.
¡Gracias! Ya comiste en # de # locales.|Thanks! You've eaten at # of # places.|Obrigado! Você já comeu em # de # lugares.|Grazie! Hai già mangiato in # locali su #.|Merci ! Tu as déjà mangé dans # restaurants sur #.|Danke! Du hast schon in # von # Lokalen gegessen.
Comiste en # de # locales. Con todos ganás $#.|You've eaten at # of # places. Visit them all to win $#.|Você comeu em # de # lugares. Com todos ganha $#.|Hai mangiato in # locali su #. Con tutti vinci $#.|Tu as mangé dans # restaurants sur #. Avec tous, tu gagnes $#.|Du hast in # von # Lokalen gegessen. Für alle gibt es $#.
Reservar en @|Book at @|Reservar em @|Prenota da @|Réserver : @|Reservieren: @
¿Para qué día?|For which day?|Para que dia?|Per che giorno?|Pour quel jour ?|Für welchen Tag?
Hoy|Today|Hoje|Oggi|Aujourd'hui|Heute
Mañana|Tomorrow|Amanhã|Domani|Demain|Morgen
¿A qué hora?|What time?|A que horas?|A che ora?|À quelle heure ?|Um wie viel Uhr?
Ver mañana|See tomorrow|Ver amanhã|Vedi domani|Voir demain|Morgen ansehen
Ver hoy|See today|Ver hoje|Vedi oggi|Voir aujourd'hui|Heute ansehen
¿Festejan algo?|Celebrating something?|Vão comemorar algo?|Festeggiate qualcosa?|Vous fêtez quelque chose ?|Feiert ihr etwas?
Nada en especial|Nothing special|Nada em especial|Niente di speciale|Rien de spécial|Nichts Besonderes
Un cumpleaños|A birthday|Um aniversário|Un compleanno|Un anniversaire|Einen Geburtstag
Una buena noticia|Good news|Uma boa notícia|Una buona notizia|Une bonne nouvelle|Eine gute Nachricht
Reserva confirmada|Booking confirmed|Reserva confirmada|Prenotazione confermata|Réservation confirmée|Reservierung bestätigt
Reserva|Booking|Reserva|Prenotazione|Réservation|Reservierung
A nombre de|Name|Em nome de|A nome di|Au nom de|Auf den Namen
Hora|Time|Hora|Ora|Heure|Uhrzeit
Cuándo|When|Quando|Quando|Quand|Wann
Mesa para|Table for|Mesa para|Tavolo per|Table pour|Tisch für
hoy #|today #|hoje #|oggi #|aujourd'hui #|heute #
mañana #|tomorrow #|amanhã #|domani #|demain #|morgen #
Mis reservas|My bookings|Minhas reservas|Le mie prenotazioni|Mes réservations|Meine Reservierungen
Tocá una para verla.|Tap one to see it.|Toque numa para ver.|Toccane una per vederla.|Touche une réservation pour la voir.|Tippe eine an, um sie zu sehen.
No tenés ninguna.|You have none.|Você não tem nenhuma.|Non ne hai nessuna.|Tu n'en as aucune.|Du hast keine.
Elegir un local|Choose a place|Escolher um lugar|Scegli un locale|Choisir un restaurant|Lokal wählen
Esperar hasta la hora|Wait until then|Esperar até a hora|Aspetta fino all'ora|Attendre jusqu'à l'heure|Bis dahin warten
Cancelar la reserva|Cancel the booking|Cancelar a reserva|Annulla la prenotazione|Annuler la réservation|Reservierung stornieren
Cancelada. Gracias por avisar.|Cancelled. Thanks for letting us know.|Cancelada. Obrigado por avisar.|Annullata. Grazie per l'avviso.|Annulée. Merci d'avoir prévenu.|Storniert. Danke fürs Bescheidsagen.
Te aviso antes.|I'll remind you.|Eu aviso antes.|Ti avviso prima.|Je te préviens avant.|Ich erinnere dich vorher.
En el juego el reloj vuela, así que te guardan la mesa hasta seis horas.|In the game time flies, so they hold your table for up to six hours.|No jogo o relógio voa, então guardam sua mesa por até seis horas.|Nel gioco l'orologio vola, quindi ti tengono il tavolo fino a sei ore.|Dans le jeu, l'horloge file, alors on garde ta table jusqu'à six heures.|Im Spiel rast die Uhr, darum wird dein Tisch bis zu sechs Stunden freigehalten.
Si no vas, cancelá: le sirve a otra persona.|If you can't go, cancel: someone else can use it.|Se não for, cancele: serve para outra pessoa.|Se non vai, annulla: serve a qualcun altro.|Si tu n'y vas pas, annule : ça servira à quelqu'un d'autre.|Wenn du nicht kommst, storniere: Jemand anderes freut sich.
Tu mesa en @ es a las #.|Your table at @ is at #.|Sua mesa em @ é às #.|Il tuo tavolo da @ è alle #.|Ta table chez @ est à #.|Dein Tisch bei @ ist um #.
Agua|Water|Água|Acqua|Eau|Wasser
Limonada|Lemonade|Limonada|Limonata|Limonade|Limonade
Jugo de naranja|Orange juice|Suco de laranja|Succo d'arancia|Jus d'orange|Orangensaft
Café o té|Coffee or tea|Café ou chá|Caffè o tè|Café ou thé|Kaffee oder Tee
Café con leche|Coffee with milk|Café com leite|Caffellatte|Café au lait|Milchkaffee
Empanadas|Empanadas (stuffed pastries)|Empanadas (pastéis assados)|Empanadas (fagottini ripieni)|Empanadas (chaussons farcis)|Empanadas (gefüllte Teigtaschen)
Empanada de carne|Beef empanada|Empanada de carne|Empanada di carne|Empanada à la viande|Empanada mit Fleisch
Fainá|Chickpea flatbread|Fainá (massa de grão-de-bico)|Farinata di ceci|Galette de pois chiches|Kichererbsenfladen
Pizza de muzza|Mozzarella pizza|Pizza de muçarela|Pizza alla mozzarella|Pizza à la mozzarella|Mozzarella-Pizza
Fugazzeta|Onion and cheese pizza|Pizza de cebola e queijo|Pizza con cipolla e formaggio|Pizza oignon et fromage|Pizza mit Zwiebeln und Käse
Napolitana|Tomato and garlic pizza|Pizza napolitana|Pizza con pomodoro e aglio|Pizza tomate et ail|Pizza mit Tomate und Knoblauch
Calabresa|Sausage pizza|Pizza calabresa|Pizza con salsiccia|Pizza à la saucisse|Pizza mit Wurst
Flan con dulce de leche|Custard with dulce de leche|Pudim com doce de leite|Budino con dulce de leche|Flan au dulce de leche|Karamellpudding mit Dulce de Leche
Queso y dulce|Cheese and quince jam|Queijo com marmelada|Formaggio e cotognata|Fromage et pâte de coing|Käse mit Quittenbrot
Prueba de sabores|Flavor tasting|Prova de sabores|Assaggio di gusti|Dégustation de parfums|Sorten probieren
Copa de la casa|House sundae|Taça da casa|Coppa della casa|Coupe maison|Eisbecher des Hauses
Cucurucho doble|Double cone|Casquinha dupla|Cono doppio|Cornet double|Doppelte Waffel
Banana split|Banana split|Banana split|Banana split|Banana split|Bananensplit
Torta helada|Ice cream cake|Torta gelada|Torta gelato|Gâteau glacé|Eistorte
Papas al horno|Baked fries|Batatas ao forno|Patate al forno|Pommes de terre au four|Ofenkartoffeln
Papas|Fries|Batatas fritas|Patatine|Frites|Pommes
Aros de cebolla|Onion rings|Anéis de cebola|Anelli di cipolla|Rondelles d'oignon|Zwiebelringe
Hamburguesa completa|Burger with everything|Hambúrguer completo|Hamburger completo|Hamburger complet|Hamburger mit allem
Hamburguesa|Burger|Hambúrguer|Hamburger|Hamburger|Hamburger
Doble con queso|Double cheeseburger|Duplo com queijo|Doppio con formaggio|Double au fromage|Doppelter mit Käse
Hamburguesa de garbanzos|Chickpea burger|Hambúrguer de grão-de-bico|Burger di ceci|Burger aux pois chiches|Kichererbsen-Burger
Hamburguesa de lentejas|Lentil burger|Hambúrguer de lentilha|Burger di lenticchie|Burger aux lentilles|Linsen-Burger
Helado|Ice cream|Sorvete|Gelato|Glace|Eis
Licuado de banana|Banana shake|Vitamina de banana|Frullato di banana|Milk-shake à la banane|Bananenshake
Sopa de calabaza|Pumpkin soup|Sopa de abóbora|Zuppa di zucca|Soupe au potiron|Kürbissuppe
Sopa de cebolla|Onion soup|Sopa de cebola|Zuppa di cipolle|Soupe à l'oignon|Zwiebelsuppe
Sopa minestrone|Minestrone soup|Sopa minestrone|Minestrone|Minestrone|Minestrone
Ensalada arcoíris|Rainbow salad|Salada arco-íris|Insalata arcobaleno|Salade arc-en-ciel|Regenbogensalat
Ensalada caprese|Caprese salad|Salada caprese|Insalata caprese|Salade caprese|Caprese-Salat
Ensalada de frutas|Fruit salad|Salada de frutas|Macedonia|Salade de fruits|Obstsalat
Ensalada|Salad|Salada|Insalata|Salade|Salat
Wok de verduras|Vegetable stir-fry|Legumes na wok|Wok di verdure|Wok de légumes|Gemüse-Wok
Fideos con salsa|Pasta with sauce|Macarrão com molho|Pasta al sugo|Pâtes en sauce|Nudeln mit Soße
Fideos con tuco|Pasta with tomato sauce|Macarrão com molho de tomate|Pasta al pomodoro|Pâtes à la tomate|Nudeln mit Tomatensoße
Ñoquis|Gnocchi|Nhoque|Gnocchi|Gnocchis|Gnocchi
Lasaña|Lasagna|Lasanha|Lasagne|Lasagnes|Lasagne
Tiramisú|Tiramisu|Tiramisù|Tiramisù|Tiramisu|Tiramisu
Budín de banana|Banana bread|Bolo de banana|Plumcake alla banana|Cake à la banane|Bananenkuchen
Budín|Pound cake|Bolo|Plumcake|Cake|Rührkuchen
Medialuna de París|Croissant|Croissant|Croissant|Croissant|Croissant
Medialunas|Argentine croissants|Medialunas (croissants)|Cornetti argentini|Croissants argentins|Argentinische Hörnchen
Café con medialunas|Coffee with croissants|Café com medialunas|Caffè con cornetti|Café et croissants|Kaffee mit Hörnchen
Ratatouille|Ratatouille|Ratatouille|Ratatouille|Ratatouille|Ratatouille
Omelette|Omelette|Omelete|Omelette|Omelette|Omelett
Crêpes|Crêpes|Crepes|Crêpes|Crêpes|Crêpes
Crêpe de frutas|Fruit crêpe|Crepe de frutas|Crêpe di frutta|Crêpe aux fruits|Crêpe mit Obst
Milanesa a la francesa|Breaded cutlet, French style|Milanesa à francesa|Cotoletta alla francese|Escalope panée à la française|Schnitzel auf französische Art
Milanesa con papas|Breaded cutlet with fries|Milanesa com batatas|Cotoletta con patatine|Escalope panée et frites|Schnitzel mit Pommes
Provoleta|Grilled provolone|Provolone grelhado|Provolone alla griglia|Provolone grillé|Gegrillter Provolone
Asado con ensalada|Argentine barbecue with salad|Churrasco com salada|Grigliata argentina con insalata|Grillades argentines et salade|Argentinisches Grillfleisch mit Salat
Locro|Corn and squash stew|Locro (ensopado de milho)|Locro (zuppa di mais e zucca)|Locro (ragoût de maïs et courge)|Locro (Mais-Kürbis-Eintopf)
Verduras a la parrilla|Grilled vegetables|Legumes grelhados|Verdure alla griglia|Légumes grillés|Gegrilltes Gemüse
Jugo y tostadas|Juice and toast|Suco e torradas|Succo e pane tostato|Jus et tartines|Saft und Toast
Tostado|Toasted ham and cheese|Misto-quente|Toast|Croque-monsieur|Schinken-Käse-Toast
Tostado de queso|Grilled cheese|Queijo-quente|Toast al formaggio|Croque au fromage|Käsetoast
Sándwich de verduras|Vegetable sandwich|Sanduíche de legumes|Panino con verdure|Sandwich aux légumes|Gemüse-Sandwich
Porción de torta|Slice of cake|Fatia de bolo|Fetta di torta|Part de gâteau|Stück Kuchen
Batido grande|Large smoothie|Vitamina grande|Frullato grande|Grand smoothie|Großer Smoothie
Pizza|Pizza|Pizza|Pizza|Pizza|Pizza
Pizzería|Pizzeria|Pizzaria|Pizzeria|Pizzeria|Pizzeria
Heladería|Ice cream shop|Sorveteria|Gelateria|Glacier|Eisdiele
Panadería|Bakery|Padaria|Panetteria|Boulangerie|Bäckerei
Patio de comidas|Food court|Praça de alimentação|Area ristorazione|Aire de restauration|Food-Court
Parrilla El Fogón|El Fogón Steakhouse|Churrascaria El Fogón|Griglieria El Fogón|Grill El Fogón|Grillhaus El Fogón
Raíz Verde, comida vegana|Green Root, vegan food|Raiz Verde, comida vegana|Radice Verde, cucina vegana|Racine Verte, cuisine végane|Grüne Wurzel, veganes Essen
Hamburguesería La Doble|La Doble Burgers|Hamburgueria La Doble|Hamburgeria La Doble|Burgers La Doble|Burgerladen La Doble
Barcelona Batidos|Barcelona Smoothies|Barcelona Vitaminas|Barcelona Frullati|Barcelona Smoothies|Barcelona Smoothies
Volver a la mesa|Back to the table|Voltar à mesa|Torna al tavolo|Retour à table|Zurück zum Tisch
Hablar en la recepción|Talk to the front desk|Falar na recepção|Parla alla reception|Parler à l'accueil|Am Empfang fragen
Pedir|Order|Pedir|Ordina|Commander|Bestellen
Sentarme y pedir a la carta|Sit down and order from the menu|Sentar e pedir do cardápio|Siediti e ordina dal menu|S'asseoir et commander à la carte|Hinsetzen und à la carte bestellen
Sembrar una|Plant one|Plantar uma|Piantane una|En planter une|Eine pflanzen
Regar|Water it|Regar|Annaffia|Arroser|Gießen
Cosechar|Harvest|Colher|Raccogli|Récolter|Ernten
Mirá las plantas del fondo o cuidá tus seis macetas.|Look at the plants at the back or care for your six pots.|Veja as plantas do fundo ou cuide dos seus seis vasos.|Guarda le piante in fondo o cura i tuoi sei vasi.|Regarde les plantes au fond ou occupe-toi de tes six pots.|Sieh dir die Pflanzen hinten an oder pflege deine sechs Töpfe.
Atienden en el mostrador. A la derecha está la pantalla inteligente.|Service is at the counter. The smart screen is on the right.|O atendimento é no balcão. À direita está a tela inteligente.|Servono al bancone. A destra c'è lo schermo intelligente.|On te sert au comptoir. À droite, il y a l'écran intelligent.|Bedient wird an der Theke. Rechts ist der Smart-Bildschirm.
Vehículos|Vehicles|Veículos|Veicoli|Véhicules|Fahrzeuge
Celular|Phone|Celular|Telefono|Téléphone|Handy
Saltar o subir|Jump or go up|Pular ou subir|Salta o sali|Sauter ou monter|Springen oder steigen
Volar|Fly|Voar|Vola|Voler|Fliegen
Bajar|Go down|Descer|Scendi|Descendre|Sinken
Poder|Power|Poder|Potere|Pouvoir|Kraft
Cambiar cámara|Change camera|Mudar câmera|Cambia camera|Changer de caméra|Kamera wechseln
Abrir mapa|Open map|Abrir mapa|Apri la mappa|Ouvrir la carte|Karte öffnen
Brújula y GPS|Compass and GPS|Bússola e GPS|Bussola e GPS|Boussole et GPS|Kompass und GPS
Joystick para moverte|Joystick to move|Joystick para andar|Joystick per muoverti|Joystick pour bouger|Joystick zum Bewegen
Voz|Voice|Voz|Voce|Voix|Stimme
Automática|Automatic|Automática|Automatica|Automatique|Automatisch
La del juego|The game's own|A do jogo|Quella del gioco|Celle du jeu|Die des Spiels
La del celular|The phone's|A do celular|Quella del telefono|Celle du téléphone|Die des Handys
Camino a la singularidad|Road to the singularity|Caminho para a singularidade|Verso la singolarità|Vers la singularité|Weg zur Singularität
Empezar la simulación|Start the simulation|Começar a simulação|Inizia la simulazione|Lancer la simulation|Simulation starten
Dejar que se mejore solo|Let it improve itself|Deixar que se melhore sozinho|Lascia che si migliori da solo|Le laisser s'améliorer seul|Sich selbst verbessern lassen
Mejorar y comprobar|Improve and check|Melhorar e conferir|Migliora e controlla|Améliorer et vérifier|Verbessern und prüfen
Apagar todo|Shut it all down|Desligar tudo|Spegni tutto|Tout éteindre|Alles abschalten
Cómo aprendieron a hablar|How they learned to speak|Como aprenderam a falar|Come hanno imparato a parlare|Comment ils ont appris à parler|Wie sie sprechen lernten
Singularidad simulada|Simulated singularity|Singularidade simulada|Singolarità simulata|Singularité simulée|Simulierte Singularität
Castillo medieval|Medieval castle|Castelo medieval|Castello medievale|Château médiéval|Mittelalterliche Burg
Ir en carruaje|Go by carriage|Ir de carruagem|Vai in carrozza|Y aller en carrosse|Mit der Kutsche fahren
Armería|Armory|Arsenal|Armeria|Armurerie|Rüstkammer
Entrar a la armería|Enter the armory|Entrar no arsenal|Entra nell'armeria|Entrer à l'armurerie|In die Rüstkammer gehen
Duelo de caballeros|Knights' duel|Duelo de cavaleiros|Duello tra cavalieri|Duel de chevaliers|Ritterduell
Justa a caballo|Jousting|Justa a cavalo|Giostra a cavallo|Joute à cheval|Lanzenstechen
Carrera a caballo|Horse race|Corrida a cavalo|Corsa a cavallo|Course à cheval|Pferderennen
Martillo de fuerza|Strength hammer|Martelo de força|Martello della forza|Marteau de force|Kraftprobe mit dem Hammer
Lanzar hachas|Axe throwing|Lançar machados|Lancio delle asce|Lancer de haches|Axtwerfen
Catapulta|Catapult|Catapulta|Catapulta|Catapulte|Katapult
Enfrentar al dragón|Face the dragon|Enfrentar o dragão|Affronta il drago|Affronter le dragon|Dem Drachen stellen
Volar en el dragón|Ride the dragon|Voar no dragão|Vola sul drago|Voler sur le dragon|Auf dem Drachen fliegen
Montar a caballo|Ride the horse|Montar a cavalo|Monta a cavallo|Monter à cheval|Auf das Pferd steigen
Cubrirse con el escudo|Raise the shield|Levantar o escudo|Alza lo scudo|Lever le bouclier|Schild heben
¡Golpear!|Strike!|Golpear!|Colpisci!|Frapper !|Zuschlagen!
¡Lanza!|Lance!|Lança!|Lancia!|Lance !|Lanze!
Espada|Sword|Espada|Spada|Épée|Schwert
Hacha|Axe|Machado|Ascia|Hache|Axt
Martillo|Hammer|Martelo|Martello|Marteau|Hammer
Hablar con la reina|Talk to the queen|Falar com a rainha|Parla con la regina|Parler à la reine|Mit der Königin reden
Hablar con el dragón|Talk to the dragon|Falar com o dragão|Parla col drago|Parler au dragon|Mit dem Drachen reden`;
const LENG = { es: ['Español', 'es-AR'], en: ['English', 'en-US'], pt: ['Português', 'pt-BR'], it: ['Italiano', 'it-IT'], fr: ['Français', 'fr-FR'], de: ['Deutsch', 'de-DE'] }, NUMI = /\d+(?:[.:,]\d+)*/g, ACCE = { letra: 0, habla: 'ambos', vel: 1, leer: false, voz: 'auto' }; let dicc = null, patr9 = [], memoI = new Map();
function cargaDic() {
  dicc = new Map(); patr9 = []; memoI.clear(); const c = Object.keys(LENG).indexOf(idi); for (const l of DIC.split('\n')) { const q = l.split('|'); if (q.length != 6) continue; dicc.set(q[0], q[c]); if (q[0].includes('@')) patr9.push([new RegExp('^' + q[0].split('@').map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('(.+?)') + '$'), q[c]]); }
}
/* Devuelve la traducción, o el mismo texto si no la hay */
function busca1(s, corta) {
  let r = dicc.get(s); if (r) return r; const n = s.match(NUMI) || [], k = s.replace(NUMI, '#').replace(/\u00a0/g, ' '), pon = t => { let i = 0; return t.replace(/#/g, () => n[i++] ?? ''); }; if (k != s && (r = dicc.get(k))) return pon(r);
  return corta ? null : moldes(k, pon);
}
function moldes(k, pon) {
  for (const [e, t] of patr9) { const m = k.match(e); if (!m) continue; let i = 0; const v = m.slice(1).map(x => { let a = dicc.get(x), b = a || dicc.get(x[0].toUpperCase() + x.slice(1)); return a || (b ? idi == 'de' ? b : b[0].toLowerCase() + b.slice(1) : x); }); return pon(t.replace(/@/g, () => v[i++] ?? '')); } return null;
}
function trad1(s) {
  const c = s.trim(); if (c.length < 2 || !/[a-záéíóúñ]/i.test(c)) return s; if (memoI.has(s)) return memoI.get(s); let r = busca1(c, 1);
  if (!r && /[.!?…»]\s/.test(c)) { const L = c.match(/[^.!?…]+[.!?…]+»?\s*|.+$/g), T9 = L?.map(x => busca1(x.trim())); if (T9?.every(Boolean)) r = T9.join(' '); } r ||= busca1(c);
  if (!r) { const m = c.match(/^([A-ZÁÉÍÓÚa-záéíóúñ]+) (\d\d?:\d\d)$/), a = m && dicc.get(m[1]); if (a) r = a + ' ' + m[2]; } const f = r ? s.replace(c, () => r) : s; if (memoI.size > 600) memoI.clear(); memoI.set(s, f); return f;
}
trad = s => idi == 'es' || typeof s != 'string' ? s : trad1(s);
function tradDom(r) { if (idi == 'es') return; const W = document.createTreeWalker(r, NodeFilter.SHOW_TEXT); let n; while (n = W.nextNode()) { const t = trad1(n.data); if (t != n.data) n.data = t; } for (const e of r.querySelectorAll('[placeholder]')) e.placeholder = trad1(e.placeholder); }
/* Textos fijos de la pantalla: se guarda el original para poder volver */
const FIJOI = []; { const W = document.createTreeWalker($('titulo'), NodeFilter.SHOW_TEXT); let n; while (n = W.nextNode()) if (n.data.trim() && !n.parentElement.closest('h1,#version')) FIJOI.push([n, n.data]); for (const n of $('busca').childNodes) if (n.tagName == 'B') FIJOI.push([n.firstChild, n.textContent]); FIJOI.push([$('ener').firstElementChild.firstChild, 'Energía']); }
const ETIQI = [...document.querySelectorAll('#hud [aria-label]')].map(e => [e, e.getAttribute('aria-label')]);
function ponIdioma(k) { idi = LENG[k] ? k : 'es'; if (idi == 'es') { dicc = null; patr9 = []; memoI.clear(); } else cargaDic(); document.documentElement.lang = idi; for (const o of FIJOI) o[0].data = trad(o[1]); for (const [e, t] of ETIQI) e.setAttribute('aria-label', trad(t)); if ($('jugar')) $('jugar').textContent = trad(guardadoI() ? 'Continuar' : 'Jugar'); ponTitI(); }
const guardadoI = () => !$('nueva').hidden, botI = document.createElement('button'); botI.id = 'idiomaB'; botI.onclick = () => idiomas(); $('nueva').after(botI); const ponTitI = () => { botI.textContent = `🌐 ${LENG[idi][0]} · ${trad('Idioma, voz y letra')}`; };
const ponLetra = () => { const z = [1, 1.18, 1.36][ACCE.letra], R = document.documentElement.style; R.setProperty('--zl', z); document.documentElement.classList.toggle('letraG', ACCE.letra > 0); };
/* --- Voz --- */
const tieneVoz = () => { try { return !!self.speechSynthesis && speechSynthesis.getVoices().length > 0; } catch (e) { return false; } };
function vozPara(l) { try { const V = speechSynthesis.getVoices().map(v => [v, v.lang.replace('_', '-').toLowerCase()]), b = l.slice(0, 2); return (V.find(v => v[1] == l.toLowerCase()) || b == 'es' && V.find(v => /^es-(419|us|mx|uy|cl|co)/.test(v[1])) || V.find(v => v[1].startsWith(b)))?.[0]; } catch (e) { } }
/* Primero la voz del celular. Si en un segundo y medio no arrancó, o no existe, habla la voz propia (voz.js), que solo sabe español */
let sisMal = 0, sisU = null, sisT = 0; const callaS = () => { clearTimeout(sisT); sisU = null; try { self.speechSynthesis?.cancel(); } catch (e) { } callaV(); };
function usaSis(l) { if (ACCE.voz == 'juego' || sisMal && ACCE.voz != 'celu' || !self.speechSynthesis || !self.SpeechSynthesisUtterance) return false; let n = 0; try { n = speechSynthesis.getVoices().length; } catch (e) { } return !n || !!vozPara(l); }
function dice(t, tono = 1, corta) {
  if (!snd || !t) return; const q = trad(t), esp = idi == 'es' || q == t, l = esp ? 'es-AR' : LENG[idi][1], txt = q.replace(/[«»“”„★☆🌱🌐]/gu, ''), propia = () => esp && ACCE.voz != 'celu' && hablaJ(txt, tono, ACCE.vel);
  if (corta) callaS(); else if (sisU || hablaV()) return; /* primero lo grabado, que es lo que mejor suena; si falta una parte, las letras la muestran */
  if (esp && ACCE.voz != 'celu') { const b = frasesB(txt, tono); if ((b.todo || b.L.length && !ACCE.leer && ACCE.habla != 'voz') && hablaB(b.L, tono, ACCE.vel)) return; } if (!usaSis(l)) return propia();
  try {
    const v = vozPara(l), u = new SpeechSynthesisUtterance(txt), ocupada = corta && speechSynthesis.speaking; u.lang = v?.lang || l; if (v) u.voice = v; u.volume = 1; u.rate = ACCE.vel; u.pitch = tono; sisU = u; /* si no se guarda, algunos navegadores la cortan */
    const fin = () => { if (sisU == u) sisU = null; }, falla = () => { if (sisU != u) return; sisU = null; sisMal = 1; try { speechSynthesis.cancel(); } catch (e) { } propia(); }; u.onstart = () => { clearTimeout(sisT); sisT = setTimeout(fin, 3000 + txt.length * 130 / ACCE.vel); }; u.onend = fin; u.onerror = e => ['canceled', 'interrupted'].includes(e.error) ? fin() : falla(); clearTimeout(sisT); sisT = setTimeout(falla, 1500); ocupada ? setTimeout(() => sisU == u && speechSynthesis.speak(u), 90) : speechSynthesis.speak(u); /* Android pierde lo que se dice pegado a un corte */
  } catch (e) { sisU = null; sisMal = 1; propia(); }
}
/* Lo gracioso termina en risas, sin abusar */
const GRACIA = /ronca armado|cosquillas|matar de risa|olvidé la puerta|robaron los huevos|peinado nuevo|cargó el celular|huele a tostada|media horita|falta la pileta|protector en la aleta|es una colchoneta|estamos estacionados|no es soplar/i; let graT = -999;
const dice0 = dice; dice = function (t, tono, corta) { dice0(t, tono, corta); if (snd && GRACIA.test(t) && tick - graT > 150) { graT = tick; rie(1 + (Math.random() * 2 | 0)); } };
/* Cada personaje tiene su tono, siempre el mismo */
const FEMV = /Reina|Dama|Herrera|Tita|Beba|Doña|Rosa|Chef|Salita|Farmac|Vivero|Recep|Vendedora|Zuri|Señora|Agente (Salud|Verde|Ambiente|Maestro|Consejo)|Migraciones|Aeropuerto|Check/, tonoDe = o => { if (!o) return 1; const s = o.n || o.k || o.s || o.h || '', fe = o.L?.long || o.L?.fem || o.fem || o.long || FEMV.test(s); let h = fe ? 9 : 3; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 97; return (fe ? 1.15 : .8) + h / 97 * .25; };
talk = function (t) { if (ACCE.habla != 'letras') dice(t, tonoDe(sayO)); };
/* Si no hay voz disponible, las letras aparecen igual: nadie se queda sin enterarse */
const hayVoz = () => usaSis(LENG[idi][1]) && tieneVoz() || idi == 'es' && ACCE.voz != 'celu' && !!ac; soloVoz = () => ACCE.habla == 'voz' && snd && hayVoz();
let dichoD = { t: '', k: 0 }; const abrirI = abrir; abrir = function (...a) { abrirI(...a); tradDom($('hoja')); if (!ACCE.leer && snd && started && ACCE.habla != 'letras') { const c = String(a[1] || ''), m = !/<b>«/.test(c) && c.replace(/<[^>]+>/g, ' ').match(/«[^»]{2,}»/); if (m && (m[0] != dichoD.t || tick - dichoD.k > 500)) { dichoD = { t: m[0], k: tick }; dice(m[0], tonoDe({ n: String(a[0]) }), 1); } } if (ACCE.leer && snd) { const B = [...$('pb').querySelectorAll('button')].map(b => b.getAttribute('aria-label') || b.textContent).filter(Boolean); dice([$('pt').textContent, $('pc').innerText.replace(/\n+/g, '. '), B.length ? trad('Opciones') + ': ' + B.slice(0, 8).join(', ') : ''].filter(Boolean).join('. ').slice(0, 420), 1, 1); } };
const toastI = toast; toast = function (t, c) { toastI(trad(t), c); if (ACCE.leer && !panelOpen) dice(t, 1); };
function guardaI() { try { localStorage.setItem(KEY + '-idi', JSON.stringify({ idi, ...ACCE })); } catch (e) { } }
/* Los nombres van en su propio idioma, así cada uno encuentra el suyo */
const eligeI = () => abrir('Idioma', '', [...Object.entries(LENG).map(([k, [n]]) => [n, () => { ponIdioma(k); guardaI(); idiomas(); }, idi == k ? '✓' : '', idi == k ? 'elige' : '']), ['Volver', () => idiomas()]]);
function idiomas(m) {
  const v = () => { guardaI(); idiomas(); }, vz = idi == 'es' && ACCE.voz != 'celu' || usaSis(LENG[idi][1]) && tieneVoz();
  abrir('Idioma, voz y letra', `<p>${m || 'Elegí cómo querés jugar.'}</p>${!snd ? '<p><small>El sonido está apagado. Prendelo en Pausa, Sonido y voces.</small></p>' : !vz ? '<p><small>Este celular no tiene una voz para este idioma. Vas a ver las letras.</small></p>' : ''}${idi == 'es' ? '' : '<p><small>Se traduce lo principal: botones, carta, saludos y avisos. Las historias largas siguen en español.</small></p>'}`, [
    ['Idioma', () => eligeI(), LENG[idi][0], 'gr'],
    ['Los personajes hablan', () => { ACCE.habla = { ambos: 'letras', letras: 'voz', voz: 'ambos' }[ACCE.habla]; callaS(); v(); }, { ambos: 'Con voz y letras', letras: 'Solo con letras', voz: 'Solo con voz' }[ACCE.habla]],
    ['Velocidad de la voz', () => { ACCE.vel = { 1: .75, .75: 1.25, 1.25: 1 }[ACCE.vel]; v(); }, { 1: 'Normal', .75: 'Lenta', 1.25: 'Rápida' }[ACCE.vel]],
    ['Leer los menús en voz alta', () => { ACCE.leer = !ACCE.leer; v(); }, ACCE.leer ? 'Sí' : 'No'], ['Tamaño de la letra', () => { ACCE.letra = (ACCE.letra + 1) % 3; ponLetra(); v(); }, ['Normal', 'Grande', 'Muy grande'][ACCE.letra]],
    ['Voz', () => { ACCE.voz = { auto: 'juego', juego: 'celu', celu: 'auto' }[ACCE.voz]; sisMal = 0; callaS(); v(); dice('¡Hola! Así suena mi voz en Ciudad Cubo.', 1, 1); }, { auto: 'Automática', juego: 'La del juego', celu: 'La del celular' }[ACCE.voz]], ['Probar la voz', () => dice('¡Hola! Así suena mi voz en Ciudad Cubo.', 1, 1)], ['Listo', () => started ? pausa() : cerrar()]]);
}
/* Preguntas a los agentes en inglés o portugués: se agregan las palabras en español que ellos buscan. Las urgencias van primero. */
const CLAVI = [[/hits? me|beats? me|hurts? me|me bate|me machuca|apanho|mi picchia|mi colpisce|mi fa del male|me frappe|me tape|me fait du mal|schl[aä]gt mich|tut mir weh/, 'me pega'], [/kill myself|want to die|suicid|quero morrer|me matar|voglio morire|uccidermi|veux mourir|me tuer|will sterben|mich umbringen|selbstmord/, 'suicidio'], [/bull(y|ied)|harass|ass[eé]dio|bullismo|harc[eè]l|mobbing/, 'bullying'], [/touch(es|ed)? me|abuse|mi tocca|abus[oi]|me touche|fasst mich an|missbrauch/, 'abuso'], [/threaten|amea[cç]a|mi minaccia|me menace|bedroht mich/, 'me amenaza'], [/can'?t breathe|not breathing|n[aã]o respira|n[aã]o consigo respirar|non respir|non riesc\w* a respirare|respire (pas|plus)|peux pas respirer|atmet nicht|nicht atmen|keine luft/, 'no respira'], [/faint|passed out|unconscious|desmai|inconscient|svenut|[eé]vanoui|ohnm[aä]chtig|bewusstlos/, 'desmayo'], [/poison|swallow|envenen|engoli|velen|ingoiat|empoisonn|aval[eé]|vergift|verschluckt/, 'envenenado'], [/seizure|convuls|krampfanfall/, 'convulsion'], [/chest pain|dor no peito|dolore al petto|douleur (à|a) la poitrine|mal (à|a) la poitrine|brustschmerz/, 'dolor en el pecho'], [/lots? of blood|bleeding a lot|muito sangue|molto sangue|beaucoup de sang|viel blut/, 'mucha sangre'],
  [/fever|febbre|fi[eè]vre|fieber|febre/, 'fiebre'], [/wound|scratch|ferida|arranh/, 'raspon'], [/medicine|pill|rem[eé]dio|medicina|m[eé]dicament|medikament|tablette/, 'remedio'], [/wash|lavar/, 'lavo manos'], [/sleep|dormir/, 'dormir'], [/plant|piant|pflanz/, 'planta'], [/water|[aá]gua|regar/, 'regar agua'], [/govern|mayor|prefeito|sindaco|gouvern|maire|regier|b[uü]rgermeister/, 'gobierna'], [/job|work|emprego|trabalho|lavoro|travail|arbeit/, 'trabajo'], [/taxi|bus|train|trem|[oô]nibus/, 'taxi tren colectivo'], [/pharmac|apotheke|farm[aá]cia/, 'farmacia'], [/hospital|ospedale|h[oô]pital|krankenhaus/, 'hospital'], [/police|polizia|polizei|pol[ií]cia/, 'policia'], [/time|horas/, 'hora'], [/weather|clima|tempo/, 'clima'], [/recycl|recicl|ricicl|recycel|m[uü]ll|trash|lixo/, 'reciclar basura'], [/study|estudar|school|escola/, 'estudiar escuela'], [/fire|inc[eê]ndio|incendi|feuer/, 'incendio'], [/library|biblioteca/, 'biblioteca'], [/bank|banco/, 'banco']];
const respondeA0 = respondeA; respondeA = function (k, txt) { const q = String(txt).toLowerCase(); return respondeA0(k, idi == 'es' ? txt : CLAVI.filter(c => c[0].test(q)).map(c => c[1]).join(' ') + ' ' + txt); };
try { const o = JSON.parse(localStorage.getItem(KEY + '-idi')); if (o) { ACCE.letra = [0, 1, 2].includes(o.letra) ? o.letra : 0; ACCE.habla = ['ambos', 'letras', 'voz'].includes(o.habla) ? o.habla : 'ambos'; ACCE.vel = [.75, 1, 1.25].includes(o.vel) ? o.vel : 1; ACCE.leer = o.leer === true; ACCE.voz = ['auto', 'juego', 'celu'].includes(o.voz) ? o.voz : 'auto'; if (o.idi != 'es') idi = o.idi; } } catch (e) { }
try { self.speechSynthesis?.getVoices(); } catch (e) { } ponLetra();
/* iPhone y algunos Android solo dejan hablar si la primera frase nace de un toque */
function despiertaV() { try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch (e) { } }
