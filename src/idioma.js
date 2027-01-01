/* ===== IDIOMA, VOZ Y LETRA =====
   Idiomas: español, inglés y portugués. Se traduce lo que está en DIC; lo demás queda en español. En español no cuesta nada.
   Formato de DIC: español|inglés|portugués. # es un número y @ un texto cualquiera, que también se traduce si se puede. */
const DIC = `Hombre|Man|Homem
Mujer|Woman|Mulher
cambiar|change|mudar
Corte|Haircut|Corte
Color de cabello|Hair color|Cor do cabelo
Barba|Beard|Barba
Piel|Skin|Pele
Altura|Height|Altura
Ropa|Clothes|Roupa
Color de ropa|Clothes color|Cor da roupa
Pantalón|Trousers|Calça
Zapatillas|Sneakers|Tênis
Accesorio|Accessory|Acessório
Uniforme|Uniform|Uniforme
«Mangia, mangia! Acá nadie se va con hambre.»|“Mangia, mangia! Nobody leaves hungry.”|“Mangia, mangia! Aqui ninguém sai com fome.”
«Bonjour! Bon appétit!»|“Bonjour! Bon appétit!”|“Bonjour! Bon appétit!”
«¡Pase, vecino! Sale asadito y hay guiso de olla.»|“Come in, neighbor! The barbecue is ready and there's stew.”|“Entre, vizinho! Tem churrasquinho e ensopado.”
«¿Simple o doble? ¡La casa invita el pepinillo!»|“Single or double? The pickle is on the house!”|“Simples ou duplo? O picles é por conta da casa!”
«Todo sale de plantas: nada de carne, leche ni huevo.»|“Everything comes from plants: no meat, milk or egg.”|“Tudo vem das plantas: nada de carne, leite nem ovo.”
«¡Sale una grande de muzza! ¿Porción o entera?»|“One large mozzarella coming up! Slice or whole?”|“Saindo uma grande de muçarela! Fatia ou inteira?”
«¿Cucurucho o vasito? Podés probar antes de elegir.»|“Cone or cup? You can taste before choosing.”|“Casquinha ou copinho? Pode provar antes de escolher.”
«¡Recién salidas del horno! ¿Saladas o dulces?»|“Fresh out of the oven! Savory or sweet?”|“Recém-saídas do forno! Salgadas ou doces?”
«¡Hola! Acá todo es fruta de verdad.»|“Hi! Everything here is real fruit.”|“Oi! Aqui tudo é fruta de verdade.”
«Hay de todo para todos. ¿Qué les traigo?»|“Something for everyone. What shall I bring you?”|“Tem de tudo para todos. O que trago?”
¡Seis, sieeete!|Six, seeeven!|Seis, seeete!
¿Viste los gatos calabaza que bailan?|Have you seen the dancing pumpkin cats?|Você viu os gatos abóbora que dançam?
Dicen que 2026 es el nuevo 2016.|They say 2026 is the new 2016.|Dizem que 2026 é o novo 2016.
Elijo creer.|I choose to believe.|Eu escolho acreditar.
Anoche hice una casa de bloques y me olvidé la puerta.|Last night I built a block house and forgot the door.|Ontem à noite fiz uma casa de blocos e esqueci a porta.
Le di de comer al Pupo antes que a mí.|I fed my Pupo before myself.|Dei comida ao Pupo antes de mim.
Quedé segundo en la Zona Final. ¡Segundo!|I came second in the Final Zone. Second!|Fiquei em segundo na Zona Final. Segundo!
Llegué al #% en Cubo Dash y me choqué.|I got to #% in Cube Dash and crashed.|Cheguei a #% no Cubo Dash e bati.
Los zapallos se robaron los huevos otra vez.|The pumpkins stole the eggs again.|As abóboras roubaram os ovos de novo.
Ni el Everest puede conmigo.|Not even Everest can beat me.|Nem o Everest pode comigo.
El tren sale siempre puntual. Casi siempre.|The train is always on time. Almost always.|O trem sai sempre na hora. Quase sempre.
Hay trabajo para el que busca.|There's work for those who look.|Tem trabalho para quem procura.
¡El agua está bárbara!|The water is great!|A água está ótima!
¿Armamos un castillo de arena?|Shall we build a sandcastle?|Vamos fazer um castelo de areia?
Próximo vuelo: el planeta entero.|Next flight: the whole planet.|Próximo voo: o planeta inteiro.
¡Un dinosaurio de verdad!|A real dinosaur!|Um dinossauro de verdade!
¡Mamá, no es un disfraz!|Mom, that's not a costume!|Mãe, não é fantasia!
¡Sacale una foto!|Take a picture of it!|Tire uma foto dele!
¿Eso muerde?|Does it bite?|Isso morde?
¡Guerra de nieve!|Snowball fight!|Guerra de neve!
¡Me diste en la nariz!|You hit my nose!|Você acertou meu nariz!
¡Ey! ¡Ya vas a ver!|Hey! You'll see!|Ei! Você vai ver!
¡Me rindo!|I give up!|Eu me rendo!
¡Está bien, devuelvo todo!|Fine, I'll give it all back!|Está bem, devolvo tudo!
¡No era para tanto!|It wasn't a big deal!|Não era para tanto!
¡Gracias! ¡Casi me llevan a otro planeta!|Thanks! They almost took me to another planet!|Obrigado! Quase me levaram para outro planeta!
¡Socorro, me abducen!|Help, I'm being abducted!|Socorro, estão me abduzindo!
¡Llegué!|I'm here!|Cheguei!
¡Llegué, @!|I'm here, @!|Cheguei, @!
¡Uaaau!|Wooow!|Uaaau!
¿Es un pájaro? ¿Es un avión?|Is it a bird? Is it a plane?|É um pássaro? É um avião?
¡Qué susto, vecino!|You scared me, neighbor!|Que susto, vizinho!
¡Eh, vos! ¿Qué tenés ahí?|Hey, you! What have you got there?|Ei, você! O que você tem aí?
¡Encontré @!|I found @!|Encontrei @!
una moneda antigua|an old coin|uma moeda antiga
un reloj|a watch|um relógio
un anillo|a ring|um anel
una llave oxidada|a rusty key|uma chave enferrujada
una tapita|a bottle cap|uma tampinha
Darle de comer|Feed it|Dar comida
Trabajo|Job|Trabalho
Cadete|Courier|Entregador
Operario|Worker|Operário
Maestro|Teacher|Professor
Médico|Doctor|Médico
Ingeniero|Engineer|Engenheiro
Piloto|Pilot|Piloto
Bombero|Firefighter|Bombeiro
Veterinario|Vet|Veterinário
Arquitecto|Architect|Arquiteto
Cocinero|Cook|Cozinheiro
Policía|Police officer|Policial
Cartero|Mail carrier|Carteiro
Electricista|Electrician|Eletricista
Plomero|Plumber|Encanador
Electromecánico|Electromechanical technician|Eletromecânico
Recolector|Collector|Coletor
Panadero|Baker|Padeiro
Colectivero|Bus driver|Motorista de ônibus
Agricultor|Farmer|Agricultor
Científico|Scientist|Cientista
Enfermero|Nurse|Enfermeiro
Jugar|Play|Jogar
Continuar|Continue|Continuar
Partida nueva|New game|Novo jogo
Idioma, voz y letra|Language, voice and text|Idioma, voz e letra
Idioma|Language|Idioma
Creá tu personaje, aprendé un oficio y jugá con amigos.|Create your character, learn a trade and play with friends.|Crie seu personagem, aprenda um ofício e jogue com amigos.
Una ciudad gobernada por sus vecinos con ayuda de las IA.|A city run by its neighbors with help from AI.|Uma cidade governada pelos vizinhos com a ajuda das IAs.
Celular: joystick para moverte, deslizá la pantalla para mirar. Compu: WASD, mouse, E acción, espacio salta, V vuela, B vehículos, F celular, C cámara, M mapa, Z poder o láser.|Phone: joystick to move, swipe the screen to look around. Computer: WASD, mouse, E action, space jump, V fly, B vehicles, F phone, C camera, M map, Z power or laser.|Celular: joystick para andar, deslize a tela para olhar. Computador: WASD, mouse, E ação, espaço pula, V voa, B veículos, F celular, C câmera, M mapa, Z poder ou laser.
Los personajes hablan|Characters speak|Os personagens falam
Con voz y letras|With voice and text|Com voz e texto
Solo con letras|Text only|Só com texto
Solo con voz|Voice only|Só com voz
Velocidad de la voz|Voice speed|Velocidade da voz
Lenta|Slow|Lenta
Rápida|Fast|Rápida
Leer los menús en voz alta|Read menus aloud|Ler os menus em voz alta
Tamaño de la letra|Text size|Tamanho da letra
Grande|Large|Grande
Muy grande|Extra large|Muito grande
Probar la voz|Test the voice|Testar a voz
Elegí cómo querés jugar.|Choose how you want to play.|Escolha como você quer jogar.
Se traduce lo principal: botones, carta, saludos y avisos. Las historias largas siguen en español.|The main parts are translated: buttons, restaurant menu, greetings and notices. Longer stories are still in Spanish.|O principal está traduzido: botões, cardápio, saudações e avisos. As histórias longas continuam em espanhol.
Este celular no tiene una voz para este idioma. Vas a ver las letras.|This phone has no voice for this language. You will see text instead.|Este celular não tem voz para este idioma. Você verá o texto.
El sonido está apagado. Prendelo en Pausa, Sonido y voces.|Sound is off. Turn it on in Pause, Sound and voices.|O som está desligado. Ligue em Pausa, Som e vozes.
¡Hola! Así suena mi voz en Ciudad Cubo.|Hello! This is how I sound in Cube City.|Olá! É assim que eu falo na Cidade Cubo.
Opciones|Options|Opções
Volver|Back|Voltar
Cerrar|Close|Fechar
Seguir|Continue|Continuar
¡Seguir!|Continue!|Continuar!
Ahora no|Not now|Agora não
Cancelar|Cancel|Cancelar
Entrar|Enter|Entrar
Salir|Exit|Sair
Entendido|Got it|Entendi
Terminar|Finish|Terminar
Otra vez|Again|De novo
Chau|Bye|Tchau
Reintentar|Try again|Tentar de novo
Probar de nuevo|Try again|Tentar de novo
Probar otra vez|Try again|Tentar de novo
Intentar de nuevo|Try again|Tentar de novo
Guardar|Save|Salvar
Dejar|Leave|Deixar
Listo|Done|Pronto
¡Listo!|Done!|Pronto!
Aceptar|Accept|Aceitar
Dale|OK|Vamos
¡Dale!|Let's go!|Vamos!
¡Vamos!|Let's go!|Vamos!
Vamos|Let's go|Vamos
Sí|Yes|Sim
No|No|Não
Después|Later|Depois
Más tarde|Later|Mais tarde
Ver más|See more|Ver mais
Ver todo|See all|Ver tudo
Otra|Another|Outra
Revancha|Rematch|Revanche
Pausa|Paused|Pausa
Seguir jugando|Keep playing|Continuar jogando
Jugar en línea|Play online|Jogar online
Sonido y voces|Sound and voices|Som e vozes
Música|Music|Música
Gráficos|Graphics|Gráficos
Automáticos|Automatic|Automáticos
Altos|High|Altos
Livianos|Light|Leves
Ultralivianos|Ultra light|Ultraleves
Empezar de cero|Start over|Começar do zero
¿Empezar de cero?|Start over?|Começar do zero?
Se borran la plata y las misiones guardadas.|Your saved money and missions will be erased.|O dinheiro e as missões salvas serão apagados.
Sí, borrar todo|Yes, erase everything|Sim, apagar tudo
No, volver|No, go back|Não, voltar
¡nuevo!|new!|novo!
en marcha|active|em andamento
con reserva|booked|com reserva
Comer y reservar|Eat and book|Comer e reservar
Agentes de la ciudad|City agents|Agentes da cidade
GPS y brújula|GPS and compass|GPS e bússola
Defensa Civil|Civil Defense|Defesa Civil
Red vecinal|Neighborhood network|Rede de vizinhos
Árbol Neuronal|Neural Tree|Árvore Neural
Misión Futuro: Tipo 2|Future Mission: Type 2|Missão Futuro: Tipo 2
Himno Nacional|National Anthem|Hino Nacional
Invasión extraterrestre|Alien invasion|Invasão alienígena
Portal dimensional|Dimensional portal|Portal dimensional
Dinosaurios sueltos|Loose dinosaurs|Dinossauros soltos
Viajar a Marte|Travel to Mars|Viajar a Marte
Mapa y TaxiCubo|Map and CubeTaxi|Mapa e TáxiCubo
Juegos|Games|Jogos
Con un amigo|With a friend|Com um amigo
¿Con quién?|With whom?|Com quem?
Contra la compu|Against the computer|Contra o computador
Memoria|Memory|Memória
Amigos|Friends|Amigos
Mi personaje|My character|Meu personagem
Mi casa|My house|Minha casa
Mis valores|My values|Meus valores
Volver a casa|Go home|Voltar para casa
Dormir hasta mañana|Sleep until tomorrow|Dormir até amanhã
Nuevo día en Ciudad Cubo.|A new day in Cube City.|Um novo dia na Cidade Cubo.
Parar la lluvia|Stop the rain|Parar a chuva
Tormenta con rayos|Thunderstorm|Tempestade com raios
Estaciones y fiestas|Seasons and holidays|Estações e festas
Cine|Cinema|Cinema
Mapa de la ciudad|City map|Mapa da cidade
Mapa grande|Big map|Mapa grande
Ver el planeta|See the planet|Ver o planeta
Elegir de una lista|Choose from a list|Escolher de uma lista
Volver al mapa|Back to the map|Voltar ao mapa
¿Adónde vamos?|Where are we going?|Aonde vamos?
¿A dónde vamos?|Where are we going?|Aonde vamos?
Tocá un lugar para ir en TaxiCubo por $#.|Tap a place to go by CubeTaxi for $#.|Toque num lugar para ir de TáxiCubo por $#.
TaxiCubo te lleva por $#.|CubeTaxi takes you for $#.|O TáxiCubo leva você por $#.
Llegaste en TaxiCubo.|You arrived by CubeTaxi.|Você chegou de TáxiCubo.
No te alcanza.|You can't afford it.|Seu dinheiro não dá.
No te alcanza para el taxi.|You can't afford the taxi.|Seu dinheiro não dá para o táxi.
Ahora no podés.|You can't right now.|Agora você não pode.
Amanecer|Dawn|Amanhecer
Día|Day|Dia
Atardecer|Dusk|Entardecer
Noche|Night|Noite
Lluvia|Rain|Chuva
norte|north|norte
sur|south|sul
este|east|leste
oeste|west|oeste
noreste|northeast|nordeste
noroeste|northwest|noroeste
sudeste|southeast|sudeste
sudoeste|southwest|sudoeste
Norte|North|Norte
Sur|South|Sul
Este|East|Leste
Oeste|West|Oeste
Noreste|Northeast|Nordeste
Noroeste|Northwest|Noroeste
Sudeste|Southeast|Sudeste
Sudoeste|Southwest|Sudoeste
Buscá a Don Muzzarella|Find Don Muzzarella|Procure Dom Muzzarella
En tu casa, a # m al @.|At your house, # m @.|Na sua casa, a # m ao @.
También atiende por celular.|You can also call him.|Ele também atende por celular.
Es el del traje negro, en tu casa.|He's the one in the black suit, at your house.|É o de terno preto, na sua casa.
Usá el joystick para acercarte a Don Muzzarella, el del traje negro.|Use the joystick to walk up to Don Muzzarella, in the black suit.|Use o joystick para chegar perto de Dom Muzzarella, de terno preto.
Desde el celular podés jugar en línea.|You can play online from your phone.|Pelo celular você pode jogar online.
Te busca la policía|The police want you|A polícia procura você
Energía|Energy|Energia
Doblá a la derecha|Turn right|Vire à direita
Doblá a la izquierda|Turn left|Vire à esquerda
Pegá la vuelta|Turn around|Dê a volta
Seguí al @|Head @|Siga ao @
Andá al @|Go @|Vá ao @
Destino: @. Arrancá hacia el @.|Destination: @. Start heading @.|Destino: @. Comece indo para o @.
Llegaste a destino: @.|You have arrived: @.|Você chegou ao destino: @.
Recalculando.|Recalculating.|Recalculando.
Recalculando el recorrido…|Recalculating the route…|Recalculando a rota…
Terminar recorrido|End route|Terminar rota
Recorrido terminado.|Route ended.|Rota terminada.
Mi objetivo|My goal|Meu objetivo
tu objetivo|your goal|seu objetivo
Lugares de Ciudad Cubo|Places in Cube City|Lugares da Cidade Cubo
Otras ciudades|Other cities|Outras cidades
Marcar este lugar|Mark this place|Marcar este lugar
Ya estás ahí.|You are already there.|Você já está lá.
El GPS te marca el recorrido en el piso y en el mapa.|The GPS shows the route on the ground and on the map.|O GPS mostra a rota no chão e no mapa.
Cómo llegar|Directions|Como chegar
Ir con el GPS|Go with GPS|Ir com o GPS
Hablar|Talk|Falar
Hablar con el Don|Talk to the Don|Falar com o Dom
Entrar a casa|Go into the house|Entrar em casa
Salir a la calle|Go outside|Sair para a rua
Bajar del auto|Get out of the car|Descer do carro
Subir al auto|Get in the car|Entrar no carro
¿Qué pasó?|What happened?|O que aconteceu?
Ver el meme|See the meme|Ver o meme
Escuchar un chiste|Hear a joke|Ouvir uma piada
Contame otra|Tell me another|Conte outra
¡Jajaja! Otro|Hahaha! Another|Hahaha! Outra
Trabajar|Work|Trabalhar
Trabajar un turno|Work a shift|Trabalhar um turno
Buscar trabajo|Look for a job|Procurar emprego
Entrevista|Interview|Entrevista
Entrar al ciber|Enter the internet café|Entrar na lan house
Entrar al banco|Enter the bank|Entrar no banco
Entrar al súper|Enter the supermarket|Entrar no supermercado
Entrar al gimnasio|Enter the gym|Entrar na academia
Entrar a la barbería|Enter the barbershop|Entrar na barbearia
Entrar a clase|Go to class|Entrar na aula
Entrar a la escuela|Enter the school|Entrar na escola
Entrar al cine|Enter the cinema|Entrar no cinema
Entrar al museo|Enter the museum|Entrar no museu
Entrar al shopping|Enter the mall|Entrar no shopping
Entrar al hotel|Enter the hotel|Entrar no hotel
Entrar al teatro|Enter the theater|Entrar no teatro
Entrar al acuario|Enter the aquarium|Entrar no aquário
Entrar a la biblioteca|Enter the library|Entrar na biblioteca
Entrar a la tienda|Enter the store|Entrar na loja
Entrar a la farmacia|Enter the pharmacy|Entrar na farmácia
Entrar al vivero|Enter the garden center|Entrar no viveiro
Entrar a la Municipalidad|Enter City Hall|Entrar na Prefeitura
Entrar a Batidos|Enter the smoothie bar|Entrar na casa de vitaminas
Entrar a comer|Go in to eat|Entrar para comer
Sacar pasaje de tren|Buy a train ticket|Comprar passagem de trem
Jugar al ajedrez|Play chess|Jogar xadrez
Ajedrez|Chess|Xadrez
Cuatro en línea|Connect four|Lig quatro
Ta-te-ti|Tic-tac-toe|Jogo da velha
Piedra, papel o tijera|Rock, paper, scissors|Pedra, papel e tesoura
Jugar al vóley|Play volleyball|Jogar vôlei
Patear penales|Take penalties|Bater pênaltis
¡Patear!|Kick!|Chutar!
Salir del agua|Leave the water|Sair da água
Pantalla inteligente|Smart screen|Tela inteligente
Ir al mostrador|Go to the counter|Ir ao balcão
Medir la presión|Check blood pressure|Medir a pressão
Sacar una foto|Take a photo|Tirar uma foto
Preguntar|Ask|Perguntar
Hablar con otro agente|Talk to another agent|Falar com outro agente
Hablar con un agente|Talk to an agent|Falar com um agente
Escribí tu pregunta|Type your question|Escreva sua pergunta
Hola, @. ¿En qué te ayudo?|Hi, @. How can I help?|Oi, @. Como posso ajudar?
Agente simulado. Puede equivocarse. Lo que escribís no sale de tu celular.|Simulated agent. It can be wrong. What you type never leaves your phone.|Agente simulado. Pode errar. O que você escreve não sai do seu celular.
Ciudad Cubo está gobernada por sus vecinos con ayuda de las IA.|Cube City is run by its neighbors with help from AI.|A Cidade Cubo é governada pelos vizinhos com a ajuda das IAs.
Cómo se gobierna|How it is governed|Como é governada
1. Las IA informan y proponen. Las personas votan y deciden.|1. AIs inform and propose. People vote and decide.|1. As IAs informam e propõem. As pessoas votam e decidem.
2. Siempre se dice qué hizo una IA y por qué.|2. It is always stated what an AI did and why.|2. Sempre se diz o que uma IA fez e por quê.
3. Otra parte revisa cada propuesta.|3. Someone else reviews every proposal.|3. Outra parte revisa cada proposta.
4. Cualquier vecino puede frenar o cambiar una decisión.|4. Any neighbor can stop or change a decision.|4. Qualquer vizinho pode parar ou mudar uma decisão.
5. Los datos de la gente se cuidan y no se venden.|5. People's data is protected and never sold.|5. Os dados das pessoas são protegidos e não são vendidos.
Es una ciudad de juego, con agentes simulados.|This is a game city, with simulated agents.|É uma cidade de jogo, com agentes simulados.
Ir al Consejo|Go to the Council|Ir ao Conselho
Gracias por contarlo. No es tu culpa y no tenés que resolverlo solo. Hablá hoy con un adulto de confianza: en tu casa, en la escuela o en la salita. En Argentina la línea 102 escucha a chicos y chicas. Si hay peligro ahora, 911. Yo soy un programa de un juego: necesitás a una persona.|Thank you for telling me. It is not your fault and you don't have to solve it alone. Talk today to an adult you trust: at home, at school or at a clinic. In Argentina, line 102 listens to children. If there is danger now, call 911 or your country's emergency number. I am a program in a game: you need a person.|Obrigado por contar. Não é sua culpa e você não precisa resolver isso só. Fale hoje com um adulto de confiança: em casa, na escola ou no posto de saúde. Na Argentina, a linha 102 escuta crianças. Se há perigo agora, 911 ou o número de emergência do seu país. Eu sou um programa de um jogo: você precisa de uma pessoa.
Eso es una urgencia: llamá ya al 107 y avisale a un adulto. Decí dónde estás y qué pasó, y no cortes. Yo soy un programa y no puedo atenderte.|This is an emergency: tell an adult and call 107 in Argentina, or your country's emergency number, right now. Say where you are and what happened, and don't hang up. I am a program and can't treat you.|Isso é uma emergência: avise um adulto e ligue já para o 107 na Argentina, ou para o número de emergência do seu país. Diga onde você está e o que aconteceu, e não desligue. Eu sou um programa e não posso atender você.
Tu personaje|Your character|Seu personagem
Creá tu personaje|Create your character|Crie seu personagem
Nombre|Name|Nome
¡Qué calor hace hoy!|It's so hot today!|Que calor faz hoje!
¿Viste el crucero del puerto?|Did you see the cruise ship in the port?|Você viu o cruzeiro no porto?
Mi gato se escapó otra vez.|My cat ran away again.|Meu gato fugiu de novo.
La pizza de la esquina es la mejor.|The pizza on the corner is the best.|A pizza da esquina é a melhor.
Ojo con los pandilleros, vecino.|Watch out for the gang, neighbor.|Cuidado com a gangue, vizinho.
¿Me prestás una moneda? Es broma.|Can you lend me a coin? Just kidding.|Me empresta uma moeda? É brincadeira.
El tren a la playa es rapidísimo.|The train to the beach is super fast.|O trem para a praia é rapidíssimo.
¡Qué facha!|Looking good!|Que estilo!
Hay un auto rosa en tu garaje, ¿es tuyo?|There's a pink car in your garage, is it yours?|Tem um carro rosa na sua garagem, é seu?
En la fábrica pagan bien.|The factory pays well.|Na fábrica pagam bem.
¡Qué hacés, @!|Hey there, @!|E aí, @!
¿A dónde vamos, @?|Where are we going, @?|Aonde vamos, @?
¡Qué buen paseo!|What a nice walk!|Que passeio bom!
¿Comemos algo?|Shall we eat something?|Vamos comer algo?
Te sigo.|I'll follow you.|Eu sigo você.
¿Buceamos?|Shall we dive?|Vamos mergulhar?
@: ¿Jugamos un picadito?|@: Fancy a quick match?|@: Vamos jogar uma pelada?
¡Jaque mate en tres!|Checkmate in three!|Xeque-mate em três!
Hace veinte años que jugamos acá.|We've played here for twenty years.|Jogamos aqui há vinte anos.
¡Flores, flores frescas!|Flowers, fresh flowers!|Flores, flores frescas!
¿Una cancioncita?|A little song?|Uma musiquinha?
¡Hoy hay oferta de alfajores!|Alfajores on sale today!|Hoje tem promoção de alfajores!
Lavate las manos, siempre.|Always wash your hands.|Lave as mãos, sempre.
La tarea es para mañana.|Homework is due tomorrow.|O dever é para amanhã.
Con casco se trabaja mejor.|You work better with a helmet.|De capacete se trabalha melhor.
Primero cortar la energía, después reparar.|First cut the power, then repair.|Primeiro desligar a energia, depois consertar.
¿Te cuento un chiste?|Want to hear a joke?|Quer ouvir uma piada?
¡Tengo uno nuevo!|I've got a new one!|Tenho uma nova!
Este te va a matar de risa.|This one will crack you up.|Esta vai fazer você morrer de rir.
¡Piiip! ¡Por la senda peatonal!|Honk! Use the crosswalk!|Biiip! Pela faixa de pedestres!
¡Piiip!|Honk!|Biiip!
Otro encargo|Another job|Outro serviço
Elegir otro encargo|Choose another job|Escolher outro serviço
Pasear por la ciudad|Walk around the city|Passear pela cidade
¡Misión cumplida!|Mission complete!|Missão cumprida!
Premio $#|Reward $#|Prêmio $#
Nivel #|Level #|Nível #
Sin límite de tiempo|No time limit|Sem limite de tempo
# segundos|# seconds|# segundos
Cobranza|Collections|Cobrança
El maletín|The briefcase|A maleta
La receta|The recipe|A receita
El soplón|The snitch|O dedo-duro
Carrera de barrio|Street race|Corrida de bairro
Reparto caliente|Hot delivery|Entrega quente
Gatos perdidos|Lost cats|Gatos perdidos
Vuelo internacional|International flight|Voo internacional
Un laburo honesto|An honest job|Um trabalho honesto
A estudiar|Time to study|Hora de estudar
Clásico de barrio|Neighborhood derby|Clássico do bairro
Los locales me deben. Andá a cobrar, con buenos modales.|The shops owe me. Go and collect, with good manners.|As lojas me devem. Vá cobrar, com bons modos.
Entregá este maletín y no preguntes qué tiene.|Deliver this briefcase and don't ask what's inside.|Entregue esta maleta e não pergunte o que tem dentro.
La banda del Gorgonzola robó mi receta. Recuperá las pistas.|The Gorgonzola gang stole my recipe. Recover the clues.|A gangue do Gorgonzola roubou minha receita. Recupere as pistas.
Alcanzá al soplón antes de que hable.|Catch the snitch before he talks.|Alcance o dedo-duro antes que ele fale.
Pasá por todos los aros. Te conviene el auto del garaje.|Go through every ring. Better take the car in the garage.|Passe por todos os aros. Melhor usar o carro da garagem.
Tres pizzas, tres clientes. Que no lleguen frías.|Three pizzas, three customers. Don't let them get cold.|Três pizzas, três clientes. Que não cheguem frias.
A mi abuela se le escaparon los gatos. Traelos sanos.|My grandma's cats ran away. Bring them back safe.|Os gatos da minha avó fugiram. Traga todos bem.
Don Muzzarella: «@»|Don Muzzarella: “@”|Dom Muzzarella: “@”
Pedí mesa en la recepción o acercate al mostrador.|Ask for a table at the front desk or go to the counter.|Peça uma mesa na recepção ou vá ao balcão.
Una mesa, por favor|A table, please|Uma mesa, por favor
Sentarme: tengo reserva|I have a booking|Tenho uma reserva
Pedir en el mostrador|Order at the counter|Pedir no balcão
rápido|quick|rápido
Ver la carta|See the menu|Ver o cardápio
La carta|The menu|O cardápio
Reservar mesa|Book a table|Reservar mesa
Reservar|Book|Reservar
Mirar el salón|Look around|Olhar o salão
Hay mesas|Tables available|Há mesas
Salón lleno|Fully booked|Salão cheio
¿Cuántos son?|How many people?|Quantas pessoas?
¿Cuántos van?|How many people?|Quantas pessoas?
«¿Mesa para cuántos?»|“A table for how many?”|“Mesa para quantos?”
1 persona|1 person|1 pessoa
# personas|# people|# pessoas
Esperar|Wait|Esperar
adelanta el reloj|moves the clock|adianta o relógio
«Es la hora pico y no tengo mesa. Con reserva entrás directo. ¿Esperás? Son unos 30 minutos.»|“It's rush hour and I have no table. With a booking you go straight in. Will you wait? About 30 minutes.”|“É horário de pico e não tenho mesa. Com reserva você entra direto. Espera? São uns 30 minutos.”
«Gracias por esperar. ¿Cuántos son?»|“Thanks for waiting. How many people?”|“Obrigado por esperar. Quantas pessoas?”
¿Qué van a pedir?|What will you have?|O que vão pedir?
«Soy @ y los atiendo hoy. Les dejo la carta.»|“I'm @ and I'll be your server. Here is the menu.”|“Sou @ e vou atender vocês hoje. Aqui está o cardápio.”
Pedido: $#|Order: $#|Pedido: $#
Tenés $#|You have $#|Você tem $#
Tenés $#.|You have $#.|Você tem $#.
Bebidas|Drinks|Bebidas
Entradas|Starters|Entradas
Platos principales|Main courses|Pratos principais
Postres y café|Desserts and coffee|Sobremesas e café
Llamar al mozo y pedir|Call the waiter and order|Chamar o garçom e pedir
Sacar algo del pedido|Remove an item|Tirar algo do pedido
Tu pedido|Your order|Seu pedido
sacar|remove|tirar
Avisar una alergia|Report an allergy|Avisar uma alergia
Alergias|Allergies|Alergias
«Gracias por avisar. ¿A qué?»|“Thanks for telling us. To what?”|“Obrigado por avisar. A quê?”
Maní y nueces|Peanuts and nuts|Amendoim e nozes
Leche|Milk|Leite
Huevo|Egg|Ovo
Gluten (celiaquía)|Gluten (celiac disease)|Glúten (doença celíaca)
«Lo anoto en la comanda y aviso en la cocina.» La comanda es el papel del pedido. En la vida real, avisá siempre antes de pedir.|“I'll write it on the ticket and tell the kitchen.” In real life, always say so before ordering.|“Anoto na comanda e aviso a cozinha.” Na vida real, avise sempre antes de pedir.
Irme|Leave|Ir embora
Lo quiero|I want it|Eu quero
Anotado: @.|Got it: @.|Anotado: @.
🌱 Sin carne|🌱 Meat-free|🌱 Sem carne
🌱 Sin carne.|🌱 Meat-free.|🌱 Sem carne.
Ver solo sin carne|Meat-free only|Ver só sem carne
Volver a la carta|Back to the menu|Voltar ao cardápio
En la cocina|In the kitchen|Na cozinha
Están preparando: @.|They are preparing: @.|Estão preparando: @.
Charlar en la mesa|Chat at the table|Conversar na mesa
Mirar la cocina|Watch the kitchen|Olhar a cozinha
Comer|Eat|Comer
Tomar|Drink|Beber
Algo no coincide|Something's not right|Algo não confere
Pediste @ y trajeron @.|You ordered @ and they brought @.|Você pediu @ e trouxeram @.
Avisar con amabilidad|Say so politely|Avisar com gentileza
Quejarme a los gritos|Complain by shouting|Reclamar aos gritos
Comerlo igual|Eat it anyway|Comer assim mesmo
«¡Mil disculpas! Ya sale el tuyo.»|“So sorry! Yours is coming.”|“Mil desculpas! O seu já vem.”
Cambiaron el plato, pero todo el salón te miró. Con calma se logra lo mismo.|They changed the dish, but everyone stared. Staying calm works just as well.|Trocaram o prato, mas todo o salão olhou para você. Com calma se consegue o mesmo.
¿Algo dulce?|Something sweet?|Algo doce?
«¿Les traigo la carta de postres, o un café?»|“Shall I bring the dessert menu, or a coffee?”|“Trago o cardápio de sobremesas, ou um café?”
Ver postres y café|See desserts and coffee|Ver sobremesas e café
Pedir algo más|Order something else|Pedir mais alguma coisa
La cuenta, por favor|The bill, please|A conta, por favor
La cuenta|The bill|A conta
Sobremesa|After the meal|Depois da refeição
¡Qué bien se comió! ¿Algo más?|What a good meal! Anything else?|Que refeição boa! Mais alguma coisa?
Total|Total|Total
Lo de @|@'s order|Pedido de @
Pagar|Pay|Pagar
Pagar lo mío|Pay my share|Pagar o meu
Partes iguales: $# entre #|Split evenly: $# by #|Partes iguais: $# entre #
Invitar a todos|Treat everyone|Pagar para todos
Revisar la cuenta|Check the bill|Conferir a conta
Está todo bien: coincide con lo que pediste.|All good: it matches your order.|Está tudo certo: confere com o que você pediu.
Había una limonada que no pediste. «Perdón, ya la saqué.» ¡Bien visto!|There was a lemonade you didn't order. “Sorry, I've removed it.” Well spotted!|Havia uma limonada que você não pediu. “Desculpe, já tirei.” Muito bem!
¿Dejás propina?|Leave a tip?|Deixar gorjeta?
En la Argentina es voluntaria. Se acostumbra cerca del 10% si te atendieron bien.|In Argentina it is optional. Around 10% is usual for good service.|Na Argentina é voluntária. O costume é perto de 10% se o serviço foi bom.
Dejar #%|Leave #%|Deixar #%
Hoy no|Not today|Hoje não
¿Cómo estuvo?|How was it?|Como foi?
@. Tu nota queda guardada en la guía.|@. Your rating is saved in the guide.|@. Sua nota fica salva no guia.
¡Gracias! Ya comiste en # de # locales.|Thanks! You've eaten at # of # places.|Obrigado! Você já comeu em # de # lugares.
Comiste en # de # locales. Con todos ganás $#.|You've eaten at # of # places. Visit them all to win $#.|Você comeu em # de # lugares. Com todos ganha $#.
Reservar en @|Book at @|Reservar em @
¿Para qué día?|For which day?|Para que dia?
Hoy|Today|Hoje
Mañana|Tomorrow|Amanhã
¿A qué hora?|What time?|A que horas?
Ver mañana|See tomorrow|Ver amanhã
Ver hoy|See today|Ver hoje
¿Festejan algo?|Celebrating something?|Vão comemorar algo?
Nada en especial|Nothing special|Nada em especial
Un cumpleaños|A birthday|Um aniversário
Una buena noticia|Good news|Uma boa notícia
Reserva confirmada|Booking confirmed|Reserva confirmada
Reserva|Booking|Reserva
A nombre de|Name|Em nome de
Hora|Time|Hora
Cuándo|When|Quando
Mesa para|Table for|Mesa para
hoy #|today #|hoje #
mañana #|tomorrow #|amanhã #
Mis reservas|My bookings|Minhas reservas
Tocá una para verla.|Tap one to see it.|Toque numa para ver.
No tenés ninguna.|You have none.|Você não tem nenhuma.
Elegir un local|Choose a place|Escolher um lugar
Esperar hasta la hora|Wait until then|Esperar até a hora
Cancelar la reserva|Cancel the booking|Cancelar a reserva
Cancelada. Gracias por avisar.|Cancelled. Thanks for letting us know.|Cancelada. Obrigado por avisar.
Te aviso antes.|I'll remind you.|Eu aviso antes.
En el juego el reloj vuela, así que te guardan la mesa hasta seis horas.|In the game time flies, so they hold your table for up to six hours.|No jogo o relógio voa, então guardam sua mesa por até seis horas.
Si no vas, cancelá: le sirve a otra persona.|If you can't go, cancel: someone else can use it.|Se não for, cancele: serve para outra pessoa.
Tu mesa en @ es a las #.|Your table at @ is at #.|Sua mesa em @ é às #.
Agua|Water|Água
Limonada|Lemonade|Limonada
Jugo de naranja|Orange juice|Suco de laranja
Café o té|Coffee or tea|Café ou chá
Café con leche|Coffee with milk|Café com leite
Empanadas|Empanadas (stuffed pastries)|Empanadas (pastéis assados)
Empanada de carne|Beef empanada|Empanada de carne
Fainá|Chickpea flatbread|Fainá (massa de grão-de-bico)
Pizza de muzza|Mozzarella pizza|Pizza de muçarela
Fugazzeta|Onion and cheese pizza|Pizza de cebola e queijo
Napolitana|Tomato and garlic pizza|Pizza napolitana
Calabresa|Sausage pizza|Pizza calabresa
Flan con dulce de leche|Custard with dulce de leche|Pudim com doce de leite
Queso y dulce|Cheese and quince jam|Queijo com marmelada
Prueba de sabores|Flavor tasting|Prova de sabores
Copa de la casa|House sundae|Taça da casa
Cucurucho doble|Double cone|Casquinha dupla
Banana split|Banana split|Banana split
Torta helada|Ice cream cake|Torta gelada
Papas al horno|Baked fries|Batatas ao forno
Papas|Fries|Batatas fritas
Aros de cebolla|Onion rings|Anéis de cebola
Hamburguesa completa|Burger with everything|Hambúrguer completo
Hamburguesa|Burger|Hambúrguer
Doble con queso|Double cheeseburger|Duplo com queijo
Hamburguesa de garbanzos|Chickpea burger|Hambúrguer de grão-de-bico
Hamburguesa de lentejas|Lentil burger|Hambúrguer de lentilha
Helado|Ice cream|Sorvete
Licuado de banana|Banana shake|Vitamina de banana
Sopa de calabaza|Pumpkin soup|Sopa de abóbora
Sopa de cebolla|Onion soup|Sopa de cebola
Sopa minestrone|Minestrone soup|Sopa minestrone
Ensalada arcoíris|Rainbow salad|Salada arco-íris
Ensalada caprese|Caprese salad|Salada caprese
Ensalada de frutas|Fruit salad|Salada de frutas
Ensalada|Salad|Salada
Wok de verduras|Vegetable stir-fry|Legumes na wok
Fideos con salsa|Pasta with sauce|Macarrão com molho
Fideos con tuco|Pasta with tomato sauce|Macarrão com molho de tomate
Ñoquis|Gnocchi|Nhoque
Lasaña|Lasagna|Lasanha
Tiramisú|Tiramisu|Tiramisù
Budín de banana|Banana bread|Bolo de banana
Budín|Pound cake|Bolo
Medialuna de París|Croissant|Croissant
Medialunas|Argentine croissants|Medialunas (croissants)
Café con medialunas|Coffee with croissants|Café com medialunas
Ratatouille|Ratatouille|Ratatouille
Omelette|Omelette|Omelete
Crêpes|Crêpes|Crepes
Crêpe de frutas|Fruit crêpe|Crepe de frutas
Milanesa a la francesa|Breaded cutlet, French style|Milanesa à francesa
Milanesa con papas|Breaded cutlet with fries|Milanesa com batatas
Provoleta|Grilled provolone|Provolone grelhado
Asado con ensalada|Argentine barbecue with salad|Churrasco com salada
Locro|Corn and squash stew|Locro (ensopado de milho)
Verduras a la parrilla|Grilled vegetables|Legumes grelhados
Jugo y tostadas|Juice and toast|Suco e torradas
Tostado|Toasted ham and cheese|Misto-quente
Tostado de queso|Grilled cheese|Queijo-quente
Sándwich de verduras|Vegetable sandwich|Sanduíche de legumes
Porción de torta|Slice of cake|Fatia de bolo
Batido grande|Large smoothie|Vitamina grande
Pizza|Pizza|Pizza
Pizzería|Pizzeria|Pizzaria
Heladería|Ice cream shop|Sorveteria
Panadería|Bakery|Padaria
Patio de comidas|Food court|Praça de alimentação
Parrilla El Fogón|El Fogón Steakhouse|Churrascaria El Fogón
Raíz Verde, comida vegana|Green Root, vegan food|Raiz Verde, comida vegana
Hamburguesería La Doble|La Doble Burgers|Hamburgueria La Doble
Barcelona Batidos|Barcelona Smoothies|Barcelona Vitaminas
Volver a la mesa|Back to the table|Voltar à mesa
Hablar en la recepción|Talk to the front desk|Falar na recepção
Pedir|Order|Pedir
Sentarme y pedir a la carta|Sit down and order from the menu|Sentar e pedir do cardápio
Sembrar una|Plant one|Plantar uma
Regar|Water it|Regar
Cosechar|Harvest|Colher
Mirá las plantas del fondo o cuidá tus seis macetas.|Look at the plants at the back or care for your six pots.|Veja as plantas do fundo ou cuide dos seus seis vasos.
Atienden en el mostrador. A la derecha está la pantalla inteligente.|Service is at the counter. The smart screen is on the right.|O atendimento é no balcão. À direita está a tela inteligente.
Vehículos|Vehicles|Veículos
Celular|Phone|Celular
Saltar o subir|Jump or go up|Pular ou subir
Volar|Fly|Voar
Bajar|Go down|Descer
Poder|Power|Poder
Cambiar cámara|Change camera|Mudar câmera
Abrir mapa|Open map|Abrir mapa
Brújula y GPS|Compass and GPS|Bússola e GPS
Joystick para moverte|Joystick to move|Joystick para andar`;
const LENG = { es: ['Español', 'es-AR'], en: ['English', 'en-US'], pt: ['Português', 'pt-BR'] }, NUMI = /\d+(?:[.:,]\d+)*/g, ACCE = { letra: 0, habla: 'ambos', vel: 1, leer: false }; let dicc = null, patr9 = [], memoI = new Map();
function cargaDic() {
  dicc = new Map(); patr9 = []; memoI.clear(); const c = idi == 'en' ? 1 : 2; for (const l of DIC.split('\n')) { const q = l.split('|'); if (q.length != 3) continue; dicc.set(q[0], q[c]); if (q[0].includes('@')) patr9.push([new RegExp('^' + q[0].split('@').map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('(.+?)') + '$'), q[c]]); }
}
/* Devuelve la traducción, o el mismo texto si no la hay */
function busca1(s, corta) {
  let r = dicc.get(s); if (r) return r; const n = s.match(NUMI) || [], k = s.replace(NUMI, '#').replace(/\u00a0/g, ' '), pon = t => { let i = 0; return t.replace(/#/g, () => n[i++] ?? ''); }; if (k != s && (r = dicc.get(k))) return pon(r);
  return corta ? null : moldes(k, pon);
}
function moldes(k, pon) {
  for (const [e, t] of patr9) { const m = k.match(e); if (!m) continue; let i = 0; const v = m.slice(1).map(x => { let a = dicc.get(x), b = a || dicc.get(x[0].toUpperCase() + x.slice(1)); return a || (b ? b[0].toLowerCase() + b.slice(1) : x); }); return pon(t.replace(/@/g, () => v[i++] ?? '')); } return null;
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
function dice(t, tono = 1, corta) { try { if (!snd || !self.speechSynthesis) return; if (corta) speechSynthesis.cancel(); else if (speechSynthesis.speaking) return; const q = trad(t), l = q == t ? 'es-AR' : LENG[idi][1], v = vozPara(l), u = new SpeechSynthesisUtterance(q.replace(/[«»“”★☆🌱🌐]/gu, '')); u.lang = v?.lang || l; if (v) u.voice = v; u.volume = .8; u.rate = ACCE.vel; u.pitch = tono; speechSynthesis.speak(u); } catch (e) { } }
/* Cada personaje tiene su tono, siempre el mismo */
const tonoDe = o => { if (!o) return 1; const s = o.n || o.k || o.s || o.h || ''; let h = o.L?.long || o.fem || o.long ? 9 : 3; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 97; return (o.L?.long || o.fem || o.long ? 1.15 : .8) + h / 97 * .25; };
talk = function (t) { if (ACCE.habla != 'letras') dice(t, tonoDe(sayO)); };
/* Si no hay voz disponible, las letras aparecen igual: nadie se queda sin enterarse */
soloVoz = () => ACCE.habla == 'voz' && snd && tieneVoz();
const abrirI = abrir; abrir = function (...a) { abrirI(...a); tradDom($('hoja')); if (ACCE.leer && snd) { const B = [...$('pb').querySelectorAll('button')].map(b => b.getAttribute('aria-label') || b.textContent).filter(Boolean); dice([$('pt').textContent, $('pc').innerText.replace(/\n+/g, '. '), B.length ? trad('Opciones') + ': ' + B.slice(0, 8).join(', ') : ''].filter(Boolean).join('. ').slice(0, 420), 1, 1); } };
const toastI = toast; toast = function (t, c) { toastI(trad(t), c); if (ACCE.leer && !panelOpen) dice(t, 1); };
function guardaI() { try { localStorage.setItem(KEY + '-idi', JSON.stringify({ idi, ...ACCE })); } catch (e) { } }
function idiomas(m) {
  const v = () => { guardaI(); idiomas(); }, hay = tieneVoz(), vz = hay && vozPara(LENG[idi][1]);
  abrir('Idioma, voz y letra', `<p>${m || 'Elegí cómo querés jugar.'}</p>${!snd ? '<p><small>El sonido está apagado. Prendelo en Pausa, Sonido y voces.</small></p>' : !vz ? '<p><small>Este celular no tiene una voz para este idioma. Vas a ver las letras.</small></p>' : ''}${idi == 'es' ? '' : '<p><small>Se traduce lo principal: botones, carta, saludos y avisos. Las historias largas siguen en español.</small></p>'}`, [
    ['Idioma', () => { ponIdioma({ es: 'en', en: 'pt', pt: 'es' }[idi]); v(); }, LENG[idi][0], 'gr'],
    ['Los personajes hablan', () => { ACCE.habla = { ambos: 'letras', letras: 'voz', voz: 'ambos' }[ACCE.habla]; try { speechSynthesis.cancel(); } catch (e) { } v(); }, { ambos: 'Con voz y letras', letras: 'Solo con letras', voz: 'Solo con voz' }[ACCE.habla]],
    ['Velocidad de la voz', () => { ACCE.vel = { 1: .75, .75: 1.25, 1.25: 1 }[ACCE.vel]; v(); }, { 1: 'Normal', .75: 'Lenta', 1.25: 'Rápida' }[ACCE.vel]],
    ['Leer los menús en voz alta', () => { ACCE.leer = !ACCE.leer; v(); }, ACCE.leer ? 'Sí' : 'No'], ['Tamaño de la letra', () => { ACCE.letra = (ACCE.letra + 1) % 3; ponLetra(); v(); }, ['Normal', 'Grande', 'Muy grande'][ACCE.letra]],
    ['Probar la voz', () => dice('¡Hola! Así suena mi voz en Ciudad Cubo.', 1, 1)], ['Listo', () => started ? pausa() : cerrar()]]);
}
/* Preguntas a los agentes en inglés o portugués: se agregan las palabras en español que ellos buscan. Las urgencias van primero. */
const CLAVI = [[/hits? me|beats? me|hurts? me|me bate|me machuca|apanho/, 'me pega'], [/kill myself|want to die|suicid|quero morrer|me matar/, 'suicidio'], [/bull(y|ied)|harass|ass[eé]dio/, 'bullying'], [/touch(es|ed)? me|abuse/, 'abuso'], [/threaten|amea[cç]a/, 'me amenaza'], [/can'?t breathe|not breathing|n[aã]o respira|n[aã]o consigo respirar/, 'no respira'], [/faint|passed out|unconscious|desmai|inconscient/, 'desmayo'], [/poison|swallow|envenen|engoli/, 'envenenado'], [/seizure|convuls/, 'convulsion'], [/chest pain|dor no peito/, 'dolor en el pecho'], [/lots? of blood|bleeding a lot|muito sangue/, 'mucha sangre'],
  [/fever|febre/, 'fiebre'], [/wound|scratch|ferida|arranh/, 'raspon'], [/medicine|pill|rem[eé]dio/, 'remedio'], [/wash|lavar/, 'lavo manos'], [/sleep|dormir/, 'dormir'], [/plant/, 'planta'], [/water|[aá]gua|regar/, 'regar agua'], [/govern|mayor|prefeito/, 'gobierna'], [/job|work|emprego|trabalho/, 'trabajo'], [/taxi|bus|train|trem|[oô]nibus/, 'taxi tren colectivo'], [/pharmacy|farm[aá]cia/, 'farmacia'], [/hospital/, 'hospital'], [/police|pol[ií]cia/, 'policia'], [/time|horas/, 'hora'], [/weather|clima|tempo/, 'clima'], [/recycl|recicl|trash|lixo/, 'reciclar basura'], [/study|estudar|school|escola/, 'estudiar escuela'], [/fire|inc[eê]ndio/, 'incendio'], [/library|biblioteca/, 'biblioteca'], [/bank|banco/, 'banco']];
const respondeA0 = respondeA; respondeA = function (k, txt) { const q = String(txt).toLowerCase(); return respondeA0(k, idi == 'es' ? txt : CLAVI.filter(c => c[0].test(q)).map(c => c[1]).join(' ') + ' ' + txt); };
try { const o = JSON.parse(localStorage.getItem(KEY + '-idi')); if (o) { ACCE.letra = [0, 1, 2].includes(o.letra) ? o.letra : 0; ACCE.habla = ['ambos', 'letras', 'voz'].includes(o.habla) ? o.habla : 'ambos'; ACCE.vel = [.75, 1, 1.25].includes(o.vel) ? o.vel : 1; ACCE.leer = o.leer === true; if (o.idi != 'es') idi = o.idi; } } catch (e) { }
try { self.speechSynthesis?.getVoices(); } catch (e) { } ponLetra();
