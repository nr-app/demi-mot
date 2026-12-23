/* Les paires de mots, classées par thème.
   Une paire par ligne, au format : mot A | mot B
   Le jeu tire au sort lequel des deux va aux civils. */
var THEMES = {
general: { nom: "Vie courante", paires: `
Fauteuil | Chaise
Vase | Carafe
Beurre | Margarine
Médecin | Infirmier
Pompier | Policier
École | Université
Roi | Président
Bébé | Adolescent
Livre | Journal
Montre | Horloge
Lunettes | Jumelles
Chaussette | Gant
Jupe | Robe
Boulanger | Boucher
Banque | Bureau de poste
Cimetière | Église
Hôpital | Pharmacie
Mensonge | Rumeur
Amour | Amitié
Rêve | Cauchemar
Noël | Pâques
Hiver | Automne
Moustache | Barbe
Collier | Bracelet
Dentiste | Coiffeur
Jumeaux | Cousins
Argent | Or
Zoo | Cirque
Magicien | Clown
Loterie | Casino
Shampoing | Savon
Poupée | Peluche
Puzzle | Jeu d'échecs
Facteur | Livreur` },
foot: { nom: "Foot", paires: `
Penalty | Coup franc
Corner | Touche
Carton jaune | Carton rouge
Gardien | Défenseur central
VAR | Arbitre de touche
Mbappé | Haaland
Messi | Maradona
Zidane | Platini
PSG | OM
Ligue des champions | Coupe du monde
Petit pont | Coup du sombrero
Crampons | Protège-tibias
Vestiaire | Banc de touche
Mi-temps | Prolongations
Mercato | Centre de formation
Derby | Finale
Hors-jeu | Simulation
Real Madrid | FC Barcelone
Ola | Tifo
Foot en salle | Beach soccer` },
bouffe: { nom: "Bouffe", paires: `
Raclette | Fondue
Kebab | Tacos
Crêpe | Gaufre
Croissant | Pain au chocolat
Ketchup | Mayonnaise
Sushi | Poke bowl
Pizza | Quiche
Couscous | Paella
Tiramisu | Mousse au chocolat
Pâte à tartiner | Confiture
Burger | Hot-dog
Camembert | Roquefort
Frites | Chips
Café | Thé
Glace à l'italienne | Milk-shake
Lasagnes | Gratin dauphinois
Huître | Escargot
Barbe à papa | Pop-corn
Avocat | Kiwi
Omelette | Œuf au plat` },
films: { nom: "Films et séries", paires: `
Titanic | Avatar
Harry Potter | Le Seigneur des anneaux
Batman | Spider-Man
Star Wars | Star Trek
James Bond | Jason Bourne
Shrek | Le Roi lion
Fast and Furious | Mad Max
Intouchables | Bienvenue chez les Ch'tis
OSS 117 | Austin Powers
Les Visiteurs | Retour vers le futur
Jurassic Park | King Kong
Breaking Bad | Narcos
Game of Thrones | Vikings
Film d'horreur | Thriller
Bande-annonce | Générique de fin
Dracula | Frankenstein
Zombie | Fantôme
Gladiator | Troie
Matrix | Inception
La Casa de Papel | Ocean's Eleven` },
soiree: { nom: "Soirée", paires: `
Karaoké | Blind test
Boîte de nuit | Concert
Videur | DJ
Champagne | Cidre
Bière | Vin rouge
Mojito | Piña colada
Shooter | Cocktail
Gueule de bois | Nuit blanche
Anniversaire | Crémaillère
Enterrement de vie de garçon | Mariage
Action ou vérité | Je n'ai jamais
Beer-pong | Baby-foot
Soirée déguisée | Soirée pyjama
Apéro | Brunch
Boule à facettes | Stroboscope
After | Before
Voisin qui râle | Invité qui s'incruste
Poker | Loup-garou
Feu d'artifice | Feu de camp
Capitaine de soirée | Chauffeur VTC` },
boulot: { nom: "Boulot", paires: `
Réunion | Visioconférence
Stagiaire | Alternant
Patron | Collègue
Machine à café | Fontaine à eau
Télétravail | Open space
CV | Lettre de motivation
Augmentation | Prime
Pause déjeuner | Pause clope
Démission | Licenciement
Lundi matin | Vendredi soir
Congés payés | Arrêt maladie
Entretien d'embauche | Premier jour
Tableur | Diaporama
Badge | Carte de visite
Imprimante | Photocopieuse
Syndicat | Ressources humaines
Grève | Jour férié
Pot de départ | Séminaire
Note de frais | Fiche de paie` },
voyage: { nom: "Voyage", paires: `
Avion | Hélicoptère
Passeport | Carte d'identité
Hôtel | Camping
Plage | Piscine
Crème solaire | Lunettes de soleil
Croisière | Voilier
Valise | Sac à dos
Désert | Savane
New York | Londres
Tour Eiffel | Arc de Triomphe
Pyramides d'Égypte | Grande Muraille de Chine
Station de ski | Randonnée en montagne
Auberge de jeunesse | Location entre particuliers
Carte postale | Selfie
Décalage horaire | Mal de mer
Volcan | Geyser
Île déserte | Phare
Auto-stop | Covoiturage` },
maison: { nom: "Maison", paires: `
Canapé | Lit
Douche | Bain
Aspirateur | Balai
Brosse à dents | Fil dentaire
Miroir | Fenêtre
Lave-linge | Lave-vaisselle
Oreiller | Couette
Réveil | Minuteur
Four | Micro-ondes
Parapluie | Imperméable
Bougie | Lampe torche
Poubelle | Compost
Clé | Cadenas
Escalier | Ascenseur
Balcon | Terrasse
Papier toilette | Mouchoir
Pantoufles | Tongs
Frigo | Congélateur` },
musique: { nom: "Musique", paires: `
Guitare | Violon
Batterie | Djembé
Piano | Accordéon
Rap | Slam
Rock | Métal
Jazz | Blues
Techno | Disco
Michael Jackson | Prince
Daft Punk | David Guetta
Johnny Hallyday | Claude François
Vinyle | CD
Casque audio | Écouteurs
Festival | Opéra
Chorale | Fanfare
Refrain | Couplet
Flûte | Harmonica
Beyoncé | Rihanna
Micro | Mégaphone` },
sport: { nom: "Sport", paires: `
Tennis | Badminton
Boxe | Judo
Marathon | Sprint
Natation | Plongée
Basket | Handball
Rugby | Football américain
Ski | Snowboard
Surf | Skateboard
Escalade | Parapente
Golf | Croquet
Musculation | Yoga
Tour de France | Formule 1
Médaille d'or | Trophée
Pétanque | Bowling
Escrime | Tir à l'arc
Équitation | Rodéo
Ping-pong | Air hockey
Chronomètre | Sifflet` },
nature: { nom: "Animaux et nature", paires: `
Chien | Loup
Chat | Tigre
Lion | Panthère
Requin | Dauphin
Pingouin | Manchot
Abeille | Guêpe
Crocodile | Lézard
Cheval | Âne
Aigle | Perroquet
Araignée | Scorpion
Grenouille | Tortue
Orage | Tempête de neige
Cascade | Rivière
Forêt | Jungle
Arc-en-ciel | Aurore boréale
Étoile filante | Comète
Cactus | Rose
Kangourou | Lapin
Taupe | Hérisson
Pieuvre | Méduse` },
tech: { nom: "Tech et internet", paires: `
WhatsApp | SMS
Instagram | TikTok
Netflix | YouTube
Smartphone | Appareil photo
Ordinateur portable | Tablette
Wi-Fi | Bluetooth
Mot de passe | Code PIN
Emoji | GIF
Hacker | Geek
Drone | Robot
Console de jeu | Borne d'arcade
GPS | Boussole
Mario | Sonic
Minecraft | Lego
Podcast | Radio
Influenceur | Journaliste
Spam | Publicité
Montre connectée | Podomètre
Batterie externe | Chargeur` },
route: { nom: "Voiture et route", paires: `
Moto | Scooter
Trottinette | Vélo
Volant | Guidon
Permis de conduire | Code de la route
Radar | Péage
Embouteillage | Feu rouge
Ferrari | Porsche
Mercedes | BMW
Klaxon | Sirène
Airbag | Ceinture de sécurité
Rond-point | Carrefour
Station-service | Station de lavage
Pneu crevé | Panne d'essence
Créneau | Demi-tour
Métro | Tramway
Camion | Bus
Limousine | Décapotable
Dépanneuse | Ambulance
Rétroviseur | Pare-brise
Garagiste | Carrossier` }
};

/* Mots en plus pour Mot de passe, séparés par des virgules.
   Le jeu utilise aussi les mots des paires ci-dessus. */
var SIMPLES = {
general: "Mademoiselle, Sourire, Larme, Ombre, Miracle, Château, Reine, Chevalier, Trésor, Bibliothèque, Crayon, Gomme, Cartable, Récréation, Vacances, Grand-mère, Bague, Parfum, Rouge à lèvres, Perruque, Ceinture, Chapeau, Bouton, Couture, Aiguille, Laine, Saint-Valentin, Père Noël, Lutin, Prison, Juge, Voleur, Détective, Astronaute, Planète, Squelette, Cerveau, Cœur, Rhume, Vaccin, Béquille, Ronflement, Bâillement, Chatouille, Colère, Jalousie, Timidité, Superstition, Horoscope, Géant, Nain de jardin, Bonhomme de neige, Toboggan, Balançoire, Cache-cache, Marelle, Cerf-volant, Billes, Toupie, Dictionnaire, Alphabet, Virgule, Siècle, Minuit, Calendrier, Équilibre, Labyrinthe, Épouvantail, Moulin, Ferme, Marché, Caissière, Fontaine, Statue",
foot: "Ballon, Stade, Entraîneur, Tacle, Dribble, Supporter, Tête, Capitaine, Remplaçant, Barrage, Tirs au but, Maillot, Pelouse, Poteau, Lucarne, Passe décisive, Attaquant, Ballon d'or, Triplé, Mur, Commentateur, Relégation, Bicyclette, Tribune, Hymne national, Transfert",
bouffe: "Baguette, Fromage, Ananas, Moutarde, Spaghetti, Barbecue, Champignon, Nem, Chantilly, Couteau, Piment, Miel, Steak, Saumon, Aubergine, Cornichon, Bretzel, Macaron, Wasabi, Ratatouille, Noix de coco, Soupe à l'oignon, Bûche de Noël, Chewing-gum, Oursin, Restaurant étoilé, Pique-nique, Végétarien",
films: "Pirate, Super-héros, Oscar, Dinosaure, Doublage, Cascadeur, Dessin animé, Western, Sous-titres, Acteur, Kidnapping, Sorcière, Méchant, Scénario, Tapis rouge, Projecteur, Happy end, Cape, Espion, Extraterrestre, Suspense, Saison finale, Clap, Réalisateur, Machine à remonter le temps, Sabre",
soiree: "Danse, Ballon de baudruche, Cadeau, Confettis, Déguisement, Slow, Toast, Glaçon, Paille, Playlist, Bisou, Drague, Bouchon, Tapage nocturne, Nouvel An, Cotillons, Limbo, Blague, Surprise, Mal de tête, Addition, File d'attente, Tatouage, Secret, Ivresse, Chapeau pointu",
boulot: "Bureau, Stylo, Agrafeuse, Retraite, Cravate, Client, Contrat, Sieste, Casque de chantier, Facture, Pointeuse, Ragot, Usine, Burn-out, Formation, Post-it, Badgeuse, Secrétaire, Chef de projet, Signature, Agenda, Promotion, Salaire, Déménagement, Objectif, Tenue correcte",
voyage: "Douane, Train, Souvenir, Safari, Chameau, Igloo, Traducteur, Pourboire, Wagon, Hamac, Coup de soleil, Tente, Décollage, Château de sable, Palmier, Équateur, Venise, Statue de la Liberté, Japon, Australie, Escale, Guide touristique, Péniche, Moustique, Cocotier, Tour du monde",
maison: "Marteau, Échelle, Serrure, Cheminée, Tapis, Rideau, Grenier, Cave, Robinet, Ampoule, Ciseaux, Aimant, Fer à repasser, Cintre, Tiroir, Éponge, Interphone, Boîte aux lettres, Paillasson, Table basse, Tournevis, Punaise, Plombier, Voisin, Jardin, Tondeuse",
musique: "Chanteur, Chef d'orchestre, Partition, Trompette, Saxophone, Harpe, Reggae, Playback, Berceuse, Comédie musicale, Tambour, Clip, Album, Silence, Triangle, Cornemuse, Fausse note, Autographe, Sifflement, Castagnettes, Beatbox, Groupie, Eurovision, Tube de l'été, Platine, Solo",
sport: "Arbitre, Survêtement, Podium, Dopage, Javelot, Trampoline, Haltère, Patinage, Chute, Échauffement, Crampe, Ring, Gymnastique, Saut à la perche, Jeux olympiques, Relais, Raquette, Filet, Sumo, Canoë, Maillot jaune, Record du monde, Corde à sauter, Pom-pom girl, Fléchettes, Saut à l'élastique",
nature: "Éléphant, Girafe, Autruche, Hibou, Hippocampe, Caméléon, Zèbre, Paresseux, Écureuil, Vache, Mouton, Coq, Papillon, Fourmi, Baleine, Dinde, Tornade, Avalanche, Soleil, Lune, Brouillard, Tournesol, Champ de blé, Fossile, Éclair, Toile d'araignée, Koala",
tech: "Clavier, Souris, Imprimante 3D, Satellite, Haut-parleur, Télécommande, Virus, Antivirus, Intelligence artificielle, Fibre, Clé USB, Webcam, Notification, Hashtag, Streaming, Mise à jour, Batterie faible, Arobase, Captcha, Casque de réalité virtuelle, Moteur de recherche, Pixel, Code-barres, QR code, Voiture autonome, Fusée",
route: "Autoroute, Passage piéton, Klaxonner, Tracteur, Coffre, Roue de secours, Parking, Contrôle technique, Auto-école, Tunnel, Pont, Frein à main, Clignotant, Essuie-glace, Caravane, Casque, Taxi, Amende, Plaque d'immatriculation, Sens interdit, Dérapage, Rallye, Boîte de vitesses, Gyrophare, Karting, Moteur"
};

/* Thèmes cochés d'office. Les autres (foot, films...) s'ajoutent si on veut. */
var GENERAUX = ["general", "bouffe", "maison", "nature", "voyage", "soiree", "boulot"];

var PAIRES = [];
Object.keys(THEMES).forEach(function (t) {
  THEMES[t].paires.trim().split("\n").forEach(function (l) {
    var m = l.split("|");
    PAIRES.push({ id: m[0].trim() + "|" + m[1].trim(), a: m[0].trim(), b: m[1].trim(), theme: t });
  });
});
if (typeof module !== "undefined") module.exports = { THEMES: THEMES, SIMPLES: SIMPLES, GENERAUX: GENERAUX, PAIRES: PAIRES };
